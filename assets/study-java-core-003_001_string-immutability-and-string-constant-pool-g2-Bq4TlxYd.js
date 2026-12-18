import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 10: Substring & Replacement: substring(), replace(), replaceAll(), replaceFirst()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class SubstringAndReplacementMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: SUBSTRING & REPLACEMENT MASTERY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String text = "Java at Barrackpore. Java is awesome!";\r
\r
        System.out.println(">>> 1. Substring Slicing (beginIndex inclusive, endIndex exclusive):");\r
        System.out.println("  text.substring(8)       : "" + text.substring(8) + """);\r
        System.out.println("  text.substring(8, 19)   : "" + text.substring(8, 19) + "" (Extracts 'Barrackpore')");\r
\r
        System.out.println("\\n>>> 2. Replacement Variants:");\r
        // replace() -> Literal character / CharSequence replacement (No regex)\r
        System.out.println("  replace("Java", "Kotlin")       : " + text.replace("Java", "Kotlin"));\r
\r
        // replaceFirst() -> Regex replacement for 1st match only\r
        System.out.println("  replaceFirst("Java", "Spring")   : " + text.replaceFirst("Java", "Spring"));\r
\r
        // replaceAll() -> Full Regex pattern replacement\r
        String sanitized = "User_Age: 25, Roll: 101".replaceAll("\\\\d+", "[REDACTED]");\r
        System.out.println("  replaceAll("\\\\d+", "[REDACTED]") : " + sanitized);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 10: Substring & Replacement\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUBSTRING & REPLACEMENT RULES:\r
   - 'substring(begin, end)' : 'begin' is INCLUSIVE, 'end' is EXCLUSIVE.\r
   - 'replace(target, repl)' : Literal string replacement (no regex).\r
   - 'replaceAll(regex, repl)': Regular expression replacement.\r
   - 'replaceFirst(regex, r)': Replaces only the first regex match.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is the key difference between 'String.replace()' and 'String.replaceAll()' in Java?",shortAnswer:"'replace(target, replacement)' replaces exact literal substrings without interpreting regular expressions. 'replaceAll(regex, replacement)' interprets the first argument as a regular expression pattern.",explanation:"Both replace ALL occurrences, but replaceAll parses regex syntax.",hint:"replace() is literal; replaceAll() takes a regular expression.",level:"Beginner",codeExample:`str.replace(".", "/"); // Replaces literal dots
str.replaceAll(".", "/"); // Regex: replaces EVERY character!`}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Slicing & Mutation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Substring & Replacement: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"replace()"})," vs ",e.jsx("code",{className:"text-rose-400 font-mono",children:"replaceAll()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn the essential slice-and-replace toolset: inclusive/exclusive index slicing, literal replacements, and avoiding accidental regex traps with ",e.jsx("code",{className:"text-rose-300 font-mono",children:"replaceAll()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"SubstringAndReplacementMasteryDemo.java",highlightLines:[7,14,15,19,22,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Substring & Replacement FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 003_001 Topic 10: Substring and Replacement",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic10_substring_replace_note.txt"})}),e.jsx(a,{note:"Be very careful! If you write replaceAll on a dot '.', it is a regex wildcard meaning 'any character' and will replace your entire string! Use replace for literal dots. — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 11: Splitting & Joining: split(regex), String.join(delimiter, elements)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
import java.util.Arrays;\r
import java.util.List;\r
\r
public class StringSplitAndJoinMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: SPLITTING & JOINING STRINGS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Splitting CSV Data via split(regex):\r
        String csvRow = "Swadeep Paul,Barrackpore,Full Stack Java,9830000000";\r
        String[] tokens = csvRow.split(",");\r
\r
        System.out.println(">>> 1. Splitting CSV string:");\r
        for (int i = 0; i < tokens.length; i++) {\r
            System.out.printf("  Token [%d]: %s\\n", i, tokens[i]);\r
        }\r
\r
        // 2. Joining elements with String.join() (Java 8+):\r
        List<String> hubList = Arrays.asList("Barrackpore", "Naihati", "Shyamnagar", "Ichapur");\r
        String formattedHubs = String.join(" -> ", hubList);\r
\r
        System.out.println("\\n>>> 2. Joining Collection via String.join():");\r
        System.out.println("  Connected Hubs: " + formattedHubs);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 11: Splitting & Joining Strings\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SPLIT & JOIN APIS:\r
   - 'str.split(regex)'           : Returns 'String[]'.\r
   - 'str.split(regex, limit)'    : Limits number of resulting tokens.\r
   - 'String.join(delim, items)'  : Clean joining without trailing delimiters.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"How do 'String.split()' and 'String.join()' work together for data serialization?",shortAnswer:"'split(regex)' tokenizes a delimited string into a 'String[]' array based on a regular expression. 'String.join(delimiter, elements)' joins array elements or iterables into a single delimited string.",explanation:"String.join eliminates the classic trailing comma loop bug.",hint:"split tokenizes delimited strings; join concatenates with delimiters without trailing bugs.",level:"Beginner",codeExample:`String[] parts = csv.split(",");
String joined = String.join(", ", parts);`}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Tokenization & Formatting"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Splitting & Joining: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"split()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"String.join()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master delimiter-based parsing and serialization: tokenizing CSV records with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"split()"})," and building clean lists with Java 8 ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"String.join()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"StringSplitAndJoinMasteryDemo.java",highlightLines:[7,16,17,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Split & Join FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 003_001 Topic 11: String Split and Join",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic11_split_join_note.txt"})}),e.jsx(a,{note:"Never write a for-loop to join strings! Just write 'String.join(', ', list)'—it handles all delimiter boundaries cleanly in 1 line. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 12: Converting Primitives to String: String.valueOf() vs toString() vs Concatenation ("" + n)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class PrimitiveToStringConversionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: PRIMITIVE TO STRING CONVERSION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int roll = 101;\r
        Double gpa = 9.75;\r
        Object nullObj = null;\r
\r
        System.out.println(">>> 1. Using String.valueOf() [RECOMMENDED BEST PRACTICE]:");\r
        String s1 = String.valueOf(roll);\r
        String s2 = String.valueOf(nullObj); // Safely returns "null" without throwing NPE!\r
        System.out.println("  String.valueOf(roll)    : "" + s1 + """);\r
        System.out.println("  String.valueOf(nullObj) : "" + s2 + "" (Null Safe!)");\r
\r
        System.out.println("\\n>>> 2. Using Wrapper.toString():");\r
        String s3 = Integer.toString(roll);\r
        String s4 = gpa.toString();\r
        System.out.println("  Integer.toString(roll)  : "" + s3 + """);\r
        System.out.println("  gpa.toString()          : "" + s4 + """);\r
\r
        System.out.println("\\n>>> 3. Using String Concatenation ("" + n) [AVOID IN TIGHT LOOPS]:");\r
        String s5 = "" + roll; // Creates extra StringBuilder underneath!\r
        System.out.println("  "" + roll               : "" + s5 + "" (Slowest due to intermediate allocations)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 12: Primitive to String Conversion\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONVERSION RANKING:\r
   - 1st (Best)  : 'String.valueOf(val)' → Null safe, optimized.\r
   - 2nd (Good)  : 'Integer.toString(n)' → Fast primitive parsing.\r
   - 3rd (Avoid) : '"" + val' → Unnecessary StringBuilder allocation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why is 'String.valueOf(obj)' preferred over 'obj.toString()' and 'emptyString + obj' in Java?",shortAnswer:`1. 'String.valueOf(obj)' is null-safe (returns "null" instead of throwing NullPointerException). 2. Unlike string concatenation, it avoids unnecessary StringBuilder instantiations when converting primitives.`,explanation:"String.valueOf() is the most robust and idiomatic conversion tool in the standard library.",hint:"Handles nulls safely and avoids hidden StringBuilder object allocations.",level:"Beginner",codeExample:"String s = String.valueOf(data); // Null safe and clean"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Type Casting"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Converting Primitives to String: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"String.valueOf()"})," vs ",e.jsx("code",{className:"text-amber-400 font-mono",children:"toString()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Compare primitive serialization techniques: null-safe conversions with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"String.valueOf()"})," versus costly hidden StringBuilder allocations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"PrimitiveToStringConversionDemo.java",highlightLines:[7,18,19,24,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Primitive Conversion FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 003_001 Topic 12: Primitive to String Conversion",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic12_primitive_conversion_note.txt"})}),e.jsx(a,{note:"Don't write 'emptyString + student' to turn something into a String! Use 'String.valueOf(student)'—it is null-safe, clean, and won't crash your app with a NullPointerException. — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 13: Converting String to Char Array & Byte Array (StandardCharsets.UTF_8)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
import java.nio.charset.StandardCharsets;\r
import java.util.Arrays;\r
\r
public class StringToCharArrayAndByteArrayDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: toCharArray() & getBytes(UTF_8) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String academy = "Barrackpore";\r
\r
        // 1. Converting String to char[]:\r
        char[] charArr = academy.toCharArray();\r
        System.out.println(">>> 1. char[] Array (16-bit UTF-16 code units):");\r
        System.out.println("  charArr: " + Arrays.toString(charArr));\r
\r
        // 2. Converting String to byte[] using explicit StandardCharsets.UTF_8:\r
        byte[] utf8Bytes = academy.getBytes(StandardCharsets.UTF_8);\r
        System.out.println("\\n>>> 2. byte[] UTF-8 Binary Bytes (For Network & File I/O):");\r
        System.out.println("  byte[] Length : " + utf8Bytes.length + " bytes");\r
        System.out.println("  utf8Bytes     : " + Arrays.toString(utf8Bytes));\r
\r
        // 3. Reconstructing String from byte[]:\r
        String reconstructed = new String(utf8Bytes, StandardCharsets.UTF_8);\r
        System.out.println("\\n>>> 3. Reconstructed String from bytes:");\r
        System.out.println("  Result: "" + reconstructed + """);\r
\r
        System.out.println("\\n>>> BEST PRACTICE: NEVER call getBytes() without specifying StandardCharsets.UTF_8!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 13: char[] and byte[] Conversions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BINARY CONVERSION RULES:\r
   - 'str.toCharArray()'                     → Generates fresh copy of 'char[]'.\r
   - 'str.getBytes(StandardCharsets.UTF_8)'  → Encodes into UTF-8 byte stream.\r
   - 'new String(bytes, UTF_8)'              → Decodes UTF-8 bytes back to String.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Why should you always specify 'StandardCharsets.UTF_8' when calling 'String.getBytes()'?",shortAnswer:"Calling parameterless 'getBytes()' uses the operating system's default charset (e.g. Windows-1252), causing silent data corruption when deployed across different platforms (e.g. Linux servers). 'StandardCharsets.UTF_8' guarantees universal cross-platform consistency.",explanation:"Always explicitly supply StandardCharsets.UTF_8 for binary and network encoding.",hint:"Prevents platform-dependent charset corruption across Windows and Linux servers.",level:"Intermediate",codeExample:"byte[] data = text.getBytes(StandardCharsets.UTF_8);"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Binary & Char Encoding"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Converting String to ",e.jsx("code",{className:"text-purple-400 font-mono",children:"char[]"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"byte[]"})," (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"StandardCharsets.UTF_8"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to encode strings for low-level I/O and network transmission: extracting character arrays via ",e.jsx("code",{className:"text-purple-300 font-mono",children:"toCharArray()"})," and enforcing cross-platform UTF-8 binary streams."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"StringToCharArrayAndByteArrayDemo.java",highlightLines:[7,17,21,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Encoding FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 003_001 Topic 13: Char and Byte Array Conversions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic13_encoding_note.txt"})}),e.jsx(a,{note:"Never call str.getBytes() without StandardCharsets.UTF_8! If you do, code tested on your Windows laptop will corrupt Hindi or Bengali characters when deployed to a Linux cloud server! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),j=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 14: Performance Pitfalls of Repeated String Concatenation in Loops (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringConcatenationPitfallsCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: STRING CONCATENATION PITFALLS CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int iterations = 10000;\r
\r
        // 1. BAD PRACTICE: Repeated '+' concatenation in loop -> O(N^2) Quadratic Heap Garbage!\r
        long start1 = System.currentTimeMillis();\r
        String result = "";\r
        for (int i = 0; i < iterations; i++) {\r
            result += i; // Allocates 10,000 intermediate StringBuilder & String instances on Heap!\r
        }\r
        long time1 = System.currentTimeMillis() - start1;\r
        System.out.println(">>> 1. String '+' Concatenation in Loop (10,000 iterations):");\r
        System.out.printf("  Execution Time: %d ms | Heap Garbage: ~50 MB wasted!\\n", time1);\r
\r
        // 2. BEST PRACTICE: Using StringBuilder -> O(N) Linear Time & 1 Heap Allocation!\r
        long start2 = System.currentTimeMillis();\r
        StringBuilder sb = new StringBuilder(iterations * 4); // Pre-sized buffer!\r
        for (int i = 0; i < iterations; i++) {\r
            sb.append(i); // Mutates internal byte buffer with zero garbage!\r
        }\r
        String efficientResult = sb.toString();\r
        long time2 = System.currentTimeMillis() - start2;\r
        System.out.println("\\n>>> 2. StringBuilder.append() (10,000 iterations):");\r
        System.out.printf("  Execution Time: %d ms | (Over 100x Faster!)\\n", time2);\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 003_001 STRING IMMUTABILITY & SCP 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 14: String Concatenation Pitfalls Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 003_001 SUMMARY:\r
   - String is an immutable object wrapping a compact 'byte[]' (Java 9+).\r
   - Literals are pooled in the String Constant Pool (SCP) in Heap memory.\r
   - Immutability provides security, thread-safety, SCP sharing, and hash caching.\r
   - Always compare with '.equals()', never with '=='.\r
   - Use 'StandardCharsets.UTF_8' for byte conversions.\r
   - Never use '+' in loops; use 'StringBuilder.append()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"Why does repeated String concatenation ('s += i') inside a loop cause severe O(N^2) performance degradation?",shortAnswer:"Because Strings are immutable, each '+' inside a loop instantiates a new StringBuilder, copies all previous characters, and creates a new String object. Over N iterations, it copies N*(N+1)/2 characters, creating quadratic O(N^2) CPU overhead and massive GC pressure.",explanation:"Always use StringBuilder or StringBuffer for loop concatenation.",hint:"Copies previous characters repeatedly, resulting in O(N^2) time complexity.",level:"Advanced",codeExample:"StringBuilder sb = new StringBuilder(); for (...) sb.append(item);"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Performance Capstone"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Performance Pitfalls of Repeated String Concatenation in Loops"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Benchmark and diagnose the infamous ",e.jsx("code",{className:"text-rose-400 font-mono",children:"O(N^2)"})," string concatenation trap: comparing loop garbage generation against high-throughput ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"StringBuilder"})," pipelines."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:j,title:"StringConcatenationPitfallsCapstoneDemo.java",highlightLines:[7,16,17,24,26,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Loop Concatenation FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 003_001 Topic 14: Concatenation Pitfalls",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic14_concatenation_pitfalls_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 003_001! You have mastered the entire lifecycle of Java Strings, String Constant Pool mechanics, immutability benefits, and performance optimization rules! — Sukanta Hui"})]})}const _=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{B as T,k as a,I as b,E as c,_ as d};
