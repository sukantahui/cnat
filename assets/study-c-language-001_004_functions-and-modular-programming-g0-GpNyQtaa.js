import{j as e}from"./vendor-react-core-ChRuzK86.js";import{C as t}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as a,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**
 * ============================================================================
 * Program: FunctionPrototypesDemo.c
 * Module: 001_004 - Functions & Modular Programming
 * Topic 0: Modular Design: Declarations (Prototypes), Definitions & Invocation
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

/* ============================================================================
 * STEP 1: FUNCTION DECLARATIONS (PROTOTYPES)
 * Tells the compiler the function name, return type, and parameter list before main()
 * ============================================================================ */
void printModuleBanner(const char *moduleTitle);
double calculateCircleArea(double radius);
int findMaxInteger(int a, int b);
bool isEvenNumber(int value);
void printExecutionSummary(int totalRuns);

/* ============================================================================
 * MAIN FUNCTION: Execution Entry Point & Invoker
 * ============================================================================ */
int main(void) {
    printModuleBanner("C FUNCTION PROTOTYPES & MODULAR ARCHITECTURE");

    /* 1. Value Returning Function Invocation */
    double r = 7.0;
    double area = calculateCircleArea(r);
    printf("1. Circle Area Calculation:\\n");
    printf("   Radius = %.2f units -> Calculated Area = %.4f sq units\\n\\n", r, area);

    /* 2. Multiple Parameter Function Invocation */
    int num1 = 145, num2 = 280;
    int maxVal = findMaxInteger(num1, num2);
    printf("2. Maximum Integer Comparison:\\n");
    printf("   Inputs: %d, %d -> Maximum = %d\\n\\n", num1, num2, maxVal);

    /* 3. Boolean Predicate Function Invocation */
    int testVal = 42;
    printf("3. Even Number Predicate Test:\\n");
    printf("   Number %d is %s\\n\\n", testVal, isEvenNumber(testVal) ? "EVEN" : "ODD");

    /* 4. Void Function Invocation */
    printExecutionSummary(3);

    printf("===================================================================\\n");
    return 0;
}

/* ============================================================================
 * STEP 2: FUNCTION DEFINITIONS (IMPLEMENTATION)
 * The actual body containing executable statements
 * ============================================================================ */

void printModuleBanner(const char *moduleTitle) {
    printf("===================================================================\\n");
    printf("     %s\\n", moduleTitle);
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");
}

double calculateCircleArea(double radius) {
    const double PI = 3.141592653589793;
    return PI * radius * radius;
}

int findMaxInteger(int a, int b) {
    return (a > b) ? a : b;
}

bool isEvenNumber(int value) {
    return (value % 2 == 0);
}

void printExecutionSummary(int totalRuns) {
    printf("--- Execution Summary ---\\n");
    printf("All %d modular subroutines invoked and executed cleanly.\\n", totalRuns);
}
`,r=[{question:"What is a Function in C, and why is modular design essential?",shortAnswer:"A self-contained block of reusable code designed to perform a specific subtask. Modular design breaks large monolithic codebases into small, testable, maintainable, and reusable units.",explanation:"Without functions, software would consist of thousands of repetitive, duplicate lines inside `main()`, making debugging and maintenance impossible.",hint:"Reusable isolated code blocks.",level:"basic"},{question:"What is the difference between a Function Declaration (Prototype) and a Function Definition?",shortAnswer:"A Declaration (Prototype) tells the compiler the function's name, return type, and parameters before usage (ends with a semicolon); a Definition contains the actual executable code body enclosed in `{}`.",explanation:"Prototypes enable one-pass compilers to validate parameter types and return types when functions are defined below `main()`.",hint:"Signature with semicolon vs complete body with braces.",level:"basic",codeExample:`// Prototype:
double computeTax(double amount);

// Definition:
double computeTax(double amount) {
    return amount * 0.18;
}`},{question:"What happens if you invoke a function before its declaration in C99 / C11?",shortAnswer:"In modern C (C99+), invoking an undeclared function triggers a compiler error (`error: implicit declaration of function`); in legacy C89, it assumed an implicit return type of `int`.",explanation:"Always provide function prototypes before `main()` or in header files (`.h`).",hint:"Implicit declaration error in modern C.",level:"intermediate"},{question:"What is the anatomy of a C Function Signature?",shortAnswer:"`return_type function_name(parameter_type param1, parameter_type param2, ...)`",explanation:"Specifies return data type (`int`, `double`, `void`, pointer), identifier name, and formal parameter list.",hint:"return_type name(parameter_list)",level:"basic"},{question:"What is a `void` return type in C?",shortAnswer:"A return type indicating that the function does not return any value back to the caller.",explanation:"Used for action-oriented routines like printing banners, rendering graphics, or logging messages.",hint:"Returns nothing.",level:"basic",codeExample:`void printGreeting(const char *name) {
    printf("Welcome, %s!\\n", name);
}`},{question:"What is the difference between Formal Parameters and Actual Arguments?",shortAnswer:`- Formal Parameters: Variable placeholders declared in the function definition/signature.
- Actual Arguments: Real values, variables, or expressions passed into the function at invocation time.`,explanation:"In `int sum(int x, int y)`, `x` and `y` are formal parameters; in `sum(10, 20)`, `10` and `20` are actual arguments.",hint:"Definition variables vs caller values.",level:"basic"},{question:"What does the `return` statement do in a C function?",shortAnswer:"It immediately terminates execution of the active function, passes the computed result back to the caller, and transfers CPU control back to the call site.",explanation:"Any code written after a `return` statement in the same execution branch becomes unreachable dead code.",hint:"Yields value and terminates function execution.",level:"basic"},{question:"Can a function have multiple `return` statements?",shortAnswer:"Yes! A function can have multiple `return` statements across different conditional branches (such as guard clauses or `if-else` trees).",explanation:"Execution exits as soon as the first matching `return` statement is encountered.",hint:"Multiple returns across conditional branches.",level:"basic",codeExample:`int getAbsolute(int n) {
    if (n < 0) return -n;
    return n;
}`},{question:"What is a Stack Frame (Activation Record)?",shortAnswer:"A block of memory pushed onto the CPU Call Stack whenever a function is called, containing local variables, parameters, saved registers, and the return instruction address.",explanation:"When the function returns, its stack frame is popped, reclaiming its memory automatically.",hint:"Memory chunk allocated on call stack for function execution.",level:"intermediate"},{question:"What is the significance of `void` in `int main(void)` vs `int main()` in C?",shortAnswer:"In C, `(void)` explicitly states that the function accepts zero arguments; empty parentheses `()` in C means the function can take an unverified, unspecified number of arguments!",explanation:"Always use `int main(void)` or `int main(int argc, char *argv[])` for strict type safety in ANSI C.",hint:"Explicit zero arguments vs unspecified arguments.",level:"intermediate"},{question:"How do you declare a function that takes no arguments?",shortAnswer:"`return_type function_name(void);`",explanation:"The `void` keyword inside parameter parentheses enforces zero parameters.",hint:"Use (void) in parameter list.",level:"basic"},{question:"What is Function Inlining (`inline` keyword in C99)?",shortAnswer:"A hint to the compiler to replace function calls directly with the function's body code, eliminating function call overhead (stack frame push/pop) for small, performance-critical routines.",explanation:"Trades a slight increase in binary code size for faster execution speed.",hint:"Replaces call site with body to eliminate overhead.",level:"intermediate",codeExample:`inline int square(int x) {
    return x * x;
}`},{question:"What is Dead Code / Unreachable Code in a function?",shortAnswer:"Statements placed immediately after an unconditional `return`, `exit()`, or infinite loop that will never be executed by the CPU.",explanation:"Compilers with `-Wunreachable-code` or `-Wall` flag warnings for unreachable statements.",hint:"Statements that can never be executed.",level:"basic"},{question:"Can a function in C return multiple values directly via `return`?",shortAnswer:"No, a C function can only return a single value via `return`; however, it can return multiple values by returning a `struct` or by accepting pointer out-parameters.",explanation:"Pass memory addresses (`&var1, &var2`) to populate multiple outputs.",hint:"Single return value; use pointers or structs for multiple.",level:"intermediate"},{question:"What is a Predicate Function in C?",shortAnswer:"A function that returns a boolean condition (`bool`, `1` for true, `0` for false) to test whether input values satisfy a specific property (e.g. `isPrime(n)`, `isEven(n)`).",explanation:"Used extensively inside `if` conditions and loop invariants.",hint:"Boolean testing function.",level:"basic"},{question:"Why should parameter names in function prototypes match those in the definition?",shortAnswer:"While the compiler only requires data types in prototypes (e.g. `double calculate(double, double);`), matching descriptive parameter names enhances code readability and developer documentation.",explanation:"Named parameters make header files self-documenting for API consumers.",hint:"Enhances self-documenting code clarity.",level:"basic"},{question:"What is a Variadic Function in C?",shortAnswer:"A function that accepts a variable number of arguments (e.g. `printf(const char *format, ...)`), managed using `<stdarg.h>` (`va_list`, `va_start`, `va_arg`, `va_end`).",explanation:"Allows passing an arbitrary number of parameters based on a format string or count argument.",hint:"Functions with ellipsis (...) like printf.",level:"advanced"},{question:"What is the Return Address in a call stack frame?",shortAnswer:"The memory address of the next machine instruction in the caller function that the CPU must jump back to after the callee function finishes executing.",explanation:"Pushed to stack before jumping to function address; popped into CPU program counter (`PC`) on `return`.",hint:"Instruction pointer where caller resumes.",level:"intermediate"},{question:"What is the 'Single Responsibility Principle' (SRP) in modular C design?",shortAnswer:"A design rule stating that each function should do exactly one well-defined job, and do it completely and reliably.",explanation:"Functions that attempt to read input, calculate taxes, print reports, and send network packets all in one are unmaintainable.",hint:"Each function performs exactly one specific task.",level:"basic"},{question:"What is the difference between a Library Function and a User-Defined Function?",shortAnswer:"- Library Functions: Pre-compiled, standardized routines provided by the C Standard Library (e.g. `printf`, `sqrt`, `strlen`).\n- User-Defined Functions: Custom routines written by the programmer to solve domain-specific problems.",explanation:"Library headers provide standard prototypes, while linkers bind pre-compiled implementations.",hint:"Standard C library vs custom programmer functions.",level:"basic"},{question:"What happens if a non-void function reaches the end of its body without a `return` statement?",shortAnswer:"It invokes Undefined Behavior (UB); the caller receives random garbage leftover in the CPU return register (`EAX`/`RAX`).",explanation:"Exception: `main()` in C99+ implicitly returns 0 if reaching the closing brace.",hint:"Undefined behavior yielding garbage return values.",level:"intermediate"},{question:"What is the role of Header Files (`.h`) in modular C programming?",shortAnswer:"Header files contain shared function prototypes, macro constants, typedefs, and struct declarations, allowing multiple `.c` implementation files to share interfaces safely.",explanation:'Included via `#include "my_module.h"`.',hint:"Interface contract files containing declarations.",level:"intermediate"},{question:"What is Forward Declaration in C?",shortAnswer:"Declaring a function or type signature before its complete definition to allow calling code or recursive mutual calls to compile without errors.",explanation:"Crucial when two functions call each other mutually (`A()` calls `B()` and `B()` calls `A()`).",hint:"Declaring function ahead of time for mutual recursion.",level:"intermediate"},{question:"What is the maximum number of arguments a function in C can accept?",shortAnswer:"The C99 standard mandates that compilers must support at least 127 arguments in a single function call, though good software design rarely exceeds 4 to 6 arguments.",explanation:"If a function needs more than 5 arguments, bundle them into a meaningful `struct`.",hint:"At least 127 by C99 standard; keep under 5 in practice.",level:"intermediate"},{question:"Why does Sukanta Hui teach the 'Recipe vs Cooking' analogy for functions?",shortAnswer:"A function prototype is like the recipe card index (name, ingredients, cooking time), the function definition is the actual cooking instructions, and function invocation is serving the cooked dish!",explanation:"Provides instant intuition for beginners distinguishing declarations, definitions, and function calls.",hint:"Recipe index, cooking instructions, serving the meal.",level:"basic"}],o=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_004: Functions & Modular Programming
Topic 0: Modular Design: Function Declarations (Prototypes), Definitions & Invocation
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: Why do we need functions and prototypes in C?
A: Imagine writing a 5,000-line book with NO chapters, NO headings, and everything
   jammed onto one giant continuous page. It would be impossible to read or edit!
   Functions are the "Chapters" of your software.

THE 3-STEP FUNCTION LIFECYCLE:
  1. Declaration (Prototype) : The Recipe Card (Tells compiler name, inputs, output)
  2. Definition (Body)       : The Kitchen Cooking (The actual executable instructions)
  3. Invocation (Call)       : Serving the Dish (Executing the subroutine when needed)

2. SYNTAX ANATOMY OF A C FUNCTION:
--------------------------------------------------------------------------------
// 1. Prototype (Above main, ends with a semicolon):
double calculateTax(double grossSalary, double taxRate);

// 2. Invocation (Inside main):
double finalTax = calculateTax(65000.0, 0.18);

// 3. Definition (Below main):
double calculateTax(double grossSalary, double taxRate) {
    return grossSalary * taxRate;
}

3. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. Always write prototypes before main() to prevent implicit declaration bugs!
2. Follow Single Responsibility Principle (SRP): 1 function = 1 specific job!
3. If a function accepts no arguments, write (void) explicitly, not ()!
4. Any code written after return in the same block is UNREACHABLE dead code!
================================================================================
`;function l(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_004 · Topic 0"}),e.jsx("span",{className:"bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Modular Decomposition & Prototypes"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Modular Design: Function Declarations (Prototypes), Definitions & Invocation"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Master the architecture of modular C programs. Learn the 3-step function lifecycle (declaration, definition, invocation), signature anatomy, return mechanisms, and how the CPU manages call stack execution."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: Why Functions are the Building Blocks of Software"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"A conversational classroom breakdown by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🍳"})," Step 1: The Master Chef & Recipe Index Analogy"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["In our Barrackpore lab, students often ask: ",e.jsxs("em",{children:[`"Sir, why can't we write our entire 2,000 lines of code inside `,e.jsx("code",{children:"main()"}),'?"']})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Imagine a restaurant kitchen where the head chef tries to bake bread, grill steaks, fry potatoes, wash dishes, and serve guests all at the same time on one counter! The kitchen would instantly collapse in chaos!"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-sky-500/30 space-y-1",children:[e.jsx("span",{className:"text-sky-300 font-bold block",children:"1. Function Prototype:"}),e.jsxs("span",{className:"text-slate-300",children:["The ",e.jsx("strong",{children:"Menu Card"})," (Lists the dish name, required ingredients, and calorie count)."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-1",children:[e.jsx("span",{className:"text-emerald-300 font-bold block",children:"2. Function Definition:"}),e.jsxs("span",{className:"text-slate-300",children:["The ",e.jsx("strong",{children:"Chef's Secret Recipe"})," (The actual cooking steps inside the kitchen braces ",e.jsx("code",{children:"{ }"}),")."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-purple-500/30 space-y-1",children:[e.jsx("span",{className:"text-purple-300 font-bold block",children:"3. Function Invocation:"}),e.jsxs("span",{className:"text-slate-300",children:["The ",e.jsx("strong",{children:"Customer Order"})," (Calling the function when needed to receive the finished result!)."]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Step 2: Why C Demands a Function Prototype Before `main()`"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["The C compiler is a ",e.jsx("strong",{children:"top-to-bottom single-pass reader"}),". When it reads ",e.jsx("code",{children:"main()"})," and sees a call to ",e.jsx("code",{children:"calculateArea(7.0)"}),", if you haven't given it a prototype at the top of the file, the compiler panics! In C99, it halts with an error: ",e.jsx("code",{children:"implicit declaration of function"}),"."]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300",children:[e.jsx("span",{className:"text-emerald-400 font-bold block font-sans mb-1",children:"✅ The Standard C 3-Part Architecture:"}),e.jsx("span",{className:"text-sky-400 font-bold",children:"// 1. PROTOTYPE (Above main):"}),e.jsx("br",{}),"double calculateCircleArea(double radius);",e.jsx("br",{}),e.jsx("br",{}),e.jsx("span",{className:"text-sky-400 font-bold",children:"// 2. INVOCATION (Inside main):"}),e.jsx("br",{}),"int main(void) {",e.jsx("br",{}),"    double area = calculateCircleArea(7.0);",e.jsx("br",{}),"    return 0;",e.jsx("br",{}),"}",e.jsx("br",{}),e.jsx("br",{}),e.jsx("span",{className:"text-sky-400 font-bold",children:"// 3. DEFINITION (Below main):"}),e.jsx("br",{}),"double calculateCircleArea(double radius) {",e.jsx("br",{}),"    return 3.14159265 * radius * radius;",e.jsx("br",{}),"}"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore diverse function architectures: predicate tests, multi-argument math, void helpers, and inline routines"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Mathematical Calculation Routine"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"Value Returning"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Accepts numeric parameters, computes a mathematical result, and returns a double."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`double calculateCylinderVolume(double radius, double height) {
    const double PI = 3.141592653589793;
    if (radius <= 0.0 || height <= 0.0) return 0.0;
    return PI * radius * radius * height;
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Boolean Predicate Validator"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"Predicate Pattern"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Evaluates whether an integer satisfies prime conditions and returns ",e.jsx("code",{children:"bool"}),"."]}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`#include <stdbool.h>

bool isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return false; // Early exit
    }
    return true; // Prime
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Void UI Banner Decorator"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"Void Action"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Executes console formatting operations without returning any value."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`void printDashedDivider(int length, char symbol) {
    for (int i = 0; i < length; i++) {
        putchar(symbol);
    }
    putchar('\\n');
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Performance Inline Routine"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"C99 inline"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Eliminates stack frame push/pop overhead for high-frequency operations."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`static inline int clampValue(int val, int min, int max) {
    if (val < min) return min;
    if (val > max) return max;
    return val;
}`})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Function Call Stack Lifecycle"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 260",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"240",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"CPU Call Stack Frame Mechanics During Function Invocation"}),e.jsxs("g",{transform:"translate(60, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"220",height:"150",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"110",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-mono text-sm font-bold",children:"main() Frame"}),e.jsx("text",{x:"20",y:"65",fill:"#94a3b8",className:"text-[11px] font-mono",children:"double r = 7.0;"}),e.jsx("text",{x:"20",y:"90",fill:"#cbd5e1",className:"text-[11px] font-mono",children:"call calculateArea(r);"}),e.jsx("text",{x:"20",y:"115",fill:"#94a3b8",className:"text-[11px] font-mono",children:"double area = ...;"}),e.jsx("text",{x:"20",y:"135",fill:"#64748b",className:"text-[10px]",children:"Active Stack Base"})]}),e.jsx("path",{d:"M 290 130 L 370 130",stroke:"#38bdf8",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"330",y:"115",textAnchor:"middle",fill:"#38bdf8",className:"text-[10px] font-mono",children:"1. PUSH Frame"}),e.jsxs("g",{transform:"translate(380, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"150",rx:"12",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"120",y:"30",textAnchor:"middle",fill:"#34d399",className:"font-mono text-sm font-bold",children:"calculateArea() Frame"}),e.jsx("text",{x:"20",y:"60",fill:"#94a3b8",className:"text-[11px] font-mono",children:"Param: radius = 7.0"}),e.jsx("text",{x:"20",y:"85",fill:"#94a3b8",className:"text-[11px] font-mono",children:"Local: PI = 3.14159"}),e.jsx("text",{x:"20",y:"110",fill:"#cbd5e1",className:"text-[11px] font-mono",children:"Return Address: main+0x18"}),e.jsx("text",{x:"20",y:"135",fill:"#34d399",className:"text-[11px] font-mono",children:"return 153.9380;"})]}),e.jsx("path",{d:"M 630 130 L 710 130",stroke:"#a78bfa",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"670",y:"115",textAnchor:"middle",fill:"#a78bfa",className:"text-[10px] font-mono",children:"2. POP & Return"}),e.jsxs("g",{transform:"translate(720, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"150",rx:"12",fill:"#1e293b",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("text",{x:"80",y:"30",textAnchor:"middle",fill:"#a78bfa",className:"font-mono text-sm font-bold",children:"Caller Resumes"}),e.jsx("text",{x:"15",y:"65",fill:"#e2e8f0",className:"text-[11px] font-mono",children:"area = 153.9380"}),e.jsx("text",{x:"15",y:"95",fill:"#94a3b8",className:"text-[10px]",children:"Stack frame popped"}),e.jsx("text",{x:"15",y:"125",fill:"#34d399",className:"text-[10px]",children:"Memory reclaimed!"})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: FunctionPrototypesDemo.c"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"FunctionPrototypesDemo.c"}),") demonstrates the 3-step function lifecycle: prototypes above ",e.jsx("code",{children:"main()"}),", value-returning invocations, boolean predicates, and complete function definitions."]}),e.jsx(t,{fileModule:i,title:"FunctionPrototypesDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     C FUNCTION PROTOTYPES & MODULAR ARCHITECTURE
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

1. Circle Area Calculation:
   Radius = 7.00 units -> Calculated Area = 153.9380 sq units

2. Maximum Integer Comparison:
   Inputs: 145, 280 -> Maximum = 280

3. Even Number Predicate Test:
   Number 42 is EVEN

--- Execution Summary ---
All 3 modular subroutines invoked and executed cleanly.
===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Prototypes:"})," Defining a function below ",e.jsx("code",{children:"main()"})," without a prototype causes compilation errors in C99/C11."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Writing Code After Return:"})," Any statements placed immediately after an unconditional ",e.jsx("code",{children:"return"})," will never execute (dead code)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Mismatched Parameter Types:"})," Passing a ",e.jsx("code",{children:"float"})," to a function expecting a pointer or different integer width triggers type conversion warnings."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"Why does C pass function arguments on the call stack by value rather than by reference by default? How does this protect caller variables from unintended side effects in called subroutines?"})]}),e.jsx("section",{children:e.jsx(a,{title:"Module 001_004 Topic 0 FAQs: Function Prototypes",questions:r})}),e.jsx("section",{children:e.jsx(n,{content:o,title:"Module 001_004 Topic 0 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_004_topic0_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Always remember the 3-step function lifecycle: Prototype above main, Call inside main, and Definition below main! Follow this pattern to write professional, modular C code! — Sukanta Hui"})})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**
 * ============================================================================
 * Program: ParameterPassingDemo.c
 * Module: 001_004 - Functions & Modular Programming
 * Topic 1: Parameter Passing: Call by Value vs Pointers (Call by Reference)
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>

/* ============================================================================
 * 1. CALL BY VALUE: Works on a duplicate copy; cannot modify original!
 * ============================================================================ */
void trySwapByValue(int x, int y) {
    int temp = x;
    x = y;
    y = temp;
    printf("   [Inside trySwapByValue] Copy X = %d, Copy Y = %d\\n", x, y);
}

/* ============================================================================
 * 2. PASSING POINTERS (SIMULATED CALL BY REFERENCE): Modifies caller variables!
 * ============================================================================ */
void swapByPointer(int *ptrX, int *ptrY) {
    int temp = *ptrX;
    *ptrX = *ptrY;
    *ptrY = temp;
    printf("   [Inside swapByPointer] Memory values at %p and %p swapped!\\n", (void*)ptrX, (void*)ptrY);
}

/* ============================================================================
 * 3. MULTIPLE OUT-PARAMETERS VIA POINTERS: Returns quotient and remainder
 * ============================================================================ */
void divideWithRemainder(int dividend, int divisor, int *quotientOut, int *remainderOut) {
    if (divisor != 0) {
        *quotientOut = dividend / divisor;
        *remainderOut = dividend % divisor;
    }
}

int main(void) {
    printf("===================================================================\\n");
    printf("     CALL BY VALUE VS PASSING POINTERS - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* Test 1: Call by Value Failure */
    int a = 10, b = 20;
    printf("--- [Test 1] Call by Value (Passing Copies) ---\\n");
    printf("Before Function Call : A = %d, B = %d\\n", a, b);
    trySwapByValue(a, b);
    printf("After Function Call  : A = %d, B = %d (UNMODIFIED!)\\n\\n", a, b);

    /* Test 2: Passing Pointers Success */
    printf("--- [Test 2] Passing Pointers (Simulated Call by Reference) ---\\n");
    printf("Before Function Call : A = %d, B = %d\\n", a, b);
    swapByPointer(&a, &b); // Pass memory addresses
    printf("After Function Call  : A = %d, B = %d (SUCCESSFULLY SWAPPED!)\\n\\n", a, b);

    /* Test 3: Returning Multiple Results via Out-Parameters */
    int num = 47, den = 6;
    int q = 0, r = 0;
    printf("--- [Test 3] Multiple Return Out-Parameters ---\\n");
    divideWithRemainder(num, den, &q, &r);
    printf("Dividend = %d, Divisor = %d -> Quotient = %d, Remainder = %d\\n", num, den, q, r);

    printf("===================================================================\\n");
    return 0;
}
`,d=[{question:"What is 'Call by Value' in C parameter passing?",shortAnswer:"The mechanism where a copy of the actual argument's value is passed to the function's formal parameter on the call stack, isolating the caller's variable from modifications.",explanation:"Any assignment made to the formal parameter inside the function modifies only the temporary local copy in the callee's stack frame.",hint:"Passes duplicate copy of data.",level:"basic"},{question:"Why does the classic `swap(a, b)` function fail when using Call by Value?",shortAnswer:"Because `swap` only swaps the values of the local copies `x` and `y` inside its own stack frame; when the function returns, its frame is destroyed, leaving the caller's `a` and `b` unchanged.",explanation:"To mutate caller variables, you must pass memory addresses (`&a, &b`).",hint:"Swaps temporary stack copies instead of original variables.",level:"basic",codeExample:`void swap(int x, int y) {
    int temp = x;
    x = y;
    y = temp;
} // Fails to swap caller variables!`},{question:"Does C support true native 'Call by Reference' like C++ or Java?",shortAnswer:"Strictly speaking, NO. In C, ALL parameters are passed strictly by value; C simulates Call by Reference by passing the pointer (memory address) by value!",explanation:"Passing an address `&x` passes the address value into a pointer variable `int *ptr`, which can then be dereferenced (`*ptr`) to modify the caller's memory.",hint:"C passes pointers by value to simulate call by reference.",level:"intermediate"},{question:"What is the Dereference Operator (`*`) and how is it used in parameter passing?",shortAnswer:"The unary `*` operator accesses and modifies the value residing at the target memory address stored inside a pointer parameter.",explanation:"In `void increment(int *p) { (*p)++; }`, `*p` directly modifies the variable at address `p`.",hint:"Accesses value at pointer address.",level:"basic"},{question:"What is the Address-of Operator (`&`) and when is it used during function invocation?",shortAnswer:"The unary `&` operator retrieves the physical RAM memory address of a variable, which is passed as an argument when calling a function that expects a pointer.",explanation:"`swap(&a, &b)` passes the addresses of `a` and `b` to `swap(int *ptrA, int *ptrB)`.",hint:"Retrieves memory address of variable.",level:"basic"},{question:"How do you return multiple values from a single C function?",shortAnswer:"By passing pointers to caller variables as 'Out-Parameters', allowing the function to write multiple computed results directly into the caller's memory.",explanation:"Example: `void getStats(int a, int b, int *sum, int *diff)`.",hint:"Pointer out-parameters.",level:"intermediate",codeExample:`void compute(int a, int b, int *sum, int *prod) {
    *sum = a + b;
    *prod = a * b;
}`},{question:"How are Arrays passed into functions in C?",shortAnswer:"Arrays automatically 'decay' into pointers to their first element (`arr[0]`), so arrays are always passed by pointer address in C functions.",explanation:"`void printArr(int arr[], int size)` is syntactically identical to `void printArr(int *arr, int size)`.",hint:"Arrays decay to pointer to first element.",level:"intermediate"},{question:"Why must you pass the size of an array alongside the array parameter in C?",shortAnswer:"Because array decay strips away compile-time size information; inside the function, `sizeof(arr)` yields only the size of a pointer (4 or 8 bytes), NOT the array length.",explanation:"Always pass an explicit `int size` argument when passing arrays to functions.",hint:"sizeof on decayed array yields pointer size, not array length.",level:"intermediate"},{question:"How can you prevent a function from modifying an array or pointer passed to it?",shortAnswer:"Qualify the pointer parameter with `const`: `void display(const int *arr, int size);`",explanation:"The compiler will raise an error if any code inside the function attempts to modify `*arr`.",hint:"Use const pointer qualification.",level:"basic",codeExample:`void printData(const int *data, int n) {
    // *data = 100; // Compiler Error: assignment of read-only location!
}`},{question:"What is the difference between `const int *ptr` and `int * const ptr` in function parameters?",shortAnswer:"- `const int *ptr`: Pointer to constant data (the data cannot be changed through the pointer).\n- `int * const ptr`: Constant pointer to mutable data (the pointer address cannot point to another variable).",explanation:"`const int * const ptr` makes both the address and the pointed data read-only.",hint:"Read-only data vs fixed pointer address.",level:"advanced"},{question:"What are the performance trade-offs between Call by Value and Passing Pointers?",shortAnswer:"Passing small primitives (`int`, `char`, `float`) by value is fast and safe; passing large `struct` objects (e.g. 1,000 bytes) by value causes expensive memory copying, so passing `const StructType *` is much faster.",explanation:"Pointers pass only 8 bytes of address on 64-bit systems regardless of data size.",hint:"Small types by value; large structs by const pointer.",level:"intermediate"},{question:"What happens if you pass a `NULL` pointer into a function expecting a valid address?",shortAnswer:"Attempting to dereference `*ptr` when `ptr == NULL` results in a Segmentation Fault (`SIGSEGV`) and immediate program crash.",explanation:"Always include defensive null checks: `if (ptr == NULL) return;`.",hint:"Dereferencing NULL triggers segmentation fault crash.",level:"basic"},{question:"What is Defensive Parameter Validation (Null Guard) in C functions?",shortAnswer:"Checking pointers for `NULL` and boundary values (e.g. `size <= 0`) at the very top of a function before executing any logic.",explanation:"Prevents crashes and undefined behavior.",hint:"Checking ptr == NULL at start of function.",level:"basic",codeExample:`void processBuffer(int *buf, int len) {
    if (buf == NULL || len <= 0) return; // Guard clause
    // Safe to process buf
}`},{question:"Can you modify a caller's pointer itself (make it point elsewhere) inside a function?",shortAnswer:"Yes, by passing a Double Pointer (`int **pptr`), which passes the memory address of the pointer variable itself.",explanation:"Used extensively in memory allocation functions like `void allocateBuffer(int **buf, size_t size)`.",hint:"Pass double pointer to modify pointer address.",level:"advanced"},{question:"How does the Call Stack represent parameters during Call by Value vs Pointer Passing?",shortAnswer:"In Call by Value, the stack frame stores the complete binary value of the argument; in Pointer Passing, the stack frame stores an 8-byte hexadecimal RAM address pointing to the caller's stack frame.",explanation:"Dereferencing reads/writes across stack frame boundaries into the caller's memory.",hint:"Data bits vs memory address in stack frame.",level:"intermediate"},{question:"Why should you never return the address of a local automatic variable from a function?",shortAnswer:"Because local variables reside in the function's stack frame, which is destroyed upon `return`. Returning its address yields a Dangling Pointer pointing to invalid memory.",explanation:"Subsequent function calls will overwrite that memory with new stack frames.",hint:"Stack frame destruction creates dangling pointers.",level:"intermediate",codeExample:`int* badFunction(void) {
    int temp = 42;
    return &temp; // DANGEROUS BUG! Returns pointer to dead stack memory!
}`},{question:"How can a function safely return dynamically allocated data to the caller?",shortAnswer:"Allocate the data on the Heap using `malloc()` / `calloc()`, which persists in memory until explicitly released with `free()`.",explanation:"Heap memory outlives function stack frames.",hint:"Heap memory allocated via malloc persists after return.",level:"intermediate"},{question:"What is an In-Parameter vs an Out-Parameter vs an In-Out Parameter?",shortAnswer:"- In-Parameter: Supplies read-only input data to the function (`const int *in`).\n- Out-Parameter: Receives output results from the function (`int *out`).\n- In-Out Parameter: Passes initial data that is modified in-place by the function (`int *inout`).",explanation:"Standard industrial API parameter classifications.",hint:"Input only, output destination, in-place modification.",level:"intermediate"},{question:"How do you pass a struct by value vs by reference in C?",shortAnswer:"- By Value: `void display(Student s)` (copies entire struct memory).\n- By Reference: `void display(const Student *s)` (passes 8-byte address; access fields with `s->name`).",explanation:"Arrow operator `->` combines dereference and member access `(*s).name`.",hint:"Dot notation on value; arrow operator -> on pointer.",level:"basic"},{question:"What happens if an actual argument is an expression like `square(x + 5)`?",shortAnswer:"The expression `x + 5` is evaluated first in the caller's context, and the resulting temporary value is passed into the function parameter.",explanation:"C uses Eager Evaluation (Applicative Order) for argument expressions.",hint:"Expression evaluated first, result passed by value.",level:"basic"},{question:"Is the order of evaluation of function arguments specified in C?",shortAnswer:'NO! The order of argument evaluation (e.g. `func(f1(), f2())` or `printf("%d %d", i++, i++)`) is Unspecified Behavior in C.',explanation:"Never write expressions with side effects on the same variable across function argument lists.",hint:"Argument evaluation order is unspecified.",level:"advanced"},{question:"What is the Photocopy Sheet Analogy taught by Sukanta Hui for Call by Value?",shortAnswer:"Call by value is like handing a student a photocopy of your notes. If they scribble or erase on the photocopy, your original master document remains pristine and untouched!",explanation:"Passing pointers is like handing the student a laser pointer directed at the master document on the whiteboard.",hint:"Photocopy vs laser pointer directed at original master.",level:"basic"},{question:"How do you pass 2D arrays to functions in C?",shortAnswer:"Specify all column dimensions in the prototype: `void process(int rows, int cols, int arr[][COLS])` or in C99 use variable-length array parameters: `void process(int r, int c, int arr[r][c])`.",explanation:"Column dimensions are required by the compiler to compute row-major byte offsets.",hint:"Column dimension required for row-major offset math.",level:"intermediate"},{question:"What is Pass-by-Const-Pointer and why is it considered the best practice for read-only structures?",shortAnswer:"It passes a memory address (avoiding expensive copying of large structures) while guaranteeing that the function cannot accidentally mutate the caller's data.",explanation:"Combines the performance speed of pointers with the safety of call by value.",hint:"Speed of pointer with safety of read-only const.",level:"intermediate"},{question:"Why should every C programmer master pointer parameter passing before studying Data Structures?",shortAnswer:"Because linked lists, binary trees, dynamic graphs, and memory management algorithms rely completely on pointer parameter passing to manipulate node pointers and allocate heap buffers.",explanation:"Pointers and parameter mechanics are the foundation of all advanced computer science in C.",hint:"Essential foundation for linked lists, trees, and memory management.",level:"basic"}],u=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_004: Functions & Modular Programming
Topic 1: Parameter Passing: Call by Value vs Passing Pointers (Call by Reference)
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: Why doesn't swap(a, b) swap my variables in C?
A: In C, standard parameters are passed BY VALUE.
   - The function receives a separate duplicate copy on its own stack frame.
   - Modifying the copy changes NOTHING in the caller's stack frame!

THE PHOTOCOPY ANALOGY:
  - Call by Value   : Giving a classmate a PHOTOCOPY of your notes. If they scribble
                      on it, your original document remains pristine!
  - Passing Pointers: Giving them the exact GPS COORDINATES to your house. Any changes
                      made there alter the original physical location!

2. COMPARISON: CALL BY VALUE VS PASSING POINTERS:
--------------------------------------------------------------------------------
Feature           | Call by Value            | Passing Pointers (Reference)
------------------+--------------------------+----------------------------------
Argument Passed   | Exact copy of data value | Memory address of variable (&var)
Parameter Type    | Primitive type (int x)   | Pointer type (int *ptr)
Caller Mutation?  | NO (Caller is isolated)  | YES (Can modify via *ptr)
Memory Overhead   | Copies data bytes        | Only 8 bytes of address
Multiple Outputs? | NO (Single return only)  | YES (Multiple out-parameters)

3. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. To modify caller variables, ALWAYS pass the address using '&' at call site
   and dereference using '*' inside the function!
2. When passing large structures for read-only inspection, use 'const Struct *'
   to avoid copying overhead while preventing accidental modifications!
3. NEVER return the address of a local automatic stack variable!
================================================================================
`;function m(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_004 · Topic 1"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Parameter Passing & Pointer Semantics"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Parameter Passing Mechanisms: Call by Value vs Passing Pointers"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Master the mechanics of data transmission across stack frame boundaries. Understand why C passes everything strictly by value, how passing pointer addresses simulates call-by-reference, and how to return multiple results using out-parameters."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border-2 border-emerald-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 text-xl border border-emerald-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-emerald-200 tracking-tight",children:"Teacher's Corner: The Great Swap Mystery & The Photocopy Analogy"}),e.jsx("p",{className:"text-xs text-emerald-300/80",children:"A crystal-clear classroom breakdown by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"📄"})," Step 1: The Photocopy Sheet vs GPS Coordinates Analogy"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Debangshu"})," wrote a function to swap two numbers, their code looked like this:"]}),e.jsxs("div",{className:"p-4 bg-rose-950/30 border border-rose-800/40 rounded-xl space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-rose-400 font-bold block font-sans",children:"❌ Why this fails to swap the original variables:"}),e.jsx("pre",{className:"text-slate-200",children:`void swap(int x, int y) {
    int temp = x;
    x = y;
    y = temp;
} // 'x' and 'y' are just local copies on swap's stack frame!
  // When swap() finishes, its stack frame vanishes into thin air!`})]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Imagine handing a student a ",e.jsx("strong",{children:"photocopy"})," of your handwritten notebook. If that student erases lines or spills ink on their photocopy, your original notebook on your desk remains 100% pristine and untouched! That is ",e.jsx("strong",{children:"Call by Value"}),"."]}),e.jsxs("p",{className:"text-sm text-emerald-300 leading-relaxed",children:["To actually modify the notebook on your desk, you must give the student the ",e.jsx("strong",{children:"exact GPS coordinates (Memory Address `&var`)"})," to your desk and hand them a master key (`*ptr`). That is ",e.jsx("strong",{children:"Passing Pointers"}),"!"]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"🗝️"})," Step 2: The Two Key Symbols You Must Master"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30 space-y-2",children:[e.jsx("span",{className:"text-sky-300 font-bold text-sm block",children:"1. The Address-Of Operator (`&`):"}),e.jsxs("p",{className:"text-slate-300",children:["Used at the ",e.jsx("strong",{children:"Call Site"})," in ",e.jsx("code",{children:"main()"})," to obtain the memory address of the variable:"]}),e.jsx("code",{className:"bg-slate-900 px-2 py-1 rounded text-sky-300 font-mono block",children:"swap(&a, &b); // Passes RAM addresses"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-2",children:[e.jsx("span",{className:"text-emerald-300 font-bold text-sm block",children:"2. The Dereference Operator (`*`):"}),e.jsxs("p",{className:"text-slate-300",children:["Used inside the ",e.jsx("strong",{children:"Function Body"})," to reach through the pointer and manipulate the original data:"]}),e.jsx("code",{className:"bg-slate-900 px-2 py-1 rounded text-emerald-300 font-mono block",children:"*ptrA = *ptrB; // Mutates original memory"})]})]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore diverse parameter passing architectures: in-place mutators, multiple out-parameters, array decay, and const-safe pointers"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: In-Place Score Incrementer"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"Pointer In-Out"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Directly increments a caller's score variable without needing assignment return."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`void awardBonusPoints(int *scorePtr, int bonus) {
    if (scorePtr == NULL) return; // Defensive null check
    *scorePtr += bonus; // Directly mutates caller variable!
}

// In caller:
int score = 85;
awardBonusPoints(&score, 10); // score becomes 95`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Returning Multiple Values"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"Out-Parameters"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Computes both the quotient and remainder in a single function invocation."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`void divide(int a, int b, int *quotient, int *remainder) {
    if (b == 0 || quotient == NULL || remainder == NULL) return;
    *quotient = a / b;
    *remainder = a % b;
}

// In caller:
int q, r;
divide(47, 6, &q, &r); // q = 7, r = 5`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Passing Arrays to Functions"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"Array Decay"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Arrays decay into pointers; always pass the size parameter explicitly!"}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`double calculateAverage(const int *arr, int size) {
    if (arr == NULL || size <= 0) return 0.0;
    long long sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i]; // const prevents accidental edits!
    }
    return (double)sum / size;
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: High-Speed Struct Passing"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Const Struct*"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Avoids copying large structures while preserving read-only safety with ",e.jsx("code",{children:"const"}),"."]}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`typedef struct {
    int id;
    char name[64];
    double balance;
} Account;

void displayAccount(const Account *acc) {
    if (acc == NULL) return;
    // Arrow operator -> combines dereferencing and field access!
    printf("ID: %d | Holder: %s | Bal: %.2f\\n", acc->id, acc->name, acc->balance);
}`})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Call by Value vs Pointer Dereferencing"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"Memory Stack Layout: Caller Frame vs Callee Frame Dereferencing"}),e.jsxs("g",{transform:"translate(60, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"170",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"140",y:"28",textAnchor:"middle",fill:"#38bdf8",className:"font-mono text-sm font-bold",children:"main() Stack Frame"}),e.jsx("rect",{x:"20",y:"45",width:"240",height:"45",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"35",y:"72",fill:"#e2e8f0",className:"font-mono text-xs",children:"int a = 10;"}),e.jsx("text",{x:"245",y:"72",textAnchor:"end",fill:"#f59e0b",className:"font-mono text-[10px]",children:"Addr: 0x7fff..10"}),e.jsx("rect",{x:"20",y:"105",width:"240",height:"45",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"35",y:"132",fill:"#e2e8f0",className:"font-mono text-xs",children:"int b = 20;"}),e.jsx("text",{x:"245",y:"132",textAnchor:"end",fill:"#f59e0b",className:"font-mono text-[10px]",children:"Addr: 0x7fff..14"})]}),e.jsxs("g",{transform:"translate(560, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"300",height:"170",rx:"12",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"150",y:"28",textAnchor:"middle",fill:"#34d399",className:"font-mono text-sm font-bold",children:"swapByPointer() Frame"}),e.jsx("rect",{x:"20",y:"45",width:"260",height:"45",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"35",y:"72",fill:"#34d399",className:"font-mono text-xs",children:"int *ptrX = 0x7fff..10;"}),e.jsx("rect",{x:"20",y:"105",width:"260",height:"45",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"35",y:"132",fill:"#34d399",className:"font-mono text-xs",children:"int *ptrY = 0x7fff..14;"})]}),e.jsx("path",{d:"M 580 137 C 460 110, 420 110, 320 137",stroke:"#34d399",strokeWidth:"2.5",strokeDasharray:"6,4"}),e.jsx("path",{d:"M 580 162 C 460 170, 420 170, 320 197",stroke:"#34d399",strokeWidth:"2.5",strokeDasharray:"6,4"}),e.jsx("text",{x:"450",y:"110",textAnchor:"middle",fill:"#34d399",className:"text-[11px] font-mono font-bold",children:"*ptrX reaches into main()"}),e.jsx("text",{x:"450",y:"225",textAnchor:"middle",fill:"#34d399",className:"text-[11px] font-mono font-bold",children:"*ptrY reaches into main()"})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: ParameterPassingDemo.c"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"ParameterPassingDemo.c"}),") demonstrates the failure of call-by-value swapping, the success of pointer-based swapping, and multiple return out-parameters."]}),e.jsx(t,{fileModule:c,title:"ParameterPassingDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     CALL BY VALUE VS PASSING POINTERS - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [Test 1] Call by Value (Passing Copies) ---
Before Function Call : A = 10, B = 20
   [Inside trySwapByValue] Copy X = 20, Copy Y = 10
After Function Call  : A = 10, B = 20 (UNMODIFIED!)

--- [Test 2] Passing Pointers (Simulated Call by Reference) ---
Before Function Call : A = 10, B = 20
   [Inside swapByPointer] Memory values at 0x7ffd5820 and 0x7ffd5824 swapped!
After Function Call  : A = 20, B = 10 (SUCCESSFULLY SWAPPED!)

--- [Test 3] Multiple Return Out-Parameters ---
Dividend = 47, Divisor = 6 -> Quotient = 7, Remainder = 5
===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Returning Local Stack Address:"})," Never return the address of a local variable (",e.jsx("code",{children:"return &localVar;"}),") because its stack memory is destroyed upon return!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Address-Of Operator (&):"})," Forgetting ",e.jsx("code",{children:"&"})," when calling a pointer function (e.g. ",e.jsx("code",{children:"swap(a, b)"})," instead of ",e.jsx("code",{children:"swap(&a, &b)"}),") causes type mismatch compilation errors."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Dereferencing NULL Pointers:"})," Always check if a pointer is ",e.jsx("code",{children:"NULL"})," before accessing ",e.jsx("code",{children:"*ptr"})," to avoid Segmentation Fault crashes."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"Why does standard C not have reference variables like C++ (`int &ref = x;`), requiring programmers to explicitly use `*` and `&`? How does this explicit syntax make memory mutations obvious when reading large C codebases?"})]}),e.jsx("section",{children:e.jsx(a,{title:"Module 001_004 Topic 1 FAQs: Parameter Passing",questions:d})}),e.jsx("section",{children:e.jsx(n,{content:u,title:"Module 001_004 Topic 1 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_004_topic1_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Remember the photocopy analogy: modifying a photocopy doesn't change your original notebook! Pass memory addresses with '&' and dereference with '*' to alter caller data! — Sukanta Hui"})})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),x=`/**
 * ============================================================================
 * Program: VariableScopeDemo.c
 * Module: 001_004 - Functions & Modular Programming
 * Topic 2: Variable Scope & Lifetime: Local/Block vs Global/File Scope
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>

/* ============================================================================
 * 1. GLOBAL / FILE SCOPE VARIABLE
 * Accessible across all functions in this translation unit; lives for program duration
 * ============================================================================ */
int globalSystemCounter = 100;
const double GLOBAL_TAX_RATE = 0.18;

void demonstrateGlobalAccess(void) {
    printf("   [demonstrateGlobalAccess] Reading globalSystemCounter = %d\\n", globalSystemCounter);
    globalSystemCounter += 50;
    printf("   [demonstrateGlobalAccess] Updated globalSystemCounter = %d\\n", globalSystemCounter);
}

void demonstrateLocalShadowing(void) {
    /* LOCAL VARIABLE: Shadows (masks) the outer globalSystemCounter variable */
    int globalSystemCounter = 999;
    printf("   [demonstrateLocalShadowing] Local Shadowed Value = %d\\n", globalSystemCounter);
}

void demonstrateBlockScope(void) {
    int outerX = 10;
    printf("   [demonstrateBlockScope] Outer block: outerX = %d\\n", outerX);

    {
        /* INNER NESTED BLOCK */
        int innerY = 20;
        int outerX = 55; /* Shadows outerX inside this block */
        printf("      [Nested Block] innerY = %d, Shadowed outerX = %d\\n", innerY, outerX);
    } // innerY is destroyed here!

    printf("   [demonstrateBlockScope] After nested block: outerX = %d (Restored)\\n", outerX);
    // printf("%d", innerY); // COMPILER ERROR: innerY undeclared outside block!
}

int main(void) {
    printf("===================================================================\\n");
    printf("     VARIABLE SCOPE & LIFETIME LAB - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* 1. Global Scope Interaction */
    printf("--- [1] Global Variable Mutation Across Functions ---\\n");
    printf("Initial globalSystemCounter in main() = %d\\n", globalSystemCounter);
    demonstrateGlobalAccess();
    printf("After function call in main() = %d\\n\\n", globalSystemCounter);

    /* 2. Variable Shadowing */
    printf("--- [2] Variable Shadowing (Local Masks Global) ---\\n");
    demonstrateLocalShadowing();
    printf("Global globalSystemCounter in main() remains = %d\\n\\n", globalSystemCounter);

    /* 3. Block Scope & Lifetime */
    printf("--- [3] Block Scope & Lifetime Inside Braces { } ---\\n");
    demonstrateBlockScope();

    printf("\\n===================================================================\\n");
    return 0;
}
`,h=[{question:"What is the difference between Variable Scope, Visibility, and Lifetime in C?",shortAnswer:`- Scope: The spatial region of code where a variable's identifier is recognized.
- Visibility: Whether the variable can be directly accessed (can be hidden by shadowing).
- Lifetime (Duration): The time span during program execution when storage memory is allocated for the variable.`,explanation:"A local variable has block scope and automatic duration; a global variable has file scope and static duration.",hint:"Code region (scope) vs access rights (visibility) vs memory existence (lifetime).",level:"basic"},{question:"What is Local / Block Scope in C?",shortAnswer:"A variable declared inside a code block enclosed in `{}` is accessible only from its declaration point to the closing brace `}`.",explanation:"Memory is allocated when entering the block and automatically reclaimed upon exiting.",hint:"Accessible only within surrounding braces.",level:"basic",codeExample:`void test(void) {
    int x = 10; // Local scope inside test()
    if (x > 5) {
        int y = 20; // Block scope inside if
    }
    // y is inaccessible here!
}`},{question:"What is Global / File Scope in C?",shortAnswer:"A variable declared outside of all functions, accessible by any function defined below its declaration within that source file (translation unit).",explanation:"Stored in the data segment (.data / .bss) and persists for the entire program execution.",hint:"Declared outside all functions.",level:"basic"},{question:"What is Variable Shadowing (Name Masking)?",shortAnswer:"When an inner block or local function declares a variable with the exact same name as an outer or global variable, the inner declaration hides (masks) the outer one within that block.",explanation:"Inside the inner block, all references resolve to the inner variable.",hint:"Inner declaration masks outer variable with same name.",level:"intermediate",codeExample:`int count = 100; // Global

void func(void) {
    int count = 5; // Shadows global count
    printf("%d\\n", count); // Prints 5
}`},{question:"Why are non-const Global Variables generally discouraged in modern software engineering?",shortAnswer:"Because any function anywhere can silently modify a global variable, creating hidden coupling, race conditions in multithreaded code, and making debugging nearly impossible.",explanation:"Prefer passing parameters or using encapsulation with `static` file scope.",hint:"Uncontrolled side effects and multithreading bugs.",level:"basic"},{question:"What is Function Prototype Scope?",shortAnswer:"The scope of parameter names declared within a function prototype (declaration), which extends only to the end of the prototype signature.",explanation:"In `double calc(double radius);`, `radius` ceases to exist outside that declaration line.",hint:"Parameter names exist only within prototype declaration.",level:"intermediate"},{question:"What is Automatic Storage Duration (Lifetime)?",shortAnswer:"The lifetime of local variables: allocated on the CPU stack when entering the declaring block and automatically deallocated when the block terminates.",explanation:"Default for all variables declared inside functions (`auto` keyword).",hint:"Stack allocated; destroyed on block exit.",level:"basic"},{question:"What is Static Storage Duration (Lifetime)?",shortAnswer:"Storage allocated once at program startup in the global/static data segment that persists throughout the entire execution until program termination.",explanation:"Applies to global variables and local variables marked with `static`.",hint:"Lives for full duration of program execution.",level:"basic"},{question:"Can two different functions declare local variables with the same name without conflict?",shortAnswer:"Yes, completely! Because each function's local variables reside in separate, isolated stack frames and exist only within their own function scope.",explanation:"`funcA()`'s `int x` has no relationship or memory collision with `funcB()`'s `int x`.",hint:"Isolated stack frames prevent naming conflicts.",level:"basic"},{question:"What is C99 Loop-Header Scope (e.g. `for (int i = 0; ...)` )?",shortAnswer:"Variables declared inside the `for` loop initialization clause have block scope restricted strictly to the body of that `for` loop.",explanation:"The variable `i` is destroyed as soon as the loop finishes iterating.",hint:"Loop counter exists only inside the loop.",level:"basic",codeExample:`for (int i = 0; i < 5; i++) {
    printf("%d ", i);
}
// i is NOT accessible here in C99!`},{question:"What default initial value do Global variables have vs Local variables?",shortAnswer:`- Global Variables: Automatically zero-initialized by the OS (0, 0.0, NULL, '\\0').
- Local Automatic Variables: Contain uninitialized random garbage stack bits!`,explanation:"Reading an uninitialized local variable invokes Undefined Behavior.",hint:"Globals default to 0; locals contain garbage.",level:"basic"},{question:"Where in computer memory are Global variables stored vs Local variables?",shortAnswer:"- Global Variables: Stored in the Data Segment (`.data` for initialized, `.bss` for uninitialized).\n- Local Variables: Stored on the runtime Call Stack.",explanation:"Stack memory expands and contracts rapidly with function invocations.",hint:"Data segment vs runtime call stack.",level:"intermediate"},{question:"What is the Personal Bedroom vs Public Park Analogy for Scope?",shortAnswer:`- Local Scope is like your personal bedroom: private to you, cleanable anytime.
- Global Scope is like a public city park: anyone can walk in, drop trash, or move benches, affecting everyone in town!`,explanation:"Sukanta Hui's classic intuitive classroom analogy.",hint:"Private bedroom vs public city park.",level:"basic"},{question:"What is a Translation Unit in C?",shortAnswer:"A single source file (`.c`) along with all header files (`.h`) directly and indirectly included by `#include` directives after preprocessor expansion.",explanation:"The fundamental input unit processed by the compiler.",hint:"Source file + all included headers after preprocessing.",level:"intermediate"},{question:"How do you declare a Global Constant safely in C?",shortAnswer:"Use the `const` type qualifier: `const double PI = 3.141592653589793;` or `#define PI ...`.",explanation:"Prevents any function from mutating the global configuration value.",hint:"const qualifier prevents accidental global mutation.",level:"basic"},{question:"What happens if you define two global variables with the exact same name in the same file?",shortAnswer:"The compiler will halt with a 'redefinition of variable' error.",explanation:"Global identifiers in the same translation unit must be unique.",hint:"Redefinition compiler error.",level:"basic"},{question:"What is Variable Lifetime vs Memory Reachability?",shortAnswer:"A variable may still exist in physical RAM (lifetime active), but code may lose the pointer address or scope to reach it (loss of reachability), creating a memory leak or shadow.",explanation:"Static local variables exist forever, but are visible only within their declaring function.",hint:"Existence in memory vs ability to access.",level:"advanced"},{question:"What is Thread-Local Storage (`_Thread_local` in C11)?",shortAnswer:"A storage duration where each concurrent thread gets its own distinct, independent copy of a variable that persists for the lifetime of that thread.",explanation:"Eliminates race conditions without requiring mutex locks.",hint:"Unique variable copy per thread.",level:"advanced"},{question:"Can an inner block access an outer block's variable if the names are different?",shortAnswer:"Yes! Nested inner blocks inherit full read and write access to all non-shadowed variables declared in enclosing outer blocks.",explanation:"Lexical scoping enables inner algorithms to access parent variables.",hint:"Inner blocks can see non-shadowed outer variables.",level:"basic"},{question:"What compiler flag detects accidental variable shadowing?",shortAnswer:"`-Wshadow` in GCC and Clang.",explanation:"Emits a warning whenever a local variable declaration shadows another local or global variable.",hint:"-Wshadow warning flag.",level:"intermediate"},{question:"How does the OS `.bss` section optimize executable file size for uninitialized globals?",shortAnswer:"The `.bss` segment does not store megabytes of actual zero bytes in the `.exe` binary on disk; it simply stores a number indicating total size, and the OS fills the RAM with zeros at program launch!",explanation:"Keeps executable files small on disk.",hint:"Stores only size metadata; OS zeroes memory on load.",level:"advanced"},{question:"What is Dynamic Storage Duration (Heap Allocation)?",shortAnswer:"Memory explicitly requested at runtime using `malloc()`, `calloc()`, or `realloc()`, which lives until explicitly freed with `free()` or program exit.",explanation:"Managed manually by the programmer, not tied to function blocks or scopes.",hint:"Heap memory allocated via malloc and freed via free.",level:"intermediate"},{question:"What is Scope Resolution in nested blocks with 3 levels of identical variable names?",shortAnswer:"The compiler resolves the identifier to the declaration in the innermost enclosing scope.",explanation:"Innermost declaration always wins.",hint:"Innermost matching declaration takes precedence.",level:"intermediate"},{question:"Why does returning a pointer to a global variable work safely, unlike returning a pointer to a local variable?",shortAnswer:"Because global variables reside in static data memory that never dies when a function returns, so the returned pointer remains 100% valid!",explanation:"Local variables on the stack die on return; globals live for the whole program.",hint:"Global memory outlives function returns.",level:"intermediate"},{question:"What is Sukanta Hui's golden advice regarding variable scope in C?",shortAnswer:"Keep the scope of every variable as narrow and local as possible! Declare variables right before their first use, and avoid globals unless modeling true system-wide hardware states!",explanation:"Minimizing scope reduces cognitive load and eliminates unintended side-effect bugs.",hint:"Keep scope as narrow and local as possible.",level:"basic"}],p=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_004: Functions & Modular Programming
Topic 2: Variable Scope & Lifetime: Local/Block Scope vs Global/File Scope
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: What is the difference between Scope and Lifetime?
A: - Scope    = "WHERE can you see and call the variable?" (Spatial region in code)
   - Lifetime = "WHEN does the variable exist in physical RAM?" (Time duration)

THE BEDROOM VS PUBLIC PARK ANALOGY:
  - Local Scope  : Your personal private bedroom. Only you can enter; when you leave,
                   it gets cleaned up automatically.
  - Global Scope : A public city park in Barrackpore. Anyone from anywhere can enter,
                   move the benches, or leave trash, affecting the whole town!

2. SCOPE COMPARISON MATRIX:
--------------------------------------------------------------------------------
Scope Type        | Declared Where?            | Visibility / Accessibility
------------------+----------------------------+--------------------------------
Block / Local     | Inside { } braces          | Only inside declaring block
Function          | Function parameter list    | Throughout that function body
File / Global     | Outside all functions      | Across all functions in file
Loop-Header (C99) | Inside for(int i=0; ...)   | Strictly inside that loop body

3. VARIABLE SHADOWING (NAME MASKING):
--------------------------------------------------------------------------------
When an inner block declares a variable with the SAME name as an outer variable,
the inner declaration temporarily "masks" or "shadows" the outer variable until
the inner block terminates!

4. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. Keep the scope of variables as NARROW and LOCAL as possible!
2. Avoid mutable global variables; if you need a global constant, mark it 'const'!
3. Always initialize local variables before reading; locals contain garbage!
================================================================================
`;function f(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_004 · Topic 2"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Scope, Lifetime & Visibility"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Variable Scope & Lifetime: Local/Block Scope vs Global/File Scope"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Understand the boundaries of variable accessibility and memory persistence in C. Learn how block scope protects local state, how global scope functions, why variable shadowing occurs, and how the OS manages memory segments."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border-2 border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 text-xl border border-amber-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-amber-200 tracking-tight",children:"Teacher's Corner: The Private Bedroom vs Public Park Analogy"}),e.jsx("p",{className:"text-xs text-amber-300/80",children:"A simple mental model taught by Sukanta Hui at Coder & AccoTax (Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🏡"})," Step 1: Scope vs Lifetime Made Intuitive"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Beginners often mix up ",e.jsx("strong",{children:"Scope"})," and ",e.jsx("strong",{children:"Lifetime"}),". Here is how Sukanta Hui explains it:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30 space-y-2",children:[e.jsx("span",{className:"text-sky-300 font-bold text-sm block",children:"1. Local / Block Scope = Your Private Bedroom:"}),e.jsxs("p",{className:"text-slate-300",children:["Variables declared inside braces ",e.jsx("code",{children:"{ int x = 10; }"})," belong strictly to that room. When you leave the room (closing brace), the room is tidied up and the local variable vanishes! Nobody outside can see or touch it."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-500/30 space-y-2",children:[e.jsx("span",{className:"text-amber-300 font-bold text-sm block",children:"2. Global Scope = A Public City Park in Barrackpore:"}),e.jsx("p",{className:"text-slate-300",children:"A variable declared outside all functions is like a statue in a public park. Anyone walking by from any function can view it, paint it, or modify it! If a bug happens, it's hard to know which function caused it."})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"🎭"})," Step 2: The Mask of Variable Shadowing"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["What happens when ",e.jsx("strong",{children:"Tuhina"})," declares a local variable ",e.jsx("code",{children:"int count = 5;"})," inside a function when there is already a global ",e.jsx("code",{children:"int count = 100;"}),"?"]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300",children:[e.jsx("span",{className:"text-emerald-400 font-bold block font-sans mb-1",children:"🎭 Variable Shadowing Mechanics:"}),"Inside that function, the local ",e.jsx("code",{children:"count"})," wears a ",e.jsx("strong",{children:"mask"})," that temporarily hides the global ",e.jsx("code",{children:"count"}),". Any updates to ",e.jsx("code",{children:"count"})," only affect the local 5, leaving the global 100 completely untouched! Once the function returns, the global 100 becomes visible again!"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore diverse scoping scenarios: block isolation, loop headers, global configuration flags, and shadowing traps"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Block Scope in Conditionals"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"Block Isolation"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Temporary calculation variables declared inside ",e.jsx("code",{children:"if"})," blocks die upon block exit."]}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`if (orderTotal > 5000.0) {
    double discount = orderTotal * 0.10; // Exists only inside this block!
    orderTotal -= discount;
    printf("Discount Applied: INR %.2f\\n", discount);
}
// 'discount' is completely destroyed here!`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Loop-Header Scope in C99"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"C99 for-loop"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Loop variables declared in ",e.jsx("code",{children:"for(int i=0; ...)"})," prevent polluting the parent function."]}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`for (int i = 0; i < 5; i++) {
    printf("Item %d\\n", i);
}
// In C99+, 'i' is out of scope here!
// You can declare 'for (int i = 0; ...)' again safely!`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Safe Global Constant Pattern"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"const Read-Only"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Shares immutable system constants across functions without side-effect risks."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`const double TAX_RATE_GST = 0.18; // Immutable global
const int MAX_USERS = 500;

double calculateGross(double net) {
    return net * (1.0 + TAX_RATE_GST); // Read-only access is safe!
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Multi-Tier Nested Shadowing"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Lexical Lookup"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Demonstrates how innermost declarations always take lexical precedence."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int val = 1; // Global
void test(void) {
    int val = 2; // Function local
    {
        int val = 3; // Block local
        printf("%d ", val); // Prints 3
    }
    printf("%d ", val); // Prints 2
}`})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Memory Segments & Variable Lifetimes"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"Operating System Memory Segments: Lifetime & Scope Hierarchy"}),e.jsxs("g",{transform:"translate(40, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"170",rx:"12",fill:"#1e293b",stroke:"#64748b",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"30",textAnchor:"middle",fill:"#94a3b8",className:"font-mono text-xs font-bold",children:"Text (.text / .rodata)"}),e.jsx("text",{x:"15",y:"65",fill:"#cbd5e1",className:"text-[10px] font-mono",children:"Compiled Code"}),e.jsx("text",{x:"15",y:"90",fill:"#cbd5e1",className:"text-[10px] font-mono",children:"String Literals"}),e.jsx("text",{x:"15",y:"115",fill:"#64748b",className:"text-[10px]",children:"Read-Only Memory"}),e.jsx("text",{x:"15",y:"145",fill:"#38bdf8",className:"text-[10px]",children:"Program Duration"})]}),e.jsxs("g",{transform:"translate(250, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"200",height:"170",rx:"12",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"100",y:"30",textAnchor:"middle",fill:"#f59e0b",className:"font-mono text-xs font-bold",children:"Data (.data / .bss)"}),e.jsx("text",{x:"15",y:"65",fill:"#fde68a",className:"text-[10px] font-mono",children:"Global Variables"}),e.jsx("text",{x:"15",y:"90",fill:"#fde68a",className:"text-[10px] font-mono",children:"Static Local Variables"}),e.jsx("text",{x:"15",y:"115",fill:"#94a3b8",className:"text-[10px]",children:"Fixed RAM Addresses"}),e.jsx("text",{x:"15",y:"145",fill:"#38bdf8",className:"text-[10px]",children:"Program Duration"})]}),e.jsxs("g",{transform:"translate(480, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"170",rx:"12",fill:"#1e293b",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"30",textAnchor:"middle",fill:"#a78bfa",className:"font-mono text-xs font-bold",children:"Heap Segment"}),e.jsx("text",{x:"15",y:"65",fill:"#ddd6fe",className:"text-[10px] font-mono",children:"malloc() / calloc()"}),e.jsx("text",{x:"15",y:"90",fill:"#ddd6fe",className:"text-[10px] font-mono",children:"Dynamic Memory"}),e.jsx("text",{x:"15",y:"115",fill:"#94a3b8",className:"text-[10px]",children:"Grows Upward"}),e.jsx("text",{x:"15",y:"145",fill:"#a78bfa",className:"text-[10px]",children:"Until free()"})]}),e.jsxs("g",{transform:"translate(690, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"190",height:"170",rx:"12",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"95",y:"30",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs font-bold",children:"Stack Segment"}),e.jsx("text",{x:"15",y:"65",fill:"#a7f3d0",className:"text-[10px] font-mono",children:"Local Variables"}),e.jsx("text",{x:"15",y:"90",fill:"#a7f3d0",className:"text-[10px] font-mono",children:"Function Parameters"}),e.jsx("text",{x:"15",y:"115",fill:"#94a3b8",className:"text-[10px]",children:"Grows Downward"}),e.jsx("text",{x:"15",y:"145",fill:"#f43f5e",className:"text-[10px]",children:"Block Scope Lifetime"})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: VariableScopeDemo.c"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"VariableScopeDemo.c"}),") demonstrates global variable mutation across functions, local variable shadowing, and nested block scope isolation."]}),e.jsx(t,{fileModule:x,title:"VariableScopeDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     VARIABLE SCOPE & LIFETIME LAB - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] Global Variable Mutation Across Functions ---
Initial globalSystemCounter in main() = 100
   [demonstrateGlobalAccess] Reading globalSystemCounter = 100
   [demonstrateGlobalAccess] Updated globalSystemCounter = 150
After function call in main() = 150

--- [2] Variable Shadowing (Local Masks Global) ---
   [demonstrateLocalShadowing] Local Shadowed Value = 999
Global globalSystemCounter in main() remains = 150

--- [3] Block Scope & Lifetime Inside Braces { } ---
   [demonstrateBlockScope] Outer block: outerX = 10
      [Nested Block] innerY = 20, Shadowed outerX = 55
   [demonstrateBlockScope] After nested block: outerX = 10 (Restored)

===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Overusing Global Variables:"})," Mutable globals create hidden dependencies that make programs difficult to debug and test."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Unintended Shadowing:"})," Declaring a local variable with the same name as a global can cause confusion; compile with ",e.jsx("code",{children:"-Wshadow"})," to catch these early."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Accessing Out-of-Scope Variables:"})," Attempting to access a variable outside its declaring ",e.jsx("code",{children:"{ }"})," block triggers an 'undeclared identifier' compiler error."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"Why does the C runtime allocate local variables on the call stack instead of in the data segment? How does the stack enable functions to be called recursively without overwriting each other's local variables?"})]}),e.jsx("section",{children:e.jsx(a,{title:"Module 001_004 Topic 2 FAQs: Variable Scope",questions:h})}),e.jsx("section",{children:e.jsx(n,{content:p,title:"Module 001_004 Topic 2 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_004_topic2_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Always keep your variable scope as narrow and local as possible! Declare variables right when you need them to keep your code clean, modular, and bug-free! — Sukanta Hui"})})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),b=`/**
 * ============================================================================
 * Program: StorageClassesDemo.c
 * Module: 001_004 - Functions & Modular Programming
 * Topic 3: Storage Classes: auto, register, static, and extern
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>

/* ============================================================================
 * 1. EXTERN STORAGE CLASS: Global variable linkage across compilation units
 * ============================================================================ */
int globalSharedCounter = 500; // Definition of extern-capable variable

/* ============================================================================
 * 2. STATIC FUNCTION: Internal Linkage (Private to this file only)
 * ============================================================================ */
static void internalPrivateHelper(const char *msg) {
    printf("   [Internal Helper] %s\\n", msg);
}

/* ============================================================================
 * 3. STATIC LOCAL VARIABLE: Persists across multiple function invocations!
 * ============================================================================ */
void generateTransactionId(const char *user) {
    /* auto (default): Re-created and destroyed on every call */
    int regularCounter = 1;

    /* static: Allocated once; retains its value between function calls! */
    static int persistentTransactionCounter = 1001;

    printf("User: %-12s | Regular (auto): %d | Static Transaction ID: TXN-%d\\n",
           user, regularCounter++, persistentTransactionCounter++);
}

/* ============================================================================
 * 4. REGISTER STORAGE CLASS: CPU Register optimization hint
 * ============================================================================ */
void benchmarkRegisterLoop(void) {
    register int fastCounter = 0; // Hint to keep in CPU register (e.g. EAX/ECX)
    long long sum = 0;

    for (fastCounter = 1; fastCounter <= 1000; fastCounter++) {
        sum += fastCounter;
    }
    printf("   Sum from 1 to 1000 calculated in CPU register: %lld\\n", sum);
    // Note: Cannot take address (&fastCounter) because registers do not have RAM addresses!
}

int main(void) {
    printf("===================================================================\\n");
    printf("     STORAGE CLASSES IN C - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* 1. Static Local Variable Persistence Test */
    printf("--- [1] Static Local Variable (Persistent State Memory) ---\\n");
    generateTransactionId("Swadeep");
    generateTransactionId("Tuhina");
    generateTransactionId("Abhronila");
    generateTransactionId("Debangshu");

    /* 2. Register Storage Class */
    printf("\\n--- [2] Register Storage Class (CPU Core Optimization) ---\\n");
    benchmarkRegisterLoop();

    /* 3. Static Internal Linkage Function */
    printf("\\n--- [3] Static Internal Linkage Helper Routine ---\\n");
    internalPrivateHelper("Module state verified. All storage classes functioning!");

    printf("\\n===================================================================\\n");
    return 0;
}
`,g=[{question:"What is a Storage Class in C?",shortAnswer:"A specifier that defines the scope (visibility), lifetime (duration), memory storage location (Stack, Heap, Data segment, or CPU Register), and linkage (internal vs external) of a variable or function.",explanation:"C provides four standard storage classes: `auto`, `register`, `static`, and `extern`.",hint:"Defines scope, lifetime, memory location, and linkage.",level:"basic"},{question:"What is the `auto` Storage Class?",shortAnswer:"The default storage class for all local variables declared inside functions or blocks, allocating memory on the runtime stack that is destroyed upon block exit.",explanation:"Because it is the default, the `auto` keyword is rarely written explicitly in modern C code.",hint:"Default automatic stack variable.",level:"basic"},{question:"What is the `static` Storage Class when applied to a Local Variable?",shortAnswer:"It gives the local variable static storage duration (persisting in the data segment across function calls) while preserving its local block scope visibility.",explanation:"Initialized only once when the program launches; remembers its value between consecutive function invocations.",hint:"Remembers value across calls without global pollution.",level:"basic",codeExample:`void countCalls(void) {
    static int count = 0; // Initialized once!
    count++;
    printf("Call #%d\\n", count);
}`},{question:"What is the `static` Storage Class when applied to a Global Variable or Function?",shortAnswer:"It gives the global identifier Internal Linkage, restricting its visibility strictly to the source file (`.c`) where it is declared and hiding it from other compilation units.",explanation:"Used for encapsulation and data hiding to create private module helpers.",hint:"Internal linkage restricts visibility to current file.",level:"intermediate"},{question:"What is the `extern` Storage Class?",shortAnswer:"A declaration specifier that tells the compiler that a global variable or function is defined with External Linkage in another translation unit (source file), without allocating new storage.",explanation:"Allows sharing global state or library functions across multiple `.c` files in a multi-file project.",hint:"Declares variable defined in another file.",level:"intermediate",codeExample:`// In file1.c:
int globalScore = 100;

// In file2.c:
extern int globalScore; // References file1.c's variable!`},{question:"What is the `register` Storage Class?",shortAnswer:"A hint to the compiler to store the variable directly in a high-speed CPU register instead of RAM, accelerating access for intensive loop counters.",explanation:"You CANNOT apply the address-of operator (`&`) to a `register` variable because registers do not have physical RAM byte addresses!",hint:"CPU register optimization hint; no RAM address.",level:"intermediate"},{question:"Why does `&regVar` cause a compiler error if `regVar` is declared with `register`?",shortAnswer:"Because CPU registers reside inside the processor silicon core, NOT in system RAM, and therefore have no addressable memory addresses.",explanation:"The compiler will halt with `error: address of register variable requested`.",hint:"Registers do not have RAM addresses.",level:"basic"},{question:"What is the difference between Internal Linkage and External Linkage?",shortAnswer:"- Internal Linkage (`static` globals/functions): Identifier can be referenced only within the current translation unit.\n- External Linkage (regular globals/functions / `extern`): Identifier can be shared and linked across multiple translation units.",explanation:"Controls multi-file visibility across linker object files.",hint:"File-private vs project-wide linkage.",level:"intermediate"},{question:"What default initial value do `static` and `extern` variables receive if not explicitly initialized?",shortAnswer:"They are automatically zero-initialized by the system: integer types receive `0`, floats `0.0`, pointers `NULL`, and characters `\\0`.",explanation:"Stored in the `.bss` (Block Started by Symbol) segment.",hint:"Zero-initialized by default.",level:"basic"},{question:"What is the Diary / Ledger Analogy taught by Sukanta Hui for `static` local variables?",shortAnswer:"`auto` variables are like wiping a whiteboard clean after every class, whereas `static` local variables are like a teacher's private diary that stays locked in the room and never forgets previous notes!",explanation:"Helps beginners grasp persistence without global exposure.",hint:"Whiteboard wiped clean vs private diary remembering notes.",level:"basic"},{question:"Can a `static` local variable be initialized with a non-constant expression in C?",shortAnswer:"In ANSI C / C99, `static` variables with static storage duration MUST be initialized with a compile-time constant expression.",explanation:"They are initialized at program load time before `main()` starts running.",hint:"Must use compile-time constant for static initializer.",level:"intermediate",codeExample:`static int count = 10; // OK
// static int x = rand(); // Error in standard C!`},{question:"How does `typedef` relate syntactically to storage class specifiers in C grammar?",shortAnswer:"In C grammar specifications, `typedef` is syntactically classified as a storage class specifier because it appears in the same declaration specifier slot.",explanation:"You cannot combine `typedef` with `static` or `extern` in the same declaration.",hint:"Classified as storage class specifier in C grammar.",level:"advanced"},{question:"What is a Tentative Definition in C?",shortAnswer:"A file-scope variable declaration without an initializer (e.g. `int x;`), which acts as a tentative definition that the compiler turns into a real definition if no other definition appears.",explanation:"Allowed in C file scope, but prohibited inside local function blocks.",hint:"File-scope declaration without explicit initializer.",level:"advanced"},{question:"Why do modern optimizing compilers (e.g. GCC with `-O2` / `-O3`) mostly ignore the `register` keyword?",shortAnswer:"Because modern compiler Register Allocation algorithms (such as Graph Coloring) are far better at allocating CPU registers optimally than human programmers.",explanation:"`register` remains in the standard mainly for backwards compatibility and preventing `&` address taking.",hint:"Compiler optimizers perform superior register allocation.",level:"intermediate"},{question:"How can you implement a Singleton or Persistent State Machine in C using `static` variables?",shortAnswer:"Declare `static` state variables inside the state machine dispatcher function; the state remains private to the function while surviving across infinite execution cycles.",explanation:"Prevents other files from corrupting the state machine.",hint:"Encapsulates state inside function.",level:"intermediate"},{question:"What happens if two different `.c` files declare a global variable with the same name without `static` or `extern`?",shortAnswer:"The linker will report a 'multiple definition' error (`redefinition of symbol`) during the linking phase.",explanation:"Qualifying one or both with `static` gives them internal linkage and resolves the collision.",hint:"Linker collision unless marked static.",level:"intermediate"},{question:"What is the memory overhead of a `static` local variable compared to an `auto` variable?",shortAnswer:"A `static` local variable consumes a fixed memory slot in the Data Segment throughout program execution, whereas an `auto` variable consumes stack space only while its declaring function is executing.",explanation:"Trade-off: permanence vs stack reuse.",hint:"Fixed data segment allocation vs dynamic stack reuse.",level:"intermediate"},{question:"How do header files use `extern` to share global variables safely?",shortAnswer:"Header files declare `extern int myGlobal;`, and exactly ONE `.c` implementation file provides the definition `int myGlobal = 0;`.",explanation:"Prevents duplicate symbol errors across multiple `#include` statements.",hint:"extern declaration in header, single definition in .c file.",level:"intermediate"},{question:"What is `static inline` in C header files?",shortAnswer:"A function defined in a header file with `static inline` to allow each including `.c` file to emit its own private inlined copy without causing duplicate symbol linker errors.",explanation:"Standard pattern for high-performance utility headers in systems code.",hint:"Header inline functions without linker collisions.",level:"advanced"},{question:"Can a function marked `static` be called via a Function Pointer in another file?",shortAnswer:"Yes! If the defining file explicitly exports a function pointer pointing to the `static` function, another file can invoke it through the pointer.",explanation:"Internal linkage hides the symbol name from the linker, but the executable code address in RAM remains valid.",hint:"Accessible via function pointer if address is exported.",level:"advanced"},{question:"What is the difference between `const` and `static`?",shortAnswer:"- `const` is a Type Qualifier specifying that data is read-only (immutable).\n- `static` is a Storage Class specifying storage duration and linkage (internal visibility/persistence).",explanation:"You can combine them: `static const double PI = 3.14159;`.",hint:"Immutability qualifier vs storage/linkage class.",level:"basic"},{question:"What is the lifetime of an `extern` variable?",shortAnswer:"Static Storage Duration; it exists for the entire duration of the program from startup to termination.",explanation:"All global variables linked via `extern` live in the data segment.",hint:"Lives for full program execution.",level:"basic"},{question:"What storage class is assigned to function parameters by default in C?",shortAnswer:"`auto` (Automatic storage duration on the call stack; you can also specify `register`).",explanation:"Parameters cannot be marked `static` or `extern`.",hint:"Automatic stack storage duration.",level:"basic"},{question:"How does `static` support the Object-Oriented concept of 'Encapsulation' in C?",shortAnswer:"By making internal helper functions and state variables `static`, a C library hides its implementation details and exposes only clean public APIs via header files.",explanation:"Creates private vs public interface boundaries in modular C.",hint:"Hides private implementation details in C modules.",level:"intermediate"},{question:"What is Sukanta Hui's memory mantra for Storage Classes in C?",shortAnswer:"- `auto`: Temporary stack worker\n- `register`: High-speed CPU runner\n- `static`: Faithful diary that never forgets\n- `extern`: Global passport across files",explanation:"Memorable 4-point summary for competitive exams and interviews.",hint:"Stack worker, CPU runner, faithful diary, global passport.",level:"basic"}],y=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_004: Functions & Modular Programming
Topic 3: Storage Classes in C: auto, register, static, and extern
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: What is a Storage Class?
A: A Storage Class tells the C compiler 4 critical properties of a variable:
   1. Storage Location : RAM Stack, RAM Data Segment, or CPU Register?
   2. Lifetime         : Temporary (block exit) or Permanent (program run)?
   3. Scope            : Local block or Global file?
   4. Initial Value    : Zero (static/extern) or Garbage (auto/register)?

SUKANTA HUI'S 4-CHARACTER METAPHOR:
  - auto     : The Temporary Stack Worker (comes, does work, leaves)
  - register : The High-Speed CPU Sprinter (lives inside CPU core, no RAM address)
  - static   : The Faithful Diary (stays locked in room, remembers everything!)
  - extern   : The Global Passport (declared in one file, usable across the project!)

2. MASTER STORAGE CLASS COMPARISON TABLE:
--------------------------------------------------------------------------------
Storage Class | Location     | Scope        | Lifetime  | Default Value
--------------+--------------+--------------+-----------+-----------------------
auto          | Stack        | Local Block  | Block     | Garbage
register      | CPU Register | Local Block  | Block     | Garbage (No &address!)
static (local)| Data Segment | Local Block  | Program   | Zero (0, 0.0, NULL)
static (file) | Data Segment | File Private | Program   | Zero (Internal Link)
extern        | Data Segment | Project-wide | Program   | Zero (External Link)

3. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. Use 'static' local variables for unique ID counters and state machines!
2. Use 'static' on global functions you want to keep private to a file!
3. Never use '&' on a 'register' variable; it has no RAM address!
4. In header files, use 'extern' for variables to avoid duplicate symbol errors!
================================================================================
`;function v(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_004 · Topic 3"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Storage Classes & Linkage"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Storage Classes in C: auto, register, static & extern"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master the four storage classes in C. Learn how ",e.jsx("code",{children:"static"})," creates persistent local state and internal linkage, how ",e.jsx("code",{children:"extern"})," binds multi-file projects, and how ",e.jsx("code",{children:"register"})," guides CPU optimizations."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-900 border-2 border-purple-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 text-xl border border-purple-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-purple-200 tracking-tight",children:"Teacher's Corner: The 4 Storage Class Personalities"}),e.jsx("p",{className:"text-xs text-purple-300/80",children:"A memorable four-character metaphor by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"👥"})," Step 1: Meet the 4 Storage Class Personalities"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Every variable you create in C has a personality defined by its storage class:"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-sky-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-sky-300 font-bold block text-sm",children:"1. auto (The Temporary Worker)"}),e.jsx("p",{className:"text-slate-300",children:"Default for local variables. Lives on the stack, does its task, and disappears when the function returns!"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-pink-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-pink-300 font-bold block text-sm",children:"2. register (The CPU Sprinter)"}),e.jsxs("p",{className:"text-slate-300",children:["Lives directly inside the CPU's registers for blistering loop speed. Has ",e.jsx("strong",{children:"no RAM address"})," (cannot use ",e.jsx("code",{children:"&"}),")!"]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-emerald-300 font-bold block text-sm",children:"3. static (The Faithful Diary)"}),e.jsxs("p",{className:"text-slate-300",children:["Stays locked in the function room, but ",e.jsx("strong",{children:"never forgets"})," previous values across calls. Zeroed automatically!"]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-purple-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-purple-300 font-bold block text-sm",children:"4. extern (The Global Passport)"}),e.jsxs("p",{className:"text-slate-300",children:["Defined in one ",e.jsx("code",{children:".c"})," file and shared across all other source files in the entire project build!"]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✨"})," Step 2: The Magic of `static` Local Variables"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["In our lab, ",e.jsx("strong",{children:"Abhronila"})," wanted to assign unique auto-incrementing transaction IDs (",e.jsx("code",{children:"TXN-1001"}),", ",e.jsx("code",{children:"TXN-1002"}),") every time a student enrolled:"]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300",children:[e.jsx("span",{className:"text-emerald-400 font-bold block font-sans mb-1",children:"💡 Persistent State Without Messy Globals:"}),"void enrollStudent(const char *name) {",e.jsx("br",{}),"    ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"static int nextTxnId = 1001;"})," ",e.jsx("span",{className:"text-slate-500",children:"// Allocated once in data segment!"}),e.jsx("br",{}),'    printf("Enrolled: %s | ID: TXN-%d\\n", name, nextTxnId++);',e.jsx("br",{}),"}"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Real-world applications of storage classes across embedded state machines and multi-file linkage"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Auto-Incrementing ID Counter"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"static local"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Preserves state between calls without exposing a mutable global variable."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int getNextSessionToken(void) {
    static int currentToken = 5000; // Initialized once
    return ++currentToken;
}

// Call 1 -> 5001
// Call 2 -> 5002
// Call 3 -> 5003`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Private File Helper (Encapsulation)"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"static function"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Restricts visibility strictly to the current source file (internal linkage)."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`// Only callable inside this .c file; hidden from linker!
static void sanitizeInputBuffer(char *buf) {
    if (buf == NULL) return;
    // Private cleaning logic...
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: High-Speed Register Counter"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"register"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Requests CPU register placement for tight mathematical iteration loops."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`void computeFastSum(int limit) {
    register int i;
    long long total = 0;
    for (i = 1; i <= limit; i++) {
        total += i;
    }
    // &i is invalid! (Registers have no RAM address)
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Multi-File Extern Linkage"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"extern"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Shares a single global state across multiple compilation units cleanly."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`// In config.h (Header):
extern int g_systemStatus;

// In config.c (Definition):
int g_systemStatus = 1;

// In main.c (Usage):
#include "config.h"
printf("Status: %d\\n", g_systemStatus);`})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Storage Class Decision Matrix"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"260",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"C Storage Classes: Storage Location, Lifetime & Linkage Spectrum"}),e.jsxs("g",{transform:"translate(40, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"170",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-mono text-sm font-bold",children:"auto"}),e.jsxs("text",{x:"15",y:"60",fill:"#cbd5e1",className:"text-[10px]",children:["Location: ",e.jsx("strong",{children:"RAM Stack"})]}),e.jsxs("text",{x:"15",y:"85",fill:"#cbd5e1",className:"text-[10px]",children:["Scope: ",e.jsx("strong",{children:"Local Block"})]}),e.jsxs("text",{x:"15",y:"110",fill:"#cbd5e1",className:"text-[10px]",children:["Lifetime: ",e.jsx("strong",{children:"Block Exit"})]}),e.jsxs("text",{x:"15",y:"135",fill:"#f43f5e",className:"text-[10px]",children:["Default Value: ",e.jsx("strong",{children:"Garbage"})]}),e.jsx("text",{x:"15",y:"155",fill:"#94a3b8",className:"text-[9px]",children:"Linkage: None"})]}),e.jsxs("g",{transform:"translate(250, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"170",rx:"12",fill:"#1e293b",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"30",textAnchor:"middle",fill:"#f43f5e",className:"font-mono text-sm font-bold",children:"register"}),e.jsxs("text",{x:"15",y:"60",fill:"#cbd5e1",className:"text-[10px]",children:["Location: ",e.jsx("strong",{children:"CPU Core"})]}),e.jsxs("text",{x:"15",y:"85",fill:"#cbd5e1",className:"text-[10px]",children:["Scope: ",e.jsx("strong",{children:"Local Block"})]}),e.jsxs("text",{x:"15",y:"110",fill:"#cbd5e1",className:"text-[10px]",children:["Lifetime: ",e.jsx("strong",{children:"Block Exit"})]}),e.jsxs("text",{x:"15",y:"135",fill:"#f43f5e",className:"text-[10px]",children:["Default Value: ",e.jsx("strong",{children:"Garbage"})]}),e.jsx("text",{x:"15",y:"155",fill:"#f43f5e",className:"text-[9px]",children:"No &RAM address!"})]}),e.jsxs("g",{transform:"translate(460, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"200",height:"170",rx:"12",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"100",y:"30",textAnchor:"middle",fill:"#34d399",className:"font-mono text-sm font-bold",children:"static"}),e.jsxs("text",{x:"15",y:"60",fill:"#cbd5e1",className:"text-[10px]",children:["Location: ",e.jsx("strong",{children:"Data Segment"})]}),e.jsxs("text",{x:"15",y:"85",fill:"#cbd5e1",className:"text-[10px]",children:["Scope: ",e.jsx("strong",{children:"Local / File"})]}),e.jsxs("text",{x:"15",y:"110",fill:"#34d399",className:"text-[10px]",children:["Lifetime: ",e.jsx("strong",{children:"Program Run"})]}),e.jsxs("text",{x:"15",y:"135",fill:"#34d399",className:"text-[10px]",children:["Default Value: ",e.jsx("strong",{children:"Zero (0)"})]}),e.jsx("text",{x:"15",y:"155",fill:"#34d399",className:"text-[9px]",children:"Internal Linkage"})]}),e.jsxs("g",{transform:"translate(690, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"190",height:"170",rx:"12",fill:"#1e293b",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("text",{x:"95",y:"30",textAnchor:"middle",fill:"#a78bfa",className:"font-mono text-sm font-bold",children:"extern"}),e.jsxs("text",{x:"15",y:"60",fill:"#cbd5e1",className:"text-[10px]",children:["Location: ",e.jsx("strong",{children:"Data Segment"})]}),e.jsxs("text",{x:"15",y:"85",fill:"#cbd5e1",className:"text-[10px]",children:["Scope: ",e.jsx("strong",{children:"Project-wide"})]}),e.jsxs("text",{x:"15",y:"110",fill:"#a78bfa",className:"text-[10px]",children:["Lifetime: ",e.jsx("strong",{children:"Program Run"})]}),e.jsxs("text",{x:"15",y:"135",fill:"#34d399",className:"text-[10px]",children:["Default Value: ",e.jsx("strong",{children:"Zero (0)"})]}),e.jsx("text",{x:"15",y:"155",fill:"#a78bfa",className:"text-[9px]",children:"External Linkage"})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: StorageClassesDemo.c"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"StorageClassesDemo.c"}),") demonstrates static local variable persistence across calls, register CPU optimization loops, and static internal linkage helper functions."]}),e.jsx(t,{fileModule:b,title:"StorageClassesDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     STORAGE CLASSES IN C - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] Static Local Variable (Persistent State Memory) ---
User: Swadeep      | Regular (auto): 1 | Static Transaction ID: TXN-1001
User: Tuhina       | Regular (auto): 1 | Static Transaction ID: TXN-1002
User: Abhronila    | Regular (auto): 1 | Static Transaction ID: TXN-1003
User: Debangshu    | Regular (auto): 1 | Static Transaction ID: TXN-1004

--- [2] Register Storage Class (CPU Core Optimization) ---
   Sum from 1 to 1000 calculated in CPU register: 500500

--- [3] Static Internal Linkage Helper Routine ---
   [Internal Helper] Module state verified. All storage classes functioning!

===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Taking Address of Register Variable:"})," Writing ",e.jsx("code",{children:"&regVar"})," triggers a compiler error because CPU registers lack RAM memory addresses."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Redefining Extern Variables:"})," Initializing an ",e.jsx("code",{children:"extern"})," variable in multiple ",e.jsx("code",{children:".c"})," files causes duplicate symbol linker errors."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting Static on Helper Functions:"})," Failing to mark private module functions as ",e.jsx("code",{children:"static"})," exposes internal names to global linker collisions."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["How do ",e.jsx("code",{children:"static"})," global variables and ",e.jsx("code",{children:"static"})," functions enable C programmers to achieve true Object-Oriented style data hiding (encapsulation) without classes?"]})]}),e.jsx("section",{children:e.jsx(a,{title:"Module 001_004 Topic 3 FAQs: Storage Classes",questions:g})}),e.jsx("section",{children:e.jsx(n,{content:y,title:"Module 001_004 Topic 3 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_004_topic3_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Remember the 4 storage class personalities: auto for temporary tasks, register for speed, static to remember everything, and extern to share across files! — Sukanta Hui"})})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),w=`/**
 * ============================================================================
 * Program: RecursionStackDemo.c
 * Module: 001_004 - Functions & Modular Programming
 * Topic 4: Recursion: Base Condition, Stack Frame Expansion & Tail Calls
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)
 * Standard: ANSI C / C99
 * ============================================================================
 */

#include <stdio.h>

/* ============================================================================
 * 1. CLASSIC RECURSION: Factorial with Call Stack Trace
 * ============================================================================ */
unsigned long long calculateFactorial(int n, int depth) {
    for (int i = 0; i < depth; i++) printf("  ");
    printf("-> Entering fact(%d) [Stack Depth %d]\\n", n, depth);

    /* BASE CASE: Halts recursion and begins call stack unwinding */
    if (n <= 1) {
        for (int i = 0; i < depth; i++) printf("  ");
        printf("<- Base Case Reached at fact(1) = 1 [Unwinding Begins]\\n");
        return 1;
    }

    /* RECURSIVE STEP: fact(n) = n * fact(n-1) */
    unsigned long long subResult = calculateFactorial(n - 1, depth + 1);
    unsigned long long result = n * subResult;

    for (int i = 0; i < depth; i++) printf("  ");
    printf("<- Returning from fact(%d): %d * %llu = %llu\\n", n, n, subResult, result);
    return result;
}

/* ============================================================================
 * 2. TAIL RECURSION: Accumulator passed along; optimized by modern compilers
 * ============================================================================ */
unsigned long long factorialTailRecursive(int n, unsigned long long accumulator) {
    if (n <= 1) return accumulator;
    return factorialTailRecursive(n - 1, n * accumulator); // Pure tail call
}

/* ============================================================================
 * 3. MULTI-BRANCH RECURSION: Fibonacci Sequence
 * ============================================================================ */
int calculateFibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return calculateFibonacci(n - 1) + calculateFibonacci(n - 2);
}

/* ============================================================================
 * 4. CLASSIC RECURSIVE PUZZLE: Tower of Hanoi 3-Peg Solver
 * ============================================================================ */
void solveTowerOfHanoi(int disks, char source, char destination, char auxiliary) {
    if (disks == 1) {
        printf("   Move disk 1 from peg %c -> peg %c\\n", source, destination);
        return;
    }
    solveTowerOfHanoi(disks - 1, source, auxiliary, destination);
    printf("   Move disk %d from peg %c -> peg %c\\n", disks, source, destination);
    solveTowerOfHanoi(disks - 1, auxiliary, destination, source);
}

int main(void) {
    printf("===================================================================\\n");
    printf("     RECURSION & CALL STACK ANALYSIS - CODER & ACCOTAX\\n");
    printf("     Educator: Sukanta Hui | Barrackpore Systems Lab\\n");
    printf("===================================================================\\n\\n");

    /* 1. Factorial Call Stack Visualization */
    printf("--- [1] Factorial Call Stack Expansion & Unwinding (N = 4) ---\\n");
    unsigned long long factResult = calculateFactorial(4, 0);
    printf("Final Calculated Factorial (4!) = %llu\\n\\n", factResult);

    /* 2. Tail Recursion */
    printf("--- [2] Tail Recursive Factorial (N = 5, Accumulator = 1) ---\\n");
    printf("5! via Tail Recursion = %llu\\n\\n", factorialTailRecursive(5, 1));

    /* 3. Fibonacci Sequence */
    printf("--- [3] Recursive Fibonacci Terms [0 to 7] ---\\n");
    for (int i = 0; i <= 7; i++) {
        printf("Fib(%d) = %d  ", i, calculateFibonacci(i));
    }
    printf("\\n\\n");

    /* 4. Tower of Hanoi */
    printf("--- [4] Tower of Hanoi Solution (3 Disks: A -> C via B) ---\\n");
    solveTowerOfHanoi(3, 'A', 'C', 'B');

    printf("\\n===================================================================\\n");
    return 0;
}
`,j=[{question:"What is Recursion in C programming?",shortAnswer:"A programming technique where a function solves a computational problem by calling itself directly or indirectly on a smaller subproblem until reaching a terminating base condition.",explanation:"Consists of two mandatory components: The Base Condition (halting rule) and the Recursive Step (self-invocation with smaller input).",hint:"Function calling itself on smaller subproblems.",level:"basic"},{question:"What is the Base Condition (Base Case) and why is it mandatory?",shortAnswer:"The stopping condition that returns a known, trivial result without making further recursive calls. Without a base condition, the function calls itself indefinitely until the stack memory exhausts, causing a Stack Overflow crash.",explanation:"Always write and test the base case first.",hint:"Halting condition preventing stack overflow.",level:"basic",codeExample:`int fact(int n) {
    if (n <= 1) return 1; // BASE CASE
    return n * fact(n - 1); // RECURSIVE STEP
}`},{question:"What is a Stack Overflow in C recursion?",shortAnswer:"A fatal runtime crash (`SIGSEGV`) occurring when too many recursive stack frames are pushed onto the Call Stack, exceeding the maximum memory allocated for the stack by the operating system.",explanation:"Caused by missing base cases, wrong decrement logic (e.g. `fact(n+1)`), or excessively deep recursion depth.",hint:"Exhaustion of stack memory by excessive recursive calls.",level:"basic"},{question:"What are the two phases of recursive execution?",shortAnswer:`1. The Winding (Expansion) Phase: Each call pushes a new stack frame, postponing calculations until reaching the base case.
2. The Unwinding (Resolution) Phase: Returns propagate upward, calculating deferred expressions and popping stack frames.`,explanation:"Memory grows during winding and contracts during unwinding.",hint:"Winding (stack expansion) and Unwinding (stack resolution).",level:"intermediate"},{question:"What is Tail Recursion?",shortAnswer:"A special form of recursion where the recursive call is the ABSOLUTE LAST operation executed in the function, with no pending calculations left to perform after returning.",explanation:"Allows compilers with Tail Call Optimization (TCO) to reuse the current stack frame, reducing space complexity from $O(N)$ to $O(1)$.",hint:"Recursive call is final operation; eligible for stack optimization.",level:"intermediate",codeExample:`int factTail(int n, int acc) {
    if (n <= 1) return acc;
    return factTail(n - 1, n * acc); // Pure tail call
}`},{question:"What is Non-Tail (Head / Embedded) Recursion?",shortAnswer:"Recursion where operations remain to be performed after the recursive call returns (e.g. `return n * fact(n - 1)` has a pending multiplication).",explanation:"Requires maintaining all parent stack frames on the call stack until child calls return.",hint:"Pending operations exist after recursive return.",level:"intermediate"},{question:"What is the Russian Matryoshka Nesting Dolls Analogy for Recursion?",shortAnswer:"Opening a big doll reveals a smaller identical doll inside. You keep opening smaller dolls until you hit the solid baby doll (the Base Case!), and then you close them all back up one-by-one (the Unwinding phase).",explanation:"Sukanta Hui's visual classroom metaphor.",hint:"Nesting dolls opened until solid base doll is reached.",level:"basic"},{question:"What is Direct Recursion vs Indirect (Mutual) Recursion?",shortAnswer:"- Direct Recursion: Function `A()` calls `A()` directly.\n- Indirect Recursion: Function `A()` calls `B()`, and `B()` calls `A()` in a cycle.",explanation:"Indirect recursion requires forward declarations (prototypes) for compilation.",hint:"Calling itself vs calling through another function cycle.",level:"intermediate"},{question:"What is the Time and Space Complexity of recursive Factorial?",shortAnswer:`- Time Complexity: $\\mathcal{O}(N)$ (executes $N$ recursive calls).
- Space Complexity: $\\mathcal{O}(N)$ auxiliary stack memory (maintains $N$ concurrent stack frames).`,explanation:"An iterative loop uses $\\mathcal{O}(N)$ time and only $\\mathcal{O}(1)$ space.",hint:"O(N) time and O(N) stack space.",level:"intermediate"},{question:"Why is standard naive recursive Fibonacci `fib(n) = fib(n-1) + fib(n-2)` inefficient?",shortAnswer:"Because it has an exponential Time Complexity of $\\mathcal{O}(2^N)$, repeatedly re-calculating the exact same subproblems thousands of times in a branching tree.",explanation:"For example, `fib(5)` calculates `fib(3)` multiple times independently.",hint:"Exponential O(2^N) time due to overlapping redundant subproblems.",level:"intermediate"},{question:"What is the Tower of Hanoi problem and how is it solved recursively?",shortAnswer:"A mathematical game of moving $N$ disks from peg A to peg C using peg B, subject to rules (move 1 disk at a time; never place larger disk on smaller). Solved in $2^N - 1$ steps by moving $N-1$ disks to B, moving disk $N$ to C, and moving $N-1$ disks from B to C.",explanation:"The quintessential demonstration of divide-and-conquer recursion.",hint:"2^N - 1 moves via 3-step divide and conquer.",level:"intermediate"},{question:"How do you calculate the Greatest Common Divisor (GCD) using Euclidean recursion?",shortAnswer:"`int gcd(int a, int b) { return (b == 0) ? a : gcd(b, a % b); }`",explanation:"Reaches base case in $\\mathcal{O}(\\log(\\min(a, b)))$ steps; pure tail recursion.",hint:"gcd(b, a % b) with base case b == 0.",level:"basic",codeExample:`int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}`},{question:"What is Recursion Tree Visualization?",shortAnswer:"A tree diagram where each node represents a function call frame and child nodes represent sub-calls, visualizing branching factors and total computational work.",explanation:"Helps analyze time complexity and call patterns.",hint:"Hierarchical tree diagram of call invocations.",level:"intermediate"},{question:"When should you choose Recursion over Iteration in C?",shortAnswer:"When solving problems with natural recursive structure (e.g. Tree traversals, Graph DFS, QuickSort/MergeSort, Backtracking mazes, Tower of Hanoi) where an iterative solution requires complex manual stack management.",explanation:"For simple linear counting/summing, iteration is faster and uses less memory.",hint:"Trees, graphs, divide-and-conquer algorithms, and backtracking.",level:"intermediate"},{question:"What is Tail Call Optimization (TCO)?",shortAnswer:"A compiler optimization (enabled in GCC via `-O2`) where the compiler replaces the tail recursive call with a jump instruction (like a `while` loop), reusing the existing stack frame and eliminating stack overflow risks.",explanation:"Transforms $O(N)$ stack memory into $O(1)$ stack memory.",hint:"Compiler transforms tail call into jump loop.",level:"advanced"},{question:"How do you reverse a string recursively in C?",shortAnswer:"Base case: when pointers cross; recursive step: swap outermost characters `left` and `right`, and recurse on `(left + 1, right - 1)`.",explanation:"Two-pointer recursive in-place string reversal.",hint:"Swap boundary chars and recurse on inner substring.",level:"intermediate",codeExample:`void reverseStr(char *str, int l, int r) {
    if (l >= r) return;
    char t = str[l]; str[l] = str[r]; str[r] = t;
    reverseStr(str, l + 1, r - 1);
}`},{question:"What is Tree Recursion vs Linear Recursion?",shortAnswer:`- Linear Recursion: Makes at most ONE recursive call per invocation (e.g. Factorial, Linear Search).
- Tree Recursion: Makes TWO or more recursive calls per invocation (e.g. Fibonacci, Divide and Conquer).`,explanation:"Tree recursion creates exponential branching call stacks.",hint:"Single call path vs multiple branching call paths.",level:"intermediate"},{question:"What is Nested Recursion (e.g. Ackermann Function)?",shortAnswer:"A recursive function that passes a recursive call as an argument to another recursive call (e.g. `ackermann(m - 1, ackermann(m, n - 1))`).",explanation:"Grows at an extraordinarily rapid rate.",hint:"Recursive call passed as parameter to another recursive call.",level:"advanced"},{question:"How do you calculate the power $X^N$ in $\\mathcal{O}(\\log N)$ time using recursion?",shortAnswer:"If $N$ is even: $(X^{N/2})^2$; if $N$ is odd: $X \\times (X^{(N-1)/2})^2$; base case: $X^0 = 1$.",explanation:"Binary Exponentiation algorithm halves the exponent at each recursive step.",hint:"Halve exponent at each step: power(x, n/2).",level:"intermediate",codeExample:`double fastPower(double x, int n) {
    if (n == 0) return 1.0;
    double half = fastPower(x, n / 2);
    if (n % 2 == 0) return half * half;
    return x * half * half;
}`},{question:"How can you debug a runaway recursive function in GDB?",shortAnswer:"Use `backtrace` (or `bt`) to view the entire call stack history and inspect frame numbers, arguments, and depth.",explanation:"`bt -10` shows the last 10 stack frames before a crash.",hint:"Use 'backtrace' or 'bt' in GDB.",level:"intermediate"},{question:"What is the danger of using recursion on embedded microcontrollers (e.g. ARM Cortex-M, PIC, AVR)?",shortAnswer:"Embedded microcontrollers have severely constrained RAM (often only a few kilobytes); uncontrolled recursion quickly overflows the small hardware stack into global variables or registers, causing catastrophic hardware crashes.",explanation:"Many safety-critical standards (like MISRA C) ban or heavily restrict recursion in automotive/aerospace firmware.",hint:"Constrained RAM causes hardware stack overflow.",level:"advanced"},{question:"How do you print numbers from 1 to N using recursion WITHOUT loops?",shortAnswer:'Base case: `if (n == 0) return;`; recurse `print1ToN(n - 1);` first, and then `printf("%d ", n);` during the unwinding phase!',explanation:"Reversing the statement order prints numbers in ascending order.",hint:"Recurse first, print during unwinding phase.",level:"basic",codeExample:`void print1ToN(int n) {
    if (n == 0) return;
    print1ToN(n - 1); // Recurse first
    printf("%d ", n); // Print on unwinding
}`},{question:"How do you print numbers from N down to 1 using recursion?",shortAnswer:'Print `printf("%d ", n);` first, and then recurse `printNTo1(n - 1);` during the winding phase.',explanation:"Printing before the recursive call prints in descending order.",hint:"Print first, then recurse.",level:"basic"},{question:"What is an Accumulator in tail recursive programming?",shortAnswer:"An auxiliary parameter that carries the running intermediate result across successive recursive calls, eliminating the need to perform deferred calculations during unwinding.",explanation:"Enables converting non-tail recursion into tail recursion.",hint:"Parameter carrying running intermediate result.",level:"intermediate"},{question:"What is Sukanta Hui's golden advice for mastering recursion in C?",shortAnswer:"Always write the Base Case first, trust the recursive leap of faith on smaller subproblems, and never try to manually trace more than 3 stack levels in your head—draw the tree on paper!",explanation:"Visualizing the base case and unwinding phase prevents bugs.",hint:"Write base case first, draw stack tree on paper.",level:"basic"}],N=`================================================================================
CODER & ACCOTAX - C LANGUAGE STUDY NOTE
Module 001_004: Functions & Modular Programming
Topic 4: Recursion: Base Condition, Call Stack Frames & Tail Calls
Educator: Sukanta Hui | Location: Barrackpore, West Bengal
================================================================================

1. TEACHER'S INTUITIVE BREAKDOWN FOR BEGINNERS:
--------------------------------------------------------------------------------
Q: What is Recursion?
A: A function that solves a big problem by calling itself to solve a smaller
   subproblem, until reaching a trivial halting condition (The Base Case!).

THE RUSSIAN MATRYOSHKA NESTING DOLL METAPHOR:
  - You open a big doll -> find a smaller doll inside (Recursive call)
  - You open that smaller doll -> find an even smaller doll inside...
  - Finally, you hit the TINIEST SOLID DOLL -> The Base Case!
  - Then you close each doll back up in reverse order -> The Unwinding Phase!

2. THE 2 PHASES OF RECURSIVE EXECUTION:
--------------------------------------------------------------------------------
Phase 1: Winding (Call Stack Expansion)
         - Each call pushes a new Stack Frame onto the CPU Call Stack.
         - Calculations are postponed until the Base Case is reached.

Phase 2: Unwinding (Call Stack Resolution)
         - The base case returns a concrete value.
         - Stack frames pop off one-by-one, computing deferred operations.

3. TAIL RECURSION VS NON-TAIL RECURSION:
--------------------------------------------------------------------------------
- Non-Tail : return n * fact(n - 1);  // Pending multiplication after return!
- Tail     : return factTail(n-1, n * acc); // Recursive call is absolute LAST step!
             Compilers optimize tail calls into simple jump loops (O(1) stack space).

4. TEACHER'S GOLDEN RULES FROM SUKANTA HUI:
--------------------------------------------------------------------------------
1. ALWAYS write the Base Condition first! (No base case = Stack Overflow crash!)
2. Ensure the recursive step strictly moves CLOSER to the base condition (e.g. n - 1)!
3. Use recursion for Trees, Graphs, Sorting (Merge/Quick), and Backtracking!
================================================================================
`;function k(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 001_004 · Topic 4"}),e.jsx("span",{className:"bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Recursion & Stack Frame Mechanics"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Recursion Fundamentals: Base Condition, Stack Frames & Tail Calls"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Master the art and science of recursive problem solving in C. Learn how call stack frames expand and unwind, why base conditions prevent fatal stack overflows, how tail call optimization works, and how to solve classic puzzles like the Tower of Hanoi."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-900 border-2 border-rose-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-rose-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300 text-xl border border-rose-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-rose-200 tracking-tight",children:"Teacher's Corner: The Russian Nesting Dolls Analogy"}),e.jsx("p",{className:"text-xs text-rose-300/80",children:"How Sukanta Hui teaches recursion intuition at Coder & AccoTax (Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Style"})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🪆"})," Step 1: The Matryoshka Doll & The Two Phases of Recursion"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Imagine a set of wooden Russian nesting dolls on your table:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-sky-500/30 space-y-2",children:[e.jsx("span",{className:"text-sky-300 font-bold text-sm block",children:"1. The Winding Phase (Stack Expansion):"}),e.jsxs("p",{className:"text-slate-300",children:["You open a big doll, and inside is a smaller doll. You open that one, and find an even smaller doll! Each doll opened is a ",e.jsx("strong",{children:"new stack frame pushed onto the CPU call stack"}),". No final answers yet—just waiting!"]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-2",children:[e.jsx("span",{className:"text-emerald-300 font-bold text-sm block",children:"2. The Base Case & Unwinding Phase:"}),e.jsxs("p",{className:"text-slate-300",children:["Finally, you open a doll and find the ",e.jsx("strong",{children:"tiniest solid baby doll (The Base Case!)"}),". It cannot be opened further! Now, you start closing all the dolls back up one-by-one, calculating the result at each step as stack frames pop off!"]})]})]})]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"💥"})," Step 2: What Happens If You Forget the Base Case? (Stack Overflow!)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," ran their first recursive program without an ",e.jsx("code",{children:"if (n <= 1)"})," halting check, their program instantly crashed with a ",e.jsx("code",{children:"Segmentation Fault"}),"."]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300",children:[e.jsx("span",{className:"text-rose-400 font-bold block font-sans mb-1",children:"❌ Infinite Call Stack Explosion:"}),"fact(4) → fact(3) → fact(2) → fact(1) → fact(0) → fact(-1) → fact(-2)...",e.jsx("br",{}),"Thousands of stack frames eat up all available RAM stack memory until the OS forcibly terminates the program with a ",e.jsx("strong",{children:"Stack Overflow"}),"!"]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Multi-Scenario Code Examples & Practical Variations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore classic recursive patterns from mathematical factorials and Euclidean GCD to Tower of Hanoi and fast binary exponentiation"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Scenario 1: Euclidean Recursive GCD"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20",children:"Tail Recursive"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Computes Greatest Common Divisor in $O(\\log N)$ logarithmic recursive steps."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`int gcdRecursive(int a, int b) {
    // Base Case: when divisor reaches 0, 'a' is GCD!
    if (b == 0) return a;
    return gcdRecursive(b, a % b); // Tail call!
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-400 text-sm",children:"Scenario 2: Tail-Call Optimized Factorial"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-500/20",children:"TCO Pattern"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Passes intermediate products forward, enabling $O(1)$ stack frame reuse."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`unsigned long long factTail(int n, unsigned long long acc) {
    if (n <= 1) return acc;
    // Pure tail call (no pending multiplication!)
    return factTail(n - 1, n * acc);
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-400 text-sm",children:"Scenario 3: Fast Divide-and-Conquer Power"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 text-[10px] px-2 py-0.5 rounded border border-purple-500/20",children:"O(log N) Divide & Conquer"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Halves the exponent on every step instead of slow linear multiplication."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`double fastPower(double x, int n) {
    if (n == 0) return 1.0;
    double half = fastPower(x, n / 2);
    if (n % 2 == 0) return half * half;
    return x * half * half;
}`})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-pink-400 text-sm",children:"Scenario 4: Tower of Hanoi 3-Peg Solver"}),e.jsx("span",{className:"bg-pink-500/10 text-pink-400 text-[10px] px-2 py-0.5 rounded border border-pink-500/20",children:"Tree Recursion"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Solves the $2^N - 1$ disk transfer game with 3 recursive peg shifts."}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-slate-200 overflow-x-auto",children:`void hanoi(int n, char from, char to, char aux) {
    if (n == 1) {
        printf("Move disk 1 from %c -> %c\\n", from, to);
        return;
    }
    hanoi(n - 1, from, aux, to);
    printf("Move disk %d from %c -> %c\\n", n, from, to);
    hanoi(n - 1, aux, to, from);
}`})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Recursion Call Stack Expansion & Unwinding"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 920 300",className:"w-full min-w-[760px] font-sans",children:[e.jsx("rect",{x:"10",y:"10",width:"900",height:"280",rx:"16",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("text",{x:"460",y:"38",textAnchor:"middle",fill:"#94a3b8",className:"text-xs uppercase tracking-wider font-semibold",children:"The 2 Phases of Factorial(3): Winding (Stack Push) & Unwinding (Stack Pop)"}),e.jsxs("g",{transform:"translate(60, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"180",rx:"10",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"80",y:"28",textAnchor:"middle",fill:"#38bdf8",className:"font-mono text-xs font-bold",children:"1. Call fact(3)"}),e.jsx("rect",{x:"15",y:"45",width:"130",height:"40",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"25",y:"70",fill:"#e2e8f0",className:"font-mono text-[11px]",children:"n = 3"}),e.jsx("text",{x:"15",y:"115",fill:"#f59e0b",className:"text-[10px]",children:"3 * fact(2)"}),e.jsx("text",{x:"15",y:"140",fill:"#34d399",className:"text-[10px] font-bold",children:"Returns: 3 * 2 = 6"})]}),e.jsx("path",{d:"M 230 110 L 290 110",stroke:"#38bdf8",strokeWidth:"2.5"}),e.jsx("text",{x:"260",y:"98",textAnchor:"middle",fill:"#38bdf8",className:"text-[9px] font-mono",children:"PUSH"}),e.jsxs("g",{transform:"translate(300, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"180",rx:"10",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"80",y:"28",textAnchor:"middle",fill:"#f59e0b",className:"font-mono text-xs font-bold",children:"2. Call fact(2)"}),e.jsx("rect",{x:"15",y:"45",width:"130",height:"40",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"25",y:"70",fill:"#e2e8f0",className:"font-mono text-[11px]",children:"n = 2"}),e.jsx("text",{x:"15",y:"115",fill:"#f59e0b",className:"text-[10px]",children:"2 * fact(1)"}),e.jsx("text",{x:"15",y:"140",fill:"#34d399",className:"text-[10px] font-bold",children:"Returns: 2 * 1 = 2"})]}),e.jsx("path",{d:"M 470 110 L 530 110",stroke:"#38bdf8",strokeWidth:"2.5"}),e.jsx("text",{x:"500",y:"98",textAnchor:"middle",fill:"#38bdf8",className:"text-[9px] font-mono",children:"PUSH"}),e.jsxs("g",{transform:"translate(540, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"170",height:"180",rx:"10",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"85",y:"28",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs font-bold",children:"3. BASE CASE fact(1)"}),e.jsx("rect",{x:"15",y:"45",width:"140",height:"40",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"25",y:"70",fill:"#34d399",className:"font-mono text-[11px] font-bold",children:"if (n <= 1) return 1;"}),e.jsx("text",{x:"15",y:"115",fill:"#34d399",className:"text-[10px]",children:"Halts Recursion!"}),e.jsx("text",{x:"15",y:"140",fill:"#34d399",className:"text-[10px] font-bold",children:"Returns: 1"})]}),e.jsx("path",{d:"M 625 210 C 500 260, 300 260, 140 210",stroke:"#a78bfa",strokeWidth:"3",strokeDasharray:"6,4"}),e.jsx("text",{x:"380",y:"270",textAnchor:"middle",fill:"#a78bfa",className:"text-[11px] font-mono font-bold",children:"UNWINDING RESOLUTION PHASE → Popping Stack Frames & Computing Products"})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: RecursionStackDemo.c"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"RecursionStackDemo.c"}),") traces call stack expansion and unwinding in real-time, demonstrates tail recursive optimization, computes the Fibonacci sequence, and solves the Tower of Hanoi puzzle."]}),e.jsx(t,{fileModule:w,title:"RecursionStackDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`===================================================================
     RECURSION & CALL STACK ANALYSIS - CODER & ACCOTAX
     Educator: Sukanta Hui | Barrackpore Systems Lab
===================================================================

--- [1] Factorial Call Stack Expansion & Unwinding (N = 4) ---
-> Entering fact(4) [Stack Depth 0]
  -> Entering fact(3) [Stack Depth 1]
    -> Entering fact(2) [Stack Depth 2]
      -> Entering fact(1) [Stack Depth 3]
      <- Base Case Reached at fact(1) = 1 [Unwinding Begins]
    <- Returning from fact(2): 2 * 1 = 2
  <- Returning from fact(3): 3 * 2 = 6
<- Returning from fact(4): 4 * 6 = 24
Final Calculated Factorial (4!) = 24

--- [2] Tail Recursive Factorial (N = 5, Accumulator = 1) ---
5! via Tail Recursion = 120

--- [3] Recursive Fibonacci Terms [0 to 7] ---
Fib(0) = 0  Fib(1) = 1  Fib(2) = 1  Fib(3) = 2  Fib(4) = 3  Fib(5) = 5  Fib(6) = 8  Fib(7) = 13  

--- [4] Tower of Hanoi Solution (3 Disks: A -> C via B) ---
   Move disk 1 from peg A -> peg C
   Move disk 2 from peg A -> peg B
   Move disk 1 from peg C -> peg B
   Move disk 3 from peg A -> peg C
   Move disk 1 from peg B -> peg A
   Move disk 2 from peg B -> peg C
   Move disk 1 from peg A -> peg C

===================================================================`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Base Case:"})," Always write the base condition first to prevent runaway infinite recursion and Stack Overflow crashes."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Moving Away from Base Case:"})," Writing ",e.jsx("code",{children:"fact(n + 1)"})," instead of ",e.jsx("code",{children:"fact(n - 1)"})," diverges from the halting rule."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Exponential Naive Fibonacci:"})," Re-computing overlapping subproblems in multi-branch recursion causes severe performance slowdowns; use iteration or dynamic memoization for Fibonacci."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"How does Tail Call Optimization (TCO) allow functional programming languages and modern C compilers to execute deep recursive functions without consuming extra stack memory?"})]}),e.jsx("section",{children:e.jsx(a,{title:"Module 001_004 Topic 4 FAQs: Recursion Fundamentals",questions:j})}),e.jsx("section",{children:e.jsx(n,{content:N,title:"Module 001_004 Topic 4 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_001_004_topic4_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Remember the Matryoshka nesting doll: always establish your base case first, and trust the recursive leap of faith! Recursion is the superpower of data structures! — Sukanta Hui"})})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{T,P as a,E as b,R as c,I as d};
