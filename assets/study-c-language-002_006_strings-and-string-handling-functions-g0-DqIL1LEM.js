import{j as e}from"./vendor-react-core-ChRuzK86.js";import{C as t}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as r,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`#include <stdio.h>\r
\r
/**\r
 * StringMemoryBasicsDemo.c\r
 * Demonstrates character arrays vs null-terminated strings ('\\0'),\r
 * memory byte inspection, ASCII values, and string literals in .rodata segment.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
int main(void) {\r
    // 1. Character array without null terminator (raw char array)\r
    char charArr[5] = {'H', 'e', 'l', 'l', 'o'};\r
\r
    // 2. Null-terminated C string\r
    char str[6] = {'H', 'e', 'l', 'l', 'o', '\\0'};\r
\r
    // 3. String literal initialization (compiler automatically adds '\\0')\r
    char city[] = "Barrackpore";\r
\r
    // 4. Pointer to string literal (Stored in read-only .rodata segment)\r
    const char *educator = "Sukanta Hui";\r
\r
    printf("====================================================\\n");\r
    printf(" C Strings: Character Arrays & Null-Terminator '\\\\0'\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    printf("String 'city' (\\"%s\\") has length %zu bytes in memory.\\n", city, sizeof(city));\r
    printf("Pointer 'educator' (\\"%s\\") has sizeof(educator) = %zu bytes (Pointer size).\\n\\n", \r
           educator, sizeof(educator));\r
\r
    printf("🔍 Byte-by-Byte Memory & ASCII Inspection for 'city':\\n");\r
    printf("-------------------------------------------------------------------\\n");\r
    printf("%-7s | %-16s | %-8s | %-12s | %-10s\\n", \r
           "Index", "Memory Address", "Char", "ASCII Code", "Hex Value");\r
    printf("-------------------------------------------------------------------\\n");\r
\r
    for (int i = 0; city[i] != '\\0'; i++) {\r
        printf("[%2d]    | %p   | '%c'      | %-12d | 0x%02X\\n",\r
               i, (void*)&city[i], city[i], (int)city[i], (unsigned char)city[i]);\r
    }\r
    // Inspect the null terminator\r
    int nullIdx = sizeof(city) - 1;\r
    printf("[%2d]    | %p   | '\\\\0'     | %-12d | 0x%02X (NULL TERMINATOR)\\n",\r
           nullIdx, (void*)&city[nullIdx], (int)city[nullIdx], (unsigned char)city[nullIdx]);\r
    printf("-------------------------------------------------------------------\\n");\r
\r
    printf("\\n💡 Raw Char Array vs Null-Terminated String Output:\\n");\r
    printf(" • With '\\\\0' (str) : \\"%s\\"\\n", str);\r
    printf(" • Note: Printing 'charArr' without '\\\\0' using %%s leads to Undefined Behavior!\\n");\r
\r
    return 0;\r
}\r
`,l=[{question:"What is a string in C and how does it differ from a generic character array?",shortAnswer:"A C string is a character array terminated by a special null character ('\\0', ASCII value 0).",explanation:"A generic character array can store arbitrary bytes without '\\0'. Standard C string library functions rely strictly on '\\0' to know where text ends.",hint:"Null-terminated character sequence.",level:"basic"},{question:"What is the ASCII integer value and byte size of the null terminator '\\0'?",shortAnswer:"ASCII integer value is 0; it occupies exactly 1 byte of memory.",explanation:"'\\0' is an escape sequence for the null byte (binary 00000000). Do not confuse it with character '0' which has ASCII value 48.",hint:"ASCII 0 vs ASCII 48 for digit '0'.",level:"basic"},{question:'How much memory does the string literal "Hello" occupy in C?',shortAnswer:"6 bytes (5 visible letters + 1 null terminator '\\0').",explanation:"The compiler automatically appends a hidden '\\0' byte to every double-quoted string literal.",hint:"Count characters + 1 for '\\0'.",level:"basic"},{question:'What is the difference between char str[] = "Code"; and char *str = "Code";?',shortAnswer:"char str[] creates a mutable array on the stack; char *str points to read-only memory in the .rodata segment.",explanation:"Attempting to modify str[0] = 'M' on char *str causes a runtime Segmentation Fault because string literals reside in write-protected memory.",hint:"Stack mutable array vs Read-only string literal pointer.",level:"intermediate",codeExample:`char a[] = "Hello"; a[0] = 'M'; // OK
char *b = "Hello"; b[0] = 'M'; // SEGFAULT!`},{question:`What happens if you print a character array that lacks a '\\0' terminator using printf("%s", arr)?`,shortAnswer:"Undefined Behavior (UB). printf continues reading past the array until it encounters a 0 byte in memory.",explanation:"printf will output garbage characters from adjacent stack memory and may crash if it reaches protected memory.",hint:"%s searches indefinitely until a 0 byte is found.",level:"intermediate"},{question:`What is the output of sizeof("C") vs sizeof('C') in standard C?`,shortAnswer:`sizeof("C") is 2 bytes; sizeof('C') is 4 bytes (sizeof(int)) in C.`,explanation:`String literal "C" is a 2-byte char array ('C', '\\0'). Character constant 'C' has type int in C (4 bytes).`,hint:"Character literals have type int in C.",level:"advanced"},{question:"How do you declare an empty string in C?",shortAnswer:`char str[1] = ""; or char str[1] = {'\\0'};`,explanation:"An empty string contains only the null terminator at index 0 (length = 0, size = 1 byte).",hint:"String containing only '\\0'.",level:"basic"},{question:"What is the difference between the null character '\\0', NULL, and 0 in C?",shortAnswer:"'\\0' is char constant with value 0; NULL is a null pointer constant ((void*)0); 0 is integer zero.",explanation:"Numerically all represent zero, but their semantic types differ: char, pointer, and int.",hint:"Char 0 vs Pointer 0 vs Integer 0.",level:"intermediate"},{question:'What is the memory segment where string literals like "Sukanta Hui" are stored by modern operating systems?',shortAnswer:"The .rodata (Read-Only Data) / Text Segment.",explanation:"String literals are baked into the executable's binary image and mapped into read-only virtual memory pages.",hint:".rodata segment in binary.",level:"intermediate"},{question:'What happens if an array is declared as char str[5] = "Hello";?',options:["Compile error in C99/C11","Valid in C, but str is NOT null-terminated because 5 bytes hold 'H','e','l','l','o' with no space for '\\0'","str expands to 6 bytes","Last letter 'o' is truncated"],correctAnswer:1,explanation:"In C, assigning a 5-letter literal to a 5-element char array drops the null terminator. Using it with %s causes UB!",hint:"No room left for '\\0'.",level:"advanced"},{question:"How do you determine the length of a string without using <string.h>?",shortAnswer:"Iterate a pointer or index until arr[i] == '\\0' and count the steps.",explanation:"Loop while (*str != '\\0') { count++; str++; } in O(n) time.",hint:"Count characters until '\\0'.",level:"basic",codeExample:`int len = 0;
while (str[len] != '\\0') len++;`},{question:"Can two identical string literals share the exact same memory address in C?",shortAnswer:"Yes, modern compilers perform 'String Pooling' (string literal deduplication).",explanation:"Compilers merge identical string literals into a single instance in .rodata to conserve binary size.",hint:"String pooling optimization in GCC/Clang.",level:"advanced"},{question:`What is the difference between "A" and 'A'?`,shortAnswer:`"A" is a string literal (2 bytes: 'A', '\\0'); 'A' is an integer character literal (1 char / int).`,explanation:"Double quotes represent null-terminated string pointers; single quotes represent single character codes.",hint:"Double quotes vs Single quotes.",level:"basic"},{question:"How do you copy a string literal into a mutable character array?",shortAnswer:'Using strcpy(dest, "text") or strcpy_s / strncpy.',explanation:'Direct assignment dest = "text" is illegal because array names are non-modifiable lvalues.',hint:"Use strcpy() to copy characters.",level:"basic"},{question:"What is the format specifier for printing a string in printf?",shortAnswer:"%s.",explanation:"%s expects a pointer to the first character (char*) and prints until it hits '\\0'.",hint:"%s format specifier.",level:"basic"},{question:"What is the format specifier for printing a single character in printf?",shortAnswer:"%c.",explanation:"%c prints a single character corresponding to its ASCII integer code.",hint:"%c format specifier.",level:"basic"},{question:'What is the result of checking if (str == "hello") in C?',shortAnswer:"It compares memory pointer addresses, NOT string contents! Use strcmp() instead.",explanation:"Operator == checks whether str holds the same memory address as the literal, which is usually false.",hint:"== compares addresses; use strcmp() for text equality.",level:"basic"},{question:"What is the ASCII value range for uppercase English letters ('A' to 'Z')?",shortAnswer:"65 ('A') to 90 ('Z').",explanation:"'A' = 65, 'B' = 66 ... 'Z' = 90. Adding 32 converts uppercase to lowercase ('a' = 97).",hint:"65 to 90.",level:"basic"},{question:"What is the ASCII value range for lowercase English letters ('a' to 'z')?",shortAnswer:"97 ('a') to 122 ('z').",explanation:"'a' = 97, 'b' = 98 ... 'z' = 122. Subtracting 32 converts lowercase to uppercase.",hint:"97 to 122.",level:"basic"},{question:"What is the ASCII value range for decimal digits ('0' to '9')?",shortAnswer:"48 ('0') to 57 ('9').",explanation:"Subtracting '0' (48) from a digit character yields its integer numeric value (e.g. '7' - '0' = 7).",hint:"48 to 57.",level:"basic"},{question:'What is the size of an array of characters declared as char msg[100] = "Hello";?',shortAnswer:"sizeof(msg) is 100 bytes; strlen(msg) is 5.",explanation:"sizeof returns allocated capacity (100 bytes); strlen counts characters up to '\\0' (5).",hint:"sizeof = 100, strlen = 5.",level:"basic"},{question:"How do you convert an uppercase character c to lowercase without ctype.h?",shortAnswer:"c = c + 32; or c = c + ('a' - 'A');",explanation:"In ASCII, lowercase characters are offset by +32 from uppercase equivalents.",hint:"Add 32 or ('a' - 'A').",level:"basic"},{question:"Can a string in C contain multiple null characters '\\0' inside its allocated buffer?",shortAnswer:"Yes, but standard string functions will treat the first '\\0' as the end of the string.",explanation:"Data beyond the first '\\0' remains in memory but is ignored by %s, strlen, and strcpy.",hint:"First '\\0' terminates logical string view.",level:"intermediate"},{question:"What is the escape sequence for printing double quotes inside a string literal?",shortAnswer:'\\".',explanation:'printf("Hello \\"World\\""); prints Hello "World".',hint:'Backslash escape \\"',level:"basic"},{question:'Why does assigning char str[10]; str = "test"; cause a compilation error?',shortAnswer:"Because array names are non-modifiable lvalues and cannot be targets of an assignment operator.",explanation:'Use strcpy(str, "test"); to copy characters into array memory.',hint:"Array names cannot be reassigned.",level:"basic"}],c=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_006: Strings & Character Array Handling\r
TOPIC 0: Character Arrays vs Null-Terminated Strings ('\\0')\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A C STRING?\r
--------------------------------------------------------------------------------\r
- A C string is a contiguous 1D array of characters terminated by a NULL byte:\r
    '\\0' (ASCII Code: 0, Byte value: 0x00).\r
- Memory Capacity Rule:\r
    A string of N visible characters requires (N + 1) bytes of memory!\r
    Example: "Barrackpore" (11 letters) needs 12 bytes.\r
\r
2. STRING LITERAL VS STACK ARRAY\r
--------------------------------------------------------------------------------\r
- Stack Array (Mutable):\r
    char name[] = "Sukanta";\r
    name[0] = 'M'; // VALID! Memory is on function stack frame.\r
- String Literal Pointer (Immutable / Read-Only):\r
    const char *name = "Sukanta";\r
    name[0] = 'M'; // RUNTIME CRASH (Segmentation Fault)! Resides in .rodata.\r
\r
3. ASCII CODE CHEAT SHEET\r
--------------------------------------------------------------------------------\r
- Null Terminator ('\\0') : 0\r
- Digits ('0' to '9')     : 48 to 57\r
- Uppercase ('A' to 'Z') : 65 to 90\r
- Lowercase ('a' to 'z') : 97 to 122\r
- Case Conversion Rule   : Lowercase = Uppercase + 32 ('A' + 32 = 'a')\r
\r
4. MEMORY SAFETY CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Always allocate (length + 1) bytes for the terminating '\\0'.\r
[✓] Never use \`==\` for string comparison; use \`strcmp()\`.\r
[✓] Qualify string literal pointers with \`const char *\`.\r
[✓] Printing a non-null-terminated char array with \`%s\` causes Undefined Behavior.\r
================================================================================\r
`;function d(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_006 · Topic 0"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Strings & Text Processing"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Character Arrays vs. Null-Terminated Strings ('\\0') & Memory Representation"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Uncover the physical architecture of text in C. Explore why C has no native string primitive type, how the invisible null terminator ",e.jsx("code",{children:"'\\0'"})," dictates buffer boundaries, and the critical difference between mutable stack arrays and read-only string literals."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Sentence & Full Stop Analogy"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["In our Barrackpore center, ",e.jsx("strong",{children:"Swadeep"})," declared a char array ",e.jsx("code",{children:"char name[5] = {'H','e','l','l','o'};"})," and printed it using ",e.jsx("code",{children:'printf("%s", name);'}),'. Instead of printing just "Hello", the terminal printed ',e.jsx("code",{children:"Hello%@#&!"})," followed by a crash!"]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"🛑 The Full-Stop in English Sentences"}),e.jsx("p",{className:"text-xs md:text-sm text-slate-300",children:"Imagine reading an English paragraph where all full stops (period symbols) are erased. You would keep reading past the end of the page into random margins!"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["In C, ",e.jsx("code",{children:'printf("%s")'})," and string functions don't know array dimensions. They blindly read byte after byte in RAM until they encounter a byte containing ",e.jsx("code",{children:"0x00"})," (the ",e.jsxs("strong",{children:["Null Terminator ",e.jsx("code",{children:"'\\0'"})]}),"). Without ",e.jsx("code",{children:"'\\0'"}),", C continues reading unowned stack memory into the abyss!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: String Memory Layout & The Null Terminator"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("text",{x:"460",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:`String: char city[12] = "Barrackpore"; (11 Letters + 1 Null Terminator '\\0' = 12 Bytes)`}),e.jsxs("g",{transform:"translate(40, 60)",children:[["B","a","r","r","a","c","k","p","o","r","e"].map((i,a)=>e.jsxs("g",{transform:`translate(${a*68}, 0)`,children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"60",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsxs("text",{x:"30",y:"32",textAnchor:"middle",fill:"#fff",className:"font-bold text-lg font-mono",children:["'",i,"'"]}),e.jsxs("text",{x:"30",y:"50",textAnchor:"middle",fill:"#94a3b8",className:"text-[10px] font-mono",children:["ASCII ",i.charCodeAt(0)]}),e.jsxs("text",{x:"30",y:"80",textAnchor:"middle",fill:"#f59e0b",className:"text-[10px] font-mono",children:["[",a,"]"]})]},a)),e.jsxs("g",{transform:"translate(748, 0)",children:[e.jsx("rect",{x:"0",y:"0",width:"80",height:"60",rx:"8",fill:"#e11d48",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("text",{x:"40",y:"32",textAnchor:"middle",fill:"#fff",className:"font-bold text-lg font-mono",children:"'\\0'"}),e.jsx("text",{x:"40",y:"50",textAnchor:"middle",fill:"#fecdd3",className:"text-[10px] font-mono",children:"ASCII 0"}),e.jsx("text",{x:"40",y:"80",textAnchor:"middle",fill:"#f59e0b",className:"text-[10px] font-mono",children:"[11] STOP"})]})]}),e.jsx("rect",{x:"40",y:"180",width:"840",height:"60",rx:"8",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"460",y:"205",textAnchor:"middle",fill:"#34d399",className:"text-xs font-mono font-bold",children:'✓ char city[] = "Barrackpore"; → sizeof(city) = 12 Bytes | strlen(city) = 11 Characters'}),e.jsx("text",{x:"460",y:"225",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px]",children:`printf("%s") scans until it reaches '\\0' at index [11], halting cleanly!`})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Mutable Stack vs. Read-Only String Literals"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-sm",children:"1. Character Array on Stack (Mutable)"}),e.jsxs("p",{className:"font-mono text-emerald-400 bg-slate-950 p-3 rounded-xl border border-slate-800",children:['char str[] = "Hello";',e.jsx("br",{}),`str[0] = 'M'; // ✅ Perfectly Valid! "Mello"`]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Allocates 6 mutable bytes directly on the active function stack frame. Elements can be read, overwritten, sorted, and reversed freely."})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-rose-300 text-sm",children:"2. Pointer to String Literal (Read-Only .rodata)"}),e.jsxs("p",{className:"font-mono text-rose-400 bg-slate-950 p-3 rounded-xl border border-slate-800",children:['const char *str = "Hello";',e.jsx("br",{}),"// str[0] = 'M'; // ❌ CRASH (Segmentation Fault)!"]}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Resides in write-protected ",e.jsx("code",{children:".rodata"})," virtual memory pages. Always qualify with ",e.jsx("code",{children:"const char *"})," to catch illegal writes at compile time!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: String Memory Inspection Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"StringMemoryBasicsDemo.c"}),") demonstrates byte-by-byte string memory inspection, displays ASCII and Hex codes, and proves the existence of the terminating ",e.jsx("code",{children:"'\\0'"}),"."]}),e.jsx(t,{fileModule:o,title:"StringMemoryBasicsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 C Strings: Character Arrays & Null-Terminator '\\0'
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

String 'city' ("Barrackpore") has length 12 bytes in memory.
Pointer 'educator' ("Sukanta Hui") has sizeof(educator) = 8 bytes (Pointer size).

🔍 Byte-by-Byte Memory & ASCII Inspection for 'city':
-------------------------------------------------------------------
Index   | Memory Address   | Char     | ASCII Code   | Hex Value 
-------------------------------------------------------------------
[ 0]    | 0000004AE0BFF920   | 'B'      | 66           | 0x42
[ 1]    | 0000004AE0BFF921   | 'a'      | 97           | 0x61
[ 2]    | 0000004AE0BFF922   | 'r'      | 114          | 0x72
[ 3]    | 0000004AE0BFF923   | 'r'      | 114          | 0x72
[ 4]    | 0000004AE0BFF924   | 'a'      | 97           | 0x61
[ 5]    | 0000004AE0BFF925   | 'c'      | 99           | 0x63
[ 6]    | 0000004AE0BFF926   | 'k'      | 107          | 0x6B
[ 7]    | 0000004AE0BFF927   | 'p'      | 112          | 0x70
[ 8]    | 0000004AE0BFF928   | 'o'      | 111          | 0x6F
[ 9]    | 0000004AE0BFF929   | 'r'      | 114          | 0x72
[10]    | 0000004AE0BFF92A   | 'e'      | 101          | 0x65
[11]    | 0000004AE0BFF92B   | '\\0'     | 0            | 0x00 (NULL TERMINATOR)
-------------------------------------------------------------------

💡 Raw Char Array vs Null-Terminated String Output:
 • With '\\0' (str) : "Hello"
 • Note: Printing 'charArr' without '\\0' using %s leads to Undefined Behavior!`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Memory Safety Rules"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Off-By-One Buffer Sizing:"})," Declaring ",e.jsx("code",{children:'char str[5] = "Hello";'}),' is a critical trap! "Hello" needs 6 bytes. ',e.jsx("code",{children:"str"})," will not have a null terminator, causing ",e.jsx("code",{children:'printf("%s")'})," to read past array limits!"]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Comparing Strings with ",e.jsx("code",{children:"=="}),":"]})," Writing ",e.jsx("code",{children:'if (str == "admin")'})," compares pointer memory addresses, NOT text contents! Always use ",e.jsx("code",{children:'strcmp(str, "admin") == 0'}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Modifying String Literals:"})," Writing through ",e.jsx("code",{children:`char *p = "text"; p[0] = 'T';`})," crashes on modern operating systems because string literals are write-protected in ",e.jsx("code",{children:".rodata"}),"."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why does ",e.jsx("code",{children:"sizeof('A')"})," return 4 bytes in C (type ",e.jsx("code",{children:"int"}),"), while ",e.jsx("code",{children:'sizeof("A")'})," returns 2 bytes (array of 2 chars ",e.jsx("code",{children:"'A'"})," and ",e.jsx("code",{children:"'\\0'"}),")?"]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_006 Topic 0 FAQs: String Basics & Memory",questions:l})}),e.jsx("section",{children:e.jsx(n,{content:c,title:"Module 002_006 Topic 0 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 0 Note",downloadFileName:"module_002_006_topic0_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Never forget the +1 rule: if a user can type a 20-character username, allocate at least char username[21] to hold the invisible null terminator '\\0'! — Sukanta Hui"})})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),h=`#include <stdio.h>\r
#include <string.h>\r
\r
/**\r
 * SafeStringIODemo.c\r
 * Demonstrates safe string input using fgets(), trimming newline '\\n',\r
 * the dangerous pitfalls of gets() (CWE-120) and scanf("%s"), and puts() output.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
// Helper to remove trailing newline added by fgets()\r
void trimTrailingNewline(char *str) {\r
    size_t len = strlen(str);\r
    if (len > 0 && str[len - 1] == '\\n') {\r
        str[len - 1] = '\\0';\r
    }\r
}\r
\r
int main(void) {\r
    char fullName[50];\r
    char city[30];\r
\r
    printf("====================================================\\n");\r
    printf(" Safe String Input/Output (fgets vs gets & scanf)\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    // Simulating safe bounded input via fgets\r
    // In interactive mode: fgets(fullName, sizeof(fullName), stdin);\r
    // For demonstration, let's copy a test input string with simulated newline:\r
    char simulatedInput[] = "Swadeep Mukherjee\\n";\r
    strncpy(fullName, simulatedInput, sizeof(fullName) - 1);\r
    fullName[sizeof(fullName) - 1] = '\\0';\r
\r
    printf("1. Raw input captured by fgets(): \\"%s\\"\\n", fullName);\r
    printf("   Notice trailing '\\\\n' at end of string.\\n\\n");\r
\r
    // Trimming trailing newline\r
    trimTrailingNewline(fullName);\r
    printf("2. Sanitized string after trimTrailingNewline(): \\"%s\\"\\n\\n", fullName);\r
\r
    // Bounded scanf demonstration (%29s limits input to 29 chars + '\\0')\r
    char singleWordInput[] = "Barrackpore";\r
    sscanf(singleWordInput, "%29s", city);\r
    printf("3. Bounded Single Word parsing: \\"%s\\"\\n\\n", city);\r
\r
    printf("4. Output using puts():\\n");\r
    puts("   ✓ puts() automatically appends a newline character!");\r
    puts(fullName);\r
\r
    return 0;\r
}\r
`,m=[{question:"Why was the standard library function `gets()` deprecated in C99 and permanently removed in C11?",shortAnswer:"Because `gets()` has no buffer length limit parameter, causing critical buffer overflow vulnerabilities (CWE-120).",explanation:"If a user inputs 100 characters into a 10-byte buffer, `gets()` blindly overwrites the function return address on the stack, enabling remote code execution exploits.",hint:"No bounds checking causes stack overflow exploits.",level:"basic"},{question:"What is the recommended modern standard C replacement for `gets()`?",shortAnswer:"`fgets(buffer, sizeof(buffer), stdin);`",explanation:"`fgets()` takes the maximum buffer capacity as its second argument, ensuring input never exceeds the allocated memory boundary.",hint:"fgets with buffer size parameter.",level:"basic",codeExample:`char name[50];
fgets(name, sizeof(name), stdin);`},{question:"What is a major quirk of `fgets()` when reading user input from the console?",shortAnswer:"`fgets()` includes the newline character (`'\\n'`) entered by the user in the buffer if space allows.",explanation:"If a user enters 'John' followed by Enter, `fgets()` stores 'J','o','h','n','\\n','\\0'.",hint:"Stores the trailing '\\n'.",level:"basic"},{question:"How do you strip or sanitize the trailing newline `\\n` added by `fgets()` in C?",shortAnswer:`str[strcspn(str, "\\n")] = '\\0'; or check if str[len - 1] == '\\n' and set to '\\0'.`,explanation:"Finding the newline character and replacing it with the null terminator cleanses the string.",hint:"Replace '\\n' with '\\0'.",level:"basic",codeExample:`str[strcspn(str, "\\n")] = '\\0';`},{question:'What is the limitation of `scanf("%s", buffer);` when reading text?',shortAnswer:'`scanf("%s")` stops reading at the first whitespace character (space, tab, or newline).',explanation:"If the user inputs 'Sukanta Hui', `scanf(\"%s\")` only reads 'Sukanta' and leaves ' Hui' in the input stream buffer.",hint:"Stops reading at whitespace.",level:"basic"},{question:'How can you prevent buffer overflows when using `scanf("%s")` for single words?',shortAnswer:'By specifying a field width limit in the format specifier, e.g. `scanf("%49s", buffer);` for a 50-byte buffer.',explanation:"%49s guarantees that at most 49 characters are read, leaving 1 byte for the null terminator.",hint:"Use %49s for 50-byte array.",level:"intermediate",codeExample:`char word[30];
scanf("%29s", word);`},{question:"What is the scanset format in `scanf` for reading multi-word lines until newline?",shortAnswer:'`scanf("%[^\n]%*c", buffer);`',explanation:"`%[^\n]` reads all characters except newline; `%*c` reads and discards the trailing newline character from stdin.",hint:`Negated scanset %[^
].`,level:"intermediate",codeExample:`char line[100];
scanf(" %99[^
]", line);`},{question:'What is the difference between `printf("%s\\n", str)` and `puts(str)`?',shortAnswer:"`puts()` automatically appends a newline character (`'\\n'`) to the output and is slightly faster.",explanation:"`puts(str)` outputs characters until `\\0` and automatically writes a newline to stdout.",hint:"puts() appends '\\n' automatically.",level:"basic"},{question:'Why does `scanf("%d", &age);` followed immediately by `fgets(name, 50, stdin);` seem to skip string input?',shortAnswer:"Because `scanf` leaves the trailing newline (`'\\n'`) from pressing Enter in the stdin buffer, which `fgets` reads immediately as an empty line.",explanation:'To fix this, consume the leftover newline using `getchar()` or `scanf("%d ", &age);` before calling `fgets`.',hint:"Newline leftover in stdin buffer.",level:"intermediate",codeExample:`scanf("%d", &age);
getchar(); // Clear trailing newline
fgets(name, sizeof(name), stdin);`},{question:"Why should `fflush(stdin)` NEVER be used to clear the input stream in standard C?",shortAnswer:"Because `fflush()` is only defined for output streams in ISO C; calling it on `stdin` is Undefined Behavior.",explanation:"While some old MS-DOS / Turbo C compilers allowed it, GCC and POSIX standards consider `fflush(stdin)` undefined behavior.",hint:"fflush() is strictly for output streams.",level:"intermediate"},{question:"What is the standard idiomatic way to flush/clear the `stdin` stream in C?",shortAnswer:"`int c; while ((c = getchar()) != '\\n' && c != EOF);`",explanation:"Reads and discards characters one-by-one from the input buffer until newline or end-of-file.",hint:"Loop with getchar() until '\\n' or EOF.",level:"intermediate",codeExample:`int c;
while ((c = getchar()) != '\\n' && c != EOF);`},{question:"What is a Buffer Overflow attack (Stack Smashing)?",shortAnswer:"Writing more data to a buffer than it can hold, overwriting adjacent stack memory and the function return address.",explanation:"Attackers supply payload bytes that overwrite the Instruction Pointer (EIP/RIP) to execute arbitrary malicious code.",hint:"Overwriting function return pointer on stack.",level:"advanced"},{question:"What is the C11 Annex K bounds-checking replacement for `gets`?",shortAnswer:"`gets_s(buffer, size);`",explanation:"Included in optional C11 Annex K safe library, terminating the program safely if input exceeds size.",hint:"gets_s in C11 Annex K.",level:"intermediate"},{question:"What does `putchar(c)` do in C?",shortAnswer:"Writes a single character `c` to standard output (stdout).",explanation:"Equivalent to `fputc(c, stdout)`.",hint:"Writes 1 character to stdout.",level:"basic"},{question:"What does `getchar()` return on reaching End-of-File or an input error?",shortAnswer:"`EOF` (a negative integer, typically -1).",explanation:"Hence, the return value of `getchar()` must always be stored in an `int` variable, not `char`.",hint:"Returns EOF (int).",level:"intermediate",codeExample:`int ch = getchar();
if (ch == EOF) { /* Handle EOF */ }`},{question:"What happens if you pass an uninitialized pointer to `fgets(ptr, 100, stdin)`?",shortAnswer:"Segmentation fault / memory corruption crash.",explanation:"The pointer contains garbage and does not point to valid allocated memory.",hint:"Must point to allocated memory buffer.",level:"basic"},{question:"What does `sprintf()` do in C?",shortAnswer:"Formats and writes data into a character array buffer instead of console output.",explanation:'Like `printf`, but writes to a string buffer: `sprintf(buf, "Score: %d", score);`.',hint:"String print to buffer.",level:"intermediate"},{question:"Why is `snprintf()` preferred over `sprintf()`?",shortAnswer:"`snprintf()` takes the maximum buffer size as a parameter, preventing buffer overflows.",explanation:'`snprintf(buf, sizeof(buf), "...")` guarantees output will not exceed buffer capacity.',hint:"Bounded safe string formatting.",level:"intermediate",codeExample:'snprintf(buffer, sizeof(buffer), "User: %s, ID: %d", user, id);'},{question:"What does `sscanf()` do in C?",shortAnswer:"Reads and parses formatted data from a string buffer instead of standard input.",explanation:"Allows parsing numbers, words, and dates from existing in-memory text strings.",hint:"String scan from buffer.",level:"intermediate",codeExample:`int day, month, year;
sscanf("2026-09-02", "%d-%d-%d", &year, &month, &day);`},{question:"What is the return value of `fgets()` upon success and failure?",shortAnswer:"Returns the buffer pointer upon success, or `NULL` on EOF / read error.",explanation:"Allows writing loops like `while (fgets(line, sizeof(line), stdin) != NULL)`.",hint:"Returns buffer pointer or NULL.",level:"intermediate"},{question:"What happens if the input line is longer than the buffer provided to `fgets()`?",shortAnswer:"`fgets()` reads `size - 1` characters, appends `\\0`, and leaves remaining characters in the input stream.",explanation:"Subsequent read calls will fetch the leftover characters from the same line.",hint:"Reads size - 1 and leaves rest in stream.",level:"intermediate"},{question:"How do you detect if `fgets()` read a complete line or a partial line?",shortAnswer:"Check if the buffer contains a newline character (`'\\n'`) before the `\\0`.",explanation:"If no `'\\n'` is present and EOF is not reached, the input exceeded the buffer capacity.",hint:"Presence of '\\n' confirms complete line.",level:"advanced"},{question:"What compiler flag in GCC enables stack overflow / stack smashing protection?",shortAnswer:"`-fstack-protector` or `-fstack-protector-all`.",explanation:"Places a canary value on the stack before the return address and verifies it upon function exit.",hint:"Stack canary protector flag.",level:"advanced"},{question:'What is the effect of leading whitespace in `scanf(" %c", &ch);`?',shortAnswer:"The leading space skips all preceding whitespace characters (spaces, tabs, newlines) before reading the character.",explanation:'Without the space, `scanf("%c")` reads the leftover newline from previous inputs.',hint:"Space skips leading whitespace.",level:"intermediate"},{question:"Why should you never write `printf(user_input);` without a format string?",shortAnswer:"Format String Vulnerability: If the user inputs `%x` or `%n`, it exposes or overwrites memory.",explanation:'Always write `printf("%s", user_input);` or `fputs(user_input, stdout);`.',hint:"Format string exploit vulnerability.",level:"advanced"}],x=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_006: Strings & Character Array Handling\r
TOPIC 1: Safe String Input/Output: fgets(), puts() & scanf Pitfalls\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE DANGER OF GETS() (CWE-120: BUFFER OVERFLOW)\r
--------------------------------------------------------------------------------\r
- \`gets(str)\` does NOT take a buffer capacity limit.\r
- If a user inputs 100 characters into \`char str[10]\`, it overwrites stack\r
  memory, causing system crashes and severe security exploits.\r
- \`gets()\` was permanently REMOVED from the ISO C standard in C11!\r
\r
2. THE SAFE REPLACEMENT: FGETS()\r
--------------------------------------------------------------------------------\r
- Signature: \`char *fgets(char *str, int num, FILE *stream);\`\r
- Usage for Console:\r
    char name[50];\r
    fgets(name, sizeof(name), stdin);\r
- Note: \`fgets()\` captures the trailing newline \`\\n\`.\r
  Sanitize with: \`name[strcspn(name, "\\n")] = '\\0';\`\r
\r
3. SCANF LIMITATIONS & BOUNDED SPECIFIERS\r
--------------------------------------------------------------------------------\r
- \`scanf("%s", str)\`: Stops reading at first whitespace (cannot read full names).\r
- Bounded Width Specifier: \`scanf("%29s", str);\` (Prevents buffer overflow).\r
- Scanset Specifier: \`scanf(" %49[^\\n]", str);\` (Reads full line with spaces).\r
\r
4. INPUT STREAM FLUSHING (STDIN)\r
--------------------------------------------------------------------------------\r
- NEVER use \`fflush(stdin)\` (Undefined Behavior in ISO C).\r
- Standard Flush Idiom:\r
    int c;\r
    while ((c = getchar()) != '\\n' && c != EOF);\r
\r
5. SECURITY CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Always prefer \`fgets()\` over \`scanf("%s")\`.\r
[✓] Always remove trailing \`\\n\` after \`fgets()\`.\r
[✓] Use \`snprintf()\` instead of unsafe \`sprintf()\`.\r
[✓] Never write \`printf(userInput);\` (Format string exploit). Use \`printf("%s", userInput);\`.\r
================================================================================\r
`;function p(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_006 · Topic 1"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Secure Input / Output"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Safe String Input/Output: gets() Vulnerabilities, fgets() & scanf() Pitfalls"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master secure string input handling in C. Understand why ",e.jsx("code",{children:"gets()"})," was permanently banned from the ISO C standard (CWE-120), learn bounded input buffering with ",e.jsx("code",{children:"fgets()"}),", sanitize trailing newlines, and avoid input stream buffering traps."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Overflowing Water Bucket"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Security Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["In our lab, ",e.jsx("strong",{children:"Abhronila"})," was writing a student admission form and used ",e.jsx("code",{children:"gets(studentName);"})," with a 20-character buffer. When ",e.jsx("strong",{children:"Debangshu"})," entered a long 60-character test name, the program suddenly displayed a security alert: ",e.jsx("em",{children:"*** stack smashing detected ***: terminated"}),"!"]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"🌊 The Water Bucket with No Rim Guard"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:[e.jsx("code",{children:"gets()"})," is like pouring a high-pressure fire hose into a small 5-liter bucket with no overflow shut-off valve. The water floods the entire floor, short-circuiting electrical appliances! In computing, excess characters spill over the stack frame, overwriting the CPU's Instruction Pointer (return address). This is the notorious ",e.jsx("strong",{children:"Buffer Overflow exploit (CWE-120)"}),"."]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:[e.jsx("code",{children:"fgets(buffer, sizeof(buffer), stdin)"}),", by contrast, has an automatic shut-off valve: it strictly stops pouring after ",e.jsx("code",{children:"sizeof(buffer) - 1"})," characters, protecting your stack!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Stack Frame Smashing vs. Bounded Input"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 300",className:"w-full min-w-[750px] font-sans",children:[e.jsxs("g",{transform:"translate(40, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"220",rx:"10",fill:"#1e1e2e",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"30",textAnchor:"middle",fill:"#f87171",className:"font-bold text-sm",children:"❌ Unsafe gets() (Buffer Overflow Attack)"}),e.jsx("rect",{x:"30",y:"55",width:"320",height:"40",rx:"6",fill:"#1e293b",stroke:"#64748b"}),e.jsx("text",{x:"190",y:"80",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"char name[10] (Allocated Buffer)"}),e.jsx("rect",{x:"30",y:"105",width:"320",height:"40",rx:"6",fill:"#e11d48",opacity:"0.8"}),e.jsx("text",{x:"190",y:"130",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"⚠️ Spills into Stack Frame Memory!"}),e.jsx("rect",{x:"30",y:"155",width:"320",height:"40",rx:"6",fill:"#b91c1c"}),e.jsx("text",{x:"190",y:"180",textAnchor:"middle",fill:"#fecdd3",className:"font-bold text-xs font-mono",children:"Overwrites Return Address → CRASH!"})]}),e.jsxs("g",{transform:"translate(500, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"220",rx:"10",fill:"#1e1e2e",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"30",textAnchor:"middle",fill:"#34d399",className:"font-bold text-sm",children:"✅ Safe fgets(name, 10, stdin) (Bounded Input)"}),e.jsx("rect",{x:"30",y:"55",width:"320",height:"50",rx:"6",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"80",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs font-mono",children:"Reads max 9 chars + appends '\\0'"}),e.jsx("text",{x:"190",y:"98",textAnchor:"middle",fill:"#94a3b8",className:"text-[10px]",children:"Remaining input stays safely in stdin stream"}),e.jsx("rect",{x:"30",y:"130",width:"320",height:"65",rx:"6",fill:"#0f172a",stroke:"#475569"}),e.jsx("text",{x:"190",y:"155",textAnchor:"middle",fill:"#10b981",className:"font-bold text-xs",children:"✓ Stack Frame Remains Intact & Secure"}),e.jsx("text",{x:"190",y:"178",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px]",children:"Zero memory corruption / No stack overflow"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: String I/O Methods Comparison"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs md:text-sm text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300 uppercase text-[11px] font-bold",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Function"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Reads Spaces?"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Bounds Checked?"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Captures '\\n'?"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"ISO Standard Status"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300 bg-slate-900/60",children:[e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-rose-400 font-mono",children:"gets(str)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"NO (Dangerous!)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"No"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"REMOVED in C11"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-400 font-mono",children:"fgets(s, n, stdin)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"YES (Safe)"}),e.jsx("td",{className:"p-3 text-amber-400 font-bold",children:"YES (Must trim)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Standard & Recommended"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300 font-mono",children:'scanf("%s", s)'}),e.jsx("td",{className:"p-3 text-rose-400",children:"NO (Stops at space)"}),e.jsx("td",{className:"p-3 text-rose-400",children:"NO (Unless %29s used)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"No"}),e.jsx("td",{className:"p-3 text-amber-400",children:"Use with width limits only"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-sky-300 font-mono",children:"puts(s)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"N/A (Output)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"N/A"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Appends '\\n' automatically"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Standard Output"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Safe String Input & Sanitization Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"SafeStringIODemo.c"}),") demonstrates reading strings safely, removing trailing newline characters, bounded ",e.jsx("code",{children:"sscanf"})," extraction, and formatted ",e.jsx("code",{children:"puts()"})," console output."]}),e.jsx(t,{fileModule:h,title:"SafeStringIODemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 Safe String Input/Output (fgets vs gets & scanf)
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

1. Raw input captured by fgets(): "Swadeep Mukherjee
"
   Notice trailing '\\n' at end of string.

2. Sanitized string after trimTrailingNewline(): "Swadeep Mukherjee"

3. Bounded Single Word parsing: "Barrackpore"

4. Output using puts():
   ✓ puts() automatically appends a newline character!
Swadeep Mukherjee`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Security Rules"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["NEVER Call ",e.jsx("code",{children:"gets()"}),":"]})," Modern GCC compilers generate build warnings or refuse to link ",e.jsx("code",{children:"gets()"})," because it enables arbitrary stack smashing exploits."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting to Strip Trailing ",e.jsx("code",{children:"\\n"}),":"]})," ",e.jsx("code",{children:"fgets()"})," retains the newline character. If you compare with ",e.jsx("code",{children:'strcmp(str, "admin")'})," without trimming, it compares with ",e.jsx("code",{children:'"admin\\n"'})," and fails!"]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Calling ",e.jsx("code",{children:"fflush(stdin)"}),":"]})," ",e.jsx("code",{children:"fflush()"})," is strictly undefined on input streams according to ISO C. To clear ",e.jsx("code",{children:"stdin"}),", loop with ",e.jsx("code",{children:"while ((c = getchar()) != '\\n' && c != EOF);"}),"."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why does ",e.jsx("code",{children:'scanf("%d", &age);'})," followed immediately by ",e.jsx("code",{children:"fgets(name, sizeof(name), stdin);"})," skip user input for name?",e.jsx("em",{children:"(Hint: Where does the newline character from pressing 'Enter' after age go?)"})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_006 Topic 1 FAQs: Safe String I/O",questions:m})}),e.jsx("section",{children:e.jsx(n,{content:x,title:"Module 002_006 Topic 1 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 1 Note",downloadFileName:"module_002_006_topic1_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Always clean up your input buffers! In C, stdin is a continuous character stream—if you leave a newline hanging from scanf, fgets will eat it immediately! — Sukanta Hui"})})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`#include <stdio.h>\r
#include <string.h>\r
\r
/**\r
 * StringHLibraryDemo.c\r
 * Demonstrates essential standard library functions from <string.h>:\r
 * strlen, strcpy, strncpy, strcat, strncat, strcmp, strncmp, strchr, and strstr.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
int main(void) {\r
    char source[] = "Barrackpore";\r
    char dest1[50];\r
    char dest2[50] = "Coder & AccoTax, ";\r
    char searchTarget[] = "Systems C Programming in Barrackpore, West Bengal";\r
\r
    printf("====================================================\\n");\r
    printf(" Standard String Library (<string.h>) Functions\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    // 1. strlen() - Length of string (excluding '\\0')\r
    printf("1. strlen(\\"%s\\") = %zu characters\\n\\n", source, strlen(source));\r
\r
    // 2. strcpy() & strncpy() - String copying\r
    strcpy(dest1, source);\r
    printf("2. strcpy(dest1, \\"%s\\") → dest1 = \\"%s\\"\\n", source, dest1);\r
\r
    char boundedDest[6];\r
    strncpy(boundedDest, source, 5);\r
    boundedDest[5] = '\\0'; // Ensure null termination\r
    printf("   strncpy(boundedDest, \\"%s\\", 5) → boundedDest = \\"%s\\"\\n\\n", source, boundedDest);\r
\r
    // 3. strcat() & strncat() - String concatenation\r
    strcat(dest2, source);\r
    printf("3. strcat(dest2, \\"%s\\") → dest2 = \\"%s\\"\\n\\n", source, dest2);\r
\r
    // 4. strcmp() & strncmp() - Lexicographical comparison\r
    char s1[] = "Apple";\r
    char s2[] = "Banana";\r
    printf("4. strcmp(\\"%s\\", \\"%s\\") = %d (%s < %s)\\n", s1, s2, strcmp(s1, s2), s1, s2);\r
    printf("   strcmp(\\"%s\\", \\"%s\\") = %d (Identical Strings)\\n", s1, s1, strcmp(s1, s1));\r
    printf("   strncmp(\\"Barrack\\", \\"Barrackpore\\", 7) = %d (First 7 chars match!)\\n\\n", \r
           strncmp("Barrack", "Barrackpore", 7));\r
\r
    // 5. strchr() - Locate first occurrence of character\r
    char *charPtr = strchr(searchTarget, 'P');\r
    if (charPtr != NULL) {\r
        printf("5. strchr('%c') found at offset %td: \\"%s\\"\\n", 'P', charPtr - searchTarget, charPtr);\r
    }\r
\r
    // 6. strstr() - Locate substring\r
    char *subPtr = strstr(searchTarget, "Barrackpore");\r
    if (subPtr != NULL) {\r
        printf("6. strstr(\\"Barrackpore\\") found at offset %td: \\"%s\\"\\n", subPtr - searchTarget, subPtr);\r
    }\r
\r
    return 0;\r
}\r
`,f=[{question:"What does `strlen(str)` return and does it count the null terminator `'\\0'`?",shortAnswer:"`strlen()` returns the number of visible characters (type `size_t`) excluding the null terminator.",explanation:'For example, `strlen("Hello")` returns 5, even though the string occupies 6 bytes in memory.',hint:"Counts up to, but not including, '\\0'.",level:"basic"},{question:"What is the key danger of `strcpy(dest, src)`?",shortAnswer:"If `src` is longer than the allocated capacity of `dest`, it causes a buffer overflow.",explanation:"`strcpy()` does not check the destination buffer size and blindly copies characters until it finds `\\0`.",hint:"No bounds checking on destination buffer.",level:"basic"},{question:"How does `strncpy(dest, src, n)` behave if `src` is longer than or equal to `n`?",shortAnswer:"`strncpy()` does NOT append a null terminator `'\\0'` to `dest`!",explanation:"The programmer must explicitly ensure null-termination: `dest[n - 1] = '\\0';`.",hint:"Must manually set dest[n - 1] = '\\0'.",level:"intermediate",codeExample:`strncpy(dest, src, sizeof(dest) - 1);
dest[sizeof(dest) - 1] = '\\0';`},{question:"What does `strcat(dest, src)` do and what must be guaranteed about `dest`?",shortAnswer:"Appends `src` to the end of `dest`. `dest` must have enough extra allocated memory to hold both strings.",explanation:"`strcat` overwrites the original null terminator of `dest` and appends `src` followed by a new `\\0`.",hint:"Concatenates src onto dest.",level:"basic"},{question:"What do the return values of `strcmp(s1, s2)` mean?",shortAnswer:"< 0 if s1 is lexicographically less; 0 if equal; > 0 if s1 is greater.",explanation:'Compares ASCII codes character-by-character: `strcmp("Apple", "Banana")` returns negative (< 0).',hint:"0 means exact match.",level:"basic"},{question:"What is the difference between `strcmp()` and `strncmp()`?",shortAnswer:"`strncmp(s1, s2, n)` compares at most the first `n` characters.",explanation:'Useful for checking prefix matching, such as verifying if a command starts with "QUIT".',hint:"Bounded comparison up to n characters.",level:"basic"},{question:"What does `strchr(str, ch)` return if character `ch` is found vs not found?",shortAnswer:"Returns a pointer to the first occurrence of `ch` in `str`, or `NULL` if not found.",explanation:"Allows pointer arithmetic offset calculation: `index = strchr(str, ch) - str;`.",hint:"Pointer to first character occurrence or NULL.",level:"intermediate"},{question:"What does `strrchr(str, ch)` do differently from `strchr()`?",shortAnswer:"Locates the LAST (rightmost) occurrence of character `ch` in `str`.",explanation:"Useful for extracting file extensions by searching for the last '.' character.",hint:"Reverse/Rightmost character search.",level:"intermediate",codeExample:"char *ext = strrchr(filename, '.');"},{question:"What does `strstr(haystack, needle)` return?",shortAnswer:"Returns a pointer to the first occurrence of substring `needle` within `haystack`, or `NULL`.",explanation:"If `needle` is found, returns a pointer to the beginning of the substring within `haystack`.",hint:"Substring search pointer or NULL.",level:"intermediate"},{question:"What does `strtok(str, delim)` do and why is it not thread-safe?",shortAnswer:"Splits a string into tokens using delimiters; unsafe because it maintains internal static state across calls.",explanation:'Subsequent calls pass `NULL` as the first parameter: `strtok(NULL, ",")`. It modifies the source string in-place by writing `\\0`.',hint:"String tokenizer using internal static pointer.",level:"advanced",codeExample:`char *token = strtok(str, ", ");
while (token != NULL) {
    printf("%s\\n", token);
    token = strtok(NULL, ", ");
}`},{question:"What is the thread-safe POSIX replacement for `strtok()`?",shortAnswer:"`strtok_r()` (which uses a user-supplied context pointer `char **saveptr`).",explanation:"Avoids global static state, making it reentrant and safe for multi-threaded applications.",hint:"strtok_r with saveptr.",level:"advanced"},{question:"What is the difference between `memcpy()` and `strcpy()`?",shortAnswer:"`strcpy` stops at `\\0`; `memcpy` copies exact `n` bytes regardless of null characters.",explanation:"`memcpy(dest, src, n)` works on raw binary memory buffers, structs, and arrays of any type.",hint:"String-aware vs raw byte block copy.",level:"intermediate"},{question:"What is the difference between `memcpy()` and `memmove()`?",shortAnswer:"`memmove()` safely handles overlapping source and destination memory regions; `memcpy()` does not.",explanation:"If `src` and `dest` overlap, `memcpy` causes undefined behavior, whereas `memmove` copies via a temporary buffer.",hint:"memmove handles overlapping memory.",level:"advanced"},{question:"What does `memset(ptr, value, num)` do in C?",shortAnswer:"Fills the first `num` bytes of memory pointed by `ptr` with the specified byte `value`.",explanation:"Commonly used to zero-out buffers: `memset(buffer, 0, sizeof(buffer));`.",hint:"Fills memory with constant byte.",level:"basic",codeExample:"memset(buffer, 0, sizeof(buffer));"},{question:"What does `memcmp(p1, p2, n)` do?",shortAnswer:"Compares the first `n` raw bytes of two memory blocks.",explanation:"Returns 0 if all `n` bytes match, negative if p1 < p2, positive if p1 > p2.",hint:"Binary byte-by-byte comparison.",level:"intermediate"},{question:"What does `strspn(s1, s2)` return?",shortAnswer:"The length of the initial segment of `s1` consisting entirely of characters in `s2`.",explanation:"Used to count leading valid characters or skip whitespace.",hint:"Span of characters in accept set.",level:"advanced"},{question:"What does `strcspn(s1, s2)` return?",shortAnswer:"The length of the initial segment of `s1` consisting entirely of characters NOT in `s2`.",explanation:'Frequently used to find the index of the first delimiter: `idx = strcspn(str, "\\n\\r");`.',hint:"Complement span: index of first matching character.",level:"advanced"},{question:"What does `strdup(str)` do in POSIX / C23?",shortAnswer:"Allocates heap memory via `malloc()` and duplicates the string `str` into it.",explanation:"The returned pointer must eventually be deallocated by calling `free()`.",hint:"Heap string duplicate.",level:"intermediate",codeExample:`char *copy = strdup(original);
// ...
free(copy);`},{question:"Why should `strcat()` in a loop to build a string be avoided for large texts?",shortAnswer:"Schlemiel the Painter's Algorithm: `strcat` scans the destination from start to find `\\0` on every call, leading to O(N^2) quadratic time.",explanation:"Keep a tail pointer to append in O(1) time instead.",hint:"Repeated scanning of destination causes O(N^2) slowdown.",level:"advanced"},{question:"What is the return type of `strlen()`?",shortAnswer:"`size_t` (an unsigned integer type capable of representing any object size).",explanation:"Defined in `<stddef.h>` and `<string.h>`.",hint:"size_t unsigned integer.",level:"basic"},{question:"What happens if you pass `NULL` as an argument to `strlen(NULL)`?",shortAnswer:"Segmentation Fault / Undefined Behavior.",explanation:"Standard library string functions do not check for NULL pointers.",hint:"Passing NULL to strlen crashes immediately.",level:"basic"},{question:"What does `strncat(dest, src, n)` do regarding the null terminator?",shortAnswer:"It appends at most `n` characters from `src` AND always appends a terminating `\\0`.",explanation:"Unlike `strncpy`, `strncat` guarantees null-termination, writing up to `n + 1` bytes into `dest`.",hint:"Always appends null terminator.",level:"intermediate"},{question:"What is the case-insensitive version of `strcmp()` in POSIX systems?",shortAnswer:"`strcasecmp(s1, s2)` or `_stricmp(s1, s2)` on Windows MSVC.",explanation:"Compares strings ignoring uppercase/lowercase differences.",hint:"strcasecmp / _stricmp.",level:"intermediate"},{question:"What does `strpbrk(s1, s2)` do?",shortAnswer:"Locates the first occurrence in `s1` of ANY character from string `s2`.",explanation:"Returns a pointer to that character in `s1`, or `NULL`.",hint:"Pointer to first matching character from set.",level:"advanced"},{question:"Why is `snprintf()` safer than `strcpy()` and `strcat()`?",shortAnswer:"It enforces explicit buffer size limits and handles multi-type formatting atomically with guaranteed null termination.",explanation:'`snprintf(buf, sizeof(buf), "%s%s", s1, s2)` prevents all buffer overflow vulnerabilities.',hint:"Bounded formatting engine.",level:"basic"}],g=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_006: Strings & Character Array Handling\r
TOPIC 2: Standard Library Functions (<string.h>)\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ESSENTIAL <STRING.H> FUNCTIONS QUICK REFERENCE\r
--------------------------------------------------------------------------------\r
Function          Signature / Description\r
--------------------------------------------------------------------------------\r
strlen(s)         Returns visible character count up to '\\0' (type size_t).\r
strcpy(d, s)      Copies string s into d (Warning: No bounds check!).\r
strncpy(d, s, n)  Copies max n chars (Warning: May NOT append '\\0'!).\r
strcat(d, s)      Appends string s to end of d.\r
strncat(d, s, n)  Appends max n chars and ALWAYS appends '\\0'.\r
strcmp(s1, s2)    Lexicographical comparison (<0: s1<s2, 0: s1==s2, >0: s1>s2).\r
strncmp(s1, s2, n)Compares first n characters.\r
strchr(s, c)      Finds FIRST occurrence of char c; returns pointer or NULL.\r
strrchr(s, c)     Finds LAST occurrence of char c; returns pointer or NULL.\r
strstr(h, n)      Finds FIRST occurrence of substring n in h; returns pointer or NULL.\r
strtok(s, delim)  Tokenizes string in-place (Modifies source string with '\\0').\r
\r
2. MEMORY BYTE FUNCTIONS (<STRING.H>)\r
--------------------------------------------------------------------------------\r
memset(ptr, val, n) : Fills n bytes with constant value (e.g. 0).\r
memcpy(d, s, n)     : Copies n raw bytes (No overlap allowed).\r
memmove(d, s, n)    : Copies n raw bytes (Handles overlapping memory safely).\r
memcmp(p1, p2, n)   : Binary comparison of two n-byte buffers.\r
\r
3. GOLDEN RULES FOR STRING SAFETY\r
--------------------------------------------------------------------------------\r
[✓] Always ensure destination buffer has at least (strlen(src) + 1) bytes.\r
[✓] When using \`strncpy()\`, always write \`dest[sizeof(dest) - 1] = '\\0';\`.\r
[✓] Use \`strcmp(s1, s2) == 0\` for string equality, never \`s1 == s2\`.\r
================================================================================\r
`;function y(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_006 · Topic 2"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Standard Library Utilities"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Standard String Library Functions (<string.h>)"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master the complete standard C string manipulation header: ",e.jsx("code",{children:"strlen"}),", ",e.jsx("code",{children:"strcpy"}),"/",e.jsx("code",{children:"strncpy"}),", ",e.jsx("code",{children:"strcat"}),"/",e.jsx("code",{children:"strncat"}),", ",e.jsx("code",{children:"strcmp"}),"/",e.jsx("code",{children:"strncmp"}),", ",e.jsx("code",{children:"strchr"}),", and ",e.jsx("code",{children:"strstr"})," with pointer return semantics."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Standard Toolbag for Text"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["When ",e.jsx("strong",{children:"Tuhina"})," and ",e.jsx("strong",{children:"Swadeep"})," were building a student record search tool, they wrote manual while loops to measure word lengths, copy names, and search substrings."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Sukanta Hui"})," introduced the C standard library ",e.jsx("code",{children:"<string.h>"}),": ",e.jsx("em",{children:'"These routines are written in highly optimized assembly by compiler engineers to utilize SIMD CPU vector registers (AVX/SSE). Knowing their exact behavior, pointer return types, and buffer safety boundaries is essential for every systems programmer!"'})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: <string.h> Core Function Operations"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("text",{x:"460",y:"25",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"Standard <string.h> Pipeline: Copying, Concatenating, Comparing & Substring Search"}),e.jsxs("g",{transform:"translate(40, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"190",height:"90",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"95",y:"28",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"strcpy(dest, src)"}),e.jsx("text",{x:"95",y:"52",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs",children:'"Hello" → dest'}),e.jsx("text",{x:"95",y:"72",textAnchor:"middle",fill:"#94a3b8",className:"text-[10px]",children:"Overwrites dest with src + '\\0'"})]}),e.jsxs("g",{transform:"translate(260, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"190",height:"90",rx:"8",fill:"#1e293b",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"95",y:"28",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-sm",children:"strcat(dest, src)"}),e.jsx("text",{x:"95",y:"52",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs",children:'"Hi" + "World" → "HiWorld"'}),e.jsx("text",{x:"95",y:"72",textAnchor:"middle",fill:"#94a3b8",className:"text-[10px]",children:"Appends src at dest's '\\0'"})]}),e.jsxs("g",{transform:"translate(480, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"190",height:"90",rx:"8",fill:"#1e293b",stroke:"#34d399",strokeWidth:"1.5"}),e.jsx("text",{x:"95",y:"28",textAnchor:"middle",fill:"#34d399",className:"font-bold text-sm",children:"strcmp(s1, s2)"}),e.jsx("text",{x:"95",y:"52",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs",children:"ASCII Difference"}),e.jsx("text",{x:"95",y:"72",textAnchor:"middle",fill:"#94a3b8",className:"text-[10px]",children:"0: Match | <0: s1<s2 | >0: s1>s2"})]}),e.jsxs("g",{transform:"translate(700, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"90",rx:"8",fill:"#1e293b",stroke:"#f472b6",strokeWidth:"1.5"}),e.jsx("text",{x:"90",y:"28",textAnchor:"middle",fill:"#f472b6",className:"font-bold text-sm",children:"strstr(haystack, needle)"}),e.jsx("text",{x:"90",y:"52",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs",children:"Substring Search"}),e.jsx("text",{x:"90",y:"72",textAnchor:"middle",fill:"#94a3b8",className:"text-[10px]",children:"Returns char* pointer or NULL"})]}),e.jsx("rect",{x:"40",y:"170",width:"840",height:"80",rx:"8",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"460",y:"200",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-mono font-bold",children:"⚡ Bound Protection: Always prefer strncpy(), strncat(), strncmp() & snprintf()!"}),e.jsx("text",{x:"460",y:"225",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px]",children:"Remember: strncpy does NOT append '\\0' if source length exceeds n! Always manually assign dest[n-1] = '\\0'."})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Function Signatures & Return Types"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs md:text-sm text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300 uppercase text-[11px] font-bold",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Function Signature"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Return Type"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Operation"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Safety Caveat"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300 bg-slate-900/60",children:[e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"size_t strlen(const char *s)"}),e.jsx("td",{className:"p-3 font-mono",children:"size_t"}),e.jsx("td",{className:"p-3",children:"Counts characters up to '\\0'"}),e.jsx("td",{className:"p-3 text-rose-300",children:"Passing NULL crashes immediately"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"char *strcpy(char *d, const char *s)"}),e.jsx("td",{className:"p-3 font-mono",children:"char* (dest)"}),e.jsx("td",{className:"p-3",children:"Copies string s into d"}),e.jsx("td",{className:"p-3 text-rose-300",children:"No bounds check on destination"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"char *strcat(char *d, const char *s)"}),e.jsx("td",{className:"p-3 font-mono",children:"char* (dest)"}),e.jsx("td",{className:"p-3",children:"Appends string s to d"}),e.jsx("td",{className:"p-3 text-rose-300",children:"Dest must have adequate pre-allocated space"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"int strcmp(const char *s1, const char *s2)"}),e.jsx("td",{className:"p-3 font-mono",children:"int"}),e.jsx("td",{className:"p-3",children:"Lexicographical comparison"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Returns 0 on match (not boolean true)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"char *strstr(const char *h, const char *n)"}),e.jsx("td",{className:"p-3 font-mono",children:"char*"}),e.jsx("td",{className:"p-3",children:"Locates substring n in h"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Returns NULL if substring not found"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: <string.h> Functions Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"StringHLibraryDemo.c"}),") demonstrates measuring lengths, copying, concatenating, comparing, and locating characters and substrings using standard header routines."]}),e.jsx(t,{fileModule:u,title:"StringHLibraryDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 Standard String Library (<string.h>) Functions
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

1. strlen("Barrackpore") = 11 characters

2. strcpy(dest1, "Barrackpore") → dest1 = "Barrackpore"
   strncpy(boundedDest, "Barrackpore", 5) → boundedDest = "Barra"

3. strcat(dest2, "Barrackpore") → dest2 = "Coder & AccoTax, Barrackpore"

4. strcmp("Apple", "Banana") = -1 (Apple < Banana)
   strcmp("Apple", "Apple") = 0 (Identical Strings)
   strncmp("Barrack", "Barrackpore", 7) = 0 (First 7 chars match!)

5. strchr('P') found at offset 10: "Programming in Barrackpore, West Bengal"
6. strstr("Barrackpore") found at offset 25: "Barrackpore, West Bengal"`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:[e.jsx("code",{children:"strncpy()"})," Missing Null Terminator:"]})," If source length >= ",e.jsx("code",{children:"n"}),", ",e.jsx("code",{children:"strncpy()"})," will NOT append ",e.jsx("code",{children:"'\\0'"}),"! Always manually set ",e.jsx("code",{children:"dest[n - 1] = '\\0';"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Assuming ",e.jsx("code",{children:"strcmp()"})," Returns Boolean True on Match:"]})," ",e.jsx("code",{children:"strcmp"})," returns ",e.jsx("strong",{children:"0"})," when strings are equal! Writing ",e.jsx("code",{children:"if (strcmp(a, b))"})," treats equal strings as FALSE! Always write ",e.jsx("code",{children:"if (strcmp(a, b) == 0)"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Calling ",e.jsx("code",{children:"strcat()"})," Without Destination Capacity:"]})," If ",e.jsx("code",{children:"dest"})," has only 10 bytes and currently holds 8 characters, calling ",e.jsx("code",{children:'strcat(dest, "World")'})," causes a stack buffer overflow."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["How can you calculate the exact zero-based integer index of a found substring in ",e.jsx("code",{children:"haystack"})," using pointer subtraction?",e.jsxs("em",{children:["(Hint: ",e.jsx("code",{children:"int index = strstr(haystack, needle) - haystack;"}),"!)"]})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_006 Topic 2 FAQs: <string.h> Utilities",questions:f})}),e.jsx("section",{children:e.jsx(n,{content:g,title:"Module 002_006 Topic 2 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 2 Note",downloadFileName:"module_002_006_topic2_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Always verify the return value of strchr() and strstr() against NULL before attempting to dereference the pointer! If a search target does not exist, dereferencing NULL causes a segmentation fault. — Sukanta Hui"})})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`#include <stdio.h>\r
\r
/**\r
 * CustomStringAlgorithmsDemo.c\r
 * Custom manual implementations of string manipulation algorithms\r
 * without relying on <string.h>: custom_strlen, custom_strcpy, in-place reverse,\r
 * palindrome verification, to_uppercase, and vowel/consonant counter.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
// 1. Custom strlen\r
int my_strlen(const char *str) {\r
    int length = 0;\r
    while (*str != '\\0') {\r
        length++;\r
        str++;\r
    }\r
    return length;\r
}\r
\r
// 2. Custom strcpy\r
void my_strcpy(char *dest, const char *src) {\r
    while (*src != '\\0') {\r
        *dest = *src;\r
        dest++;\r
        src++;\r
    }\r
    *dest = '\\0'; // Append terminating null character\r
}\r
\r
// 3. In-place string reversal\r
void my_reverse(char *str) {\r
    int i = 0;\r
    int j = my_strlen(str) - 1;\r
    while (i < j) {\r
        char temp = str[i];\r
        str[i] = str[j];\r
        str[j] = temp;\r
        i++;\r
        j--;\r
    }\r
}\r
\r
// 4. Palindrome check\r
int my_is_palindrome(const char *str) {\r
    int i = 0;\r
    int j = my_strlen(str) - 1;\r
    while (i < j) {\r
        if (str[i] != str[j]) {\r
            return 0; // Not a palindrome\r
        }\r
        i++;\r
        j--;\r
    }\r
    return 1; // Is palindrome\r
}\r
\r
// 5. In-place uppercase conversion\r
void my_to_uppercase(char *str) {\r
    for (int i = 0; str[i] != '\\0'; i++) {\r
        if (str[i] >= 'a' && str[i] <= 'z') {\r
            str[i] = str[i] - 32; // Offset to uppercase\r
        }\r
    }\r
}\r
\r
int main(void) {\r
    char original[] = "Madam";\r
    char palindromeCandidate[] = "radar";\r
    char buffer[50];\r
    char textToReverse[] = "Barrackpore";\r
\r
    printf("====================================================\\n");\r
    printf(" Custom String Manipulation Algorithms (No string.h)\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    // 1. Length\r
    printf("1. my_strlen(\\"%s\\") = %d\\n\\n", textToReverse, my_strlen(textToReverse));\r
\r
    // 2. Copy\r
    my_strcpy(buffer, textToReverse);\r
    printf("2. my_strcpy(buffer, \\"%s\\") → buffer = \\"%s\\"\\n\\n", textToReverse, buffer);\r
\r
    // 3. Reverse\r
    my_reverse(buffer);\r
    printf("3. my_reverse() on \\"%s\\" → \\"%s\\"\\n\\n", textToReverse, buffer);\r
\r
    // 4. Palindrome\r
    printf("4. Palindrome Tests:\\n");\r
    printf("   • Is \\"%s\\" a palindrome? %s\\n", \r
           original, my_is_palindrome(original) ? "YES (Palindrome)" : "NO (Case Mismatch)");\r
    printf("   • Is \\"%s\\" a palindrome? %s\\n\\n", \r
           palindromeCandidate, my_is_palindrome(palindromeCandidate) ? "YES (Palindrome)" : "NO");\r
\r
    // 5. Uppercase conversion\r
    char city[] = "shyamnagar";\r
    printf("5. Lowercase string : \\"%s\\"\\n", city);\r
    my_to_uppercase(city);\r
    printf("   my_to_uppercase() : \\"%s\\"\\n", city);\r
\r
    return 0;\r
}\r
`,w=[{question:"How is `my_strlen` implemented using pointer traversal in C?",shortAnswer:"Loop `while (*str != '\\0') { count++; str++; }` until the null terminator is hit.",explanation:"Dereferencing the pointer tests the current character. It returns the accumulated count in O(n) time.",hint:"Pointer increment until dereferenced value is '\\0'.",level:"basic",codeExample:`int my_strlen(const char *s) {
    int len = 0;
    while (*s++) len++;
    return len;
}`},{question:"How is `my_strcpy` implemented concisely using pointer assignment in a while loop?",shortAnswer:"`while ((*dest++ = *src++));`",explanation:"Assigns character, tests if the assigned character is non-zero, then increments both pointers until `\\0` is copied.",hint:"Classic K&R C idiom: `while ((*d++ = *s++));`.",level:"intermediate",codeExample:`void my_strcpy(char *d, const char *s) {
    while ((*d++ = *s++));
}`},{question:"How do you reverse a string in-place in C without extra memory?",shortAnswer:"Initialize two pointers `i = 0` and `j = len - 1`. Swap `str[i]` and `str[j]` while incrementing `i` and decrementing `j`.",explanation:"Runs in O(n/2) = O(n) time and O(1) auxiliary space.",hint:"Two-pointer swap moving towards center.",level:"basic"},{question:"What is the algorithmic condition for a string to be a palindrome?",shortAnswer:'The string reads the exact same forwards and backwards (e.g. "radar", "level").',explanation:"For all i from 0 to len / 2: `str[i] == str[len - 1 - i]`.",hint:"Symmetric character equality from both ends.",level:"basic"},{question:'Why does "Madam" fail a case-sensitive palindrome check in C?',shortAnswer:"Because 'M' (ASCII 77) is not equal to 'm' (ASCII 109).",explanation:"A case-insensitive check must normalize both characters using `tolower()` or `toupper()` before comparing.",hint:"ASCII 77 != ASCII 109.",level:"basic"},{question:"How do you convert a string to uppercase in-place in C?",shortAnswer:"If `str[i] >= 'a' && str[i] <= 'z'`, subtract 32: `str[i] -= 32;`.",explanation:"In ASCII, lowercase characters start at 97 ('a') and uppercase at 65 ('A'). The difference is 32.",hint:"Subtract 32 from lowercase letters.",level:"basic"},{question:"How do you convert a string to lowercase in-place in C?",shortAnswer:"If `str[i] >= 'A' && str[i] <= 'Z'`, add 32: `str[i] += 32;`.",explanation:"Adding 32 transforms 'A' (65) into 'a' (97).",hint:"Add 32 to uppercase letters.",level:"basic"},{question:"How do you count the total vowels, consonants, digits, and spaces in a string?",shortAnswer:"Iterate through the string and use a `switch` or `if-else` ladder to classify each character.",explanation:"Check for 'a','e','i','o','u' (case-insensitive), isdigit(), and isspace().",hint:"Character classification loop.",level:"basic"},{question:"How do you remove all whitespace characters from a string in-place in O(n)?",shortAnswer:"Use two pointers (read pointer `j` and write pointer `i`).",explanation:"If `str[j] != ' '`, assign `str[i++] = str[j]`. Finally, append `str[i] = '\\0'`. Runs in single pass.",hint:"Two-pointer write filter.",level:"intermediate",codeExample:`int i = 0;
for (int j = 0; str[j] != '\\0'; j++) {
    if (str[j] != ' ') str[i++] = str[j];
}
str[i] = '\\0';`},{question:'How do you check if two strings are Anagrams (e.g. "listen" and "silent")?',shortAnswer:"Count character frequencies using an array of 26 (or 256) integers.",explanation:"Increment counts for string 1 and decrement for string 2. If all frequency counts are 0, they are anagrams.",hint:"Frequency count table of 256 bytes.",level:"intermediate"},{question:"How do you count the total number of words in a sentence string?",shortAnswer:"Count transitions from space to non-space characters using a boolean `inWord` flag.",explanation:"Handles multiple consecutive spaces and leading/trailing spaces accurately.",hint:"State flag tracking word boundaries.",level:"intermediate"},{question:"How do you implement custom `my_strcmp`?",shortAnswer:"Compare `*s1` and `*s2`; if different or `\\0` reached, return `(unsigned char)*s1 - (unsigned char)*s2`.",explanation:"Advance pointers while `*s1 && (*s1 == *s2)`.",hint:"Difference between first mismatching unsigned char.",level:"intermediate",codeExample:`int my_strcmp(const char *s1, const char *s2) {
    while (*s1 && (*s1 == *s2)) { s1++; s2++; }
    return *(unsigned char*)s1 - *(unsigned char*)s2;
}`},{question:"How do you implement custom `my_strcat`?",shortAnswer:"Advance pointer to destination's `\\0`, then copy source characters and append new `\\0`.",explanation:"Find tail with `while (*d) d++;`, then `while ((*d++ = *s++));`.",hint:"Find '\\0' in dest, then copy src.",level:"intermediate"},{question:"How do you reverse individual words in a sentence while keeping word order intact?",shortAnswer:"Reverse each word individually by finding space boundaries, then reverse the words in place.",explanation:"Track word start and end indices and apply standard two-pointer in-place reversal on each word segment.",hint:"Segmented word-by-word reversal.",level:"intermediate"},{question:'How do you reverse the entire sentence order (e.g. "I love C" -> "C love I")?',shortAnswer:'Step 1: Reverse the entire string ("C evol I"); Step 2: Reverse each individual word ("C love I").',explanation:"Two-step reversal yields the reversed word sentence in O(n) time and O(1) space.",hint:"Reverse entire string, then reverse individual words.",level:"advanced"},{question:"How do you implement custom `my_strstr` substring search in C?",shortAnswer:"Nested loop comparing substring characters against haystack starting from each index.",explanation:"For each position in haystack, verify if subsequent characters match needle until needle's `\\0`.",hint:"Brute force substring matching in O(N * M).",level:"intermediate",codeExample:`char* my_strstr(const char *h, const char *n) {
    if (!*n) return (char*)h;
    for (; *h; h++) {
        const char *h_p = h, *n_p = n;
        while (*h_p && *n_p && (*h_p == *n_p)) { h_p++; n_p++; }
        if (!*n_p) return (char*)h;
    }
    return NULL;
}`},{question:"How do you convert an integer to a string (custom `itoa`) in pure C?",shortAnswer:"Extract digits using `% 10`, store characters in reverse, and finally reverse the string buffer.",explanation:"Handle negative numbers with a sign flag, and zero explicitly.",hint:"Modulo 10 digit extraction + reverse buffer.",level:"intermediate"},{question:"How do you convert a string of digits to an integer (custom `atoi`) in pure C?",shortAnswer:"Iterate characters: `result = result * 10 + (str[i] - '0');`.",explanation:"Subtracting `'0'` converts ASCII digit char to numeric int. Handles optional leading '-' sign.",hint:"`res = res * 10 + (c - '0')`.",level:"basic",codeExample:`int my_atoi(const char *s) {
    int res = 0, sign = 1;
    if (*s == '-') { sign = -1; s++; }
    while (*s >= '0' && *s <= '9') { res = res * 10 + (*s++ - '0'); }
    return res * sign;
}`},{question:"How do you find the first non-repeating character in a string in O(n) time?",shortAnswer:"Count frequencies in a 256-integer array in pass 1; in pass 2, return the first character with count == 1.",explanation:"Two linear passes take O(n) time and O(1) space.",hint:"256-element frequency lookup in two passes.",level:"intermediate"},{question:'How do you compress repeated characters in a string (e.g. "aaabbc" -> "a3b2c1")?',shortAnswer:"Run-length encoding (RLE): Count consecutive matching characters and write character + count.",explanation:"Iterate while next char matches current, incrementing count.",hint:"Run-length encoding (RLE).",level:"intermediate"},{question:"How do you check if a string contains only digits in C?",shortAnswer:"Loop through all characters; if any character is `< '0'` or `> '9'`, return 0.",explanation:"If loop completes to `\\0`, return 1.",hint:"Validate each character in range ['0'..'9'].",level:"basic"},{question:"How do you toggle the case of every character in a string (uppercase to lowercase and vice-versa)?",shortAnswer:"If uppercase add 32; if lowercase subtract 32; or use bitwise XOR with 32 (`c ^ 32`).",explanation:"In ASCII, the 6th bit (value 32) toggles case. `c ^ 32` flips 'A' to 'a' and 'a' to 'A'.",hint:"Bitwise XOR with 32 (0x20).",level:"advanced"},{question:"How do you replace all occurrences of a character `oldChar` with `newChar` in a string?",shortAnswer:"Loop through string; if `str[i] == oldChar`, assign `str[i] = newChar`.",explanation:"Modifies characters in-place in O(n) time.",hint:"Single-pass character replacement.",level:"basic"},{question:"Why is manual pointer traversal often faster than index subscripting `str[i]` in tight loops on older compilers?",shortAnswer:"Pointer traversal uses auto-increment instructions without computing `base + i * sizeof(char)` every step.",explanation:"Modern optimizers optimize both equally, but pointer traversal remains standard C idiom.",hint:"Single pointer increment vs base+offset calculation.",level:"advanced"},{question:"What is the danger of writing custom string manipulation functions without handling `\\0` carefully?",shortAnswer:"Missing the terminating `\\0` causes all downstream string functions to read out-of-bounds memory.",explanation:"Always explicitly set `dest[i] = '\\0'` at the conclusion of every string generating function.",hint:"Never forget the final '\\0' assignment.",level:"basic"}],j=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_006: Strings & Character Array Handling\r
TOPIC 3: Custom String Manipulation Algorithms (Without <string.h>)\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE ALGORITHMIC IMPLEMENTATIONS\r
--------------------------------------------------------------------------------\r
- Custom strlen:\r
    int my_strlen(const char *s) {\r
        int len = 0;\r
        while (*s++) len++;\r
        return len;\r
    }\r
\r
- Custom strcpy:\r
    void my_strcpy(char *d, const char *s) {\r
        while ((*d++ = *s++));\r
    }\r
\r
- In-Place Reverse:\r
    void my_reverse(char *s) {\r
        int i = 0, j = my_strlen(s) - 1;\r
        while (i < j) {\r
            char t = s[i]; s[i] = s[j]; s[j] = t;\r
            i++; j--;\r
        }\r
    }\r
\r
- Palindrome Check:\r
    int my_is_palindrome(const char *s) {\r
        int i = 0, j = my_strlen(s) - 1;\r
        while (i < j) {\r
            if (s[i] != s[j]) return 0;\r
            i++; j--;\r
        }\r
        return 1;\r
    }\r
\r
2. CASE CONVERSION & ASCII ARITHMETIC\r
--------------------------------------------------------------------------------\r
- Lowercase to Uppercase : \`c = c - 32;\`   (or \`c - ('a' - 'A')\`)\r
- Uppercase to Lowercase : \`c = c + 32;\`   (or \`c + ('a' - 'A')\`)\r
- Toggle Case Bitwise    : \`c = c ^ 32;\`   (or \`c ^ 0x20\`)\r
- Char to Int Digit      : \`digit = c - '0';\`\r
- Int to Char Digit      : \`c = digit + '0';\`\r
\r
3. SUMMARY CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Always append '\\0' to the destination after any custom copying/filtering.\r
[✓] In two-pointer algorithms, iterate while \`i < j\` to stop at midpoint.\r
[✓] Use unsigned char when doing arithmetic difference calculations.\r
================================================================================\r
`;function v(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_006 · Topic 3"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Pure C Algorithms"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Custom String Manipulation Algorithms (Without <string.h>)"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Re-engineer fundamental string algorithms from first principles. Implement pointer-based ",e.jsx("code",{children:"my_strlen"}),", ",e.jsx("code",{children:"my_strcpy"}),", in-place string reversal, palindrome detection, and ASCII case conversion routines without third-party library dependencies."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Magic Behind the Black Box"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Sukanta Hui"})," often asks advanced students: ",e.jsx("em",{children:'"If you are programming an aerospace microcontroller or an embedded medical device with no standard library available, how do you measure, copy, reverse, and compare strings?"'})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"⚙️ Pure Pointer Mechanics"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["Every string function is simply a loop that traverses characters until ",e.jsx("code",{children:"*ptr == '\\0'"}),". Understanding how to build custom string engines gives you total freedom in embedded firmware, custom game engines, and OS kernel development where standard libraries cannot be linked!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: In-Place String Reversal Algorithm"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("text",{x:"460",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"In-Place String Reversal: Two Pointers i and j Swapping Towards Center"}),e.jsxs("g",{transform:"translate(60, 60)",children:[e.jsx("text",{x:"0",y:"20",fill:"#f59e0b",className:"text-xs font-bold",children:"Step 1: Swap str[0] ('B') and str[10] ('e')"}),e.jsx("rect",{x:"0",y:"30",width:"45",height:"40",rx:"6",fill:"#e11d48"}),e.jsx("text",{x:"22",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm font-mono",children:"'e'"}),e.jsx("rect",{x:"50",y:"30",width:"160",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"130",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"font-mono text-xs",children:"arrackpor"}),e.jsx("rect",{x:"215",y:"30",width:"45",height:"40",rx:"6",fill:"#38bdf8"}),e.jsx("text",{x:"237",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm font-mono",children:"'B'"})]}),e.jsxs("g",{transform:"translate(420, 60)",children:[e.jsx("text",{x:"0",y:"20",fill:"#f59e0b",className:"text-xs font-bold",children:"Step 2: Advance i++, Decrement j-- → Swap 'a' and 'r'"}),e.jsx("rect",{x:"0",y:"30",width:"40",height:"40",rx:"6",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"20",y:"55",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs",children:"'e'"}),e.jsx("rect",{x:"45",y:"30",width:"45",height:"40",rx:"6",fill:"#e11d48"}),e.jsx("text",{x:"67",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm font-mono",children:"'r'"}),e.jsx("rect",{x:"95",y:"30",width:"80",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"135",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"font-mono text-xs",children:"rackp"}),e.jsx("rect",{x:"180",y:"30",width:"45",height:"40",rx:"6",fill:"#38bdf8"}),e.jsx("text",{x:"202",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm font-mono",children:"'a'"}),e.jsx("rect",{x:"230",y:"30",width:"40",height:"40",rx:"6",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"250",y:"55",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs",children:"'B'"})]}),e.jsx("rect",{x:"60",y:"160",width:"800",height:"60",rx:"8",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"460",y:"185",textAnchor:"middle",fill:"#10b981",className:"text-xs font-mono font-bold",children:"✓ Process terminates when i >= j at the middle character in O(N/2) = O(N) Time and O(1) Space!"}),e.jsx("text",{x:"460",y:"205",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px]",children:'Final Result: "eropkcarraB" (Reversed completely in place)'})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: The Classic K&R C Idiom"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"The 1-Line strcpy Loop"}),e.jsx("p",{className:"font-mono text-emerald-400 bg-slate-950 p-3 rounded-xl border border-slate-800",children:"while ((*dest++ = *src++));"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["1. ",e.jsx("code",{children:"*src"})," is copied into ",e.jsx("code",{children:"*dest"}),".",e.jsx("br",{}),"2. Both pointers are incremented to the next memory address.",e.jsx("br",{}),"3. The loop continues until the copied character is ",e.jsx("code",{children:"'\\0'"})," (evaluating to false / 0)."]})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"ASCII Case Conversion Arithmetic"}),e.jsxs("div",{className:"font-mono text-xs bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-sky-300",children:"// Lowercase to Uppercase:"}),e.jsx("p",{className:"text-emerald-400",children:"c = c - 32; // ('a' 97 - 32 = 'A' 65)"}),e.jsx("p",{className:"text-sky-300 pt-1",children:"// Uppercase to Lowercase:"}),e.jsx("p",{className:"text-emerald-400",children:"c = c + 32; // ('A' 65 + 32 = 'a' 97)"})]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Custom String Manipulation Engine Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"CustomStringAlgorithmsDemo.c"}),") demonstrates manual implementations of length counting, string copying, in-place reversal, palindrome checking, and uppercase conversion."]}),e.jsx(t,{fileModule:b,title:"CustomStringAlgorithmsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 Custom String Manipulation Algorithms (No string.h)
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

1. my_strlen("Barrackpore") = 11

2. my_strcpy(buffer, "Barrackpore") → buffer = "Barrackpore"

3. my_reverse() on "Barrackpore" → "eropkcarraB"

4. Palindrome Tests:
   • Is "Madam" a palindrome? NO (Case Mismatch)
   • Is "radar" a palindrome? YES (Palindrome)

5. Lowercase string : "shyamnagar"
   my_to_uppercase() : "SHYAMNAGAR"`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to Null-Terminate in Custom Functions:"})," When writing a function that generates or copies a string, always assign ",e.jsx("code",{children:"*dest = '\\0';"})," at the conclusion of the copy loop."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Case Sensitivity in Palindrome Checking:"}),' "Racecar" will fail a simple character equality check because ',e.jsx("code",{children:"'R' != 'r'"}),". Normalize both sides with ",e.jsx("code",{children:"tolower()"})," if case-insensitive matching is required."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Modifying Read-Only String Pointers:"})," Passing ",e.jsx("code",{children:'char *str = "text";'})," into ",e.jsx("code",{children:"my_reverse(str)"})," will crash with a Segmentation Fault because string literals reside in ",e.jsx("code",{children:".rodata"}),"."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["How can you reverse the order of words in a sentence (e.g., turning ",e.jsx("code",{children:'"I love C"'})," into ",e.jsx("code",{children:'"C love I"'}),") in $O(n)$ time using only in-place reversals?",e.jsx("em",{children:"(Hint: First reverse the entire sentence, then reverse each word individually!)"})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_006 Topic 3 FAQs: Custom String Manipulation",questions:w})}),e.jsx("section",{children:e.jsx(n,{content:j,title:"Module 002_006 Topic 3 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 3 Note",downloadFileName:"module_002_006_topic3_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Re-implementing standard library functions from scratch is the #1 way to build deep pointer intuition and master low-level memory mechanics! — Sukanta Hui"})})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),A=`#include <stdio.h>\r
#include <string.h>\r
\r
/**\r
 * ArrayOfStringsDemo.c\r
 * Demonstrates 2D character arrays (fixed-width) vs array of string pointers (ragged/jagged),\r
 * alphabetical string sorting using strcmp() and pointer swaps.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#define NUM_STUDENTS 5\r
#define MAX_NAME_LEN 30\r
\r
// 1. Alphabetical sorting of 2D fixed-width char array using strcpy\r
void sort2DStringArray(char names[NUM_STUDENTS][MAX_NAME_LEN], int count) {\r
    char temp[MAX_NAME_LEN];\r
    for (int i = 0; i < count - 1; i++) {\r
        for (int j = 0; j < count - 1 - i; j++) {\r
            if (strcmp(names[j], names[j + 1]) > 0) {\r
                // Swap whole string buffer\r
                strcpy(temp, names[j]);\r
                strcpy(names[j], names[j + 1]);\r
                strcpy(names[j + 1], temp);\r
            }\r
        }\r
    }\r
}\r
\r
// 2. High-performance alphabetical sorting of string pointers (O(1) pointer swap!)\r
void sortStringPointers(const char *names[], int count) {\r
    for (int i = 0; i < count - 1; i++) {\r
        for (int j = 0; j < count - 1 - i; j++) {\r
            if (strcmp(names[j], names[j + 1]) > 0) {\r
                // Swap 8-byte pointer addresses directly (Zero memory copying!)\r
                const char *temp = names[j];\r
                names[j] = names[j + 1];\r
                names[j + 1] = temp;\r
            }\r
        }\r
    }\r
}\r
\r
int main(void) {\r
    // A. 2D Fixed-width Array: 5 rows of 30 bytes = 150 contiguous bytes in RAM\r
    char studentList[NUM_STUDENTS][MAX_NAME_LEN] = {\r
        "Swadeep Mukherjee",\r
        "Tuhina Paul",\r
        "Abhronila Das",\r
        "Debangshu Roy",\r
        "Arindam Hui"\r
    };\r
\r
    // B. Array of Char Pointers: 5 pointers (40 bytes) pointing to string literals\r
    const char *cities[] = {\r
        "Shyamnagar",\r
        "Barrackpore",\r
        "Naihati",\r
        "Ichapur",\r
        "Kolkata"\r
    };\r
    int cityCount = sizeof(cities) / sizeof(cities[0]);\r
\r
    printf("====================================================\\n");\r
    printf(" Array of Strings: 2D Char Arrays vs Pointer Arrays\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    printf("1. Unsorted 2D Character Array:\\n");\r
    for (int i = 0; i < NUM_STUDENTS; i++) {\r
        printf("   [%d] %-20s (Address: %p, Stride: %zu B)\\n",\r
               i, studentList[i], (void*)studentList[i], sizeof(studentList[0]));\r
    }\r
    printf("\\n");\r
\r
    // Sort 2D array\r
    sort2DStringArray(studentList, NUM_STUDENTS);\r
    printf("2. Alphabetically Sorted 2D Student Array:\\n");\r
    for (int i = 0; i < NUM_STUDENTS; i++) {\r
        printf("   [%d] %s\\n", i + 1, studentList[i]);\r
    }\r
    printf("\\n");\r
\r
    // Sort Pointer Array\r
    printf("3. Array of String Pointers (Before Sort):\\n");\r
    for (int i = 0; i < cityCount; i++) {\r
        printf("   [%d] %-15s (Points to: %p in .rodata)\\n", i, cities[i], (void*)cities[i]);\r
    }\r
    printf("\\n");\r
\r
    sortStringPointers(cities, cityCount);\r
    printf("4. Alphabetically Sorted String Pointers (Lightning Fast O(1) Swaps):\\n");\r
    for (int i = 0; i < cityCount; i++) {\r
        printf("   [%d] %s\\n", i + 1, cities[i]);\r
    }\r
\r
    return 0;\r
}\r
`,N=[{question:"What are the two primary ways to represent a collection/array of strings in C?",shortAnswer:"1. 2D character array `char arr[M][N]`, and 2. Array of character pointers `char *arr[M]`.",explanation:"2D char arrays allocate fixed contiguous memory blocks; array of pointers stores memory addresses to variable-length strings.",hint:"2D char array vs Array of char pointers.",level:"basic"},{question:"What is the memory wastage drawback of using a 2D character array `char names[100][50]`?",shortAnswer:"Internal Fragmentation: Short strings waste unused trailing bytes in each 50-byte row slot.",explanation:"If a name is 'Roy' (4 bytes with `\\0`), 46 bytes in that row remain allocated and completely unused.",hint:"Fixed row size leads to internal memory fragmentation.",level:"intermediate"},{question:"What is a 'Ragged Array' (or Jagged Array) of strings in C?",shortAnswer:"An array of pointers `const char *arr[]` where each pointer points to a string of exact variable length.",explanation:"Saves memory by only allocating the exact number of bytes each string requires without fixed column padding.",hint:"Array of pointers pointing to variable-length strings.",level:"intermediate"},{question:"Why is sorting an array of string pointers `char *arr[]` significantly faster than sorting a 2D array `char arr[][50]`?",shortAnswer:"Sorting pointers swaps only 8-byte pointer addresses, whereas 2D arrays copy entire 50-byte string buffers.",explanation:"Swapping 8 bytes takes O(1) CPU instructions, whereas copying long strings using `strcpy()` requires O(N) memory moves.",hint:"Pointer swapping vs Buffer copying.",level:"advanced"},{question:"How do you access the 3rd character of the 2nd string in `char names[5][20]`?",shortAnswer:"`names[1][2]`.",explanation:"Zero-based indexing: 2nd string is row 1, 3rd character is column 2.",hint:"Row index 1, Col index 2.",level:"basic"},{question:"How do you pass a 2D array of strings to a function?",shortAnswer:"`void process(char names[][MAX_LEN], int count);`",explanation:"The second dimension `MAX_LEN` is mandatory so the compiler can compute row offsets.",hint:"Must specify column width MAX_LEN.",level:"basic"},{question:"How do you pass an array of string pointers to a function?",shortAnswer:"`void process(const char *names[], int count);` or `void process(const char **names, int count);`.",explanation:"An array of pointers decays into a double pointer (`char**`).",hint:"char *names[] or char **names.",level:"basic"},{question:"How do you perform a linear search for a target name in an array of strings in C?",shortAnswer:"Loop through strings and compare each using `strcmp(names[i], target) == 0`.",explanation:"If `strcmp` returns 0, the target string is found at index i.",hint:"strcmp inside loop.",level:"basic"},{question:"How do you perform Binary Search on a sorted array of strings?",shortAnswer:"Use standard binary search with `int cmp = strcmp(arr[mid], target);`.",explanation:"If `cmp == 0`, match found; if `cmp < 0`, `low = mid + 1`; if `cmp > 0`, `high = mid - 1`.",hint:"Binary search driven by strcmp.",level:"intermediate"},{question:"How do you sort an array of strings using `qsort()` from `<stdlib.h>`?",shortAnswer:"Pass a comparator that casts `const void *` to `const char **` and calls `strcmp` on dereferenced pointers.",explanation:"`qsort` passes pointers to the array elements. For `char *arr[]`, elements are `char*`, so comparator receives `char**`.",hint:"Cast to (const char**) in comparator.",level:"advanced",codeExample:`int cmpStrings(const void *a, const void *b) {
    return strcmp(*(const char**)a, *(const char**)b);
}`},{question:"What is the memory size of `char *cities[5]` on a 64-bit operating system?",options:["5 bytes","40 bytes (5 pointers * 8 bytes)","20 bytes","100 bytes"],correctAnswer:1,explanation:"Each pointer occupies 8 bytes on a 64-bit architecture: 5 * 8 = 40 bytes (excluding the strings pointed to)."},{question:"What is command line arguments `char *argv[]` in `main(int argc, char *argv[])`?",shortAnswer:"An array of character pointers (array of strings) passed from the terminal to the program.",explanation:"`argv[0]` holds the program name, and `argv[1]` through `argv[argc - 1]` hold terminal arguments.",hint:"Terminal arguments array of string pointers.",level:"intermediate"},{question:"What will happen if you attempt to modify `cities[0][0] = 'K'` when `cities` is declared as `char *cities[] = {\"Barrackpore\"};`?",shortAnswer:'Runtime Segmentation Fault because "Barrackpore" is a string literal in read-only `.rodata` memory.',explanation:"Array of char pointers pointing to literals cannot be mutated.",hint:"Points to read-only string literal.",level:"intermediate"},{question:"How do you dynamically allocate a 2D array of strings of custom dimensions at runtime?",shortAnswer:"Allocate an array of `char*` via `malloc(rows * sizeof(char*))`, then allocate each row with `malloc(cols * sizeof(char))`.",explanation:"Creates a fully dynamic, heap-allocated matrix of strings.",hint:"Two-stage malloc allocation.",level:"advanced"},{question:"How do you deallocate a dynamically allocated 2D array of strings?",shortAnswer:"Free each individual row first in a loop, then free the master pointer array.",explanation:"Freeing the master array first loses references to row buffers, causing severe memory leaks.",hint:"Free inner rows first, then free outer pointer array.",level:"advanced"},{question:"How do you find the longest string in an array of strings in C?",shortAnswer:"Iterate through the array, compute `strlen(arr[i])`, and track the index with maximum length.",explanation:"Linear scan in O(total characters) time.",hint:"Track max strlen index.",level:"basic"},{question:"How do you convert all strings in an array of strings to uppercase?",shortAnswer:"Nested loop: outer loop selects string `arr[i]`, inner loop converts characters `arr[i][j]` using ASCII offset.",explanation:"Applicable to mutable 2D char arrays or heap-allocated strings.",hint:"Nested string and character loop.",level:"basic"},{question:"What does `argc` represent in `int main(int argc, char *argv[])`?",shortAnswer:"Argument Count: The total number of command-line arguments passed (including program executable name).",explanation:"`argc` is always >= 1.",hint:"Total number of arguments in argv.",level:"basic"},{question:"What is guaranteed about `argv[argc]` in the ISO C standard?",shortAnswer:"`argv[argc]` is guaranteed to be a `NULL` pointer sentinel.",explanation:"Allows looping through arguments using `for (char **p = argv; *p != NULL; p++)`.",hint:"argv[argc] is always NULL.",level:"intermediate"},{question:"How do you sort an array of strings in descending alphabetical order?",shortAnswer:"In the sorting condition, swap when `strcmp(s1, s2) < 0` instead of `> 0`.",explanation:"Inverts the comparison to order Z to A.",hint:"strcmp < 0 for descending order.",level:"basic"},{question:'Why can\'t you initialize a 2D char array with `char names[2][10] = {"VeryLongCityNameHere"};`?',shortAnswer:"The string exceeds the 10-byte column capacity, causing compiler warnings or dropped null terminators.",explanation:"Always ensure column width exceeds maximum string length + 1.",hint:"Exceeds column width bound.",level:"basic"},{question:"How do you read N full-line strings with spaces from the user into a 2D array?",shortAnswer:"Using a loop with `fgets(names[i], sizeof(names[i]), stdin);` and trimming `\\n`.",explanation:"Safely bounds each line to the maximum column width.",hint:"fgets inside loop.",level:"basic"},{question:'What is the memory advantage of using `char *menu[] = {"File", "Edit", "View", "Help"};` for UI menus?',shortAnswer:"Zero wasted space. Each menu label uses only its exact string length in ROM/Flash memory.",explanation:"Fixed 2D array `char[4][20]` would waste 60+ bytes of memory.",hint:"Tight memory footprint in firmware/embedded systems.",level:"intermediate"},{question:"What happens if you pass `char names[5][20]` to a function expecting `char **names`?",shortAnswer:"Compiler type mismatch warning and runtime crash when dereferenced.",explanation:"A contiguous 2D array `names[5][20]` is NOT an array of pointers in memory; it is a flat 100-byte buffer.",hint:"Contiguous 2D grid != array of pointer addresses.",level:"advanced"},{question:"How do you copy a 2D array of strings to another 2D array?",shortAnswer:"Loop through rows and call `strcpy(dest[i], src[i]);` or copy entire block with `memcpy(dest, src, sizeof(dest));`.",explanation:"`memcpy` is fastest because 2D arrays reside contiguously in memory.",hint:"Row-by-row strcpy or single memcpy.",level:"basic"}],S=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_006: Strings & Character Array Handling\r
TOPIC 4: Array of Strings: 2D Char Arrays vs Array of Char Pointers\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 2D FIXED-WIDTH CHARACTER ARRAY (CONTIGUOUS TABLE)\r
--------------------------------------------------------------------------------\r
- Syntax: \`char names[NUM_ROWS][MAX_LEN];\`\r
- Memory Layout: Single contiguous block of (NUM_ROWS * MAX_LEN) bytes in RAM.\r
- Pros: Simple stack allocation, in-place mutable.\r
- Cons: Internal fragmentation (wasted padding bytes for short names).\r
- Sorting: Requires copying entire string buffers via \`strcpy()\` (O(N) data copying).\r
\r
2. ARRAY OF CHARACTER POINTERS (RAGGED / JAGGED ARRAY)\r
--------------------------------------------------------------------------------\r
- Syntax: \`const char *names[NUM_ROWS];\`\r
- Memory Layout: Array of pointer addresses (8 bytes each on 64-bit OS),\r
  pointing to variable-length strings in \`.rodata\` or heap.\r
- Pros: Zero wasted memory padding; blazing fast O(1) pointer address swaps!\r
- Cons: Pointed string literals are read-only / immutable unless heap-allocated.\r
\r
3. ALPHABETICAL SORTING COMPARISON\r
--------------------------------------------------------------------------------\r
- 2D Char Array Swap:\r
    strcpy(temp, arr[j]);\r
    strcpy(arr[j], arr[j+1]);\r
    strcpy(arr[j+1], temp);      // Copies 50+ bytes per swap!\r
\r
- Pointer Array Swap:\r
    const char *temp = arr[j];\r
    arr[j] = arr[j+1];\r
    arr[j+1] = temp;             // Swaps only 8 bytes per swap (Zero copying)!\r
\r
4. SUMMARY CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] In 2D char array parameters, specify column width: \`void f(char s[][30], int n)\`.\r
[✓] In pointer array parameters, use: \`void f(const char *s[], int n)\`.\r
[✓] Command-line arguments \`char *argv[]\` are an array of string pointers!\r
================================================================================\r
`;function C(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_006 · Topic 4"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Multi-String Architecture"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Array of Strings: 2D Character Arrays vs. Array of String Pointers"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Master text collection architectures in C. Compare contiguous 2D character tables against ragged pointer arrays, analyze internal memory fragmentation tradeoffs, and implement high-performance alphabetical sorting."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Heavy Cabinet vs. Index Card File"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["In our Barrackpore lab, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Abhronila"})," were sorting a list of 10,000 student names alphabetically. Swadeep used a 2D array ",e.jsx("code",{children:"char names[10000][50]"})," and called ",e.jsx("code",{children:"strcpy()"})," on every swap, which took several seconds. Abhronila used an array of string pointers ",e.jsx("code",{children:"char *names[10000]"})," and sorted them in milliseconds!"]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"🗄️ Moving Heavy Furniture vs. Swapping Index Cards"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["In a 2D char array, swapping two names means physically carrying 50 bytes of furniture between rooms using ",e.jsx("code",{children:"strcpy()"}),". In an array of pointers, the names stay exactly where they are in memory—you simply swap two lightweight ",e.jsx("strong",{children:"8-byte business cards"}),"!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: 2D Fixed Grid vs. Jagged Pointer Array"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 300",className:"w-full min-w-[750px] font-sans",children:[e.jsxs("g",{transform:"translate(40, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"220",rx:"10",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"2D Array: char list[3][15] (Fixed Grid)"}),e.jsx("rect",{x:"20",y:"55",width:"220",height:"35",rx:"4",fill:"#1e293b",stroke:"#38bdf8"}),e.jsx("text",{x:"130",y:"78",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs",children:'"Swadeep\\0"'}),e.jsx("rect",{x:"245",y:"55",width:"115",height:"35",rx:"4",fill:"#e11d48",opacity:"0.4"}),e.jsx("text",{x:"302",y:"78",textAnchor:"middle",fill:"#fecdd3",className:"text-[10px]",children:"Wasted Padding"}),e.jsx("rect",{x:"20",y:"100",width:"220",height:"35",rx:"4",fill:"#1e293b",stroke:"#38bdf8"}),e.jsx("text",{x:"130",y:"123",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs",children:'"Tuhina\\0"'}),e.jsx("rect",{x:"245",y:"100",width:"115",height:"35",rx:"4",fill:"#e11d48",opacity:"0.4"}),e.jsx("text",{x:"302",y:"123",textAnchor:"middle",fill:"#fecdd3",className:"text-[10px]",children:"Wasted Padding"}),e.jsx("rect",{x:"20",y:"145",width:"220",height:"35",rx:"4",fill:"#1e293b",stroke:"#38bdf8"}),e.jsx("text",{x:"130",y:"168",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs",children:'"Roy\\0"'}),e.jsx("rect",{x:"245",y:"145",width:"115",height:"35",rx:"4",fill:"#e11d48",opacity:"0.4"}),e.jsx("text",{x:"302",y:"168",textAnchor:"middle",fill:"#fecdd3",className:"text-[10px]",children:"Wasted Padding"})]}),e.jsxs("g",{transform:"translate(500, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"220",rx:"10",fill:"#0f172a",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"30",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-sm",children:"Pointer Array: char *list[3] (Ragged / Zero Waste)"}),e.jsx("rect",{x:"20",y:"55",width:"120",height:"35",rx:"4",fill:"#1e293b",stroke:"#818cf8"}),e.jsx("text",{x:"80",y:"78",textAnchor:"middle",fill:"#818cf8",className:"font-mono text-xs font-bold",children:"ptr[0] (0x100)"}),e.jsx("path",{d:"M 140 72 L 200 72",stroke:"#34d399",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"200",y:"55",width:"160",height:"35",rx:"4",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"280",y:"78",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs",children:'"Swadeep\\0"'}),e.jsx("rect",{x:"20",y:"100",width:"120",height:"35",rx:"4",fill:"#1e293b",stroke:"#818cf8"}),e.jsx("text",{x:"80",y:"123",textAnchor:"middle",fill:"#818cf8",className:"font-mono text-xs font-bold",children:"ptr[1] (0x200)"}),e.jsx("path",{d:"M 140 117 L 200 117",stroke:"#34d399",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"200",y:"100",width:"160",height:"35",rx:"4",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"280",y:"123",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs",children:'"Tuhina\\0"'}),e.jsx("rect",{x:"20",y:"145",width:"120",height:"35",rx:"4",fill:"#1e293b",stroke:"#818cf8"}),e.jsx("text",{x:"80",y:"168",textAnchor:"middle",fill:"#818cf8",className:"font-mono text-xs font-bold",children:"ptr[2] (0x300)"}),e.jsx("path",{d:"M 140 162 L 200 162",stroke:"#34d399",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"200",y:"145",width:"160",height:"35",rx:"4",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"280",y:"168",textAnchor:"middle",fill:"#34d399",className:"font-mono text-xs",children:'"Roy\\0"'})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Tradeoff Analysis"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-sky-300 text-sm",children:"2D Character Array (`char a[M][N]`)"}),e.jsxs("ul",{className:"space-y-1.5 text-slate-300",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Memory:"})," Fixed $M \\times N$ contiguous bytes."]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Mutating Text:"})," ✅ Allowed (in-place stack mutable)."]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Sorting Cost:"})," $O(N)$ memory copying per swap using ",e.jsx("code",{children:"strcpy"}),"."]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Ideal For:"})," Fixed-length fields (e.g. phone numbers, codes)."]})]})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"Array of Pointers (`char *a[M]`)"}),e.jsxs("ul",{className:"space-y-1.5 text-slate-300",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Memory:"})," Exact character bytes + $M \\times 8$ bytes for pointers."]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Mutating Text:"})," ❌ Read-only if pointing to string literals."]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Sorting Cost:"})," $O(1)$ instantaneous pointer address swap."]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Ideal For:"})," Dictionaries, CLI arguments (",e.jsx("code",{children:"argv"}),"), menus."]})]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Array of Strings & Sorting Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"ArrayOfStringsDemo.c"}),") demonstrates both 2D character arrays and arrays of character pointers, and compares buffer copying versus instantaneous pointer swapping during alphabetical sorting."]}),e.jsx(t,{fileModule:A,title:"ArrayOfStringsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 Array of Strings: 2D Char Arrays vs Pointer Arrays
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

1. Unsorted 2D Character Array:
   [0] Swadeep Mukherjee    (Address: 0000007FE9DFF780, Stride: 30 B)
   [1] Tuhina Paul          (Address: 0000007FE9DFF79E, Stride: 30 B)
   [2] Abhronila Das        (Address: 0000007FE9DFF7BC, Stride: 30 B)
   [3] Debangshu Roy        (Address: 0000007FE9DFF7DA, Stride: 30 B)
   [4] Arindam Hui          (Address: 0000007FE9DFF7F8, Stride: 30 B)

2. Alphabetically Sorted 2D Student Array:
   [1] Abhronila Das
   [2] Arindam Hui
   [3] Debangshu Roy
   [4] Swadeep Mukherjee
   [5] Tuhina Paul

3. Array of String Pointers (Before Sort):
   [0] Shyamnagar      (Points to: 00007FF619A02010 in .rodata)
   [1] Barrackpore     (Points to: 00007FF619A02020 in .rodata)
   [2] Naihati         (Points to: 00007FF619A02030 in .rodata)
   [3] Ichapur         (Points to: 00007FF619A02040 in .rodata)
   [4] Kolkata         (Points to: 00007FF619A02050 in .rodata)

4. Alphabetically Sorted String Pointers (Lightning Fast O(1) Swaps):
   [1] Barrackpore
   [2] Ichapur
   [3] Kolkata
   [4] Naihati
   [5] Shyamnagar`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing 2D Array with Double Pointer:"})," Passing ",e.jsx("code",{children:"char names[5][30]"})," to a function expecting ",e.jsx("code",{children:"char **names"})," causes a compiler warning and runtime crash! A contiguous 2D grid is not an array of pointers."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Attempting to Modify String Literals in Pointer Arrays:"})," Writing ",e.jsx("code",{children:"cities[0][0] = 'K'"})," on an array of string literals crashes with Segmentation Fault."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting Null-Terminator in 2D Column Limits:"})," Ensure column width is at least 1 byte larger than the longest expected word to prevent missing ",e.jsx("code",{children:"\\0"}),"."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why are terminal command-line arguments in C declared as ",e.jsx("code",{children:"char *argv[]"})," (array of pointers) instead of ",e.jsx("code",{children:"char argv[50][100]"}),"?",e.jsx("em",{children:"(Hint: Consider arbitrary user argument lengths and zero memory copying!)"})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_006 Topic 4 FAQs: Array of Strings",questions:N})}),e.jsx("section",{children:e.jsx(n,{content:S,title:"Module 002_006 Topic 4 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 4 Note",downloadFileName:"module_002_006_topic4_note.txt"})}),e.jsx("section",{children:e.jsx(s,{note:"Whenever you need to sort, filter, or reorder thousands of strings in C, always use an array of pointers! Swapping pointer addresses takes only 8 bytes and delivers instantaneous O(1) performance. — Sukanta Hui"})})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{E as T,O as a,L as b,B as c,M as d};
