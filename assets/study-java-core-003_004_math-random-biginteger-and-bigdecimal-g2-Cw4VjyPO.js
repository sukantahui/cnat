import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 10: Non-Terminating Decimals: RoundingMode (HALF_UP vs HALF_EVEN Banker's Rounding)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.math.BigDecimal;\r
import java.math.RoundingMode;\r
\r
public class RoundingModesAndScaleMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: RoundingMode (HALF_UP vs HALF_EVEN) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BigDecimal val1 = new BigDecimal("2.5");\r
        BigDecimal val2 = new BigDecimal("3.5");\r
\r
        System.out.println(">>> 1. RoundingMode.HALF_UP (Standard School Math - 0.5 always rounds UP):");\r
        System.out.println("  2.5 -> " + val1.setScale(0, RoundingMode.HALF_UP) + " (Rounds UP to 3)");\r
        System.out.println("  3.5 -> " + val2.setScale(0, RoundingMode.HALF_UP) + " (Rounds UP to 4)");\r
\r
        System.out.println("\\n>>> 2. RoundingMode.HALF_EVEN (Banker's Rounding - IEEE 754 Standard):");\r
        System.out.println("  2.5 -> " + val1.setScale(0, RoundingMode.HALF_EVEN) + " (Rounds to nearest EVEN integer: 2!)");\r
        System.out.println("  3.5 -> " + val2.setScale(0, RoundingMode.HALF_EVEN) + " (Rounds to nearest EVEN integer: 4!)");\r
\r
        System.out.println("\\n>>> WHY BANKERS PREFER HALF_EVEN:");\r
        System.out.println("  - In standard HALF_UP, 0.5 ALWAYS rounds up, introducing a systematic upward bias.");\r
        System.out.println("  - HALF_EVEN rounds half of the numbers up and half down, balancing out statistical errors across millions of transactions!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 10: RoundingMode & Scale\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ROUNDING MODES:\r
   - 'HALF_UP'   : Standard school math (.5 rounds up: 2.5 → 3).\r
   - 'HALF_EVEN' : Banker's rounding (rounds to even: 2.5 → 2, 3.5 → 4).\r
   - 'CEILING'   : Rounds towards $+\\infty$.\r
   - 'FLOOR'     : Rounds towards $-\\infty$.\r
   - 'UNNECESSARY': Asserts exact scale, throws if rounding needed.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is Banker's Rounding ('RoundingMode.HALF_EVEN') and why is it preferred by financial institutions?",shortAnswer:"In standard 'HALF_UP', .5 always rounds up, causing an upward statistical bias over millions of banking transactions. 'HALF_EVEN' rounds towards the nearest even number (2.5 → 2, 3.5 → 4), statistically balancing roundings up and down to minimize cumulative financial drift.",explanation:"HALF_EVEN is the default rounding mode in IEEE 754 and financial standards.",hint:"Rounds towards the nearest even number to eliminate upward rounding bias.",level:"Intermediate",codeExample:"BigDecimal rounded = amount.setScale(2, RoundingMode.HALF_EVEN);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Banker's Precision"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Handling Non-Terminating Decimals: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"HALF_UP"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"HALF_EVEN"})," (Banker's Rounding)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master enterprise rounding algorithms: contrasting standard arithmetic roundups against statistically neutral ",e.jsx("code",{className:"text-purple-300 font-mono",children:"HALF_EVEN"})," Banker's rounding."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"RoundingModesAndScaleMasteryDemo.java",highlightLines:[7,14,15,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Rounding Modes FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 003_004 Topic 10: Rounding Modes and Scale",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic10_rounding_modes_note.txt"})}),e.jsx(r,{note:"Why does a bank use HALF_EVEN? If a bank rounds millions of transactions up by half a cent, they lose millions of dollars a year! HALF_EVEN balances it evenly! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 11: BigDecimal Comparison: compareTo() vs equals() (The Scale Trap)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.math.BigDecimal;\r
import java.util.HashSet;\r
import java.util.Set;\r
import java.util.TreeSet;\r
\r
public class BigDecimalEqualsVsCompareToDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: BigDecimal equals() vs compareTo() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BigDecimal d1 = new BigDecimal("2.0");\r
        BigDecimal d2 = new BigDecimal("2.00");\r
\r
        System.out.println(">>> 1. Comparing '2.0' (scale=1) vs '2.00' (scale=2):");\r
        System.out.println("  d1.scale() : " + d1.scale());\r
        System.out.println("  d2.scale() : " + d2.scale());\r
\r
        System.out.println("\\n>>> 2. Equality Testing:");\r
        System.out.println("  d1.equals(d2)          : " + d1.equals(d2) + " (FALSE! equals checks BOTH numeric value AND scale!)");\r
        System.out.println("  d1.compareTo(d2) == 0  : " + (d1.compareTo(d2) == 0) + " (TRUE! compareTo compares ONLY mathematical value)");\r
\r
        System.out.println("\\n>>> 3. Impact on Collections (HashSet vs TreeSet):");\r
        Set<BigDecimal> hashSet = new HashSet<>();\r
        hashSet.add(d1);\r
        hashSet.add(d2);\r
        System.out.println("  HashSet size (uses equals)    : " + hashSet.size() + " (Contains BOTH 2.0 and 2.00!)");\r
\r
        Set<BigDecimal> treeSet = new TreeSet<>();\r
        treeSet.add(d1);\r
        treeSet.add(d2);\r
        System.out.println("  TreeSet size (uses compareTo) : " + treeSet.size() + " (Contains ONLY 1 element!)");\r
\r
        System.out.println("\\n>>> GOLDEN RULE: ALWAYS compare BigDecimal numerical values with 'compareTo() == 0'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 11: BigDecimal Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EQUALITY COMPARISON:\r
   - 'a.equals(b)'      : Compares VALUE + SCALE ('2.0' != '2.00').\r
   - 'a.compareTo(b)==0': Compares MATHEMATICAL VALUE ONLY ('2.0' == '2.00').\r
   - HashSet uses 'equals()'; TreeSet uses 'compareTo()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:`Why does 'new BigDecimal("2.0").equals(new BigDecimal("2.00"))' return false in Java?`,shortAnswer:"'BigDecimal.equals()' checks both numerical value AND scale factor. Since scale 1 != scale 2, equals() returns false. To compare mathematical values regardless of scale, ALWAYS use 'a.compareTo(b) == 0'.",explanation:"This scale sensitivity causes duplicate entries in HashSets and HashMaps.",hint:"equals() checks both value and scale; compareTo() checks only numeric value.",level:"Intermediate",codeExample:"boolean isEqual = (a.compareTo(b) == 0); // Scale-agnostic equality"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Scale Sensitivity Trap"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BigDecimal"})," Comparison: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"compareTo()"})," vs ",e.jsx("code",{className:"text-rose-400 font-mono",children:"equals()"})," (Scale Sensitivity)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the cardinal rule of BigDecimal equality: diagnosing why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2.0"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2.00"})," fail with ",e.jsx("code",{className:"text-rose-400 font-mono",children:"equals()"}),", and handling HashSet vs TreeSet deduplication."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"BigDecimalEqualsVsCompareToDemo.java",highlightLines:[7,17,18,25,26,31,32,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"BigDecimal Comparison FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 003_004 Topic 11: BigDecimal Comparison",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic11_bigdecimal_comparison_note.txt"})}),e.jsx(r,{note:"If you put new BigDecimal('2.0') and new BigDecimal('2.00') in a HashSet, it will store TWO items because their scale is different! Always use compareTo() for numeric comparison! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 12: java.math.BigInteger: Arbitrary-Precision Integers for Cryptography\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.math.BigInteger;\r
\r
public class BigIntegerFoundationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: java.math.BigInteger FOUNDATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Exceeding 64-bit Long Maximum Limit (Long.MAX_VALUE = 9,223,372,036,854,775,807):");\r
\r
        // Storing a massive 50-digit number impossible for primitive types:\r
        BigInteger nationalDebt = new BigInteger("98765432109876543210987654321098765432109876543210");\r
        System.out.println("  Massive BigInteger : " + nationalDebt);\r
        System.out.println("  Bit Length         : " + nationalDebt.bitLength() + " bits");\r
\r
        // 2. Exact Factorial of 50 (Massive number calculation):\r
        BigInteger fact = BigInteger.ONE;\r
        for (int i = 2; i <= 50; i++) {\r
            fact = fact.multiply(BigInteger.valueOf(i));\r
        }\r
\r
        System.out.println("\\n>>> 2. Exact Calculation of 50! (Factorial 50):");\r
        System.out.println("  50! = " + fact);\r
\r
        System.out.println("\\n>>> NOTE: BigInteger size is limited ONLY by available JVM Heap RAM!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 12: BigInteger Foundations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BIGINTEGER ESSENTIALS:\r
   - Represents integers of arbitrary length.\r
   - Constants: 'BigInteger.ZERO', 'ONE', 'TWO', 'TEN'.\r
   - Immutable and thread-safe.\r
   - Essential for RSA cryptography and prime factorization.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is 'java.math.BigInteger' and what is the maximum number of digits it can store?",shortAnswer:"'BigInteger' is an immutable arbitrary-precision integer representation in Java. It is not constrained by 32-bit or 64-bit hardware limits—it can hold integers with millions of digits, limited only by available JVM heap RAM.",explanation:"Powers RSA public-key encryption, blockchain signatures, and astronomical math.",hint:"Arbitrary-precision immutable integer limited only by JVM heap memory.",level:"Beginner",codeExample:'BigInteger huge = new BigInteger("123456789012345678901234567890");'}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Infinite Integer Precision"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.math.BigInteger"}),": Arbitrary-Precision Integers for Cryptography"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Break free from 64-bit ",e.jsx("code",{className:"text-amber-400 font-mono",children:"long"})," boundaries: computing exact 50-digit factorials and understanding infinite integer memory structures in RAM."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"BigIntegerFoundationsDemo.java",highlightLines:[7,17,18,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"BigInteger FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 003_004 Topic 12: BigInteger Foundations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic12_biginteger_foundations_note.txt"})}),e.jsx(r,{note:"If you need to calculate 100! (factorial of 100) in Java, long overflows at 21!. BigInteger handles 10,000! effortlessly in milliseconds! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 13: BigInteger Cryptographic Operations: modPow, isProbablePrime, gcd (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.math.BigInteger;\r
import java.security.SecureRandom;\r
\r
public class BigIntegerCryptoAndGcdCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: BigInteger CRYPTO & MATH OPERATIONS CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Greatest Common Divisor (GCD / HCF):\r
        BigInteger num1 = new BigInteger("1071");\r
        BigInteger num2 = new BigInteger("462");\r
        BigInteger gcd = num1.gcd(num2);\r
        System.out.println(">>> 1. Euclidean GCD (1071, 462) = " + gcd + " (HCF)");\r
\r
        // 2. Generating Cryptographic 512-bit Probable Prime for RSA Keys:\r
        SecureRandom sr = new SecureRandom();\r
        BigInteger primeCandidate = BigInteger.probablePrime(512, sr);\r
        System.out.println("\\n>>> 2. Generated 512-bit RSA Probable Prime:");\r
        System.out.println("  Prime: " + primeCandidate);\r
        System.out.println("  isProbablePrime(100 certainty)? " + primeCandidate.isProbablePrime(100));\r
\r
        // 3. Modular Exponentiation: (base^exponent) mod modulus (Core of RSA Encryption):\r
        BigInteger base = new BigInteger("65");\r
        BigInteger exp = new BigInteger("17");\r
        BigInteger mod = new BigInteger("3233");\r
        BigInteger cipher = base.modPow(exp, mod);\r
\r
        System.out.println("\\n>>> 3. Modular Exponentiation: modPow(65^17 mod 3233):");\r
        System.out.println("  Cipher Output: " + cipher + " (Calculated via fast Montgomery squaring)");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 003_004 MATH, RANDOM & BIGDECIMAL 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 13: BigInteger Crypto & GCD Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 003_004 SUMMARY:\r
   - 'java.lang.Math' provides static constants and exact overflow math.\r
   - 'SecureRandom' is mandatory for tokens and OTPs.\r
   - IEEE 754 float/double fails for money; NEVER use for finance.\r
   - 'BigDecimal' provides exact monetary precision (use String constructor).\r
   - Use 'compareTo() == 0' instead of 'equals()' for BigDecimal values.\r
   - 'BigInteger' powers RSA cryptography with 'modPow()', 'gcd()', and 'probablePrime()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How does 'BigInteger.modPow(exp, m)' optimize massive modular exponentiations for RSA cryptography?",shortAnswer:"Instead of computing the gigantic 'base^exp' number first (which would consume petabytes of RAM) and then applying modulo, 'modPow()' performs intermediate modulo reductions on every step using the Fast Modular Squaring Algorithm (Montgomery Reduction).",explanation:"Essential foundation for RSA encryption and Diffie-Hellman key exchanges.",hint:"Applies modulo at every intermediate multiplication step to prevent memory explosion.",level:"Advanced",codeExample:"BigInteger cipher = msg.modPow(publicKey, modulus);"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Cryptography Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BigInteger"})," Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"gcd()"}),", ",e.jsx("code",{className:"text-purple-400 font-mono",children:"modPow()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"probablePrime()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build advanced cryptographic pipelines: generating 512-bit RSA prime candidates, calculating greatest common divisors, and executing modular exponentiation with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"modPow()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:y,title:"BigIntegerCryptoAndGcdCapstoneDemo.java",highlightLines:[7,16,17,18,23,24,30,31,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Crypto Math FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 003_004 Topic 13: BigInteger Crypto Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic13_crypto_capstone_note.txt"})}),e.jsx(r,{note:"Congratulations on completing Module 003_004! You have mastered java.lang.Math, SecureRandom, IEEE 754 precision dilemmas, enterprise BigDecimal financial accounting, and cryptographic BigInteger operations! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{N as T,j as a,v as b,I as c};
