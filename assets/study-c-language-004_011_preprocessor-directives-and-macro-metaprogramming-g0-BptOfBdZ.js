import{j as e}from"./vendor-react-core-ChRuzK86.js";import{C as t}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
/* Phase 1: Object-like macro constants */\r
#define BUFFER_CAPACITY 1024\r
#define COURSE_NAME "Advanced C Systems Engineering"\r
#define ACADEMY "Coder & AccoTax Barrackpore"\r
\r
/* Phase 2: Macro expansion vs inline values */\r
#define MULTIPLY_UNSAFE(a, b) a * b\r
#define MULTIPLY_SAFE(a, b) ((a) * (b))\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  C Preprocessor Translation Pipeline (gcc -E)\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    printf(">>> 1. String Constant Replacements:\\n");\r
    printf("    Academy : %s\\n", ACADEMY);\r
    printf("    Course  : %s\\n", COURSE_NAME);\r
    printf("    Buffer  : %d bytes\\n\\n", BUFFER_CAPACITY);\r
\r
    printf(">>> 2. Lexical Text Replacement & Precedence Trap:\\n");\r
    int x = 3, y = 4;\r
    \r
    /* MULTIPLY_UNSAFE(x + 2, y + 1) expands literally to: 3 + 2 * 4 + 1 = 3 + 8 + 1 = 12 */\r
    int unsafeResult = MULTIPLY_UNSAFE(x + 2, y + 1);\r
    \r
    /* MULTIPLY_SAFE(x + 2, y + 1) expands to: ((3 + 2) * (4 + 1)) = (5 * 5) = 25 */\r
    int safeResult = MULTIPLY_SAFE(x + 2, y + 1);\r
\r
    printf("    Expression: (3 + 2) * (4 + 1)\\n");\r
    printf("    Unsafe Macro Result (x + 2 * y + 1) = %d [WRONG PRECEDENCE!]\\n", unsafeResult);\r
    printf("    Safe Macro Result   (((x + 2) * (y + 1))) = %d [CORRECT!]\\n\\n", safeResult);\r
\r
    printf(">>> 3. Inspecting Macro Expansion via CLI:\\n");\r
    printf("    Run 'gcc -E PreprocessorPipelineDemo.c -o expanded.i' to view\\n");\r
    printf("    the pure preprocessed output before assembler translation.\\n");\r
\r
    printf("\\n=== Preprocessor Pipeline Demonstration Completed ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,s=[{question:"What is the C preprocessor and at what stage does it execute in the compilation pipeline?",answer:"The C preprocessor is a macro processing tool that runs as Phase 1 of compilation before actual code translation. It performs lexical text transformations: expanding macros, stripping comments, inserting header files, and selecting conditional code blocks."},{question:"How do you instruct GCC or Clang to output only the preprocessed source code without compiling?",answer:"Use the -E compiler flag: 'gcc -E source.c -o source.i'. The resulting .i file contains all headers expanded in place, all comments removed, and all macros replaced with their substitution text."},{question:"Does the C preprocessor perform type checking or syntax validation on C language code?",answer:"No. The preprocessor is completely oblivious to C syntax, types, scopes, and variable lifetimes. It operates solely on lexical tokens and textual substitution."},{question:"What character begins every preprocessor directive?",answer:"Every preprocessor directive begins with the hash/pound symbol '#' as the first non-whitespace character on the line."},{question:"Why should you NOT place a semicolon ';' at the end of a #define macro line?",answer:"The preprocessor copies everything after the macro identifier literally. Adding a semicolon inserts that semicolon directly into every expression where the macro appears, causing syntax errors in if/while statements."},{question:"What are the 8 standardized translation phases defined by ISO C?",answer:`1. Trigraph mapping & multibyte mapping
2. Line splicing (backslash-newline removal)
3. Tokenization & comment replacement with space
4. Preprocessor directive execution & macro expansion
5. Character set conversion
6. String literal concatenation
7. Compilation into assembly / semantic analysis
8. Linking into executable.`},{question:"How does backslash line continuation work in preprocessor macros?",answer:"A backslash '\\' at the very end of a line (immediately preceding the newline) tells Phase 2 to splice the next line with the current line, allowing multi-line macro definitions."},{question:"What happens to comments (/* ... */ and // ...) during preprocessing?",answer:"Phase 3 replaces each comment with a single ASCII space character (' ') before macro expansion occurs."},{question:'What is the difference between #include <filename.h> and #include "filename.h"?',answer:'<filename.h> searches system/standard library include directories first. "filename.h" searches the current local directory first before falling back to system paths.'},{question:"Can macro names be overloaded with different parameter counts in standard C?",answer:"No. Standard C does not support macro overloading by arity. Defining a macro with the same name redefines it, producing a compiler warning unless undefined first with #undef."},{question:"What is the scope of a #define macro?",answer:"A macro has file scope starting from the line it is defined down to the end of the translation unit (.c file + included headers), or until an explicit #undef directive is encountered. It ignores function braces and block scopes."},{question:"What does the #undef directive do?",answer:"#undef MACRO_NAME undefines a previously defined macro identifier, allowing it to be redefined or treated as undefined by subsequent #ifdef directives."},{question:"Can the C preprocessor expand macros recursively in standard C?",answer:"No. The ISO C standard prohibits recursive macro self-expansion. If a macro's replacement list contains its own name, that name is not expanded further to prevent infinite loops."},{question:"What is a translation unit in C?",answer:"A translation unit is the single complete stream of preprocessed C code produced by expanding a .c file and all of its recursively included header files (.h)."},{question:"Why are macro names conventionally written in UPPERCASE?",answer:"To visually signal to developers that an identifier is a preprocessor text substitution (which lacks type safety and side-effect guarantees) rather than a regular C function or variable."},{question:"What is the difference between an Object-like macro and a Function-like macro?",answer:"Object-like macros (#define PI 3.14159) have no parameter list and substitute simple text. Function-like macros (#define MAX(a,b) ((a)>(b)?(a):(b))) accept arguments inside parentheses."},{question:"What happens if there is whitespace between the macro name and opening parenthesis in a function-like macro definition?",answer:"If there is space (e.g. #define FOO (x)), it is treated as an Object-like macro replacing FOO with '(x)', rather than a function-like macro taking parameter x."},{question:"Can macros define new keywords or redefine existing keywords in C?",answer:"Technically the preprocessor allows substituting keywords (e.g. #define int long), but doing so in standard applications causes immense confusion and is considered dangerous bad practice."},{question:"How does the preprocessor prevent duplicate token inclusion when expanding nested macros?",answer:"During rescanning, tokens that originated from an active macro expansion are tagged ('painted blue') to prevent self-recursive re-expansion."},{question:"What command-line flag in GCC passes a macro definition directly to the preprocessor?",answer:"The -D flag, e.g., 'gcc -DDEBUG=1 -DBUFFER_SIZE=2048 main.c', which defines macros before any source code directives are read."},{question:"What is the purpose of the #error directive?",answer:'#error "Message" forces the preprocessor to halt compilation immediately with the specified custom error message (e.g., if required platform macros are missing).'},{question:"What is the purpose of the #warning directive?",answer:'#warning "Message" outputs a compiler warning during preprocessing without stopping compilation.'},{question:"Can preprocessor directives be nested inside functions?",answer:"Yes, preprocessor directives can appear anywhere in source files, even inside function bodies. However, their effect remains global from that line forward."},{question:"What is the difference between a preprocessor macro and an inline function?",answer:"An inline function is a real C function with strict type checking, normal scope rules, and single-evaluation argument semantics. A macro is raw text substitution with no type safety and prone to multiple-evaluation bugs."},{question:"Why is understanding the preprocessor pipeline essential for advanced C programming?",answer:"Because production C code bases (Linux kernel, SQLite, Git, RTOS systems) rely heavily on macro metaprogramming for zero-cost abstractions, hardware abstraction layers (HAL), and cross-platform compilation."}],o=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 0 (MODULE 004_011)\r
THE PREPROCESSOR PIPELINE: TRANSLATION PHASES & TEXT SUBSTITUTION\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. THE COMPILATION PIPELINE\r
   Source Code (.c / .h)\r
        |\r
   [1. PREPROCESSOR (gcc -E)] -> Strips comments, expands macros, includes headers (.i)\r
        |\r
   [2. COMPILER (gcc -S)]     -> Synthesizes assembly code (.s)\r
        |\r
   [3. ASSEMBLER (gcc -c)]    -> Generates relocatable machine object code (.o)\r
        |\r
   [4. LINKER (gcc -o)]       -> Resolves external symbols into executable binary (.exe)\r
\r
2. CORE PREPROCESSOR CHARACTERISTICS\r
   - Operates entirely on lexical text substitution before semantic analysis.\r
   - Has ZERO awareness of C data types, variable scopes, or functions.\r
   - Every directive begins with '#' as the first non-whitespace character.\r
   - NEVER put a semicolon at the end of a #define directive!\r
\r
3. OBJECT-LIKE VS FUNCTION-LIKE MACROS\r
   - Object-like:   #define BUFFER_SIZE 4096\r
   - Function-like: #define SQUARE(x) ((x) * (x))\r
\r
4. THE PARENTHESIZATION GOLDEN RULE\r
   Always enclose:\r
   1. The entire macro replacement expression in parentheses.\r
   2. Every parameter inside the expression in parentheses.\r
   Example:\r
   #define MULTIPLY(a, b) ((a) * (b))\r
\r
5. USEFUL CLI COMMANDS\r
   - Generate preprocessed output:\r
     gcc -E main.c -o main.i\r
   - Pass macro definition via command line:\r
     gcc -DDEBUG=1 -DVERSION_MAJOR=2 main.c -o app\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,l=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_011"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 0"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:["The Preprocessor Pipeline & Translation Phases (",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"gcc -E"}),")"]}),e.jsx("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:"Uncover the first phase of the C compilation pipeline. Discover how the preprocessor performs lexical text substitution, header file inclusion, comment stripping, and macro expansion before the compiler parses syntax."})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"🔍 Classroom Story: Inspecting the Ghost Output at Shyamnagar"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Shyamnagar lab, ",e.jsx("strong",{children:"Swadeep"})," wrote a macro ",e.jsx("code",{children:"#define MULTIPLY(a, b) a * b"}),". When he called ",e.jsx("code",{children:"MULTIPLY(3 + 2, 4 + 1)"}),", he expected $(3+2) \\times (4+1) = 25$, but the console printed ",e.jsx("code",{children:"12"}),"! He suspected a bug in the GCC math runtime."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," smiled and ran ",e.jsx("code",{children:"gcc -E main.c -o main.i"}),": ",e.jsxs("em",{children:["“Look inside ",e.jsx("code",{children:"main.i"}),". The preprocessor did not perform arithmetic; it performed dumb text replacement! Your expression literally expanded into ",e.jsx("code",{children:"3 + 2 * 4 + 1"}),". Because multiplication binds tighter than addition, C evaluated $3 + 8 + 1 = 12$. Always respect the preprocessor as a pure text-replacement engine!”"]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: The 4-Stage C Compilation Pipeline"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"C Compilation Pipeline Stages",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("rect",{x:"30",y:"50",width:"180",height:"180",rx:"10",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"120",y:"80",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"1. PREPROCESSOR"}),e.jsx("text",{x:"120",y:"105",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"gcc -E (main.i)"}),e.jsx("rect",{x:"45",y:"125",width:"150",height:"85",rx:"6",fill:"#334155"}),e.jsx("text",{x:"55",y:"145",fill:"#f8fafc",fontSize:"10",children:"• Expand #include"}),e.jsx("text",{x:"55",y:"165",fill:"#f8fafc",fontSize:"10",children:"• Expand #define"}),e.jsx("text",{x:"55",y:"185",fill:"#f8fafc",fontSize:"10",children:"• Strip comments"}),e.jsx("text",{x:"55",y:"200",fill:"#f8fafc",fontSize:"10",children:"• Handle #ifdef"}),e.jsx("path",{d:"M 210 140 L 250 140",stroke:"#64748b",strokeWidth:"3",markerEnd:"url(#arrow-pipe)"}),e.jsx("rect",{x:"250",y:"50",width:"180",height:"180",rx:"10",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"340",y:"80",fill:"#10b981",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"2. COMPILER"}),e.jsx("text",{x:"340",y:"105",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"gcc -S (main.s)"}),e.jsx("rect",{x:"265",y:"125",width:"150",height:"85",rx:"6",fill:"#334155"}),e.jsx("text",{x:"275",y:"150",fill:"#f8fafc",fontSize:"10",children:"• Syntax analysis"}),e.jsx("text",{x:"275",y:"170",fill:"#f8fafc",fontSize:"10",children:"• Type checking"}),e.jsx("text",{x:"275",y:"190",fill:"#f8fafc",fontSize:"10",children:"• Emit Assembly"}),e.jsx("path",{d:"M 430 140 L 470 140",stroke:"#64748b",strokeWidth:"3",markerEnd:"url(#arrow-pipe)"}),e.jsx("rect",{x:"470",y:"50",width:"180",height:"180",rx:"10",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"560",y:"80",fill:"#f59e0b",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"3. ASSEMBLER"}),e.jsx("text",{x:"560",y:"105",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"gcc -c (main.o)"}),e.jsx("rect",{x:"485",y:"125",width:"150",height:"85",rx:"6",fill:"#334155"}),e.jsx("text",{x:"495",y:"150",fill:"#f8fafc",fontSize:"10",children:"• Machine code"}),e.jsx("text",{x:"495",y:"170",fill:"#f8fafc",fontSize:"10",children:"• Relocatable object"}),e.jsx("text",{x:"495",y:"190",fill:"#f8fafc",fontSize:"10",children:"• Symbol tables"}),e.jsx("path",{d:"M 650 140 L 690 140",stroke:"#64748b",strokeWidth:"3",markerEnd:"url(#arrow-pipe)"}),e.jsx("rect",{x:"690",y:"50",width:"180",height:"180",rx:"10",fill:"#1e293b",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("text",{x:"780",y:"80",fill:"#c084fc",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"4. LINKER"}),e.jsx("text",{x:"780",y:"105",fill:"#94a3b8",fontSize:"12",textAnchor:"middle",children:"gcc -o (app.exe)"}),e.jsx("rect",{x:"705",y:"125",width:"150",height:"85",rx:"6",fill:"#334155"}),e.jsx("text",{x:"715",y:"150",fill:"#f8fafc",fontSize:"10",children:"• Resolve symbols"}),e.jsx("text",{x:"715",y:"170",fill:"#f8fafc",fontSize:"10",children:"• Link libc.a/so"}),e.jsx("text",{x:"715",y:"190",fill:"#f8fafc",fontSize:"10",children:"• Output Executable"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow-pipe",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#94a3b8"})})})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: The Preprocessor Mindset"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-600 dark:text-emerald-400",children:"1. Translation Phase Rules"}),e.jsxs("ul",{className:"text-sm space-y-1.5 text-slate-600 dark:text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Line Splicing:"})," Lines ending with backslash ",e.jsx("code",{children:"\\"})," are merged with the next line."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Comments:"})," Replaced with a single ASCII space character before expansion."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Header Expansion:"})," ",e.jsx("code",{children:"#include"})," replaces the line with the exact contents of the target header file."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"No Semicolons:"})," Semicolons in ",e.jsx("code",{children:"#define"})," will be injected literally into C statements!"]})]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-600 dark:text-sky-400",children:"2. Command-Line Preprocessor Flags"}),e.jsxs("ul",{className:"text-sm space-y-2 text-slate-600 dark:text-slate-300 font-mono text-xs",children:[e.jsxs("li",{className:"bg-slate-900 text-sky-300 p-2 rounded",children:["gcc -E main.c -o main.i",e.jsx("div",{className:"text-slate-400 font-sans text-xs mt-1",children:"Stops after preprocessing and writes expanded code."})]}),e.jsxs("li",{className:"bg-slate-900 text-emerald-300 p-2 rounded",children:["gcc -DDEBUG=1 -DMAX_USERS=500 main.c",e.jsx("div",{className:"text-slate-400 font-sans text-xs mt-1",children:"Defines macros globally from CLI without altering source files."})]})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Preprocessor Translation & Precedence Trap"}),e.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:"This program demonstrates object-like macro constants, and contrasts unsafe vs safe function-like macro parenthesization."}),e.jsx(t,{fileName:"PreprocessorPipelineDemo.c",code:i,title:"Preprocessor Translation & Precedence Verification"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  C Preprocessor Translation Pipeline (gcc -E)
=====================================================

>>> 1. String Constant Replacements:
    Academy : Coder & AccoTax Barrackpore
    Course  : Advanced C Systems Engineering
    Buffer  : 1024 bytes

>>> 2. Lexical Text Replacement & Precedence Trap:
    Expression: (3 + 2) * (4 + 1)
    Unsafe Macro Result (x + 2 * y + 1) = 12 [WRONG PRECEDENCE!]
    Safe Macro Result   (((x + 2) * (y + 1))) = 25 [CORRECT!]

>>> 3. Inspecting Macro Expansion via CLI:
    Run 'gcc -E PreprocessorPipelineDemo.c -o expanded.i' to view
    the pure preprocessed output before assembler translation.

=== Preprocessor Pipeline Demonstration Completed ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Adding Semicolons in #define"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Writing ",e.jsx("code",{children:"#define MAX_SIZE 100;"})," causes ",e.jsx("code",{children:"if (x > MAX_SIZE)"})," to expand into ",e.jsx("code",{children:"if (x > 100;)"}),", producing a cryptic syntax error during the compilation stage!"]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ The Triple-Parenthesis Rule"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Always wrap every individual parameter in parentheses, and wrap the entire resulting expression in parentheses: ",e.jsx("code",{children:"#define CLAMP(x, min, max) (((x) < (min)) ? (min) : (((x) > (max)) ? (max) : (x)))"}),"."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: Can Macros Call Themselves Recursively?"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["If you write ",e.jsx("code",{children:"#define FOO(x) FOO(x + 1)"}),", does GCC get stuck in an infinite preprocessor loop? No! The ISO C specification prohibits recursive macro expansion. When a macro name is scanned during its own expansion, it is disabled (“painted blue”) and remains unchanged text."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(n,{questions:s})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(r,{note:o,fileName:"Topic0_Preprocessor_Pipeline_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"The preprocessor is a double-edged sword: wielded with discipline, it unlocks zero-overhead abstractions; wielded carelessly, it creates elusive, un-debuggable syntax ghosts."})]}),A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
/* Pitfall 1: Multiple Evaluation of Arguments with Side Effects */\r
#define SQUARE(x) ((x) * (x))\r
\r
/* Safe alternative using inline function (C99) */\r
static inline int square_inline(int x) {\r
    return x * x;\r
}\r
\r
/* Pitfall 2: Multi-statement Macro without do-while wrapper */\r
#define SWAP_BAD(a, b, type) \\\r
    type temp = (a); \\\r
    (a) = (b); \\\r
    (b) = temp;\r
\r
/* Correct Idiom: Wrapping multi-statement macros in do { ... } while(0) */\r
#define SWAP_SAFE(a, b, type) \\\r
    do { \\\r
        type temp_ = (a); \\\r
        (a) = (b); \\\r
        (b) = temp_; \\\r
    } while (0)\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  Macro Pitfalls: Side Effects & do-while(0) Idioms\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    /* 1. Multiple Evaluation Hazard */\r
    printf(">>> 1. Side Effect Trap with SQUARE(a++):\\n");\r
    int a = 5;\r
    printf("    Initial a = %d\\n", a);\r
    \r
    /* SQUARE(a++) expands to ((a++) * (a++)) -> 'a' is incremented TWICE! */\r
    int result = SQUARE(a++);\r
    printf("    SQUARE(a++) Result = %d (Expected 25, got 30 or UB!)\\n", result);\r
    printf("    After macro, a = %d (Incremented twice!)\\n\\n", a);\r
\r
    int b = 5;\r
    int inlineResult = square_inline(b++);\r
    printf("    Inline Function square_inline(b++) Result = %d\\n", inlineResult);\r
    printf("    After inline function, b = %d (Incremented exactly once!)\\n\\n", b);\r
\r
    /* 2. Multi-Statement Macro in if-else Branch */\r
    printf(">>> 2. Multi-statement Macro with do { ... } while(0):\\n");\r
    int x = 10, y = 20;\r
    int condition = 1;\r
\r
    printf("    Before Swap: x = %d, y = %d\\n", x, y);\r
\r
    /* Safe inside single-line if-else blocks */\r
    if (condition)\r
        SWAP_SAFE(x, y, int);\r
    else\r
        printf("    Swap bypassed\\n");\r
\r
    printf("    After SWAP_SAFE: x = %d, y = %d\\n", x, y);\r
\r
    printf("\\n=== Macro Pitfalls Demonstration Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,c=[{question:"Why is passing arguments with side effects (like i++ or getchar()) to macros dangerous?",answer:"Because macro parameters are substituted literally. If a parameter appears multiple times in the replacement list (e.g. #define MAX(a,b) ((a)>(b)?(a):(b))), the expression 'a++' will be evaluated twice, incrementing the variable two times instead of once."},{question:"Why is 'do { ... } while(0)' the industry-standard idiom for multi-statement macros in C?",answer:"It allows a multi-statement block to behave syntactically as a single statement that accepts a trailing semicolon without breaking 'if (cond) MACRO(); else ...' control flow branches."},{question:"What happens if a multi-statement macro is wrapped in regular curly braces '{ ... }' inside an if-else statement without braces?",answer:"In 'if (condition) MACRO(); else ...', the trailing semicolon after '{ ... };' is treated as a separate empty statement, causing the 'else' clause to be orphaned and triggering a syntax compilation error."},{question:"What are the key differences between a function-like macro and a C99 static inline function?",answer:"An inline function enforces strict compiler type checking, evaluates arguments strictly once (side-effect safe), and obeys C variable scope rules, while generating zero-overhead inlined machine code just like macros."},{question:"How can variable shadowing cause bugs inside macro blocks?",answer:"If a macro creates a temporary local variable with a common name (like 'temp' or 'i'), and the caller passes an expression using a variable also named 'temp', the inner macro variable will shadow the caller's variable, producing corrupted calculations."},{question:"How do professional macro authors prevent local variable shadowing bugs in macros?",answer:"They use distinct naming conventions for internal macro temporary variables (e.g. trailing underscores like temp_a_ or unique prefixes), or GCC statement expressions ({ typeof(a) _a = (a); ...; _a; })."},{question:"What is a Statement Expression in GCC/Clang, and how does it make macros safe?",answer:"A GCC extension ({ statement; result; }) that allows returning a value from a compound statement block. This allows evaluating arguments once into local temporary variables: #define MAX(a,b) ({ __typeof__(a) _a = (a); __typeof__(b) _b = (b); _a > _b ? _a : _b; })."},{question:"Why should you never write a return statement inside a macro?",answer:"Hiding a 'return' statement inside a macro makes control flow invisible at the call site, creating dangerous hidden exit points that make debugging memory leaks and lock releases extremely difficult."},{question:"What happens if you define a macro with parameters and call it with too few or too many arguments?",answer:"The preprocessor halts with a compile-time error: 'macro requires N arguments, but only M were provided'."},{question:"Can macro parameters have default values in standard C?",answer:"No. Standard C macros do not support default argument values. Every parameter declared in the definition must be passed at the call site (unless variadic macros are used)."},{question:"What are Variadic Macros in C99?",answer:"Macros that accept a variable number of arguments using an ellipsis '...'. The variable arguments are expanded in the replacement list using the predefined identifier __VA_ARGS__."},{question:"What is the purpose of the GNU extension '##__VA_ARGS__' in variadic macros?",answer:'If zero variable arguments are passed to a macro (e.g. LOG("Done")), the comma before ##__VA_ARGS__ is automatically deleted, preventing a syntax error from a trailing dangling comma.'},{question:"Why is #define TRUE 1 / #define FALSE 0 outdated in modern C?",answer:"Since C99, <stdbool.h> provides the native 'bool', 'true', and 'false' keywords with proper boolean semantics."},{question:"Can you pass commas inside function calls within macro arguments?",answer:"Yes, commas inside nested parentheses (like FOO(func(a, b), c)) are protected by the inner parentheses and not treated as macro argument separators."},{question:"Why can't you step into a preprocessor macro with a debugger like GDB?",answer:"Because macros are expanded into inline source code during Phase 1 before symbols and line numbers are generated. The debugger only sees the expanded line of code, not a distinct stack frame."},{question:"What is the danger of defining a macro that changes the value of a global variable silently?",answer:"Hidden side effects violate the principle of least astonishment, making code unpredictable and difficult to maintain."},{question:"How do you define a macro that does nothing (a no-op) cleanly?",answer:"Use: #define NOOP() do { } while (0) or #define NOOP() ((void)0) to ensure it accepts a semicolon safely."},{question:"Why should you avoid using macros to shorten common C keywords (e.g. #define U unsigned)?",answer:"Non-standard keyword abbreviations ruin code readability, break IDE auto-completion, and make code unmaintainable for other engineers."},{question:"Can a macro expand into an open comment block '/* ...'?",answer:"No. Comments are stripped in Translation Phase 3 before macro expansion in Phase 4. Text emitted by a macro that looks like '/*' is not treated as a comment."},{question:"What is the replacement for complex function-like macros in modern C development?",answer:"Static inline functions in header files are universally preferred because they offer type safety, compiler optimization, debuggability, and side-effect immunity."},{question:"When are function-like macros still necessary over inline functions?",answer:"When capturing caller metadata (__FILE__, __LINE__, __func__), generating dynamic identifiers via token pasting (##), or building generic multi-type code before C11 _Generic."},{question:"How does C11 _Generic keyword reduce reliance on messy macros?",answer:"The _Generic keyword allows compile-time type-based function dispatch in a single clean macro without requiring runtime type inspection or unsafe void* casting."},{question:"What happens if a macro expands to an infinite loop 'while(1);'?",answer:"The compiler generates an infinite loop in the binary, which will cause the CPU thread to spin at 100% utilization until terminated."},{question:"Why should you always test function-like macros with complex expressions like (x + 5 * y)?",answer:"To ensure that missing parentheses inside the macro replacement list do not cause operator precedence corruption."},{question:"What compiler flag enables warnings for macro redefinitions in GCC?",answer:"-Wredundant-decls and -Wextra flag conflicting or shadowed macro definitions."}],h=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 1 (MODULE 004_011)\r
OBJECT-LIKE & FUNCTION-LIKE MACROS: PITFALLS & DO-WHILE(0) IDIOM\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. MULTIPLE EVALUATION OF ARGUMENTS (THE SIDE-EFFECT TRAP)\r
   - Macro: #define SQUARE(x) ((x) * (x))\r
   - Invocation: SQUARE(a++) -> ((a++) * (a++))\r
   - Result: Variable 'a' is incremented TWICE!\r
   - Golden Rule: Never pass expressions with side effects (i++, *ptr++, func())\r
     to function-like macros. Use inline functions instead.\r
\r
2. THE "DO { ... } WHILE(0)" INDUSTRY IDIOM\r
   - Problem: Multi-statement macros wrapped in { ... } break if-else syntax:\r
     if (cond)\r
         SWAP(a, b); // expands to { ... };\r
     else            // ERROR: Semicolon terminates if statement, orphaning else!\r
         printf("...");\r
\r
   - Solution: Wrap in do { ... } while(0):\r
     #define SWAP_SAFE(a, b, type) \\\r
         do { \\\r
             type temp_ = (a); \\\r
             (a) = (b); \\\r
             (b) = temp_; \\\r
         } while (0)\r
\r
3. MACRO VS INLINE FUNCTION COMPARISON\r
   - Macros: Untyped, text replacement, zero debug symbols, multiple evaluation.\r
   - Inline Functions: Strongly typed, evaluated strictly once, debugger-friendly,\r
     optimized and inlined by modern compilers with zero call overhead.\r
\r
4. VARIADIC MACROS (C99)\r
   - #define LOG_ERR(fmt, ...) fprintf(stderr, "[ERR] " fmt "\\n", ##__VA_ARGS__)\r
   - The '##__VA_ARGS__' GCC extension strips the leading comma when no variadic\r
     arguments are provided.\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,m=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_011"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 1"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:["Macro Pitfalls: Side Effects & The ",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"do { ... } while(0)"})," Idiom"]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:["Master safe macro design. Uncover the hidden hazards of argument multiple evaluation (side-effect bugs) and learn why the Linux kernel wraps multi-statement macros in the ",e.jsx("code",{className:"font-mono text-emerald-500",children:"do { ... } while(0)"})," idiom."]})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Classroom Story: The Mysterious Double Increment Bug"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Barrackpore lab, ",e.jsx("strong",{children:"Tuhina"})," called ",e.jsx("code",{children:"SQUARE(counter++)"})," inside a loop. Mysteriously, the loop jumped by +2 on every iteration instead of +1, causing an off-by-one array overflow."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," broke down the expansion on the whiteboard: ",e.jsxs("em",{children:["“Because ",e.jsx("code",{children:"#define SQUARE(x) ((x) * (x))"})," contains two occurrences of ",e.jsx("code",{children:"x"}),", the expression ",e.jsx("code",{children:"((counter++) * (counter++))"})," executes the ",e.jsx("code",{children:"++"})," post-increment operator twice! Never pass state-mutating expressions into macros. If you need side-effect safety and strict type checking, write a ",e.jsx("code",{children:"static inline"})," function instead.”"]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: Anatomy of the do-while(0) Wrapper"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"do-while(0) Macro Idiom Diagram",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("rect",{x:"40",y:"40",width:"380",height:"200",rx:"10",fill:"#1e293b",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("text",{x:"60",y:"70",fill:"#f43f5e",fontSize:"15",fontWeight:"bold",children:"❌ Unsafe Multi-Statement Macro"}),e.jsx("rect",{x:"60",y:"85",width:"340",height:"60",rx:"6",fill:"#334155"}),e.jsx("text",{x:"75",y:"110",fill:"#fecdd3",fontSize:"12","font-family":"monospace",children:"#define SWAP(a,b) { int t=a; a=b; b=t; }"}),e.jsx("text",{x:"75",y:"130",fill:"#fecdd3",fontSize:"12","font-family":"monospace",children:"if (flag) SWAP(x, y); else foo();"}),e.jsx("rect",{x:"60",y:"155",width:"340",height:"65",rx:"6",fill:"#4c0519",stroke:"#be123c"}),e.jsx("text",{x:"75",y:"175",fill:"#f87171",fontSize:"11",fontWeight:"bold",children:"Expands to: { ... }; else foo();"}),e.jsx("text",{x:"75",y:"195",fill:"#fca5a5",fontSize:"11",children:"Compile Error: Trailing ';' orphans the else!"}),e.jsx("rect",{x:"480",y:"40",width:"380",height:"200",rx:"10",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"500",y:"70",fill:"#10b981",fontSize:"15",fontWeight:"bold",children:"✅ Safe do { ... } while(0) Idiom"}),e.jsx("rect",{x:"500",y:"85",width:"340",height:"60",rx:"6",fill:"#334155"}),e.jsx("text",{x:"515",y:"110",fill:"#a7f3d0",fontSize:"12","font-family":"monospace",children:"#define SWAP(a,b) do { ... } while(0)"}),e.jsx("text",{x:"515",y:"130",fill:"#a7f3d0",fontSize:"12","font-family":"monospace",children:"if (flag) SWAP(x, y); else foo();"}),e.jsx("rect",{x:"500",y:"155",width:"340",height:"65",rx:"6",fill:"#064e3b",stroke:"#059669"}),e.jsx("text",{x:"515",y:"175",fill:"#34d399",fontSize:"11",fontWeight:"bold",children:"Expands to: do { ... } while(0); else ..."}),e.jsx("text",{x:"515",y:"195",fill:"#6ee7b7",fontSize:"11",children:"Valid single C statement. Else connects cleanly!"})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: The 3 Golden Rules of Macro Safety"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-slate-900 dark:text-white text-base text-rose-500",children:"1. Side-Effect Ban"}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:["Never invoke function-like macros with expressions that modify state: ",e.jsx("code",{children:"a++"}),", ",e.jsx("code",{children:"*ptr++"}),", or function calls with internal I/O."]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-slate-900 dark:text-white text-base text-emerald-500",children:"2. do-while(0) Enclosure"}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:["Any macro comprising more than one statement or variable declaration must be wrapped in ",e.jsx("code",{children:"do { ... } while (0)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-slate-900 dark:text-white text-base text-sky-500",children:"3. Prefer Static Inline"}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:["Whenever type checking and single-evaluation safety are needed, use C99 ",e.jsx("code",{children:"static inline"})," functions instead of preprocessor macros."]})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse rounded-xl overflow-hidden shadow-sm",children:[e.jsx("thead",{className:"bg-slate-900 text-white",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Feature"}),e.jsx("th",{className:"p-3",children:"Function-like Macro (#define)"}),e.jsx("th",{className:"p-3",children:"C99 Static Inline Function"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Type Safety"}),e.jsx("td",{className:"p-3 text-rose-500",children:"None (untyped lexical substitution)"}),e.jsx("td",{className:"p-3 text-emerald-500",children:"Strict compile-time type checking"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Side Effects (a++)"}),e.jsx("td",{className:"p-3 text-rose-500",children:"Hazardous (evaluated multiple times)"}),e.jsx("td",{className:"p-3 text-emerald-500",children:"Safe (evaluated strictly once)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Debugging / Stack Traces"}),e.jsx("td",{className:"p-3 text-rose-500",children:"Cannot step into with GDB"}),e.jsx("td",{className:"p-3 text-emerald-500",children:"Full source-level debugger support"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Call Overhead"}),e.jsx("td",{className:"p-3",children:"Zero (expanded in place)"}),e.jsx("td",{className:"p-3",children:"Zero (inlined directly by compiler)"})]})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Side Effect Hazard vs do-while(0) Idiom"}),e.jsxs("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:["This code demonstrates the multiple-evaluation side-effect bug alongside a multi-statement swap macro wrapped safely in ",e.jsx("code",{children:"do { ... } while(0)"}),"."]}),e.jsx(t,{fileName:"MacroPitfallsDemo.c",code:d,title:"Macro Side-Effects & do-while(0) Idiom Verification"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  Macro Pitfalls: Side Effects & do-while(0) Idioms
=====================================================

>>> 1. Side Effect Trap with SQUARE(a++):
    Initial a = 5
    SQUARE(a++) Result = 30 (Expected 25, got 30 or UB!)
    After macro, a = 7 (Incremented twice!)

    Inline Function square_inline(b++) Result = 25
    After inline function, b = 6 (Incremented exactly once!)

>>> 2. Multi-statement Macro with do { ... } while(0):
    Before Swap: x = 10, y = 20
    After SWAP_SAFE: x = 20, y = 10

=== Macro Pitfalls Demonstration Completed Successfully ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Variable Shadowing in Macro Blocks"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["If a macro declares ",e.jsx("code",{children:"int temp = a;"}),", and the caller passes a variable named ",e.jsx("code",{children:"temp"}),", the inner local variable shadows the caller's variable, causing corrupted computations. Always use obscure names like ",e.jsx("code",{children:"temp_macro_var_"}),"."]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Embrace C99 Inline Functions"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Only use macros when metaprogramming (stringizing, token concatenation, capturing file/line metadata) is mandatory. For computational logic, default to ",e.jsx("code",{children:"static inline"})," functions."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: Why Not Use a Regular While Loop?"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["Why does the idiom specifically use ",e.jsx("code",{children:"do { ... } while(0)"})," instead of ",e.jsx("code",{children:"while(0) { ... }"}),"? Because ",e.jsx("code",{children:"while(0)"})," evaluates the condition first and would skip the loop body entirely! ",e.jsx("code",{children:"do ... while(0)"})," guarantees that the block executes exactly once and terminates."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(n,{questions:c})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(r,{note:h,fileName:"Topic1_Macro_Pitfalls_DoWhile0_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"Every seasoned C systems programmer knows the do-while(0) idiom by heart. It is the signature of code written for battle-tested production environments."})]}),T=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),x=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
/* 1. Stringizing Operator (#): Converts macro parameter to string literal */\r
#define PRINT_EXPR(expr) \\\r
    printf("Expression: %-20s = %d\\n", #expr, (expr))\r
\r
/* 2. Double-Stringizing helper to stringize expanded macros */\r
#define STR_HELPER(x) #x\r
#define STR(x) STR_HELPER(x)\r
\r
#define VERSION_MAJOR 4\r
#define VERSION_MINOR 11\r
\r
/* 3. Token Concatenation Operator (##): Pastes two tokens together into a single C identifier */\r
#define DECLARE_STRUCT(type, name) \\\r
    typedef struct { \\\r
        type value; \\\r
        int id; \\\r
    } Node_##name\r
\r
/* Instantiate dynamic types using token concatenation */\r
DECLARE_STRUCT(int, Int);\r
DECLARE_STRUCT(float, Float);\r
DECLARE_STRUCT(char, Char);\r
\r
/* 4. Action Command Generator via ## */\r
#define RUN_CMD(action) handle_cmd_##action()\r
\r
void handle_cmd_start(void) { printf("    [Action] Starting telemetry service...\\n"); }\r
void handle_cmd_stop(void)  { printf("    [Action] Stopping telemetry service...\\n"); }\r
void handle_cmd_reset(void) { printf("    [Action] Resetting core parameters...\\n"); }\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  Preprocessor Metaprogramming: # and ## Operators\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    /* 1. Stringizing in Action */\r
    printf(">>> 1. Stringizing Operator (#):\\n");\r
    int a = 15, b = 25;\r
    PRINT_EXPR(a + b);\r
    PRINT_EXPR(a * b - 50);\r
    PRINT_EXPR((a < b) ? 100 : 200);\r
\r
    /* 2. Stringizing Macro Constants */\r
    printf("\\n>>> 2. Stringizing Expanded Macro Constants:\\n");\r
    printf("    Build Version: %s\\n", STR(VERSION_MAJOR) "." STR(VERSION_MINOR));\r
\r
    /* 3. Token Concatenation in Action */\r
    printf("\\n>>> 3. Token Concatenation (##) Struct Instantiation:\\n");\r
    Node_Int nodeA = {42, 101};\r
    Node_Float nodeB = {3.14159f, 102};\r
    Node_Char nodeC = {'Z', 103};\r
\r
    printf("    Node_Int   -> id: %d, value: %d\\n", nodeA.id, nodeA.value);\r
    printf("    Node_Float -> id: %d, value: %.5f\\n", nodeB.id, nodeB.value);\r
    printf("    Node_Char  -> id: %d, value: '%c'\\n", nodeC.id, nodeC.value);\r
\r
    /* 4. Command Dispatch via Token Pasting */\r
    printf("\\n>>> 4. Dynamic Function Dispatch via Token Pasting:\\n");\r
    RUN_CMD(start);\r
    RUN_CMD(reset);\r
    RUN_CMD(stop);\r
\r
    printf("\\n=== Metaprogramming Demonstration Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,p=[{question:"What does the stringizing operator '#' do in C preprocessor macros?",answer:`The stringizing operator '#' converts a macro parameter into a quoted string literal (e.g. #x with argument 123 becomes "123") during translation Phase 4.`},{question:"What does the token concatenation operator '##' (token pasting) do?",answer:"The token concatenation operator '##' merges two adjacent lexical tokens into a single new C token (identifier, keyword, or number) during macro expansion."},{question:"Why does #define STR(x) #x fail to stringize the value of a macro constant like #define VER 2?",answer:`Because operands of '#' and '##' are NOT macro-expanded before stringizing. STR(VER) directly produces "VER" rather than "2". To expand the macro first, a two-level macro helper is required.`},{question:"How does the two-level macro expansion pattern solve the stringizing issue for macro constants?",answer:`#define STR_HELPER(x) #x
#define STR(x) STR_HELPER(x)
When STR(VER) is called, VER is expanded to 2 during the argument prescan of STR, and then passed to STR_HELPER(2) which stringizes it to "2".`},{question:"How does the stringizing operator handle internal whitespace and quotes?",answer:"Leading and trailing whitespace in the argument is discarded. Sequences of multiple whitespace characters are compressed to a single space. Double quotes and backslashes within the argument are automatically escaped with a backslash."},{question:"Can you use the '#' stringizing operator on non-macro parameter identifiers?",answer:"No. The '#' operator can ONLY be placed immediately before a formal macro parameter name declared in the macro's argument list."},{question:"What happens if token concatenation (##) produces an invalid C token (e.g. 12 ## abc)?",answer:"If the concatenated result is not a valid C token according to the lexical grammar, the behavior is undefined and modern compilers emit a compilation error."},{question:"How can token concatenation (##) be used to generate type-generic data structures in C?",answer:"By defining templates: #define DECLARE_LIST(type) typedef struct List_##type { type data; struct List_##type *next; } List_##type; This creates List_int, List_float, etc."},{question:"Can ## concatenate multiple tokens in sequence (e.g. a ## b ## c)?",answer:"Yes, multiple ## operators can be chained to join three or more tokens into a single composite identifier."},{question:"What is the purpose of string literal concatenation in translation Phase 6?",answer:'Adjacent string literals like "Hello " "World" are merged into a single literal "Hello World" automatically by the compiler. Stringized macros take advantage of this.'},{question:"How do you build a custom variable inspection macro like DEBUG_VAR(x)?",answer:`#define DEBUG_VAR(x) printf("[DEBUG] %s = %d\\n", #x, (x)); This prints the variable's source code name alongside its runtime integer value.`},{question:"Can token concatenation create numerical literals (e.g. 1e ## 5)?",answer:"Yes, 1e ## 5 concatenates into the floating-point literal 1e5 (100000.0)."},{question:"What happens if one of the operands of ## is empty?",answer:"Concatenating an empty token with an existing token leaves the existing token unchanged (useful in variadic macro edge cases)."},{question:"What is the order of evaluation between #, ##, and normal macro expansion?",answer:`1. Argument prescan expands normal macro arguments (unless preceded by # or ##).
2. '#' stringizes the raw argument.
3. '##' concatenates tokens.
4. The resulting replacement list is rescanned for further macro expansion.`},{question:"How does the Linux kernel use token pasting for system call definitions (SYSCALL_DEFINE)?",answer:"The Linux kernel uses SYSCALL_DEFINE2(name, type1, arg1, ...) with ## to generate standardized function signatures sys_##name, metadata structs, and tracing hooks."},{question:"Can the '#' operator convert a complete code expression (e.g. a + b * c) into a string?",answer:'Yes, PRINT_EXPR(a + b * c) stringizes the whole expression into "a + b * c".'},{question:"What is the difference between char str[] = #param; and char str[] = param;?",answer:"char str[] = #param; assigns the literal name of the parameter as a string. char str[] = param; expects param to be a string variable or array in C."},{question:"Why should you avoid excessive macro token pasting in public API interfaces?",answer:"Heavily concatenated identifiers cannot be found by text search tools (grep/IDE search) in the source codebase, making API navigation harder for team members."},{question:"How do you build an enum-to-string mapping table using X-Macros with stringizing?",answer:"Define an X-list of identifiers: #define COLOR_TABLE(X) X(RED) X(GREEN) X(BLUE). Expand with X(name) #name to generate string representations, and X(name) name to generate the enum values."},{question:"What is an X-Macro in advanced C metaprogramming?",answer:"An X-Macro is a macro pattern where a central list of data items is repeatedly expanded by redefining the 'X' macro before each inclusion, generating enums, strings, and switch cases with zero duplication."},{question:"Can token concatenation create a keyword like 'auto' from 'au' ## 'to'?",answer:"Yes, the preprocessor will concatenate 'au' and 'to' into the token 'auto', which the compiler then recognizes as the C keyword."},{question:"What happens if you place '#' or '##' at the very beginning or end of a macro replacement list?",answer:"Placing '#' without an argument or '##' at the start/end of a replacement list is a syntax error in standard C."},{question:"How does stringizing help in creating custom assertion frameworks?",answer:'#define MY_ASSERT(cond) if (!(cond)) { fprintf(stderr, "Assertion failed: %s at %s:%d\\n", #cond, __FILE__, __LINE__); abort(); }'},{question:"Is stringizing performed at runtime or compile-time?",answer:"Stringizing is performed entirely at compile-time during preprocessor translation Phase 4. It incurs zero runtime CPU overhead."},{question:"What compiler warning flags detect issues with macro token pasting?",answer:"-Wpasting in GCC flags instances where token pasting produces invalid tokens."}],f=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 2 (MODULE 004_011)\r
PREPROCESSOR OPERATORS: STRINGIZING (#) & TOKEN CONCATENATION (##)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. THE STRINGIZING OPERATOR (#)\r
   - Converts a macro formal parameter into a double-quoted string literal.\r
   - Example:\r
     #define PRINT_INT(var) printf("%s = %d\\n", #var, var)\r
     PRINT_INT(totalScore); -> printf("%s = %d\\n", "totalScore", totalScore);\r
\r
2. THE TWO-LEVEL EXPANSION TRICK FOR MACRO VALUES\r
   - Preprocessor rule: '#' prevents argument prescan/expansion.\r
   - To stringize the VALUE of a defined macro constant (e.g. #define VER 2):\r
     #define STR_HELPER(x) #x\r
     #define STR(x) STR_HELPER(x)\r
     STR(VER) -> "2" (whereas STR_HELPER(VER) -> "VER")\r
\r
3. TOKEN CONCATENATION OPERATOR (##) / TOKEN PASTING\r
   - Glues two tokens together to construct new identifiers at compile time.\r
   - Example (Generic Struct Generator):\r
     #define MAKE_STACK(T) \\\r
         typedef struct Stack_##T { \\\r
             T items[100]; \\\r
             int top; \\\r
         } Stack_##T;\r
     MAKE_STACK(int)    -> typedef struct Stack_int { ... } Stack_int;\r
     MAKE_STACK(double) -> typedef struct Stack_double { ... } Stack_double;\r
\r
4. COMMAND / HANDLER DISPATCH\r
   - #define CALL_HANDLER(event) on_event_##event()\r
     CALL_HANDLER(click); -> on_event_click();\r
\r
5. X-MACROS FOR CODE REUSE\r
   - Eliminates parallel enum/string synchronization drift by maintaining a\r
     single master list expanded in multiple ways.\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,u=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_011"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 2"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:["Preprocessor Metaprogramming: Stringizing (",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"#"}),") & Token Concatenation (",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"##"}),")"]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:["Unlock compile-time metaprogramming in C. Learn how the stringizing operator ",e.jsx("code",{children:"#"})," converts expressions into string literals, and how token pasting ",e.jsx("code",{children:"##"})," synthesizes dynamic identifiers and generic data types with zero runtime cost."]})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"⚡ Classroom Story: Synthesizing Dynamic Type Systems"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Barrackpore systems session, ",e.jsx("strong",{children:"Abhronila"})," needed generic stack data structures for ",e.jsx("code",{children:"int"}),", ",e.jsx("code",{children:"float"}),", and ",e.jsx("code",{children:"char"}),". Instead of copy-pasting the struct definition three times, she wanted a single template."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," introduced token concatenation: ",e.jsxs("em",{children:["“By writing ",e.jsx("code",{children:"#define MAKE_STACK(type) typedef struct Stack_##type { type data[100]; } Stack_##type"}),", the preprocessor will glue ",e.jsx("code",{children:"Stack_"})," and ",e.jsx("code",{children:"type"})," together during compilation! You get strongly typed, zero-overhead generic structs before C++ templates even existed.”"]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: Stringizing & Token Pasting Operations"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"Stringizing and Token Pasting Diagram",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("rect",{x:"40",y:"40",width:"380",height:"200",rx:"10",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"60",y:"70",fill:"#38bdf8",fontSize:"15",fontWeight:"bold",children:"1. Stringizing Operator (#x)"}),e.jsx("rect",{x:"60",y:"85",width:"340",height:"60",rx:"6",fill:"#334155"}),e.jsx("text",{x:"75",y:"110",fill:"#f8fafc",fontSize:"12","font-family":"monospace",children:'#define PRINT(x) printf("%s = %d", #x, x)'}),e.jsx("text",{x:"75",y:"130",fill:"#94a3b8",fontSize:"12","font-family":"monospace",children:"PRINT(a + b);"}),e.jsx("rect",{x:"60",y:"155",width:"340",height:"65",rx:"6",fill:"#0c4a6e",stroke:"#0284c7"}),e.jsx("text",{x:"75",y:"180",fill:"#7dd3fc",fontSize:"12",fontWeight:"bold",children:"Expands To:"}),e.jsx("text",{x:"75",y:"202",fill:"#e0f2fe",fontSize:"12","font-family":"monospace",children:'printf("%s = %d", "a + b", a + b);'}),e.jsx("rect",{x:"480",y:"40",width:"380",height:"200",rx:"10",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"500",y:"70",fill:"#10b981",fontSize:"15",fontWeight:"bold",children:"2. Token Pasting Operator (a ## b)"}),e.jsx("rect",{x:"500",y:"85",width:"340",height:"60",rx:"6",fill:"#334155"}),e.jsx("text",{x:"515",y:"110",fill:"#f8fafc",fontSize:"12","font-family":"monospace",children:"#define MAKE_ID(p, n) p ## _ ## n"}),e.jsx("text",{x:"515",y:"130",fill:"#94a3b8",fontSize:"12","font-family":"monospace",children:"int MAKE_ID(user, 101) = 500;"}),e.jsx("rect",{x:"500",y:"155",width:"340",height:"65",rx:"6",fill:"#064e3b",stroke:"#059669"}),e.jsx("text",{x:"515",y:"180",fill:"#6ee7b7",fontSize:"12",fontWeight:"bold",children:"Expands To:"}),e.jsx("text",{x:"515",y:"202",fill:"#d1fae5",fontSize:"12","font-family":"monospace",children:"int user_101 = 500;"})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: Metaprogramming Patterns"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-600 dark:text-sky-400",children:"1. The Two-Level Expansion Trick"}),e.jsxs("p",{className:"text-sm text-slate-600 dark:text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{children:"#"})," is placed in front of an argument, macro prescan is bypassed. To stringize the ",e.jsx("em",{children:"value"})," of another macro, use a two-level helper:"]}),e.jsx("pre",{className:"bg-slate-900 text-sky-300 p-2.5 rounded-lg text-xs font-mono overflow-x-auto",children:`#define STR_HELPER(x) #x
#define STR(x) STR_HELPER(x)

#define PORT 8080
// STR(PORT) expands to "8080"
// STR_HELPER(PORT) expands to "PORT"`})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-600 dark:text-emerald-400",children:"2. Token Pasting (##) for Code Synthesis"}),e.jsx("p",{className:"text-sm text-slate-600 dark:text-slate-300 leading-relaxed",children:"Token pasting glues tokens into a single new C identifier at translation Phase 4. Widely used in operating system kernels to declare system call tables, command dispatchers, and state machine transitions."})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Stringizing & Token Concatenation in Action"}),e.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:"This program demonstrates expression stringizing, the two-level macro expansion trick, dynamic struct instantiation, and command dispatching via token pasting."}),e.jsx(t,{fileName:"StringizeTokenPastingDemo.c",code:x,title:"Stringizing (#) & Token Concatenation (##) Metaprogramming"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  Preprocessor Metaprogramming: # and ## Operators
=====================================================

>>> 1. Stringizing Operator (#):
Expression: a + b                = 40
Expression: a * b - 50           = 325
Expression: (a < b) ? 100 : 200  = 100

>>> 2. Stringizing Expanded Macro Constants:
    Build Version: 4.11

>>> 3. Token Concatenation (##) Struct Instantiation:
    Node_Int   -> id: 101, value: 42
    Node_Float -> id: 102, value: 3.14159
    Node_Char  -> id: 103, value: 'Z'

>>> 4. Dynamic Function Dispatch via Token Pasting:
    [Action] Starting telemetry service...
    [Action] Resetting core parameters...
    [Action] Stopping telemetry service...

=== Metaprogramming Demonstration Completed Successfully ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Invalid Token Construction"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Concatenating tokens that do not form a valid C token (such as ",e.jsx("code",{children:"12 ## abc"}),") results in undefined behavior and triggers immediate compiler fatal errors."]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ X-Macro Code Generation"})}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:"Use the X-Macro pattern to maintain a single source of truth for enumerations, string tables, and dispatch tables to completely prevent synchronization bugs in large systems."})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: String Literal Auto-Concatenation"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["Why does ",e.jsx("code",{children:'printf("File: " __FILE__ "\\n");'})," compile without any ",e.jsx("code",{children:"strcat()"}),"? In Translation Phase 6, the C compiler automatically merges adjacent string literals into a single contiguous string literal in binary memory!"]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(n,{questions:p})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(r,{note:f,fileName:"Topic2_Stringizing_Token_Concatenation_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"Stringizing and token concatenation are the tools that allow C to construct self-documenting diagnostics and generic structures long before high-level language templates were conceived."})]}),_=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),g=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
/* Define configuration flags */\r
#define DEBUG_MODE 1\r
#define API_VERSION 3\r
#define LOG_LEVEL 2\r
\r
/* Simulated OS selection (ordinarily defined by compiler) */\r
#if !defined(_WIN32) && !defined(__linux__) && !defined(__APPLE__)\r
    #define TARGET_PLATFORM "Generic POSIX Target"\r
#elif defined(_WIN32)\r
    #define TARGET_PLATFORM "Microsoft Windows Platform"\r
#elif defined(__linux__)\r
    #define TARGET_PLATFORM "GNU/Linux Operating System"\r
#elif defined(__APPLE__)\r
    #define TARGET_PLATFORM "Apple macOS / Darwin"\r
#endif\r
\r
/* Conditional feature compilation */\r
#if defined(DEBUG_MODE) && (DEBUG_MODE > 0)\r
    #define DLOG(fmt, ...) printf("[DEBUG] " fmt "\\n", ##__VA_ARGS__)\r
#else\r
    #define DLOG(fmt, ...) do { } while (0)\r
#endif\r
\r
/* Multi-tier version gate */\r
#if API_VERSION == 1\r
    const char *apiVersionStr = "Legacy API v1.0 (Deprecated)";\r
#elif API_VERSION == 2\r
    const char *apiVersionStr = "Stable API v2.0";\r
#elif API_VERSION == 3\r
    const char *apiVersionStr = "Modern Enterprise API v3.0 (Active)";\r
#else\r
    #error "Unsupported API_VERSION specified! Compilation aborted."\r
#endif\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  C Conditional Compilation Directives (#if, #ifdef)\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    printf(">>> 1. Target Host Architecture Detection:\\n");\r
    printf("    Detected Platform: %s\\n", TARGET_PLATFORM);\r
    printf("    API Profile      : %s\\n\\n", apiVersionStr);\r
\r
    printf(">>> 2. Active Debug Logging Gating:\\n");\r
    DLOG("Initializing high-speed telemetry engine...");\r
    DLOG("Allocating network ring buffer of %d KB...", 64);\r
    DLOG("System boot sequence completed successfully.");\r
\r
    printf("\\n>>> 3. Feature Flag Verification:\\n");\r
#if LOG_LEVEL >= 3\r
    printf("    [VERBOSE LOG] Deep kernel tracing enabled.\\n");\r
#elif LOG_LEVEL >= 2\r
    printf("    [STANDARD LOG] Info & Warning tracing enabled.\\n");\r
#else\r
    printf("    [MINIMAL LOG] Error-only tracing enabled.\\n");\r
#endif\r
\r
    printf("\\n=== Conditional Compilation Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,b=[{question:"What is conditional compilation in C?",answer:"Conditional compilation allows instructing the preprocessor to include or exclude specific blocks of C source code based on preprocessor conditions (#ifdef, #ifndef, #if, #elif, #else, #endif) before the compiler compiles the code."},{question:"What is the difference between #ifdef MACRO and #if defined(MACRO)?",answer:"#ifdef MACRO only checks a single identifier. #if defined(MACRO) allows combining multiple conditions using logical operators, e.g. #if defined(DEBUG) && !defined(TESTING)."},{question:"What happens to code blocks excluded by a false #if or #ifdef condition?",answer:"The preprocessor completely strips out the excluded lines during Translation Phase 4. The compiler never sees them, so they produce zero machine code and consume zero binary bytes."},{question:"What does the defined() preprocessor operator return?",answer:"It returns 1 if the specified macro name has been defined (even if defined with no value or 0), and 0 if the macro has not been defined."},{question:"What is the purpose of the #error directive?",answer:"#error <message> halts the compilation process immediately and displays the specified error text in the compiler diagnostic console."},{question:"How do you detect Microsoft Windows vs Linux at compile time using preprocessor macros?",answer:"Windows defines _WIN32 (and _WIN64 for 64-bit). Linux environments define __linux__ or __gnu_linux__. Apple platforms define __APPLE__."},{question:"Can an expression inside #if perform arithmetic operations (e.g. #if VERSION >= 3)?",answer:"Yes, #if supports integer arithmetic (+, -, *, /, %), relational operators (<, <=, >, >=, ==, !=), logical operators (&&, ||, !), and bitwise operators."},{question:"Can floating-point numbers or sizeof() be used in #if expressions?",answer:"No. The preprocessor only understands integer constant expressions. Floating-point numbers, type casts, and sizeof() operators are forbidden in #if expressions because types are not resolved until compilation."},{question:"What happens if an undefined identifier is evaluated inside an #if expression (e.g. #if FOO > 1)?",answer:"In standard C, any identifier in an #if expression that is not a defined macro is automatically replaced with the integer value 0."},{question:"What is the function of the #undef directive?",answer:"#undef MACRO cancels any previous definition of MACRO. Subsequent #ifdef MACRO checks will evaluate to false."},{question:"What is the difference between #if 0 ... #endif and a block comment /* ... */?",answer:"#if 0 ... #endif can safely comment out large sections of code that already contain internal block comments /* ... */, which cannot otherwise be nested in standard C."},{question:"How do you create compile-time feature toggles with GCC?",answer:"Pass -DFEATURE_X=1 on the command line: 'gcc -DFEATURE_X=1 main.c'. The code can then check #if FEATURE_X."},{question:"What is the purpose of #elif?",answer:"#elif is a contraction of 'else if' for preprocessor conditional branches, avoiding deeply nested #else #if #endif structures."},{question:"Can #if conditions evaluate function calls like strlen()?",answer:"No. Preprocessor conditions execute at compile time before runtime memory or functions exist. Only integer constants and macro evaluations are permitted."},{question:"How does NDEBUG interact with the standard <assert.h> library?",answer:"If NDEBUG is defined (e.g., via 'gcc -DNDEBUG' in release builds), the assert() macro expands to ((void)0), removing all runtime assertion checks for maximum performance."},{question:"How do you check for C standard version compatibility (C99, C11, C17, C23)?",answer:"Inspect __STDC_VERSION__: #if __STDC_VERSION__ >= 201112L for C11, #if __STDC_VERSION__ >= 199901L for C99."},{question:"What is the danger of placing #define directives inside an #if block that is never taken?",answer:"The macros inside the untaken branch will never be defined, which is intentional for platform-specific configurations."},{question:"Can you define a macro with an empty value (e.g. #define DEBUG)?",answer:"Yes. In this case, #ifdef DEBUG and defined(DEBUG) are true (1), but the macro expands to empty text in C expressions."},{question:"What happens if an #endif directive is missing at the end of a file?",answer:"The compiler will issue a fatal error such as 'unterminated #if' and halt compilation."},{question:"How does conditional compilation help write code for microcontroller firmware?",answer:"Embedded firmware uses conditional compilation to select register addresses and clock configurations for specific MCU chip targets (e.g. STM32F4 vs ESP32) from a single shared codebase."},{question:"Can conditional compilation directives be generated by macros?",answer:"No. The preprocessor processes directives before expanding macros, so a macro cannot expand into a '#' directive like #ifdef."},{question:"What is the purpose of the #line directive?",answer:`#line <number> ["filename"] changes the compiler's internal line numbering and source file name for subsequent compiler error and warning messages (used by parser generators like Yacc/Bison).`},{question:"How do you detect 64-bit architecture at compile time?",answer:"Check #if defined(__x86_64__) || defined(_M_X64) || defined(__aarch64__)."},{question:"Why should you avoid overly convoluted nested #ifdef blocks ('#ifdef soup')?",answer:"Extensive nested conditional directives create spaghetti preprocessor logic that makes code difficult to read, maintain, and test across different permutations."},{question:"How can you verify which conditional branch was taken during compilation?",answer:`Use #pragma message("Compiling for Linux Target") or run 'gcc -E' to inspect the active preprocessed code.`}],y=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 3 (MODULE 004_011)\r
CONDITIONAL COMPILATION: #IFDEF, #IFNDEF, #IF, #ELIF, #ELSE, #ENDIF\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. CONDITIONAL COMPILATION OVERVIEW\r
   - Directs the preprocessor to include or exclude code blocks at compile-time.\r
   - Excluded code generates ZERO bytes in the final executable binary.\r
   - Used for cross-platform portability, debug instrumentation, and feature toggling.\r
\r
2. DIRECTIVE SYNTAX\r
   #ifdef MACRO          // True if MACRO is defined\r
   #ifndef MACRO         // True if MACRO is NOT defined\r
   #if defined(A) && !defined(B)  // Complex logical expression\r
   #if VERSION >= 2      // Integer arithmetic condition\r
   #elif CONDITION       // Else-if branch\r
   #else                 // Fallback branch\r
   #endif                // Closes conditional block\r
\r
3. PLATFORM IDENTIFICATION MACROS\r
   - Windows: _WIN32, _WIN64\r
   - Linux:   __linux__, __gnu_linux__\r
   - Apple:   __APPLE__, __MACH__\r
   - Architecture: __x86_64__, __aarch64__, __arm__\r
\r
4. COMPILATION HALTING (#ERROR)\r
   #if API_VERSION < 2\r
       #error "This library requires API_VERSION >= 2 to compile!"\r
   #endif\r
\r
5. COMMENTING OUT CODE SAFELY (#IF 0)\r
   - Standard /* ... */ comments cannot be nested in C.\r
   - Use #if 0 ... #endif to comment out code containing internal block comments.\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,w=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_011"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 3"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:["Conditional Compilation (",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"#ifdef"}),", ",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"#if"}),", ",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"defined()"}),", ",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"#error"}),")"]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:["Master compile-time branching. Discover how to write cross-platform C code targeting Windows, Linux, and macOS simultaneously, toggle debug telemetry with zero runtime overhead, and enforce version constraints using ",e.jsx("code",{children:"#error"}),"."]})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"🌐 Classroom Story: The Cross-Platform Server Deployment"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Shyamnagar lab, ",e.jsx("strong",{children:"Debangshu"})," wrote a networking server that compiled on Windows using ",e.jsx("code",{children:"<windows.h>"}),", but failed when testing on a Linux Ubuntu server with ",e.jsx("code",{children:"fatal error: windows.h not found"}),"."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," showed him how to use conditional compilation: ",e.jsxs("em",{children:["“You don't maintain two separate repositories for different operating systems. You use ",e.jsx("code",{children:"#ifdef _WIN32"})," and ",e.jsx("code",{children:"#elif defined(__linux__)"})," to conditionally compile the appropriate OS socket headers from a single, unified source codebase.”"]})," Debangshu structured the project with conditional directives, and the server built seamlessly across both platforms."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: Compile-Time Code Branching"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"Conditional Compilation Decision Tree",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("polygon",{points:"450,30 550,80 450,130 350,80",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"450",y:"85",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"#ifdef _WIN32 ?"}),e.jsx("path",{d:"M 350 80 L 200 80 L 200 170",stroke:"#10b981",strokeWidth:"2.5",markerEnd:"url(#arrow-cond-green)"}),e.jsx("text",{x:"260",y:"70",fill:"#10b981",fontSize:"12",fontWeight:"bold",children:"TRUE (Win32)"}),e.jsx("rect",{x:"110",y:"170",width:"180",height:"80",rx:"8",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"200",y:"200",fill:"#ffffff",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"Compile Windows Block"}),e.jsx("text",{x:"200",y:"225",fill:"#a7f3d0",fontSize:"11",textAnchor:"middle",children:"Include <windows.h>"}),e.jsx("path",{d:"M 550 80 L 700 80 L 700 170",stroke:"#f59e0b",strokeWidth:"2.5",markerEnd:"url(#arrow-cond-amber)"}),e.jsx("text",{x:"610",y:"70",fill:"#f59e0b",fontSize:"12",fontWeight:"bold",children:"FALSE (__linux__)"}),e.jsx("rect",{x:"610",y:"170",width:"180",height:"80",rx:"8",fill:"#451a03",stroke:"#f59e0b"}),e.jsx("text",{x:"700",y:"200",fill:"#ffffff",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"Compile Linux Block"}),e.jsx("text",{x:"700",y:"225",fill:"#fde68a",fontSize:"11",textAnchor:"middle",children:"Include <unistd.h>"}),e.jsxs("defs",{children:[e.jsx("marker",{id:"arrow-cond-green",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})}),e.jsx("marker",{id:"arrow-cond-amber",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#f59e0b"})})]})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: The Conditional Directives Suite"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400 text-base",children:"#ifdef & #ifndef"}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:["Tests whether an identifier has been defined via ",e.jsx("code",{children:"#define"})," or CLI ",e.jsx("code",{children:"-D"})," flag. Used for header guards and simple on/off debug switches."]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-sky-600 dark:text-sky-400 text-base",children:"#if defined() & #elif"}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:["Allows combining multiple expressions using logical operators: ",e.jsx("code",{children:"#if defined(DEBUG) && !defined(TESTING)"}),". Supports integer relational comparisons."]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-600 dark:text-rose-400 text-base",children:"#error & #warning"}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:[e.jsx("code",{children:"#error"})," stops compilation immediately if invalid parameters are passed. ",e.jsx("code",{children:"#warning"})," emits a compiler diagnostic message without stopping."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: OS Detection & Debug Gating in C"}),e.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:"This program detects host OS macros, gates debug logging at compile time, and demonstrates multi-branch API version selection."}),e.jsx(t,{fileName:"ConditionalCompilationDemo.c",code:g,title:"Cross-Platform OS Detection & Feature Flag Verification"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  C Conditional Compilation Directives (#if, #ifdef)
=====================================================

>>> 1. Target Host Architecture Detection:
    Detected Platform: Microsoft Windows Platform
    API Profile      : Modern Enterprise API v3.0 (Active)

>>> 2. Active Debug Logging Gating:
[DEBUG] Initializing high-speed telemetry engine...
[DEBUG] Allocating network ring buffer of 64 KB...
[DEBUG] System boot sequence completed successfully.

>>> 3. Feature Flag Verification:
    [STANDARD LOG] Info & Warning tracing enabled.

=== Conditional Compilation Completed Successfully ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Using Types or sizeof in #if"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Writing ",e.jsx("code",{children:"#if sizeof(int) == 4"})," is illegal in C. The preprocessor runs before the compiler parses types. Use pre-defined macros like ",e.jsx("code",{children:"__SIZEOF_INT__"})," instead."]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Safe Commenting with #if 0"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Never use ",e.jsx("code",{children:"/* ... */"})," to comment out large multi-line functions that already contain comments. Always use ",e.jsx("code",{children:"#if 0 ... #endif"})," to disable blocks cleanly."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: Zero-Cost Release Binaries"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["Why is ",e.jsx("code",{children:"#if defined(DEBUG)"})," vastly superior to a regular ",e.jsx("code",{children:"if (isDebugEnabled)"})," statement? Because a regular ",e.jsx("code",{children:"if"})," check still leaves string literals, function calls, and branch checks in the compiled binary. With ",e.jsx("code",{children:"#if"}),", debug code is completely erased during preprocessing, leaving 0 bytes in production binaries!"]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(n,{questions:b})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(r,{note:y,fileName:"Topic3_Conditional_Compilation_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"Conditional compilation is the cornerstone of portability. It enables a single C code base to build on embedded microcontrollers, desktops, supercomputers, and mobile devices alike."})]}),R=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),j=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
/* Simulating Header 1: Vector2D with Standard Header Guard */\r
#ifndef VECTOR2D_H\r
#define VECTOR2D_H\r
\r
typedef struct {\r
    float x;\r
    float y;\r
} Vector2D;\r
\r
static inline Vector2D vector_add(Vector2D a, Vector2D b) {\r
    Vector2D result = { a.x + b.x, a.y + b.y };\r
    return result;\r
}\r
\r
#endif /* VECTOR2D_H */\r
\r
/* Simulating duplicate inclusion of Vector2D (e.g. via nested includes) */\r
#ifndef VECTOR2D_H\r
#define VECTOR2D_H\r
/* This block is successfully ignored by the preprocessor! */\r
typedef struct { float x; float y; } Vector2D; /* Would cause redefinition error without guards */\r
#endif\r
\r
/* Simulating Header 2: Transform with #pragma once alternative */\r
#ifndef TRANSFORM_H\r
#define TRANSFORM_H\r
\r
typedef struct {\r
    Vector2D position;\r
    float rotation;\r
    float scale;\r
} Transform;\r
\r
#endif /* TRANSFORM_H */\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  Header Guard Mechanics: Preventing Type Redefinitions\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    printf(">>> 1. Creating Structs Defined Behind Include Guards:\\n");\r
    Vector2D posA = {10.5f, 20.0f};\r
    Vector2D posB = {5.5f, -4.0f};\r
    Vector2D total = vector_add(posA, posB);\r
\r
    printf("    Vector A: (%.2f, %.2f)\\n", posA.x, posA.y);\r
    printf("    Vector B: (%.2f, %.2f)\\n", posB.x, posB.y);\r
    printf("    Sum (A+B): (%.2f, %.2f)\\n\\n", total.x, total.y);\r
\r
    printf(">>> 2. Composite Transform Object:\\n");\r
    Transform entity = { total, 45.0f, 1.0f };\r
    printf("    Entity Position: (%.2f, %.2f)\\n", entity.position.x, entity.position.y);\r
    printf("    Entity Rotation: %.1f deg\\n", entity.rotation);\r
    printf("    Entity Scale   : %.1fx\\n", entity.scale);\r
\r
    printf("\\n>>> 3. Multiple Inclusion Protection:\\n");\r
    printf("    VECTOR2D_H guard prevented duplicate typedef struct redefinitions.\\n");\r
\r
    printf("\\n=== Header Guard Demonstration Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,k=[{question:"What is a Header Guard (Include Guard) in C?",answer:"A conditional compilation pattern (#ifndef HEADER_NAME_H, #define HEADER_NAME_H, #endif) placed in C header files (.h) to prevent the same header file from being expanded multiple times in a single translation unit."},{question:"What error occurs if a header file containing struct or typedef definitions is included twice without guards?",answer:"The compiler throws a 'redefinition of struct/typedef' or 'conflicting types' fatal error during semantic analysis."},{question:"What is '#pragma once'?",answer:"#pragma once is a non-standard but universally supported compiler directive placed at the top of a header file that instructs the preprocessor to include the file only once per compilation unit."},{question:"What are the advantages of standard #ifndef header guards over #pragma once?",answer:`1. 100% compliant with ISO C standard.
2. Guaranteed to work on every esoteric compiler and embedded architecture.
3. Immune to filesystem inode aliasing (e.g. symlinks or hard links pointing to the same file).`},{question:"What are the advantages of #pragma once over standard #ifndef header guards?",answer:`1. Less boilerplate code (1 line instead of 3).
2. Eliminates guard macro naming collision bugs.
3. Faster compilation speeds because compilers avoid re-opening the file from disk.`},{question:"What is a Guard Macro Name Collision bug?",answer:"If two different header files (e.g. math/vector.h and physics/vector.h) accidentally use the exact same guard macro name (VECTOR_H), including the second header will be silently skipped, causing missing type errors."},{question:"What is the recommended naming convention for header guard macros?",answer:"Use the project and file path: PROJECT_MODULE_FILENAME_H, e.g., ACCOTAX_CORE_VECTOR2D_H, avoiding leading double underscores (reserved by the C standard for compiler internals)."},{question:"Why should guard macro names NOT begin with leading underscores followed by capital letters (e.g. _VECTOR_H)?",answer:"The ISO C standard reserves identifiers beginning with an underscore followed by an uppercase letter (or double underscores '__') for the compiler and standard library implementations."},{question:"What is Circular Dependency (Circular Include) in C header files?",answer:"When Header A includes Header B, and Header B includes Header A. Without header guards, the preprocessor enters an infinite expansion loop until the compiler hits the maximum include depth limit."},{question:"How do you resolve circular dependency when two structs reference each other?",answer:"Use forward declarations: declare 'struct B;' before 'struct A { struct B *ptr; };', and place the full definition of struct B in its own header without circular #includes."},{question:"Should function prototypes be protected by header guards?",answer:"Yes. While duplicate identical function declarations are technically allowed in C, header files usually also contain struct, union, enum, and typedef definitions that are strictly forbidden from being redefined."},{question:"Should variable definitions (e.g. int counter = 0;) be placed in header files?",answer:"No! Variable definitions allocate memory and will cause 'multiple definition of symbol' linker errors if included in multiple .c files. Only 'extern int counter;' declarations belong in headers."},{question:"Can inline functions be defined inside header files?",answer:"Yes, 'static inline' functions are designed to live in header files so that the compiler can inline their definitions directly across all calling translation units."},{question:"How does GCC optimize standard #ifndef header guards?",answer:"GCC features a 'multiple-include optimization'. If it detects that an entire file is wrapped in an #ifndef guard, it records the guard macro and will not even open or read the physical file on subsequent #include directives if that macro is defined."},{question:"What happens if you accidentally put code BEFORE the #ifndef header guard line?",answer:"Any code before the #ifndef line will be parsed on every duplicate inclusion, breaking the multiple-include optimization and possibly causing redefinition errors."},{question:"What happens if you forget to write #define GUARD_NAME inside the #ifndef block?",answer:"The guard macro is never defined, so subsequent #include directives will re-expand the file, defeating the guard completely."},{question:"Can you combine #pragma once and #ifndef header guards in the same file?",answer:"Yes. Many professional open-source libraries put '#pragma once' at the top followed by traditional '#ifndef GUARDS' for maximum compilation speed and universal portability."},{question:"What is the maximum nested #include depth mandated by the C standard?",answer:"C99/C11 requires compilers to support at least 15 levels of nested header inclusions (modern GCC/Clang support hundreds of levels)."},{question:"Why should header files include ONLY the minimum necessary dependencies?",answer:"Excessive header inclusions increase compilation time, pollute the namespace with unneeded symbols, and create unnecessary build coupling."},{question:"What is a 'Forward Declaration' and why does it reduce header inclusion bloat?",answer:"A forward declaration tells the compiler that a type or struct exists (e.g. 'typedef struct Student Student;') without defining its fields, allowing pointers to be declared without including the full header."},{question:"Can an #endif at the end of a header guard have a comment?",answer:"Yes, appending a comment like '#endif /* ACCOTAX_VECTOR_H */' is standard best practice to improve code readability in large files."},{question:"What is a 'PCH' (Precompiled Header)?",answer:"A feature supported by GCC, Clang, and MSVC that compiles static system headers (like <stdio.h>, <stdlib.h>, <windows.h>) into a binary cache once, dramatically accelerating build times."},{question:"How do header guards behave across different .c source files?",answer:"Each .c file is a separate translation unit with its own fresh preprocessor symbol table. Header guards only protect against multiple inclusions within the *same* translation unit."},{question:"Can you undefine a header guard macro using #undef?",answer:"Technically yes, but doing so will cause the header to be re-expanded on the next #include, which is almost always a bug."},{question:"What tool or compiler flag detects missing header guards?",answer:"Clang-tidy and static analyzers flag header files missing either #pragma once or matching #ifndef include guards."}],N=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 4 (MODULE 004_011)\r
HEADER GUARDS, INCLUDE GUARDS & #PRAGMA ONCE\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. THE MULTIPLE INCLUSION PROBLEM\r
   - In large projects, header B includes header A, and header C includes header A.\r
   - When main.c includes both B and C, header A is parsed twice in the same\r
     translation unit, causing fatal "redefinition of typedef/struct" errors.\r
\r
2. STANDARD ANSI/ISO HEADER GUARD PATTERN\r
   #ifndef PROJECT_MODULE_FILENAME_H\r
   #define PROJECT_MODULE_FILENAME_H\r
\r
   // Struct definitions, type definitions, static inline functions, prototypes\r
   typedef struct {\r
       int id;\r
       char name[50];\r
   } Record;\r
\r
   #endif /* PROJECT_MODULE_FILENAME_H */\r
\r
3. #PRAGMA ONCE (MODERN COMPILER DIRECTIVE)\r
   #pragma once\r
   // Struct and function declarations...\r
   - Pros: Single line, no macro name collision risk, faster compiler skip.\r
   - Cons: Not strictly part of ISO C standard (though universally supported).\r
\r
4. WHAT BELONGS IN A HEADER (.H) FILE:\r
   - Structure, union, and enum definitions\r
   - Typedef aliases\r
   - Function prototypes (extern declarations)\r
   - Macro definitions (#define)\r
   - Static inline function implementations\r
   - Global variable declarations: extern int globalState; (NO ALLOCATION!)\r
\r
5. WHAT NEVER BELONGS IN A HEADER (.H) FILE:\r
   - Global variable definitions: int globalState = 0; (causes duplicate symbol linker error!)\r
   - Non-inline function bodies\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,S=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_011"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 4"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:["Header Guards, Include Guards & ",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:"#pragma once"})]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:["Master multi-file code modularity. Learn how to prevent fatal type and struct redefinition errors, eliminate circular dependency loops, and compare standard ",e.jsx("code",{children:"#ifndef"})," guards against compiler ",e.jsx("code",{children:"#pragma once"})," directives."]})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"🛡️ Classroom Story: The 50-Error Cascade from One Missing Guard"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Barrackpore project lab, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," were integrating a game engine. ",e.jsx("code",{children:"player.h"})," included ",e.jsx("code",{children:"vector.h"}),", and ",e.jsx("code",{children:"physics.h"})," also included ",e.jsx("code",{children:"vector.h"}),". When compiling ",e.jsx("code",{children:"main.c"}),", GCC threw over 50 cascading error messages claiming ",e.jsx("code",{children:"error: redefinition of 'struct Vector2D'"}),"."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," explained the mechanism: ",e.jsxs("em",{children:["“Because ",e.jsx("code",{children:"vector.h"})," had no include guard, the preprocessor inserted the struct definition into ",e.jsx("code",{children:"main.c"})," twice! By wrapping every header in an ",e.jsx("code",{children:"#ifndef VECTOR_H / #define VECTOR_H / #endif"})," guard, subsequent inclusions are skipped cleanly.”"]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: Diamond Inclusion & Header Guard Filtering"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"Diamond Inclusion and Header Guard Diagram",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("rect",{x:"360",y:"20",width:"180",height:"60",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"450",y:"45",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"vector.h"}),e.jsx("text",{x:"450",y:"65",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"struct Vector2D definition"}),e.jsx("path",{d:"M 400 80 L 250 120",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-guard)"}),e.jsx("path",{d:"M 500 80 L 650 120",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-guard)"}),e.jsx("rect",{x:"160",y:"120",width:"180",height:"55",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"250",y:"145",fill:"#10b981",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"player.h"}),e.jsx("text",{x:"250",y:"163",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:'#include "vector.h"'}),e.jsx("rect",{x:"560",y:"120",width:"180",height:"55",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"650",y:"145",fill:"#10b981",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"physics.h"}),e.jsx("text",{x:"650",y:"163",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:'#include "vector.h"'}),e.jsx("path",{d:"M 250 175 L 400 215",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-guard)"}),e.jsx("path",{d:"M 650 175 L 500 215",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-guard)"}),e.jsx("rect",{x:"340",y:"215",width:"220",height:"60",rx:"8",fill:"#047857",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"450",y:"240",fill:"#ffffff",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"main.c (Protected by Guards)"}),e.jsx("text",{x:"450",y:"260",fill:"#ccfbf1",fontSize:"10",textAnchor:"middle",children:"Vector2D parsed ONCE. 0 Errors."}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow-guard",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#64748b"})})})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: #ifndef Guards vs #pragma once"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse rounded-xl overflow-hidden shadow-sm",children:[e.jsx("thead",{className:"bg-slate-900 text-white",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Attribute"}),e.jsx("th",{className:"p-3",children:"Traditional #ifndef Guard"}),e.jsx("th",{className:"p-3",children:"#pragma once Directive"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"ISO C Standard"}),e.jsx("td",{className:"p-3 text-emerald-500 font-bold",children:"100% Standard C Compliant"}),e.jsx("td",{className:"p-3 text-amber-500",children:"Non-standard (de facto compiler standard)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Boilerplate Lines"}),e.jsx("td",{className:"p-3",children:"3 lines (#ifndef, #define, #endif)"}),e.jsx("td",{className:"p-3 text-emerald-500",children:"1 single line (#pragma once)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Name Collision Risk"}),e.jsx("td",{className:"p-3 text-rose-500",children:"Possible if two files use identical guard names"}),e.jsx("td",{className:"p-3 text-emerald-500",children:"Zero collision risk (based on file identity)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Symlinks / Inodes"}),e.jsx("td",{className:"p-3 text-emerald-500",children:"Immune to filesystem aliasing"}),e.jsx("td",{className:"p-3 text-amber-500",children:"Can occasionally fail on complex symlinks"})]})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Header Guard Verification"}),e.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:"This program demonstrates how simulated duplicate include guards protect structure definitions and static inline functions from duplicate definition errors."}),e.jsx(t,{fileName:"HeaderGuardsDemo.c",code:j,title:"Header Guard & Circular Inclusion Protection Verification"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  Header Guard Mechanics: Preventing Type Redefinitions
=====================================================

>>> 1. Creating Structs Defined Behind Include Guards:
    Vector A: (10.50, 20.00)
    Vector B: (5.50, -4.00)
    Sum (A+B): (16.00, 16.00)

>>> 2. Composite Transform Object:
    Entity Position: (16.00, 16.00)
    Entity Rotation: 45.0 deg
    Entity Scale   : 1.0x

>>> 3. Multiple Inclusion Protection:
    VECTOR2D_H guard prevented duplicate typedef struct redefinitions.

=== Header Guard Demonstration Completed Successfully ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Variable Definitions in Header Files"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Never write ",e.jsx("code",{children:"int counter = 0;"})," in a ",e.jsx("code",{children:".h"})," file! If included across multiple ",e.jsx("code",{children:".c"})," files, each translation unit allocates its own storage, causing a fatal ",e.jsx("code",{children:"multiple definition of 'counter'"})," linker error. Always declare as ",e.jsx("code",{children:"extern int counter;"}),"."]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Unique Project Prefixes"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Format header guards as ",e.jsx("code",{children:"PROJECT_MODULE_FILENAME_H"})," (e.g. ",e.jsx("code",{children:"ACCOTAX_MATH_VECTOR2D_H"}),") to prevent accidental collisions with third-party open-source libraries."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: Circular Header Dependencies"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["If ",e.jsx("code",{children:"struct Teacher"})," points to ",e.jsx("code",{children:"struct Student*"})," and ",e.jsx("code",{children:"struct Student"})," points to ",e.jsx("code",{children:"struct Teacher*"}),", how do you prevent circular include deadlocks? (",e.jsxs("em",{children:["Answer: Use a Forward Declaration: ",e.jsx("code",{children:"typedef struct Student Student;"})," before the teacher struct, without including the entire student header!"]}),")"]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(n,{questions:k})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(r,{note:N,fileName:"Topic4_Header_Guards_Pragma_Once_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"A C codebase without header guards is a house built without mortar. Guard every header from line one to guarantee seamless multi-file compilation."})]}),I=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{A as T,T as a,_ as b,R as c,I as d};
