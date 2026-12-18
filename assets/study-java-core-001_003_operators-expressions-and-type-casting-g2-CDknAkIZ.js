import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as s,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * File: ShortCircuitEvaluationDemo.java\r
 * Module: 001_003_operators-expressions-and-type-casting (Topic 10)\r
 * Description: Demonstrates short-circuit evaluation in Java (&& vs &, || vs |),\r
 *              defensive null-guard patterns (preventing NullPointerException),\r
 *              state mutation traps with skipped side-effects (++counter, payment processing),\r
 *              and student enrollment validation in Indian Rupees (₹).\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.operators;\r
\r
public class ShortCircuitEvaluationDemo {\r
\r
    private static int sideEffectCounter = 0;\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE: TOPIC 10 SHORT-CIRCUIT EVALUATION (&& VS &, || VS |)");\r
        System.out.println("Educator: Sukanta Hui | Location: Barrackpore, West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        // 1. Defensive Null-Guard Pattern (Short-Circuit && Prevents NullPointerException)\r
        System.out.println("--- 1. DEFENSIVE NULL-GUARD PATTERN (&&) ---");\r
        StudentAccount nullStudent = null;\r
\r
        // SAFE: Short-circuit && skips the right operand when left is false:\r
        if (nullStudent != null && nullStudent.isFeeCleared()) {\r
            System.out.println("Student has access.");\r
        } else {\r
            System.out.println("✓ Safe Null-Guard: nullStudent is null, right operand was NEVER evaluated (No NullPointerException)!");\r
        }\r
\r
        // DANGEROUS: Eager '&' operator evaluates BOTH operands regardless of left result:\r
        try {\r
            boolean dangerousCheck = (nullStudent != null) & nullStudent.isFeeCleared();\r
        } catch (NullPointerException e) {\r
            System.out.println("✓ Caught NPE with Eager '&': Non-short-circuit '&' evaluated nullStudent.isFeeCleared()!");\r
        }\r
        System.out.println();\r
\r
        // 2. Short-Circuit Division-by-Zero Guard\r
        System.out.println("--- 2. SHORT-CIRCUIT DIVISION-BY-ZERO GUARD ---");\r
        int count = 0;\r
        int totalMarks = 500;\r
\r
        // SAFE: (count != 0) is false, so (totalMarks / count > 50) is SKIPPED!\r
        if (count != 0 && (totalMarks / count > 50)) {\r
            System.out.println("Average passed threshold.");\r
        } else {\r
            System.out.println("✓ Zero-divisor protected: Division by zero was short-circuited safely without ArithmeticException!\\n");\r
        }\r
\r
        // 3. Side-Effect Traps: Skipped Variable Increments\r
        System.out.println("--- 3. SIDE-EFFECT TRAPS WITH SHORT-CIRCUITING ---");\r
        int testX = 10;\r
        sideEffectCounter = 0;\r
\r
        // Short-circuit AND (false && ...):\r
        boolean resAnd = (testX > 20) && (++sideEffectCounter > 0);\r
        System.out.printf("After 'false && (++counter > 0)' -> resAnd = %b | counter = %d (SKIPPED!)%n",\r
                resAnd, sideEffectCounter);\r
\r
        // Eager AND (false & ...):\r
        boolean resEagerAnd = (testX > 20) & (++sideEffectCounter > 0);\r
        System.out.printf("After 'false &  (++counter > 0)' -> resEager = %b | counter = %d (EXECUTED!)%n%n",\r
                resEagerAnd, sideEffectCounter);\r
\r
        // Short-circuit OR (true || ...):\r
        sideEffectCounter = 0;\r
        boolean resOr = (testX == 10) || (++sideEffectCounter > 0);\r
        System.out.printf("After 'true  || (++counter > 0)' -> resOr = %b | counter = %d (SKIPPED!)%n",\r
                resOr, sideEffectCounter);\r
\r
        // Eager OR (true | ...):\r
        boolean resEagerOr = (testX == 10) | (++sideEffectCounter > 0);\r
        System.out.printf("After 'true  |  (++counter > 0)' -> resEager = %b | counter = %d (EXECUTED!)%n%n",\r
                resEagerOr, sideEffectCounter);\r
\r
        // 4. Critical Business Logic Trap: Method Calls with Side Effects in Conditions\r
        System.out.println("--- 4. CRITICAL BUSINESS HAZARD: SKIPPED TRANSACTION METHODS ---");\r
        StudentAccount swadeepAcc = new StudentAccount("Swadeep", 15000.0, true);\r
\r
        // HAZARD: Because swadeepAcc.isScholarshipEligible() is TRUE, processFeePayment() is NEVER called!\r
        if (swadeepAcc.isScholarshipEligible() || swadeepAcc.processFeePayment(15000.0)) {\r
            System.out.println("✓ Condition evaluated to true, BUT did payment process?");\r
        }\r
        System.out.printf("Swadeep Account Paid Status: %b (Payment was SKIPPED due to '||' short-circuit!)%n%n",\r
                swadeepAcc.isPaid());\r
\r
        // 5. Correct Enterprise Pattern: Separate Execution from Condition Checking\r
        System.out.println("--- 5. ENTERPRISE BEST PRACTICE: SEPARATE ACTION FROM CONDITION ---");\r
        StudentAccount tuhinaAcc = new StudentAccount("Tuhina", 22000.0, false);\r
        boolean paymentSuccess = tuhinaAcc.processFeePayment(22000.0);\r
\r
        if (paymentSuccess && tuhinaAcc.isFeeCleared()) {\r
            System.out.printf("Tuhina enrolled successfully in Barrackpore. Paid: ₹%,.2f%n", 22000.0);\r
        }\r
\r
        System.out.println("\\n================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. '&&' stops immediately on FIRST false; '||' stops on FIRST true.");\r
        System.out.println("2. Use '&&' for defensive null guards (obj != null && obj.isValid()).");\r
        System.out.println("3. Non-short-circuit '&' and '|' always evaluate both sides (dangerous with null).");\r
        System.out.println("4. Never place state-mutating methods or ++/-- inside short-circuit conditions.");\r
        System.out.println("================================================================================");\r
    }\r
\r
    private static class StudentAccount {\r
        private final String name;\r
        private final double courseFee;\r
        private final boolean isScholarship;\r
        private boolean isPaid;\r
\r
        public StudentAccount(String name, double courseFee, boolean isScholarship) {\r
            this.name = name;\r
            this.courseFee = courseFee;\r
            this.isScholarship = isScholarship;\r
            this.isPaid = false;\r
        }\r
\r
        public boolean isFeeCleared() {\r
            return isPaid || isScholarship;\r
        }\r
\r
        public boolean isScholarshipEligible() {\r
            return isScholarship;\r
        }\r
\r
        public boolean processFeePayment(double amount) {\r
            System.out.printf(" -> Executing payment transaction of ₹%,.2f for %s...%n", amount, name);\r
            this.isPaid = true;\r
            return true;\r
        }\r
\r
        public boolean isPaid() {\r
            return isPaid;\r
        }\r
    }\r
}\r
`,o=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 001_003: Operators, Expressions, Precedence & Type Casting\r
TOPIC 10: Short-Circuit Evaluation in && and || Operators & Its Side-Effects\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE CONCEPTS & RULES\r
--------------------------------------------------------------------------------\r
- Short-Circuit Evaluation Mechanics:\r
  * && (Conditional AND): If LEFT is FALSE → RIGHT is NEVER evaluated!\r
  * || (Conditional OR) : If LEFT is TRUE  → RIGHT is NEVER evaluated!\r
\r
- Defensive Guard Patterns:\r
  * Null Guard       : if (student != null && student.hasPaid()) // 100% Safe\r
  * Zero-Divisor Guard: if (count != 0 && (total / count > 50))   // 100% Safe\r
  * Array Index Guard : if (i >= 0 && i < arr.length && arr[i] == 5)\r
\r
- Short-Circuit vs Eager Operators:\r
  +------------------+-------------------------+-------------------------------+\r
  | Operator         | Name                    | Evaluation Behavior           |\r
  +------------------+-------------------------+-------------------------------+\r
  | &&               | Short-Circuit AND       | Skips right if left is false  |\r
  | &                | Eager / Bitwise AND     | ALWAYS evaluates both sides   |\r
  | ||               | Short-Circuit OR        | Skips right if left is true   |\r
  | |                | Eager / Bitwise OR      | ALWAYS evaluates both sides   |\r
  +------------------+-------------------------+-------------------------------+\r
\r
- Side-Effect Traps:\r
  * boolean test = false && (++counter > 0); // counter remains UNCHANGED!\r
  * boolean test = true  || (processTx() > 0); // processTx() is SKIPPED!\r
  * Golden Rule: Never put variable increments (++x) or business mutating methods\r
    inside short-circuited condition clauses.\r
\r
2. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Use '&&' for defensive null and boundary guards.\r
[✓] Remember that single '&' and '|' do NOT short-circuit (danger with null!).\r
[✓] Separate state-changing actions from condition checks.\r
[✓] Order conditions from cheapest (in-memory) to most expensive (DB/Network).\r
================================================================================\r
`,r=[{question:"What is Short-Circuit Evaluation in Java?",shortAnswer:"Stopping expression evaluation as soon as the final boolean outcome is mathematically guaranteed without evaluating remaining operands.",explanation:"For `&&`, if the left operand is `false`, the entire result is `false` (right operand skipped). For `||`, if the left operand is `true`, the result is `true` (right operand skipped).",hint:"Stops evaluation as soon as outcome is certain.",level:"basic",codeExample:"boolean res = (false && anyMethod()); // anyMethod() is NEVER called"},{question:"What is the Defensive Null-Guard Pattern using `&&`?",shortAnswer:"`if (obj != null && obj.isValid())` safely checks `obj != null` before calling methods, preventing `NullPointerException`.",explanation:"If `obj` is null, the left condition is `false`, and short-circuit `&&` skips `obj.isValid()` completely.",hint:"Left null-check protects right method call.",level:"basic",codeExample:"if (student != null && student.hasPaidFee()) { /* Safe */ }"},{question:"What happens if you replace `&&` with `&` in `if (obj != null & obj.isValid())` when `obj` is null?",shortAnswer:"Throws `java.lang.NullPointerException` at runtime!",explanation:"The single `&` is a non-short-circuit operator that eagerly evaluates both sides, calling `isValid()` on a null pointer.",hint:"Single & eagerly evaluates right operand, causing NullPointerException.",level:"basic",codeExample:`Student s = null;
// if (s != null & s.isValid()) // THROWS NullPointerException!`},{question:"How does short-circuit evaluation protect against Division-by-Zero errors?",shortAnswer:"By placing the non-zero check on the left: `if (count != 0 && total / count > 50)`.",explanation:"When `count` is 0, `count != 0` is `false`, and `&&` skips the division `total / count` entirely.",hint:"count != 0 on left skips division by zero.",level:"basic",codeExample:"if (divisor != 0 && (100 / divisor > 10)) { /* Safe */ }"},{question:"What is the evaluated result of `int x = 0; boolean b = (x > 0) && (++x > 0);`?",shortAnswer:"`b = false` and `x = 0` (the increment is SKIPPED).",explanation:"`x > 0` evaluates to `false`, so `&&` short-circuits and never executes `++x`.",hint:"Short-circuit skips ++x, leaving x at 0.",level:"intermediate",codeExample:`int x = 0;
boolean b = (x > 0) && (++x > 0); // b is false, x is STILL 0`},{question:"What is the evaluated result of `int x = 0; boolean b = (x == 0) || (++x > 0);`?",shortAnswer:"`b = true` and `x = 0` (the increment is SKIPPED).",explanation:"`x == 0` evaluates to `true`, so `||` short-circuits and never executes `++x`.",hint:"Short-circuit skips ++x on true, leaving x at 0.",level:"intermediate",codeExample:`int x = 0;
boolean b = (x == 0) || (++x > 0); // b is true, x is STILL 0`},{question:"What is the Side-Effect Trap with short-circuiting?",shortAnswer:"Placing state-mutating operations (like `++x`, `list.add()`, or payment processing methods) in the right operand where short-circuiting may unpredictably skip them.",explanation:"If the left operand short-circuits, essential business state modifications are bypassed.",hint:"Never place side-effects in short-circuited operands.",level:"intermediate",codeExample:"// Anti-pattern: if (isVIP || processPayment()) // payment skipped if isVIP is true!"},{question:"How should state-mutating actions be written when combined with conditional logic?",shortAnswer:"Execute the action separately first, store the result in a boolean variable, and then test the variable.",explanation:"Decoupling action execution from conditional testing guarantees deterministic execution.",hint:"Execute action before conditional check.",level:"intermediate",codeExample:`boolean success = processPayment();
if (isVIP || success) { /* Clean */ }`},{question:"What are the non-short-circuit boolean operators in Java?",shortAnswer:"Single `&` (eager AND) and single `|` (eager OR).",explanation:"When applied to booleans, `&` and `|` force evaluation of both left and right operands regardless of the left operand's outcome.",hint:"& and | always evaluate both operands.",level:"intermediate",codeExample:"boolean b = checkLeft() & checkRight(); // Both methods ALWAYS execute"},{question:"Why does Java offer both short-circuit (`&&`, `||`) and eager (`&`, `|`) boolean operators?",shortAnswer:"`&&` and `||` optimize performance and enable safety guards; `&` and `|` allow scenarios where side-effects in both branches are intentionally required.",explanation:"In 99.9% of production code, `&&` and `||` are preferred.",hint:"&& is standard; & is for intentional dual evaluation.",level:"intermediate",codeExample:"boolean validateAll = validateName() & validateAge(); // Validates both fields"},{question:"What is the result of `int a = 5, b = 10; boolean test = (a < 10) || (b++ > 5);`?",shortAnswer:"`test = true` and `b = 10`.",explanation:"`a < 10` is `true`, so `||` short-circuits and skips `b++`.",hint:"b remains 10 due to short-circuit.",level:"basic",codeExample:`int a = 5, b = 10;
boolean test = (a < 10) || (b++ > 5); // test is true, b is 10`},{question:"What is the result of `int a = 5, b = 10; boolean test = (a > 10) && (b++ > 5);`?",shortAnswer:"`test = false` and `b = 10`.",explanation:"`a > 10` is `false`, so `&&` short-circuits and skips `b++`.",hint:"b remains 10.",level:"basic",codeExample:`int a = 5, b = 10;
boolean test = (a > 10) && (b++ > 5); // test is false, b is 10`},{question:"What happens in a multi-condition chain like `cond1 && cond2 && cond3 && cond4`?",shortAnswer:"Evaluation proceeds left-to-right until the FIRST `false` condition is found; all subsequent conditions are skipped.",explanation:"JLS §15.23 guarantees left-to-right short-circuit termination.",hint:"Stops on first false.",level:"basic",codeExample:"if (isLoggedIn && hasPermission && isActive && isUnderLimit) { }"},{question:"What happens in a multi-condition chain like `cond1 || cond2 || cond3 || cond4`?",shortAnswer:"Evaluation proceeds left-to-right until the FIRST `true` condition is found; all subsequent conditions are skipped.",explanation:"JLS §15.24 guarantees left-to-right short-circuit termination on first true.",hint:"Stops on first true.",level:"basic",codeExample:"if (isAdmin || isSuperUser || isOwner) { }"},{question:"How does short-circuit evaluation improve application performance in database queries?",shortAnswer:"By checking fast in-memory cache conditions first before slow disk or network calls: `if (inCache || queryDatabase())`.",explanation:"If data is in cache, the slow database query is never executed.",hint:"Fast checks first, expensive checks last.",level:"intermediate",codeExample:"if (cache.contains(key) || db.fetch(key) != null) { }"},{question:"How should expensive validation checks be ordered in an `&&` expression?",shortAnswer:"Place cheap, lightweight checks (e.g. null check, length check) on the left, and expensive checks (regex, database, remote API) on the right.",explanation:"If a cheap check fails, the expensive check is skipped.",hint:"Order from cheapest to most expensive.",level:"intermediate",codeExample:"if (input != null && input.length() > 0 && matchesComplexRegex(input)) { }"},{question:"What bytecode instruction is generated by the Java compiler for `&&` short-circuiting?",shortAnswer:"`ifeq` (Branch if equal to 0 / false) instruction jumps past the right operand code.",explanation:"The compiler emits hardware branch jumps directly in bytecode.",hint:"ifeq branch instruction.",level:"advanced",codeExample:"// Bytecode: ifeq Label_End (skips right operand evaluation)"},{question:"What bytecode instruction is generated by the Java compiler for `||` short-circuiting?",shortAnswer:"`ifne` (Branch if not equal to 0 / true) instruction jumps directly to the true branch.",explanation:"The compiler emits branch jumps on non-zero.",hint:"ifne branch instruction.",level:"advanced",codeExample:"// Bytecode: ifne Label_True (skips right operand evaluation)"},{question:"Is short-circuiting evaluated Left-to-Right or Right-to-Left?",shortAnswer:"Strictly Left-to-Right (JLS §15.23 and §15.24).",explanation:"Java guarantees the left operand is fully evaluated before deciding whether to evaluate the right operand.",hint:"Strictly Left-to-Right.",level:"basic",codeExample:"boolean res = first() && second(); // first() is ALWAYS called first"},{question:"Can short-circuiting prevent array index out of bounds exceptions?",shortAnswer:"Yes: `if (index >= 0 && index < arr.length && arr[index] == target)` safely checks array boundaries first.",explanation:"If `index < arr.length` is false, `arr[index]` is never accessed.",hint:"Boundary check on left protects array indexing.",level:"basic",codeExample:"if (i < array.length && array[i] > 0) { /* 100% safe */ }"},{question:"What is the result of `int k = 0; boolean res = false && (k++ > 0);`?",shortAnswer:"`res = false` and `k = 0`.",explanation:"Left is false, right is skipped, `k` remains 0.",hint:"k remains 0.",level:"basic",codeExample:`int k = 0;
boolean res = false && (k++ > 0); // res is false, k is 0`},{question:"What is the result of `int k = 0; boolean res = false & (k++ > 0);`?",shortAnswer:"`res = false` and `k = 1`.",explanation:"Single `&` evaluates both sides, so `k++` executes and `k` becomes 1.",hint:"k becomes 1 with eager &.",level:"basic",codeExample:`int k = 0;
boolean res = false & (k++ > 0); // res is false, k is 1`},{question:"What is the result of `int m = 0; boolean res = true || (m++ > 0);`?",shortAnswer:"`res = true` and `m = 0`.",explanation:"Left is true, right is skipped, `m` remains 0.",hint:"m remains 0.",level:"basic",codeExample:`int m = 0;
boolean res = true || (m++ > 0); // res is true, m is 0`},{question:"What is the result of `int m = 0; boolean res = true | (m++ > 0);`?",shortAnswer:"`res = true` and `m = 1`.",explanation:"Single `|` evaluates both sides, so `m++` executes and `m` becomes 1.",hint:"m becomes 1 with eager |.",level:"basic",codeExample:`int m = 0;
boolean res = true | (m++ > 0); // res is true, m is 1`},{question:"In the Coder & AccoTax Barrackpore fee processing engine, how does short-circuiting prevent unpaid admissions?",shortAnswer:"By separating fee payment transaction calls from condition evaluations so payment processing is never skipped by `||`.",explanation:"Separating action from condition prevents bypassed business logic.",hint:"Separate payment execution from conditional logic.",level:"basic",codeExample:`boolean paid = account.processPayment(15000.0);
if (paid && account.isCleared()) { }`},{question:"Can short-circuiting cause bugs in unit test assertions?",shortAnswer:"Yes, if an assertion relies on a side-effect inside an `assert` condition that gets short-circuited or disabled.",explanation:"Assertions should be pure without side-effects.",hint:"Keep assertions side-effect free.",level:"advanced",codeExample:"assert list != null && list.remove(item); // BAD! remove skipped if disabled/null"},{question:"What is the ternary equivalent of `a && b`?",shortAnswer:"`a ? b : false`",explanation:"If `a` is true, return `b`; otherwise return `false`.",hint:"a ? b : false.",level:"advanced",codeExample:"boolean eq = a ? b : false; // Identical to a && b"},{question:"What is the ternary equivalent of `a || b`?",shortAnswer:"`a ? true : b`",explanation:"If `a` is true, return `true`; otherwise evaluate and return `b`.",hint:"a ? true : b.",level:"advanced",codeExample:"boolean eq = a ? true : b; // Identical to a || b"},{question:"What is the ultimate takeaway of Topic 10 for Java developers?",shortAnswer:"Leverage short-circuiting (`&&`, `||`) for defensive null guards and high-performance ordering, but NEVER put state-mutating side-effects in short-circuited expressions.",explanation:"Mastering short-circuit evaluation prevents NullPointerExceptions, ArithmeticExceptions, and hidden transaction bypass bugs.",hint:"Use && for null-guards; keep conditions side-effect free.",level:"basic",codeExample:"// Summary: && stops on false (guard), || stops on true, side-effects get skipped!"},{question:"What is the next topic (Topic 11) in Module 001_003?",shortAnswer:"Bitwise operators: Bitwise AND (&), Bitwise OR (|), Bitwise XOR (^), Bitwise Inversion (~).",explanation:"Topic 11 covers bitwise manipulation on integral types, bitmasking, flag setting, clearing, and toggling.",hint:"Bitwise operators in Java.",level:"basic",codeExample:"// Topic 11: &, |, ^, ~"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowShortCircuit {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-sc {
            animation: glowShortCircuit 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 001_003 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Beginner Foundation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Short-Circuit Evaluation in ",e.jsx("code",{className:"text-sky-400",children:"&&"})," and ",e.jsx("code",{className:"text-sky-400",children:"||"})," Operators & Side-Effects"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the defensive power and hidden hazards of short-circuiting: null-guard patterns (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"obj != null && obj.isValid()"}),"), avoiding ",e.jsx("code",{className:"text-rose-400 font-mono",children:"NullPointerException"}),", short-circuit (",e.jsx("code",{className:"text-sky-300 font-mono",children:"&&"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"||"}),") vs eager (",e.jsx("code",{className:"text-amber-300 font-mono",children:"&"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"|"}),") evaluation, skipped side-effects (",e.jsx("code",{className:"text-rose-400 font-mono",children:"++counter"}),"), and payment verification in Indian Rupees (₹)."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," How Short-Circuit Evaluation Works"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Short-Circuit Evaluation"})," is an optimization where the JVM stops evaluating an expression as soon as the final outcome is mathematically guaranteed:"]}),e.jsxs("p",{children:[e.jsxs("strong",{children:["In ",e.jsx("code",{className:"text-sky-300 font-mono",children:"&&"})," (AND):"]})," If the left operand is ",e.jsx("code",{className:"text-rose-400 font-mono",children:"false"}),", the entire expression must be false, so the right operand is ",e.jsx("strong",{children:"never evaluated"}),".",e.jsx("br",{}),e.jsxs("strong",{children:["In ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"||"})," (OR):"]})," If the left operand is ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"true"}),", the entire expression must be true, so the right operand is ",e.jsx("strong",{children:"never evaluated"}),"."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-sky-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-sky-300",children:"Classroom Case Study (Barrackpore Fee Transaction Guard):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," discovered a critical bug where writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"if (isScholarship || processFeePayment(15000))"})," skipped processing student payments in Indian Rupees (",e.jsx("code",{className:"text-emerald-400 font-semibold",children:"₹"}),") whenever the scholarship flag was true! ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Debangshu"})," refactored the logic to execute transactions separately, ensuring 100% accurate financial auditing across Naihati and Shyamnagar."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Short-Circuit Guard vs. Eager Evaluation Pipeline"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"How short-circuiting protects against crashes and how eager evaluation forces dual execution:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"Short Circuit vs Eager Evaluation Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradSafeSC",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]}),e.jsxs("linearGradient",{id:"gradEagerNPE",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f43f5e"}),e.jsx("stop",{offset:"100%",stopColor:"#be123c"})]}),e.jsxs("linearGradient",{id:"gradSideEffect",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309"})]})]}),e.jsx("rect",{x:"30",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradSafeSC)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"160",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"1. Safe Guard (&&)"}),e.jsx("rect",{x:"45",y:"80",width:"230",height:"80",rx:"6",fill:"#022c22"}),e.jsx("text",{x:"55",y:"102",fill:"#a7f3d0",fontSize:"11",fontFamily:"monospace",children:"s != null && s.isPaid()"}),e.jsx("text",{x:"55",y:"122",fill:"#d1fae5",fontSize:"10",children:"s is null → Left is FALSE"}),e.jsx("text",{x:"55",y:"142",fill:"#d1fae5",fontSize:"10",children:"Right side is SKIPPED!"}),e.jsx("text",{x:"160",y:"190",fill:"#ecfdf5",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"✓ 100% NPE Immune"}),e.jsx("rect",{x:"310",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradEagerNPE)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"440",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"2. Eager Operator (&)"}),e.jsx("rect",{x:"325",y:"80",width:"230",height:"80",rx:"6",fill:"#4c0519"}),e.jsx("text",{x:"335",y:"102",fill:"#fca5a5",fontSize:"11",fontFamily:"monospace",children:"s != null & s.isPaid()"}),e.jsx("text",{x:"335",y:"122",fill:"#fecdd3",fontSize:"10",children:"Evaluates BOTH sides!"}),e.jsx("text",{x:"335",y:"142",fill:"#fecdd3",fontSize:"10",children:"Calls isPaid() on NULL!"}),e.jsx("text",{x:"440",y:"190",fill:"#ffe4e6",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"✗ Crashes with NPE!"}),e.jsx("rect",{x:"590",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradSideEffect)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"720",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"3. Skipped Side-Effects"}),e.jsx("rect",{x:"605",y:"80",width:"230",height:"80",rx:"6",fill:"#451a03"}),e.jsx("text",{x:"615",y:"102",fill:"#fde68a",fontSize:"11",fontFamily:"monospace",children:"false && (++x > 0)"}),e.jsx("text",{x:"615",y:"122",fill:"#fef3c7",fontSize:"10",children:"→ ++x is NEVER executed!"}),e.jsx("text",{x:"615",y:"142",fill:"#fef3c7",fontSize:"10",children:"→ x remains unchanged!"}),e.jsx("text",{x:"720",y:"190",fill:"#fef3c7",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Avoid Side-Effects in Logic"}),e.jsx("text",{x:"440",y:"255",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"Bytecode Implementation: `ifeq` branches past right operand on false; `ifne` branches on true."})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Short-Circuit vs. Eager Operator Matrix"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Operator"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Name"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Short-Circuit Behavior"}),e.jsx("th",{className:"p-3 font-semibold text-slate-400",children:"Primary Industry Use Case"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"&&"}),e.jsx("td",{className:"p-3",children:"Conditional AND"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"Skips right operand if left is FALSE"}),e.jsx("td",{className:"p-3 text-xs",children:"Defensive null checks, array bounds guards, division checks"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"||"}),e.jsx("td",{className:"p-3",children:"Conditional OR"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"Skips right operand if left is TRUE"}),e.jsx("td",{className:"p-3 text-xs",children:"Cache-first checks, fallback permissions, default value guards"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-amber-300",children:"&"}),e.jsx("td",{className:"p-3",children:"Logical / Bitwise AND"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"ALWAYS evaluates both operands"}),e.jsx("td",{className:"p-3 text-xs",children:"Bitmasking on integers; multi-validator sweeps where all rules run"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-amber-300",children:"|"}),e.jsx("td",{className:"p-3",children:"Logical / Bitwise OR"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"ALWAYS evaluates both operands"}),e.jsx("td",{className:"p-3 text-xs",children:"Bitmasking on integers; comprehensive flag aggregation"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"ShortCircuitEvaluationDemo.java"})]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["The following program illustrates defensive null guards with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"&&"}),", division-by-zero guards, side-effect traps where increments and payments are bypassed, and enterprise payment transaction decoupling in Indian Rupees (₹)."]}),e.jsx(t,{fileModule:a,title:"ShortCircuitEvaluationDemo.java",highlightLines:[22,23,29,38,45,50,56,61,72,73,80,81]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Accidental Use of Single & in Null-Guards"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"if (user != null & user.isAdmin())"})," compiles cleanly but crashes in production with ",e.jsx("code",{className:"text-rose-400 font-mono",children:"NullPointerException"})," because the single ",e.jsx("code",{className:"text-amber-300 font-mono",children:"&"})," eagerly invokes ",e.jsx("code",{className:"text-rose-300 font-mono",children:"isAdmin()"})," on a null reference!"]}),e.jsxs("p",{className:"text-xs text-emerald-400 font-mono",children:[e.jsx("strong",{children:"Best Practice:"})," Always use double ",e.jsx("code",{className:"bg-slate-900 px-1 py-0.5 rounded",children:"&&"})," for null and range guards."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Separate State Modification from Conditions"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Never invoke database writes or payment processing inside ",e.jsx("code",{className:"text-sky-300 font-mono",children:"if"})," conditions. Execute the action explicitly beforehand: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"boolean success = processPayment(); if (isVIP || success)"}),"."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“Why does `false && (++x > 0)` leave x at 0, while `false & (++x > 0)` increments x to 1?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," Short-Circuit vs Eager Evaluation! With ",e.jsx("code",{className:"text-sky-300 font-mono",children:"&&"}),", the left operand ",e.jsx("code",{className:"text-rose-400 font-mono",children:"false"})," guarantees the whole expression is false, so the JVM uses an ",e.jsx("code",{className:"text-amber-300 font-mono",children:"ifeq"})," instruction to jump completely past the right operand code, skipping ",e.jsx("code",{className:"text-rose-300 font-mono",children:"++x"}),". The single ",e.jsx("code",{className:"text-amber-300 font-mono",children:"&"})," is an eager operator that evaluates both expressions unconditionally!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Short-Circuit Evaluation FAQs",questions:r})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:o,title:"Module 001_003 Topic 10: Short-Circuit Evaluation & Side-Effects",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"001_003_topic10_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{note:"To Swadeep, Tuhina, Abhronila, and Debangshu: Short-circuiting is your primary defense against NullPointerExceptions and division-by-zero crashes. Remember to always place cheap, defensive checks on the left, and never put methods with side-effects inside if conditions! In Topic 11, we explore Bitwise Operators (&, |, ^, ~)! — Sukanta Hui"})})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * File: BitwiseOperatorsDemo.java\r
 * Module: 001_003_operators-expressions-and-type-casting (Topic 11)\r
 * Description: Demonstrates Java bitwise operators: Bitwise AND (&), Bitwise OR (|),\r
 *              Bitwise XOR (^), and Bitwise Inversion (~), bitmask flag management (Set, Check, Toggle, Clear),\r
 *              XOR variable swapping, finding single non-duplicate elements,\r
 *              and student security permissions at Coder & AccoTax Barrackpore.\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.operators;\r
\r
public class BitwiseOperatorsDemo {\r
\r
    // Permission Bitmasks (Powers of 2):\r
    public static final int PERMISSION_VIEW_COURSES = 0b00000001; // Bit 0 (1)\r
    public static final int PERMISSION_ATTEND_LAB   = 0b00000010; // Bit 1 (2)\r
    public static final int PERMISSION_DOWNLOAD_PDF = 0b00000100; // Bit 2 (4)\r
    public static final int PERMISSION_ADMIN_ACCESS = 0b00001000; // Bit 3 (8)\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE: TOPIC 11 BITWISE OPERATORS (&, |, ^, ~)");\r
        System.out.println("Educator: Sukanta Hui | Location: Barrackpore, West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        // 1. Bitwise Truth Tables & Bit-Level Computation\r
        System.out.println("--- 1. BITWISE FUNDAMENTALS ON INTEGERS ---");\r
        int a = 12; // 00001100 in binary\r
        int b = 10; // 00001010 in binary\r
\r
        int andResult = a & b; // 00001000 (8)\r
        int orResult  = a | b; // 00001110 (14)\r
        int xorResult = a ^ b; // 00000110 (6)\r
        int notResult = ~a;    // 11110011 (-13 via -(12 + 1))\r
\r
        System.out.printf("Operand a = %2d (%s)%n", a, to8BitBinary(a));\r
        System.out.printf("Operand b = %2d (%s)%n", b, to8BitBinary(b));\r
        System.out.printf("a & b     = %2d (%s) -> Bitwise AND%n", andResult, to8BitBinary(andResult));\r
        System.out.printf("a | b     = %2d (%s) -> Bitwise OR%n", orResult, to8BitBinary(orResult));\r
        System.out.printf("a ^ b     = %2d (%s) -> Bitwise XOR%n", xorResult, to8BitBinary(xorResult));\r
        System.out.printf("~a        = %2d (%s) -> Bitwise NOT%n%n", notResult, to8BitBinary(notResult));\r
\r
        // 2. The 4 Essential Bitmask Operations: Set, Check, Toggle, Clear\r
        System.out.println("--- 2. THE 4 ESSENTIAL BITMASK OPERATIONS (STUDENT PERMISSIONS) ---");\r
        int studentFlags = 0; // No permissions initially (00000000)\r
\r
        // Operation 1: SET Flag (Bitwise OR '|')\r
        studentFlags = studentFlags | PERMISSION_VIEW_COURSES | PERMISSION_ATTEND_LAB;\r
        System.out.printf("1. SET Permissions (View + Lab)   : %s (Flags: %d)%n", to8BitBinary(studentFlags), studentFlags);\r
\r
        // Operation 2: CHECK Flag (Bitwise AND '&')\r
        boolean canAttendLab = (studentFlags & PERMISSION_ATTEND_LAB) != 0;\r
        boolean isAdmin = (studentFlags & PERMISSION_ADMIN_ACCESS) != 0;\r
        System.out.printf("2. CHECK: Can Attend Lab? %-5b | Is Admin? %-5b%n", canAttendLab, isAdmin);\r
\r
        // Operation 3: TOGGLE Flag (Bitwise XOR '^')\r
        studentFlags = studentFlags ^ PERMISSION_DOWNLOAD_PDF; // Turn PDF download ON\r
        System.out.printf("3. TOGGLE PDF Download (ON)       : %s%n", to8BitBinary(studentFlags));\r
        studentFlags = studentFlags ^ PERMISSION_DOWNLOAD_PDF; // Turn PDF download OFF\r
        System.out.printf("   TOGGLE PDF Download (OFF)      : %s%n", to8BitBinary(studentFlags));\r
\r
        // Operation 4: CLEAR Flag (Bitwise AND with NOT '& ~')\r
        studentFlags = studentFlags & ~PERMISSION_ATTEND_LAB; // Revoke Lab access\r
        System.out.printf("4. CLEAR Lab Permission (& ~MASK) : %s%n%n", to8BitBinary(studentFlags));\r
\r
        // 3. In-Place XOR Variable Swapping (Without Temporary Variable)\r
        System.out.println("--- 3. IN-PLACE XOR VARIABLE SWAP ---");\r
        int feeScholarship = 15000;\r
        int feeGeneral = 22000;\r
\r
        System.out.printf("Before Swap: FeeA = ₹%,d, FeeB = ₹%,d%n", feeScholarship, feeGeneral);\r
        // Swap arithmetic using XOR:\r
        feeScholarship = feeScholarship ^ feeGeneral;\r
        feeGeneral     = feeScholarship ^ feeGeneral;\r
        feeScholarship = feeScholarship ^ feeGeneral;\r
        System.out.printf("After Swap : FeeA = ₹%,d, FeeB = ₹%,d%n%n", feeScholarship, feeGeneral);\r
\r
        // 4. Algorithmic XOR: Finding the Single Non-Duplicate Student ID\r
        System.out.println("--- 4. ALGORITHMIC XOR: FIND SINGLE UNIQUE ROLL NUMBER ---");\r
        // Every roll number appears twice except for the unique student:\r
        int[] studentRolls = {101, 102, 103, 104, 102, 101, 103};\r
        int uniqueRoll = 0;\r
        for (int roll : studentRolls) {\r
            uniqueRoll ^= roll; // Duplicate numbers cancel out (x ^ x = 0), leaving the unique element!\r
        }\r
        System.out.printf("Array of Student Rolls: [101, 102, 103, 104, 102, 101, 103]%n");\r
        System.out.printf("Unique Unpaired Student Roll Identified via XOR: #%d%n%n", uniqueRoll);\r
\r
        // 5. Real-World Student Access Audit (Barrackpore Center)\r
        System.out.println("--- 5. BARRACKPORE STUDENT PERMISSION AUDIT ---");\r
        auditPermissions("Swadeep", PERMISSION_VIEW_COURSES | PERMISSION_ATTEND_LAB | PERMISSION_DOWNLOAD_PDF);\r
        auditPermissions("Tuhina", PERMISSION_VIEW_COURSES | PERMISSION_ATTEND_LAB | PERMISSION_DOWNLOAD_PDF | PERMISSION_ADMIN_ACCESS);\r
        auditPermissions("Abhronila", PERMISSION_VIEW_COURSES);\r
        auditPermissions("Debangshu", PERMISSION_VIEW_COURSES | PERMISSION_ATTEND_LAB);\r
\r
        System.out.println("\\n================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. Bitwise operators manipulate individual binary bits of integral types.");\r
        System.out.println("2. SET with OR (|), CHECK with AND (&), TOGGLE with XOR (^), CLEAR with AND-NOT (& ~).");\r
        System.out.println("3. XOR properties: x ^ x = 0, x ^ 0 = x, enabling in-place swaps & non-duplicate searches.");\r
        System.out.println("4. Inversion formula: ~x = -(x + 1).");\r
        System.out.println("================================================================================");\r
    }\r
\r
    private static void auditPermissions(String name, int mask) {\r
        boolean canView = (mask & PERMISSION_VIEW_COURSES) != 0;\r
        boolean canLab = (mask & PERMISSION_ATTEND_LAB) != 0;\r
        boolean canPdf = (mask & PERMISSION_DOWNLOAD_PDF) != 0;\r
        boolean isAdmin = (mask & PERMISSION_ADMIN_ACCESS) != 0;\r
\r
        System.out.printf("Student: %-10s | Binary: %s | View: %-5b | Lab: %-5b | PDF: %-5b | Admin: %-5b%n",\r
                name, to8BitBinary(mask), canView, canLab, canPdf, isAdmin);\r
    }\r
\r
    private static String to8BitBinary(int value) {\r
        return String.format("%8s", Integer.toBinaryString(value & 0xFF)).replace(' ', '0');\r
    }\r
}\r
`,c=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 001_003: Operators, Expressions, Precedence & Type Casting\r
TOPIC 11: Bitwise Operators: Bitwise AND (&), Bitwise OR (|), Bitwise XOR (^), Bitwise Inversion (~)\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE CONCEPTS & RULES\r
--------------------------------------------------------------------------------\r
- The 4 Fundamental Bitwise Operators:\r
  +----------+-----------------------+-----------------------------------------+\r
  | Operator | Name                  | Truth Condition                         |\r
  +----------+-----------------------+-----------------------------------------+\r
  | &        | Bitwise AND           | 1 only if BOTH bits are 1               |\r
  | |        | Bitwise OR            | 1 if AT LEAST ONE bit is 1              |\r
  | ^        | Bitwise XOR           | 1 only if bits are DIFFERENT (1^0, 0^1) |\r
  | ~        | Bitwise NOT           | Inverts all bits: ~x = -(x + 1)         |\r
  +----------+-----------------------+-----------------------------------------+\r
\r
- The 4 Essential Bitmask Recipes:\r
  1. SET Flag    : flags = flags | MASK;      (or flags |= MASK;)\r
  2. CHECK Flag  : boolean isSet = (flags & MASK) != 0;\r
  3. TOGGLE Flag : flags = flags ^ MASK;      (or flags ^= MASK;)\r
  4. CLEAR Flag  : flags = flags & ~MASK;     (or flags &= ~MASK;)\r
\r
- Algorithmic XOR Properties:\r
  * x ^ x = 0\r
  * x ^ 0 = x\r
  * In-Place Swap: a ^= b; b ^= a; a ^= b;\r
  * Single Non-Duplicate: XOR all elements together.\r
\r
- Precedence Trap:\r
  * Relational (==, !=) > Bitwise (&, ^, |).\r
  * Always use parentheses: if ((flags & MASK) != 0) // Mandatory!\r
\r
2. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Bitwise operators ONLY apply to integral types (byte..long, char).\r
[✓] Always enclose bitmask checks in parentheses: ((flags & MASK) != 0).\r
[✓] Use (n & 1) != 0 to check for odd numbers safely across negative numbers.\r
[✓] Use (n > 0) && ((n & (n - 1)) == 0) to check for powers of two.\r
================================================================================\r
`,h=[{question:"What are the 4 fundamental Bitwise Operators in Java?",shortAnswer:"Bitwise AND (`&`), Bitwise OR (`|`), Bitwise XOR (`^`), and Bitwise NOT/Inversion (`~`).",explanation:"These operators perform boolean bit-by-bit manipulation on integral primitive types (`byte`, `short`, `char`, `int`, `long`).",hint:"&, |, ^, ~",level:"basic",codeExample:`int and = a & b;
int or = a | b;
int xor = a ^ b;
int not = ~a;`},{question:"How does Bitwise AND (`&`) operate on binary bits?",shortAnswer:"It outputs a `1` bit only if **both** corresponding input bits are `1`; otherwise it outputs `0`.",explanation:"`1 & 1 = 1`, `1 & 0 = 0`, `0 & 1 = 0`, `0 & 0 = 0`.",hint:"1 only when both bits are 1.",level:"basic",codeExample:"int res = 12 & 10; // 00001100 & 00001010 = 00001000 (8)"},{question:"How does Bitwise OR (`|`) operate on binary bits?",shortAnswer:"It outputs a `1` bit if **at least one** corresponding input bit is `1`; it outputs `0` only if both are `0`.",explanation:"`1 | 1 = 1`, `1 | 0 = 1`, `0 | 1 = 1`, `0 | 0 = 0`.",hint:"1 if either bit is 1.",level:"basic",codeExample:"int res = 12 | 10; // 00001100 | 00001010 = 00001110 (14)"},{question:"How does Bitwise XOR (`^`) operate on binary bits?",shortAnswer:"It outputs a `1` bit if and only if the two corresponding input bits are **different**; it outputs `0` if the bits are identical.",explanation:"`1 ^ 0 = 1`, `0 ^ 1 = 1`, `1 ^ 1 = 0`, `0 ^ 0 = 0`.",hint:"1 when bits differ; 0 when bits match.",level:"basic",codeExample:"int res = 12 ^ 10; // 00001100 ^ 00001010 = 00000110 (6)"},{question:"What is the mathematical formula for Bitwise NOT (`~x`)?",shortAnswer:"`~x = -(x + 1)`",explanation:"Bitwise NOT inverts all 32 bits (in two's complement, `x + ~x = -1`, so `~x = -(x + 1)`).",hint:"~x = -(x + 1).",level:"basic",codeExample:"int not = ~12; // -(12 + 1) = -13"},{question:"How do you SET a specific bit flag in a bitmask?",shortAnswer:"Use Bitwise OR: `flags = flags | MASK;` (or `flags |= MASK;`).",explanation:"Bitwise OR with 1 forces the target bit to 1 without altering any other bit.",hint:"flags |= MASK sets a bit.",level:"basic",codeExample:"flags |= PERMISSION_READ;"},{question:"How do you CHECK if a specific bit flag is enabled in a bitmask?",shortAnswer:"Use Bitwise AND: `boolean isSet = (flags & MASK) != 0;`.",explanation:"Bitwise AND isolates the target bit, producing non-zero if the bit is 1.",hint:"(flags & MASK) != 0 checks if a bit is set.",level:"basic",codeExample:"boolean canAccess = (userPermissions & PERMISSION_ADMIN) != 0;"},{question:"How do you TOGGLE (invert) a specific bit flag in a bitmask?",shortAnswer:"Use Bitwise XOR: `flags = flags ^ MASK;` (or `flags ^= MASK;`).",explanation:"XOR with 1 flips the target bit (0 becomes 1, 1 becomes 0) while leaving other bits unchanged.",hint:"flags ^= MASK toggles a bit.",level:"intermediate",codeExample:"flags ^= PERMISSION_NOTIFICATION;"},{question:"How do you CLEAR (turn off) a specific bit flag in a bitmask?",shortAnswer:"Use Bitwise AND with Bitwise NOT: `flags = flags & ~MASK;` (or `flags &= ~MASK;`).",explanation:"`~MASK` inverts the mask so the target bit is 0 and all others are 1, resetting only the target bit.",hint:"flags &= ~MASK clears a bit.",level:"intermediate",codeExample:"flags &= ~PERMISSION_ADMIN;"},{question:"How can two integer variables be swapped without a temporary variable using XOR?",shortAnswer:"`a = a ^ b; b = a ^ b; a = a ^ b;`",explanation:"Because `x ^ x = 0` and `x ^ 0 = x`, the three sequential XOR operations swap `a` and `b` in-place with zero extra memory.",hint:"a ^= b; b ^= a; a ^= b; swaps variables.",level:"intermediate",codeExample:`int a = 15, b = 25;
a = a ^ b;
b = a ^ b;
a = a ^ b;
// a is now 25, b is 15`},{question:"How does XOR solve the 'Single Non-Duplicate Number' algorithm problem in an array?",shortAnswer:"XOR all elements together: duplicate pairs cancel each other out to 0 (`x ^ x = 0`), leaving the single unique number.",explanation:"Since XOR is commutative and associative, all paired duplicates reduce to 0, and `0 ^ unique = unique`.",hint:"XORing all elements isolates the single unpaired number.",level:"intermediate",codeExample:`int unique = 0;
for (int n : arr) unique ^= n;`},{question:"How can you check if an integer is odd or even using bitwise operators?",shortAnswer:"Check the lowest bit: `(n & 1) == 0` for even, `(n & 1) != 0` for odd.",explanation:"Bitwise AND with 1 tests the least significant bit (LSB), which is 0 for even and 1 for odd numbers. It works perfectly for negative numbers too.",hint:"(n & 1) != 0 checks for odd numbers.",level:"basic",codeExample:"boolean isOdd = (n & 1) != 0;"},{question:"What is the result of `x ^ x` for any integer `x`?",shortAnswer:"`0`.",explanation:"Every bit XORed with itself is identical, yielding all zeroes.",hint:"x ^ x = 0.",level:"basic",codeExample:"int res = 42 ^ 42; // 0"},{question:"What is the result of `x ^ 0` for any integer `x`?",shortAnswer:"`x`.",explanation:"XORing with 0 preserves the original bit values.",hint:"x ^ 0 = x.",level:"basic",codeExample:"int res = 42 ^ 0; // 42"},{question:"What is the result of `x & ~x` for any integer `x`?",shortAnswer:"`0`.",explanation:"Since `~x` has opposite bits of `x`, no bit position has 1 in both operands.",hint:"x & ~x = 0.",level:"basic",codeExample:"int res = 42 & ~42; // 0"},{question:"What is the result of `x | ~x` for any 32-bit integer `x`?",shortAnswer:"`-1` (`0xFFFFFFFF` in binary).",explanation:"Every bit position has a 1 in either `x` or `~x`, yielding all 32 ones which is `-1` in two's complement.",hint:"x | ~x = -1 (all 1s).",level:"intermediate",codeExample:"int res = 42 | ~42; // -1"},{question:"What is the result of applying bitwise operators to `byte` or `short` variables?",shortAnswer:"Java promotes both operands to 32-bit `int` before performing bitwise operations.",explanation:"Writing `byte b1 = 1, b2 = 2; byte b3 = b1 & b2;` fails to compile without `(byte)` cast.",hint:"Promoted to 32-bit int.",level:"intermediate",codeExample:`byte b1 = 1, b2 = 2;
byte b3 = (byte)(b1 & b2); // Explicit cast required`},{question:"Can bitwise operators (`&`, `|`, `^`, `~`) be applied to `float` or `double` operands?",shortAnswer:"No! Bitwise operators only apply to integral primitive types (`byte`, `short`, `char`, `int`, `long`).",explanation:"Applying bitwise operators to floating-point numbers results in a compile-time error.",hint:"Integral types only.",level:"basic",codeExample:"// double bad = 5.5 & 2.2; // COMPILATION ERROR"},{question:"How can you check if a positive integer is a Power of Two using bitwise operations?",shortAnswer:"`boolean isPowerOfTwo = (n > 0) && ((n & (n - 1)) == 0);`",explanation:"A power of two has exactly one `1` bit (e.g. 8 is `1000`). Subtracting 1 yields `0111`. Bitwise AND produces `0`.",hint:"(n & (n - 1)) == 0 checks power of 2.",level:"advanced",codeExample:"boolean isPower = (n > 0) && ((n & (n - 1)) == 0);"},{question:"What does `n & (n - 1)` do to any binary number?",shortAnswer:"It clears the lowest (least significant) set bit (`1`) of `n`.",explanation:"Brian Kernighan's algorithm uses this trick to count the number of set bits (popcount) in $O(K)$ time where $K$ is number of 1s.",hint:"Clears the lowest set bit.",level:"expert",codeExample:`int count = 0;
while (n > 0) { n &= (n - 1); count++; }`},{question:"What built-in method in Java counts the number of 1 bits in an integer?",shortAnswer:"`Integer.bitCount(int i)` (or `Long.bitCount(long i)`).",explanation:"Uses hardware POPCNT CPU instructions for maximum performance.",hint:"Integer.bitCount(i).",level:"basic",codeExample:"int setBits = Integer.bitCount(0b00001101); // 3"},{question:"How is the bitwise mask `& 0xFF` used when reading raw bytes from a stream?",shortAnswer:"To convert a signed `byte` (-128 to 127) into an unsigned integer (0 to 255).",explanation:"Masking with `0xFF` clears sign extension bits during int widening.",hint:"b & 0xFF converts signed byte to unsigned int.",level:"intermediate",codeExample:`byte b = (byte) 0xFF; // -1
int unsignedVal = b & 0xFF; // 255`},{question:"What is the precedence of Bitwise operators relative to Relational and Logical operators?",shortAnswer:"Relational (`<`, `==`) > Bitwise AND (`&`) > Bitwise XOR (`^`) > Bitwise OR (`|`) > Logical AND (`&&`) > Logical OR (`||`).",explanation:"Bitwise operators sit between relational comparison and logical conditional operators.",hint:"Relational > & > ^ > | > && > ||.",level:"advanced",codeExample:"boolean b = (x & MASK) != 0; // Parentheses needed because != precedes &"},{question:"Why are parentheses MANDATORY in `if ((flags & MASK) != 0)`?",shortAnswer:"Because relational operators (`!=`, `==`) have higher precedence than bitwise AND (`&`).",explanation:"Without parentheses, `flags & MASK != 0` evaluates as `flags & (MASK != 0)`, which fails to compile because `MASK != 0` is boolean and cannot be ANDed with int!",hint:"!= has higher precedence than &.",level:"intermediate",codeExample:`if ((flags & MASK) != 0) { /* Correct */ }
// if (flags & MASK != 0) // COMPILATION ERROR!`},{question:"In the Coder & AccoTax Barrackpore student portal, how are permissions assigned efficiently?",shortAnswer:"Using powers-of-two bit flags (`1`, `2`, `4`, `8`...) packed into a single `int` mask.",explanation:"Storing multiple boolean permissions in a single integer saves database memory and allows instant bitwise validation.",hint:"Packed bitmask with powers of 2.",level:"basic",codeExample:"int perms = VIEW | LAB | PDF;"},{question:"What is the result of `~0` in 32-bit Java?",shortAnswer:"`-1` (`0xFFFFFFFF`).",explanation:"Inverting 32 zeroes yields 32 ones, which is `-1` in two's complement.",hint:"~0 = -1.",level:"basic",codeExample:"int notZero = ~0; // -1"},{question:"What is the result of `15 & 7` in Java?",shortAnswer:"`7`.",explanation:"`15` is `0b1111` and `7` is `0b0111`. `0b1111 & 0b0111 = 0b0111` (7).",hint:"1111 & 0111 = 0111.",level:"basic",codeExample:"int res = 15 & 7; // 7"},{question:"What is the result of `8 | 4 | 2 | 1` in Java?",shortAnswer:"`15` (`0b1111`).",explanation:"OR combines all power-of-two bits into a single composite binary mask.",hint:"8 + 4 + 2 + 1 = 15.",level:"basic",codeExample:"int mask = 8 | 4 | 2 | 1; // 15"},{question:"What is the ultimate takeaway of Topic 11 for Java developers?",shortAnswer:"Bitwise operators (&, |, ^, ~) enable high-performance bitmask flag management, hardware I/O, cryptography, and in-place algorithms at the silicon bit level.",explanation:"Mastering bitwise operators provides the foundational toolkit for high-performance systems engineering, compression, and security architectures.",hint:"Set (|), Check (&), Toggle (^), Clear (& ~).",level:"basic",codeExample:"// Summary: Set with |, Check with &, Toggle with ^, Clear with & ~"},{question:"What is the next topic (Topic 12) in Module 001_003?",shortAnswer:"Shift operators: Left Shift (<<), Signed Right Shift (>>), Unsigned Right Shift (>>>).",explanation:"Topic 12 explores binary shift operations, multiplication/division powers of two, sign bit preservation, and unsigned zero extension.",hint:"Shift operators in Java.",level:"basic",codeExample:"// Topic 12: <<, >>, >>>"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowBitwise {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(16, 185, 129, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-bitwise {
            animation: glowBitwise 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 001_003 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Beginner Foundation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Bitwise Operators: Bitwise AND (",e.jsx("code",{className:"text-emerald-400",children:"&"}),"), Bitwise OR (",e.jsx("code",{className:"text-emerald-400",children:"|"}),"), Bitwise XOR (",e.jsx("code",{className:"text-emerald-400",children:"^"}),"), Bitwise NOT (",e.jsx("code",{className:"text-emerald-400",children:"~"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master silicon-level binary arithmetic in Java: the 4 core bitwise operators (",e.jsx("code",{className:"text-sky-300 font-mono",children:"&"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"|"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"^"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"~"}),"), the 4 essential bitmask engineering recipes (Set, Check, Toggle, Clear), in-place XOR variable swapping, and student security permissions in Barrackpore."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Binary Bit Manipulation in Java"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Bitwise Operators"})," perform boolean logic directly on the individual binary bits (0s and 1s) of integer types (",e.jsx("code",{className:"text-sky-300 font-mono",children:"byte"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"short"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"char"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"int"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"long"}),")."]}),e.jsxs("p",{children:["Bitmasking allows encoding multiple boolean flags into a single integer:",e.jsx("br",{}),e.jsx("strong",{children:"SET a Flag:"})," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"flags |= MASK;"})," (Bitwise OR forces bit to 1).",e.jsx("br",{}),e.jsx("strong",{children:"CHECK a Flag:"})," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"(flags & MASK) != 0"})," (Bitwise AND isolates bit).",e.jsx("br",{}),e.jsx("strong",{children:"TOGGLE a Flag:"})," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"flags ^= MASK;"})," (Bitwise XOR inverts bit).",e.jsx("br",{}),e.jsx("strong",{children:"CLEAR a Flag:"})," ",e.jsx("code",{className:"text-rose-300 font-mono",children:"flags &= ~MASK;"})," (Bitwise AND with NOT clears bit)."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Barrackpore Portal Permissions):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," built an authorization engine for student accounts. By packing granular permission flags (Course View = 1, Lab Access = 2, PDF Download = 4, Admin = 8) into a single 8-bit mask, ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Debangshu"})," checked laboratory privileges with microsecond speed across Naihati and Shyamnagar without database lookup latency."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The 4 Bitmask Recipes & In-Place XOR Swapping Pipeline"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"How bitwise operators manipulate binary flags and execute algorithmic operations:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"Bitwise Operators and Bitmask Recipes Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradBitAnd",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7"})]}),e.jsxs("linearGradient",{id:"gradBitOr",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]}),e.jsxs("linearGradient",{id:"gradBitXor",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309"})]})]}),e.jsx("rect",{x:"30",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradBitAnd)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"160",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"1. AND (&) & OR (|)"}),e.jsx("rect",{x:"45",y:"80",width:"230",height:"80",rx:"6",fill:"#0c4a6e"}),e.jsx("text",{x:"55",y:"102",fill:"#bae6fd",fontSize:"11",fontFamily:"monospace",children:"SET  : flags |= MASK;"}),e.jsx("text",{x:"55",y:"122",fill:"#bae6fd",fontSize:"11",fontFamily:"monospace",children:"CHECK: (flags & MASK) != 0"}),e.jsx("text",{x:"55",y:"142",fill:"#e0f2fe",fontSize:"10",children:"12 & 10 = 8 | 12 | 10 = 14"}),e.jsx("text",{x:"160",y:"190",fill:"#f0f9ff",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Flag Setting & Isolation"}),e.jsx("rect",{x:"310",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradBitOr)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"440",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"2. XOR (^) & Toggle"}),e.jsx("rect",{x:"325",y:"80",width:"230",height:"80",rx:"6",fill:"#022c22"}),e.jsx("text",{x:"335",y:"102",fill:"#a7f3d0",fontSize:"11",fontFamily:"monospace",children:"TOGGLE: flags ^= MASK;"}),e.jsx("text",{x:"335",y:"122",fill:"#a7f3d0",fontSize:"11",fontFamily:"monospace",children:"SWAP  : a^=b; b^=a; a^=b;"}),e.jsx("text",{x:"335",y:"142",fill:"#d1fae5",fontSize:"10",children:"x ^ x = 0 | x ^ 0 = x"}),e.jsx("text",{x:"440",y:"190",fill:"#ecfdf5",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"In-Place Swaps & Unique ID"}),e.jsx("rect",{x:"590",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradBitXor)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"720",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"3. NOT (~) & Clear"}),e.jsx("rect",{x:"605",y:"80",width:"230",height:"80",rx:"6",fill:"#451a03"}),e.jsx("text",{x:"615",y:"102",fill:"#fde68a",fontSize:"11",fontFamily:"monospace",children:"CLEAR: flags &= ~MASK;"}),e.jsx("text",{x:"615",y:"122",fill:"#fde68a",fontSize:"11",fontFamily:"monospace",children:"Formula: ~x = -(x + 1)"}),e.jsx("text",{x:"615",y:"142",fill:"#fef3c7",fontSize:"10",children:"~12 = -13 | ~0 = -1"}),e.jsx("text",{x:"720",y:"190",fill:"#fef3c7",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Bit Inversion Masking"}),e.jsx("text",{x:"440",y:"255",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"Precedence Warning: `!=` precedes `&` — always write `((flags & MASK) != 0)` with outer parentheses!"})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Bitwise Truth Table & Binary Operations"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Bit A"}),e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Bit B"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Bitwise AND (A & B)"}),e.jsx("th",{className:"p-3 font-semibold text-indigo-400",children:"Bitwise OR (A | B)"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Bitwise XOR (A ^ B)"}),e.jsx("th",{className:"p-3 font-semibold text-rose-400",children:"Bitwise NOT (~A)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400 font-bold",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-indigo-300 font-bold",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-amber-400",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"0"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-rose-400 font-bold",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-indigo-300 font-bold",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-amber-400 font-bold",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"0"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-rose-400 font-bold",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-indigo-300 font-bold",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-amber-400 font-bold",children:"1"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400 font-bold",children:"1"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-rose-400 font-bold",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-rose-400 font-bold",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-amber-400",children:"0"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400 font-bold",children:"1"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"BitwiseOperatorsDemo.java"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The following program illustrates bitwise truth tables, binary representation formatting, the 4 bitmask recipes (Set, Check, Toggle, Clear), in-place XOR variable swapping, and student security permission filtering in Indian Rupees (₹)."}),e.jsx(t,{fileModule:d,title:"BitwiseOperatorsDemo.java",highlightLines:[14,15,16,17,28,29,30,31,45,49,54,58,67,68,69,78]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Missing Parentheses in Bitmask Checks"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"if (flags & MASK != 0)"})," fails to compile because ",e.jsx("code",{className:"text-sky-300 font-mono",children:"!="})," has higher precedence than ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"&"}),", causing Java to attempt ",e.jsx("code",{className:"text-rose-300 font-mono",children:"flags & (MASK != 0)"}),"!"]}),e.jsxs("p",{className:"text-xs text-emerald-400 font-mono",children:[e.jsx("strong",{children:"Best Practice:"})," Always wrap the bitwise operation in parentheses: ",e.jsx("code",{className:"bg-slate-900 px-1 py-0.5 rounded",children:"if ((flags & MASK) != 0)"}),"."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Use (n & 1) != 0 for Parity Checks"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Instead of writing modulus checks that risk negative dividend traps, ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"(n & 1) != 0"})," checks the least significant bit directly and works flawlessly across both positive and negative integers."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“How does `a ^= b; b ^= a; a ^= b;` swap two numbers without using a temporary variable?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," The self-inverse property of XOR (",e.jsx("code",{className:"text-amber-300 font-mono",children:"x ^ x = 0"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"x ^ 0 = x"}),")! Step 1: ",e.jsx("code",{className:"text-sky-300 font-mono",children:"a = a ^ b"})," stores the combined difference. Step 2: ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"b = (a ^ b) ^ b = a ^ 0 = a"})," (b gets original a!). Step 3: ",e.jsx("code",{className:"text-purple-300 font-mono",children:"a = (a ^ b) ^ a = b ^ 0 = b"})," (a gets original b!). Zero temporary memory needed!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Bitwise Operators FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:c,title:"Module 001_003 Topic 11: Bitwise Operators (&, |, ^, ~)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"001_003_topic11_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{note:"To Swadeep, Tuhina, Abhronila, and Debangshu: Bitwise operators allow you to control individual silicon bits. Remember the four golden recipes: SET with |, CHECK with &, TOGGLE with ^, and CLEAR with & ~. Always enclose bitmask checks in parentheses! In Topic 12, we explore Shift Operators (<<, >>, >>>)! — Sukanta Hui"})})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * File: ShiftOperatorsDemo.java\r
 * Module: 001_003_operators-expressions-and-type-casting (Topic 12)\r
 * Description: Demonstrates Java shift operators: Left Shift (<<), Signed Right Shift (>>),\r
 *              and Unsigned Right Shift (>>>), shift distance masking (JLS §15.19),\r
 *              multiplication/division by powers of 2, 24-bit RGB color packing/unpacking,\r
 *              and financial ledger security masking at Coder & AccoTax Barrackpore.\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.operators;\r
\r
public class ShiftOperatorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE: TOPIC 12 SHIFT OPERATORS (<<, >>, >>>)");\r
        System.out.println("Educator: Sukanta Hui | Location: Barrackpore, West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        // 1. Left Shift (<<) & Multiplication by Powers of 2\r
        System.out.println("--- 1. LEFT SHIFT (<<) [a * 2^s] ---");\r
        int num = 5; // 00000000 00000000 00000000 00000101 (5)\r
        int shifted1 = num << 1; // 5 * 2^1 = 10\r
        int shifted2 = num << 2; // 5 * 2^2 = 20\r
        int shifted3 = num << 3; // 5 * 2^3 = 40\r
\r
        System.out.printf("Original num = %d (%s)%n", num, to32BitBinary(num));\r
        System.out.printf("5 << 1       = %d (%s) [5 * 2 = 10]%n", shifted1, to32BitBinary(shifted1));\r
        System.out.printf("5 << 2       = %d (%s) [5 * 4 = 20]%n", shifted2, to32BitBinary(shifted2));\r
        System.out.printf("5 << 3       = %d (%s) [5 * 8 = 40]%n%n", shifted3, to32BitBinary(shifted3));\r
\r
        // 2. Signed Right Shift (>>) [Preserves Sign Bit / Floor Division by 2^s]\r
        System.out.println("--- 2. SIGNED RIGHT SHIFT (>>) [Sign Extension] ---");\r
        int posVal = 40;\r
        int negVal = -40;\r
\r
        int posShifted = posVal >> 2; // 40 / 4 = 10 (Fills with 0s)\r
        int negShifted = negVal >> 2; // -40 / 4 = -10 (Fills with 1s to preserve negative sign!)\r
\r
        System.out.printf("Positive +40 >> 2 = %2d (%s)%n", posShifted, to32BitBinary(posShifted));\r
        System.out.printf("Negative -40 >> 2 = %2d (%s)%n", negShifted, to32BitBinary(negShifted));\r
        System.out.printf("Negative  -1 >> 5 = %2d (%s) [Always remains -1]%n%n", (-1 >> 5), to32BitBinary(-1 >> 5));\r
\r
        // 3. Unsigned Right Shift (>>>) [Zero Extension]\r
        System.out.println("--- 3. UNSIGNED RIGHT SHIFT (>>>) [Zero Extension] ---");\r
        int negOne = -1; // 11111111 11111111 11111111 11111111\r
        int signedShift   = negOne >> 1;  // Still -1 (11111111...)\r
        int unsignedShift = negOne >>> 1; // 01111111 11111111 11111111 11111111 (Integer.MAX_VALUE: 2147483647)\r
\r
        System.out.printf("-1 in binary             : %s (%d)%n", to32BitBinary(negOne), negOne);\r
        System.out.printf("-1 >>  1 (Signed)        : %s (%d)%n", to32BitBinary(signedShift), signedShift);\r
        System.out.printf("-1 >>> 1 (Unsigned)      : %s (%d -> Integer.MAX_VALUE!)%n%n",\r
                to32BitBinary(unsignedShift), unsignedShift);\r
\r
        // 4. Shift Distance Masking Rule (JLS §15.19)\r
        System.out.println("--- 4. SHIFT DISTANCE MASKING (JLS §15.19) ---");\r
        // For 32-bit int, shift distance is masked with 0x1F (distance % 32):\r
        int base = 8;\r
        int shift32 = base << 32; // 32 % 32 = 0 -> base << 0 = 8!\r
        int shift33 = base << 33; // 33 % 32 = 1 -> base << 1 = 16!\r
\r
        System.out.printf("8 << 32 (32 %% 32 = 0)   : %d (Unchanged!)%n", shift32);\r
        System.out.printf("8 << 33 (33 %% 32 = 1)   : %d (Equivalent to 8 << 1)%n%n", shift33);\r
\r
        // 5. Real-World ARGB Color Packing and Unpacking (Graphics / UI Engine)\r
        System.out.println("--- 5. ARGB COLOR PACKING & UNPACKING VIA SHIFTS ---");\r
        int alpha = 255; // Opacity (0xFF)\r
        int red   = 180; // Red component\r
        int green = 80;  // Green component\r
        int blue  = 220; // Blue component\r
\r
        // Pack 4 separate 8-bit channels into a single 32-bit integer:\r
        int packedARGB = (alpha << 24) | (red << 16) | (green << 8) | blue;\r
        System.out.printf("Packed Color ARGB        : 0x%08X (%s)%n", packedARGB, to32BitBinary(packedARGB));\r
\r
        // Unpack the channels using shifts and & 0xFF masks:\r
        int unpackedAlpha = (packedARGB >>> 24) & 0xFF;\r
        int unpackedRed   = (packedARGB >> 16) & 0xFF;\r
        int unpackedGreen = (packedARGB >> 8) & 0xFF;\r
        int unpackedBlue  = packedARGB & 0xFF;\r
\r
        System.out.printf("Unpacked Channels        : Alpha=%d, Red=%d, Green=%d, Blue=%d%n%n",\r
                unpackedAlpha, unpackedRed, unpackedGreen, unpackedBlue);\r
\r
        // 6. Fast Student ID & Fee Batch Hash Encoding (Barrackpore Center)\r
        System.out.println("--- 6. BARRACKPORE FAST PACKET ENCODING ---");\r
        encodeStudentSecurityPacket(101, 15000); // Swadeep: Roll 101, Fee ₹15,000\r
        encodeStudentSecurityPacket(102, 22000); // Tuhina: Roll 102, Fee ₹22,000\r
\r
        System.out.println("\\n================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. '<<' shifts left (multiplies by 2^s); fills with 0s.");\r
        System.out.println("2. '>>' signed right shift preserves sign bit (fills with 0s for positive, 1s for negative).");\r
        System.out.println("3. '>>>' unsigned right shift ALWAYS fills vacated bits with 0s (zero extension).");\r
        System.out.println("4. For 32-bit int, shift distance is masked with 0x1F (distance % 32).");\r
        System.out.println("================================================================================");\r
    }\r
\r
    private static void encodeStudentSecurityPacket(int rollNumber, int feeAmount) {\r
        // Pack roll (16 bits) and fee (16 bits) into single 32-bit integer:\r
        int packedPacket = (rollNumber << 16) | (feeAmount & 0xFFFF);\r
        int decodedRoll = packedPacket >>> 16;\r
        int decodedFee = packedPacket & 0xFFFF;\r
\r
        System.out.printf("Encoded Packet: 0x%08X -> Decoded Student Roll: #%d | Tuition Fee: ₹%,d%n",\r
                packedPacket, decodedRoll, decodedFee);\r
    }\r
\r
    private static String to32BitBinary(int value) {\r
        return String.format("%32s", Integer.toBinaryString(value)).replace(' ', '0');\r
    }\r
}\r
`,p=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 001_003: Operators, Expressions, Precedence & Type Casting\r
TOPIC 12: Shift Operators: Left Shift (<<), Signed Right Shift (>>), Unsigned Right Shift (>>>)\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE CONCEPTS & RULES\r
--------------------------------------------------------------------------------\r
- The 3 Shift Operators:\r
  +----------+-----------------------+-----------------------------------------+\r
  | Operator | Name                  | Primary Action                          |\r
  +----------+-----------------------+-----------------------------------------+\r
  | <<       | Left Shift            | a * 2^s (Fills vacated right bits with 0)|\r
  | >>       | Signed Right Shift    | Sign Extension (Preserves sign bit)     |\r
  | >>>      | Unsigned Right Shift  | Zero Extension (Always fills with 0s)   |\r
  +----------+-----------------------+-----------------------------------------+\r
\r
- Critical Sign Extension Behavior:\r
  * Positive: +40 >> 2  = +10 (Fills with 0s)\r
  * Negative: -40 >> 2  = -10 (Fills with 1s to keep sign negative)\r
  * Unsigned: -1 >>> 1  = 2147483647 (Integer.MAX_VALUE! Fills MSB with 0)\r
\r
- Shift Distance Masking Rule (JLS §15.19):\r
  * For 32-bit int : distance is masked with 0x1F (distance % 32).\r
    - 8 << 32 → 8 << 0 = 8 (Unchanged!)\r
    - 8 << 33 → 8 << 1 = 16\r
  * For 64-bit long: distance is masked with 0x3F (distance % 64).\r
\r
- ARGB Color Packing Recipe:\r
  * Pack   : int argb = (a << 24) | (r << 16) | (g << 8) | b;\r
  * Unpack : int r = (argb >> 16) & 0xFF;\r
\r
- Joshua Bloch Binary Search Overflow Fix:\r
  * int mid = (low + high) >>> 1; // 100% immune to integer overflow!\r
\r
2. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Shift operators only apply to integral types (byte..long, char).\r
[✓] Remember that '>>' keeps negative numbers negative; '>>>' converts to positive.\r
[✓] Use (low + high) >>> 1 in binary search algorithms.\r
[✓] Narrow types (byte, short) are promoted to int before shifting.\r
================================================================================\r
`,f=[{question:"What are the 3 Shift Operators in Java?",shortAnswer:"Left Shift (`<<`), Signed Right Shift (`>>`), and Unsigned Right Shift (`>>>`).",explanation:"Shift operators shift the binary bit representation of integral values to the left or right by a specified number of bit positions.",hint:"<<, >>, >>>",level:"basic",codeExample:`int left = a << 2;
int signedR = a >> 2;
int unsignedR = a >>> 2;`},{question:"What mathematical operation does Left Shift (`a << s`) perform on positive numbers?",shortAnswer:"Multiplication by $2^s$ (`a * 2^s`).",explanation:"Shifting left by 1 multiplies by 2; shifting left by 2 multiplies by 4; shifting left by 3 multiplies by 8.",hint:"a << s = a * 2^s.",level:"basic",codeExample:"int val = 5 << 2; // 5 * 2^2 = 5 * 4 = 20"},{question:"What bits fill the vacated lowest positions during a Left Shift (`<<`)?",shortAnswer:"Zeroes (`0`).",explanation:"Vacated least significant bits on the right are always filled with `0`.",hint:"Always fills vacated right bits with 0.",level:"basic",codeExample:"int n = 0b00000101 << 1; // 0b00001010"},{question:"What is Signed Right Shift (`>>`) and how does it preserve the sign bit?",shortAnswer:"It shifts bits right and performs Sign Extension: fills vacated highest bits with `0` if the number was positive, or `1` if the number was negative.",explanation:"Preserves the two's complement sign bit (MSB), keeping negative numbers negative.",hint:"Preserves sign bit via sign extension.",level:"basic",codeExample:`int pos = 20 >> 2;  // +5 (fills with 0s)
int neg = -20 >> 2; // -5 (fills with 1s)`},{question:"What is Unsigned Right Shift (`>>>`) and how does it differ from Signed Right Shift (`>>`)?",shortAnswer:"`>>>` always fills vacated highest bit positions with `0` (Zero Extension), turning negative numbers into large positive numbers.",explanation:"Unlike `>>` which replicates the sign bit, `>>>` treats the operand as a pure unsigned sequence of bits.",hint:">>> always fills vacated bits with 0.",level:"basic",codeExample:`int neg = -1;
int unsigned = neg >>> 1; // 2147483647 (Integer.MAX_VALUE)`},{question:"What is the result of `-1 >> 1` vs `-1 >>> 1` in Java?",shortAnswer:"`-1 >> 1` is `-1`; `-1 >>> 1` is `2147483647` (`Integer.MAX_VALUE` / `0x7FFFFFFF`).",explanation:"`-1` is 32 ones (`0xFFFFFFFF`). Signed shift keeps 32 ones (`-1`). Unsigned shift places a `0` in the MSB, yielding `01111111 11111111 11111111 11111111`.",hint:"-1 >> 1 is -1; -1 >>> 1 is 2147483647.",level:"intermediate",codeExample:`System.out.println(-1 >> 1);  // -1
System.out.println(-1 >>> 1); // 2147483647`},{question:"What is the Shift Distance Masking Rule for 32-bit `int` in Java (JLS §15.19)?",shortAnswer:"Only the lowest 5 bits of the shift distance are used (`distance & 0x1F` or `distance % 32`).",explanation:"Shifting an `int` by 32 is equivalent to shifting by 0 (`32 % 32 = 0`), and shifting by 33 is equivalent to shifting by 1 (`33 % 32 = 1`).",hint:"Shift distance is masked to 0..31 (distance & 0x1F).",level:"advanced",codeExample:`int a = 8 << 32; // 8 << 0 = 8 (Unchanged!)
int b = 8 << 33; // 8 << 1 = 16`},{question:"What is the Shift Distance Masking Rule for 64-bit `long` in Java?",shortAnswer:"Only the lowest 6 bits of the shift distance are used (`distance & 0x3F` or `distance % 64`).",explanation:"Shifting a `long` by 64 is equivalent to shifting by 0.",hint:"Shift distance is masked to 0..63 (distance & 0x3F).",level:"advanced",codeExample:"long val = 10L << 64; // 10L << 0 = 10L"},{question:"Can shift operators be applied to `float` or `double` operands?",shortAnswer:"No, shift operators only apply to integral primitive types (`byte`, `short`, `char`, `int`, `long`).",explanation:"Attempting to shift floating-point numbers causes a compile-time error.",hint:"Integral types only.",level:"basic",codeExample:"// double bad = 5.5 << 2; // COMPILATION ERROR"},{question:"What happens when you apply shift operators to a `byte` or `short` variable?",shortAnswer:"Java promotes the narrow type to 32-bit `int` (Unary Numeric Promotion) before shifting.",explanation:"Applying `byte b = -1; b >>> 1` widens `b` to `int -1` first, yielding `2147483647` (an `int`), NOT `127`!",hint:"Promoted to 32-bit int before shift.",level:"intermediate",codeExample:`byte b = -1;
int res = b >>> 1; // 2147483647 (Promoted to 32-bit int first!)`},{question:"How do you pack 4 individual 8-bit ARGB color channels (Alpha, Red, Green, Blue) into a single 32-bit `int` using shifts?",shortAnswer:"`int argb = (alpha << 24) | (red << 16) | (green << 8) | blue;`",explanation:"Shifting moves each 8-bit byte to its designated channel position, and Bitwise OR combines them into one 32-bit integer.",hint:"(a << 24) | (r << 16) | (g << 8) | b.",level:"intermediate",codeExample:"int color = (255 << 24) | (180 << 16) | (80 << 8) | 220;"},{question:"How do you extract (unpack) the Red component from a 32-bit ARGB packed integer?",shortAnswer:"`int red = (argb >> 16) & 0xFF;`",explanation:"Shifting right by 16 brings the red byte to the lowest 8 bits, and `& 0xFF` masks away the remaining bits.",hint:"(argb >> 16) & 0xFF extracts the red byte.",level:"intermediate",codeExample:"int red = (color >> 16) & 0xFF;"},{question:"How do you calculate mid-point `(low + high) / 2` without integer overflow in Binary Search using unsigned shift?",shortAnswer:"`int mid = (low + high) >>> 1;`",explanation:"If `low + high` overflows into negative numbers (exceeding `2,147,483,647`), `>>> 1` treats the sign bit as $2^{31}$, correctly computing the positive midpoint!",hint:"Famous Joshua Bloch binary search fix: (low + high) >>> 1.",level:"expert",codeExample:"int mid = (low + high) >>> 1; // Immune to 32-bit integer overflow!"},{question:"What is the mathematical difference between integer division `/ 2` and signed right shift `>> 1` for negative numbers?",shortAnswer:"`/ 2` truncates towards zero (`-5 / 2 = -2`); `>> 1` performs floor division towards negative infinity (`-5 >> 1 = -3`).",explanation:"For positive numbers, `/ 2` and `>> 1` produce identical results; for odd negative numbers, `>> 1` rounds down.",hint:"/ 2 truncates to zero; >> 1 floors to negative infinity.",level:"advanced",codeExample:`int div = -5 / 2;  // -2
int shift = -5 >> 1; // -3`},{question:"What is the result of `1 << 31` in Java?",shortAnswer:"`Integer.MIN_VALUE` (`-2147483648` / `0x80000000`).",explanation:"Shifting `1` left by 31 places a `1` in the sign bit position, which represents the most negative 32-bit integer.",hint:"1 << 31 is Integer.MIN_VALUE.",level:"intermediate",codeExample:"int min = 1 << 31; // -2147483648"},{question:"What is the result of `(1 << 31) - 1` in Java?",shortAnswer:"`Integer.MAX_VALUE` (`2147483647` / `0x7FFFFFFF`).",explanation:"Subtracting 1 from `0x80000000` flips the bits to `0x7FFFFFFF`.",hint:"Evaluates to Integer.MAX_VALUE.",level:"intermediate",codeExample:"int max = (1 << 31) - 1; // 2147483647"},{question:"What is the result of `1L << 63` in Java?",shortAnswer:"`Long.MIN_VALUE` (`-9223372036854775808L`).",explanation:"Places a `1` in the 64-bit sign bit.",hint:"Long.MIN_VALUE.",level:"intermediate",codeExample:"long min = 1L << 63; // Long.MIN_VALUE"},{question:"What is the precedence of Shift Operators relative to Relational and Arithmetic operators?",shortAnswer:"Arithmetic (`+`, `-`) > Shift (`<<`, `>>`, `>>>`) > Relational (`<`, `>`, `==`).",explanation:"Addition and multiplication bind before shift operators, and shift operators bind before comparison operators.",hint:"Arithmetic > Shift > Relational.",level:"advanced",codeExample:"int val = 1 + 2 << 2; // (1 + 2) << 2 = 3 << 2 = 12"},{question:"What is the result of `100 >> 3` in Java?",shortAnswer:"`12`.",explanation:"`100 / 2^3 = 100 / 8 = 12.5`, floored to `12`.",hint:"100 / 8 = 12.",level:"basic",codeExample:"int res = 100 >> 3; // 12"},{question:"What is the result of `100 << 3` in Java?",shortAnswer:"`800`.",explanation:"`100 * 2^3 = 100 * 8 = 800`.",hint:"100 * 8 = 800.",level:"basic",codeExample:"int res = 100 << 3; // 800"},{question:"Can shift distance be negative in Java (e.g. `x << -1`)?",shortAnswer:"Yes, but it does NOT shift in the opposite direction! The negative distance is masked with `0x1F` (so `-1 & 0x1F = 31`, meaning `x << -1` shifts by 31 positions!).",explanation:"Shift distance masking converts `-1` to `31` for `int`.",hint:"Negative distances are masked to positive: -1 becomes 31.",level:"expert",codeExample:"int a = 1 << -1; // Equivalent to 1 << 31 = -2147483648"},{question:"How do you test if the N-th bit of an integer `x` is set using shift operators?",shortAnswer:"`boolean isSet = ((x >> N) & 1) != 0;` or `((x & (1 << N)) != 0);`.",explanation:"Shifting `1 << N` creates a mask for the N-th bit.",hint:"(x & (1 << N)) != 0 tests the N-th bit.",level:"intermediate",codeExample:"boolean hasBit3 = (flags & (1 << 3)) != 0;"},{question:"How do you SET the N-th bit of an integer `x` using shift operators?",shortAnswer:"`x = x | (1 << N);` (or `x |= (1 << N);`).",explanation:"Shifts 1 to the N-th position and applies bitwise OR.",hint:"x |= (1 << N) sets the N-th bit.",level:"intermediate",codeExample:"flags |= (1 << 4);"},{question:"How do you CLEAR the N-th bit of an integer `x` using shift operators?",shortAnswer:"`x = x & ~(1 << N);` (or `x &= ~(1 << N);`).",explanation:"Inverts `1 << N` and applies bitwise AND.",hint:"x &= ~(1 << N) clears the N-th bit.",level:"intermediate",codeExample:"flags &= ~(1 << 4);"},{question:"In the Coder & AccoTax Barrackpore student packet encoder, how are Roll and Fee packed into a single integer?",shortAnswer:"`int packet = (rollNumber << 16) | (feeAmount & 0xFFFF);`",explanation:"Puts the 16-bit roll number in the upper half and the 16-bit fee in the lower half.",hint:"Upper 16 bits for roll, lower 16 bits for fee.",level:"basic",codeExample:"int packet = (roll << 16) | (fee & 0xFFFF);"},{question:"What is the compound assignment operator for Left Shift?",shortAnswer:"`<<=` (e.g. `x <<= 2;`).",explanation:"Shifts `x` left by 2 and assigns the result back to `x`.",hint:"<<= compound assignment.",level:"basic",codeExample:`int x = 5;
x <<= 2; // x is now 20`},{question:"What is the compound assignment operator for Unsigned Right Shift?",shortAnswer:"`>>>=` (e.g. `x >>>= 2;`).",explanation:"Unsigned right shifts `x` and assigns the result back.",hint:">>>= compound assignment.",level:"basic",codeExample:`int x = -10;
x >>>= 2;`},{question:"Why does `byte b = 1; b = b << 1;` fail to compile in Java?",shortAnswer:"Because `b << 1` promotes `b` to `int`, and assigning an `int` result to `byte` requires an explicit cast `(byte)(b << 1)`.",explanation:"Shift expressions always evaluate to at least 32-bit `int`.",hint:"Requires explicit narrowing cast.",level:"intermediate",codeExample:`byte b = 1;
// b = b << 1; // COMPILER ERROR
b = (byte)(b << 1); // Correct
b <<= 1;            // Correct (Implicit cast)`},{question:"What is the ultimate takeaway of Topic 12 for Java developers?",shortAnswer:"Shift operators (<<, >>, >>>) provide high-performance binary multiplication/division by powers of 2, color channel packing/unpacking, and overflow-immune midpoint calculation.",explanation:"Understanding sign extension (`>>`) vs zero extension (`>>>`) and shift distance masking is essential for graphics, networking, and systems programming.",hint:"<< (multiply), >> (signed floor divide), >>> (unsigned zero extension).",level:"basic",codeExample:"// Summary: << (x * 2^s), >> (preserves sign), >>> (zero fills), dist & 0x1F"},{question:"What is the next topic (Topic 13) in Module 001_003?",shortAnswer:"Compound assignment operators: +=, -=, *=, /=, %=, &=, |=, ^=, <<=, >>=, >>>=",explanation:"Topic 13 explores the 11 compound assignment operators, evaluation mechanics, and performance characteristics.",hint:"Compound assignment operators in Java.",level:"basic",codeExample:"// Topic 13: +=, -=, *=, /=, %=, <<=, etc."}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowShift {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-shift {
            animation: glowShift 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 001_003 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Beginner Foundation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Shift Operators: Left Shift (",e.jsx("code",{className:"text-sky-400",children:"<<"}),"), Signed Right (",e.jsx("code",{className:"text-sky-400",children:">>"}),"), Unsigned Right (",e.jsx("code",{className:"text-sky-400",children:">>>"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master bitwise position shifting: left shift multiplication (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"a << s = a * 2^s"}),"), signed right shift sign extension (",e.jsx("code",{className:"text-sky-300 font-mono",children:">>"}),"), unsigned right shift zero extension (",e.jsx("code",{className:"text-purple-300 font-mono",children:">>>"}),"), JLS §15.19 shift distance masking, 32-bit ARGB color packing, and packet encryption in Indian Rupees (₹)."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Silicon-Level Bit Shifting in Java"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Java provides three dedicated binary shift operators that move bits left or right across 32-bit ",e.jsx("code",{className:"text-sky-300 font-mono",children:"int"})," and 64-bit ",e.jsx("code",{className:"text-sky-300 font-mono",children:"long"})," storage units:"]}),e.jsxs("p",{children:[e.jsxs("strong",{children:["1. Left Shift (",e.jsx("code",{className:"text-sky-300 font-mono",children:"<<"}),"):"]})," Shifts bits left, filling vacated right bits with zeroes (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"0"}),"). Multiplies the operand by $2^s$.",e.jsx("br",{}),e.jsxs("strong",{children:["2. Signed Right Shift (",e.jsx("code",{className:"text-amber-300 font-mono",children:">>"}),"):"]})," Shifts bits right, replicating the original sign bit (Sign Extension) so positive numbers remain positive and negative numbers remain negative.",e.jsx("br",{}),e.jsxs("strong",{children:["3. Unsigned Right Shift (",e.jsx("code",{className:"text-purple-300 font-mono",children:">>>"}),"):"]})," Shifts bits right, always filling vacated positions on the left with zeroes (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"0"}),"), converting negative numbers into large positive integers."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-sky-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-sky-300",children:"Classroom Case Study (Barrackpore Network Packet Compressor):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," built a high-speed network packet compressor for student tuition receipts in Indian Rupees (",e.jsx("code",{className:"text-emerald-400 font-semibold",children:"₹"}),"). By packing a 16-bit student roll number into the upper half (",e.jsx("code",{className:"text-sky-300 font-mono",children:"roll << 16"}),") and a 16-bit fee voucher into the lower half (",e.jsx("code",{className:"text-purple-300 font-mono",children:"fee & 0xFFFF"}),"), ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Debangshu"})," transmitted enrollment records across Naihati and Shyamnagar in a single 32-bit integer payload."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Shift Operators & ARGB Color Packing Pipeline"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"How Left Shift, Signed Right Shift, and Unsigned Right Shift manipulate binary bits and pack color channels:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"Shift Operators and ARGB Packing Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradLeftShift",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7"})]}),e.jsxs("linearGradient",{id:"gradSignedShift",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309"})]}),e.jsxs("linearGradient",{id:"gradUnsignedShift",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#a855f7"}),e.jsx("stop",{offset:"100%",stopColor:"#7e22ce"})]})]}),e.jsx("rect",{x:"30",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradLeftShift)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"160",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"1. Left Shift (<<)"}),e.jsx("rect",{x:"45",y:"80",width:"230",height:"80",rx:"6",fill:"#0c4a6e"}),e.jsx("text",{x:"55",y:"102",fill:"#bae6fd",fontSize:"11",fontFamily:"monospace",children:"5 << 2 → 20"}),e.jsx("text",{x:"55",y:"122",fill:"#e0f2fe",fontSize:"10",children:"Formula: a * 2^s (5 * 4 = 20)"}),e.jsx("text",{x:"55",y:"142",fill:"#e0f2fe",fontSize:"10",children:"Fills vacated right with 0s"}),e.jsx("text",{x:"160",y:"190",fill:"#f0f9ff",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Multiplication by 2^s"}),e.jsx("rect",{x:"310",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradSignedShift)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"440",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"2. Signed Right (>>)"}),e.jsx("rect",{x:"325",y:"80",width:"230",height:"80",rx:"6",fill:"#451a03"}),e.jsx("text",{x:"335",y:"102",fill:"#fde68a",fontSize:"11",fontFamily:"monospace",children:"-40 >> 2 → -10"}),e.jsx("text",{x:"335",y:"122",fill:"#fef3c7",fontSize:"10",children:"Sign Extension: Fills with MSB"}),e.jsx("text",{x:"335",y:"142",fill:"#fef3c7",fontSize:"10",children:"Negative numbers stay negative"}),e.jsx("text",{x:"440",y:"190",fill:"#fef3c7",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Floor Division by 2^s"}),e.jsx("rect",{x:"590",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradUnsignedShift)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"720",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"3. Unsigned Right (>>>)"}),e.jsx("rect",{x:"605",y:"80",width:"230",height:"80",rx:"6",fill:"#3b0764"}),e.jsx("text",{x:"615",y:"102",fill:"#e9d5ff",fontSize:"11",fontFamily:"monospace",children:"-1 >>> 1 → 2147483647"}),e.jsx("text",{x:"615",y:"122",fill:"#f3e8ff",fontSize:"10",children:"Zero Extension: Always fills 0s"}),e.jsx("text",{x:"615",y:"142",fill:"#f3e8ff",fontSize:"10",children:"Yields positive Integer.MAX_VALUE"}),e.jsx("text",{x:"720",y:"190",fill:"#faf5ff",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Overflow-Safe Binary Search"}),e.jsx("text",{x:"440",y:"255",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"JLS §15.19 Masking: 32-bit shift distance is masked with `0x1F` (so `8 << 32` is `8 << 0` = `8`)."})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Shift Operator Comparison Matrix"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Operator"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Name"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Vacated Bits Filled With"}),e.jsx("th",{className:"p-3 font-semibold text-purple-400",children:"Sample Expression"}),e.jsx("th",{className:"p-3 font-semibold text-slate-400",children:"Evaluated Result"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"<<"}),e.jsx("td",{className:"p-3",children:"Signed Left Shift"}),e.jsx("td",{className:"p-3 text-xs",children:"Always `0` on the right"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"5 << 2"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"20"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:">>"}),e.jsx("td",{className:"p-3",children:"Signed Right Shift"}),e.jsx("td",{className:"p-3 text-xs",children:"Sign bit (`0` if positive, `1` if negative)"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"-40 >> 2"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"-10"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:">>>"}),e.jsx("td",{className:"p-3",children:"Unsigned Right Shift"}),e.jsx("td",{className:"p-3 text-xs",children:"Always `0` on the left (Zero extension)"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"-1 >>> 1"}),e.jsx("td",{className:"p-3 font-mono text-purple-300",children:"2147483647 (Integer.MAX_VALUE)"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"ShiftOperatorsDemo.java"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The following program illustrates left shift multiplication, signed vs unsigned right shift, shift distance masking (JLS §15.19), 32-bit ARGB color packing, and security packet encoding in Indian Rupees (₹)."}),e.jsx(t,{fileModule:m,title:"ShiftOperatorsDemo.java",highlightLines:[20,21,22,33,34,43,44,53,54,65,70,71,88,89]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Expecting x << 32 to Clear the Integer to 0"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["In Java (JLS §15.19), 32-bit integer shift distances are masked with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"0x1F"})," (",e.jsx("code",{className:"text-amber-300 font-mono",children:"distance % 32"}),"). Therefore, ",e.jsx("code",{className:"text-rose-300 font-mono",children:"8 << 32"})," calculates ",e.jsx("code",{className:"text-sky-300 font-mono",children:"8 << 0"}),", leaving the number ",e.jsx("code",{className:"text-emerald-400 font-bold",children:"8"})," unchanged!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Use (low + high) >>> 1 for Binary Search"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Standard ",e.jsx("code",{className:"text-rose-300 font-mono",children:"(low + high) / 2"})," overflows into negative numbers when array indices exceed 1 billion. Using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"(low + high) >>> 1"})," is 100% immune to 32-bit overflow bugs."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“Why does `-1 >>> 1` evaluate to 2147483647 (Integer.MAX_VALUE) while `-1 >> 1` remains -1?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," Sign Extension vs Zero Extension! In 32-bit binary, ",e.jsx("code",{className:"text-rose-300 font-mono",children:"-1"})," is 32 ones (",e.jsx("code",{className:"text-amber-300 font-mono",children:"0xFFFFFFFF"}),"). Signed shift ",e.jsx("code",{className:"text-sky-300 font-mono",children:">>"})," replicates the sign bit (1), keeping 32 ones (",e.jsx("code",{className:"text-rose-400 font-mono",children:"-1"}),"). Unsigned shift ",e.jsx("code",{className:"text-purple-300 font-mono",children:">>>"})," inserts a ",e.jsx("code",{className:"text-emerald-400 font-bold",children:"0"})," into the 31st sign bit, converting the pattern to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"0x7FFFFFFF"})," which is ",e.jsx("code",{className:"text-emerald-400 font-bold",children:"2,147,483,647"}),"!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Shift Operators FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:p,title:"Module 001_003 Topic 12: Shift Operators (<<, >>, >>>)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"001_003_topic12_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{note:"To Swadeep, Tuhina, Abhronila, and Debangshu: Shift operators allow you to perform fast power-of-two arithmetic and binary packet packing. Always remember the distinction between signed right shift (>>) which preserves negative signs, and unsigned right shift (>>>) which fills with zeroes. In Topic 13, we explore Compound Assignment Operators (+=, -=, *=, <<=)! — Sukanta Hui"})})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * File: CompoundAssignmentOperatorsDemo.java\r
 * Module: 001_003_operators-expressions-and-type-casting (Topic 13)\r
 * Description: Demonstrates all 11 Java compound assignment operators (+=, -=, *=, /=, %=, &=, |=, ^=, <<=, >>=, >>>=),\r
 *              the single-evaluation guarantee of the left-hand variable (JLS §15.26.2),\r
 *              Right-to-Left associativity, and student fee ledger accumulation in Indian Rupees (₹).\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.operators;\r
\r
public class CompoundAssignmentOperatorsDemo {\r
\r
    private static int methodCallCounter = 0;\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE: TOPIC 13 COMPOUND ASSIGNMENT OPERATORS");\r
        System.out.println("Educator: Sukanta Hui | Location: Barrackpore, West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        // 1. Arithmetic Compound Assignments (+=, -=, *=, /=, %=)\r
        System.out.println("--- 1. ARITHMETIC COMPOUND ASSIGNMENTS ---");\r
        int balance = 10000;\r
        System.out.printf("Initial Balance        : ₹%,d%n", balance);\r
\r
        balance += 5000; // balance = balance + 5000 -> 15000\r
        System.out.printf("After deposit (+= 5000): ₹%,d%n", balance);\r
\r
        balance -= 2500; // balance = balance - 2500 -> 12500\r
        System.out.printf("After expense (-= 2500): ₹%,d%n", balance);\r
\r
        balance *= 2;    // balance = balance * 2 -> 25000\r
        System.out.printf("After bonus   (*= 2)   : ₹%,d%n", balance);\r
\r
        balance /= 5;    // balance = balance / 5 -> 5000\r
        System.out.printf("After split   (/= 5)   : ₹%,d%n", balance);\r
\r
        balance %= 3000; // balance = balance % 3000 -> 2000\r
        System.out.printf("After modulus (%%= 3000): ₹%,d%n%n", balance);\r
\r
        // 2. Bitwise & Shift Compound Assignments (&=, |=, ^=, <<=, >>=, >>>=)\r
        System.out.println("--- 2. BITWISE & SHIFT COMPOUND ASSIGNMENTS ---");\r
        int flags = 0b00000001; // 1\r
\r
        flags |= 0b00000010; // SET bit 1 -> 0b00000011 (3)\r
        System.out.printf("flags |= 0b0010 -> %d (Binary: %s)%n", flags, to8BitBinary(flags));\r
\r
        flags ^= 0b00000100; // TOGGLE bit 2 -> 0b00000111 (7)\r
        System.out.printf("flags ^= 0b0100 -> %d (Binary: %s)%n", flags, to8BitBinary(flags));\r
\r
        flags &= 0b00000101; // MASK bits -> 0b00000101 (5)\r
        System.out.printf("flags &= 0b0101 -> %d (Binary: %s)%n", flags, to8BitBinary(flags));\r
\r
        int shiftVal = 5;\r
        shiftVal <<= 2; // 5 * 4 = 20\r
        System.out.printf("shiftVal <<= 2  -> %d%n", shiftVal);\r
\r
        shiftVal >>= 1; // 20 / 2 = 10\r
        System.out.printf("shiftVal >>= 1  -> %d%n", shiftVal);\r
\r
        shiftVal >>>= 1; // 10 / 2 = 5\r
        System.out.printf("shiftVal >>>= 1 -> %d%n%n", shiftVal);\r
\r
        // 3. The Single-Evaluation Guarantee of Left Operand (JLS §15.26.2)\r
        System.out.println("--- 3. SINGLE-EVALUATION GUARANTEE (JLS §15.26.2) ---");\r
        int[] feeArray = {15000, 22000, 18000};\r
\r
        methodCallCounter = 0;\r
        // In feeArray[getIndex()] += 500: getIndex() is called EXACTLY ONCE!\r
        feeArray[getTargetIndex()] += 500;\r
        System.out.printf("Method invocation count with '+=' : %d (Called ONLY once!)%n", methodCallCounter);\r
\r
        methodCallCounter = 0;\r
        // In standard feeArray[getIndex()] = feeArray[getIndex()] + 500: getIndex() is called TWICE!\r
        feeArray[getTargetIndex()] = feeArray[getTargetIndex()] + 500;\r
        System.out.printf("Method invocation count with '='  : %d (Called TWICE - wasteful/buggy!)%n%n", methodCallCounter);\r
\r
        // 4. Right-to-Left Associativity of Compound Assignments\r
        System.out.println("--- 4. RIGHT-TO-LEFT ASSOCIATIVITY ---");\r
        int x = 10, y = 20, z = 30;\r
        // Evaluates as: x += (y += (z += 5))\r
        // z becomes 35 -> y becomes 55 -> x becomes 65\r
        x += y += z += 5;\r
        System.out.printf("Result of 'x += y += z += 5' -> x=%d, y=%d, z=%d%n%n", x, y, z);\r
\r
        // 5. Real-World Student Fee Installment Accumulator (Barrackpore Center)\r
        System.out.println("--- 5. BARRACKPORE STUDENT TUITION INSTALLMENT ACCUMULATOR ---");\r
        StudentFeeLedger ledgerSwadeep = new StudentFeeLedger("Swadeep", 15000.0);\r
        ledgerSwadeep.recordPayment(5000.0);\r
        ledgerSwadeep.recordPayment(5000.0);\r
        ledgerSwadeep.recordPayment(5000.0);\r
\r
        System.out.println("\\n================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. Java provides 11 compound operators: +=, -=, *=, /=, %=, &=, |=, ^=, <<=, >>=, >>>=");\r
        System.out.println("2. Compound assignments evaluate the left operand array/method index ONLY ONCE (JLS §15.26.2).");\r
        System.out.println("3. Compound assignment operators associate RIGHT-TO-LEFT (x += y += z).");\r
        System.out.println("4. They include an implicit narrowing cast: E1 = (T)(E1 op E2).");\r
        System.out.println("================================================================================");\r
    }\r
\r
    private static int getTargetIndex() {\r
        methodCallCounter++;\r
        return 0; // Target index 0\r
    }\r
\r
    private static class StudentFeeLedger {\r
        private final String studentName;\r
        private final double totalDue;\r
        private double totalPaid;\r
\r
        public StudentFeeLedger(String studentName, double totalDue) {\r
            this.studentName = studentName;\r
            this.totalDue = totalDue;\r
            this.totalPaid = 0.0;\r
        }\r
\r
        public void recordPayment(double installment) {\r
            this.totalPaid += installment; // Compound assignment accumulator\r
            double remaining = totalDue - totalPaid;\r
            System.out.printf("Student: %-10s | Paid Installment: ₹%,.2f | Total Paid: ₹%,.2f | Remaining: ₹%,.2f%n",\r
                    studentName, installment, totalPaid, remaining);\r
        }\r
    }\r
\r
    private static String to8BitBinary(int value) {\r
        return String.format("%8s", Integer.toBinaryString(value & 0xFF)).replace(' ', '0');\r
    }\r
}\r
`,g=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 001_003: Operators, Expressions, Precedence & Type Casting\r
TOPIC 13: Compound Assignment Operators: +=, -=, *=, /=, %=, &=, |=, ^=, <<=, >>=, >>>=\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE CONCEPTS & RULES\r
--------------------------------------------------------------------------------\r
- The 11 Compound Assignment Operators:\r
  * Arithmetic : +=, -=, *=, /=, %=\r
  * Bitwise    : &=, |=, ^=\r
  * Shift      : <<=, >>=, >>>=\r
\r
- Fundamental JLS Definition (JLS §15.26.2):\r
  * E1 op= E2 is formally equivalent to:\r
    E1 = (T)((E1) op (E2))\r
  * where 'T' is the static data type of variable E1.\r
\r
- Single-Evaluation Guarantee:\r
  * In E1 op= E2, the target expression E1 is evaluated ONLY ONCE!\r
  * Example: arr[i++] += 10; → 'i' is incremented only ONCE!\r
  * (Unlike arr[i++] = arr[i++] + 10; which increments 'i' TWICE!).\r
\r
- Right-to-Left Associativity:\r
  * x += y += z += 5;\r
  * Evaluates as: x += (y += (z += 5));\r
\r
- Right-Hand Expression Isolation:\r
  * x *= 2 + 3 is evaluated as: x = x * (2 + 3) → x * 5 (NOT x * 2 + 3!).\r
\r
2. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Remember that compound assignments evaluate left targets only once.\r
[✓] Compound assignments associate Right-to-Left.\r
[✓] The entire right-hand expression is grouped before the compound operation.\r
[✓] Boolean variables support &=, |=, ^= without short-circuiting.\r
================================================================================\r
`,y=[{question:"What are the 11 Compound Assignment Operators in Java?",shortAnswer:"Arithmetic: `+=`, `-=`, `*=`, `/=`, `%=`; Bitwise: `&=`, `|=`, `^=`; Shift: `<<=`, `>>=`, `>>>=`.",explanation:"Compound assignment operators combine a binary arithmetic, bitwise, or shift operation with variable assignment in a single syntactic construct.",hint:"+=, -=, *=, /=, %=, &=, |=, ^=, <<=, >>=, >>>=",level:"basic",codeExample:"x += 5; // Shorthand for x = x + 5 (with implicit cast)"},{question:"What is the exact definition of a compound assignment `E1 op= E2` in the Java Language Specification (JLS §15.26.2)?",shortAnswer:"`E1 = (T)((E1) op (E2))` where `T` is the static type of `E1`.",explanation:"The compiler automatically inserts an implicit narrowing cast to the type of `E1` and guarantees that `E1` is evaluated only once.",hint:"E1 = (T)((E1) op (E2)) with single evaluation.",level:"intermediate",codeExample:`byte b = 10;
b += 5; // Compiled as: b = (byte)(b + 5);`},{question:"What is the Single-Evaluation Guarantee of the left-hand operand in compound assignments?",shortAnswer:"In `E1 op= E2`, the expression `E1` is evaluated EXACTLY ONCE, avoiding duplicate side-effects.",explanation:"In `arr[getIndex()] += 10;`, `getIndex()` runs once. In `arr[getIndex()] = arr[getIndex()] + 10;`, `getIndex()` executes twice, which causes performance waste or bugs if `getIndex()` has side-effects.",hint:"Left-hand expression runs once, avoiding duplicate method calls.",level:"advanced",codeExample:"arr[i++] += 5; // i is incremented ONLY ONCE!"},{question:"What is the associativity direction of Compound Assignment Operators?",shortAnswer:"Right-to-Left.",explanation:"In chained compound assignments like `a += b += c`, Java evaluates from right to left: `a += (b += c)`.",hint:"Right-to-Left associative.",level:"intermediate",codeExample:`int a = 1, b = 2, c = 3;
a += b += c; // c is 3, b becomes 5, a becomes 6`},{question:"What is the result of `int x = 10; x *= 2 + 3;` in Java?",shortAnswer:"`50` (NOT `23`!).",explanation:"The right-hand expression is treated as if enclosed in parentheses: `x = x * (2 + 3)` = `10 * 5 = 50`.",hint:"Right-hand side is fully evaluated first: x * (2 + 3).",level:"basic",codeExample:`int x = 10;
x *= 2 + 3; // x = x * (2 + 3) = 10 * 5 = 50`},{question:"What does `+=` do when the left operand is a `String`?",shortAnswer:"It performs String concatenation and reassigns the new String to the variable.",explanation:'`String s = "Hello"; s += " World";` produces `"Hello World"`.',hint:"Appends text to String variable.",level:"basic",codeExample:`String s = "Code";
s += " & Tax"; // "Code & Tax"`},{question:"Can compound assignment operators be applied to boolean variables?",shortAnswer:"Yes, boolean variables support `&=`, `|=`, and `^=` (e.g. `isApproved &= checkRules();`).",explanation:"Arithmetic and shift compound operators cannot be applied to booleans.",hint:"&=, |=, ^= work on booleans.",level:"intermediate",codeExample:`boolean isValid = true;
isValid &= checkInput(); // Reassigns boolean`},{question:"What happens when using `&=` with booleans regarding short-circuiting?",shortAnswer:"`&=` is NOT a short-circuit operator; it ALWAYS evaluates the right-hand operand!",explanation:"Even if the left boolean is `false`, `isEligible &= computeFee()` will execute `computeFee()`.",hint:"&= eagerly evaluates right-hand side.",level:"advanced",codeExample:`boolean b = false;
b &= processPayment(); // processPayment() IS EXECUTED!`},{question:"What is the result of `int a = 5; a += a++;` in Java?",shortAnswer:"`a = 10`.",explanation:"`a` on the left is evaluated as `5`. `a++` returns `5` (and increments `a` to `6`). `5 + 5` = `10`, which is assigned to `a`.",hint:"Left operand 5 is saved before right operand evaluates.",level:"expert",codeExample:`int a = 5;
a += a++; // 10`},{question:"What is the result of `int a = 5; a += ++a;` in Java?",shortAnswer:"`a = 11`.",explanation:"`a` on the left is evaluated as `5`. `++a` increments `a` to `6` and returns `6`. `5 + 6 = 11`.",hint:"5 + 6 = 11.",level:"expert",codeExample:`int a = 5;
a += ++a; // 11`},{question:"Why is `x += 1` generally preferred over `x = x + 1` in modern Java?",shortAnswer:"It is more concise, clearer to read, avoids duplicate variable names in complex expressions, and evaluates the target location only once.",explanation:"Standard clean coding best practice.",hint:"Concise and evaluates left target once.",level:"basic",codeExample:"totalScore += currentMarks;"},{question:"What is the result of `int x = 100; x /= 2 * 5;`?",shortAnswer:"`10`.",explanation:"Right side `2 * 5` evaluates to `10` first. Then `100 / 10 = 10`.",hint:"x = x / (2 * 5) = 100 / 10 = 10.",level:"basic",codeExample:`int x = 100;
x /= 2 * 5; // 10`},{question:"What happens when using `/=` by zero with integers (`int x = 10; x /= 0;`)?",shortAnswer:"Throws `java.lang.ArithmeticException: / by zero`.",explanation:"Standard integer division by zero exception.",hint:"Throws ArithmeticException.",level:"basic",codeExample:`int x = 10;
// x /= 0; // THROWS ArithmeticException`},{question:"What is the result of `double d = 10.0; d /= 0.0;`?",shortAnswer:"`d = Double.POSITIVE_INFINITY`.",explanation:"Floating-point division by 0.0 yields infinity without exception.",hint:"Becomes Infinity.",level:"basic",codeExample:`double d = 10.0;
d /= 0.0; // Double.POSITIVE_INFINITY`},{question:"What is the compound assignment operator for Bitwise XOR?",shortAnswer:"`^=`",explanation:"`flags ^= MASK` toggles target bit flags.",hint:"^= compound assignment.",level:"basic",codeExample:`int flags = 0b001;
flags ^= 0b010; // Toggles bit`},{question:"What is the result of `int mask = 0b1111; mask &= 0b0110;`?",shortAnswer:"`mask = 0b0110` (integer `6`).",explanation:"Bitwise AND preserves only the common set bits.",hint:"Bitwise AND reassignment.",level:"basic",codeExample:`int mask = 0b1111;
mask &= 0b0110; // 6`},{question:"What is the result of `int val = 5; val <<= 3;` in Java?",shortAnswer:"`val = 40`.",explanation:"`5 * 2^3 = 5 * 8 = 40`.",hint:"5 << 3 = 40.",level:"basic",codeExample:`int val = 5;
val <<= 3; // 40`},{question:"What is the result of `int val = 40; val >>= 2;` in Java?",shortAnswer:"`val = 10`.",explanation:"`40 / 4 = 10`.",hint:"40 >> 2 = 10.",level:"basic",codeExample:`int val = 40;
val >>= 2; // 10`},{question:"What is the result of `int val = -40; val >>>= 2;` in Java?",shortAnswer:"`1073741814`.",explanation:"Unsigned shift inserts zeroes into the high bits of negative 40.",hint:"Converts negative integer to large positive integer.",level:"intermediate",codeExample:`int val = -40;
val >>>= 2; // 1073741814`},{question:"Can compound assignments be used on `final` variables?",shortAnswer:"No, `final` variables cannot be reassigned; using compound assignments causes a compile-time error.",explanation:"Compound assignments mutate variable state.",hint:"Cannot modify final constants.",level:"basic",codeExample:`// final int MAX = 100;
// MAX += 10; // COMPILATION ERROR!`},{question:"What is the result of `int x = 5; x %= 2;`?",shortAnswer:"`x = 1`.",explanation:"`5 % 2 = 1`.",hint:"5 % 2 = 1.",level:"basic",codeExample:`int x = 5;
x %= 2; // 1`},{question:"In the Coder & AccoTax Barrackpore fee ledger, how are student tuition installments tracked?",shortAnswer:"`totalPaid += installment;`",explanation:"Compound assignment accumulates installment payments in Indian Rupees (₹) cleanly.",hint:"totalPaid += installment.",level:"basic",codeExample:"this.totalPaid += payment;"},{question:"What is the precedence of compound assignment operators?",shortAnswer:"Compound assignment operators occupy the second lowest precedence tier (Level 1, just above comma).",explanation:"All arithmetic, relational, and logical operations on the right are evaluated before the compound assignment occurs.",hint:"Lowest precedence tier alongside simple =.",level:"advanced",codeExample:"x += a > b ? 10 : 20; // Ternary evaluates before +="},{question:"What is the result of `int a = 2, b = 3; a += b += 4;` in Java?",shortAnswer:"`a = 9` and `b = 7`.",explanation:"Right-to-left: `b += 4` sets `b` to `7`. Then `a += 7` sets `a` to `9`.",hint:"b becomes 7, then a becomes 2 + 7 = 9.",level:"intermediate",codeExample:`int a = 2, b = 3;
a += b += 4; // a = 9, b = 7`},{question:"Can compound assignments be used on array elements (e.g. `arr[0] += 5`)?",shortAnswer:"Yes, compound assignments work on array elements, object fields, and local variables.",explanation:"Any valid lvalue can receive a compound assignment.",hint:"Valid for array elements and fields.",level:"basic",codeExample:`int[] arr = {10, 20};
arr[0] += 5; // arr[0] is 15`},{question:"What is the result of `int x = 10; x -= 5 - 2;`?",shortAnswer:"`7`.",explanation:"`5 - 2` evaluates to `3`. `x = x - 3` = `10 - 3 = 7`.",hint:"x = x - (5 - 2) = 10 - 3 = 7.",level:"basic",codeExample:`int x = 10;
x -= 5 - 2; // 7`},{question:"Can compound assignments be chained with simple assignment (`a = b += 5`)?",shortAnswer:"Yes, because compound assignments evaluate to the newly assigned value.",explanation:"`b += 5` assigns to `b` and produces the new value, which is then assigned to `a`.",hint:"Evaluates to the assigned result value.",level:"intermediate",codeExample:`int a, b = 10;
a = b += 5; // b is 15, a is 15`},{question:"What happens when compound assignment overflows an integer (`int x = Integer.MAX_VALUE; x += 1;`)?",shortAnswer:"It silently wraps around to `Integer.MIN_VALUE` (`-2147483648`).",explanation:"Standard two's complement overflow.",hint:"Silently overflows to Integer.MIN_VALUE.",level:"intermediate",codeExample:`int x = Integer.MAX_VALUE;
x += 1; // -2147483648`},{question:"What is the ultimate takeaway of Topic 13 for Java developers?",shortAnswer:"The 11 compound assignment operators provide concise reassignments, evaluate the left target only once (JLS §15.26.2), associate Right-to-Left, and insert implicit type casts.",explanation:"Mastering compound assignments prevents duplicate execution bugs and simplifies financial ledgers, bitmasks, and loop accumulators.",hint:"Single evaluation guarantee, right-to-left associativity, implicit cast.",level:"basic",codeExample:"// Summary: E1 op= E2 is E1 = (T)(E1 op E2) with single evaluation of E1"},{question:"What is the next topic (Topic 14) in Module 001_003?",shortAnswer:"Implicit type casting in compound assignments (e.g. byte b = 5; b += 2;)",explanation:"Topic 14 deep-dives into the automatic narrowing cast mechanism of compound assignments and potential silent truncation traps.",hint:"Implicit casting in compound assignments.",level:"basic",codeExample:"// Topic 14: Implicit casting in compound assignments"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowCompound {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(16, 185, 129, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-compound {
            animation: glowCompound 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 001_003 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Beginner Foundation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compound Assignment Operators: ",e.jsx("code",{className:"text-emerald-400",children:"+="}),", ",e.jsx("code",{className:"text-emerald-400",children:"-="}),", ",e.jsx("code",{className:"text-emerald-400",children:"*="}),", ",e.jsx("code",{className:"text-emerald-400",children:"/="}),", ",e.jsx("code",{className:"text-emerald-400",children:"%="}),", ",e.jsx("code",{className:"text-emerald-400",children:"&="}),", ",e.jsx("code",{className:"text-emerald-400",children:"|="}),", ",e.jsx("code",{className:"text-emerald-400",children:"^="}),", ",e.jsx("code",{className:"text-emerald-400",children:"<<="}),", ",e.jsx("code",{className:"text-emerald-400",children:">>="}),", ",e.jsx("code",{className:"text-emerald-400",children:">>>="})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master Java's 11 compound assignment operators: JLS §15.26.2 equivalence rules (",e.jsx("code",{className:"text-sky-300 font-mono",children:"E1 = (T)(E1 op E2)"}),"), the single-evaluation guarantee of the left-hand variable, Right-to-Left associativity, and fee installment accumulation in Indian Rupees (₹)."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," The Mechanics of Compound Assignments in Java"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["Java provides 11 ",e.jsx("strong",{children:"Compound Assignment Operators"})," that combine an operation with variable reassignment. Under the Java Language Specification (JLS §15.26.2), an expression ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"E1 op= E2"})," is equivalent to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"E1 = (T)((E1) op (E2))"}),"."]}),e.jsxs("p",{children:["Crucially, the JVM provides a ",e.jsx("strong",{children:"Single-Evaluation Guarantee"}),": the left-hand target expression ",e.jsx("code",{className:"text-sky-300 font-mono",children:"E1"})," is evaluated exactly once, preventing duplicate method executions and corrupted array indices. Furthermore, the entire right-hand expression ",e.jsx("code",{className:"text-amber-300 font-mono",children:"E2"})," is evaluated before the compound operation is applied."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-emerald-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-emerald-300",children:"Classroom Case Study (Barrackpore Fee Accumulator):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," built an automated tuition installment ledger for student accounts in Indian Rupees (",e.jsx("code",{className:"text-emerald-400 font-semibold",children:"₹"}),"). By accumulating payments with compound assignment (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"totalPaid += installment;"}),"), ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Debangshu"})," tracked partial fee payments across Naihati and Shyamnagar with zero arithmetic side-effects."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," The 11 Compound Assignment Operators & Single-Evaluation Pipeline"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"How compound assignments evaluate target expressions once and isolate right-hand operations:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"Compound Assignment Operators and Evaluation Pipeline Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradArithComp",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7"})]}),e.jsxs("linearGradient",{id:"gradBitComp",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#047857"})]}),e.jsxs("linearGradient",{id:"gradEvalComp",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309"})]})]}),e.jsx("rect",{x:"30",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradArithComp)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"160",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"1. Arithmetic (5 Operators)"}),e.jsx("rect",{x:"45",y:"80",width:"230",height:"80",rx:"6",fill:"#0c4a6e"}),e.jsx("text",{x:"55",y:"102",fill:"#bae6fd",fontSize:"11",fontFamily:"monospace",children:"+=, -=, *=, /=, %="}),e.jsx("text",{x:"55",y:"122",fill:"#e0f2fe",fontSize:"10",children:"balance += 5000; // deposit"}),e.jsx("text",{x:"55",y:"142",fill:"#e0f2fe",fontSize:"10",children:"x *= 2 + 3; → x = x * (2+3)"}),e.jsx("text",{x:"160",y:"190",fill:"#f0f9ff",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Right Side Fully Grouped"}),e.jsx("rect",{x:"310",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradBitComp)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"440",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"2. Bitwise & Shift (6)"}),e.jsx("rect",{x:"325",y:"80",width:"230",height:"80",rx:"6",fill:"#022c22"}),e.jsx("text",{x:"335",y:"102",fill:"#a7f3d0",fontSize:"11",fontFamily:"monospace",children:"&=, |=, ^=, <<=, >>=, >>>="}),e.jsx("text",{x:"335",y:"122",fill:"#d1fae5",fontSize:"10",children:"flags |= MASK; // set flag"}),e.jsx("text",{x:"335",y:"142",fill:"#d1fae5",fontSize:"10",children:"flags ^= MASK; // toggle flag"}),e.jsx("text",{x:"440",y:"190",fill:"#ecfdf5",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"In-Place Bit Operations"}),e.jsx("rect",{x:"590",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradEvalComp)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"720",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"3. Single Evaluation"}),e.jsx("rect",{x:"605",y:"80",width:"230",height:"80",rx:"6",fill:"#451a03"}),e.jsx("text",{x:"615",y:"102",fill:"#fde68a",fontSize:"11",fontFamily:"monospace",children:"arr[getIndex()] += 500;"}),e.jsx("text",{x:"615",y:"122",fill:"#fef3c7",fontSize:"10",children:"getIndex() runs EXACTLY ONCE!"}),e.jsx("text",{x:"615",y:"142",fill:"#fef3c7",fontSize:"10",children:"Prevents corrupted indices"}),e.jsx("text",{x:"720",y:"190",fill:"#fef3c7",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"JLS §15.26.2 Guarantee"}),e.jsx("text",{x:"440",y:"255",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"Right-to-Left Associativity: `x += y += z += 5` evaluates as `x += (y += (z += 5))`."})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," The 11 Compound Operators Complete Taxonomy"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Operator"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Example Expression"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Equivalent Expansion"}),e.jsx("th",{className:"p-3 font-semibold text-slate-400",children:"Category & Use Case"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"+="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a += b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a + b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Addition / String concatenation accumulator"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"-="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a -= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a - b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Subtraction / Balance reduction"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"*="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a *= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a * b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Multiplication / Scaling factor"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"/="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a /= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a / b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Division / Split apportionment"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"%="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a %= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a % b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Modulus remainder assignment"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"&="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a &= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a & b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Bitwise mask filtering / Eager boolean AND"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"|="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a |= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a | b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Bitwise flag setting / Eager boolean OR"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"^="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a ^= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a ^ b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Bitwise flag toggle / XOR in-place swap"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"<<="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a <<= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a << b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Left shift multiplication reassignment"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:">>="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a >>= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a >> b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Signed right shift floor division"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:">>>="}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"a >>>= b"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"a = (T)(a >>> b)"}),e.jsx("td",{className:"p-3 text-xs",children:"Unsigned right shift zero extension"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"CompoundAssignmentOperatorsDemo.java"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The following program illustrates all 11 compound assignment operators, the single-evaluation guarantee of array and method indices, Right-to-Left associativity, and installment ledger accumulation in Indian Rupees (₹)."}),e.jsx(t,{fileModule:b,title:"CompoundAssignmentOperatorsDemo.java",highlightLines:[21,24,27,30,33,40,43,46,49,52,60,65,74,88]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Expecting x *= 2 + 3 to Evaluate as x * 2 + 3"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["In Java, the entire right-hand expression is treated as enclosed in parentheses: ",e.jsx("code",{className:"text-rose-300 font-mono",children:"x *= 2 + 3"})," evaluates as ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"x = x * (2 + 3)"}),", multiplying ",e.jsx("code",{className:"text-sky-300 font-mono",children:"x"})," by ",e.jsx("code",{className:"text-amber-300 font-mono",children:"5"})," (NOT ",e.jsx("code",{className:"text-rose-400 font-mono",children:"x * 2 + 3"}),"!)."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Use += for Array and Map Element Updates"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"arr[calculateIndex()] += 10"})," evaluates the index expression only once, whereas ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr[calc()] = arr[calc()] + 10"})," evaluates ",e.jsx("code",{className:"text-rose-300 font-mono",children:"calc()"})," twice, introducing performance overhead and potential bugs."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“Why does `x += y += z += 5` set z first, then y, then x?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," Right-to-Left Associativity! Assignment and compound assignment operators group from right to left: ",e.jsx("code",{className:"text-sky-300 font-mono",children:"x += (y += (z += 5))"}),". First ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"z += 5"})," updates ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"z"})," and yields the new ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"z"}),", which is then added to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"y"}),", and that result is added to ",e.jsx("code",{className:"text-purple-300 font-mono",children:"x"}),"!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Compound Assignment FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:g,title:"Module 001_003 Topic 13: Compound Assignment Operators",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"001_003_topic13_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{note:"To Swadeep, Tuhina, Abhronila, and Debangshu: Compound assignment operators make your code clean, concise, and efficient. Remember that the target expression on the left is evaluated only once, and the right-hand side is fully calculated before assignment. In Topic 14, we explore Implicit Type Casting in Compound Assignments! — Sukanta Hui"})})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * File: ImplicitCastingCompoundAssignmentDemo.java\r
 * Module: 001_003_operators-expressions-and-type-casting (Topic 14)\r
 * Description: Demonstrates implicit narrowing type casting in Java compound assignments (JLS §15.26.2),\r
 *              comparison with explicit standard assignment errors (b = b + 2 vs b += 2),\r
 *              silent integer overflow/wrap-around hazards (byte 127 += 1 -> -128),\r
 *              floating-point truncation (int += double), and student attendance auditing in Barrackpore.\r
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore\r
 */\r
\r
package com.coderaccotax.javatutorial.operators;\r
\r
public class ImplicitCastingCompoundAssignmentDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("================================================================================");\r
        System.out.println("CODER & ACCOTAX - JAVA CORE: TOPIC 14 IMPLICIT CASTING IN COMPOUND ASSIGNMENTS");\r
        System.out.println("Educator: Sukanta Hui | Location: Barrackpore, West Bengal");\r
        System.out.println("================================================================================\\n");\r
\r
        // 1. The Compilation Paradox: 'b = b + 2' (Error) vs 'b += 2' (Compiles!)\r
        System.out.println("--- 1. THE COMPILATION PARADOX (BYTE / SHORT ARITHMETIC) ---");\r
        byte b = 5;\r
\r
        // b = b + 2; // COMPILATION ERROR! 'b + 2' promotes to int, cannot assign int to byte!\r
        // But compound assignment compiles cleanly:\r
        b += 2; // Automatically desugared to: b = (byte)(b + 2)\r
        System.out.printf("byte b = 5; b += 2 -> Result: %d (Compiles via implicit (byte) cast)%n%n", b);\r
\r
        // 2. Silent Byte Wrap-Around / Overflow Trap\r
        System.out.println("--- 2. SILENT OVERFLOW HAZARD (BYTE WRAP-AROUND) ---");\r
        byte maxByte = 127;\r
        System.out.printf("Initial maxByte value         : %d%n", maxByte);\r
\r
        // Silent overflow: (byte)(127 + 1) = -128 without any compiler warning!\r
        maxByte += 1;\r
        System.out.printf("After maxByte += 1 (Silent Wrap): %d (OVERFLOWED to Byte.MIN_VALUE!)%n", maxByte);\r
\r
        byte attendanceCount = 100;\r
        attendanceCount += 300; // (byte)(100 + 300) = (byte)(400) -> 400 - 256 = 144 -> 144 - 256 = -112\r
        System.out.printf("byte 100 += 300 (400 truncated) : %d (Corrupted to negative!)%n%n", attendanceCount);\r
\r
        // 3. Silent Floating-Point Truncation Hazard (int += double)\r
        System.out.println("--- 3. SILENT FLOATING-POINT TRUNCATION (INT += DOUBLE) ---");\r
        int studentFee = 15000;\r
        double taxAmount = 2700.85; // Fractional rupee tax\r
\r
        // studentFee += taxAmount is desugared to: studentFee = (int)(studentFee + taxAmount)\r
        studentFee += taxAmount; // (int)(15000 + 2700.85) = (int)(17700.85) = 17700 (0.85 truncated!)\r
        System.out.printf("int studentFee (15000) += 2700.85 : ₹%,d (0.85 Paisa SILENTLY TRUNCATED!)%n%n", studentFee);\r
\r
        // 4. Short and Char Implicit Narrowing\r
        System.out.println("--- 4. SHORT & CHAR IMPLICIT NARROWING ---");\r
        short s = 32767;\r
        s += 1; // (short)(32767 + 1) = -32768 (Short.MIN_VALUE)\r
        System.out.printf("short 32767 += 1                 : %d (Overflowed to Short.MIN_VALUE)%n", s);\r
\r
        char ch = 'A'; // Unicode 65\r
        ch += 5;       // (char)('A' + 5) = (char)(70) = 'F'\r
        System.out.printf("char 'A' += 5                     : '%c' (Unicode %d)%n%n", ch, (int) ch);\r
\r
        // 5. Real-World Student Laboratory Session Tracker (Barrackpore Center)\r
        System.out.println("--- 5. BARRACKPORE STUDENT LAB SESSION AUDIT ---");\r
        auditStudentLabSessions("Swadeep", (byte) 120, (byte) 10);  // Safe: 120 + 10 = 130 (Wait! 130 > 127 -> Truncated!)\r
        auditStudentLabSessions("Tuhina", (byte) 50, (byte) 20);    // Safe: 50 + 20 = 70\r
        auditStudentLabSessions("Abhronila", (byte) 90, (byte) 15); // Safe: 90 + 15 = 105\r
\r
        System.out.println("\\n================================================================================");\r
        System.out.println("KEY TAKEAWAYS FOR STUDENTS (Swadeep, Tuhina, Abhronila, Debangshu):");\r
        System.out.println("1. 'E1 op= E2' automatically injects an implicit narrowing cast: E1 = (T)(E1 op E2).");\r
        System.out.println("2. While convenient, compound assignment SILENTLY hides overflow and precision loss!");\r
        System.out.println("3. 'int += double' silently drops the fractional decimal part without error.");\r
        System.out.println("4. Always choose appropriately sized types (int or long) to prevent silent wrap-around.");\r
        System.out.println("================================================================================");\r
    }\r
\r
    private static void auditStudentLabSessions(String name, byte currentSessions, byte newSessions) {\r
        // HAZARD CHECK: Does current + new exceed Byte.MAX_VALUE (127)?\r
        int projectedTotal = currentSessions + newSessions;\r
        byte updatedSessions = currentSessions;\r
        updatedSessions += newSessions; // Implicit cast to byte!\r
\r
        if (projectedTotal > Byte.MAX_VALUE) {\r
            System.out.printf("Student: %-10s | Projected: %d | Updated: %d [⚠️ SILENT OVERFLOW BUG DETECTED!]%n",\r
                    name, projectedTotal, updatedSessions);\r
        } else {\r
            System.out.printf("Student: %-10s | Total Lab Sessions: %d (Safe)%n", name, updatedSessions);\r
        }\r
    }\r
}\r
`,w=`================================================================================\r
CODER & ACCOTAX - JAVA CORE COMPLETE ROADMAP\r
MODULE 001_003: Operators, Expressions, Precedence & Type Casting\r
TOPIC 14: Implicit Type Casting in Compound Assignments (e.g. byte b = 5; b += 2;)\r
Educator: Sukanta Hui | Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE CONCEPTS & RULES\r
--------------------------------------------------------------------------------\r
- The Compilation Paradox Explained:\r
  * Standard: byte b = 5; b = b + 2;   → COMPILATION ERROR (int cannot assign to byte)\r
  * Compound: byte b = 5; b += 2;      → COMPILES CLEANLY!\r
\r
- Why It Compiles (JLS §15.26.2):\r
  * The Java compiler automatically inserts a narrowing cast:\r
    b += 2;  ==>  b = (byte)(b + 2);\r
\r
- The Silent Overflow Hazard:\r
  * Because the narrowing cast is inserted automatically, overflow happens SILENTLY!\r
  * byte b = 127; b += 1;     ==> b becomes -128 (Byte.MIN_VALUE!)\r
  * short s = 32767; s += 1;  ==> s becomes -32768 (Short.MIN_VALUE!)\r
  * byte b = 100; b += 300;   ==> b becomes -112 (High bits discarded!)\r
\r
- Silent Floating-Point Truncation:\r
  * int x = 10; x += 4.9;     ==> x becomes 14 (0.9 silently dropped!)\r
  * In accounting (₹), 'int += double' causes lost paise/cents without warning!\r
\r
- Character Advancement:\r
  * char c = 'A'; c += 3;     ==> c becomes 'D' (Unicode code point 68)\r
\r
2. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Be aware that compound assignments SILENTLY hide narrowing truncation.\r
[✓] Avoid using 'int += double' in financial code; use BigDecimal or double.\r
[✓] Use range validation before updating narrow types (byte, short).\r
[✓] Prefer 'int' or 'long' for loop counters and accumulators.\r
================================================================================\r
`,N=[{question:"Why does `byte b = 5; b = b + 2;` cause a compilation error, but `b += 2;` compiles successfully?",shortAnswer:"Because `b + 2` promotes `b` to `int` requiring an explicit cast, whereas `b += 2` has an implicit narrowing cast injected by the compiler: `b = (byte)(b + 2)`.",explanation:"JLS §15.26.2 mandates that compound assignments automatically insert a cast to the type of the left-hand variable.",hint:"b += 2 has an automatic (byte) cast inserted by compiler.",level:"basic",codeExample:`byte b = 5;
// b = b + 2; // COMPILATION ERROR
b += 2;        // Compiles as: b = (byte)(b + 2);`},{question:"What is the exact compiler expansion for `short s = 10; s *= 3.5;`?",shortAnswer:"`s = (short)(s * 3.5);`",explanation:"The compound operator performs the multiplication in `double` precision (`10 * 3.5 = 35.0`) and explicitly narrows the result to `short` (`35`).",hint:"s = (short)(s * 3.5).",level:"basic",codeExample:`short s = 10;
s *= 3.5; // (short)(35.0) = 35`},{question:"What is the Silent Overflow Hazard in compound assignments?",shortAnswer:"When arithmetic operations exceed the range of narrow types, the implicit cast silently discards higher-order bits and wraps around without any compiler error or runtime exception.",explanation:"For example, `byte b = 127; b += 1;` silently results in `-128`.",hint:"Higher bits are silently truncated.",level:"intermediate",codeExample:`byte b = 127;
b += 1; // b silently becomes -128!`},{question:"What is the result of `int x = 10; x += 4.9;` in Java?",shortAnswer:"`x = 14` (the fractional `.9` is silently truncated!).",explanation:"`x += 4.9` expands to `x = (int)(x + 4.9)` = `(int)(14.9)` = `14`.",hint:"Fractional part is truncated by (int) cast.",level:"basic",codeExample:`int x = 10;
x += 4.9; // (int)(14.9) = 14`},{question:"What is the result of `short s = 32767; s += 1;` in Java?",shortAnswer:"`s = -32768` (`Short.MIN_VALUE`).",explanation:"32767 is `0x7FFF`. Adding 1 yields `0x8000`, which in two's complement 16-bit short is `-32768`.",hint:"Wraps to Short.MIN_VALUE.",level:"basic",codeExample:`short s = 32767;
s += 1; // -32768`},{question:"What is the result of `char ch = 'A'; ch += 3;` in Java?",shortAnswer:"`ch = 'D'`.",explanation:"'A' has Unicode code point 65. `65 + 3 = 68`, which narrows to `(char)68` = `'D'`.",hint:"'A' (65) + 3 = 'D' (68).",level:"basic",codeExample:`char ch = 'A';
ch += 3; // 'D'`},{question:"What is the result of `byte b = 100; b += 300;`?",shortAnswer:"`b = -112`.",explanation:"`100 + 300 = 400`. In binary, `400` is `0x00000190`. Truncating to the lowest 8 bits gives `0x90` (144 unsigned, which in signed 8-bit two's complement is `144 - 256 = -112`).",hint:"400 wraps around to -112 in 8-bit signed byte.",level:"intermediate",codeExample:`byte b = 100;
b += 300; // -112`},{question:"Does `long l = 100; l += 5;` perform a narrowing cast?",shortAnswer:"No, `l = (long)(l + 5)` performs a widening/identity cast because `long` is larger than `int`.",explanation:"The cast is generated for all types `T`, but narrowing only causes truncation when converting from a wider type to a narrower type.",hint:"Cast is to long, so no data truncation occurs.",level:"basic",codeExample:`long l = 100L;
l += 5; // 105L`},{question:"Why should financial accounting applications (in ₹) avoid using compound assignments with mixed types like `int += double`?",shortAnswer:"Because `int += double` silently truncates fractional paise/cents, introducing silent rounding errors into balance sheets.",explanation:"Financial applications must use `BigDecimal` or maintain exact floating/long representations.",hint:"Silently drops decimal paise.",level:"intermediate",codeExample:`int fee = 1000;
fee += 50.75; // fee becomes 1050 (0.75 lost!)`},{question:"What happens when using `b++` vs `b += 1` on a `byte b`?",shortAnswer:"Both compile cleanly and perform implicit narrowing casts to `byte`.",explanation:"Under the hood, both `b++` and `b += 1` preserve the `byte` type of `b`.",hint:"Both perform implicit casting to byte.",level:"basic",codeExample:`byte b = 1;
b++;   // byte
b += 1; // byte`},{question:"Can `float f = 10.5f; f += 2.5;` compile cleanly without explicit cast?",shortAnswer:"Yes! Even though `2.5` is a `double` literal, `f += 2.5` compiles cleanly as `f = (float)(f + 2.5)`.",explanation:"Compound assignment automatically casts the `double` calculation back to `float`.",hint:"f = (float)(f + 2.5).",level:"intermediate",codeExample:`float f = 10.5f;
f += 2.5; // (float)(13.0) = 13.0f`},{question:"What happens if `double d = Double.MAX_VALUE; float f = 0.0f; f += d;` is executed?",shortAnswer:"`f` silently becomes `Float.POSITIVE_INFINITY` due to float overflow.",explanation:"The explicit cast `(float)Double.MAX_VALUE` overflows 32-bit float capacity, producing infinity.",hint:"Becomes Float.POSITIVE_INFINITY.",level:"advanced",codeExample:`float f = 0.0f;
f += Double.MAX_VALUE; // Float.POSITIVE_INFINITY`},{question:"What is the result of `char c = 'z'; c += 1;`?",shortAnswer:"`c = '{'` (Unicode code point 123).",explanation:"'z' is 122. `122 + 1 = 123`, which corresponds to character `{`.",hint:"Next character '{' in ASCII table.",level:"basic",codeExample:`char c = 'z';
c += 1; // '{'`},{question:"What is the result of `char c = Character.MAX_VALUE; c += 1;`?",shortAnswer:"`c = '\\u0000'` (the null character, code point `0`).",explanation:"`Character.MAX_VALUE` is `65535`. Adding 1 yields `65536`, which truncated to 16 bits becomes `0`.",hint:"Wraps to 0 (null char).",level:"advanced",codeExample:`char c = Character.MAX_VALUE;
c += 1; // '\\u0000' (0)`},{question:"How can developers detect arithmetic overflow when using compound assignments?",shortAnswer:"By performing range validation before the assignment, or using Java 8+ `Math.addExact()` / `Math.multiplyExact()`.",explanation:"Compound assignments cannot throw overflow exceptions on their own.",hint:"Use Math.addExact() or range checks.",level:"intermediate",codeExample:"int total = Math.addExact(current, addition);"},{question:"What is the result of `byte b = -128; b -= 1;`?",shortAnswer:"`b = 127` (`Byte.MAX_VALUE`).",explanation:"Underflow wrap-around: subtracting 1 from minimum byte wraps to the maximum positive value.",hint:"Underflows to 127.",level:"intermediate",codeExample:`byte b = -128;
b -= 1; // 127`},{question:"What is the result of `short s = -32768; s -= 1;`?",shortAnswer:"`s = 32767` (`Short.MAX_VALUE`).",explanation:"16-bit short underflow wraps to `32767`.",hint:"Underflows to 32767.",level:"intermediate",codeExample:`short s = -32768;
s -= 1; // 32767`},{question:"Why is `byte b = 0; b += 1.99;` dangerous in loop counters?",shortAnswer:"Because `1.99` is truncated to `1`, which might differ from the developer's expectation of floating-point accumulation.",explanation:"Truncation alters the mathematical increment value.",hint:"1.99 is truncated to integer 1.",level:"intermediate",codeExample:`byte b = 0;
b += 1.99; // b is 1`},{question:"What is the result of `int x = 10; x /= 2.5;`?",shortAnswer:"`x = 4`.",explanation:"`10 / 2.5 = 4.0`. Narrowing `(int)4.0` yields `4`.",hint:"(int)(10 / 2.5) = (int)(4.0) = 4.",level:"basic",codeExample:`int x = 10;
x /= 2.5; // 4`},{question:"What is the result of `int x = 10; x /= 3.0;`?",shortAnswer:"`x = 3`.",explanation:"`10 / 3.0 = 3.3333333333333335`. Narrowing `(int)3.333...` yields `3`.",hint:"(int)(3.333) = 3.",level:"basic",codeExample:`int x = 10;
x /= 3.0; // 3`},{question:"In the Coder & AccoTax Barrackpore student lab tracker, how are session overflows prevented?",shortAnswer:"By checking if `(currentSessions + newSessions) > Byte.MAX_VALUE` before applying `+=`.",explanation:"Pre-condition boundary auditing prevents silent wrap-around to negative attendance counts.",hint:"Pre-validation before compound assignment.",level:"basic",codeExample:"if (current + add > 127) { /* Alert */ }"},{question:"Does the Java compiler issue any warning when compound assignment overflows?",shortAnswer:"No! The compiler treats the narrowing cast as explicit programmer intent.",explanation:"Because `E1 op= E2` expands to `(T)(...)`, the cast suppresses compiler type-safety warnings.",hint:"No warning; cast is treated as explicit.",level:"intermediate",codeExample:`byte b = 127;
b += 1; // Zero compiler warnings!`},{question:"What is the result of `byte b = 10; b *= 20;`?",shortAnswer:"`b = -56` (since `200` wraps around in 8-bit signed byte).",explanation:"`10 * 20 = 200`. In signed 8-bit byte: `200 - 256 = -56`.",hint:"200 - 256 = -56.",level:"intermediate",codeExample:`byte b = 10;
b *= 20; // -56`},{question:"Can compound assignment be used to cast `Object` references?",shortAnswer:'Only with `+=` on `String` (e.g. `String s = "Hi"; s += new Object();`).',explanation:"String concatenation converts the object to String via `String.valueOf()`.",hint:"Only String += Object.",level:"intermediate",codeExample:`String s = "Item: ";
s += 123; // "Item: 123"`},{question:"What happens when `byte b = 50; b += b;` is executed?",shortAnswer:"`b = 100`.",explanation:"`50 + 50 = 100`, which is within the valid range `[-128, 127]`.",hint:"50 + 50 = 100.",level:"basic",codeExample:`byte b = 50;
b += b; // 100`},{question:"What happens when `byte b = 70; b += b;` is executed?",shortAnswer:"`b = -116`.",explanation:"`70 + 70 = 140`. `140 - 256 = -116`.",hint:"140 wraps to -116.",level:"basic",codeExample:`byte b = 70;
b += b; // -116`},{question:"What is the recommended primitive type for counters in general enterprise Java code?",shortAnswer:"`int` or `long`.",explanation:"`byte` and `short` offer no performance benefit on modern 64-bit CPUs and introduce silent overflow risks.",hint:"Use int or long for counters.",level:"basic",codeExample:"int attendanceCounter = 0;"},{question:"What is the bytecode instruction generated for `byte b = 5; b += 2;`?",shortAnswer:"`iadd` followed by `i2b` (integer to byte narrowing instruction).",explanation:"The JVM promotes to int, adds, and explicitly truncates back to byte with `i2b`.",hint:"iadd followed by i2b.",level:"expert",codeExample:"// Bytecode: iload, iconst, iadd, i2b, istore"},{question:"What is the ultimate takeaway of Topic 14 for Java developers?",shortAnswer:"Compound assignments automatically insert narrowing casts (`E1 = (T)(E1 op E2)`), making code concise but requiring vigilance against silent bit truncation, decimal loss, and overflow wrap-arounds.",explanation:"Understanding implicit narrowing in compound assignments ensures defensive coding against corrupting counters and financial values.",hint:"Convenience with implicit cast, but beware of silent overflow.",level:"basic",codeExample:"// Summary: b += 2 inserts (byte) cast silently, risk of silent wrap-around"},{question:"What is the next topic (Topic 15) in Module 001_003?",shortAnswer:"Ternary / Conditional operator (? :) syntax and nested ternary expressions.",explanation:"Topic 15 explores the inline conditional operator `condition ? expr1 : expr2`, type promotion in branches, and nesting best practices.",hint:"Ternary conditional operator.",level:"basic",codeExample:"// Topic 15: ? :"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glowImplicitCast {
            0%, 100% { filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.4)); }
            50% { filter: drop-shadow(0 0 14px rgba(245, 158, 11, 0.8)); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .animate-glow-cast {
            animation: glowImplicitCast 3s ease-in-out infinite;
          }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 001_003 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Beginner Foundation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Implicit Type Casting in Compound Assignments (",e.jsx("code",{className:"text-amber-400",children:"byte b = 5; b += 2;"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the hidden mechanics of compound assignments: why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"b = b + 2"})," fails while ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"b += 2"})," compiles cleanly, the automatic ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(T)"})," narrowing cast injected by the compiler (JLS §15.26.2), silent wrap-around hazards (",e.jsx("code",{className:"text-rose-400 font-mono",children:"127 += 1 → -128"}),"), floating-point truncation (",e.jsx("code",{className:"text-rose-400 font-mono",children:"int += double"}),"), and student attendance validation in Barrackpore."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," The Compilation Paradox: Standard vs. Compound Assignment"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:[e.jsxs("p",{children:["When adding a numeric literal to a ",e.jsx("code",{className:"text-sky-300 font-mono",children:"byte"})," or ",e.jsx("code",{className:"text-sky-300 font-mono",children:"short"}),", standard assignment fails while compound assignment succeeds:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-900/50",children:[e.jsx("p",{className:"text-rose-400 font-bold mb-1",children:"Standard Assignment (Compile Error):"}),e.jsx("code",{className:"text-slate-300",children:"byte b = 5;"}),e.jsx("br",{}),e.jsx("code",{className:"text-rose-300",children:"b = b + 2; // ERROR: int cannot convert to byte!"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/50",children:[e.jsx("p",{className:"text-emerald-400 font-bold mb-1",children:"Compound Assignment (Compiles!):"}),e.jsx("code",{className:"text-slate-300",children:"byte b = 5;"}),e.jsx("br",{}),e.jsx("code",{className:"text-emerald-300",children:"b += 2; // Compiles as: b = (byte)(b + 2);"})]})]}),e.jsxs("p",{children:["Under Section 15.26.2 of the Java Language Specification (JLS), ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"E1 op= E2"})," is formally defined as ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"E1 = (T)((E1) op (E2))"}),". The compiler automatically inserts an explicit cast ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(T)"})," to the type of ",e.jsx("code",{className:"text-sky-300 font-mono",children:"E1"}),"."]}),e.jsxs("div",{className:"p-4 bg-slate-900/60 rounded-xl border-l-4 border-amber-500 text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-medium text-amber-300",children:"Classroom Case Study (Barrackpore Attendance Bug):"}),e.jsxs("p",{className:"text-sm leading-relaxed",children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," investigated a curious bug where student laboratory attendance stored in a ",e.jsx("code",{className:"text-sky-300 font-mono",children:"byte"})," counter suddenly became ",e.jsx("code",{className:"text-rose-400 font-mono",children:"-128"})," after 127 sessions! ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Debangshu"})," discovered that ",e.jsx("code",{className:"text-amber-300 font-mono",children:"attendance += 1"})," was secretly casting ",e.jsx("code",{className:"text-rose-400 font-mono",children:"(byte)(128)"}),", silently wrapping into negative numbers without any compiler warning!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Implicit Narrowing Cast & Silent Overflow Pipeline"]}),e.jsx("p",{className:"text-sm md:text-base text-slate-400 leading-relaxed",children:"How the compiler inserts the narrowing cast and where silent truncation occurs:"}),e.jsx("div",{className:"w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-4",children:e.jsxs("svg",{viewBox:"0 0 880 290",className:"w-full h-auto","aria-label":"Implicit Casting in Compound Assignments Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"gradDesugar",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7"})]}),e.jsxs("linearGradient",{id:"gradWrapHazard",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f43f5e"}),e.jsx("stop",{offset:"100%",stopColor:"#be123c"})]}),e.jsxs("linearGradient",{id:"gradFloatTrunc",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309"})]})]}),e.jsx("rect",{x:"30",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradDesugar)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"160",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"1. Compiler Desugaring"}),e.jsx("rect",{x:"45",y:"80",width:"230",height:"80",rx:"6",fill:"#0c4a6e"}),e.jsx("text",{x:"55",y:"102",fill:"#bae6fd",fontSize:"11",fontFamily:"monospace",children:"b += 2;"}),e.jsx("text",{x:"55",y:"122",fill:"#e0f2fe",fontSize:"10",children:"→ Transformed into:"}),e.jsx("text",{x:"55",y:"142",fill:"#a7f3d0",fontSize:"11",fontFamily:"monospace",children:"b = (byte)(b + 2);"}),e.jsx("text",{x:"160",y:"190",fill:"#f0f9ff",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Automatic (T) Injection"}),e.jsx("rect",{x:"310",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradWrapHazard)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"440",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"2. Silent Wrap-Around"}),e.jsx("rect",{x:"325",y:"80",width:"230",height:"80",rx:"6",fill:"#4c0519"}),e.jsx("text",{x:"335",y:"102",fill:"#fca5a5",fontSize:"11",fontFamily:"monospace",children:"byte b = 127; b += 1;"}),e.jsx("text",{x:"335",y:"122",fill:"#fecdd3",fontSize:"10",children:"→ (byte)(128) wraps to -128!"}),e.jsx("text",{x:"335",y:"142",fill:"#fecdd3",fontSize:"10",children:"Zero compiler warnings!"}),e.jsx("text",{x:"440",y:"190",fill:"#ffe4e6",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"High-Bit Truncation"}),e.jsx("rect",{x:"590",y:"40",width:"260",height:"180",rx:"10",fill:"url(#gradFloatTrunc)",opacity:"0.9",className:"hover:opacity-100 transition-opacity"}),e.jsx("text",{x:"720",y:"65",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"3. Decimal Loss (int += double)"}),e.jsx("rect",{x:"605",y:"80",width:"230",height:"80",rx:"6",fill:"#451a03"}),e.jsx("text",{x:"615",y:"102",fill:"#fde68a",fontSize:"11",fontFamily:"monospace",children:"int fee = 1000;"}),e.jsx("text",{x:"615",y:"122",fill:"#fde68a",fontSize:"11",fontFamily:"monospace",children:"fee += 50.75; → 1050"}),e.jsx("text",{x:"615",y:"142",fill:"#fef3c7",fontSize:"10",children:"0.75 paise silently dropped!"}),e.jsx("text",{x:"720",y:"190",fill:"#fef3c7",fontSize:"11",textAnchor:"middle",fontWeight:"bold",children:"Financial Precision Loss"}),e.jsx("text",{x:"440",y:"255",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"Bytecode: JVM executes `iadd` followed by `i2b` instruction to truncate to 8 bits."})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Implicit Narrowing Examples & Truncation Matrix"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-300 bg-slate-900/50",children:[e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Variable Declaration & Operation"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Synthesized Compiler Cast"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Evaluated Result"}),e.jsx("th",{className:"p-3 font-semibold text-rose-400",children:"Data Loss / Hazard"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"byte b = 5; b += 2;"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"b = (byte)(b + 2)"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"7"}),e.jsx("td",{className:"p-3 text-xs text-slate-400",children:"None (within byte range)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"byte b = 127; b += 1;"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"b = (byte)(127 + 1)"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"-128"}),e.jsx("td",{className:"p-3 text-xs text-rose-400",children:"Silent Overflow / Sign bit flip"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"short s = 32767; s += 1;"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"s = (short)(32767 + 1)"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"-32768"}),e.jsx("td",{className:"p-3 text-xs text-rose-400",children:"Silent Short Wrap-around"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"int x = 10; x += 4.85;"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"x = (int)(10 + 4.85)"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"14"}),e.jsx("td",{className:"p-3 text-xs text-rose-400",children:"Fractional decimal (0.85) dropped"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"char c = 'A'; c += 3;"}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:"c = (char)('A' + 3)"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"'D' (Unicode 68)"}),e.jsx("td",{className:"p-3 text-xs text-slate-400",children:"None (Valid character step)"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Compilable Java Source Code"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700",children:"ImplicitCastingCompoundAssignmentDemo.java"})]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["The following program illustrates the compilation paradox, silent byte wrap-around (",e.jsx("code",{className:"text-rose-400 font-mono",children:"127 += 1 → -128"}),"), floating-point decimal truncation (",e.jsx("code",{className:"text-amber-300 font-mono",children:"int += double"}),"), and student attendance boundary auditing in Indian Rupees (₹)."]}),e.jsx(t,{fileModule:v,title:"ImplicitCastingCompoundAssignmentDemo.java",highlightLines:[22,25,33,34,38,48,55,60,72,73]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Industry Best Practices"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 space-y-2",children:[e.jsxs("p",{className:"text-rose-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"❌"})," Pitfall 1: Using Narrow Types (byte / short) for Unbounded Counters"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"byte counter = 0; counter += 1;"})," in loops or attendance logs silently wraps around to ",e.jsx("code",{className:"text-rose-400 font-mono",children:"-128"})," once it crosses 127 without throwing any exception!"]}),e.jsxs("p",{className:"text-xs text-emerald-400 font-mono",children:[e.jsx("strong",{children:"Best Practice:"})," Always use ",e.jsx("code",{className:"bg-slate-900 px-1 py-0.5 rounded",children:"int"})," or ",e.jsx("code",{className:"bg-slate-900 px-1 py-0.5 rounded",children:"long"})," for counters."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-2",children:[e.jsxs("p",{className:"text-emerald-300 font-semibold flex items-center gap-2 text-sm md:text-base",children:[e.jsx("span",{children:"🛡️"})," Best Practice: Never Mix int with double in Financial Ledgers"]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300 leading-relaxed",children:["Applying ",e.jsx("code",{className:"text-rose-300 font-mono",children:"intFee += taxDouble"})," silently drops paise/cents. Use ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"BigDecimal"})," or keep the total in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"double"}),"."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Think About This..."]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["🤔 ",e.jsx("em",{children:"“Why does `byte b = 127; b += 1;` produce -128 without any compiler error or runtime exception?”"})]}),e.jsxs("p",{children:["👉 ",e.jsx("strong",{children:"Hint:"})," JLS §15.26.2! Compound assignment is desugared to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"b = (byte)(b + 1)"}),". Because the compiler inserts an explicit cast ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(byte)"}),", it treats the narrowing as intentional programmer code, suppressing type warnings. In two's complement, ",e.jsx("code",{className:"text-rose-300 font-mono",children:"127 + 1 = 128"})," (",e.jsx("code",{className:"text-amber-300 font-mono",children:"0b10000000"}),"), which in 8-bit signed byte is ",e.jsx("code",{className:"text-rose-400 font-mono",children:"-128"}),"!"]})]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Implicit Casting in Compound Assignments FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:w,title:"Module 001_003 Topic 14: Implicit Type Casting in Compound Assignments",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"001_003_topic14_note.txt"})}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{note:"To Swadeep, Tuhina, Abhronila, and Debangshu: While compound assignment operators provide tremendous syntactic convenience, remember that their hidden cast hides silent overflow and fractional truncation. Never use narrow byte/short types for counters without boundary checks! In Topic 15, we explore the Ternary Conditional Operator (? :)! — Sukanta Hui"})})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{C as T,I as a,k as b,O as c,R as d};
