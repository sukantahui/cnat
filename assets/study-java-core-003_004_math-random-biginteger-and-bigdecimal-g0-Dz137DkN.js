import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 0: The java.lang.Math Utility Class: Constants (PI, E) & Pure Static Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
public class MathClassOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.lang.Math ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Architecture of java.lang.Math:");\r
        System.out.println("  - Marked 'public final class Math' (Cannot be extended).");\r
        System.out.println("  - Private constructor 'private Math() {}' (Cannot be instantiated with 'new').");\r
        System.out.println("  - 100% of methods and constants are static!");\r
\r
        System.out.println("\\n>>> 2. Fundamental Mathematical Constants:");\r
        System.out.println("  Math.PI : " + Math.PI + " (Ratio of circumference to diameter)");\r
        System.out.println("  Math.E  : " + Math.E + " (Euler's number base of natural logs)");\r
\r
        // Calculating circle area:\r
        double radius = 7.0; // In meters\r
        double area = Math.PI * radius * radius;\r
        System.out.printf("\\n>>> 3. Circle Area (r=%.1f m) = %.4f sq.m%n", radius, area);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 0: java.lang.Math Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MATH CLASS DESIGN:\r
   - 'public final class Math'.\r
   - Private constructor (no instantiation).\r
   - Constants: 'Math.PI' (3.14159...), 'Math.E' (2.71828...).\r
   - All methods are 'static'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Why does 'java.lang.Math' have a private constructor and why can it not be instantiated?",shortAnswer:"'java.lang.Math' is a utility class containing only static constants (PI, E) and static methods. Having a private constructor prevents accidental instantiation ('new Math()'), and being declared 'final' prevents subclassing.",explanation:"Standard design pattern for pure utility helper classes.",hint:"Pure static utility class; private constructor prevents instantiation.",level:"Beginner",codeExample:"double circle = Math.PI * Math.pow(radius, 2);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Scientific Math Engine"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang.Math"})," Utility Class: Constants & Static Architecture"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Explore Java's core mathematical utility engine: private constructor design patterns, static constant precision (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Math.PI"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Math.E"}),"), and scientific calculations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"MathClassOverviewDemo.java",highlightLines:[7,13,14,15,19,20,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Math Architecture FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 003_004 Topic 0: java.lang.Math Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic0_math_overview_note.txt"})}),e.jsx(r,{note:"Math is in the 'java.lang' package, so you NEVER need an import statement to use Math.PI or Math.sqrt()! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 1: Math Methods: abs(), max(), min(), round(), ceil(), floor(), sqrt(), pow()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
public class MathMethodsCatalogDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: Math METHODS CATALOG - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Rounding & Bounds Methods:");\r
        System.out.println("  Math.abs(-45.8)   : " + Math.abs(-45.8) + " (Absolute distance from 0)");\r
        System.out.println("  Math.ceil(4.1)    : " + Math.ceil(4.1) + " (Rounds UP to nearest integer)");\r
        System.out.println("  Math.floor(4.9)   : " + Math.floor(4.9) + " (Rounds DOWN to nearest integer)");\r
        System.out.println("  Math.round(4.5)   : " + Math.round(4.5) + " (Standard round half-up)");\r
\r
        System.out.println("\\n>>> 2. Power & Roots:");\r
        System.out.println("  Math.pow(2, 8)    : " + Math.pow(2, 8) + " (2 to the power 8 = 256.0)");\r
        System.out.println("  Math.sqrt(144)    : " + Math.sqrt(144) + " (Square root = 12.0)");\r
        System.out.println("  Math.cbrt(27)     : " + Math.cbrt(27) + " (Cube root = 3.0)");\r
\r
        System.out.println("\\n>>> 3. Extremes & Trigonometry:");\r
        System.out.println("  Math.max(100, 250): " + Math.max(100, 250));\r
        System.out.println("  Math.min(100, 250): " + Math.min(100, 250));\r
        System.out.println("  Math.sin(Math.PI / 2) : " + Math.sin(Math.PI / 2) + " (sin(90 deg) = 1.0)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 1: Math Methods Catalog\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MATH METHODS CHEATSHEET:\r
   - 'Math.abs(n)'   : Absolute value.\r
   - 'Math.ceil(d)'  : Rounds up → double.\r
   - 'Math.floor(d)' : Rounds down → double.\r
   - 'Math.round(d)' : Nearest integer → long.\r
   - 'Math.pow(a, b)': $a^b$ → double.\r
   - 'Math.sqrt(d)'  : Square root → double.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is the behavioral difference between 'Math.ceil()', 'Math.floor()', and 'Math.round()'?",shortAnswer:"'Math.ceil(x)' always rounds UP towards positive infinity (ceil(4.1) → 5.0). 'Math.floor(x)' always rounds DOWN towards negative infinity (floor(4.9) → 4.0). 'Math.round(x)' rounds to the nearest mathematical integer (half-up: round(4.5) → 5).",explanation:"ceil and floor return double; round returns int or long.",hint:"ceil rounds up; floor rounds down; round rounds to nearest whole number.",level:"Beginner",codeExample:`Math.ceil(4.1); // 5.0
Math.floor(4.9); // 4.0
Math.round(4.5); // 5`}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Method Catalog"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Math Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ceil()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"floor()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"round()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"sqrt()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the complete mathematical library: directional ceiling/floor bounds, precision exponents with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"pow()"}),", and trigonometric calculations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"MathMethodsCatalogDemo.java",highlightLines:[7,14,15,16,17,21,22,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Math Methods FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 003_004 Topic 1: Math Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic1_math_methods_note.txt"})}),e.jsx(r,{note:"If you are calculating pagination in a web app with 21 items and 10 per page, write '(int) Math.ceil(21.0 / 10)' to get 3 pages! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 2: Exact Arithmetic with Overflow Detection: Math.addExact(), multiplyExact() (Java 8+)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
public class ExactArithmeticOverflowDetectionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: EXACT ARITHMETIC OVERFLOW DETECTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int max = Integer.MAX_VALUE; // 2,147,483,647\r
\r
        // 1. STANDARD JAVA ARITHMETIC (SILENT WRAPAROUND DISASTER):\r
        int silentOverflow = max + 1;\r
        System.out.println(">>> 1. Standard Arithmetic with '+':");\r
        System.out.println("  Integer.MAX_VALUE + 1 = " + silentOverflow + " (SILENT WRAPAROUND TO NEGATIVE!)");\r
\r
        // 2. JAVA 8+ EXACT ARITHMETIC (Throws ArithmeticException on Overflow):\r
        System.out.println("\\n>>> 2. Java 8+ Math.addExact():");\r
        try {\r
            int safeResult = Math.addExact(max, 1);\r
            System.out.println("  Result: " + safeResult);\r
        } catch (ArithmeticException e) {\r
            System.out.println("  [PROTECTION DETECTED] ArithmeticException: " + e.getMessage());\r
            System.out.println("  Explanation: Math.addExact prevented silent financial corruption!");\r
        }\r
\r
        System.out.println("\\n>>> 3. Other Java 8+ Exact Arithmetic Methods:");\r
        System.out.println("  - Math.subtractExact(a, b)");\r
        System.out.println("  - Math.multiplyExact(a, b)");\r
        System.out.println("  - Math.incrementExact(a)");\r
        System.out.println("  - Math.decrementExact(a)");\r
        System.out.println("  - Math.negateExact(a)");\r
        System.out.println("  - Math.toIntExact(longVal) (Safely converts long to int or throws)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 2: Exact Arithmetic (Java 8+)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXACT ARITHMETIC RULES:\r
   - 'Math.addExact(x, y)'       → Throws ArithmeticException on overflow.\r
   - 'Math.multiplyExact(x, y)'  → Throws ArithmeticException on overflow.\r
   - 'Math.toIntExact(longVal)'  → Safe downcast from long to int.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why were exact arithmetic methods like 'Math.addExact()' and 'Math.multiplyExact()' introduced in Java 8?",shortAnswer:"Standard primitive arithmetic (+, *, -) overflows silently by wrapping around (e.g. Integer.MAX_VALUE + 1 becomes negative) without throwing errors. Java 8 exact methods actively detect overflow and throw 'ArithmeticException', preventing silent financial calculation corruption.",explanation:"Use Math.toIntExact(long) to safely cast longs to ints without data loss.",hint:"Prevents silent integer wraparound overflow by throwing ArithmeticException.",level:"Intermediate",codeExample:"int result = Math.addExact(Integer.MAX_VALUE, 1); // Throws ArithmeticException"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Overflow Protection"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Exact Arithmetic with Overflow Detection: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Math.addExact()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"multiplyExact()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Prevent silent integer wraparounds: exploring Java 8 exact arithmetic methods that catch integer overflows and safely downcast with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Math.toIntExact()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ExactArithmeticOverflowDetectionDemo.java",highlightLines:[7,14,15,20,21,28,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Exact Arithmetic FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 003_004 Topic 2: Exact Arithmetic",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic2_exact_arithmetic_note.txt"})}),e.jsx(r,{note:"Silent overflow has caused spacecraft failures and financial loss! Always use Math.addExact() or Math.multiplyExact() when calculating critical account balances. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 3: Pseudo-Random Number Generation: Math.random() vs java.util.Random\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.util.Random;\r
\r
public class PseudoRandomNumberGenerationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: PSEUDO-RANDOM NUMBER GENERATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Using Math.random() -> Returns double in [0.0, 1.0):\r
        double rawRandom = Math.random();\r
        System.out.println(">>> 1. Math.random() Raw Output: " + rawRandom);\r
\r
        // Generating a random integer between min=1 and max=100 (inclusive):\r
        int min = 1, max = 100;\r
        int randomInRange = (int) (Math.random() * (max - min + 1)) + min;\r
        System.out.printf("  Random Number [%d - %d]: %d%n", min, max, randomInRange);\r
\r
        // 2. Using java.util.Random (More flexible API):\r
        Random rng = new Random();\r
        int diceRoll = rng.nextInt(6) + 1; // [1 to 6]\r
        boolean coinFlip = rng.nextBoolean();\r
        double gaussianValue = rng.nextGaussian(); // Normal distribution (mean 0.0, std dev 1.0)\r
\r
        System.out.println("\\n>>> 2. java.util.Random Capabilities:");\r
        System.out.println("  Dice Roll (1-6)    : " + diceRoll);\r
        System.out.println("  Coin Flip (Boolean): " + coinFlip);\r
        System.out.printf("  Gaussian Value     : %.4f%n", gaussianValue);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 3: Pseudo-Random Generation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RANDOM GENERATION FORMULAS:\r
   - 'Math.random()' returns '[0.0, 1.0)'.\r
   - Range [min, max]: '(int)(Math.random() * (max - min + 1)) + min'.\r
   - 'Random.nextInt(bound)' returns '[0, bound - 1]'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,M=[{question:"What is the formula to generate a random integer between 'min' and 'max' inclusive using 'Math.random()'?",shortAnswer:"'(int) (Math.random() * (max - min + 1)) + min'. Alternatively, using 'java.util.Random', you can write: 'random.nextInt((max - min) + 1) + min'.",explanation:"Math.random() internally delegates to a singleton java.util.Random instance.",hint:"Formula: (int)(Math.random() * (max - min + 1)) + min.",level:"Beginner",codeExample:"int roll = (int) (Math.random() * 6) + 1; // Dice roll 1 to 6"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"RNG Foundations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Generating Pseudo-Random Numbers with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Math.random()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Random"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to generate bounded random integers, coin flips, and Gaussian normal distributions using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Math.random()"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.util.Random"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"PseudoRandomNumberGenerationDemo.java",highlightLines:[7,16,20,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"RNG FAQs",questions:M})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 003_004 Topic 3: Random Number Generation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic3_random_numbers_note.txt"})}),e.jsx(r,{note:"Math.random() is great for simple games or dice rolls, but NEVER use it for generating banking OTPs or passwords because it is predictable! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 4: Cryptographically Secure Random: java.security.SecureRandom (OTPs, Tokens, Salt)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.security.SecureRandom;\r
import java.util.Base64;\r
\r
public class SecureRandomSecurityMasteryDemo {\r
\r
    public static String generateOtp(int length) {\r
        SecureRandom sr = new SecureRandom();\r
        StringBuilder otp = new StringBuilder(length);\r
        for (int i = 0; i < length; i++) {\r
            otp.append(sr.nextInt(10)); // Digits 0-9\r
        }\r
        return otp.toString();\r
    }\r
\r
    public static String generateSecurityToken(int byteLength) {\r
        SecureRandom sr = new SecureRandom();\r
        byte[] salt = new byte[byteLength];\r
        sr.nextBytes(salt); // Fills buffer with OS entropy randomness\r
        return Base64.getUrlEncoder().withoutPadding().encodeToString(salt);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: CRYPTOGRAPHICALLY SECURE RANDOM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Generating 6-Digit Banking OTP for Barrackpore Auth:");\r
        String otp = generateOtp(6);\r
        System.out.println("  Secure 6-Digit OTP: " + otp);\r
\r
        System.out.println("\\n>>> 2. Generating 32-Byte Cryptographic Session Token / Salt:");\r
        String sessionToken = generateSecurityToken(32);\r
        System.out.println("  Session Token (Base64): " + sessionToken);\r
\r
        System.out.println("\\n>>> WHY SecureRandom IS MANDATORY FOR SECURITY:");\r
        System.out.println("  - java.util.Random uses a simple Linear Congruential Formula (predictable after 2 numbers!).");\r
        System.out.println("  - SecureRandom collects OS hardware entropy (/dev/urandom or Windows CryptoAPI).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 4: java.security.SecureRandom\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SECURE RANDOM RULES:\r
   - 'java.util.Random' → Predictable (Games/Simulations only).\r
   - 'SecureRandom' → Cryptographically secure (OTPs, Tokens, Salt).\r
   - Collects OS entropy (/dev/urandom / CryptoAPI).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"Why must 'java.security.SecureRandom' be used instead of 'java.util.Random' for generating authentication tokens, OTPs, and password salts?",shortAnswer:"'java.util.Random' uses a predictable linear congruential formula with a 48-bit seed. An attacker observing two consecutive random numbers can easily calculate all future numbers. 'SecureRandom' gathers non-deterministic entropy from the operating system, making it cryptographically unpredictable.",explanation:"Mandatory compliance requirement under OWASP and PCI-DSS standards.",hint:"Uses OS hardware entropy to prevent mathematical sequence prediction.",level:"Intermediate",codeExample:"SecureRandom sr = new SecureRandom(); byte[] salt = new byte[16]; sr.nextBytes(salt);"}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Enterprise Security"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Cryptographically Secure Random: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.security.SecureRandom"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build bulletproof authentication pipelines: generating 6-digit banking OTPs, password hashing salts, and cryptographically unpredictable tokens via OS hardware entropy."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"SecureRandomSecurityMasteryDemo.java",highlightLines:[7,13,14,21,23,31,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Secure Random FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:j,title:"Module 003_004 Topic 4: SecureRandom in Java",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic4_securerandom_note.txt"})}),e.jsx(r,{note:"Never use java.util.Random or Math.random() for login tokens or password reset links! Hackers can predict the next numbers and hijack accounts. Always use SecureRandom! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{T,N as a,O as b,k as c,I as d};
