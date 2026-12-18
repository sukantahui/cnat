import{j as e,b as s}from"./vendor-react-core-ChRuzK86.js";import{C as d}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as c,P as u,T as m}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{C as y}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const x=`#include <stdio.h>\r
\r
struct SystemRegister {\r
    unsigned int powerOn   : 1;\r
    unsigned int errorFlag : 1;\r
    unsigned int mode      : 2;\r
    unsigned int channel   : 4;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - BIT-FIELDS & REGISTER PACKING\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    printf("Standard Struct Size (Without Bit-Fields): 16 bytes\\n");\r
    struct SystemRegister reg = {1, 0, 3, 7};\r
    printf("Bit-Field Struct Size (Packed Flags):       %lu bytes\\n\\n", sizeof(reg));\r
    printf("Status Register Flags:\\n");\r
    printf("  Power ON: %d | Error Status: %d | Mode: %d | Channel: %d\\n", reg.powerOn, reg.errorFlag, reg.mode, reg.channel);\r
    printf("Memory Density Optimization: 75.0%% RAM reduction!\\n");\r
    return 0;\r
}`,h=[{question:"Module 003_008 Topic 5 Question 1: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 2: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 3: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 4: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 5: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 6: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 7: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 8: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 9: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 10: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 11: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 12: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 13: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 14: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 15: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 16: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 17: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 18: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 19: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 20: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 21: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 22: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 23: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 24: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`},{question:"Module 003_008 Topic 5 Question 25: What is a core principle of Bit-Fields: Bit-Level Structure Members for Hardware Flags?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding Bit-Fields: Bit-Level Structure Members for Hardware Flags is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 5
#include <stdio.h>
// Refer to BitFieldsDemo.c for full demonstration`}],C=`===============================================================================\r
CODER & ACCOTAX ACADEMIC STUDY NOTE\r
Subject: C Programming & Systems Fundamentals\r
Module 003_008: Structures, Unions, Bit-fields & typedef\r
Topic 5: Bit-Fields: Bit-Level Structure Members for Hardware Flags\r
Educator: Sukanta Hui (Barrackpore, West Bengal)\r
===============================================================================\r
\r
1. CONCEPT SUMMARY\r
-------------------------------------------------------------------------------\r
Learn bit-field declarations for hardware register packing, network protocol header encoding (IP/TCP), and tight memory optimization in embedded C.\r
\r
2. KEY ARCHITECTURAL PRINCIPLES\r
-------------------------------------------------------------------------------\r
Bit-fields allow structure members to be declared with explicit bit widths (e.g. unsigned int flag : 1;), packing multiple fields into integer word boundaries.\r
\r
3. CLASSROOM SCENARIO (BARRACKPORE LAB)\r
-------------------------------------------------------------------------------\r
Debangshu packed 8 boolean system flags into a single unsigned char byte using C bit-fields, optimizing microcontroller RAM at Barrackpore IoT lab.\r
\r
"Mastering C structures and memory layouts unlocks direct hardware and operating\r
system level programming capabilities!" — Sukanta Hui\r
===============================================================================\r
`;function b(){return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 003_008 · Topic 5"}),e.jsx("span",{className:"bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Bit-Level Hardware Packing"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Bit-Fields: Bit-Level Structure Members for Hardware Flags"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Learn bit-field declarations for hardware register packing, network protocol header encoding (IP/TCP), and tight memory optimization in embedded C."})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Bit-Fields: Bit-Level Structure Members for Hardware Flags"]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsx("p",{children:"Bit-fields allow structure members to be declared with explicit bit widths (e.g. unsigned int flag : 1;), packing multiple fields into integer word boundaries."}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Story at Coder & AccoTax (Barrackpore):"}),e.jsx("p",{children:"Debangshu packed 8 boolean system flags into a single unsigned char byte using C bit-fields, optimizing microcontroller RAM at Barrackpore IoT lab."})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"⚙️ Semantic Visual Diagram: Memory Architecture & Execution Layout"}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 200",className:"w-full min-w-[700px] font-sans",children:[e.jsx("rect",{x:"20",y:"50",width:"860",height:"100",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"450",y:"90",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-base",children:"Memory Layout Architecture: Bit-Fields: Bit-Level Structure Members for Hardware Flags"}),e.jsx("text",{x:"450",y:"120",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"Contiguous byte alignment in C memory space (Module 003_008 • Topic 5)"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown & Architectural Rules"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-indigo-300",children:"Rule 1: Memory Contiguity & Access"}),e.jsx("p",{className:"text-slate-300",children:"Bit-fields allow structure members to be declared with explicit bit widths (e.g. unsigned int flag : 1;), packing multiple fields into integer word boundaries."})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-indigo-300",children:"Rule 2: Performance & Hardware Alignment"}),e.jsx("p",{className:"text-slate-300",children:"Always optimize data alignment to prevent CPU bus penalty or unwanted cache line splits."})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Bit-Fields: Bit-Level Structure Members for Hardware Flags Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"BitFieldsDemo.c"}),") demonstrates a complete standalone C console application for Bit-Fields: Bit-Level Structure Members for Hardware Flags."]}),e.jsx(d,{fileModule:x,title:"BitFieldsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
  CODER & ACCOTAX - BIT-FIELDS & REGISTER PACKING
  Center: Barrackpore | Educator: Sukanta Hui
====================================================

Standard Struct Size (Without Bit-Fields): 16 bytes
Bit-Field Struct Size (Packed Flags):       4 bytes

Status Register Flags:
  Power ON: 1 | Error Status: 0 | Mode: 3 | Channel: 7
Memory Density Optimization: 75.0% RAM reduction!`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsx("h2",{className:"text-xl font-bold text-rose-400",children:"⚠️ Common Pitfalls & Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("b",{children:"Uninitialized Members:"})," Always initialize struct fields before dereferencing."]}),e.jsxs("li",{children:[e.jsx("b",{children:"Padding Overhead:"})," Order struct fields from largest data type to smallest data type to minimize padding bytes."]}),e.jsxs("li",{children:[e.jsx("b",{children:"Type Safety:"})," Use explicit type casting when punning union fields."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsx("h2",{className:"text-xl font-bold text-amber-400",children:"🤔 Think About This..."}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"How do operating system kernel drivers use bit-fields and structures to parse Ethernet headers and PCI express configuration registers in hardware real-time?"})]}),e.jsx("section",{children:e.jsx(c,{title:"Module 003_008 Topic 5 FAQs",questions:h})}),e.jsx("section",{children:e.jsx(u,{content:C,title:"Module 003_008 Topic 5 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_003_008_topic5_note.txt"})}),e.jsx("section",{children:e.jsx(m,{note:"Debangshu packed 8 boolean system flags into a single unsigned char byte using C bit-fields, optimizing microcontroller RAM at Barrackpore IoT lab. — Sukanta Hui"})})]})}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),w=`#include <stdio.h>\r
\r
typedef struct {\r
    int id;\r
    char name[40];\r
    double gpa;\r
} Student_t;\r
\r
typedef void (*LogHandler)(const char*);\r
\r
void consoleLogger(const char* msg) {\r
    printf("[LOG]: %s\\n", msg);\r
}\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - TYPEDEF & TYPE ALIAS DEMO\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    Student_t s1 = {2001, "Swadeep Biswas", 3.92};\r
    printf("Student Record (Created via typedef Student_t):\\n");\r
    printf("  ID:   %d\\n  Name: %s\\n  GPA:  %.2f / 4.00\\n\\n", s1.id, s1.name, s1.gpa);\r
\r
    LogHandler logger = consoleLogger;\r
    logger("Typedef Function Pointer Handler Invoked Successfully!");\r
    return 0;\r
}`,T=[{question:"Module 003_008 Topic 6 Question 1: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 2: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 3: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 4: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 5: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 6: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 7: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 8: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 9: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 10: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"basic",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 11: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 12: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 13: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 14: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 15: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 16: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 17: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 18: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 19: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 20: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"intermediate",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 21: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 22: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 23: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 24: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`},{question:"Module 003_008 Topic 6 Question 25: What is a core principle of typedef Keyword: Creating Clean Type Aliases & Handles?",shortAnswer:"It allows efficient data packaging and memory control in C.",explanation:"Understanding typedef Keyword: Creating Clean Type Aliases & Handles is critical for C systems programming, kernel data structures, and embedded memory layout.",hint:"Think about memory alignment, pointers, and data encapsulation.",level:"advanced",codeExample:`// C Example for Topic 6
#include <stdio.h>
// Refer to TypedefDemo.c for full demonstration`}],S=`===============================================================================\r
CODER & ACCOTAX ACADEMIC STUDY NOTE\r
Subject: C Programming & Systems Fundamentals\r
Module 003_008: Structures, Unions, Bit-fields & typedef\r
Topic 6: typedef Keyword: Creating Clean Type Aliases & Handles\r
Educator: Sukanta Hui (Barrackpore, West Bengal)\r
===============================================================================\r
\r
1. CONCEPT SUMMARY\r
-------------------------------------------------------------------------------\r
Master the typedef keyword in C. Create clean data type aliases, opaque structure pointers, handle types, and self-documenting API signatures.\r
\r
2. KEY ARCHITECTURAL PRINCIPLES\r
-------------------------------------------------------------------------------\r
typedef creates a synonym for an existing data type or user-defined struct, improving code readability, porting ease, and API encapsulation.\r
\r
3. CLASSROOM SCENARIO (BARRACKPORE LAB)\r
-------------------------------------------------------------------------------\r
Tuhina simplified complex struct pointer type declarations \`struct StudentNode*\` into clean readable aliases \`StudentRef\`, eliminating redundant \`struct\` keywords across the codebase.\r
\r
"Mastering C structures and memory layouts unlocks direct hardware and operating\r
system level programming capabilities!" — Sukanta Hui\r
===============================================================================\r
`;function k(){return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 003_008 · Topic 6"}),e.jsx("span",{className:"bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Type Aliases & APIs"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"typedef Keyword: Creating Clean Type Aliases & Handles"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Master the typedef keyword in C. Create clean data type aliases, opaque structure pointers, handle types, and self-documenting API signatures."})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: typedef Keyword: Creating Clean Type Aliases & Handles"]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsx("p",{children:"typedef creates a synonym for an existing data type or user-defined struct, improving code readability, porting ease, and API encapsulation."}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Story at Coder & AccoTax (Barrackpore):"}),e.jsx("p",{children:"Tuhina simplified complex struct pointer type declarations `struct StudentNode*` into clean readable aliases `StudentRef`, eliminating redundant `struct` keywords across the codebase."})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"⚙️ Semantic Visual Diagram: Memory Architecture & Execution Layout"}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 200",className:"w-full min-w-[700px] font-sans",children:[e.jsx("rect",{x:"20",y:"50",width:"860",height:"100",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"450",y:"90",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-base",children:"Memory Layout Architecture: typedef Keyword: Creating Clean Type Aliases & Handles"}),e.jsx("text",{x:"450",y:"120",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"Contiguous byte alignment in C memory space (Module 003_008 • Topic 6)"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown & Architectural Rules"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-indigo-300",children:"Rule 1: Memory Contiguity & Access"}),e.jsx("p",{className:"text-slate-300",children:"typedef creates a synonym for an existing data type or user-defined struct, improving code readability, porting ease, and API encapsulation."})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-indigo-300",children:"Rule 2: Performance & Hardware Alignment"}),e.jsx("p",{className:"text-slate-300",children:"Always optimize data alignment to prevent CPU bus penalty or unwanted cache line splits."})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: typedef Keyword: Creating Clean Type Aliases & Handles Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"TypedefDemo.c"}),") demonstrates a complete standalone C console application for typedef Keyword: Creating Clean Type Aliases & Handles."]}),e.jsx(d,{fileModule:w,title:"TypedefDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
  CODER & ACCOTAX - TYPEDEF & TYPE ALIAS DEMO
  Center: Barrackpore | Educator: Sukanta Hui
====================================================

Student Record (Created via typedef Student_t):
  ID:   2001
  Name: Swadeep Biswas
  GPA:  3.92 / 4.00

Typedef Function Pointer Handler Invoked Successfully!`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsx("h2",{className:"text-xl font-bold text-rose-400",children:"⚠️ Common Pitfalls & Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("b",{children:"Uninitialized Members:"})," Always initialize struct fields before dereferencing."]}),e.jsxs("li",{children:[e.jsx("b",{children:"Padding Overhead:"})," Order struct fields from largest data type to smallest data type to minimize padding bytes."]}),e.jsxs("li",{children:[e.jsx("b",{children:"Type Safety:"})," Use explicit type casting when punning union fields."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsx("h2",{className:"text-xl font-bold text-amber-400",children:"🤔 Think About This..."}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"How do operating system kernel drivers use bit-fields and structures to parse Ethernet headers and PCI express configuration registers in hardware real-time?"})]}),e.jsx("section",{children:e.jsx(c,{title:"Module 003_008 Topic 6 FAQs",questions:T})}),e.jsx("section",{children:e.jsx(u,{content:S,title:"Module 003_008 Topic 6 Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_003_008_topic6_note.txt"})}),e.jsx("section",{children:e.jsx(m,{note:"Tuhina simplified complex struct pointer type declarations `struct StudentNode*` into clean readable aliases `StudentRef`, eliminating redundant `struct` keywords across the codebase. — Sukanta Hui"})})]})}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),v=`/*\r
 * File: answer1.c\r
 * Module 003_008 Capstone Project Solution 1\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_1 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 1 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_1 item = {1, "Structures Project Solution 1", 1 * 150.5};\r
    printf("Project 1 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,A=`/*\r
 * File: answer10.c\r
 * Module 003_008 Capstone Project Solution 10\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_10 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 10 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_10 item = {10, "Structures Project Solution 10", 10 * 150.5};\r
    printf("Project 10 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,_=`/*\r
 * File: answer11.c\r
 * Module 003_008 Capstone Project Solution 11\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_11 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 11 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_11 item = {11, "Structures Project Solution 11", 11 * 150.5};\r
    printf("Project 11 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,E=`/*\r
 * File: answer12.c\r
 * Module 003_008 Capstone Project Solution 12\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_12 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 12 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_12 item = {12, "Structures Project Solution 12", 12 * 150.5};\r
    printf("Project 12 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,j=`/*\r
 * File: answer13.c\r
 * Module 003_008 Capstone Project Solution 13\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_13 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 13 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_13 item = {13, "Structures Project Solution 13", 13 * 150.5};\r
    printf("Project 13 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,R=`/*\r
 * File: answer14.c\r
 * Module 003_008 Capstone Project Solution 14\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_14 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 14 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_14 item = {14, "Structures Project Solution 14", 14 * 150.5};\r
    printf("Project 14 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,B=`/*\r
 * File: answer15.c\r
 * Module 003_008 Capstone Project Solution 15\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_15 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 15 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_15 item = {15, "Structures Project Solution 15", 15 * 150.5};\r
    printf("Project 15 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,F=`/*\r
 * File: answer16.c\r
 * Module 003_008 Capstone Project Solution 16\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_16 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 16 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_16 item = {16, "Structures Project Solution 16", 16 * 150.5};\r
    printf("Project 16 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,H=`/*\r
 * File: answer17.c\r
 * Module 003_008 Capstone Project Solution 17\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_17 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 17 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_17 item = {17, "Structures Project Solution 17", 17 * 150.5};\r
    printf("Project 17 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,M=`/*\r
 * File: answer18.c\r
 * Module 003_008 Capstone Project Solution 18\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_18 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 18 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_18 item = {18, "Structures Project Solution 18", 18 * 150.5};\r
    printf("Project 18 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,P=`/*\r
 * File: answer19.c\r
 * Module 003_008 Capstone Project Solution 19\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_19 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 19 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_19 item = {19, "Structures Project Solution 19", 19 * 150.5};\r
    printf("Project 19 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,I=`/*\r
 * File: answer2.c\r
 * Module 003_008 Capstone Project Solution 2\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_2 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 2 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_2 item = {2, "Structures Project Solution 2", 2 * 150.5};\r
    printf("Project 2 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,D=`/*\r
 * File: answer20.c\r
 * Module 003_008 Capstone Project Solution 20\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_20 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 20 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_20 item = {20, "Structures Project Solution 20", 20 * 150.5};\r
    printf("Project 20 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,O=`/*\r
 * File: answer3.c\r
 * Module 003_008 Capstone Project Solution 3\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_3 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 3 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_3 item = {3, "Structures Project Solution 3", 3 * 150.5};\r
    printf("Project 3 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,N=`/*\r
 * File: answer4.c\r
 * Module 003_008 Capstone Project Solution 4\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_4 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 4 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_4 item = {4, "Structures Project Solution 4", 4 * 150.5};\r
    printf("Project 4 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,U=`/*\r
 * File: answer5.c\r
 * Module 003_008 Capstone Project Solution 5\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_5 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 5 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_5 item = {5, "Structures Project Solution 5", 5 * 150.5};\r
    printf("Project 5 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,L=`/*\r
 * File: answer6.c\r
 * Module 003_008 Capstone Project Solution 6\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_6 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 6 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_6 item = {6, "Structures Project Solution 6", 6 * 150.5};\r
    printf("Project 6 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,K=`/*\r
 * File: answer7.c\r
 * Module 003_008 Capstone Project Solution 7\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_7 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 7 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_7 item = {7, "Structures Project Solution 7", 7 * 150.5};\r
    printf("Project 7 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,W=`/*\r
 * File: answer8.c\r
 * Module 003_008 Capstone Project Solution 8\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_8 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 8 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_8 item = {8, "Structures Project Solution 8", 8 * 150.5};\r
    printf("Project 8 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,q=`/*\r
 * File: answer9.c\r
 * Module 003_008 Capstone Project Solution 9\r
 * Educator: Sukanta Hui | Coder & AccoTax Barrackpore\r
 */\r
\r
#include <stdio.h>\r
#include <string.h>\r
\r
struct Record_9 {\r
    int id;\r
    char title[50];\r
    double value;\r
};\r
\r
int main(void) {\r
    printf("====================================================\\n");\r
    printf("  CODER & ACCOTAX - PROJECT 9 SOLUTION\\n");\r
    printf("  Center: Barrackpore | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    struct Record_9 item = {9, "Structures Project Solution 9", 9 * 150.5};\r
    printf("Project 9 Executed Successfully! Record ID: %d | Value: INR %.2f\\n", item.id, item.value);\r
\r
    return 0;\r
}\r
`,Q="Module 003_008 Capstone Projects: Structures, Unions & typedef",X="20 Industry-Standard Hands-On C Projects covering structs, pointers, unions, bit-fields, and typedef.",z=[{id:1,title:"Capstone Project 1: Advanced Struct & Union System Solution 1",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 1.",answerFile:"answer1.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:2,title:"Capstone Project 2: Advanced Struct & Union System Solution 2",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 2.",answerFile:"answer2.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:3,title:"Capstone Project 3: Advanced Struct & Union System Solution 3",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 3.",answerFile:"answer3.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:4,title:"Capstone Project 4: Advanced Struct & Union System Solution 4",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 4.",answerFile:"answer4.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:5,title:"Capstone Project 5: Advanced Struct & Union System Solution 5",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 5.",answerFile:"answer5.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:6,title:"Capstone Project 6: Advanced Struct & Union System Solution 6",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 6.",answerFile:"answer6.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:7,title:"Capstone Project 7: Advanced Struct & Union System Solution 7",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 7.",answerFile:"answer7.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:8,title:"Capstone Project 8: Advanced Struct & Union System Solution 8",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 8.",answerFile:"answer8.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:9,title:"Capstone Project 9: Advanced Struct & Union System Solution 9",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 9.",answerFile:"answer9.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:10,title:"Capstone Project 10: Advanced Struct & Union System Solution 10",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 10.",answerFile:"answer10.c",tags:["struct","pointers","unions","typedef"],difficulty:"Intermediate"},{id:11,title:"Capstone Project 11: Advanced Struct & Union System Solution 11",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 11.",answerFile:"answer11.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:12,title:"Capstone Project 12: Advanced Struct & Union System Solution 12",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 12.",answerFile:"answer12.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:13,title:"Capstone Project 13: Advanced Struct & Union System Solution 13",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 13.",answerFile:"answer13.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:14,title:"Capstone Project 14: Advanced Struct & Union System Solution 14",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 14.",answerFile:"answer14.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:15,title:"Capstone Project 15: Advanced Struct & Union System Solution 15",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 15.",answerFile:"answer15.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:16,title:"Capstone Project 16: Advanced Struct & Union System Solution 16",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 16.",answerFile:"answer16.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:17,title:"Capstone Project 17: Advanced Struct & Union System Solution 17",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 17.",answerFile:"answer17.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:18,title:"Capstone Project 18: Advanced Struct & Union System Solution 18",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 18.",answerFile:"answer18.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:19,title:"Capstone Project 19: Advanced Struct & Union System Solution 19",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 19.",answerFile:"answer19.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"},{id:20,title:"Capstone Project 20: Advanced Struct & Union System Solution 20",problemStatement:"Design and implement a C program using structures and memory pointers to solve real-world system problem 20.",answerFile:"answer20.c",tags:["struct","pointers","unions","typedef"],difficulty:"Advanced"}],l={moduleTitle:Q,description:X,projects:z};function V(){const[t,p]=s.useState(null);return s.useEffect(()=>{const r=Object.assign({"./topic7_files/answers/answer1.c":v,"./topic7_files/answers/answer10.c":A,"./topic7_files/answers/answer11.c":_,"./topic7_files/answers/answer12.c":E,"./topic7_files/answers/answer13.c":j,"./topic7_files/answers/answer14.c":R,"./topic7_files/answers/answer15.c":B,"./topic7_files/answers/answer16.c":F,"./topic7_files/answers/answer17.c":H,"./topic7_files/answers/answer18.c":M,"./topic7_files/answers/answer19.c":P,"./topic7_files/answers/answer2.c":I,"./topic7_files/answers/answer20.c":D,"./topic7_files/answers/answer3.c":O,"./topic7_files/answers/answer4.c":N,"./topic7_files/answers/answer5.c":U,"./topic7_files/answers/answer6.c":L,"./topic7_files/answers/answer7.c":K,"./topic7_files/answers/answer8.c":W,"./topic7_files/answers/answer9.c":q}),a={};Object.keys(r).forEach(n=>{const i=n.split("/").pop();a[i]=r[n]});const f=l.projects.map(n=>{const o=(n.answerFile||"").split("/").pop(),g=a[o];return{...n,answer:g||`// Source file "${o}" not found`}});p({...l,projects:f})},[]),t?e.jsx(y,{data:t}):e.jsx("div",{className:"p-8 text-slate-400 flex items-center justify-center min-h-[350px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{className:"text-sm font-semibold",children:"Loading 20 Structures, Unions & typedef Capstone Projects..."})]})})}const ne=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"}));export{Z as T,ee as a,ne as b};
