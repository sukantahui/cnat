import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 10: Backreferences (\\\\1, \\\\2): Detecting Repeated Words & Duplicate Tokens\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RegexBackreferencesMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: REGEX BACKREFERENCES (\\\\1, \\\\2) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Finding duplicate consecutive words (e.g. "the the" typo):\r
        // Pattern: (\\\\b\\\\w+) matches a word -> \\\\s+ spaces -> \\\\1 matches the EXACT same word captured in Group 1!\r
        Pattern duplicateWordPattern = Pattern.compile("\\\\b(\\\\w+)\\\\s+\\\\1\\\\b", Pattern.CASE_INSENSITIVE);\r
\r
        String sampleArticle = "Java is the the best language for for enterprise backend systems.";\r
        Matcher matcher = duplicateWordPattern.matcher(sampleArticle);\r
\r
        System.out.println(">>> 1. Original Text with Grammatical Typos:");\r
        System.out.println("  "" + sampleArticle + """);\r
\r
        System.out.println("\\n>>> 2. Detecting Repeated Words via Backreference \\\\1:");\r
        while (matcher.find()) {\r
            System.out.printf("  Duplicate Found: '%s' (Word: '%s')%n", matcher.group(0), matcher.group(1));\r
        }\r
\r
        // Replacing duplicate words automatically:\r
        String cleanedArticle = duplicateWordPattern.matcher(sampleArticle).replaceAll("$1");\r
        System.out.println("\\n>>> 3. Sanitized Text via replaceAll("$1"):");\r
        System.out.println("  "" + cleanedArticle + """);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 10: Regex Backreferences\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BACKREFERENCE RULES:\r
   - In Pattern: '\\1', '\\2' matches content of Group 1, Group 2.\r
   - In Replacement: '$1', '$2' substitutes Group 1, Group 2 text.\r
   - Ideal for grammar linters, duplicate word detection, and XML tag matching.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"How do Backreferences (like '\\1') work in regular expressions and what is '$1' in replacement strings?",shortAnswer:`Inside the regex pattern, '\\1' refers to the exact text captured by the first capturing group '()', allowing detection of duplicate words (e.g. '(\\b\\w+)\\s+\\1'). In replacement strings (e.g. 'replaceAll("$1")'), '$1' inserts the text captured by Group 1.`,explanation:"Backreferences dynamically match the evaluated content, not just the pattern structure.",hint:"\\1 matches captured group text inside pattern; $1 inserts captured text during replacement.",level:"Intermediate",codeExample:'str.replaceAll("(\\\\b\\\\w+)\\\\s+\\\\1", "$1"); // Removes duplicate words'}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Self-Referencing Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Backreferences (",e.jsx("code",{className:"text-amber-400 font-mono",children:"\\1"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"\\2"}),"): Detecting Duplicate Words & Typos"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build intelligent grammar linters: matching duplicate consecutive words with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"\\1"})," and deduplicating phrases with replacement tokens ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"$1"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"RegexBackreferencesMasteryDemo.java",highlightLines:[7,15,17,23,24,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Backreferences FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 003_006 Topic 10: Regex Backreferences",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic10_backreferences_note.txt"})}),e.jsx(r,{note:"Backreferences are so powerful! With '\\\\b(\\\\w+)\\\\s+\\\\1\\\\b' you can scan an entire 500-page book and instantly highlight every single duplicate word typo! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 11: Matcher Methods: matches(), find(), group(), start(), end(), replaceAll()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class MatcherMethodsComprehensiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: Matcher METHODS COMPREHENSIVE SUITE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String rawData = "Student Swadeep has phone 9830012345, while Tuhina has 9830054321.";\r
        Pattern phonePattern = Pattern.compile("\\\\b\\\\d{10}\\\\b");\r
        Matcher matcher = phonePattern.matcher(rawData);\r
\r
        // 1. matches() vs find():\r
        // matches() checks if the ENTIRE string matches; find() searches for substrings!\r
        System.out.println(">>> 1. matches() vs find():");\r
        System.out.println("  matcher.matches() : " + matcher.matches() + " (FALSE because rawData has other words!)");\r
        matcher.reset(); // Reset cursor after matches()!\r
\r
        // 2. find(), group(), start(), end():\r
        System.out.println("\\n>>> 2. find() Substring Search:");\r
        while (matcher.find()) {\r
            System.out.printf("  Phone Number: %s [Range: %d to %d]%n",\r
                    matcher.group(), matcher.start(), matcher.end());\r
        }\r
\r
        // 3. Masking phone numbers with replaceAll():\r
        String maskedData = matcher.replaceAll("XXXXXXXXXX");\r
        System.out.println("\\n>>> 3. Masked Sensitive Output via replaceAll():");\r
        System.out.println("  " + maskedData);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 11: Matcher Methods Comprehensive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MATCHER METHODS:\r
   - 'matches()'     : Asserts entire string matches pattern.\r
   - 'find()'        : Searches for next matching substring.\r
   - 'reset()'       : Resets search cursor to beginning.\r
   - 'replaceAll()'  : Replaces all matching substrings.\r
   - 'replaceFirst()': Replaces only first match.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is the critical behavioral difference between 'matcher.matches()' and 'matcher.find()'?",shortAnswer:"'matcher.matches()' requires the ENTIRE input string to match the pattern from start to finish. 'matcher.find()' searches for the NEXT occurrence of a matching substring anywhere within the text without requiring the whole string to match.",explanation:"If you call matches(), you must call matcher.reset() before using find().",hint:"matches() validates the whole string; find() searches for substring matches.",level:"Beginner",codeExample:`boolean fullMatch = m.matches(); // Whole string
boolean subMatch = m.find(); // Substring search`}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Matcher Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Matcher"})," Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"matches()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"find()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"start()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"replaceAll()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the complete Matcher search-and-replace toolbox: contrasting full validation against substring searching, cursor resets, and phone number data masking."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"MatcherMethodsComprehensiveDemo.java",highlightLines:[7,18,19,23,24,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Matcher Methods FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 003_006 Topic 11: Matcher Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic11_matcher_methods_note.txt"})}),e.jsx(r,{note:"If you call matcher.matches() and it returns false, remember that the internal pointer is now at the end of the string! Call matcher.reset() before running matcher.find()! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 12: Advanced Matcher Transformations: appendReplacement(), appendTail(), replaceAll(Function)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class AdvancedMatcherTransformationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: ADVANCED MATCHER TRANSFORMATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String invoiceText = "Item A costs 500 INR, Item B costs 1200 INR, Item C costs 850 INR.";\r
\r
        // Dynamic replacement using Matcher.replaceAll(Function) (Java 9+):\r
        // Converting all INR amounts with an 18% GST addition:\r
        Pattern amountPattern = Pattern.compile("(\\\\d+)\\\\s+INR");\r
        Matcher matcher = amountPattern.matcher(invoiceText);\r
\r
        String updatedInvoice = matcher.replaceAll(matchResult -> {\r
            int originalPrice = Integer.parseInt(matchResult.group(1));\r
            int priceWithGst = (int) (originalPrice * 1.18);\r
            return priceWithGst + " INR (Incl. 18% GST)";\r
        });\r
\r
        System.out.println(">>> 1. Original Invoice Statement:");\r
        System.out.println("  " + invoiceText);\r
\r
        System.out.println("\\n>>> 2. Dynamically Computed GST Invoice (via Java 9 replaceAll Function):");\r
        System.out.println("  " + updatedInvoice);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 12: Advanced Matcher Transformations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DYNAMIC REPLACEMENT (Java 9+):\r
   - 'matcher.replaceAll(matchResult → ...)'\r
   - Eliminates legacy 'appendReplacement' / 'appendTail' boilerplate.\r
   - Evaluates lambda per matching token.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How does the Java 9 'Matcher.replaceAll(Function<MatchResult, String>)' method revolutionize text transformations?",shortAnswer:"It allows passing a lambda function to compute dynamic replacement values on-the-fly for every individual match (such as parsing numeric values, applying tax math, or querying databases) without manual StringBuffer appendReplacement loops.",explanation:"Introduced in Java 9 to modernize Matcher functional text pipelines.",hint:"Allows computing replacement text dynamically using lambda expressions.",level:"Intermediate",codeExample:"String res = m.replaceAll(mr → mr.group().toUpperCase());"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Functional Transformations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Advanced Matcher Transformations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"replaceAll(Function)"})," in Java 9+"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build dynamic text processing pipelines: computing math calculations and applying GST taxes directly inside regex replacement lambdas."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"AdvancedMatcherTransformationsDemo.java",highlightLines:[7,17,18,20,21,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Advanced Matcher FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 003_006 Topic 12: Matcher Transformations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic12_matcher_transformations_note.txt"})}),e.jsx(r,{note:"In modern Java (Java 9+), you can pass a lambda directly to matcher.replaceAll()! You can convert currencies, capitalize names, or calculate taxes in 3 lines of code! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 13: Enterprise Validation Recipes: Email, Mobile (+91), PAN Card, IPv4 Address\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Pattern;\r
\r
public class EnterpriseValidationRecipesDemo {\r
\r
    // 1. Email Address (OWASP Standard):\r
    public static final Pattern EMAIL_PAT = Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,6}$");\r
\r
    // 2. Indian Mobile Number (+91 followed by 10 digits starting with 6,7,8,9):\r
    public static final Pattern INDIAN_MOBILE_PAT = Pattern.compile("^(\\\\+91)?[6-9]\\\\d{9}$");\r
\r
    // 3. Indian Income Tax PAN Card (5 Letters + 4 Digits + 1 Letter):\r
    public static final Pattern PAN_CARD_PAT = Pattern.compile("^[A-Z]{5}[0-9]{4}[A-Z]$");\r
\r
    // 4. IPv4 Network Address (0-255 octets):\r
    public static final Pattern IPV4_PAT = Pattern.compile("^((25[0-5]|2[0-4]\\\\d|[01]?\\\\d\\\\d?)\\\\.){3}(25[0-5]|2[0-4]\\\\d|[01]?\\\\d\\\\d?)$");\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: ENTERPRISE VALIDATION RECIPES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Email Validation (swadeep.paul@coderaccotax.com): " +\r
                EMAIL_PAT.matcher("swadeep.paul@coderaccotax.com").matches());\r
\r
        System.out.println(">>> 2. Indian Mobile Validation (+919830012345): " +\r
                INDIAN_MOBILE_PAT.matcher("+919830012345").matches());\r
\r
        System.out.println(">>> 3. Indian PAN Card Validation (ABCDE1234F): " +\r
                PAN_CARD_PAT.matcher("ABCDE1234F").matches());\r
\r
        System.out.println(">>> 4. IPv4 Address Validation (192.168.1.100): " +\r
                IPV4_PAT.matcher("192.168.1.100").matches());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 13: Enterprise Validation Recipes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ENTERPRISE RECIPES:\r
   - Email  : '^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$'\r
   - Mobile : '^(\\+91)?[6-9]\\d{9}$'\r
   - PAN    : '^[A-Z]{5}[0-9]{4}[A-Z]$'\r
   - IPv4   : '^((25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(...)$'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is the standard regular expression for validating an Indian Mobile Number with optional '+91' country code?",shortAnswer:"'^(\\+91)?[6-9]\\d{9}$'. This pattern allows an optional '+91' prefix, mandates that the first subscriber digit is 6, 7, 8, or 9, followed by exactly 9 more decimal digits (total 10 subscriber digits).",explanation:"Widely used across Indian fintech, banking, and telecom verification gates.",hint:"Starts with optional +91, first digit 6-9, followed by 9 digits.",level:"Intermediate",codeExample:'boolean valid = phone.matches("^(\\\\+91)?[6-9]\\\\d{9}$");'}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Production Recipes"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Common Validation Recipes: Email, Indian Phone (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"+91"}),"), PAN Card & IPv4"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build production-ready authentication and billing filters: pre-compiling validated recipes for Indian mobile numbers, income tax PAN cards, and RFC-compliant emails."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"EnterpriseValidationRecipesDemo.java",highlightLines:[7,12,15,18,21,27,30,33,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Validation Recipes FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 003_006 Topic 13: Validation Recipes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic13_validation_recipes_note.txt"})}),e.jsx(r,{note:"Keep these 4 validation patterns handy in your utility class! You will use them in almost every Spring Boot microservice you write at Barrackpore. — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Java Core Tutorial - Module 003_006: Regular Expressions (java.util.regex)\r
 * Topic 14: Regex Performance Cautions: Catastrophic Backtracking & ReDoS Security (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.regex;\r
\r
import java.util.regex.Matcher;\r
import java.util.regex.Pattern;\r
\r
public class RedosSecurityAndCatastrophicBacktrackingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: ReDoS SECURITY & BACKTRACKING CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS CATASTROPHIC BACKTRACKING (ReDoS - Regular Expression Denial of Service)?");\r
        System.out.println("  - Occurs when nested quantifiers like '(a+)+$' encounter non-matching input ('aaaaaaaaaaaaX').");\r
        System.out.println("  - The NFA regex engine tries 2^N permutation paths, causing CPU to spike to 100% and freezing the server!");\r
\r
        // 2. DEFENSIVE MITIGATION 1: Using Possessive Quantifiers (++ or *+)\r
        // Possessive quantifiers NEVER backtrack:\r
        Pattern safePossessivePattern = Pattern.compile("([a-z]++)++$");\r
        String evilInput = "aaaaaaaaaaaaaaaaaaaaaaaaaaaa!";\r
\r
        long start = System.currentTimeMillis();\r
        boolean matchResult = safePossessivePattern.matcher(evilInput).matches();\r
        long elapsed = System.currentTimeMillis() - start;\r
\r
        System.out.println("\\n>>> 2. Testing Possessive Quantifier with Evil Input:");\r
        System.out.printf("  Execution Time: %d ms (Instant rejection! Zero CPU freeze!)%n", elapsed);\r
        System.out.println("  Match Result  : " + matchResult);\r
\r
        System.out.println("\\n>>> 3. THE 3 GOLDEN RULES FOR SAFE REGEX:");\r
        System.out.println("  1. NEVER nest quantifiers: avoid (a+)+ or (.*a)*");\r
        System.out.println("  2. Use Possessive Quantifiers (++) or Atomic Groups when appropriate.");\r
        System.out.println("  3. Set strict maximum character length constraints on user inputs before regex evaluation!");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 003_006 REGULAR EXPRESSIONS (PATTERN & MATCHER) 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_006: Regular Expressions (Regex)\r
Topic 14: ReDoS & Performance Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 003_006 SUMMARY:\r
   - Pattern (compiled, thread-safe) vs Matcher (stateful, single-threaded).\r
   - Flags: CASE_INSENSITIVE, MULTILINE, DOTALL.\r
   - Meta-characters: \\d, \\s, \\w (remember Java double backslash: \\\\d).\r
   - Character classes: [abc], [^abc], [a-zA-Z].\r
   - Greedy (*) vs Reluctant (*?) vs Possessive (*+).\r
   - Capturing groups () and Backreferences (\\\\1).\r
   - Prevent ReDoS by avoiding nested quantifiers '(a+)+'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"What is Regular Expression Denial of Service (ReDoS) and how do Possessive Quantifiers prevent it?",shortAnswer:"ReDoS is a security vulnerability where an attacker sends a crafted string to a regex containing nested greedy quantifiers (e.g. '(a+)+$'), causing exponential O(2^N) catastrophic backtracking that exhausts CPU resources and crashes the server. Possessive quantifiers ('(a++)++') never backtrack, failing instantly in O(N) linear time.",explanation:"Ranked among top API security vulnerabilities under OWASP Top 10.",hint:"Caused by nested greedy quantifiers backtracking exponentially; solved via possessive quantifiers.",level:"Advanced",codeExample:'Pattern safe = Pattern.compile("([a-z]++)++$"); // Possessive quantifier'}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_006 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Security Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Regex Performance Cautions: Catastrophic Backtracking & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"ReDoS"})," Security"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Defend enterprise web applications against CPU exhaustion attacks: diagnosing exponential backtracking traps and writing immune possessive quantifier algorithms."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:A,title:"RedosSecurityAndCatastrophicBacktrackingDemo.java",highlightLines:[7,14,15,19,20,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"ReDoS Security FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:v,title:"Module 003_006 Topic 14: ReDoS Security Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_006_topic14_redos_security_note.txt"})}),e.jsx(r,{note:"Congratulations on completing Module 003_006! You have mastered java.util.regex, Pattern and Matcher, boundary anchors, capturing groups, backreferences, and ReDoS security defenses! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{P as T,k as a,I as b,M as c,w as d};
