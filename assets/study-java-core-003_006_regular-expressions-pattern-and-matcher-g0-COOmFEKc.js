import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 0: What are Regular Expressions (Regex) & Their Role in Enterprise Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
public class RegexOverviewFoundationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: REGULAR EXPRESSIONS (REGEX) OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 3 Core Capabilities of Regex in Java Enterprise Systems:");\r
        System.out.println();\r
        System.out.println("  1. INPUT VALIDATION:");\r
        System.out.println("     Verifying that user inputs strictly match expected patterns:");\r
        System.out.println("     - Email Addresses, Indian Mobile (+91), PAN Cards, PIN Codes.");\r
        System.out.println();\r
        System.out.println("  2. SEARCH & INFORMATION EXTRACTION:");\r
        System.out.println("     Scanning unstructured server logs or documents to extract specific tokens:");\r
        System.out.println("     - Extracting IP addresses, transaction IDs, or error codes from log files.");\r
        System.out.println();\r
        System.out.println("  3. DATA SANITIZATION & TRANSFORMATION:");\r
        System.out.println("     Masking confidential credit cards, normalizing phone formats, or stripping HTML tags.");\r
\r
        // Quick demonstration using String.matches():\r
        String indianPin = "700120"; // Barrackpore Post Office PIN Code\r
        boolean isValidPin = indianPin.matches("\\\\d{6}"); // Exactly 6 digits\r
        System.out.println("\\n>>> Verification: Is '" + indianPin + "' a valid 6-digit Indian PIN Code? " + isValidPin);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 0: What is Regex & Enterprise Roles\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REGEX APPLICATIONS:\r
   - Form & API Input Validation (Emails, PIN, Phone).\r
   - Log Extraction (IP addresses, UUIDs).\r
   - Sanitization (Masking Credit Card digits).\r
   - Engine: 'java.util.regex' package.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is a Regular Expression (Regex) in Java and what are its primary use cases?",shortAnswer:"A Regular Expression is a specialized sequence of characters defining a search pattern. In Java, regex is used for: 1. Input validation (emails, phone numbers, passwords). 2. Pattern searching/token extraction from text. 3. Text sanitization and replacement (masking sensitive data).",explanation:"Standardized in java.util.regex based on Perl 5 regex syntax.",hint:"Pattern matching engine for validation, extraction, and sanitization.",level:"Beginner",codeExample:'boolean valid = input.matches("\\\\d{6}"); // 6-digit PIN code'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Pattern Engine"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"What are Regular Expressions (Regex) & Their Role in Enterprise Systems"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover the power of pattern-matching grammar: verifying student admission data, searching server log streams, and masking sensitive accounting records."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"RegexOverviewFoundationsDemo.java",highlightLines:[7,13,17,21,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Regex Foundations FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 003_006 Topic 0: Regex Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic0_regex_overview_note.txt"})}),e.jsx(a,{note:"Regex is like a supercharged search-and-validate filter! Instead of writing 50 if-else conditions to check a phone number or email, 1 single regex pattern solves it instantly. — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 1: The java.util.regex Package Architecture: Pattern, Matcher & PatternSyntaxException\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
import java.util.regex.PatternSyntaxException;\r
\r
public class RegexPackageArchitectureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: java.util.regex ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 3 Core Classes in java.util.regex:");\r
        System.out.println();\r
        System.out.println("  1. java.util.regex.Pattern (Compiled Immutable Representation):");\r
        System.out.println("     - Pre-compiles regex bytecode into a Finite State Automaton (FSA).");\r
        System.out.println("     - Immutable and 100% thread-safe (ideal for static final constants).");\r
        System.out.println();\r
        System.out.println("  2. java.util.regex.Matcher (Stateful Search Engine):");\r
        System.out.println("     - Performs matching operations against input text.");\r
        System.out.println("     - MUTABLE and NOT thread-safe (local to current method/thread).");\r
        System.out.println();\r
        System.out.println("  3. java.util.regex.PatternSyntaxException (Unchecked Runtime Exception):");\r
        System.out.println("     - Thrown when regex syntax contains illegal characters or unbalanced brackets.");\r
\r
        // Testing PatternSyntaxException:\r
        try {\r
            Pattern.compile("[a-z"); // Missing closing bracket!\r
        } catch (PatternSyntaxException e) {\r
            System.out.println("\\n>>> Caught PatternSyntaxException Demonstration:");\r
            System.out.println("  Message : " + e.getDescription());\r
            System.out.println("  Pattern : " + e.getPattern());\r
            System.out.println("  Index   : " + e.getIndex());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 1: java.util.regex Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARCHITECTURE ROLES:\r
   - 'Pattern': Compiled, immutable, thread-safe FSA engine.\r
   - 'Matcher': Stateful, single-threaded search iterator.\r
   - 'PatternSyntaxException': Thrown for invalid regex syntax.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is the threading model difference between 'java.util.regex.Pattern' and 'java.util.regex.Matcher'?",shortAnswer:"'Pattern' is immutable and thread-safe; a compiled Pattern can be safely declared as 'public static final' and shared across multiple threads. 'Matcher' maintains mutable internal state (match pointers, capture groups) and is NOT thread-safe.",explanation:"Always compile Patterns once as static constants, and create new Matchers per thread/request.",hint:"Pattern is compiled, immutable, and thread-safe; Matcher is stateful and single-threaded.",level:"Intermediate",codeExample:'public static final Pattern EMAIL_PAT = Pattern.compile("^[A-Za-z0-9+_.-]+@(.+)$");'}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Regex Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.regex"})," Package: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Pattern"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Matcher"})," & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"PatternSyntaxException"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the tripartite regex engine: thread-safe compiled ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Pattern"})," automata, mutable ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Matcher"})," cursors, and syntax exception diagnostics."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"RegexPackageArchitectureDemo.java",highlightLines:[7,16,17,21,22,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Regex Architecture FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 003_006 Topic 1: Regex Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic1_regex_architecture_note.txt"})}),e.jsx(a,{note:"Never compile a Pattern inside a loop! Pre-compile it once as 'public static final Pattern MY_PAT = Pattern.compile(...);' to save massive CPU compiling overhead! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 2: Compiling Regex: Pattern.compile() vs Matcher Execution (find & group)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class PatternCompileAndMatcherExecutionDemo {\r
\r
    // Compile ONCE as static final constant for maximum performance:\r
    private static final Pattern HUB_PATTERN = Pattern.compile("Barrackpore|Naihati|Shyamnagar|Ichapur");\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: Pattern.compile() & Matcher.find() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String studentRecord = "Swadeep enrolled at Barrackpore hub, then visited Naihati center for exams.";\r
\r
        // Create a Matcher for the target text:\r
        Matcher matcher = HUB_PATTERN.matcher(studentRecord);\r
\r
        System.out.println(">>> Scanning Text for Academic Hub Mentions:");\r
        int matchCount = 0;\r
        while (matcher.find()) {\r
            matchCount++;\r
            System.out.printf("  Match #%d: '%s' [Found at index %d to %d]%n",\r
                    matchCount, matcher.group(), matcher.start(), matcher.end());\r
        }\r
\r
        System.out.printf("\\n>>> Total Academic Hubs Found: %d%n", matchCount);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 2: Pattern Compile & Matcher Execution\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MATCHER ITERATION:\r
   - 'Pattern.compile(regex)'     → Pre-compiles pattern.\r
   - 'pattern.matcher(text)'      → Returns stateful Matcher.\r
   - 'matcher.find()'             → Finds next matching occurrence.\r
   - 'matcher.group()'            → Returns matched string.\r
   - 'matcher.start()' / 'end()'  → Index boundaries.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"How do 'matcher.find()' and 'matcher.group()' work together in a while loop?",shortAnswer:"'matcher.find()' scans the input sequence looking for the NEXT subsequence that matches the pattern and advances the internal match cursor (returns true if found, false when exhausted). Inside the loop, 'matcher.group()' returns the exact matched substring.",explanation:"'matcher.start()' and 'matcher.end()' return the boundary character indices of the match.",hint:"find() advances to the next matching subsequence; group() returns the matched text.",level:"Beginner",codeExample:"while (matcher.find()) { System.out.println(matcher.group()); }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Matcher Execution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compiling Regex: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Pattern.compile()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Matcher.find()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the core regex iteration loop: scanning unstructured paragraphs, extracting matching substrings with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"matcher.group()"}),", and tracking boundary indices."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"PatternCompileAndMatcherExecutionDemo.java",highlightLines:[7,13,21,25,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Pattern Compilation FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 003_006 Topic 2: Pattern Compilation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic2_pattern_compile_note.txt"})}),e.jsx(a,{note:"Notice the while (matcher.find()) loop! It acts like an Iterator over every match found in the text, allowing you to extract each item one by one! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 3: Regex Compilation Flags: CASE_INSENSITIVE, MULTILINE & DOTALL Modes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RegexCompilationFlagsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: REGEX COMPILATION FLAGS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. CASE_INSENSITIVE Flag (Pattern.CASE_INSENSITIVE or (?i)):\r
        Pattern casePattern = Pattern.compile("java", Pattern.CASE_INSENSITIVE);\r
        Matcher caseMatcher = casePattern.matcher("Java, JAVA, and jAvA");\r
        System.out.println(">>> 1. CASE_INSENSITIVE Matches:");\r
        while (caseMatcher.find()) {\r
            System.out.println("  Found: " + caseMatcher.group());\r
        }\r
\r
        // 2. DOTALL Flag (Pattern.DOTALL or (?s)):\r
        // By default, dot '.' matches ANY char EXCEPT newlines (\\n).\r
        // DOTALL mode makes dot '.' match newline characters as well!\r
        String multiLineText = "<div>\\n  <p>Hello Barrackpore</p>\\n</div>";\r
        Pattern dotAllPattern = Pattern.compile("<div>.*</div>", Pattern.DOTALL);\r
        System.out.println("\\n>>> 2. DOTALL Matching across newlines: " + dotAllPattern.matcher(multiLineText).matches());\r
\r
        // 3. Combining multiple flags using Bitwise OR (|):\r
        Pattern combined = Pattern.compile("^swadeep", Pattern.CASE_INSENSITIVE | Pattern.MULTILINE);\r
        System.out.println("\\n>>> 3. Combined Flags (CASE_INSENSITIVE | MULTILINE) Configured!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 3: Regex Flags (CASE_INSENSITIVE, DOTALL)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REGEX FLAGS CHEATSHEET:\r
   - 'Pattern.CASE_INSENSITIVE' ('(?i)') : Ignores uppercase/lowercase.\r
   - 'Pattern.MULTILINE'        ('(?m)') : '^' and '$' match start/end of each line.\r
   - 'Pattern.DOTALL'           ('(?s)') : Dot '.' matches newlines ('\\n').\r
   - Combining flags: 'FLAG1 | FLAG2' (Bitwise OR).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What does the 'Pattern.DOTALL' flag do in Java regular expressions?",shortAnswer:"By default, the dot meta-character ('.') matches any character EXCEPT newline terminators (\\n, \\r). Enabling 'Pattern.DOTALL' (or inline flag '(?s)') makes '.' match absolutely any character including newlines, allowing cross-line multi-line matching.",explanation:"Combine flags using bitwise OR: Pattern.CASE_INSENSITIVE | Pattern.DOTALL.",hint:"Allows the dot '.' meta-character to match newlines across multi-line text.",level:"Intermediate",codeExample:'Pattern p = Pattern.compile("<div>.*</div>", Pattern.DOTALL);'}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Flag Modifiers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Regex Flags: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"CASE_INSENSITIVE"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"MULTILINE"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"DOTALL"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to customize pattern compilation rules: matching across newlines with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Pattern.DOTALL"})," and combining flags using bitwise bitmasks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"RegexCompilationFlagsDemo.java",highlightLines:[7,15,16,25,26,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Regex Flags FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 003_006 Topic 3: Regex Flags",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic3_regex_flags_note.txt"})}),e.jsx(a,{note:"If your regex needs to scrape HTML or JSON across multiple lines, you MUST use Pattern.DOTALL! Otherwise, the dot '.' stops as soon as it hits the first newline! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 4: Meta-Characters Breakdown: \\d, \\D, \\s, \\S, \\w, \\W and '.'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RegexMetaCharactersCatalogDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: REGEX META-CHARACTERS CATALOG - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+---------------+---------------------------------------+---------------------+");\r
        System.out.println("| Meta-Char     | Meaning / Definition                  | Equivalent Class    |");\r
        System.out.println("+---------------+---------------------------------------+---------------------+");\r
        System.out.println("| .             | Any character (except newline default)| [^\\\\n\\\\r]            |");\r
        System.out.println("| \\\\d           | Any digit [0-9]                       | [0-9]               |");\r
        System.out.println("| \\\\D           | Any NON-digit                         | [^0-9]              |");\r
        System.out.println("| \\\\s           | Any whitespace (space, tab, newline)  | [ \\\\t\\\\n\\\\x0B\\\\f\\\\r]  |");\r
        System.out.println("| \\\\S           | Any NON-whitespace                    | [^\\\\s]               |");\r
        System.out.println("| \\\\w           | Word character (letters, digits, _)   | [a-zA-Z_0-9]        |");\r
        System.out.println("| \\\\W           | NON-word character (punctuation, etc) | [^\\\\w]               |");\r
        System.out.println("+---------------+---------------------------------------+---------------------+");\r
\r
        // Example: Extracting all digits from a registration string:\r
        String reg = "Trainee_ID: BKP-2026-9874";\r
        Pattern digitPattern = Pattern.compile("\\\\d+");\r
        Matcher digitMatcher = digitPattern.matcher(reg);\r
\r
        System.out.println("\\n>>> Extracting All Numbers from: "" + reg + """);\r
        while (digitMatcher.find()) {\r
            System.out.println("  Extracted Number: " + digitMatcher.group());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 4: Meta-Characters Catalog\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. META-CHARACTERS:\r
   - '.'  : Any character.\r
   - '\\d' : Digit [0-9].\r
   - '\\D' : Non-digit.\r
   - '\\s' : Whitespace.\r
   - '\\S' : Non-whitespace.\r
   - '\\w' : Word char [a-zA-Z0-9_].\r
   - '\\W' : Non-word char.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What characters are matched by the '\\w' meta-character in Java regular expressions?",shortAnswer:"'\\w' matches any 'word character': English letters (a-z, A-Z), numeric digits (0-9), and the underscore character ('_') — equivalent to the character class '[a-zA-Z_0-9]'.",explanation:"'\\W' (uppercase) matches any character that is NOT a word character.",hint:"Matches letters, digits, and underscores ([a-zA-Z_0-9]).",level:"Beginner",codeExample:'boolean isUsername = input.matches("\\\\w{5,15}"); // Alphanumeric + underscore'}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Meta-Characters"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Meta-Characters Breakdown: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"d"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"s"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"w"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"."})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the foundational building blocks of regex: shorthand character classes, extracting numeric tokens with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"d+"}),", and whitespace matching."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:E,title:"RegexMetaCharactersCatalogDemo.java",highlightLines:[7,14,15,16,17,18,19,20,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Meta-Characters FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:N,title:"Module 003_006 Topic 4: Meta-Characters Catalog",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic4_meta_characters_note.txt"})}),e.jsx(a,{note:"Remember the capital letter rule in regex: lowercase is the match, uppercase is the NEGATION! So d is digit, and D is NON-digit! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{v as T,C as a,R as b,w as c,M as d};
