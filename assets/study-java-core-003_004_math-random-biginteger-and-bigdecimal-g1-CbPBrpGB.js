import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 5: The IEEE 754 Floating-Point Precision Dilemma (Why 0.1 + 0.2 = 0.30000000000000004)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
public class IeeeFloatingPointDilemmaDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE IEEE 754 PRECISION DILEMMA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double a = 0.1;\r
        double b = 0.2;\r
        double sum = a + b;\r
\r
        System.out.println(">>> 1. Adding 0.1 + 0.2 in standard 64-bit IEEE 754 double precision:");\r
        System.out.println("  Expected Math Result : 0.3");\r
        System.out.println("  Actual Java Output   : " + sum);\r
        System.out.println("  Is (0.1 + 0.2 == 0.3)? " + (sum == 0.3) + " (FALSE!)");\r
\r
        System.out.println("\\n>>> 2. Why Does This Happen?");\r
        System.out.println("  - Computers store numbers in Base 2 (Binary 0 and 1).");\r
        System.out.println("  - Just like 1/3 cannot be represented finitely in Base 10 (0.333333...),");\r
        System.out.println("    0.1 (1/10) and 0.2 (1/5) have INFINITELY REPEATING binary expansions in Base 2!");\r
        System.out.println("  - IEEE 754 truncates the binary stream at 53 mantissa bits, introducing roundoff error.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 5: IEEE 754 Floating-Point Dilemma\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. IEEE 754 ESSENTIALS:\r
   - 0.1 and 0.2 are repeating fractions in base-2 binary.\r
   - '0.1 + 0.2 == 0.3' evaluates to 'false'.\r
   - Produces '0.30000000000000004'.\r
   - Solution: Use 'BigDecimal' for exact decimal arithmetic!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does '0.1 + 0.2 == 0.3' evaluate to 'false' and print '0.30000000000000004' in Java?",shortAnswer:"Because computers use base-2 binary representation (IEEE 754 standard). Numbers like 0.1 and 0.2 cannot be represented as exact finite fractions in binary (similar to 1/3 in base-10) and produce infinitely repeating binary fractions that are truncated after 53 mantissa bits.",explanation:"This fundamental limitation affects all programming languages implementing IEEE 754.",hint:"Base-2 binary representation cannot store 0.1 or 0.2 as finite binary fractions.",level:"Intermediate",codeExample:"double d = 0.1 + 0.2; // Evaluates to 0.30000000000000004"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Binary Hardware Dilemma"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The IEEE 754 Floating-Point Dilemma: Why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"0.1 + 0.2 == 0.30000000000000004"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace base-2 binary floating-point representation: understanding why 0.1 creates an infinite repeating binary sequence and why IEEE 754 hardware causes roundoff truncation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"IeeeFloatingPointDilemmaDemo.java",highlightLines:[7,13,14,15,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"IEEE 754 FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 003_004 Topic 5: IEEE 754 Dilemma",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic5_ieee754_dilemma_note.txt"})}),e.jsx(i,{note:"Just like 1/3 in decimal is 0.33333..., 1/10 in binary is 0.0001100110011... infinitely! The computer has to chop it off somewhere, which causes tiny fractions of a cent to disappear or appear! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 6: Why float and double Must NEVER Be Used for Financial Calculations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
public class FinancialDoubleDisasterSimulationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: FINANCIAL DOUBLE DISASTER SIMULATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Scenario: A student starts with ₹1.00 and buys items costing ₹0.10 ten times:");\r
\r
        // Simulation with primitive double:\r
        double balance = 1.00;\r
        int itemsBought = 0;\r
\r
        for (double price = 0.10; balance >= price; balance -= price) {\r
            itemsBought++;\r
        }\r
\r
        System.out.println("  Items Purchased : " + itemsBought + " items (Expected: 10 items!)");\r
        System.out.println("  Remaining Fund  : ₹" + balance + " (Lost money due to roundoff error!)");\r
\r
        System.out.println("\\n>>> THE LESSON: After 9 purchases, balance became 0.09999999999999995,");\r
        System.out.println("    which is LESS than 0.10, falsely preventing the 10th purchase!");\r
        System.out.println("    In banking and AccoTax ledgers, this causes audits to fail and millions in losses.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 6: Financial Calculations & Double Disaster\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FINANCIAL COMPUTATION LAW:\r
   - NEVER use 'float' or 'double' for money, salaries, invoices, or taxes.\r
   - Cumulative roundoff error corrupts account balances.\r
   - ALWAYS use 'java.math.BigDecimal' for exact arithmetic.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why is it strictly forbidden to use 'float' or 'double' for currency, banking, or tax computations?",shortAnswer:"Because binary floating-point roundoff errors accumulate over millions of transactions. Balances will drift, taxes will calculate improperly by fractional cents, and financial audits will fail. 'java.math.BigDecimal' must always be used for monetary calculations.",explanation:"Item 60 of Effective Java strictly mandates avoiding float and double for exact monetary results.",hint:"Floating point roundoff errors accumulate and destroy financial ledger precision.",level:"Beginner",codeExample:'BigDecimal price = new BigDecimal("19.99"); // Exact monetary representation'}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Financial Integrity Law"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"float"})," & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"double"})," Must NEVER Be Used for Financial Calculations"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Simulate a real-world accounting disaster: demonstrating how floating-point micro-errors accumulate into corrupted ledgers, failed transactions, and audit discrepancies."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"FinancialDoubleDisasterSimulationDemo.java",highlightLines:[7,16,17,19,20,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Financial Math FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 003_004 Topic 6: Financial Calculations Law",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic6_financial_double_disaster_note.txt"})}),e.jsx(i,{note:"At AccoTax Barrackpore, we deal with GST invoices and income tax calculations every day. If you use double for taxes, you can go to jail for tax fraud due to cumulative roundoff error! Always use BigDecimal! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 7: java.math.BigDecimal: Arbitrary-Precision Signed Decimals for Enterprise Finance\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.math.BigDecimal;\r
\r
public class BigDecimalArchitectureOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: java.math.BigDecimal ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Internal Anatomy of a BigDecimal Object:");\r
        System.out.println("  - An unscaled integer value: BigInteger 'intVal'");\r
        System.out.println("  - A 32-bit integer scale   : int 'scale' (Number of digits to the right of the decimal point)");\r
        System.out.println("  - Formula: value = unscaledValue * 10^(-scale)");\r
\r
        // Example: 123.456\r
        BigDecimal amount = new BigDecimal("123.456");\r
\r
        System.out.println("\\n>>> 2. Inspecting BigDecimal("123.456"):");\r
        System.out.println("  Value              : " + amount);\r
        System.out.println("  Unscaled BigInteger: " + amount.unscaledValue() + " (123456)");\r
        System.out.println("  Scale (Decimals)   : " + amount.scale() + " digits");\r
        System.out.println("  Precision (Digits) : " + amount.precision() + " total significant digits");\r
\r
        // Solving the 0.1 + 0.2 problem with BigDecimal:\r
        BigDecimal b1 = new BigDecimal("0.1");\r
        BigDecimal b2 = new BigDecimal("0.2");\r
        BigDecimal result = b1.add(b2);\r
\r
        System.out.println("\\n>>> 3. Solving the 0.1 + 0.2 problem:");\r
        System.out.println("  0.1 + 0.2 via BigDecimal = " + result + " (100% Mathematically Exact!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 7: BigDecimal Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BIGDECIMAL ANATOMY:\r
   - Unscaled value: 'BigInteger'.\r
   - Scale: 'int' (count of decimal digits).\r
   - Immutable and thread-safe.\r
   - Provides exact mathematical decimal representation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How does 'java.math.BigDecimal' represent arbitrary precision decimal numbers internally?",shortAnswer:"'BigDecimal' consists of two main components: an arbitrary-precision integer unscaled value ('BigInteger') and a 32-bit integer 'scale' representing the number of digits to the right of the decimal point (value = unscaledValue * 10^(-scale)).",explanation:"BigDecimal is completely immune to base-2 binary floating point roundoff errors.",hint:"Consists of an unscaled BigInteger value and an integer scale factor.",level:"Intermediate",codeExample:'BigDecimal b = new BigDecimal("123.45"); // unscaled=12345, scale=2'}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Arbitrary Decimal Precision"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.math.BigDecimal"}),": Arbitrary-Precision Signed Decimals"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover how Java achieves flawless decimal accuracy: examining the internal ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"unscaledValue"})," BigInteger and 32-bit ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"scale"})," mechanics."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"BigDecimalArchitectureOverviewDemo.java",highlightLines:[7,19,23,24,25,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"BigDecimal Architecture FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 003_004 Topic 7: BigDecimal Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic7_bigdecimal_architecture_note.txt"})}),e.jsx(i,{note:"With BigDecimal, 0.1 + 0.2 gives exactly 0.3 every single time! It is the industry gold standard across Wall Street, banks, and enterprise tax engines. — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 8: BigDecimal Instantiation: String Constructor vs why new BigDecimal(double) is Fatal\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.math.BigDecimal;\r
\r
public class BigDecimalInstantiationPitfallDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: BigDecimal INSTANTIATION PITFALL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. FATAL BAD PRACTICE: Using double constructor:\r
        BigDecimal fatal = new BigDecimal(0.1);\r
        System.out.println(">>> 1. FATAL TRAP: new BigDecimal(0.1) using double constructor:");\r
        System.out.println("  Result: " + fatal);\r
        System.out.println("  Explanation: 0.1 was ALREADY corrupted by IEEE 754 before reaching BigDecimal!");\r
\r
        // 2. BEST PRACTICE 1: Using String constructor:\r
        BigDecimal exact1 = new BigDecimal("0.1");\r
        System.out.println("\\n>>> 2. BEST PRACTICE 1: new BigDecimal("0.1") using String constructor:");\r
        System.out.println("  Result: " + exact1 + " (100% Exact!)");\r
\r
        // 3. BEST PRACTICE 2: Using BigDecimal.valueOf(double):\r
        // valueOf(double) converts double to String using Double.toString(d) internally!\r
        BigDecimal exact2 = BigDecimal.valueOf(0.1);\r
        System.out.println("\\n>>> 3. BEST PRACTICE 2: BigDecimal.valueOf(0.1):");\r
        System.out.println("  Result: " + exact2 + " (Uses Double.toString() under the hood!)");\r
\r
        System.out.println("\\n>>> GOLDEN RULE: ALWAYS use 'new BigDecimal("string")' or 'BigDecimal.valueOf(double)'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 8: BigDecimal Instantiation Pitfall\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INSTANTIATION RULES:\r
   - FORBIDDEN : 'new BigDecimal(0.1)' → Imprecise double input.\r
   - PREFERRED : 'new BigDecimal("0.1")' → Pristine string input.\r
   - ACCEPTABLE: 'BigDecimal.valueOf(0.1)' → Uses Double.toString().\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why should you NEVER use 'new BigDecimal(0.1)' with a double parameter in Java?",shortAnswer:`Because the primitive 'double 0.1' is ALREADY corrupted by IEEE 754 binary floating-point inaccuracy before it ever enters the BigDecimal constructor, creating '0.1000000000000000055511151231257827021181583404541015625'. Always use 'new BigDecimal("0.1")' or 'BigDecimal.valueOf(0.1)'.`,explanation:"Effective Java Item 60 strongly emphasizes using String constructor for BigDecimal.",hint:"The double argument is already imprecise before the constructor runs.",level:"Intermediate",codeExample:`BigDecimal safe = new BigDecimal("0.1"); // Exact
BigDecimal alsoSafe = BigDecimal.valueOf(0.1);`}];function B(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Instantiation Pitfall"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BigDecimal"})," Instantiation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:'new BigDecimal("0.1")'})," vs Fatal ",e.jsx("code",{className:"text-rose-400 font-mono",children:"new BigDecimal(0.1)"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why the double constructor corrupts decimal precision at instantiation time: comparing string constructors against ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"BigDecimal.valueOf()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"BigDecimalInstantiationPitfallDemo.java",highlightLines:[7,16,17,22,23,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"BigDecimal Instantiation FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 003_004 Topic 8: BigDecimal Instantiation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic8_bigdecimal_instantiation_note.txt"})}),e.jsx(i,{note:"If you write 'new BigDecimal(0.1)', you defeat the entire purpose of using BigDecimal because the double was already corrupted before BigDecimal received it! Always pass a String: new BigDecimal('0.1')! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),D=`/**\r
 * Java Core Tutorial - Module 003_004: Math, Random, BigInteger & BigDecimal\r
 * Topic 9: BigDecimal Arithmetic: add(), subtract(), multiply(), divide()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.math;\r
\r
import java.math.BigDecimal;\r
import java.math.RoundingMode;\r
\r
public class BigDecimalArithmeticOperationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: BigDecimal ARITHMETIC OPERATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BigDecimal principal = new BigDecimal("100000.00");\r
        BigDecimal gstRate = new BigDecimal("0.18"); // 18% GST in Barrackpore\r
        BigDecimal discount = new BigDecimal("5000.00");\r
\r
        // 1. Multiplication (GST calculation):\r
        BigDecimal gstAmount = principal.multiply(gstRate);\r
        System.out.println("  1. GST Amount (100000 * 0.18) : ₹" + gstAmount);\r
\r
        // 2. Addition (Subtotal + GST):\r
        BigDecimal grossTotal = principal.add(gstAmount);\r
        System.out.println("  2. Gross Total (Principal+GST): ₹" + grossTotal);\r
\r
        // 3. Subtraction (Applying Discount):\r
        BigDecimal finalPayable = grossTotal.subtract(discount);\r
        System.out.println("  3. Net Payable After Discount : ₹" + finalPayable);\r
\r
        // 4. Division (Splitting into 3 monthly EMI installments):\r
        // CRITICAL: Division MUST specify Scale and RoundingMode to prevent ArithmeticException!\r
        BigDecimal emi = finalPayable.divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP);\r
        System.out.println("  4. Monthly EMI (Split in 3)   : ₹" + emi + " per month");\r
\r
        System.out.println("\\n>>> NOTE: Because BigDecimal is IMMUTABLE, every method returns a BRAND NEW instance!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_004: Math, Random & Arbitrary Precision\r
Topic 9: BigDecimal Arithmetic Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARITHMETIC TOOLSET:\r
   - 'a.add(b)'        → Returns $a + b$.\r
   - 'a.subtract(b)'   → Returns $a - b$.\r
   - 'a.multiply(b)'   → Returns $a 	imes b$.\r
   - 'a.divide(b, scale, RoundingMode)' → Exact division with rounding.\r
   - All methods return new immutable instances.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"Why does calling 'a.divide(b)' without specifying scale and RoundingMode throw an ArithmeticException?",shortAnswer:"If division results in a non-terminating repeating decimal fraction (e.g. 10 / 3 = 3.33333...), Java cannot represent an infinite number of digits. Therefore, the JVM throws 'ArithmeticException: Non-terminating decimal expansion'. Specifying scale and RoundingMode (e.g. 'divide(b, 2, RoundingMode.HALF_UP)') is mandatory for non-terminating divisions.",explanation:"Always supply explicit scale and RoundingMode to divide().",hint:"Non-terminating repeating decimals (like 10/3) throw ArithmeticException unless scale is defined.",level:"Intermediate",codeExample:"BigDecimal emi = total.divide(months, 2, RoundingMode.HALF_UP);"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Financial Ledger Operations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BigDecimal"})," Arithmetic: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"add()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"multiply()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"divide()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build accurate financial pipelines: calculating GST taxes, applying invoice discounts, and handling division without ArithmeticException errors."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:D,title:"BigDecimalArithmeticOperationsDemo.java",highlightLines:[7,18,19,22,23,26,27,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"BigDecimal Arithmetic FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 003_004 Topic 9: BigDecimal Arithmetic",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_004_topic9_bigdecimal_arithmetic_note.txt"})}),e.jsx(i,{note:"Remember: BigDecimal is immutable! If you write 'balance.add(deposit);' without assigning the result ('balance = balance.add(deposit);'), your balance will never change! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{I as T,N as a,w as b,R as c,k as d};
