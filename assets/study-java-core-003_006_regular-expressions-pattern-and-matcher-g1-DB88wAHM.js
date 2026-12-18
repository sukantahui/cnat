import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 5: Java Escaping Requirement: Why Double Backslashes (\\\\d, \\\\w) Are Mandatory\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
public class JavaDoubleBackslashEscapingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: JAVA DOUBLE BACKSLASH (\\\\\\\\) ESCAPING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Why does Java require '\\\\d' instead of '\\d'?");\r
        System.out.println();\r
        System.out.println("  STEP 1: Java String Literal Compiler Parsing:");\r
        System.out.println("  - In Java source code, the backslash '\\\\' is an escape prefix for chars like '\\\\n', '\\\\t'.");\r
        System.out.println("  - If you write "\\\\d", the Java compiler looks for an escape sequence '\\\\d' and fails with a COMPILE ERROR!");\r
        System.out.println("  - To put a single literal backslash into the String in RAM, you must write "\\\\\\\\".");\r
        System.out.println();\r
        System.out.println("  STEP 2: Regex Engine Regex Parsing:");\r
        System.out.println("  - The Regex engine receives the string containing '\\\\d' in memory.");\r
        System.out.println("  - The regex parser recognizes '\\\\d' as the DIGIT meta-character!");\r
        System.out.println();\r
        System.out.println("  ESCAPING A LITERAL DOT ('.'):");\r
        System.out.println("  - In Regex, '.' means ANY character.");\r
        System.out.println("  - To match a literal dot (like in IP or email), regex needs '\\\\.'.");\r
        System.out.println("  - Therefore, in Java code you must write: "\\\\\\\\."!");\r
\r
        String filename = "report.pdf";\r
        boolean isPdf = filename.matches(".+\\\\\\\\.pdf"); // Escaped literal dot before 'pdf'\r
        System.out.println("\\n>>> Verification: Does '" + filename + "' end with literal '.pdf'? " + isPdf);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 5: Java Double Backslash Escaping\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ESCAPING TWO-TIER ARCHITECTURE:\r
   - Tier 1: Java String literal compiler (consumes 1st '\\').\r
   - Tier 2: Regex engine parser (interprets '\\d', '\\w', '\\.').\r
   - Literal dot in Java code: '\\\\.'.\r
   - Literal backslash in Java code: '\\\\\\\\'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:'Why do Java regular expressions require double backslashes (e.g. "\\\\d" instead of "\\d") in string literals?',shortAnswer:"Because the backslash '\\' is an escape character for the Java compiler itself. The first backslash escapes the second backslash so that a single literal backslash character is embedded into the string in memory. When the Regex engine receives '\\d' in memory, it interprets it as the digit meta-character.",explanation:'To match a literal backslash in regex, you need 4 backslashes: "\\\\\\\\".',hint:"The Java compiler consumes the first backslash to produce a literal backslash for the regex engine.",level:"Beginner",codeExample:'Pattern.compile("\\\\d+"); // Produces \\d in memory for the regex engine'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Escaping Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java Escaping Requirement: Why Double Backslashes (",e.jsx("code",{className:"text-amber-400 font-mono",children:"\\d"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"\\."}),") Are Mandatory"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand the two-tier parsing pipeline: tracing how the Java language compiler and the regex engine interpret backslash sequences in string literals."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"JavaDoubleBackslashEscapingDemo.java",highlightLines:[7,14,15,16,20,21,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Double Backslash FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 003_006 Topic 5: Double Backslash Escaping",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic5_double_backslash_note.txt"})}),e.jsx(n,{note:"If you want to match a literal dot in a filename like 'test.txt', writing 'test.txt' will match 'testXtxt' because '.' is any character! You must write 'test\\\\.txt'! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 6: Character Classes: Simple [abc], Negated [^abc], Ranges [a-z], Unions & Intersections\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RegexCharacterClassesMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: REGEX CHARACTER CLASSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Character Class Variants Cheatsheet:");\r
        System.out.println("  [abc]       : Matches 'a', 'b', or 'c' (Simple set)");\r
        System.out.println("  [^abc]      : Negation: Any character EXCEPT 'a', 'b', or 'c'");\r
        System.out.println("  [a-zA-Z]    : Range: Any English letter (lower or upper case)");\r
        System.out.println("  [0-9]       : Range: Any decimal digit (Equivalent to \\\\d)");\r
        System.out.println("  [a-z&&[def]]: Intersection: Matches ONLY 'd', 'e', or 'f'");\r
\r
        // Validating Indian PAN Card Format: 5 Letters + 4 Digits + 1 Letter (e.g. ABCDE1234F)\r
        String panCard = "ABCDE1234F";\r
        Pattern panPattern = Pattern.compile("[A-Z]{5}[0-9]{4}[A-Z]");\r
        boolean isPanValid = panPattern.matcher(panCard).matches();\r
\r
        System.out.println("\\n>>> 2. Indian PAN Card Validation Example:");\r
        System.out.println("  PAN String   : " + panCard);\r
        System.out.println("  Is Valid PAN : " + isPanValid + " (Matches [A-Z]{5}[0-9]{4}[A-Z])");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 6: Character Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHARACTER CLASSES:\r
   - '[abc]'      : Match a, b, or c.\r
   - '[^abc]'     : Match NOT a, b, or c.\r
   - '[a-zA-Z]'   : Match any English letter.\r
   - '[0-9]'      : Match any digit.\r
   - '[a-z&&[aeiou]]' : Intersection (vowels only).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What does the '^' caret symbol mean when placed as the FIRST character inside square brackets '[^0-9]'?",shortAnswer:"Inside square brackets, '^' at the beginning acts as a NEGATION operator, matching any character that is NOT in the specified set (e.g. '[^0-9]' matches any non-digit). Outside square brackets, '^' matches the start of a line.",explanation:"Position dictates meaning: inside [] it negates; outside [] it anchors start of line.",hint:"Inside brackets it acts as negation; outside brackets it anchors line start.",level:"Beginner",codeExample:'Pattern nonVowels = Pattern.compile("[^aeiouAEIOU]");'}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Character Sets"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Character Classes: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"[abc]"}),", Negated ",e.jsx("code",{className:"text-rose-400 font-mono",children:"[^abc]"})," & Ranges ",e.jsx("code",{className:"text-sky-400 font-mono",children:"[a-zA-Z]"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how to define precise sets and ranges: validating Indian PAN cards, filtering alphanumeric passwords, and performing set intersection operations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"RegexCharacterClassesMasteryDemo.java",highlightLines:[7,14,15,16,17,18,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Character Classes FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 003_006 Topic 6: Character Classes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic6_character_classes_note.txt"})}),e.jsx(n,{note:"Character classes give you total control over accepted characters! For example, Indian PAN cards are strictly '[A-Z]{5}[0-9]{4}[A-Z]'—5 letters, 4 digits, and 1 letter! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 7: Quantifiers: Greedy (*), Reluctant (*?), and Possessive (*+) Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RegexQuantifiersComparisonDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: REGEX QUANTIFIERS (GREEDY vs RELUCTANT vs POSSESSIVE)");\r
        System.out.println("==========================================================================\\n");\r
\r
        String htmlSnippet = "<b>Java Core</b> and <b>AccoTax</b>";\r
\r
        // 1. GREEDY Quantifier (.*) -> Eats as much text as possible (Matches from first <b> to LAST </b>!):\r
        Pattern greedyPat = Pattern.compile("<b>.*</b>");\r
        Matcher greedyMatch = greedyPat.matcher(htmlSnippet);\r
        System.out.println(">>> 1. GREEDY Match (.*):");\r
        while (greedyMatch.find()) {\r
            System.out.println("  " + greedyMatch.group()); // Outputs entire string!\r
        }\r
\r
        // 2. RELUCTANT / LAZY Quantifier (.*?) -> Stops at the EARLIEST possible match:\r
        Pattern lazyPat = Pattern.compile("<b>.*?</b>");\r
        Matcher lazyMatch = lazyPat.matcher(htmlSnippet);\r
        System.out.println("\\n>>> 2. RELUCTANT / LAZY Match (.*?):");\r
        while (lazyMatch.find()) {\r
            System.out.println("  " + lazyMatch.group()); // Cleanly matches each tag individually!\r
        }\r
\r
        // 3. POSSESSIVE Quantifier (.*+) -> Eats everything and NEVER backtracks (Prevents ReDoS attacks!):\r
        Pattern posPat = Pattern.compile("<b>.*+</b>");\r
        System.out.println("\\n>>> 3. POSSESSIVE Match (.*+): " + posPat.matcher(htmlSnippet).matches());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 7: Regex Quantifiers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. QUANTIFIER MODES:\r
   - Greedy     : '*', '+', '?', '{n,m}' → Matches maximum length.\r
   - Reluctant  : '*?', '+?', '??' → Matches minimum length (lazy).\r
   - Possessive : '*+', '++', '?+' → Never backtracks (fastest & ReDoS safe).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the difference between Greedy ('*') and Reluctant/Lazy ('*?') quantifiers in regex?",shortAnswer:"A Greedy quantifier ('*') reads the entire text first and backtracks backwards to find the longest possible match (swallowing intermediate tags). A Reluctant quantifier ('*?') matches as few characters as possible, stopping at the earliest occurrence.",explanation:"Always use reluctant quantifiers ('.*?') when parsing delimited HTML tags or quotes.",hint:"Greedy finds the longest possible match; Reluctant finds the shortest match.",level:"Intermediate",codeExample:'Pattern lazy = Pattern.compile("<b>.*?</b>"); // Matches individual tags'}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Quantifier Mechanics"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Quantifiers: Greedy (",e.jsx("code",{className:"text-rose-400 font-mono",children:".*"}),"), Reluctant (",e.jsx("code",{className:"text-emerald-400 font-mono",children:".*?"}),") & Possessive (",e.jsx("code",{className:"text-sky-400 font-mono",children:".*+"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the three engine matching strategies: avoiding greedy HTML tag over-consumption with lazy ",e.jsx("code",{className:"text-emerald-300 font-mono",children:".*?"})," and preventing backtracking CPU thrashing with possessive quantifiers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"RegexQuantifiersComparisonDemo.java",highlightLines:[7,16,17,24,25,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Quantifiers FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 003_006 Topic 7: Regex Quantifiers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic7_quantifiers_note.txt"})}),e.jsx(n,{note:"If you are parsing HTML tags, NEVER use '<b>.*</b>'! It will swallow all your tags from the first <b> on line 1 to the last </b> on line 50! Always use lazy '<b>.*?</b>'! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 8: Boundary Matchers: Line Anchors (^, $) and Word Boundaries (\\b, \\B)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RegexBoundaryMatchersDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: REGEX BOUNDARY MATCHERS (^, $, \\\\b, \\\\B) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Word Boundary (\\\\b) vs Substring Matching:");\r
        String sentence = "Java is great, JavaScript is flexible, and avaj is reverse.";\r
\r
        // Matching whole word 'Java' only (not 'JavaScript' or 'avaj'):\r
        Pattern wordPattern = Pattern.compile("\\\\bJava\\\\b");\r
        Matcher wordMatcher = wordPattern.matcher(sentence);\r
\r
        System.out.println("  Sentence: "" + sentence + """);\r
        int count = 0;\r
        while (wordMatcher.find()) {\r
            count++;\r
            System.out.printf("  Found Whole Word: '%s' at index %d%n", wordMatcher.group(), wordMatcher.start());\r
        }\r
        System.out.println("  Total 'Java' whole words found: " + count + " (Ignored 'JavaScript'!)");\r
\r
        System.out.println("\\n>>> 2. Line Anchors (^ Start of Line, $ End of Line):");\r
        Pattern phonePattern = Pattern.compile("^\\\\+91[6-9]\\\\d{9}$");\r
        String mobile = "+919830012345";\r
        System.out.println("  Mobile Number: " + mobile);\r
        System.out.println("  Strict Exact Match (^...$): " + phonePattern.matcher(mobile).matches());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 8: Boundary Matchers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BOUNDARY ANCHORS:\r
   - '^'  : Start of line/string.\r
   - '$'  : End of line/string.\r
   - '\\b' : Word boundary (isolates whole words).\r
   - '\\B' : Non-word boundary.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is the purpose of the '\\b' word boundary anchor in Java regular expressions?",shortAnswer:"'\\b' matches a zero-width word boundary position between a word character ('\\w') and a non-word character ('\\W' or start/end of string). It ensures search patterns match whole discrete words rather than substrings embedded inside longer identifiers.",explanation:"Essential for exact keyword search in IDEs and text editors.",hint:"Matches zero-width boundaries between words and whitespace/punctuation.",level:"Beginner",codeExample:`Pattern.compile("\\\\bcat\\\\b"); // Matches 'cat', ignores 'category' or 'bobcat'`}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Anchors & Boundaries"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Boundary Matchers: Line Anchors (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"^"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"$"}),") & Word Boundaries (",e.jsx("code",{className:"text-sky-400 font-mono",children:"\b"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Isolate discrete words and enforce exact full-string validation: using ",e.jsx("code",{className:"text-sky-300 font-mono",children:"\b"})," to prevent false substring matches and line anchors for secure form inputs."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"RegexBoundaryMatchersDemo.java",highlightLines:[7,18,19,23,24,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Boundary Matchers FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 003_006 Topic 8: Boundary Matchers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic8_boundary_matchers_note.txt"})}),e.jsx(n,{note:"If you search for the word 'Java' without word boundaries, it will accidentally match 'JavaScript', 'JavaBean', and 'EnterpriseJavaBeans'! Always wrap search terms in '\\bJava\\b'! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),j=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 9: Capturing Groups () and Non-Capturing Groups (?:) in java.util.regex\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RegexCapturingGroupsMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: CAPTURING & NON-CAPTURING GROUPS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Parsing Date Format "2026-08-26" using 3 Capturing Groups ():\r
        Pattern datePattern = Pattern.compile("(\\\\d{4})-(\\\\d{2})-(\\\\d{2})");\r
        String inputDate = "Admission Date: 2026-08-26";\r
        Matcher matcher = datePattern.matcher(inputDate);\r
\r
        if (matcher.find()) {\r
            System.out.println(">>> 1. Capturing Groups Breakdown (1-indexed):");\r
            System.out.println("  Group 0 (Entire Match) : " + matcher.group(0));\r
            System.out.println("  Group 1 (Year YYYY)    : " + matcher.group(1));\r
            System.out.println("  Group 2 (Month MM)     : " + matcher.group(2));\r
            System.out.println("  Group 3 (Day DD)       : " + matcher.group(3));\r
        }\r
\r
        // 2. Non-Capturing Group (?:) -> Groups logic without saving memory:\r
        // Matching http or https without creating an extra group:\r
        Pattern urlPattern = Pattern.compile("(?:https?://)?([\\\\w.]+)\\\\b");\r
        Matcher urlMatcher = urlPattern.matcher("Visit https://coderaccotax.com for tutorials");\r
\r
        if (urlMatcher.find()) {\r
            System.out.println("\\n>>> 2. Non-Capturing Group (?:https?://) Demonstration:");\r
            System.out.println("  Group 1 (Domain Only)  : " + urlMatcher.group(1));\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 9: Capturing & Non-Capturing Groups\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GROUPS SUMMARY:\r
   - '()'     : Capturing group (1-indexed: group(1), group(2)).\r
   - 'group(0)': Entire matched expression.\r
   - '(?:)'   : Non-capturing group (groups logic with zero memory overhead).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"What is the difference between a Capturing Group '()' and a Non-Capturing Group '(?:)' in Java regex?",shortAnswer:"A Capturing Group '()' remembers the matched sub-pattern and makes it accessible via 'matcher.group(n)'. A Non-Capturing Group '(?:)' applies grouping logic (such as alternation '(?:http|https)') without storing the matched text in memory, improving performance.",explanation:"Group 0 always refers to the entire matching pattern.",hint:"'()' captures and saves matched text; '(?:)' groups without saving in memory.",level:"Intermediate",codeExample:'Pattern p = Pattern.compile("(?:https?://)(.+)"); // Group 1 contains domain only'}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Extraction Groups"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Capturing Groups ",e.jsx("code",{className:"text-purple-400 font-mono",children:"()"})," & Non-Capturing Groups ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"(?:)"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Extract structural data from raw strings: decomposing dates into year, month, and day components and optimizing performance with non-capturing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(?:)"})," blocks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:j,title:"RegexCapturingGroupsMasteryDemo.java",highlightLines:[7,14,19,20,21,22,27,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Capturing Groups FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:E,title:"Module 003_006 Topic 9: Capturing Groups",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic9_capturing_groups_note.txt"})}),e.jsx(n,{note:"Remember: group(0) is always the ENTIRE match! group(1) is the first pair of parentheses, group(2) is the second pair, and so on! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{k as T,C as a,R as b,M as c,P as d};
