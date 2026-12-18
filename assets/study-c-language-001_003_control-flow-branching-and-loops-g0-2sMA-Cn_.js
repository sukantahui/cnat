import{j as e}from"./vendor-react-core-ChRuzK86.js";import{C as t}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as s,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**
 * ============================================================================
 * Program: ConditionalBranchingDemo.c
 * Module: 001_003 - Control Flow: Branching, Decision Making & Loops
 * Topic 0: Conditional Branching (if, if-else, else-if ladder, nested if)
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

int main(void) {
    /* 1. Simple if Statement */
    int examScore = 85;
    printf("===================================================================\\n");
    printf("     CONDITIONAL BRANCHING DEMONSTRATION - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    printf("--- [1] Simple if & if-else Decision ---\\n");
    if (examScore >= 40) {
        printf("Result: PASSED (Score: %d)\\n", examScore);
    } else {
        printf("Result: NEEDS IMPROVEMENT (Score: %d)\\n", examScore);
    }

    /* 2. else-if Ladder: Academic Grade Classification */
    printf("\\n--- [2] Grade Classification (else-if Ladder) ---\\n");
    char grade;
    if (examScore >= 90) {
        grade = 'O'; /* Outstanding */
    } else if (examScore >= 80) {
        grade = 'E'; /* Excellent */
    } else if (examScore >= 70) {
        grade = 'A'; /* Very Good */
    } else if (examScore >= 60) {
        grade = 'B'; /* Good */
    } else if (examScore >= 50) {
        grade = 'C'; /* Fair */
    } else if (examScore >= 40) {
        grade = 'D'; /* Pass */
    } else {
        grade = 'F'; /* Fail */
    }
    printf("Exam Score: %d -> Awarded Grade: '%c'\\n", examScore, grade);

    /* 3. Nested if-else: College Admission Eligibility */
    int age = 19;
    float mathScore = 92.5f;
    float physicsScore = 88.0f;
    bool hasCleanRecord = true;

    printf("\\n--- [3] College Admission Decision Tree (Nested if-else) ---\\n");
    if (age >= 17 && age <= 25) {
        if (mathScore >= 80.0f && physicsScore >= 75.0f) {
            if (hasCleanRecord) {
                printf("Status: ADMISSION GRANTED to B.Tech Computer Science!\\n");
            } else {
                printf("Status: REJECTED (Disciplinary Background Check Failed)\\n");
            }
        } else {
            printf("Status: REJECTED (Academic Cutoff Criteria Not Met)\\n");
        }
    } else {
        printf("Status: REJECTED (Age outside eligibility bracket)\\n");
    }

    /* 4. Complex Boolean Conditions: Leap Year Test */
    int year = 2024;
    bool isLeap = ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0));
    printf("\\n--- [4] Leap Year Boolean Logic ---\\n");
    printf("Year %d is %s.\\n", year, isLeap ? "a LEAP YEAR (366 days)" : "NOT a leap year (365 days)");
    printf("===================================================================\\n");

    return 0;
}
`,r=[{question:"What is conditional branching in C?",shortAnswer:"A control flow mechanism that allows a program to execute different blocks of code based on whether a boolean expression evaluates to true (non-zero) or false (0).",explanation:"Conditional branching allows programs to make dynamic decisions at runtime rather than executing statements sequentially from top to bottom.",hint:"if, if-else, else-if, switch-case.",level:"basic",codeExample:`if (score >= 40) {
    printf("Pass\\n");
}`},{question:"How does C evaluate truth values in boolean expressions?",shortAnswer:"0 represents FALSE; any non-zero integer (such as 1, -5, or 100) represents TRUE.",explanation:"In C (prior to and including C99), conditional tests treat 0 as false and any non-zero memory value as true.",hint:"0 is false, anything else is true.",level:"basic"},{question:"What is the classic assignment vs equality bug in an if condition (e.g. if (x = 5))?",shortAnswer:"Using a single '=' performs assignment instead of comparison, setting x to 5 and evaluating to TRUE (non-zero).",explanation:"`if (x = 5)` assigns 5 to x and tests the value 5, which is non-zero (true), executing the block every time. Always use `==` for comparison: `if (x == 5)`.",hint:"Single '=' assigns; double '==' compares.",level:"basic",codeExample:`// BUG:
// if (role = 1) { ... }
// FIX:
if (role == 1) { ... }`},{question:"What is a 'Yoda Condition' and how does it prevent assignment bugs?",shortAnswer:"Writing the literal constant on the left side of the equality operator: `if (5 == x)`.",explanation:"If a programmer accidentally types `if (5 = x)`, the compiler immediately flags a syntax error (`lvalue required`) because you cannot assign to a constant literal.",hint:"Constant on the left: if (5 == count).",level:"intermediate",codeExample:"if (10 == total) { /* Safe: '10 = total' causes compile error */ }"},{question:"What is an else-if ladder and when should it be used?",shortAnswer:"A multi-way decision construct that evaluates a sequence of conditions from top to bottom until the first TRUE condition is found.",explanation:"Once a true branch is executed, all subsequent else-if branches are skipped completely. If none are true, the optional trailing `else` executes.",hint:"Multi-tier priority evaluation.",level:"basic"},{question:"What is the Dangling Else Problem in C and how is it resolved?",shortAnswer:"Ambiguity in nested if statements where an 'else' belongs to the closest preceding unmatched 'if'.",explanation:"The C compiler pairs an `else` with the nearest preceding `if` within the same block. Always use curly braces `{ ... }` to make nesting explicit and avoid logic bugs.",hint:"Always wrap inner if blocks with curly braces { }.",level:"intermediate",codeExample:`if (a > 0) {
    if (b > 0) {
        printf("Both positive");
    }
} else {
    printf("a is non-positive");
}`},{question:"What is a nested if statement?",shortAnswer:"An if (or if-else) statement placed entirely inside the body of another if or else block.",explanation:"Used to create multi-stage decision trees where a second condition is tested only if the primary condition succeeds.",hint:"Decisions within decisions.",level:"basic"},{question:"What is the mathematical condition for detecting a Leap Year in C?",shortAnswer:"`((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))`",explanation:"A year is a leap year if divisible by 4, except century years (divisible by 100) which must also be divisible by 400 (e.g. 2000 was a leap year, 1900 was not).",hint:"Divisible by 4 and not 100, OR divisible by 400.",level:"intermediate",codeExample:"int isLeap = ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0));"},{question:"What is short-circuit evaluation in complex if conditions?",shortAnswer:"In `if (A && B)`, if A is false, B is skipped; in `if (A || B)`, if A is true, B is skipped.",explanation:"The CPU skips evaluating subsequent expressions when the overall truth value is already determined, preventing crashes like `if (ptr != NULL && *ptr > 0)`.",hint:"Left-to-right early exit in boolean logic.",level:"basic"},{question:"What happens if you place a semicolon immediately after an if condition (e.g. if (x > 0);)?",shortAnswer:"The semicolon terminates the if statement as an empty statement, causing the subsequent block to execute unconditionally.",explanation:"`if (x > 0);` means 'if x > 0 do nothing'. The block `{ printf(\"...\"); }` beneath it will always run regardless of `x`.",hint:"Never put a semicolon right after `if (condition)`.",level:"basic",codeExample:`// BUG:
// if (x > 0); { printf("Positive"); }
// FIX:
if (x > 0) { printf("Positive"); }`},{question:"Can an if statement execute without curly braces `{}`?",shortAnswer:"Yes, but it will only control the single statement immediately following it.",explanation:"Writing without braces is error-prone because adding a second line later will run outside the if block. Professional engineering guidelines mandate braces for all if statements.",hint:"Always use curly braces even for single-line blocks.",level:"basic"},{question:"How does the ternary operator (? :) compare to an if-else statement?",shortAnswer:"The ternary operator is an expression that returns a value, whereas if-else is a control-flow statement.",explanation:"`int max = (a > b) ? a : b;` can be used inline inside assignments or function calls, while if-else requires separate statement blocks.",hint:"Ternary yields a value; if-else controls execution flow.",level:"basic"},{question:"What is Branch Prediction in modern CPU architectures and how does it affect if statements?",shortAnswer:"A hardware optimization where the CPU guesses the direction of an if branch before the condition calculation completes.",explanation:"If the CPU guesses correctly, execution pipeline runs at full speed. A branch misprediction flushes the instruction pipeline, causing a small performance penalty.",hint:"CPU pipeline speculation on branching paths.",level:"advanced"},{question:"How do you check if a character is uppercase, lowercase, digit, or special symbol using if-else?",shortAnswer:"Check ASCII ranges: `'A' <= ch && ch <= 'Z'` for uppercase, `'a' <= ch && ch <= 'z'` for lowercase, `'0' <= ch && ch <= '9'` for digits.",explanation:"Characters in C are integral ASCII codes, allowing relational boundary checks.",hint:"Relational comparisons on char literals.",level:"basic",codeExample:`if (ch >= 'A' && ch <= 'Z') {
    printf("Uppercase letter\\n");
}`},{question:"What is the difference between sequential 'if' statements and an 'else-if' ladder?",shortAnswer:"Sequential 'if' statements test every single condition; an 'else-if' ladder stops checking as soon as one condition succeeds.",explanation:"If three independent `if` statements are used, all three are evaluated. In an `else-if` ladder, the first true condition short-circuits the rest.",hint:"Independent tests vs mutually exclusive choices.",level:"basic"},{question:"How do you find the maximum of three numbers using nested if-else statements?",shortAnswer:"Compare first with second; then compare the larger with the third.",explanation:"If `a >= b`, test `a >= c` (a is max) else (c is max). If `b > a`, test `b >= c` (b is max) else (c is max).",hint:"Tournament comparison tree.",level:"basic",codeExample:`int max;
if (a >= b) {
    max = (a >= c) ? a : c;
} else {
    max = (b >= c) ? b : c;
}`},{question:"What is the boolean evaluation result of `if (!x)`?",shortAnswer:"It evaluates to true if x is 0 (false), and false if x is non-zero (true).",explanation:"The logical NOT operator (!) inverts truth: `!0` is 1, and `!non_zero` is 0.",hint:"Tests if a variable is zero / false / NULL.",level:"basic"},{question:"Why should we avoid deep nesting of if statements (Arrow Anti-Pattern)?",shortAnswer:"Deeply nested code (>4 levels) is difficult to read, debug, and maintain.",explanation:"Refactor deep nesting using Guard Clauses (early return/exit) or combining boolean conditions with logical operators (`&&`, `||`).",hint:"Use early returns / guard clauses to flatten code.",level:"intermediate"},{question:"What is a Guard Clause in C programming?",shortAnswer:"A check at the beginning of a function that returns or exits early if preconditions are not met.",explanation:"Instead of wrapping the entire function body in a huge `if (inputValid)`, you write `if (!inputValid) return -1;` upfront.",hint:"Fail fast and exit early.",level:"intermediate",codeExample:`int processPayment(int amount) {
    if (amount <= 0) return -1; // Guard clause
    // Main business logic continues cleanly...
    return 0;
}`},{question:"What is the order of evaluation in an else-if ladder?",shortAnswer:"Strictly from top to bottom in source code order.",explanation:"Place the most specific or most frequently occurring conditions at the top to optimize execution performance.",hint:"Top to bottom priority order.",level:"basic"},{question:"Can an if statement contain multiple statements without braces?",shortAnswer:"No, only the single next statement is associated with the if branch; any subsequent statement executes unconditionally.",explanation:"This was the cause of Apple's famous 'goto fail' SSL vulnerability! Always use braces `{ ... }`.",hint:"Always enclose branch bodies in curly braces.",level:"intermediate"},{question:"How does the compiler treat `if (1)` vs `if (0)`?",shortAnswer:"`if (1)` always executes the body; `if (0)` is dead code that the compiler optimizer removes.",explanation:"Constant condition testing is often used in debugging macros (e.g. `do { ... } while(0)`).",hint:"Always true vs dead code elimination.",level:"basic"},{question:"What header file allows writing `true` and `false` instead of 1 and 0 in C99?",shortAnswer:"<stdbool.h>",explanation:"Introduced in C99, <stdbool.h> defines `bool`, `true` (1), and `false` (0).",hint:"#include <stdbool.h>",level:"basic"},{question:"How do you test if three sides a, b, and c can form a valid triangle?",shortAnswer:"`a + b > c && a + c > b && b + c > a` (Triangle Inequality Theorem).",explanation:"The sum of the lengths of any two sides of a triangle must be strictly greater than the length of the third side.",hint:"Sum of any two sides must exceed the third side.",level:"basic"},{question:"What is the difference between `if (x & 1)` and `if (x % 2 == 1)` for detecting odd numbers?",shortAnswer:"`x & 1` tests the lowest bit directly (faster, works for positive and negative numbers); `x % 2 == 1` fails for negative odd numbers (which yield -1).",explanation:"In C99, `-5 % 2` evaluates to `-1` (not 1). Bitwise `x & 1` reliably checks odd parity for all integers.",hint:"Bitwise & 1 is faster and handles negative numbers properly.",level:"advanced"}],o=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_003: Control Flow: Branching, Decision Making & Loops
Topic 0: Conditional Branching (if, if-else, else-if ladder, nested if)
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: What is Conditional Branching? (The Railway Track Switcher Analogy)
A: Normal code runs like a train on a single straight track from top to bottom.
   An 'if' statement is a track switch! If the signal is GREEN (true / non-zero),
   the train takes Track A. If RED (false / 0), it takes Track B (else).

Q: The #1 Bug in C Beginner History (Single = vs Double ==):
A: if (role = 1)   <-- BUG! Sets role to 1, tests '1' (TRUE), runs EVERY TIME!
   if (role == 1)  <-- CORRECT! Compares role with 1.
   *Teacher's Trick (Yoda Condition)*: Write 'if (1 == role)'. If you type
   'if (1 = role)', the compiler immediately catches the error!

Q: What is the else-if Ladder? (The Grade / Discount Priority Queue)
A: Tests conditions sequentially from top to bottom. As soon as ONE condition
   evaluates to TRUE, its body runs, and ALL REMAINING else-if branches are skipped!

2. LEAP YEAR DETECTION FORMULA:
--------------------------------------------------------------------------------
A year is a Leap Year if:
((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
- 2024 : Divisible by 4, not 100 -> Leap Year!
- 1900 : Divisible by 100, not 400 -> NOT a Leap Year!
- 2000 : Divisible by 400 -> Leap Year!

3. GUARD CLAUSES (FLATTENING NESTED CODE):
--------------------------------------------------------------------------------
Instead of nesting 5 levels of if-else (Arrow Code), exit early:
if (amount <= 0) return ERROR_INVALID_AMOUNT;
if (balance < amount) return ERROR_INSUFFICIENT_FUNDS;
// Safe to execute withdrawal!

4. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. ALWAYS use curly braces { } around if and else bodies, even for single lines!
2. NEVER place a semicolon right after 'if (condition);' -- it kills the condition!
3. For odd number detection, prefer (x & 1) over (x % 2 == 1).
================================================================================
`;function l(){return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_003 · Topic 0"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Decision Making & Branching"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Conditional Branching: if, if-else, else-if Ladder & Nested Decision Trees"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master C program decision-making logic. Learn how the CPU switches execution paths using boolean evaluations, multi-tier ",e.jsx("code",{children:"else-if"})," ladders, nested decision trees, and defensive coding guards."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border-2 border-emerald-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 text-xl border border-emerald-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-emerald-200 tracking-tight",children:"Teacher's Corner: Decision Making Explained Step-by-Step"}),e.jsx("p",{className:"text-xs text-emerald-300/80",children:"A warm, beginner-friendly guide by Sukanta Hui (Coder & AccoTax)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🚂"})," Step 1: The Railway Track Switcher Analogy"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Normally, a computer program runs like a train on a single straight track—executing line 1, then line 2, then line 3. But what if there is a roadblock or a decision to make?"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-2",children:[e.jsx("span",{className:"text-emerald-300 font-bold block text-sm",children:"When Signal is GREEN (TRUE / Non-Zero):"}),e.jsxs("p",{className:"text-slate-300",children:["The track switches! The train enters the ",e.jsx("code",{children:"if"})," station and runs the special block of code inside ",e.jsx("code",{children:"{ ... }"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-rose-500/30 space-y-2",children:[e.jsx("span",{className:"text-rose-300 font-bold block text-sm",children:"When Signal is RED (FALSE / 0):"}),e.jsxs("p",{className:"text-slate-300",children:["The train skips the ",e.jsx("code",{children:"if"})," block completely and either takes the bypass track or enters the ",e.jsx("code",{children:"else"})," station."]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"🚨"})," Step 2: The #1 Trap for Beginners: Single = vs Double =="]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"In our Barrackpore lab, almost every new student makes this mistake at least once:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-rose-950/30 border border-rose-800/40 rounded-xl space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-rose-400 font-bold block font-sans",children:"❌ The Danger (Single '=' Assignment):"}),e.jsx("pre",{className:"text-slate-200",children:`int role = 0; // 0 means Guest

if (role = 1) { 
    printf("Access Granted!"); 
}
// What happened?
// 1 is ASSIGNED into role!
// The condition tests '1' (TRUE)!
// The guest gets Admin access!`})]}),e.jsxs("div",{className:"p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-emerald-400 font-bold block font-sans",children:"✅ The Teacher's Fix (Double '==' Comparison):"}),e.jsx("pre",{className:"text-slate-200",children:`int role = 0;

if (role == 1) { 
    printf("Access Granted!"); 
}
// What happens?
// Compares: Is role equal to 1?
// Since role is 0, condition is FALSE!
// Access is safely DENIED!`})]})]}),e.jsxs("div",{className:"p-3 bg-amber-950/40 rounded-xl border border-amber-800/40 text-xs text-amber-200",children:[e.jsx("strong",{children:`Teacher's Secret Trick ("Yoda Condition"):`})," Write ",e.jsx("code",{children:"if (1 == role)"}),". If you accidentally write ",e.jsx("code",{children:"if (1 = role)"}),", the compiler will immediately stop you with an error because you cannot assign a value to the number 1!"]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🪜"})," Step 3: How the else-if Ladder Works Like a Priority Filter"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Think of an ",e.jsx("code",{children:"else-if"})," ladder like an examination grading filter in school. It checks from top to bottom. As soon as a student's score matches ",e.jsx("strong",{children:"one"})," level, that grade is awarded, and the computer ",e.jsx("strong",{children:"skips all remaining tests"})," below it!"]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl font-mono text-xs text-slate-300 space-y-1 border border-slate-800",children:[e.jsx("span",{className:"text-sky-300",children:"if (marks >= 90)"})," → Award 'O' (95 matches here → Exits ladder immediately!)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-300",children:"else if (marks >= 80)"})," → Award 'E'",e.jsx("br",{}),e.jsx("span",{className:"text-amber-300",children:"else if (marks >= 70)"})," → Award 'A'",e.jsx("br",{}),e.jsx("span",{className:"text-rose-300",children:"else"})," → Award 'F' (Runs only if ALL conditions above failed)"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Real-world branching patterns and practical logic scenarios"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Leap Year Detector"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"Boolean Logic"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Combines modulo arithmetic with logical AND (",e.jsx("code",{children:"&&"}),") and OR (",e.jsx("code",{children:"||"}),")."]}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int year = 2024;
if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
    printf("%d is a Leap Year (366 days)\\n", year);
} else {
    printf("%d is a Normal Year (365 days)\\n", year);
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: ATM Balance Validator"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"Nested if-else"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Validates multiple security boundaries step-by-step before dispensing cash."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`double balance = 15000.0, withdraw = 4000.0;

if (withdraw > 0 && (int)withdraw % 100 == 0) {
    if (withdraw <= balance) {
        balance -= withdraw;
        printf("Dispensing cash. New Balance: INR %.2f\\n", balance);
    } else {
        printf("Error: Insufficient funds!\\n");
    }
} else {
    printf("Error: Amount must be in multiples of 100!\\n");
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Triangle Geometry Checker"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"else-if Ladder"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Tests triangle inequality theorem followed by side equality classification."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int a = 5, b = 5, c = 5;

if (a + b > c && a + c > b && b + c > a) {
    if (a == b && b == c) {
        printf("Equilateral Triangle\\n");
    } else if (a == b || b == c || a == c) {
        printf("Isosceles Triangle\\n");
    } else {
        printf("Scalene Triangle\\n");
    }
} else {
    printf("Invalid Triangle dimensions!\\n");
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Defensive Guard Clause"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Clean Architecture"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Fails fast and exits early to keep business logic clean without deep nesting."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int processStudentAdmission(int age, float marks) {
    if (age < 17 || age > 25) return -1; // Guard: Age fail
    if (marks < 60.0f)        return -2; // Guard: Marks fail
    
    // Core admission logic proceeds without nested indentations!
    printf("Enrolled successfully!\\n");
    return 0;
}`})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Architectural Flow & CPU Branch Evaluation"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsx("p",{children:"In standard procedural C, instructions execute sequentially unless redirected by control flow structures. Conditional branching statements inspect expressions and cause the CPU instruction pointer to jump to target memory addresses."}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2 mt-4",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Context (Shyamnagar & Barrackpore Labs):"}),e.jsxs("p",{children:["When ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Debangshu"})," were calculating discount percentages, they accidentally wrote ",e.jsx("code",{children:"if (discount = 0.20)"}),". ",e.jsx("strong",{children:"Sukanta Hui"})," demonstrated using GDB how single equals mutated the variable at runtime. Always verify comparison operators before testing business logic!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: if-else & else-if Ladder Flowchart"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"Control Flow Branching Architecture: Decision Diamond & Ladder"}),e.jsxs("g",{transform:"translate(100, 60)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("polygon",{points:"120,10 210,60 120,110 30,60",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"120",y:"65",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs",children:"score >= 40 ?"})]}),e.jsx("path",{d:"M 310 120 L 400 120",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"355",y:"110",textAnchor:"middle",fill:"#34d399",className:"text-xs font-bold font-mono",children:"TRUE"}),e.jsxs("g",{transform:"translate(400, 85)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"70",rx:"10",fill:"#064e3b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"30",textAnchor:"middle",fill:"#ffffff",className:"font-bold text-xs",children:"Execute if Block"}),e.jsx("text",{x:"90",y:"50",textAnchor:"middle",fill:"#a7f3d0",className:"text-[10px]",children:'printf("PASSED")'})]}),e.jsx("path",{d:"M 220 170 L 220 215 L 400 215",stroke:"#f43f5e",strokeWidth:"2",fill:"none"}),e.jsx("text",{x:"240",y:"200",fill:"#f43f5e",className:"text-xs font-bold font-mono",children:"FALSE"}),e.jsxs("g",{transform:"translate(400, 180)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"70",rx:"10",fill:"#881337",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"30",textAnchor:"middle",fill:"#ffffff",className:"font-bold text-xs",children:"Execute else Block"}),e.jsx("text",{x:"90",y:"50",textAnchor:"middle",fill:"#fecdd3",className:"text-[10px]",children:'printf("FAILED")'})]}),e.jsx("path",{d:"M 580 120 L 680 120 L 680 160",stroke:"#64748b",strokeWidth:"2",fill:"none"}),e.jsx("path",{d:"M 580 215 L 680 215 L 680 160",stroke:"#64748b",strokeWidth:"2",fill:"none"}),e.jsx("path",{d:"M 680 160 L 730 160",stroke:"#64748b",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(730, 130)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"150",height:"60",rx:"10",fill:"#1e293b",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("text",{x:"75",y:"35",textAnchor:"middle",fill:"#a78bfa",className:"font-bold text-xs",children:"Next Instructions"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Deep Technical Breakdown: Branching Mechanics & Comparison"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Construct"}),e.jsx("th",{className:"p-3",children:"Evaluation Logic"}),e.jsx("th",{className:"p-3",children:"Best Used For"}),e.jsx("th",{className:"p-3",children:"Common Pitfall"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 bg-slate-900/40 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"Simple if"}),e.jsx("td",{className:"p-3",children:"Executes body if condition evaluates non-zero"}),e.jsx("td",{className:"p-3",children:"Optional execution, error checks, guard clauses"}),e.jsxs("td",{className:"p-3 text-rose-400",children:["Accidental semicolon: ",e.jsx("code",{children:"if(x);"})]})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-emerald-300",children:"if-else"}),e.jsx("td",{className:"p-3",children:"Two mutually exclusive binary paths"}),e.jsx("td",{className:"p-3",children:"Pass/Fail, Yes/No, True/False outcomes"}),e.jsx("td",{className:"p-3 text-rose-400",children:"Dangling else ambiguity in nested code"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-amber-300",children:"else-if Ladder"}),e.jsx("td",{className:"p-3",children:"Multi-way priority evaluation (top to bottom)"}),e.jsx("td",{className:"p-3",children:"Grade scales, tax brackets, range classifications"}),e.jsx("td",{className:"p-3 text-rose-400",children:"Incorrect condition ordering"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-purple-300",children:"Nested if"}),e.jsx("td",{className:"p-3",children:"Multi-tier hierarchical decision trees"}),e.jsx("td",{className:"p-3",children:"Multi-factor security or admission eligibility"}),e.jsx("td",{className:"p-3 text-rose-400",children:'Deep indentation "Arrow Anti-Pattern"'})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Conditional Branching Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"ConditionalBranchingDemo.c"}),") demonstrates simple ",e.jsx("code",{children:"if-else"})," checks, an ",e.jsx("code",{children:"else-if"})," grading ladder, multi-stage nested admission trees, and boolean leap year testing."]}),e.jsx(t,{fileModule:i,title:"ConditionalBranchingDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     CONDITIONAL BRANCHING DEMONSTRATION - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] Simple if & if-else Decision ---
Result: PASSED (Score: 85)

--- [2] Grade Classification (else-if Ladder) ---
Exam Score: 85 -> Awarded Grade: 'E'

--- [3] College Admission Decision Tree (Nested if-else) ---
Status: ADMISSION GRANTED to B.Tech Computer Science!

--- [4] Leap Year Boolean Logic ---
Year 2024 is a LEAP YEAR (366 days).
===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Single '=' Assignment in Condition:"})," ",e.jsx("code",{children:"if (x = 5)"})," assigns 5 to ",e.jsx("code",{children:"x"})," and evaluates to true! Always use ",e.jsx("code",{children:"=="})," for comparison."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Semicolon after if condition:"})," Writing ",e.jsx("code",{children:"if (x > 0);"})," creates an empty statement and executes the following block unconditionally."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Braces in Multi-line Blocks:"})," Without braces ",e.jsx("code",{children:"{ }"}),", only the first line belongs to the if statement!"]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why does ",e.jsx("code",{children:"if (year % 4 == 0 && year % 100 != 0 || year % 400 == 0)"})," correctly classify year 2000 as a leap year, but year 1900 as a regular year? How does operator precedence evaluate ",e.jsx("code",{children:"&&"})," before ",e.jsx("code",{children:"||"}),"?"]})]}),e.jsx("section",{children:e.jsx(s,{title:"Module 001_003 Topic 0 FAQs: Conditional Branching",questions:r})}),e.jsx("section",{children:e.jsx(n,{content:o,title:"Module 001_003 Topic 0 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_003_topic0_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Always wrap your if and else bodies with curly braces, even for one line! It prevents subtle dangling else logic bugs when extending your code in the future! — Sukanta Hui"})})]})}const S=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**
 * ============================================================================
 * Program: SwitchCaseDemo.c
 * Module: 001_003 - Control Flow: Branching, Decision Making & Loops
 * Topic 1: The switch-case statement: jump tables, fall-through, break statement
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>

int main(void) {
    printf("===================================================================\\n");
    printf("     SWITCH-CASE ARCHITECTURE & MECHANICS - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* 1. Interactive 4-Function Calculator */
    char operatorSymbol = '*';
    double num1 = 12.5, num2 = 4.0;
    double calcResult = 0.0;

    printf("--- [1] Menu Calculator using switch-case ---\\n");
    switch (operatorSymbol) {
        case '+':
            calcResult = num1 + num2;
            printf("%.2f + %.2f = %.2f\\n", num1, num2, calcResult);
            break;
        case '-':
            calcResult = num1 - num2;
            printf("%.2f - %.2f = %.2f\\n", num1, num2, calcResult);
            break;
        case '*':
            calcResult = num1 * num2;
            printf("%.2f * %.2f = %.2f\\n", num1, num2, calcResult);
            break;
        case '/':
            if (num2 != 0.0) {
                calcResult = num1 / num2;
                printf("%.2f / %.2f = %.2f\\n", num1, num2, calcResult);
            } else {
                printf("Error: Division by zero!\\n");
            }
            break;
        default:
            printf("Error: Unsupported operator '%c'!\\n", operatorSymbol);
            break;
    }

    /* 2. Intentional Fall-Through: Days in a Month */
    int month = 2; /* February */
    int year = 2024;
    int days = 0;

    printf("\\n--- [2] Intentional Fall-Through (Days in Month) ---\\n");
    switch (month) {
        case 1:  /* Jan */
        case 3:  /* Mar */
        case 5:  /* May */
        case 7:  /* Jul */
        case 8:  /* Aug */
        case 10: /* Oct */
        case 12: /* Dec */
            days = 31;
            break;

        case 4:  /* Apr */
        case 6:  /* Jun */
        case 9:  /* Sep */
        case 11: /* Nov */
            days = 30;
            break;

        case 2:  /* Feb */
            if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
                days = 29; /* Leap year */
            } else {
                days = 28;
            }
            break;

        default:
            days = -1;
            break;
    }
    printf("Month %d in Year %d has %d days.\\n", month, year, days);

    /* 3. Character Vowel/Consonant Classifier with Grouped Cases */
    char testChar = 'E';
    printf("\\n--- [3] Grouped Case Statements (Vowel Classifier) ---\\n");
    switch (testChar) {
        case 'a': case 'A':
        case 'e': case 'E':
        case 'i': case 'I':
        case 'o': case 'O':
        case 'u': case 'U':
            printf("Character '%c' is a VOWEL.\\n", testChar);
            break;
        default:
            printf("Character '%c' is a CONSONANT or SYMBOL.\\n", testChar);
            break;
    }

    printf("===================================================================\\n");
    return 0;
}
`,c=[{question:"What is a switch-case statement in C?",shortAnswer:"A multi-way selection control statement that tests whether an integer or character expression matches one of several constant values.",explanation:"The switch statement evaluates the controlling expression once and jumps directly to the matching case label.",hint:"Multi-way integer dispatch.",level:"basic"},{question:"What data types are allowed in a C switch-case controlling expression?",shortAnswer:"Only integral types (`int`, `char`, `short`, `long`, `unsigned int`, and `enum`).",explanation:"Floating point numbers (`float`, `double`), strings, and struct instances cannot be used in a switch expression.",hint:"Only integers and characters (no floats or strings).",level:"basic"},{question:"Why can't float or double be used in a switch statement?",shortAnswer:"Because floating-point numbers have rounding approximations that make exact bit-for-bit equality matching unreliable and preclude jump table generation.",explanation:"The compiler implements switch statements using constant jump tables. Floating-point imprecision prevents exact hash/jump table construction.",hint:"Exact equality is unpredictable with floating-point decimals.",level:"intermediate"},{question:"What is the purpose of the 'break' statement inside a switch-case?",shortAnswer:"It terminates execution of the switch body and jumps to the statement immediately following the switch closing brace.",explanation:"Without a break statement, execution will continue sequentially into the next case labels (fall-through).",hint:"Exits the switch block immediately.",level:"basic"},{question:"What is 'Fall-Through' behavior in a switch statement?",shortAnswer:"When a case does not end with `break`, execution flows straight down into subsequent case blocks, executing their code.",explanation:"Fall-through can be an accidental bug (forgotten break) or an intentional feature to share logic between multiple case labels.",hint:"Execution cascades into subsequent cases when break is omitted.",level:"basic"},{question:"What is a Jump Table and how does the compiler optimize switch statements?",shortAnswer:"An array of instruction addresses that allows the CPU to jump directly to the target case in O(1) constant time.",explanation:"When case values are densely clustered (e.g. 1, 2, 3, 4), the compiler creates a jump table lookup rather than executing a chain of O(N) comparisons.",hint:"O(1) direct address dispatch table.",level:"advanced"},{question:"What is the role of the 'default' case in a switch statement?",shortAnswer:"It executes if none of the explicit case constants match the controlling expression.",explanation:"It acts like the trailing `else` in an else-if ladder, handling invalid, fallback, or unexpected values.",hint:"Fallback handler when no cases match.",level:"basic"},{question:"Is the 'default' case mandatory in a switch statement?",shortAnswer:"No, it is optional, but recommended as a defensive programming best practice.",explanation:"If no case matches and no default exists, the switch statement simply terminates without taking action.",hint:"Optional, but recommended for safety.",level:"basic"},{question:"Can case constants contain variables or expressions like `case x:` or `case a + b:`?",shortAnswer:"No. Case labels must be compile-time constant integral expressions (e.g. `case 5:`, `case 'A':`, `case 2 + 3:`).",explanation:"Dynamic variables cannot be evaluated at compile time, which is required to build the jump table.",hint:"Only compile-time constants allowed.",level:"basic"},{question:"Can two case labels have duplicate constant values in the same switch?",shortAnswer:"No, duplicate case values cause a compilation error ('duplicate case value').",explanation:"Each case value must be distinct so the jump target is unambiguous.",hint:"All case constant labels must be unique.",level:"basic"},{question:"Can case labels be grouped together to share a single code block?",shortAnswer:"Yes, by stacking case labels sequentially: `case 'a': case 'A': count++; break;`.",explanation:"This takes advantage of intentional fall-through to execute the same logic for multiple input values.",hint:"Stacking case labels without breaks between them.",level:"basic"},{question:"Can you declare a new variable directly inside a case label without braces?",shortAnswer:"In standard C, declaring variables directly after a case label can cause compiler errors because labels are statements, not scopes.",explanation:"To declare local variables with block scope inside a case, wrap the case body in curly braces: `case 1: { int temp = 10; ... break; }`.",hint:"Wrap the case body in curly braces { } to create a local scope.",level:"intermediate"},{question:"How does the performance of a switch-case compare to an else-if ladder?",shortAnswer:"For large numbers of conditions (>4), a switch statement with a jump table is O(1) constant time, whereas an else-if ladder is O(N) sequential search.",explanation:"An else-if ladder tests every condition sequentially until a match is found. A switch jump table computes the target address in a single CPU instruction.",hint:"O(1) jump table vs O(N) linear comparisons.",level:"intermediate"},{question:"What is 'Duff's Device' in C?",shortAnswer:"A famous loop unrolling optimization that interweaves a switch-case statement with a do-while loop.",explanation:"Created by Tom Duff in 1983 to accelerate serial memory copies by jumping into the middle of an unrolled loop using switch case labels.",hint:"Interweaving switch-case inside a do-while loop.",level:"advanced"},{question:"What happens if a switch expression does not match any case and there is no default?",shortAnswer:"The entire switch statement is skipped, and execution continues at the next statement.",explanation:"No error is thrown; it behaves as a no-op.",hint:"Silent skip to the next statement.",level:"basic"},{question:"Can you place the `default` label at the top or middle of a switch statement?",shortAnswer:"Yes, `default` can appear anywhere inside the switch body.",explanation:"If placed at the top or middle without a `break`, it will fall through into subsequent cases unless broken.",hint:"Can appear anywhere, but usually placed at the bottom.",level:"intermediate"},{question:"Can an `enum` be used as the controlling expression and case constants in a switch?",shortAnswer:"Yes, enums are integral types and are the preferred way to write state machines with switch statements.",explanation:"Compilers (like GCC with `-Wswitch`) can even warn you if you forgot to handle an enum state in your switch cases!",hint:"Ideal for state machines and protocol dispatchers.",level:"intermediate"},{question:"What is the difference between `break` in a switch vs `break` in a loop?",shortAnswer:"`break` in a switch exits the switch body; `break` in a loop terminates loop iterations.",explanation:"Inside a switch that is inside a loop, `break` only exits the switch, NOT the enclosing loop.",hint:"Only breaks out of the immediately enclosing switch or loop.",level:"intermediate"},{question:"Can you use relational expressions like `case > 10:` in standard C switch statements?",shortAnswer:"No, standard C only supports exact equality matching with discrete integer constants.",explanation:"For ranges, use an else-if ladder or GCC's non-standard case range extension (`case 1 ... 5:`).",hint:"Only exact constant equality, not relational inequalities.",level:"basic"},{question:"What compiler warning flag in GCC detects missing break statements?",shortAnswer:"`-Wimplicit-fallthrough`",explanation:"Warns whenever a case falls through without an explicit break or `/* fallthrough */` comment annotation.",hint:"-Wimplicit-fallthrough in GCC/Clang.",level:"advanced"},{question:"Can a switch statement be nested inside another switch statement?",shortAnswer:"Yes, nested switch statements are fully legal in C.",explanation:"The `break` statement in the inner switch only exits the inner switch, not the outer one.",hint:"Inner break only exits the inner switch block.",level:"basic"},{question:"Can a `return` statement be used instead of `break` inside a switch case?",shortAnswer:"Yes, if the switch is inside a function, `return` exits both the switch and the enclosing function immediately.",explanation:"Commonly used in lookup functions to return a result without needing a break.",hint:"Exits function directly.",level:"basic"},{question:"What is a Binary Search Tree optimization in large sparse switch statements?",shortAnswer:"When case constants are sparse and non-contiguous (e.g. 10, 500, 100000), the compiler generates a balanced binary search comparison tree (O(log N)) instead of a giant jump table.",explanation:"Prevents wasting massive memory on empty jump table slots for widely spaced integers.",hint:"O(log N) binary search for sparse switch values.",level:"advanced"},{question:"How do you implement an interactive menu system using a switch statement?",shortAnswer:"Prompt the user for a numeric or character choice, read with `scanf`, and pass the variable into a switch statement.",explanation:"Wrap the menu in a `do-while` loop until the user selects the exit option.",hint:"do-while loop wrapping a switch menu.",level:"basic"},{question:"Why should `/* fallthrough */` comments be used for intentional fall-through in modern C code?",shortAnswer:"To document code intent for other engineers and suppress compiler `-Wimplicit-fallthrough` warnings.",explanation:"Explicit comments clarify that the missing break is intentional rather than a bug.",hint:"Suppresses warnings and confirms programmer intent.",level:"intermediate"}],h=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_003: Control Flow: Branching, Decision Making & Loops
Topic 1: The switch-case statement: jump table optimization & fall-through
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: What is a switch-case statement? (The Restaurant Vending Machine Analogy)
A: In an else-if ladder, the waiter asks you: "Do you want Chai? No? Coffee? No?
   Juice? No? Water? Yes!" (Checking 1 by 1 linearly).
   In a switch-case, you press button #3 on a vending machine, and Juice is
   instantly dispensed in 1 shot! The CPU uses a "Jump Table" to jump directly
   to the target case in O(1) constant time!

Q: What happens if you forget 'break;'? (The Dangerous Fall-Through)
A: If you don't put a 'break;', execution does NOT stop! It spills downward
   into all lower cases and executes their code too until a break or closing
   brace is hit!

Q: Why are floats & strings illegal in switch?
A: Switch requires discrete integer / character constants so the compiler can
   compute exact memory jump offsets. Floats have decimal rounding imprecisions.

2. INTENTIONAL FALL-THROUGH:
--------------------------------------------------------------------------------
Stacking cases together to share logic:
switch (month) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        days = 31;
        break;
    case 4: case 6: case 9: case 11:
        days = 30;
        break;
    case 2:
        days = 28; // or 29 in leap year
        break;
}

3. SCOPE DECLARATION TRICK INSIDE A CASE:
--------------------------------------------------------------------------------
If you declare variables inside a case, enclose in curly braces:
case 1: {
    int localScore = 100;
    printf("Score: %d\\n", localScore);
    break;
}

4. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. ALWAYS write a 'default:' branch as the fallback safety net!
2. ALWAYS verify that every case has a 'break;' unless intentional fallthrough.
3. Group identical character cases (e.g. 'y' and 'Y') together for clean code.
================================================================================
`;function x(){return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_003 · Topic 1"}),e.jsx("span",{className:"bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Switch-Case & Jump Tables"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"The switch-case Statement: Jump Table Optimization, Fall-Through & Break"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Explore C's high-speed multi-way dispatch statement. Understand CPU jump tables, why switch achieves O(1) time complexity, fall-through mechanics, and menu state machine architectures."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: Switch-Case Made Super Simple"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"A simple guide by Sukanta Hui for beginners at Coder & AccoTax"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🥤"})," Step 1: The Slow Waiter vs The Fast Vending Machine"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-amber-300 font-bold block text-sm",children:"The Slow Waiter (else-if Ladder):"}),e.jsxs("p",{className:"text-slate-300",children:["Imagine sitting at a restaurant in ",e.jsx("strong",{children:"Shyamnagar"})," and the waiter asks: ",e.jsx("em",{children:'"Do you want Tea? No? Coffee? No? Cold Drink? No? Mango Juice? Yes!"'})," The waiter checks every single item one-by-one from top to bottom (",e.jsx("strong",{children:"O(N) linear time"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-indigo-500/30 space-y-2",children:[e.jsx("span",{className:"text-indigo-300 font-bold block text-sm",children:"The Fast Vending Machine (switch-case):"}),e.jsxs("p",{className:"text-slate-300",children:["You press button ",e.jsx("strong",{children:"#4"})," on an automatic beverage machine, and Mango Juice drops instantly in one single direct shot! The compiler creates a ",e.jsx("strong",{children:"Jump Table"})," in memory to jump directly to case 4 in ",e.jsx("strong",{children:"O(1) constant time"}),"!"]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌊"}),' Step 2: The "Missing Break" Waterfall (Fall-Through)']}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["In C, a ",e.jsx("code",{children:"case"})," is just an entry doorway into a room. If you do not lock the exit door with a ",e.jsx("code",{children:"break;"})," statement, execution keeps flowing downward like a waterfall into all the lower cases!"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-rose-950/30 border border-rose-800/40 rounded-xl space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-rose-400 font-bold block font-sans",children:"❌ Accidental Fall-Through Bug:"}),e.jsx("pre",{className:"text-slate-200",children:`int choice = 1;
switch(choice) {
    case 1: printf("Deposit\\n");
    case 2: printf("Withdraw\\n");
    case 3: printf("Balance\\n");
}
// Terminal Output:
// Deposit
// Withdraw
// Balance (All 3 executed!)`})]}),e.jsxs("div",{className:"p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-emerald-400 font-bold block font-sans",children:"✅ Protected with Break:"}),e.jsx("pre",{className:"text-slate-200",children:`int choice = 1;
switch(choice) {
    case 1: printf("Deposit\\n"); break;
    case 2: printf("Withdraw\\n"); break;
    case 3: printf("Balance\\n"); break;
}
// Terminal Output:
// Deposit (Stops and exits cleanly!)`})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🤝"})," Step 3: When Fall-Through is Actually Useful (Stacking Cases)"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"When multiple options need to perform the exact same action (like uppercase 'Y' and lowercase 'y'), you can stack case labels directly on top of each other without breaks:"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl font-mono text-xs text-sky-300 border border-slate-800",children:["case 'y':",e.jsx("br",{}),"case 'Y':",e.jsx("br",{}),'    printf("User confirmed: YES!\\\\n");',e.jsx("br",{}),"    break;"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Real-world switch-case patterns across different engineering domains"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Four-Function Calculator"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"Arithmetic Dispatch"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Dispatches calculations directly based on the operator character token."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`char op = '*';
double a = 15.0, b = 3.0;

switch (op) {
    case '+': printf("%.2f\\n", a + b); break;
    case '-': printf("%.2f\\n", a - b); break;
    case '*': printf("%.2f\\n", a * b); break;
    case '/': 
        if (b != 0.0) printf("%.2f\\n", a / b);
        else printf("Error: Division by Zero\\n");
        break;
    default:  printf("Invalid Operator\\n"); break;
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Days in Month Classifier"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"Stacked Cases"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Groups all 31-day and 30-day months together with stacked case labels."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int month = 4, year = 2024, days = 0;
switch (month) {
    case 1: case 3: case 5: case 7: 
    case 8: case 10: case 12:
        days = 31; break;
    case 4: case 6: case 9: case 11:
        days = 30; break;
    case 2:
        days = ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) ? 29 : 28;
        break;
    default: days = -1; break;
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Finite State Machine"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"Enum Dispatch"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Controls state transitions for a traffic signal or transaction lifecycle."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`typedef enum { RED, YELLOW, GREEN } TrafficState;
TrafficState current = RED;

switch (current) {
    case RED:
        printf("STOP - Halt Vehicle\\n");
        current = GREEN; // Next transition
        break;
    case YELLOW:
        printf("READY - Prepare to Move\\n");
        current = RED;
        break;
    case GREEN:
        printf("GO - Clear to Proceed\\n");
        current = YELLOW;
        break;
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Local Scope in Cases"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Block Scoping"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Wrapping case blocks in ",e.jsx("code",{children:"{ }"})," allows safe variable declarations."]}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int action = 1;
switch (action) {
    case 1: {
        // Braces create a new local scope!
        int bonus = 500;
        int totalPayout = 1000 + bonus;
        printf("Payout: %d\\n", totalPayout);
        break;
    }
    case 2:
        printf("No bonus applied.\\n");
        break;
}`})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Jump Table Compilation & CPU Dispatch"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["When a C compiler compiles a ",e.jsx("code",{children:"switch-case"})," with densely clustered integer constants, it does not generate a sequential chain of ",e.jsx("code",{children:"cmp"})," and ",e.jsx("code",{children:"jne"})," instructions. Instead, it generates a ",e.jsx("strong",{children:"Jump Table"})," (an array of code address pointers)."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2 mt-4",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Context (Naihati & Barrackpore Labs):"}),e.jsxs("p",{children:["When ",e.jsx("strong",{children:"Tuhina"})," and ",e.jsx("strong",{children:"Abhronila"})," built an interactive billing menu, they forgot to put ",e.jsx("code",{children:"break;"})," after Case 1, causing an automatic withdrawal whenever someone deposited money! ",e.jsx("strong",{children:"Sukanta Hui"})," showed how ",e.jsx("code",{children:"break"})," creates an assembly ",e.jsx("code",{children:"jmp"})," instruction to the end of the switch block."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Jump Table Dispatch Architecture"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"Compiler Optimization: Switch Expression to Direct O(1) Jump Table Lookup"}),e.jsxs("g",{transform:"translate(40, 90)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"80",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"35",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs",children:"switch(key)"}),e.jsx("text",{x:"90",y:"55",textAnchor:"middle",fill:"#cbd5e1",className:"font-mono text-xs",children:"key = 2"})]}),e.jsx("path",{d:"M 220 130 L 290 130",stroke:"#38bdf8",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(290, 60)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"220",height:"150",rx:"10",fill:"#0f172a",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"110",y:"25",textAnchor:"middle",fill:"#f59e0b",className:"font-bold text-xs",children:"Jump Table [.rodata]"}),e.jsx("rect",{x:"10",y:"35",width:"200",height:"25",fill:"#1e293b"}),e.jsx("text",{x:"20",y:"52",fill:"#94a3b8",className:"font-mono text-[10px]",children:"Index 0 → &Case_0"}),e.jsx("rect",{x:"10",y:"65",width:"200",height:"25",fill:"#1e293b"}),e.jsx("text",{x:"20",y:"82",fill:"#94a3b8",className:"font-mono text-[10px]",children:"Index 1 → &Case_1"}),e.jsx("rect",{x:"10",y:"95",width:"200",height:"25",fill:"#3b82f6"}),e.jsx("text",{x:"20",y:"112",fill:"#ffffff",className:"font-mono text-[10px] font-bold",children:"Index 2 → &Case_2 (MATCH)"}),e.jsx("rect",{x:"10",y:"125",width:"200",height:"20",fill:"#1e293b"}),e.jsx("text",{x:"20",y:"138",fill:"#94a3b8",className:"font-mono text-[10px]",children:"Index 3 → &Case_3"})]}),e.jsx("path",{d:"M 510 110 L 600 110",stroke:"#34d399",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(600, 75)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"110",rx:"12",fill:"#064e3b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"140",y:"30",textAnchor:"middle",fill:"#ffffff",className:"font-bold text-sm",children:"case 2 Code Block"}),e.jsx("text",{x:"140",y:"55",textAnchor:"middle",fill:"#a7f3d0",className:"font-mono text-xs",children:'printf("Target Match!");'}),e.jsx("text",{x:"140",y:"80",textAnchor:"middle",fill:"#6ee7b7",className:"font-mono text-xs font-bold",children:"break;  →  jmp .L_exit"})]}),e.jsx("text",{x:"460",y:"240",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"⚡ Direct indexed memory jump: 0 comparisons executed regardless of case count!"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Deep Technical Breakdown: switch-case vs else-if Ladder"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Feature"}),e.jsx("th",{className:"p-3",children:"switch-case Statement"}),e.jsx("th",{className:"p-3",children:"else-if Ladder"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 bg-slate-900/40 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Execution Complexity"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"O(1) Constant Time (Jump Table)"}),e.jsx("td",{className:"p-3 font-mono text-amber-400",children:"O(N) Linear Time (Sequential checks)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Allowed Data Types"}),e.jsx("td",{className:"p-3",children:"Only integral types (int, char, enum)"}),e.jsx("td",{className:"p-3",children:"Any boolean expression (floats, pointers, ranges)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Range Checks (>, <)"}),e.jsx("td",{className:"p-3 text-rose-400",children:"No (only discrete exact equality)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Yes (supports any inequality)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Fall-Through Capability"}),e.jsx("td",{className:"p-3 text-sky-400",children:"Yes (cascades unless broken)"}),e.jsx("td",{className:"p-3",children:"No (mutually exclusive evaluation)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Best Use Case"}),e.jsx("td",{className:"p-3",children:"Command menus, state machines, tokens"}),e.jsx("td",{className:"p-3",children:"Grading scales, range boundaries, complex conditions"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: switch-case Architecture Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"SwitchCaseDemo.c"}),") demonstrates interactive menu arithmetic dispatch, intentional stacked fall-through for calendar days, and character vowel categorization."]}),e.jsx(t,{fileModule:d,title:"SwitchCaseDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     SWITCH-CASE ARCHITECTURE & MECHANICS - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] Menu Calculator using switch-case ---
12.50 * 4.00 = 50.00

--- [2] Intentional Fall-Through (Days in Month) ---
Month 2 in Year 2024 has 29 days.

--- [3] Grouped Case Statements (Vowel Classifier) ---
Character 'E' is a VOWEL.
===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgotten break Statements:"})," Causes accidental fall-through into unintended case routines!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Attempting to match Float/Double variables:"})," Causes compiler error (",e.jsx("code",{children:"switch quantity not an integer"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Missing default Case:"})," Always include a ",e.jsx("code",{children:"default:"})," label to handle invalid input tokens safely."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why does the compiler choose a balanced binary search tree rather than a jump table when case values are widely spaced (e.g. ",e.jsx("code",{children:"case 5:"}),", ",e.jsx("code",{children:"case 5000:"}),", ",e.jsx("code",{children:"case 1000000:"}),")? How does this save memory in the ",e.jsx("code",{children:".rodata"})," segment?"]})]}),e.jsx("section",{children:e.jsx(s,{title:"Module 001_003 Topic 1 FAQs: switch-case Mechanics",questions:c})}),e.jsx("section",{children:e.jsx(n,{content:h,title:"Module 001_003 Topic 1 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_003_topic1_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Whenever writing state machines, menu dispatchers, or packet decoders in C, always prefer switch-case over if-else! Jump tables execute at blistering O(1) CPU speed! — Sukanta Hui"})})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),p=`/**
 * ============================================================================
 * Program: LoopsConstructsDemo.c
 * Module: 001_003 - Control Flow: Branching, Decision Making & Loops
 * Topic 2: Iterative Loop Constructs: while, do-while (post-test), for (pre-test)
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>

int main(void) {
    printf("===================================================================\\n");
    printf("     ITERATIVE LOOP CONSTRUCTS IN C - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* 1. Pre-Test 'for' Loop: Computing Factorial & Sum */
    int n = 5;
    long long factorial = 1;
    int sum = 0;

    printf("--- [1] Pre-Test 'for' Loop (Counting & Accumulation) ---\\n");
    for (int i = 1; i <= n; i++) {
        factorial *= i;
        sum += i;
    }
    printf("Calculations for N = %d:\\n", n);
    printf("Sum (1 to %d)       : %d\\n", n, sum);
    printf("Factorial (%d!)     : %lld\\n", n, factorial);

    /* 2. Pre-Test 'while' Loop: Digit Peeling & Number Reversal */
    int originalNumber = 12345;
    int numCopy = originalNumber;
    int reversedNumber = 0;
    int digitCount = 0;

    printf("\\n--- [2] Pre-Test 'while' Loop (Digit Extraction) ---\\n");
    while (numCopy > 0) {
        int remainder = numCopy % 10;
        reversedNumber = (reversedNumber * 10) + remainder;
        numCopy /= 10;
        digitCount++;
    }
    printf("Original Number     : %d\\n", originalNumber);
    printf("Extracted Digits    : %d\\n", digitCount);
    printf("Reversed Number     : %d\\n", reversedNumber);

    /* 3. Post-Test 'do-while' Loop: Guaranteed Minimum 1 Execution */
    printf("\\n--- [3] Post-Test 'do-while' Loop (Guaranteed Entry) ---\\n");
    int attemptCounter = 0;
    int simulatedUserPin = 4321;
    int correctPin = 4321;

    do {
        attemptCounter++;
        printf("PIN Validation Attempt #%d: Checking PIN %d...\\n", attemptCounter, simulatedUserPin);
        if (simulatedUserPin == correctPin) {
            printf("Access Granted on attempt %d!\\n", attemptCounter);
            break;
        }
    } while (attemptCounter < 3);

    printf("===================================================================\\n");
    return 0;
}
`,m=[{question:"What is an iterative loop in C?",shortAnswer:"A control flow structure that repeats a block of statements as long as a specified condition remains true (non-zero).",explanation:"Loops allow efficient repetition of operations (such as processing array elements or polling sensors) without writing duplicate code.",hint:"Repeats code until condition becomes false.",level:"basic"},{question:"What are the three primary loop constructs available in C?",shortAnswer:"1. `for` loop (pre-test, counter-controlled)\n2. `while` loop (pre-test, condition-controlled)\n3. `do-while` loop (post-test, guaranteed single execution)",explanation:"Each loop type is suited for different patterns: `for` when iteration count is known; `while` for event-driven logic; `do-while` when the body must run at least once.",hint:"for, while, and do-while.",level:"basic"},{question:"What is the key difference between a pre-test loop and a post-test loop?",shortAnswer:"A pre-test loop (`for`, `while`) checks the condition BEFORE entering the body (may execute 0 times); a post-test loop (`do-while`) checks AFTER executing the body (guaranteed to execute at least 1 time).",explanation:"If the initial condition is false, pre-test loops skip the body completely, while `do-while` executes once before testing.",hint:"Check condition before entering vs after exiting.",level:"basic"},{question:"What are the three parts of a standard `for` loop header in C?",shortAnswer:"1. Initialization (`int i = 0`)\n2. Condition test (`i < n`)\n3. Update / Increment (`i++`)",explanation:"Syntax: `for (initialization; condition; update) { ... }`. All three expressions are optional.",hint:"Initialization, Condition, Increment.",level:"basic"},{question:"What happens if you write `for (;;)` in C?",shortAnswer:"It creates an intentional infinite loop.",explanation:"Since the condition expression is omitted, C defaults it to true (non-zero), running forever until terminated by `break` or `return`.",hint:"Infinite loop idiom.",level:"basic",codeExample:`for (;;) {
    // Runs endlessly
    if (shouldExit) break;
}`},{question:"What happens if you write `while (1)` in C?",shortAnswer:"It creates an infinite loop because the condition constant 1 is always true.",explanation:"Commonly used in embedded systems firmware, game loops, and server listener threads.",hint:"Infinite loop idiom with while.",level:"basic"},{question:"What is the semicolon bug after a while loop header: `while (i < 5);`?",shortAnswer:"The semicolon creates an empty loop body, freezing the CPU in an infinite loop because `i` is never updated.",explanation:"The while loop tests `i < 5` with no body, never reaching the update statement below it.",hint:"Accidental empty loop causing freeze.",level:"basic",codeExample:`// BUG:
// while (i < 5); { i++; }
// FIX:
while (i < 5) { i++; }`},{question:"Can a `for` loop contain multiple loop variables (e.g. `for (int i=0, j=10; ...)` )?",shortAnswer:"Yes, multiple expressions separated by commas can be placed in the initialization and update sections.",explanation:"The comma operator allows simultaneous manipulation of multiple indices.",hint:"Use comma operator: for (int i=0, j=10; i < j; i++, j--).",level:"intermediate",codeExample:`for (int i = 0, j = 10; i < j; i++, j--) {
    printf("%d %d\\n", i, j);
}`},{question:"Can variable declaration be done directly inside the `for` loop header in C99?",shortAnswer:"Yes, C99 introduced loop-scoped variable declarations like `for (int i = 0; ...)`.",explanation:"The variable `i` exists only within the scope of the `for` loop and is automatically destroyed upon loop exit.",hint:"C99 loop-scoped variable.",level:"basic"},{question:"Why does `do-while` require a semicolon at the end: `do { ... } while (condition);`?",shortAnswer:"The terminating semicolon informs the parser that the `while` statement concludes a `do-while` block rather than beginning a new `while` loop.",explanation:"Without the semicolon, the compiler flags a syntax error.",hint:"Required by C grammar to terminate the construct.",level:"basic"},{question:"How do you extract digits from an integer using a `while` loop?",shortAnswer:"Repeatedly compute `remainder = num % 10` (extracts last digit) and `num /= 10` (discards last digit) until `num == 0`.",explanation:"Standard algorithmic technique for palindrome checks, Armstrong number verification, and digit sum calculations.",hint:"Modulo 10 and divide by 10.",level:"basic",codeExample:`while (num > 0) {
    int digit = num % 10;
    printf("%d ", digit);
    num /= 10;
}`},{question:"How do you reverse a number using a loop in C?",shortAnswer:"`reversed = (reversed * 10) + (num % 10); num /= 10;` inside a `while (num > 0)` loop.",explanation:"Shifts existing digits one decimal place to the left and adds the extracted rightmost digit.",hint:"reversed * 10 + remainder.",level:"basic"},{question:"What is an Off-By-One Error (OBOE) in loop construction?",shortAnswer:"A logic error where a loop iterates one time too many or one time too few (e.g. using `<= length` instead of `< length`).",explanation:"Often leads to array buffer overruns when iterating 0-indexed arrays.",hint:"Boundary fencepost error.",level:"basic"},{question:"What is Loop Unrolling in compiler optimization?",shortAnswer:"A performance optimization where the compiler duplicates the loop body multiple times to reduce loop control branching overhead.",explanation:"Trades code size for faster CPU execution by reducing the number of condition checks and jumps.",hint:"Reduces branch instruction overhead.",level:"advanced"},{question:"How does the `do-while` loop assist in robust user input validation?",shortAnswer:"It displays the prompt and reads user input at least once, repeating if the input fails validation criteria.",explanation:"Avoids repeating the prompt code before and inside the loop.",hint:"Prompt first, check validity at the end.",level:"basic",codeExample:`int choice;
do {
    printf("Enter option (1-4): ");
    scanf("%d", &choice);
} while (choice < 1 || choice > 4);`},{question:"Can floating-point loop counters cause infinite loops?",shortAnswer:"Yes, accumulating small binary precision errors (like `0.1`) can cause `f != 1.0` to never be exactly equal.",explanation:"Always use integer counters for loop boundaries and derive floating-point values inside the body.",hint:"Never use exact float equality in loop tests.",level:"intermediate"},{question:"What is the time complexity of a loop iterating from 1 to N with `i *= 2`?",shortAnswer:"O(log N) logarithmic time complexity.",explanation:"The counter doubles on each iteration, reaching N in log2(N) steps.",hint:"Doubling increments yield logarithmic steps.",level:"intermediate"},{question:"Can a `while` loop condition contain side-effects like `while (*dest++ = *src++)`?",shortAnswer:"Yes, this is the classic idiomatic C `strcpy` loop that copies bytes until encountering the null terminator `\\0` (0).",explanation:"The assignment expression evaluates to the character copied; when `\\0` (ASCII 0) is copied, the condition evaluates to false and halts.",hint:"Classic string copying idiom.",level:"advanced"},{question:"What is the difference between prefix (`++i`) and postfix (`i++`) in the update expression of a `for` loop?",shortAnswer:"In a standard `for (int i=0; i<n; i++)`, there is NO difference in loop behavior because the update statement result is discarded.",explanation:"Both increment `i` by 1 after the body executes.",hint:"Identical behavior in standalone for loop update headers.",level:"basic"},{question:"What happens if a loop counter overflows its integer maximum value?",shortAnswer:"Signed integer overflow results in Undefined Behavior (UB); unsigned integers wrap around to 0, potentially creating an infinite loop.",explanation:"`for (unsigned char c = 0; c <= 255; c++)` is infinite because 255 + 1 wraps to 0.",hint:"Wrap-around creates infinite loops.",level:"advanced"},{question:"How do you calculate the sum of digits of an integer using a loop?",shortAnswer:"`sum += num % 10; num /= 10;` inside a `while (num > 0)` loop.",explanation:"Extracts each digit and accumulates into a running sum variable.",hint:"Accumulate remainder.",level:"basic"},{question:"What is the difference between a counter-controlled loop and a sentinel-controlled loop?",shortAnswer:"A counter-controlled loop iterates a fixed number of times; a sentinel-controlled loop runs until a special stopping value (sentinel, e.g. -1 or EOF) is encountered.",explanation:"Sentinel loops are used when the total number of inputs is unknown in advance.",hint:"Fixed count vs special stop token.",level:"basic"},{question:"How do you detect if a number is a Palindrome using a loop?",shortAnswer:"Reverse the number into a new variable using a `while` loop; then check if `original == reversed`.",explanation:"A number like 121 or 1331 reads identically backwards and forwards.",hint:"Compare original with reversed value.",level:"basic"},{question:"Can a `while` loop be rewritten as an equivalent `for` loop?",shortAnswer:"Yes, `while (cond) { body; }` is mathematically identical to `for (; cond; ) { body; }`.",explanation:"All three C loop constructs are Turing complete and inter-convertible.",hint:"Completely interchangeable.",level:"basic"},{question:"Why should loop termination conditions avoid calling heavy functions repeatedly (e.g. `i < strlen(str)`)?",shortAnswer:"Calling `strlen(str)` on every iteration recalculates string length in O(N) time, making the overall loop O(N^2) instead of O(N).",explanation:"Cache the length in a variable before the loop: `int len = strlen(str); for(int i=0; i<len; i++)`.",hint:"Cache strlen outside the loop header.",level:"intermediate"}],u=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_003: Control Flow: Branching, Decision Making & Loops
Topic 2: Iterative Loop Constructs: while, do-while (post-test), for (pre-test)
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: What are the 3 Loop Types? (The 3 Runners on a Track)
A:
1. 'for' Loop (The Lap Counter):
   You already know you must run EXACTLY 10 laps around the park!
   for (int lap = 1; lap <= 10; lap++)

2. 'while' Loop (The Daylight Runner):
   You run as long as the sun is shining. You check the sky BEFORE entering
   the track (Pre-test). If it's already dark, you run 0 laps!
   while (isSunShining) { runLap(); }

3. 'do-while' Loop (The Amusement Park Rollercoaster):
   You enter the ride and enjoy it at least ONCE. Only at the exit gate does
   the guard check if you have a ticket for a second round (Post-test)!
   do { enjoyRide(); } while (hasTicket);

2. NUMBER DIGIT PEELING PATTERN (THE SWISS ARMY KNIFE OF C):
--------------------------------------------------------------------------------
Extract digits from right to left using % 10 and / 10:
int num = 1234, reversed = 0;
while (num > 0) {
    int digit = num % 10;              // 4 -> 3 -> 2 -> 1
    reversed = (reversed * 10) + digit;// Builds 4321
    num /= 10;                         // 123 -> 12 -> 1 -> 0
}

3. THE SEMICOLON FREEZE BUG:
--------------------------------------------------------------------------------
while (i < 10);  <-- BUG! Semicolon creates an empty infinite loop!
The CPU gets trapped spinning forever because 'i' never increments!

4. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. Know iteration count beforehand? -> Use 'for'.
2. Iterating based on condition/event? -> Use 'while'.
3. Need at least 1 menu prompt or input check? -> Use 'do-while'.
================================================================================
`;function f(){return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_003 · Topic 2"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Loop Constructs & Iteration"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Iterative Loop Constructs: while, do-while (post-test) & for (pre-test)"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master repeating code blocks efficiently in C. Understand the mechanics of pre-test counting loops (",e.jsx("code",{children:"for"}),"), condition-controlled loops (",e.jsx("code",{children:"while"}),"), and guaranteed single-execution post-test loops (",e.jsx("code",{children:"do-while"}),")."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border-2 border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 text-xl border border-amber-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-amber-200 tracking-tight",children:"Teacher's Corner: The 3 Runners on the Track"}),e.jsx("p",{className:"text-xs text-amber-300/80",children:"A simple breakdown by Sukanta Hui for students at Coder & AccoTax"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🏃"})," Step 1: Meet the 3 Runners (Which Loop to Pick?)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Beginners often ask: ",e.jsx("em",{children:'"Teacher, why do we have three different types of loops in C?"'})," Here is the simple mental picture:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30 space-y-2",children:[e.jsx("span",{className:"text-sky-300 font-bold block text-sm",children:"1. The Lap Counter (`for` Loop)"}),e.jsxs("p",{className:"text-slate-300",children:["You know ",e.jsx("strong",{children:"in advance"})," that you want to run exactly ",e.jsx("strong",{children:"10 laps"})," around the Barrackpore stadium."]}),e.jsx("div",{className:"bg-slate-900 p-2 rounded text-[11px] font-mono text-sky-300",children:"for(int lap=1; lap<=10; lap++)"}),e.jsxs("p",{className:"text-slate-400 text-[11px]",children:[e.jsx("strong",{children:"Use when:"})," You know the exact start, stop, and step counts."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30 space-y-2",children:[e.jsx("span",{className:"text-amber-300 font-bold block text-sm",children:"2. The Daylight Runner (`while` Loop)"}),e.jsxs("p",{className:"text-slate-300",children:["You run ",e.jsx("strong",{children:"as long as"})," the sun is up. You check the sky ",e.jsx("strong",{children:"before"})," taking a single step (Pre-test). If it is already pitch dark, you run ",e.jsx("strong",{children:"0 laps"}),"!"]}),e.jsx("div",{className:"bg-slate-900 p-2 rounded text-[11px] font-mono text-amber-300",children:"while(isDaylight == true)"}),e.jsxs("p",{className:"text-slate-400 text-[11px]",children:[e.jsx("strong",{children:"Use when:"})," Running based on an event or external condition."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-2",children:[e.jsx("span",{className:"text-emerald-300 font-bold block text-sm",children:"3. The Rollercoaster (`do-while` Loop)"}),e.jsxs("p",{className:"text-slate-300",children:["You enter the amusement park ride and enjoy it ",e.jsx("strong",{children:"at least once"}),". Only at the exit gate does the guard check if you have a ticket to repeat (Post-test)!"]}),e.jsx("div",{className:"bg-slate-900 p-2 rounded text-[11px] font-mono text-emerald-300",children:"do { ride(); } while(hasTicket);"}),e.jsxs("p",{className:"text-slate-400 text-[11px]",children:[e.jsx("strong",{children:"Use when:"})," Code MUST execute at least 1 time (like ATM PIN prompt)."]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧅"}),' Step 2: The Famous "Digit Peeling" Pattern (Modulo 10 & Divide 10)']}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["In almost every C exam and interview, you will be asked to reverse a number, sum its digits, or check for palindromes. Sukanta Hui teaches this ",e.jsx("strong",{children:"3-step onion peeling recipe"}),":"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1 font-mono",children:[e.jsx("span",{className:"text-sky-400 font-bold block",children:"1. Peel Last Digit:"}),e.jsx("span",{className:"text-slate-300",children:"int digit = num % 10;"}),e.jsx("p",{className:"text-slate-500 text-[10px]",children:"1234 % 10 gives 4"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1 font-mono",children:[e.jsx("span",{className:"text-amber-400 font-bold block",children:"2. Accumulate / Reverse:"}),e.jsx("span",{className:"text-slate-300",children:"rev = (rev * 10) + digit;"}),e.jsx("p",{className:"text-slate-500 text-[10px]",children:"Shifts left and adds 4"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1 font-mono",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"3. Discard Last Digit:"}),e.jsx("span",{className:"text-slate-300",children:"num = num / 10;"}),e.jsx("p",{className:"text-slate-500 text-[10px]",children:"1234 becomes 123"})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"❄️"}),' Step 3: The "Semicolon Freeze" Trap']}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Never put a semicolon directly after ",e.jsx("code",{children:"while (i < 10);"}),". It creates an invisible empty loop body that traps the CPU in an infinite spin because ",e.jsx("code",{children:"i"})," is never updated!"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore 4 essential algorithmic loop recipes"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Palindrome Checker"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"while loop"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Reverses digits to test if number equals its mirror image (e.g. 12321)."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int num = 12321, original = num, reversed = 0;

while (num > 0) {
    reversed = (reversed * 10) + (num % 10);
    num /= 10;
}

if (original == reversed) {
    printf("%d is a PALINDROME!\\n", original);
} else {
    printf("%d is NOT a palindrome.\\n", original);
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: ATM PIN 3-Attempt Validator"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"do-while loop"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Guarantees the user is prompted at least once, allowing at most 3 tries."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int correctPin = 9876, enteredPin, attempts = 0;

do {
    printf("Enter 4-digit PIN (Attempt %d/3): ", attempts + 1);
    scanf("%d", &enteredPin);
    attempts++;
    if (enteredPin == correctPin) {
        printf("PIN Accepted! Access Granted.\\n");
        break;
    }
} while (attempts < 3);

if (enteredPin != correctPin) printf("Card Blocked!\\n");`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Series Accumulator"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"for loop"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Calculates sum of squares: $1^2 + 2^2 + 3^2 + ... + N^2$."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int n = 5;
long long sumOfSquares = 0;

for (int i = 1; i <= n; i++) {
    sumOfSquares += (long long)i * i;
}
printf("Sum of squares up to %d = %lld\\n", n, sumOfSquares);`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Binary to Decimal Converter"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Binary Math"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Converts binary integer string `1101` to decimal (13) using powers of 2."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int binary = 1101, decimal = 0, base = 1;

while (binary > 0) {
    int lastBit = binary % 10;
    decimal += lastBit * base;
    base *= 2;
    binary /= 10;
}
printf("Decimal Value: %d\\n", decimal); // Prints 13`})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Pre-Test vs Post-Test Iteration Mechanics"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["Loops in C repeat a block of code based on a controlling expression. In ",e.jsx("strong",{children:"pre-test loops"})," (",e.jsx("code",{children:"for"})," and ",e.jsx("code",{children:"while"}),"), the condition is evaluated ",e.jsx("em",{children:"before"})," each iteration. If false initially, the body never runs. In ",e.jsx("strong",{children:"post-test loops"})," (",e.jsx("code",{children:"do-while"}),"), the condition is checked ",e.jsx("em",{children:"after"})," the body executes, guaranteeing at least one iteration."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2 mt-4",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Context (Barrackpore Systems Lab):"}),e.jsxs("p",{children:["When ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Debangshu"})," wrote a number reversal loop, their loop ran endlessly because they forgot ",e.jsx("code",{children:"num /= 10;"})," inside the body. ",e.jsx("strong",{children:"Sukanta Hui"})," showed how every loop must guarantee progress toward its termination condition."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Pre-Test (while) vs Post-Test (do-while)"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"Execution Architecture: Pre-Test (while) vs Post-Test (do-while) Loops"}),e.jsxs("g",{transform:"translate(40, 60)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"400",height:"180",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"200",y:"28",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"while Loop (Pre-Test: 0 or more times)"}),e.jsx("polygon",{points:"200,45 280,75 200,105 120,75",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"200",y:"78",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs",children:"Condition?"}),e.jsx("rect",{x:"120",y:"120",width:"160",height:"40",rx:"8",fill:"#0369a1"}),e.jsx("text",{x:"200",y:"145",textAnchor:"middle",fill:"#ffffff",className:"font-bold text-xs",children:"Loop Body"}),e.jsx("path",{d:"M 200 105 L 200 120",stroke:"#34d399",strokeWidth:"2"}),e.jsx("path",{d:"M 280 140 L 320 140 L 320 75 L 280 75",stroke:"#34d399",strokeWidth:"2",fill:"none"})]}),e.jsxs("g",{transform:"translate(480, 60)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"400",height:"180",rx:"12",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"200",y:"28",textAnchor:"middle",fill:"#34d399",className:"font-bold text-sm",children:"do-while Loop (Post-Test: 1 or more times)"}),e.jsx("rect",{x:"120",y:"45",width:"160",height:"40",rx:"8",fill:"#065f46"}),e.jsx("text",{x:"200",y:"70",textAnchor:"middle",fill:"#ffffff",className:"font-bold text-xs",children:"Loop Body (Runs 1st!)"}),e.jsx("polygon",{points:"200,105 280,135 200,165 120,135",fill:"#0f172a",stroke:"#34d399",strokeWidth:"1.5"}),e.jsx("text",{x:"200",y:"138",textAnchor:"middle",fill:"#34d399",className:"font-bold text-xs",children:"Condition?"}),e.jsx("path",{d:"M 200 85 L 200 105",stroke:"#34d399",strokeWidth:"2"}),e.jsx("path",{d:"M 280 135 L 320 135 L 320 65 L 280 65",stroke:"#34d399",strokeWidth:"2",fill:"none"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Deep Technical Breakdown: Comparing for vs while vs do-while"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Loop Type"}),e.jsx("th",{className:"p-3",children:"Test Timing"}),e.jsx("th",{className:"p-3",children:"Min Iterations"}),e.jsx("th",{className:"p-3",children:"Best Architectural Scenario"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 bg-slate-900/40 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"for loop"}),e.jsx("td",{className:"p-3",children:"Pre-test (Before entry)"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"0"}),e.jsx("td",{className:"p-3",children:"Array traversal, fixed counter mathematical series"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-amber-300",children:"while loop"}),e.jsx("td",{className:"p-3",children:"Pre-test (Before entry)"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"0"}),e.jsx("td",{className:"p-3",children:"Digit extraction, socket reading, linked list traversal"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-emerald-300",children:"do-while loop"}),e.jsx("td",{className:"p-3",children:"Post-test (After body)"}),e.jsx("td",{className:"p-3 font-mono text-rose-400 font-bold",children:"1 (Guaranteed)"}),e.jsx("td",{className:"p-3",children:"User menu prompts, password validation, retry handlers"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Loop Constructs in Action"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"LoopsConstructsDemo.c"}),") demonstrates a ",e.jsx("code",{children:"for"})," loop computing factorial, a ",e.jsx("code",{children:"while"})," loop reversing digits, and a ",e.jsx("code",{children:"do-while"})," loop handling authentication attempts."]}),e.jsx(t,{fileModule:p,title:"LoopsConstructsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     ITERATIVE LOOP CONSTRUCTS IN C - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] Pre-Test 'for' Loop (Counting & Accumulation) ---
Calculations for N = 5:
Sum (1 to 5)       : 15
Factorial (5!)     : 120

--- [2] Pre-Test 'while' Loop (Digit Extraction) ---
Original Number     : 12345
Extracted Digits    : 5
Reversed Number     : 54321

--- [3] Post-Test 'do-while' Loop (Guaranteed Entry) ---
PIN Validation Attempt #1: Checking PIN 4321...
Access Granted on attempt 1!
===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Update in while loop:"})," Forgetting ",e.jsx("code",{children:"i++"})," creates an unintended infinite loop!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Semicolon after while header:"})," ",e.jsx("code",{children:"while (i < 5);"})," creates an empty spin loop that freezes the CPU."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Semicolon after do-while:"})," ",e.jsx("code",{children:"do { ... } while (cond);"})," requires a trailing semicolon."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why did the C99 standard permit variable declarations inside ",e.jsx("code",{children:"for (int i = 0; ...)"})," headers? How does limiting the lifetime of ",e.jsx("code",{children:"i"})," to the loop scope prevent accidental variable corruption bugs in large programs?"]})]}),e.jsx("section",{children:e.jsx(s,{title:"Module 001_003 Topic 2 FAQs: Loop Constructs",questions:m})}),e.jsx("section",{children:e.jsx(n,{content:u,title:"Module 001_003 Topic 2 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_003_topic2_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Always ensure that your loop's controlling variable actively moves toward the exit condition on every iteration! Testing loop termination with small inputs on paper first is the sign of a great programmer! — Sukanta Hui"})})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),b=`/**
 * ============================================================================
 * Program: LoopControlJumpDemo.c
 * Module: 001_003 - Control Flow: Branching, Decision Making & Loops
 * Topic 3: Loop control mechanics: break, continue, and appropriate use of goto
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

int main(void) {
    printf("===================================================================\\n");
    printf("     LOOP CONTROL JUMPS: BREAK, CONTINUE, GOTO - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* 1. Early Termination using 'break': Linear Search */
    int numbers[] = {14, 28, 56, 73, 91, 105};
    int target = 73;
    int foundIndex = -1;
    int size = sizeof(numbers) / sizeof(numbers[0]);

    printf("--- [1] Early Loop Exit with 'break' (Linear Search) ---\\n");
    for (int i = 0; i < size; i++) {
        if (numbers[i] == target) {
            foundIndex = i;
            printf("Target %d FOUND at array index %d! Breaking early.\\n", target, foundIndex);
            break; /* No need to check remaining elements */
        }
    }

    /* 2. Skipping Iterations using 'continue': Printing Odd Numbers */
    printf("\\n--- [2] Skipping Current Iteration with 'continue' ---\\n");
    printf("Odd numbers between 1 and 10: ");
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            continue; /* Skip even numbers */
        }
        printf("%d ", i);
    }
    printf("\\n");

    /* 3. Deeply Nested Loop Breakout with 'goto' Clean Exit */
    printf("\\n--- [3] Breaking Out of Deep Nested Loops (Matrix Search) ---\\n");
    int matrix[3][3] = {
        {10, 20, 30},
        {40, 99, 60},
        {70, 80, 90}
    };
    int searchVal = 99;
    bool foundMatrix = false;

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 3; col++) {
            if (matrix[row][col] == searchVal) {
                printf("Value %d found at matrix[%d][%d]! Jumping out via goto.\\n", searchVal, row, col);
                foundMatrix = true;
                goto search_complete; /* Clean exit from nested loops */
            }
        }
    }

search_complete:
    if (foundMatrix) {
        printf("Search completed successfully with zero redundant iterations.\\n");
    }

    printf("===================================================================\\n");
    return 0;
}
`,g=[{question:"What is the function of the `break` statement in C?",shortAnswer:"It immediately terminates the innermost enclosing loop (`for`, `while`, `do-while`) or `switch` block and transfers control to the following statement.",explanation:"Used to exit loops early when a target condition is met (e.g. linear search match) or when an error occurs.",hint:"Emergency loop exit.",level:"basic"},{question:"What is the function of the `continue` statement in C?",shortAnswer:"It skips the remainder of the current loop iteration and immediately jumps to the loop update/condition evaluation for the next cycle.",explanation:"Does not terminate the loop, but skips remaining statements in the current iteration.",hint:"Skip to next iteration.",level:"basic"},{question:"What is the difference between `break` and `continue`?",shortAnswer:"`break` completely terminates the loop; `continue` skips the rest of the current iteration and starts the next iteration.",explanation:"Break exits the loop entirely; continue skips only the remaining lines of the current cycle.",hint:"Stop everything vs skip current round.",level:"basic"},{question:"How does `continue` interact with the update step of a `for` loop?",shortAnswer:"In a `for` loop, `continue` jumps directly to the update expression (`i++`) before checking the condition again.",explanation:"In contrast, in a `while` loop, if `i++` is placed below the `continue`, it will be skipped, causing an infinite loop!",hint:"for loop runs update step; while loop skips everything below.",level:"intermediate"},{question:"What is the `goto` statement in C?",shortAnswer:"An unconditional jump statement that transfers control directly to a named label within the same function.",explanation:"Syntax: `goto label_name; ... label_name: statement;`.",hint:"Unconditional jump to label.",level:"basic"},{question:"Why is the use of `goto` generally discouraged in modern structured programming ('Spaghetti Code')?",shortAnswer:"Arbitrary jumping between arbitrary points makes program flow tangled, difficult to read, impossible to reason about, and prone to memory leaks.",explanation:"Edsger Dijkstra's famous 1968 paper 'Go To Statement Considered Harmful' advocated structured control blocks instead.",hint:"Creates unmaintainable spaghetti code.",level:"intermediate"},{question:"What is the one widely accepted and standard use case for `goto` in professional systems programming (e.g. Linux Kernel)?",shortAnswer:"Unified error handling and multi-level resource cleanup at the end of a function, and breaking out of deeply nested loops.",explanation:"In the Linux Kernel, `goto out_free_memory;` centralizes resource deallocation to prevent memory leaks across multiple error exit points.",hint:"Centralized error cleanup and breaking deeply nested loops.",level:"advanced",codeExample:`int initHardware(void) {
    if (!allocA()) goto err_a;
    if (!allocB()) goto err_b;
    return 0; // Success
err_b:
    freeA();
err_a:
    return -1;
}`},{question:"Can a `break` statement break out of two nested loops simultaneously?",shortAnswer:"No, `break` only exits the innermost enclosing loop.",explanation:"To exit multiple nested loops simultaneously, use a boolean flag, a `return` statement, or a clean `goto` label outside the outer loop.",hint:"Only breaks 1 layer of loop.",level:"basic"},{question:"Can a `goto` jump across different functions?",shortAnswer:"No, a `goto` statement can only jump to labels defined within the same function scope.",explanation:"To jump across function boundaries in C, the `<setjmp.h>` library (`setjmp` and `longjmp`) must be used.",hint:"Function-local jumps only.",level:"intermediate"},{question:"What is a Label in C syntax?",shortAnswer:"An identifier followed by a colon (e.g. `cleanup_exit:`) that marks a specific line of code as a jump target.",explanation:"Labels must be followed by a statement; if placed at the very end of a function, append a null statement: `cleanup_exit: ;`.",hint:"Identifier followed by colon (:).",level:"basic"},{question:"What is the danger of using `continue` inside a `while` loop?",shortAnswer:"If the counter increment (`i++`) is located after `continue`, it will be skipped, causing the condition to remain permanently true (infinite loop).",explanation:"Always increment before `continue` in a while loop or use a `for` loop.",hint:"Bypasses the counter increment.",level:"basic",codeExample:`// BUG (Infinite Loop):
// while (i < 10) { if (i==5) continue; i++; }
// FIX:
while (i < 10) { if (i==5) { i++; continue; } i++; }`},{question:"Can `break` be used inside an `if` statement that is NOT inside a loop or switch?",shortAnswer:"No, using `break` outside of a loop or switch statement causes a compilation error (`break statement not within loop or switch`).",explanation:"Break requires an enclosing iteration or selection construct.",hint:"Only valid inside loops or switch blocks.",level:"basic"},{question:"Can `continue` be used inside a `switch` statement that is NOT inside a loop?",shortAnswer:"No, `continue` is strictly a loop control statement and cannot be used in a standalone switch.",explanation:"If a switch is inside a loop, `continue` applies to the enclosing loop.",hint:"Strictly for loop constructs.",level:"basic"},{question:"How does `return` compare to `break` inside a loop in a function?",shortAnswer:"`break` exits the loop and continues executing the rest of the function; `return` exits the entire function immediately.",explanation:"Return immediately hands control back to the caller.",hint:"Exits loop vs exits entire function.",level:"basic"},{question:"What is an Early Exit / Fail-Fast pattern in loops?",shortAnswer:"Checking error or termination conditions at the start of each iteration and breaking/continuing immediately to avoid executing nested logic unnecessarily.",explanation:"Keeps loop bodies flat, readable, and computationally efficient.",hint:"Early exit keeps code clean.",level:"intermediate"},{question:"How does the compiler translate `break` and `continue` into assembly instructions?",shortAnswer:"Both translate directly into unconditional jump (`jmp`) instructions to specific basic block labels in the compiled binary.",explanation:"`break` jumps to the loop exit label; `continue` jumps to the loop header/update label.",hint:"Assembly jmp opcodes.",level:"advanced"},{question:"Can multiple labels point to the same statement in C?",shortAnswer:'Yes, you can stack multiple labels on the same line: `label1: label2: printf("Target");`.',explanation:"Allows multiple jump origins to converge onto a single target routine.",hint:"Stacked labels.",level:"intermediate"},{question:"Why does jumping over variable initialization with `goto` cause issues?",shortAnswer:"Jumping over a variable declaration with initialization can leave the variable with indeterminate garbage memory or cause compiler errors in C99 (variable length arrays).",explanation:"Do not jump past variable initializations.",hint:"Leaves variables uninitialized.",level:"intermediate"},{question:"How do you break out of a loop based on user input (e.g. typing 'q' to quit)?",shortAnswer:"Read character input and check `if (ch == 'q' || ch == 'Q') break;` inside the loop body.",explanation:"Standard interactive CLI loop control pattern.",hint:"Interactive break condition.",level:"basic"},{question:"What is the impact of excessive `break` statements on code readability?",shortAnswer:"Having multiple hidden break points throughout a long loop makes it harder to deduce the loop's invariant and exit criteria.",explanation:"Keep loop exit conditions visible in the loop header where feasible.",hint:"Hidden exits make reasoning difficult.",level:"intermediate"},{question:"What happens if `goto` jumps backwards above its declaration?",shortAnswer:"It creates a manual loop.",explanation:"Before structured while/for loops were standardized in high-level languages, backwards goto statements were used to build manual iteration loops.",hint:"Simulates manual loop construct.",level:"basic"},{question:"Can `break` be placed inside a helper function to break an outer loop in `main()`?",shortAnswer:"No, `break` only operates within the syntactic block in which it is written.",explanation:"A helper function must return a boolean/status code to let `main()` decide whether to break.",hint:"Lexically scoped control statement.",level:"basic"},{question:"What is the difference between `break` in C and `break` with labels in Java/JavaScript?",shortAnswer:"C does NOT support labeled break statements (e.g. `break outerLoop;`). In C, breaking nested loops requires a flag or `goto`.",explanation:"C's break only exits one level.",hint:"C does not have labeled break.",level:"intermediate"},{question:"How does linear search time complexity improve with `break`?",shortAnswer:"Best-case time complexity becomes O(1) if the element is found at the beginning, rather than always iterating through all N elements.",explanation:"Eliminates unnecessary comparisons once the item is located.",hint:"Early exit gives O(1) best case.",level:"basic"},{question:"What is the best alternative to using `goto` for breaking out of nested loops?",shortAnswer:"Encapsulating the nested loops inside a dedicated helper function and using `return` when the target is found.",explanation:"`return foundValue;` immediately terminates all nested loop levels cleanly without needing flags or goto.",hint:"Extract into function and use return.",level:"intermediate"}],y=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_003: Control Flow: Branching, Decision Making & Loops
Topic 3: Loop Control Mechanics: break, continue & Appropriate use of goto
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: What is the difference between break, continue, and goto?
A:
1. 'break' (The Emergency Handbrake in a Train):
   Pulls the red brake cord! The loop STOPS immediately and you jump out of
   the train completely!

2. 'continue' (Skipping a Bad Song on Spotify):
   You don't throw your phone away (don't exit the playlist)! You just skip
   the remainder of the current song and immediately jump to song #2!

3. 'goto' (The Teleportation Portal):
   Instantly teleports the CPU instruction pointer to a named label.
   *Warning*: Like playing with fire! Uncontrolled jumps create "Spaghetti Code".

2. WHEN IS 'goto' ACTUALLY GOOD IN PROFESSIONAL C?
--------------------------------------------------------------------------------
In the Linux Kernel and device drivers, 'goto' is standard for clean, unified
error handling and freeing allocated memory without repeating code:

int loadDriver(void) {
    if (!allocateBufferA()) goto err_a;
    if (!allocateBufferB()) goto err_b;
    return 0; // Success

err_b:
    freeBufferA();
err_a:
    return -1;
}

3. THE 'CONTINUE IN WHILE LOOP' TRAP:
--------------------------------------------------------------------------------
while (i < 10) {
    if (i == 5) continue; // BUG: Skips i++ below -> Infinite loop!
    i++;
}
*Fix*: Increment 'i' before continuing, or use a 'for' loop!

4. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. Use 'break' for early exit in searches as soon as the target is found!
2. Use 'continue' to skip invalid inputs and odd/even filtering!
3. Never use 'goto' to jump backwards; only use it for forward error cleanups!
================================================================================
`;function j(){return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_003 · Topic 3"}),e.jsx("span",{className:"bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Loop Control & Jump Mechanics"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Loop Control Mechanics: break, continue & Appropriate Use of goto"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master non-local jump control in C. Understand early termination with ",e.jsx("code",{children:"break"}),", skipping iterations with ",e.jsx("code",{children:"continue"}),", and the legitimate systems-level engineering use cases for ",e.jsx("code",{children:"goto"})," error unwinding."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-900 border-2 border-rose-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-rose-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300 text-xl border border-rose-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-rose-200 tracking-tight",children:"Teacher's Corner: break vs continue vs goto Explained"}),e.jsx("p",{className:"text-xs text-rose-300/80",children:"Intuitive real-world analogies by Sukanta Hui (Coder & AccoTax)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🎭"})," Step 1: Everyday Analogies for the 3 Jumps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-rose-500/30 space-y-2",children:[e.jsx("span",{className:"text-rose-400 font-bold block text-sm",children:"1. break (Emergency Handbrake)"}),e.jsxs("p",{className:"text-slate-300",children:["You pull the red chain on a train! The whole ride ",e.jsx("strong",{children:"STOPS immediately"}),". You step out of the loop and never look back!"]}),e.jsx("div",{className:"bg-slate-900 p-2 rounded text-[11px] font-mono text-rose-300",children:"if (targetFound) break;"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30 space-y-2",children:[e.jsx("span",{className:"text-amber-400 font-bold block text-sm",children:"2. continue (Skip Bad Song on Spotify)"}),e.jsxs("p",{className:"text-slate-300",children:["You don't delete your playlist! You just ",e.jsx("strong",{children:"skip the rest of this current song"})," and immediately start playing the next song!"]}),e.jsx("div",{className:"bg-slate-900 p-2 rounded text-[11px] font-mono text-amber-300",children:"if (isBadSong) continue;"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30 space-y-2",children:[e.jsx("span",{className:"text-purple-400 font-bold block text-sm",children:"3. goto (The Teleport Portal)"}),e.jsx("p",{className:"text-slate-300",children:"Instantly teleports the CPU instruction pointer straight to a target bookmark label. Used in the Linux Kernel for error cleanup!"}),e.jsx("div",{className:"bg-slate-900 p-2 rounded text-[11px] font-mono text-purple-300",children:"goto error_cleanup;"})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"🚨"}),' Step 2: The Hidden "Continue in While Loop" Infinite Loop Trap']}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["In our lab, ",e.jsx("strong",{children:"Swadeep"})," wrote this while loop and wondered why his program froze:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-rose-950/30 border border-rose-800/40 rounded-xl space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-rose-400 font-bold block font-sans",children:"❌ The Frozen Loop Bug:"}),e.jsx("pre",{className:"text-slate-200",children:`int i = 1;
while (i <= 5) {
    if (i == 3) {
        continue; // BUG!
    }
    printf("%d ", i);
    i++; // SKIPPED when i == 3!
}
// i stays 3 forever -> Infinite loop!`})]}),e.jsxs("div",{className:"p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-emerald-400 font-bold block font-sans",children:"✅ The Teacher's Fix:"}),e.jsx("pre",{className:"text-slate-200",children:`// Option 1: Increment before continue
if (i == 3) {
    i++;
    continue;
}

// Option 2: Use a 'for' loop!
for (int i = 1; i <= 5; i++) {
    if (i == 3) continue; // Safe!
    printf("%d ", i);
}`})]})]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Real-world jump applications from linear searches to kernel error handling"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Early Search Exit"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"break statement"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Halts iterations the millisecond the search target is located."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int arr[] = {12, 45, 78, 89, 99};
int target = 78, foundAt = -1;

for (int i = 0; i < 5; i++) {
    if (arr[i] == target) {
        foundAt = i;
        break; // Stops checking remaining elements!
    }
}
printf("Found at index %d\\n", foundAt);`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Skipping Negative Noise"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"continue statement"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Processes only valid positive sensor telemetry data while skipping corrupted samples."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int sensorReadings[] = {25, -1, 30, -99, 28, 31};
int validSum = 0;

for (int i = 0; i < 6; i++) {
    if (sensorReadings[i] < 0) {
        continue; // Skip corrupted negative readings
    }
    validSum += sensorReadings[i];
}
printf("Valid telemetry sum: %d\\n", validSum);`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Unified Error Cleanup"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"goto cleanup"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"The gold standard pattern for cleaning up resources in reverse order of allocation."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int allocateBuffers(void) {
    if (!initNetwork()) goto err_net;
    if (!initDatabase()) goto err_db;
    
    printf("All subsystems ready!\\n");
    return 0; // Success

err_db:
    closeNetwork();
err_net:
    return -1; // Unified failure exit
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Multi-Level Loop Break"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Matrix Breakout"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Jumps out of 3 nested loops in a single bound when a target pixel is found."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`for (int x = 0; x < 100; x++) {
    for (int y = 0; y < 100; y++) {
        for (int z = 0; z < 100; z++) {
            if (grid[x][y][z] == TARGET) {
                printf("Hit at %d, %d, %d\\n", x, y, z);
                goto end_3d_search;
            }
        }
    }
}
end_3d_search:
printf("3D Grid search complete!\\n");`})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Non-Local Jump Semantics & Control Flow Integrity"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["Standard loop execution follows predictable cyclic paths. The ",e.jsx("code",{children:"break"}),", ",e.jsx("code",{children:"continue"}),", and ",e.jsx("code",{children:"goto"})," keywords allow programmers to bypass standard loop iterations or transfer control unconditionally to designated program points."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2 mt-4",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Context (Barrackpore Systems Lab):"}),e.jsxs("p",{children:["When ",e.jsx("strong",{children:"Tuhina"})," asked why ",e.jsx("code",{children:"goto"})," is used in the Linux Kernel when textbook authors warn against it, ",e.jsx("strong",{children:"Sukanta Hui"})," explained that disciplined forward error jumps prevent duplicated deallocation code and eliminate memory leaks!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: break vs continue Execution Paths"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"Execution Path Redirection: break (Exit Loop) vs continue (Next Cycle)"}),e.jsxs("g",{transform:"translate(60, 90)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"60",rx:"10",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"80",y:"35",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs",children:"for Loop Header"})]}),e.jsx("path",{d:"M 220 120 L 290 120",stroke:"#64748b",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(290, 60)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"120",rx:"12",fill:"#1e293b",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("text",{x:"140",y:"25",textAnchor:"middle",fill:"#cbd5e1",className:"font-bold text-xs",children:"Loop Body Statements"}),e.jsx("rect",{x:"20",y:"40",width:"240",height:"30",rx:"6",fill:"#78350f",stroke:"#f59e0b",strokeWidth:"1"}),e.jsx("text",{x:"140",y:"60",textAnchor:"middle",fill:"#fef3c7",className:"font-mono text-xs font-bold",children:"if (condition) continue;"}),e.jsx("rect",{x:"20",y:"80",width:"240",height:"30",rx:"6",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),e.jsx("text",{x:"140",y:"100",textAnchor:"middle",fill:"#ffe4e6",className:"font-mono text-xs font-bold",children:"if (condition) break;"})]}),e.jsx("path",{d:"M 430 40 L 430 20 L 140 20 L 140 90",stroke:"#f59e0b",strokeWidth:"2",strokeDasharray:"4 4",fill:"none"}),e.jsx("text",{x:"280",y:"15",fill:"#f59e0b",className:"text-[10px] font-bold",children:"continue → Loop Update/Header"}),e.jsx("path",{d:"M 570 140 L 680 140",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("text",{x:"620",y:"130",fill:"#f43f5e",className:"text-[10px] font-bold",children:"break → Exit"}),e.jsxs("g",{transform:"translate(680, 90)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"60",rx:"10",fill:"#064e3b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"35",textAnchor:"middle",fill:"#34d399",className:"font-bold text-xs",children:"Post-Loop Code"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Deep Technical Breakdown: Jump Statements Compared"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Statement"}),e.jsx("th",{className:"p-3",children:"Jump Destination"}),e.jsx("th",{className:"p-3",children:"Scope Boundary"}),e.jsx("th",{className:"p-3",children:"Recommended Usage"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 bg-slate-900/40 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-rose-400",children:"break"}),e.jsx("td",{className:"p-3",children:"Immediately after closing brace of loop/switch"}),e.jsx("td",{className:"p-3",children:"Innermost enclosing construct"}),e.jsx("td",{className:"p-3",children:"Early exit from searches, switch fall-through termination"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-amber-400",children:"continue"}),e.jsx("td",{className:"p-3",children:"Loop update expression (for) or condition test (while)"}),e.jsx("td",{className:"p-3",children:"Innermost enclosing loop only"}),e.jsx("td",{className:"p-3",children:"Skipping invalid/corrupted records or odd/even filters"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-purple-400",children:"goto"}),e.jsx("td",{className:"p-3",children:"Target named label"}),e.jsx("td",{className:"p-3",children:"Current function scope"}),e.jsx("td",{className:"p-3",children:"Multi-level nested loop breakout, unified error unwinding"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Jump Statements in Action"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"LoopControlJumpDemo.c"}),") demonstrates early search termination with ",e.jsx("code",{children:"break"}),", odd number filtering with ",e.jsx("code",{children:"continue"}),", and multi-level matrix breakout with ",e.jsx("code",{children:"goto"}),"."]}),e.jsx(t,{fileModule:b,title:"LoopControlJumpDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     LOOP CONTROL JUMPS: BREAK, CONTINUE, GOTO - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] Early Loop Exit with 'break' (Linear Search) ---
Target 73 FOUND at array index 3! Breaking early.

--- [2] Skipping Current Iteration with 'continue' ---
Odd numbers between 1 and 10: 1 3 5 7 9 

--- [3] Breaking Out of Deep Nested Loops (Matrix Search) ---
Value 99 found at matrix[1][1]! Jumping out via goto.
Search completed successfully with zero redundant iterations.
===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Continue bypassing counter update in while:"})," In a ",e.jsx("code",{children:"while"})," loop, placing ",e.jsx("code",{children:"continue"})," above ",e.jsx("code",{children:"i++"})," skips the increment and triggers an infinite loop!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Backwards goto statements:"})," Never use ",e.jsx("code",{children:"goto"})," to jump backwards in code. Use standard loops instead."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overusing break statements:"})," Excessively scattering break points across a long loop makes logic difficult to verify."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why does placing nested loops inside a dedicated helper function and calling ",e.jsx("code",{children:"return foundValue;"})," often eliminate the need for both ",e.jsx("code",{children:"goto"})," and boolean status flags? How does function extraction improve modularity?"]})]}),e.jsx("section",{children:e.jsx(s,{title:"Module 001_003 Topic 3 FAQs: Loop Control Jumps",questions:g})}),e.jsx("section",{children:e.jsx(n,{content:y,title:"Module 001_003 Topic 3 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_003_topic3_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Use 'break' to stop wasting CPU cycles once a search condition is met, and use 'continue' to filter unwanted records cleanly! Keep your jump mechanics simple and clean! — Sukanta Hui"})})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),w=`/**
 * ============================================================================
 * Program: NestedLoopsPatternsDemo.c
 * Module: 001_003 - Control Flow: Branching, Decision Making & Loops
 * Topic 4: Building nested loop algorithms: matrix indexing, primes, pyramid patterns
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

int main(void) {
    printf("===================================================================\\n");
    printf("     NESTED LOOPS & PATTERN ALGORITHMS - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* 1. Multiplication Table Grid (Matrix Coordinate Layout) */
    printf("--- [1] 5x5 Multiplication Table Matrix Grid ---\\n");
    for (int row = 1; row <= 5; row++) {
        for (int col = 1; col <= 5; col++) {
            printf("%4d", row * col);
        }
        printf("\\n");
    }

    /* 2. Right-Angled Number Triangle Pattern */
    printf("\\n--- [2] Right-Angled Number Triangle Pattern ---\\n");
    int rows = 5;
    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\\n");
    }

    /* 3. Centered Equilateral Star Pyramid */
    printf("\\n--- [3] Centered Equilateral Star Pyramid ---\\n");
    for (int i = 1; i <= rows; i++) {
        /* Print leading alignment spaces */
        for (int space = 1; space <= rows - i; space++) {
            printf(" ");
        }
        /* Print odd sequence of stars (2*i - 1) */
        for (int star = 1; star <= (2 * i - 1); star++) {
            printf("*");
        }
        printf("\\n");
    }

    /* 4. Optimized Prime Number Search up to N (Nested Verification) */
    printf("\\n--- [4] Prime Numbers up to 30 (Optimized sqrt(N) Check) ---\\n");
    printf("Primes: ");
    for (int num = 2; num <= 30; num++) {
        bool isPrime = true;
        for (int d = 2; d * d <= num; d++) {
            if (num % d == 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            printf("%d ", num);
        }
    }
    printf("\\n===================================================================\\n");

    return 0;
}
`,N=[{question:"What is a nested loop in C?",shortAnswer:"A loop placed completely inside the body of another loop.",explanation:"For every single iteration of the outer loop, the inner loop executes through all its iterations from start to finish.",hint:"Loops inside loops.",level:"basic"},{question:"How do you calculate the total number of iterations in a nested loop?",shortAnswer:"Multiply the number of outer loop iterations by the number of inner loop iterations (Outer_N * Inner_M).",explanation:"If the outer loop runs 5 times and the inner loop runs 10 times, the inner body executes 5 * 10 = 50 times.",hint:"Product of iteration counts.",level:"basic"},{question:"What is the time complexity of two nested loops each running N times?",shortAnswer:"O(N^2) quadratic time complexity.",explanation:"As N doubles, execution time quadruples (N * N = N^2).",hint:"O(N^2) quadratic complexity.",level:"basic"},{question:"How does the 'Hour Hand and Minute Hand of a Clock' analogy explain nested loops?",shortAnswer:"The outer loop is like the hour hand (moves 1 step); the inner loop is like the minute hand (must complete a full 60-minute circle before the hour hand moves again).",explanation:"Visualizes the hierarchy where the inner loop fully resets and runs to completion on every outer tick.",hint:"Minute hand spins full circle for every single tick of the hour hand.",level:"basic"},{question:"How are nested loops used to traverse a 2D matrix in row-major order?",shortAnswer:"Outer loop iterates rows (`row = 0; row < rows; row++`); inner loop iterates columns (`col = 0; col < cols; col++`), accessing `matrix[row][col]`.",explanation:"Standard matrix traversal matching physical memory layout in C.",hint:"Outer loop: row index; Inner loop: column index.",level:"basic",codeExample:`for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
        printf("%d ", matrix[r][c]);
    }
    printf("\\n");
}`},{question:"How do you print a right-angled triangle pattern of stars using nested loops?",shortAnswer:"Outer loop controls rows (`i = 1 to N`); inner loop prints stars from `1` to `i` (`j = 1 to i`).",explanation:"Row 1 prints 1 star; row 2 prints 2 stars; row N prints N stars.",hint:"Inner loop bounds depend on outer loop variable i.",level:"basic",codeExample:`for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++) printf("* ");
    printf("\\n");
}`},{question:"How do you print a centered equilateral pyramid of stars?",shortAnswer:"For each row `i`: first loop prints `(N - i)` spaces; second loop prints `(2 * i - 1)` stars; then print a newline.",explanation:"Leading spaces ensure symmetrical alignment; `2*i - 1` generates the odd sequence (1, 3, 5, 7, 9) of stars.",hint:"Spaces = (N - i), Stars = (2 * i - 1).",level:"intermediate"},{question:"How do you optimize Prime Number detection from O(N) to O(sqrt(N))?",shortAnswer:"Test divisors only up to `d * d <= num` (or `d <= sqrt(num)`) instead of testing all numbers up to `num - 1`.",explanation:"If a number N has a factor larger than sqrt(N), it must have a corresponding factor smaller than sqrt(N). If no divisor is found up to sqrt(N), N is prime.",hint:"Test divisors up to d * d <= num.",level:"intermediate",codeExample:`bool isPrime = (num >= 2);
for (int d = 2; d * d <= num; d++) {
    if (num % d == 0) { isPrime = false; break; }
}`},{question:"What is Floyd's Triangle and how is it constructed?",shortAnswer:"A right-angled triangle of consecutive natural numbers (1; 2 3; 4 5 6; 7 8 9 10...).",explanation:'Maintain a running counter variable that increments on every inner loop print: `printf("%d ", count++)`.',hint:"Running incremented counter in right-angled loop.",level:"basic",codeExample:`int count = 1;
for (int i = 1; i <= rows; i++) {
    for (int j = 1; j <= i; j++) printf("%d ", count++);
    printf("\\n");
}`},{question:"What is Pascal's Triangle in C pattern programming?",shortAnswer:"A triangular array of binomial coefficients where each number is the sum of the two numbers directly above it.",explanation:"Values are computed using combination formula `C(n, r) = n! / (r! * (n-r)!)` or iteratively with `val = val * (i - j) / j`.",hint:"Binomial coefficient triangle.",level:"intermediate"},{question:"What happens if you accidentally use the same loop counter variable `i` for both outer and inner loops?",shortAnswer:"The inner loop overwrites the outer loop's counter, corrupting the iteration progression and causing infinite loops or incorrect terminations.",explanation:"Always use distinct variable names (e.g. `i` for outer, `j` for inner, `k` for 3rd layer).",hint:"Variable name collision bug.",level:"basic",codeExample:`// BUG:
// for (int i=0; i<5; i++) { for (int i=0; i<5; i++) ... }
// FIX:
for (int i = 0; i < 5; i++) { for (int j = 0; j < 5; j++) ... }`},{question:"How do you print an Inverted Star Pyramid?",shortAnswer:"Run outer loop in reverse from `N` down to `1`: inner loop prints `(N - i)` spaces and `(2 * i - 1)` stars.",explanation:"Reverses the row expansion order.",hint:"Outer loop decreases: for (int i = n; i >= 1; i--).",level:"basic"},{question:"How do you print a Diamond Star Pattern?",shortAnswer:"Combine an upper centered equilateral pyramid (1 to N) with a lower inverted pyramid (N-1 down to 1).",explanation:"Two sequential nested loop sections form the upper and lower halves of the diamond.",hint:"Upper pyramid + Lower inverted pyramid.",level:"intermediate"},{question:"What is a Hollow Square Star Pattern and how is it coded?",shortAnswer:"Print `*` if on a boundary (`r == 1 || r == n || c == 1 || c == n`), otherwise print a blank space ` `.",explanation:"Conditional boundary check inside the inner loop.",hint:"Border coordinate condition check.",level:"basic"},{question:"What is Cache Locality and why does looping rows in the outer loop matter for 2D arrays?",shortAnswer:"C stores 2D arrays in Row-Major order. Accessing `matrix[row][col]` provides spatial cache locality, running up to 10x faster than column-major `matrix[col][row]`.",explanation:"Row traversal accesses contiguous RAM addresses loaded into CPU cache lines.",hint:"Spatial cache hits via row-major iteration.",level:"advanced"},{question:"How do you check if a number is an Armstrong Number using loops?",shortAnswer:"Count total digits `k`; then peel each digit and sum `digit^k`; check if `sum == originalNumber`.",explanation:"For example, 153 = 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.",hint:"Sum of powers of digits equals original number.",level:"intermediate"},{question:"How do you print an Alternating 0-1 Binary Triangle (e.g. 1; 0 1; 1 0 1...)?",shortAnswer:"If `(row + col) % 2 == 0` print `1`, else print `0`.",explanation:"The parity of the sum of coordinates alternates checkerboard-style across rows and columns.",hint:"(row + col) % 2 parity rule.",level:"basic"},{question:"How do you find the Transpose of a matrix using nested loops?",shortAnswer:"Set `transpose[col][row] = original[row][col]` for all row and column indices.",explanation:"Swaps row and column indices to reflect the matrix across its main diagonal.",hint:"Swap row and column indices.",level:"basic"},{question:"What is the time complexity of Matrix Multiplication of two N x N matrices?",shortAnswer:"O(N^3) cubic time complexity using 3 nested loops.",explanation:"Outer loop: row of A; middle loop: col of B; inner loop: dot product accumulation over K.",hint:"3 nested loops yield O(N^3).",level:"intermediate"},{question:"How many loop layers should you generally avoid exceeding in clean code?",shortAnswer:"Avoid exceeding 3 nested loop levels (O(N^3)). Deeper nesting should be refactored into helper functions or optimized algorithms.",explanation:"Deep nesting creates performance bottlenecks and cognitive complexity.",hint:"Limit nesting to 3 levels max.",level:"intermediate"},{question:"How do you print a Butterfly Star Pattern?",shortAnswer:"Divide into two halves; for each row print left stars, center spacing, and right stars.",explanation:"Combines left-aligned and right-aligned mirrored triangles.",hint:"Mirrored left and right triangles with center gap.",level:"intermediate"},{question:"How do you find all Prime Factors of a number using nested loops?",shortAnswer:"Outer loop checks divisor `d` starting from 2; inner `while (num % d == 0)` prints `d` and divides `num /= d`.",explanation:"Repeated division by prime candidates strips factors completely.",hint:"While divisible by d, print and divide.",level:"intermediate"},{question:"What is the Sieve of Eratosthenes algorithm and how does it optimize finding primes up to N?",shortAnswer:"Initializes a boolean array and iteratively marks multiples of each prime starting from `p*p` as composite in O(N log log N) time.",explanation:"Far faster than testing each number individually with trial division.",hint:"Array-based composite marking in O(N log log N).",level:"advanced"},{question:"How do you calculate the Trace (sum of main diagonal elements) of a square matrix?",shortAnswer:"Use a single loop: `trace += matrix[i][i]` for `i` from `0` to `N-1`.",explanation:"Main diagonal elements share identical row and column indices, requiring only O(N) time without nested loops.",hint:"Single loop over matrix[i][i].",level:"basic"},{question:'Why is printing a newline `printf("\\n")` placed after the inner loop in pattern printing?',shortAnswer:"Because the inner loop prints all columns of the current row horizontally; the newline terminates the row and moves the cursor to the next line.",explanation:"Separates distinct rows visually.",hint:"Advances output to next row line.",level:"basic"}],v=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_003: Control Flow: Branching, Decision Making & Loops
Topic 4: Building Nested Loop Algorithms: Matrix Grids, Primes & Patterns
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: How does a Nested Loop work? (The Clock Hands Analogy)
A: Think of an analog clock:
   - Outer loop (i) = Hour hand (slow).
   - Inner loop (j) = Minute hand (fast).
   For EVERY single hour tick (i = 1), the minute hand MUST complete all 60
   minutes (j = 1 to 60) before the hour hand can move to 2!

2. PATTERN PRINTING 3-STEP MASTER BLUEPRINT:
--------------------------------------------------------------------------------
Every pattern in C is solved with these 3 questions:
1. "How many total lines/rows?" -> Outer loop (for i = 1 to N)
2. "For each row, what prints across columns?" -> Inner loop(s)
   - Symmetrical spaces? -> for space = 1 to (N - i)
   - Stars or numbers?   -> for star = 1 to (2*i - 1)
3. "Did I remember the newline?" -> printf("\\n") after the inner loop!

3. OPTIMIZED PRIME NUMBER CHECK UP TO sqrt(N):
--------------------------------------------------------------------------------
Testing all numbers up to N takes O(N) time.
Testing up to d * d <= N takes O(sqrt(N)) time!
For N = 1,000,000, sqrt(N) is only 1,000 checks (1000x faster)!

bool isPrime = (num >= 2);
for (int d = 2; d * d <= num; d++) {
    if (num % d == 0) { isPrime = false; break; }
}

4. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. NEVER use the same variable 'i' for both outer and inner loops!
2. Always iterate 2D arrays row-by-row (row-major) for maximum CPU cache speed!
3. Trace your row-column (i, j) coordinate grid on paper before writing code!
================================================================================
`;function k(){return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_003 · Topic 4"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Nested Loops & Pattern Algorithms"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Building Nested Loop Algorithms: Matrix Indexing, Primes & Pyramid Patterns"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Master 2D coordinate spaces and nested iteration complexity in C. Learn the mathematics of star and number pyramids, 2D matrix transformations, and optimized $\\mathcal{O}(\\sqrt{N})$ prime number search engines."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-900 border-2 border-purple-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 text-xl border border-purple-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-purple-200 tracking-tight",children:"Teacher's Corner: The Clock Hands & Pattern Blueprint"}),e.jsx("p",{className:"text-xs text-purple-300/80",children:"Visualizing nested loops intuitively with Sukanta Hui (Coder & AccoTax)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🕰️"})," Step 1: The Clock Hands Analogy"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Imagine looking at a wall clock in our Barrackpore computer center:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-sky-300 font-bold block text-sm",children:"Outer Loop (The Slow Hour Hand):"}),e.jsxs("p",{className:"text-slate-300",children:["Controls the ",e.jsx("strong",{children:"current row"}),". It only moves ",e.jsx("strong",{children:"1 step forward"})," (from Row 1 to Row 2) after the inner loop has completed all its work!"]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-purple-500/30 space-y-2",children:[e.jsx("span",{className:"text-purple-300 font-bold block text-sm",children:"Inner Loop (The Fast Minute Hand):"}),e.jsxs("p",{className:"text-slate-300",children:["Controls the ",e.jsx("strong",{children:"columns on this row"}),". For every single hour, it must spin a full 60-minute circle from start to finish before letting the hour hand tick!"]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Step 2: Sukanta's 3-Question Pattern Blueprint"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Any pattern (pyramids, triangles, diamonds) can be solved by answering 3 simple questions:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-amber-400 font-bold block",children:"1. Total Rows?"}),e.jsxs("p",{className:"text-slate-300",children:["Creates the outer loop: ",e.jsx("code",{children:"for (int i = 1; i <= N; i++)"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-sky-400 font-bold block",children:"2. What Prints Across?"}),e.jsxs("p",{className:"text-slate-300",children:["Inner loops for spaces ",e.jsx("code",{children:"(N - i)"})," & stars ",e.jsx("code",{children:"(2*i - 1)"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"3. Newline at Row End?"}),e.jsxs("p",{className:"text-slate-300",children:["Always place ",e.jsx("code",{children:'printf("\\n");'})," right after the inner loops!"]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Step 3: Why $\\sqrt{N}$ Prime Checking is 1000x Faster"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"If a number like $100$ has factors, they always pair up ($2 \\times 50$, $4 \\times 25$, $10 \\times 10$). If you don't find any divisor up to $\\sqrt{100} = 10$, you are mathematically guaranteed that no divisor exists above 10!"}),e.jsxs("div",{className:"p-3 bg-emerald-950/30 rounded-xl border border-emerald-800/40 text-xs text-emerald-200",children:["For $N = 1,000,000$, standard trial division takes 1,000,000 tests. With ",e.jsx("code",{children:"d * d <= num"}),", it takes only ",e.jsx("strong",{children:"1,000 tests"}),"—a 1000x CPU speedup!"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Master 4 classic nested loop algorithmic patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Floyd's Triangle"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"Running Counter"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Prints consecutive natural numbers in a triangle (1; 2 3; 4 5 6; 7 8 9 10)."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int count = 1, rows = 4;

for (int i = 1; i <= rows; i++) {
    for (int j = 1; j <= i; j++) {
        printf("%3d", count++);
    }
    printf("\\n");
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Symmetrical Diamond"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"Dual Pyramid"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Combines an upper standard pyramid with a lower inverted pyramid."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int n = 4;
// Upper Pyramid
for (int i = 1; i <= n; i++) {
    for (int s = 1; s <= n - i; s++) printf(" ");
    for (int k = 1; k <= 2*i - 1; k++) printf("*");
    printf("\\n");
}
// Lower Inverted Pyramid
for (int i = n - 1; i >= 1; i--) {
    for (int s = 1; s <= n - i; s++) printf(" ");
    for (int k = 1; k <= 2*i - 1; k++) printf("*");
    printf("\\n");
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: 2D Matrix Transpose"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"Coordinate Swapping"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Reflects matrix elements across the main diagonal: $B[c][r] = A[r][c]$."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int A[2][3] = {{1, 2, 3}, {4, 5, 6}};
int B[3][2];

for (int r = 0; r < 2; r++) {
    for (int c = 0; c < 3; c++) {
        B[c][r] = A[r][c];
    }
}
// Matrix B is now 3x2 with transposed rows and columns`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: 0-1 Checkerboard Triangle"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Coordinate Parity"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Prints alternating 1s and 0s based on whether $(row + col)$ is even or odd."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int rows = 4;
for (int i = 1; i <= rows; i++) {
    for (int j = 1; j <= i; j++) {
        if ((i + j) % 2 == 0) printf("1 ");
        else printf("0 ");
    }
    printf("\\n");
}`})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Nested Loop Time Complexity & Cache Locality"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["Nested loops multiply execution counts ($\\mathcal{O}(N \\times M)$). In systems programming, accessing 2D arrays row-by-row (",e.jsx("code",{children:"matrix[row][col]"}),") provides superior CPU cache line utilization compared to column-major jumps because C stores 2D matrices contiguously in Row-Major order."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2 mt-4",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Context (Barrackpore Systems Lab):"}),e.jsxs("p",{children:["When ",e.jsx("strong",{children:"Tuhina"})," and ",e.jsx("strong",{children:"Swadeep"})," generated prime numbers up to 100,000, their program took 4 seconds with basic division up to $N$. When ",e.jsx("strong",{children:"Sukanta Hui"})," upgraded their condition to ",e.jsx("code",{children:"d * d <= num"}),", it completed in under 4 milliseconds!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: 2D Matrix Row-Column Coordinate Traversal"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"2D Iteration Space: Outer Row Loop (i) vs Inner Column Loop (j)"}),e.jsxs("g",{transform:"translate(160, 65)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"40",rx:"6",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"90",y:"25",textAnchor:"middle",fill:"#38bdf8",className:"font-mono text-xs font-bold",children:"[0,0]  [0,1]  [0,2]"}),e.jsx("text",{x:"-40",y:"25",fill:"#94a3b8",className:"font-mono text-xs",children:"i = 0 →"}),e.jsx("rect",{x:"0",y:"55",width:"180",height:"40",rx:"6",fill:"#1e293b",stroke:"#a78bfa",strokeWidth:"1.5"}),e.jsx("text",{x:"90",y:"80",textAnchor:"middle",fill:"#a78bfa",className:"font-mono text-xs font-bold",children:"[1,0]  [1,1]  [1,2]"}),e.jsx("text",{x:"-40",y:"80",fill:"#94a3b8",className:"font-mono text-xs",children:"i = 1 →"}),e.jsx("rect",{x:"0",y:"110",width:"180",height:"40",rx:"6",fill:"#1e293b",stroke:"#34d399",strokeWidth:"1.5"}),e.jsx("text",{x:"90",y:"135",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs font-bold",children:"[2,0]  [2,1]  [2,2]"}),e.jsx("text",{x:"-40",y:"135",fill:"#94a3b8",className:"font-mono text-xs",children:"i = 2 →"})]}),e.jsxs("g",{transform:"translate(480, 75)",className:"transition-transform duration-300 hover:scale-105",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"130",rx:"12",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"30",textAnchor:"middle",fill:"#f59e0b",className:"font-bold text-sm",children:"Iteration Multiplier Principle"}),e.jsx("text",{x:"20",y:"60",fill:"#e2e8f0",className:"text-xs",children:"Outer Loop: Runs N times (e.g. 3 rows)"}),e.jsx("text",{x:"20",y:"85",fill:"#e2e8f0",className:"text-xs",children:"Inner Loop: Runs M times per row (e.g. 3 cols)"}),e.jsx("text",{x:"20",y:"110",fill:"#34d399",className:"text-xs font-bold font-mono",children:"Total Inner Cycles: N * M = 9 total executions"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Deep Technical Breakdown: Nested Loop Computational Patterns"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Algorithm Pattern"}),e.jsx("th",{className:"p-3",children:"Inner Loop Condition"}),e.jsx("th",{className:"p-3",children:"Time Complexity"}),e.jsx("th",{className:"p-3",children:"Core Application"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 bg-slate-900/40 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-sky-300",children:"Right-Angled Triangle"}),e.jsx("td",{className:"p-3 font-mono",children:e.jsx("code",{children:"j <= i"})}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"O(N^2 / 2) → O(N^2)"}),e.jsx("td",{className:"p-3",children:"Pattern generation, lower triangular matrices"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-amber-300",children:"Full 2D Matrix Grid"}),e.jsx("td",{className:"p-3 font-mono",children:e.jsx("code",{children:"col < totalCols"})}),e.jsx("td",{className:"p-3 font-mono text-amber-400",children:"O(Rows * Cols)"}),e.jsx("td",{className:"p-3",children:"Image pixel filtering, matrix arithmetic"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-purple-300",children:"Optimized Prime Search"}),e.jsx("td",{className:"p-3 font-mono",children:e.jsx("code",{children:"d * d <= num"})}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"O(N * sqrt(N))"}),e.jsx("td",{className:"p-3",children:"Cryptographic key generation, prime ranges"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-mono font-bold text-rose-300",children:"Matrix Multiplication"}),e.jsx("td",{className:"p-3 font-mono",children:"3 nested loops (i, j, k)"}),e.jsx("td",{className:"p-3 font-mono text-rose-400",children:"O(N^3) Cubic"}),e.jsx("td",{className:"p-3",children:"3D Graphics transformations, neural network layers"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Nested Loop Algorithms in Action"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"NestedLoopsPatternsDemo.c"}),") demonstrates a 2D multiplication table grid, right-angled number triangle, centered equilateral star pyramid, and optimized prime search up to 30."]}),e.jsx(t,{fileModule:w,title:"NestedLoopsPatternsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     NESTED LOOPS & PATTERN ALGORITHMS - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] 5x5 Multiplication Table Matrix Grid ---
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
   4   8  12  16  20
   5  10  15  20  25

--- [2] Right-Angled Number Triangle Pattern ---
1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 

--- [3] Centered Equilateral Star Pyramid ---
    *
   ***
  *****
 *******
*********

--- [4] Prime Numbers up to 30 (Optimized sqrt(N) Check) ---
Primes: 2 3 5 7 11 13 17 19 23 29 
===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Variable Collision:"})," Using ",e.jsx("code",{children:"i"})," for both outer and inner loops corrupts the counter and creates infinite loops. Always use distinct variables (",e.jsx("code",{children:"i"}),", ",e.jsx("code",{children:"j"}),", ",e.jsx("code",{children:"k"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the Newline:"})," Omitting ",e.jsx("code",{children:'printf("\\n");'})," after the inner loop prints all pattern elements on a single continuous horizontal line!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Unoptimized Prime Checking:"})," Testing divisors all the way to $N-1$ instead of $\\sqrt{N}$ wastes massive CPU time on large numbers."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"How would you modify the centered pyramid pattern to print a hollow pyramid where only the boundary stars and the base stars are printed? What conditional expression determines if $(row, col)$ lies on a boundary?"})]}),e.jsx("section",{children:e.jsx(s,{title:"Module 001_003 Topic 4 FAQs: Nested Loops & Patterns",questions:N})}),e.jsx("section",{children:e.jsx(n,{content:v,title:"Module 001_003 Topic 4 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_003_topic4_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Always draft your pattern coordinate grid (i for row, j for column) on a notebook before touching the keyboard! Clear mental coordinate mapping makes pattern coding easy! — Sukanta Hui"})})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{S as T,E as a,L as b,I as c,O as d};
