import{j as e}from"./vendor-react-core-ChRuzK86.js";import{C as t}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`#include <stdio.h>\r
\r
/**\r
 * Array1DBasicsDemo.c\r
 * Demonstrates 1D array declaration, memory addresses, contiguous RAM layout,\r
 * element indexing, and pointer offset arithmetic.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
int main(void) {\r
    // 1. Declare and initialize a 1D integer array\r
    int scores[5] = {85, 92, 78, 96, 88};\r
    int n = sizeof(scores) / sizeof(scores[0]);\r
    int sum = 0;\r
    int maxScore = scores[0];\r
    int minScore = scores[0];\r
\r
    printf("====================================================\\n");\r
    printf(" 1D Array Contiguous Memory Layout & Traversal\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    printf("Array Base Address (scores / &scores[0]): %p\\n", (void*)scores);\r
    printf("Element Size: %zu bytes | Total Array Size: %zu bytes\\n\\n", \r
           sizeof(scores[0]), sizeof(scores));\r
\r
    printf("----------------------------------------------------------------------\\n");\r
    printf("%-7s | %-16s | %-8s | %-12s | %-12s\\n", \r
           "Index", "Memory Address", "Value", "Subscript", "Pointer Offset");\r
    printf("----------------------------------------------------------------------\\n");\r
\r
    // 2. Traverse array, calculate stats, inspect contiguous byte addresses\r
    for (int i = 0; i < n; i++) {\r
        printf("[%d]     | %p   | %-8d | scores[%d]=%-4d | *(scores+%d)=%-4d\\n",\r
               i, (void*)&scores[i], scores[i], i, scores[i], i, *(scores + i));\r
\r
        sum += scores[i];\r
        if (scores[i] > maxScore) maxScore = scores[i];\r
        if (scores[i] < minScore) minScore = scores[i];\r
    }\r
    printf("----------------------------------------------------------------------\\n");\r
\r
    // 3. Display aggregate calculations\r
    double average = (double)sum / n;\r
    printf("\\n📊 Array Statistical Summary:\\n");\r
    printf(" • Total Elements : %d\\n", n);\r
    printf(" • Sum of Scores  : %d\\n", sum);\r
    printf(" • Class Average  : %.2f\\n", average);\r
    printf(" • Highest Score  : %d\\n", maxScore);\r
    printf(" • Lowest Score   : %d\\n", minScore);\r
\r
    return 0;\r
}\r
`,i=[{question:"What is an array in C and how are its elements stored in hardware memory?",shortAnswer:"An array is a fixed-size collection of elements of the same data type stored in contiguous memory locations.",explanation:"Because elements are adjacent in physical RAM, any element arr[i] can be accessed in O(1) constant time using the formula: Base Address + (i * sizeof(datatype)).",hint:"Think about contiguous RAM addresses and zero-based indexing.",level:"basic",codeExample:`int arr[5] = {10, 20, 30, 40, 50};
// Memory: [10][20][30][40][50] in consecutive bytes`},{question:"Why is array indexing 0-based in C rather than 1-based?",shortAnswer:"The index represents an offset or distance from the base memory address.",explanation:"The identifier arr represents the memory address of the first element (offset 0). Thus, arr[0] is *(arr + 0), arr[1] is *(arr + 1), and so on.",hint:"Index equals offset multiplier from base address.",level:"basic"},{question:"How do you calculate the number of elements in a statically allocated array?",shortAnswer:"Using the sizeof operator: sizeof(arr) / sizeof(arr[0]).",explanation:"sizeof(arr) returns the total memory bytes allocated for the entire array, while sizeof(arr[0]) returns the bytes occupied by a single element. Dividing the two gives the total element count.",hint:"Total bytes divided by single element bytes.",level:"basic",codeExample:`int arr[10];
int length = sizeof(arr) / sizeof(arr[0]); // 40 / 4 = 10`},{question:"What happens if you access an array index out of its defined bounds (e.g. arr[10] for arr[5])?",shortAnswer:"It causes Undefined Behavior (UB), which may result in data corruption or a segmentation fault.",explanation:"C does not perform runtime array bounds checking. Accessing out-of-bounds indices reads or overwrites arbitrary adjacent memory on the stack or heap.",hint:"C leaves bounds checking entirely to the programmer.",level:"intermediate"},{question:"What happens if an array is partially initialized, such as int arr[5] = {1, 2};?",shortAnswer:"The remaining uninitialized elements are automatically set to zero (0).",explanation:"When an initializer list has fewer elements than the declared size, the C standard guarantees that all remaining elements receive zero (or NULL for pointers).",hint:"Partial initialization guarantees trailing zeros.",level:"basic",codeExample:"int arr[5] = {10, 20}; // Result: 10, 20, 0, 0, 0"},{question:"How do you zero-initialize an entire array in standard C?",shortAnswer:"Using int arr[100] = {0};",explanation:"Explicitly initializing the first element to 0 causes the compiler to initialize all remaining 99 elements to 0 as well.",hint:"Use an initializer list with a single 0.",level:"basic",codeExample:"int buffer[1024] = {0}; // All 1024 integers are zero"},{question:"What values do uninitialized local arrays contain in C?",shortAnswer:"They contain indeterminate 'garbage' values from stack memory.",explanation:"Local variables with automatic storage class are not cleared by default. Reading an uninitialized array element reads whatever bits previously occupied that stack slot.",hint:"Local variables default to stack remnants unless initialized.",level:"basic"},{question:"What is the difference between int arr[5]; and static int arr[5]; regarding initial values?",shortAnswer:"Static arrays are stored in the BSS segment and default to 0; local auto arrays contain garbage.",explanation:"Global and static variables are initialized to 0 by the OS loader before main() executes.",hint:"Static storage lifetime variables are automatically zeroed.",level:"intermediate"},{question:"Can the size of a standard C array be modified at runtime once declared statically?",shortAnswer:"No, static array sizes are fixed at compile time and cannot be resized.",explanation:"Memory is allocated on the stack frame or data segment with fixed byte boundaries. Dynamic resizing requires heap allocation via realloc().",hint:"Static arrays have constant size.",level:"basic"},{question:"What is a Variable Length Array (VLA) in C99 and what are its caveats?",shortAnswer:"A VLA is an array whose size is determined at runtime on the stack (e.g. int arr[n];).",explanation:"VLAs were introduced in C99 and made optional in C11. Large VLAs can quickly blow through stack limits, causing catastrophic stack overflow crashes.",hint:"VLAs reside on the stack and risk stack overflow.",level:"intermediate",codeExample:`int n;
scanf("%d", &n);
int arr[n]; // VLA allocated on stack`},{question:"What is the relationship between the array name arr and &arr[0]?",shortAnswer:"Both evaluate to the memory address of the first element.",explanation:"In most expression contexts, the array identifier arr automatically decays into a pointer to its first element (&arr[0]).",hint:"Array name represents pointer to index 0.",level:"basic"},{question:"What is the difference between &arr and arr?",shortAnswer:"Both yield the same numeric address, but they have different pointer types and scaling arithmetic.",explanation:"arr decays to int* (pointer to single int), while &arr is of type int(*)[5] (pointer to whole array of 5 ints). Thus, (arr + 1) jumps 4 bytes, while (&arr + 1) jumps 20 bytes.",hint:"Pointer to element vs pointer to entire array.",level:"advanced",codeExample:`int arr[5];
printf("%p %p\\n", (void*)(arr + 1), (void*)(&arr + 1));`},{question:"Why does the expression 2[arr] compile and work in C?",shortAnswer:"Because arr[2] is defined as *(arr + 2), and addition is commutative: *(2 + arr) == 2[arr].",explanation:"In C syntax, array subscript notation E1[E2] is strictly evaluated as *(((E1) + (E2))). Since (arr + 2) == (2 + arr), both arr[2] and 2[arr] evaluate identically.",hint:"Subscripting is commutative pointer addition dereferencing.",level:"intermediate",codeExample:`int arr[] = {10, 20, 30};
printf("%d", 2[arr]); // Prints 30`},{question:"Can an array be assigned directly to another array using the assignment operator (arr1 = arr2)?",shortAnswer:"No, array names are non-modifiable lvalues.",explanation:"You cannot reassign an array identifier. To copy elements, use a for loop or the standard library function memcpy().",hint:"Use memcpy() or a loop to copy array contents.",level:"basic",codeExample:`#include <string.h>
memcpy(arr1, arr2, sizeof(arr1));`},{question:"What is an in-place array reversal algorithm?",shortAnswer:"Swapping elements from both ends using two pointers or indices moving toward the center.",explanation:"Initialize left = 0 and right = n - 1. Swap arr[left] with arr[right], then increment left and decrement right until left >= right in O(n/2) = O(n) time.",hint:"Two-pointer swap from extremities.",level:"basic",codeExample:`for (int i = 0, j = n - 1; i < j; i++, j--) {
    int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
}`},{question:"How do you find the second largest element in an array in a single pass O(n)?",shortAnswer:"Track both highest and secondHighest variables during iteration.",explanation:"If arr[i] > highest, set secondHighest = highest, then highest = arr[i]. Else if arr[i] > secondHighest and arr[i] != highest, set secondHighest = arr[i].",hint:"Maintain top two maximum values simultaneously.",level:"intermediate"},{question:"How do you remove duplicates from a sorted 1D array in O(n) time?",shortAnswer:"Use a slow-write pointer that advances only when encountering a new unique value.",explanation:"With i at 0, loop j from 1 to n - 1. If arr[j] != arr[i], increment i and set arr[i] = arr[j]. The unique count is i + 1.",hint:"Two pointers: reader pointer and writer pointer.",level:"intermediate"},{question:"What is designated initialization in C99 for arrays?",shortAnswer:"Explicitly setting specific indices during declaration using [index] = value.",explanation:"Allows initializing sparse arrays cleanly without filling prior elements manually. Unspecified indices are set to zero.",hint:"Syntax: [index] = value in initializer list.",level:"intermediate",codeExample:"int flags[10] = {[0] = 1, [5] = 99, [9] = 500};"},{question:"What is the time complexity of inserting an element at the beginning of an unsorted 1D array?",shortAnswer:"O(n) time complexity.",explanation:"All existing n elements must be shifted one position to the right to create space at index 0.",hint:"Right shifting required for all n items.",level:"basic"},{question:"What is the time complexity of deleting an element at index k from an array of size n?",shortAnswer:"O(n - k) which simplifies to O(n) in worst case.",explanation:"All elements from index k + 1 to n - 1 must be shifted left by one position to fill the vacant slot.",hint:"Left shift from k to n - 1.",level:"basic"},{question:"What is the cache performance advantage of contiguous arrays over linked nodes?",shortAnswer:"Arrays offer superior spatial locality and high CPU cache hit rates.",explanation:"CPUs fetch memory into cache lines (typically 64 bytes). Reading arr[0] automatically prefetches subsequent elements into L1/L2 cache.",hint:"Contiguous RAM maximizes CPU cache line prefetching.",level:"advanced"},{question:"What is the maximum size of a static array that can be declared inside a function?",shortAnswer:"Limited by the stack size, typically 1MB to 8MB depending on OS and compiler settings.",explanation:"Declaring int arr[10000000] inside a function allocates ~40MB on the stack, instantly causing a stack overflow. Large arrays must be declared static, global, or on the heap via malloc().",hint:"Stack frames are small; huge arrays crash without heap or static allocation.",level:"intermediate"},{question:"How do you check if an array is a palindrome in C?",shortAnswer:"Compare elements from start and end moving inwards.",explanation:"Check if arr[i] == arr[n - 1 - i] for all i from 0 to n / 2. If any pair differs, it is not a palindrome.",hint:"Symmetric equality check from both ends.",level:"basic"},{question:"What does int *arr[5]; declare vs int (*arr)[5];?",shortAnswer:"int *arr[5] is an array of 5 pointers to int; int (*arr)[5] is a pointer to an array of 5 ints.",explanation:"Operator [] has higher precedence than *. In int *arr[5], arr is an array of pointers. Parentheses in (*arr)[5] force arr to be a pointer.",hint:"Array of pointers vs Pointer to array.",level:"advanced"},{question:"Why should array sizes in C usually be defined using symbolic constants (#define or enum)?",shortAnswer:"To prevent magic numbers and allow single-point maintenance of buffer capacities.",explanation:"Defining #define MAX_STUDENTS 50 ensures that loop limits and memory buffers update synchronously when capacity requirements change.",hint:"Avoid hardcoded numbers in code.",level:"basic",codeExample:`#define MAX_STUDENTS 60
int marks[MAX_STUDENTS];`}],o=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_005: Arrays, Matrix Operations & Searching/Sorting\r
TOPIC 0: 1D Array Declaration, Memory Addresses & Indexing Mechanics\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE DEFINITIONS & PRINCIPLES\r
--------------------------------------------------------------------------------\r
- Array: A collection of elements of identical data type stored contiguously in RAM.\r
- Contiguous Allocation: Every element is placed immediately after the previous one.\r
- Zero-Based Indexing: Index 'i' represents the element offset multiplier from the base address.\r
- Formula for element address:\r
    Address(&arr[i]) = Base Address + (i * sizeof(Element_Type))\r
- Pointer Equivalence:\r
    arr[i]  ==  *(arr + i)  ==  *(i + arr)  ==  i[arr]\r
\r
2. DECLARATION & INITIALIZATION PATTERNS\r
--------------------------------------------------------------------------------\r
- Standard Declaration     : int scores[5];                 // Contains stack garbage!\r
- Complete Initialization  : int scores[5] = {85, 92, 78, 96, 88};\r
- Partial Initialization   : int scores[5] = {10, 20};      // scores[2..4] are 0!\r
- Zero-All Initialization  : int scores[5] = {0};           // All 5 elements are 0!\r
- Inferred Size            : int scores[] = {1, 2, 3};      // Compiler sets size = 3\r
- Designated Initializer   : int flags[10] = {[0]=1, [9]=99}; // C99 feature\r
\r
3. LENGTH CALCULATION RULE\r
--------------------------------------------------------------------------------\r
    int totalElements = sizeof(arr) / sizeof(arr[0]);\r
    (Note: This works only in the scope where the array is statically declared).\r
\r
4. COMMON PITFALLS & MEMORY SAFETY CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Out-of-Bounds Access: C does NOT perform runtime boundary checking.\r
    Accessing arr[5] on an array of size 5 leads to Undefined Behavior (UB)!\r
[✓] No Direct Assignment: arr1 = arr2 is illegal in C. Use memcpy or loops.\r
[✓] Stack Allocation Limit: Avoid huge arrays (e.g. int arr[1000000]) on the stack.\r
    Use static storage or heap dynamic allocation (malloc).\r
================================================================================\r
`;function l(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_005 · Topic 0"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Intermediate C · Data Sequences"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"1D Arrays, Contiguous Memory Architecture & Indexing Mechanics"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Explore how the C compiler maps one-dimensional arrays directly to contiguous physical RAM cells, understand zero-based offset arithmetic, and master array lifecycle management from declaration to boundary protection."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: Contiguous Memory & The Zero-Index Logic"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"A classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["In our Barrackpore laboratory, ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Debangshu"})," were writing a program to record physics lab test marks for 50 students. Swadeep initially declared 50 separate integer variables: ",e.jsx("code",{children:"m1, m2, m3... m50"}),"."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Sukanta Hui"})," asked the class: ",e.jsx("em",{children:'"How would you find the highest mark or calculate the class average without writing 50 separate if-statements?"'})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"💡 The Railway Train Analogy"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["Think of individual variables as detached houses scattered across Barrackpore and Shyamnagar. Finding them requires navigating to 50 distinct addresses. An ",e.jsx("strong",{children:"Array"}),", however, is like a ",e.jsx("strong",{children:"railway train"})," connected coach-to-coach in consecutive physical order. If you know where the locomotive starts (the base address ",e.jsx("code",{children:"&arr[0]"}),"), reaching coach ",e.jsx("code",{children:"i"})," simply requires taking ",e.jsx("code",{children:"i"})," uniform steps!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Contiguous RAM Memory Layout"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("text",{x:"460",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"Integer Array: int scores[5] = {85, 92, 78, 96, 88} (4 Bytes Per Element)"}),e.jsxs("g",{className:"transition-all duration-300 hover:opacity-90",children:[e.jsx("rect",{x:"50",y:"60",width:"150",height:"90",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"125",y:"95",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-lg",children:"85"}),e.jsx("text",{x:"125",y:"125",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"scores[0]"}),e.jsx("text",{x:"125",y:"180",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-mono",children:"0x7FFE00 (Base)"}),e.jsx("text",{x:"125",y:"200",textAnchor:"middle",fill:"#64748b",className:"text-[11px] font-mono",children:"*(scores + 0)"})]}),e.jsxs("g",{className:"transition-all duration-300 hover:opacity-90",children:[e.jsx("rect",{x:"210",y:"60",width:"150",height:"90",rx:"8",fill:"#1e293b",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"285",y:"95",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-lg",children:"92"}),e.jsx("text",{x:"285",y:"125",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"scores[1]"}),e.jsx("text",{x:"285",y:"180",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-mono",children:"0x7FFE04 (+4B)"}),e.jsx("text",{x:"285",y:"200",textAnchor:"middle",fill:"#64748b",className:"text-[11px] font-mono",children:"*(scores + 1)"})]}),e.jsxs("g",{className:"transition-all duration-300 hover:opacity-90",children:[e.jsx("rect",{x:"370",y:"60",width:"150",height:"90",rx:"8",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"445",y:"95",textAnchor:"middle",fill:"#34d399",className:"font-bold text-lg",children:"78"}),e.jsx("text",{x:"445",y:"125",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"scores[2]"}),e.jsx("text",{x:"445",y:"180",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-mono",children:"0x7FFE08 (+8B)"}),e.jsx("text",{x:"445",y:"200",textAnchor:"middle",fill:"#64748b",className:"text-[11px] font-mono",children:"*(scores + 2)"})]}),e.jsxs("g",{className:"transition-all duration-300 hover:opacity-90",children:[e.jsx("rect",{x:"530",y:"60",width:"150",height:"90",rx:"8",fill:"#1e293b",stroke:"#f472b6",strokeWidth:"2"}),e.jsx("text",{x:"605",y:"95",textAnchor:"middle",fill:"#f472b6",className:"font-bold text-lg",children:"96"}),e.jsx("text",{x:"605",y:"125",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"scores[3]"}),e.jsx("text",{x:"605",y:"180",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-mono",children:"0x7FFE0C (+12B)"}),e.jsx("text",{x:"605",y:"200",textAnchor:"middle",fill:"#64748b",className:"text-[11px] font-mono",children:"*(scores + 3)"})]}),e.jsxs("g",{className:"transition-all duration-300 hover:opacity-90",children:[e.jsx("rect",{x:"690",y:"60",width:"150",height:"90",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"765",y:"95",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-lg",children:"88"}),e.jsx("text",{x:"765",y:"125",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"scores[4]"}),e.jsx("text",{x:"765",y:"180",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-mono",children:"0x7FFE10 (+16B)"}),e.jsx("text",{x:"765",y:"200",textAnchor:"middle",fill:"#64748b",className:"text-[11px] font-mono",children:"*(scores + 4)"})]}),e.jsx("rect",{x:"50",y:"235",width:"790",height:"32",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"445",y:"256",textAnchor:"middle",fill:"#93c5fd",className:"text-xs font-mono",children:"Formula: Address(&scores[i]) = BaseAddress + (i * sizeof(int)) → O(1) Access Time"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Initialization & Memory Allocation"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"1. Static Stack Allocation"}),e.jsx("p",{className:"text-slate-300 font-mono text-emerald-400",children:"int arr[5];"}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Allocates 20 consecutive bytes on the current function stack frame. Elements are not cleared and hold random stack garbage until written."})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"2. Partial Initialization Rule"}),e.jsx("p",{className:"text-slate-300 font-mono text-emerald-400",children:"int arr[5] = {10, 20};"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["ISO C standard guarantees that any trailing unspecified slots are automatically zero-initialized (",e.jsx("code",{children:"arr[2]=0, arr[3]=0, arr[4]=0"}),")."]})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"3. Inferred Dimensioning"}),e.jsx("p",{className:"text-slate-300 font-mono text-emerald-400",children:"int arr[] = {1, 2, 3};"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["The C compiler automatically counts the initializer elements and fixes the array size at 3 (",e.jsx("code",{children:"sizeof(arr) = 12 bytes"}),")."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: 1D Array Contiguous Memory & Statistics Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The following program (",e.jsx("code",{children:"Array1DBasicsDemo.c"}),") demonstrates how 1D arrays allocate contiguous memory, prints physical byte addresses for each element, demonstrates both subscripting (",e.jsx("code",{children:"arr[i]"}),") and pointer offset notation (",e.jsx("code",{children:"*(arr + i)"}),"), and computes statistical aggregates."]}),e.jsx(t,{fileModule:s,title:"Array1DBasicsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 1D Array Contiguous Memory Layout & Traversal
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

Array Base Address (scores / &scores[0]): 000000E9E8BFF810
Element Size: 4 bytes | Total Array Size: 20 bytes

----------------------------------------------------------------------
Index   | Memory Address   | Value    | Subscript    | Pointer Offset
----------------------------------------------------------------------
[0]     | 000000E9E8BFF810   | 85       | scores[0]=85   | *(scores+0)=85  
[1]     | 000000E9E8BFF814   | 92       | scores[1]=92   | *(scores+1)=92  
[2]     | 000000E9E8BFF818   | 78       | scores[2]=78   | *(scores+2)=78  
[3]     | 000000E9E8BFF81C   | 96       | scores[3]=96   | *(scores+3)=96  
[4]     | 000000E9E8BFF820   | 88       | scores[4]=88   | *(scores+4)=88  
----------------------------------------------------------------------

📊 Array Statistical Summary:
 • Total Elements : 5
 • Sum of Scores  : 439
 • Class Average  : 87.80
 • Highest Score  : 96
 • Lowest Score   : 78`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Memory Safety Rules"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Out-of-Bounds Indexing:"})," C has zero runtime boundary protection. Accessing ",e.jsx("code",{children:"scores[5]"})," on a 5-element array accesses unowned stack memory and leads to Undefined Behavior (UB) or stack corruption!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Array Identifier is a Non-Modifiable Lvalue:"})," You cannot perform ",e.jsx("code",{children:"arr1 = arr2;"}),". To copy elements, use a ",e.jsx("code",{children:"for"})," loop or ",e.jsx("code",{children:"memcpy()"})," from ",e.jsx("code",{children:"<string.h>"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Massive Arrays on Stack:"})," Declaring ",e.jsx("code",{children:"int arr[10000000];"})," inside a function will exhaust stack limits (~1MB to 8MB) and instantly crash with a Segmentation Fault. Use ",e.jsx("code",{children:"static"})," or heap ",e.jsx("code",{children:"malloc()"})," instead."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["Why does ",e.jsx("code",{children:"i[arr]"})," compile and produce the exact same result as ",e.jsx("code",{children:"arr[i]"})," in C?",e.jsxs("em",{children:["(Hint: Look at the mathematical addition under the dereference operator: ",e.jsx("code",{children:"*(arr + i) == *(i + arr)"}),"!)"]})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_005 Topic 0 FAQs: 1D Arrays & Memory Layout",questions:i})}),e.jsx("section",{children:e.jsx(n,{content:o,title:"Module 002_005 Topic 0 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 0 Note",downloadFileName:"module_002_005_topic0_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Always remember: in C, arrays do not know their own length! Keep the array size in a dedicated constant or variable and pass it alongside the array pointer. — Sukanta Hui"})})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`#include <stdio.h>\r
\r
/**\r
 * ArrayPassingDecayDemo.c\r
 * Demonstrates array decay to pointer when passed to functions,\r
 * why sizeof(arr) evaluates to pointer size inside a function,\r
 * and how to modify array contents in-place.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
// Function 1: Displays array elements and shows sizeof(arr) vs sizeof(int*)\r
void printArray(const int arr[], int size) {\r
    printf("Inside printArray(): sizeof(arr) = %zu bytes (Decayed to pointer!)\\n", sizeof(arr));\r
    printf("Elements: [ ");\r
    for (int i = 0; i < size; i++) {\r
        printf("%d ", arr[i]);\r
    }\r
    printf("]\\n");\r
}\r
\r
// Function 2: Doubles each element in-place (Pass-by-reference simulation)\r
void doubleArrayElements(int *arr, int size) {\r
    for (int i = 0; i < size; i++) {\r
        *(arr + i) *= 2; // Equivalent to: arr[i] *= 2;\r
    }\r
}\r
\r
// Function 3: Calculates sum and returns average\r
double calculateAverage(const int *arr, int size) {\r
    int sum = 0;\r
    for (int i = 0; i < size; i++) {\r
        sum += arr[i];\r
    }\r
    return (double)sum / size;\r
}\r
\r
int main(void) {\r
    int numbers[5] = {10, 25, 40, 55, 70};\r
    int n = sizeof(numbers) / sizeof(numbers[0]);\r
\r
    printf("====================================================\\n");\r
    printf(" Passing Arrays to Functions & Array-to-Pointer Decay\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    printf("Inside main(): sizeof(numbers) = %zu bytes (Full array: 5 x 4B)\\n\\n", sizeof(numbers));\r
\r
    printf("1. Initial Array State:\\n");\r
    printArray(numbers, n);\r
\r
    printf("\\n2. Doubling All Array Elements In-Place...\\n");\r
    doubleArrayElements(numbers, n);\r
\r
    printf("\\n3. Modified Array State (Mutated via Base Pointer):\\n");\r
    printArray(numbers, n);\r
\r
    double avg = calculateAverage(numbers, n);\r
    printf("\\n📊 Calculated Average: %.2f\\n", avg);\r
\r
    return 0;\r
}\r
`,c=[{question:"What does 'array decaying to a pointer' mean in C?",shortAnswer:"When an array is passed as an argument or used in expressions, its name decays into a pointer to its first element (&arr[0]).",explanation:"C never passes whole arrays by value to functions. Instead, the memory address of the first element is copied onto the function's stack frame.",hint:"Array name converts into pointer to index 0.",level:"basic",codeExample:"void func(int arr[]) { /* arr is treated as int* arr */ }"},{question:"Why does sizeof(arr) return 8 (or 4 on 32-bit) instead of total array bytes when used inside a function?",shortAnswer:"Because inside the function parameter list, arr is just a pointer variable (int*), not the original array.",explanation:"The compiler converts void func(int arr[]) into void func(int *arr). Hence, sizeof(arr) evaluates to the size of a memory pointer (8 bytes on 64-bit CPU).",hint:"Function parameters cannot preserve array size metadata.",level:"intermediate"},{question:"Why must we always pass array length as a separate parameter to C functions?",shortAnswer:"Because the receiving function receives only a base pointer and has no way to determine the number of elements.",explanation:"Without a size parameter, the function would have no boundary limit, leading to reading or writing beyond the array into unallocated memory.",hint:"Pointers do not carry size information.",level:"basic",codeExample:"void processArray(int arr[], int size);"},{question:"Are the function prototypes void f(int arr[]) and void f(int *arr) identical in C?",shortAnswer:"Yes, in function parameter declarations, int arr[] is exact syntactic sugar for int *arr.",explanation:"Both declare a parameter of type int*. The compiler generates identical machine code for both declarations.",hint:"Brackets in parameter list decay to pointer.",level:"basic"},{question:"How can you prevent a function from accidentally modifying array elements?",shortAnswer:"By qualifying the array parameter with the const keyword (e.g. const int arr[]).",explanation:"Declaring const int *arr makes the elements read-only. Any attempt to write arr[i] = 10 triggers a compile-time error.",hint:"Use const for read-only array parameters.",level:"basic",codeExample:`void display(const int arr[], int size) {
    // arr[0] = 99; // COMPILE ERROR!
}`},{question:"Why does modifying array elements inside a function alter the original array in main()?",shortAnswer:"Because the function operates directly on the caller's memory via the passed base address.",explanation:"Even though the pointer itself is passed by value (copied), dereferencing it (arr[i] or *(arr + i)) modifies the exact memory cells allocated in main().",hint:"Pointers allow in-place modification of caller memory.",level:"intermediate"},{question:"In which two situations does an array name NOT decay into a pointer?",shortAnswer:"1. When used with the sizeof operator. 2. When used with the unary address-of operator (&).",explanation:"sizeof(arr) returns total array byte size. &arr returns a pointer to the entire array of type int(*)[N], not int*.",hint:"sizeof and unary & prevent array decay.",level:"advanced"},{question:"Can a C function return an entire static local array directly?",shortAnswer:"No, returning a pointer to a local stack array causes undefined behavior because the stack frame is destroyed upon function exit.",explanation:"Local variables on the stack are deallocated when the function returns. Returning their address creates a dangling pointer.",hint:"Never return pointers to local stack variables.",level:"intermediate",codeExample:`// DANGEROUS BUG:
int* badFunction() {
    int temp[5] = {1, 2, 3, 4, 5};
    return temp; // Warning: function returns address of local variable
}`},{question:"How can a C function safely return an array of data to the caller?",shortAnswer:"Either allocate memory dynamically on the heap via malloc(), or have the caller pass an output buffer.",explanation:"Heap memory allocated with malloc() persists after function return until explicitly freed. Alternatively, caller-allocated output buffers are safe and idiomatic.",hint:"Use malloc() or pass a destination buffer.",level:"intermediate"},{question:"What is the parameter syntax for passing a 2D array with fixed columns to a function?",shortAnswer:"void func(int arr[][COLS], int rows); (Column dimension must be specified).",explanation:"The compiler needs column width to compute row-major memory offset: base + (row * COLS + col) * sizeof(type).",hint:"Column size is mandatory for row-offset calculation.",level:"intermediate",codeExample:"void processMatrix(int matrix[][4], int rows);"},{question:"What happens if you pass a 2D array as void func(int **arr) without dynamic pointer setup?",shortAnswer:"It causes compiler warnings and runtime segmentation faults due to mismatched memory indirection.",explanation:"A contiguous 2D array int arr[3][3] is a single flat block in RAM, while int** expects an array of pointer addresses.",hint:"Flat 2D arrays are not equivalent to pointer-to-pointer **.",level:"advanced"},{question:"How can you pass a subarray (slice) of an array to a function in C?",shortAnswer:"By passing the address of the starting element: &arr[startIndex] or (arr + startIndex).",explanation:"Because functions accept a pointer and length, passing &arr[2] with length (n - 2) processes elements from index 2 onwards.",hint:"Pass offset pointer + reduced length.",level:"intermediate",codeExample:`int data[10] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9};
printArray(&data[3], 4); // Prints elements 3, 4, 5, 6`},{question:"What is the difference between void f(int *arr) and void f(int arr[10]) in a parameter list?",shortAnswer:"None. The compiler completely ignores the constant size 10 inside brackets in parameter declarations.",explanation:"Even with int arr[10], you can pass an array of 5 or 500 elements without compiler error, because it decays to int*.",hint:"Parameter array dimensions are discarded by compiler.",level:"intermediate"},{question:"What is the C99 static array parameter qualifier void f(int arr[static 10])?",shortAnswer:"It informs the compiler that the passed array will have at least 10 non-null elements.",explanation:"Allows compiler optimizations and static analysis warnings if NULL or an undersized array is passed.",hint:"Guarantees minimum element count for optimizer.",level:"advanced",codeExample:"void processBatch(int data[static 10]);"},{question:"How do you pass an array of pointers to a function?",shortAnswer:"Using void func(char *arr[], int n) or void func(char **arr, int n).",explanation:"An array of pointers decays into a pointer-to-pointer (type**).",hint:"Array of pointers decays to double pointer.",level:"intermediate"},{question:"How does passing arrays by pointer optimize execution speed and memory usage in C?",shortAnswer:"It avoids copying thousands of bytes by passing only a lightweight 8-byte memory address.",explanation:"Passing a 10,000-integer array (40KB) by pointer takes ~8 bytes on the stack and O(1) time, compared to copying 40KB in O(n) time.",hint:"Address passing avoids massive stack frame copying.",level:"basic"},{question:"What is an in-place array transformation function?",shortAnswer:"A function that modifies the input array without allocating secondary auxiliary array buffers.",explanation:"In-place operations have O(1) auxiliary space complexity, conserving system memory.",hint:"Zero extra memory allocation.",level:"basic"},{question:"How do you implement an in-place array swap function for two elements in C?",shortAnswer:"void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }",explanation:"Dereferencing *a and *b modifies the caller's array slots directly.",hint:"Dereference and swap temporary.",level:"basic",codeExample:`void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}`},{question:"Can an array decay when used as the operand of string literal initialization?",shortAnswer:'No. In char str[] = "hello";, the string literal initializes the array elements directly.',explanation:"The compiler copies the characters 'h','e','l','l','o','\\0' into the newly allocated stack array.",hint:"String literal initialization populates stack characters.",level:"intermediate"},{question:"What is the time complexity of passing an array to a function in C?",shortAnswer:"O(1) constant time.",explanation:"Only the pointer address is copied onto the CPU registers or stack, regardless of whether the array contains 5 elements or 5 million elements.",hint:"Constant time address push.",level:"basic"},{question:"What tool can detect out-of-bounds array accesses in C programs during testing?",shortAnswer:"AddressSanitizer (compiled with gcc -fsanitize=address) or Valgrind.",explanation:"AddressSanitizer inserts instrumentation around pointer and array dereferences to catch heap, stack, and global buffer overflows immediately.",hint:"gcc -fsanitize=address flag.",level:"intermediate"},{question:"How do you pass a variable-length 2D array (VLA) to a function in C99?",shortAnswer:"Pass dimensions first, followed by the 2D array: void func(int rows, int cols, int arr[rows][cols]);",explanation:"In C99, parameter order matters: row and column variables must precede the array parameter so the compiler knows the dimensions.",hint:"Dimensions must precede array parameter in signature.",level:"advanced",codeExample:"void displayVLA(int r, int c, int matrix[r][c]);"},{question:"Why should we avoid writing functions that assume fixed hardcoded array lengths?",shortAnswer:"It makes functions inflexible and prone to buffer overflow bugs when larger or smaller arrays are passed.",explanation:"Modular software design requires passing array length dynamically to handle arbitrary data sizes safely.",hint:"Always parameterize buffer sizes.",level:"basic"},{question:"What is the effect of const int * const arr in a function parameter?",shortAnswer:"Both the array elements and the pointer itself are constant and cannot be modified.",explanation:"const int* prevents modifying the data; * const arr prevents reassigning the pointer to another memory location inside the function.",hint:"Read-only data and immutable pointer.",level:"advanced"},{question:"What is the return type of a function that returns the index of a found element or -1 if not found?",shortAnswer:"int or ssize_t (signed integer).",explanation:"A signed integer is necessary so that negative values (-1) can signal an error or not-found status.",hint:"Signed integer allows returning -1 sentinel.",level:"basic"}],h=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_005: Arrays, Matrix Operations & Searching/Sorting\r
TOPIC 1: Passing Arrays to Functions & Array-to-Pointer Decay\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE CONCEPT: ARRAY DECAY\r
--------------------------------------------------------------------------------\r
- In C, arrays are NEVER passed by value to functions.\r
- When an array is passed as an argument, it automatically DECAYS into a pointer\r
  to its first element (&arr[0]).\r
- Function parameter signatures:\r
    void print(int arr[], int n);   <-- EXACTLY EQUIVALENT TO -->\r
    void print(int *arr, int n);\r
\r
2. WHY SIZEOF FAILS INSIDE FUNCTIONS\r
--------------------------------------------------------------------------------\r
- Inside caller (main):\r
    int arr[5];\r
    sizeof(arr) = 20 bytes (5 elements * 4 bytes).\r
- Inside receiving function:\r
    sizeof(arr) = 8 bytes (on 64-bit OS: size of pointer variable 'int*').\r
- RULE: Always pass the array length 'size' as a separate explicit parameter!\r
\r
3. MUTABILITY & THE 'CONST' SAFETY GUARD\r
--------------------------------------------------------------------------------\r
- In-Place Mutation: Modifying arr[i] inside a function modifies the caller's\r
  original array directly (pass-by-reference simulation).\r
- Read-Only Protection:\r
    void display(const int arr[], int size);\r
    (Using 'const' triggers a compile error if the function tries to write to arr).\r
\r
4. SUMMARY CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Pass array size explicitly in function signatures.\r
[✓] Use 'const' qualifiers for read-only array parameters.\r
[✓] Never return a pointer to a local stack array from a function!\r
[✓] In 2D arrays, specify column dimensions: void f(int matrix[][COLS], int rows);\r
================================================================================\r
`;function m(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_005 · Topic 1"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Modular Array Architecture"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Passing Arrays to Functions & Array-to-Pointer Decay Mechanics"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master how C transfers arrays into function scopes. Understand why arrays decay into base element pointers, why ",e.jsx("code",{children:"sizeof"})," changes inside functions, and how to safely modify data in-place or safeguard with ",e.jsx("code",{children:"const"}),"."]})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Envelope & Key Analogy"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom breakdown by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["During a lab session in Barrackpore, ",e.jsx("strong",{children:"Tuhina"})," wrote a function ",e.jsx("code",{children:"void calculate(int arr[])"})," and tried to calculate the number of elements inside the function using ",e.jsx("code",{children:"sizeof(arr)/sizeof(arr[0])"}),". To her surprise, the expression always returned ",e.jsx("strong",{children:"2"})," instead of the 100 elements she passed!"]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"🔑 The Warehouse vs Key Card Analogy"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["Imagine you have a huge warehouse in Shyamnagar containing 10,000 crates of goods. If you ask a contractor to inspect the goods, do you physically dismantle the entire warehouse and ship 10,000 crates to the contractor's desk? ",e.jsx("strong",{children:"Of course not!"})," You hand the contractor an envelope with the ",e.jsx("strong",{children:"GPS address and key card"})," to the warehouse."]}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["In C, arrays are never duplicated onto the function's stack frame. C passes only the ",e.jsx("strong",{children:"8-byte memory address of the first element"}),". Because the key card weighs only 8 bytes, measuring ",e.jsx("code",{children:"sizeof(arr)"})," inside the function measures the key card, not the warehouse!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Caller vs Callee Stack Frame Decay"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 300",className:"w-full min-w-[750px] font-sans",children:[e.jsx("rect",{x:"40",y:"40",width:"380",height:"220",rx:"12",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"230",y:"70",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"main() Stack Frame: numbers[5] (20 Bytes)"}),e.jsxs("g",{transform:"translate(60, 95)",children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"50",rx:"6",fill:"#1e293b",stroke:"#64748b"}),e.jsx("text",{x:"30",y:"30",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm",children:"10"}),e.jsx("text",{x:"30",y:"70",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px] font-mono",children:"[0] 0x100"}),e.jsx("rect",{x:"70",y:"0",width:"60",height:"50",rx:"6",fill:"#1e293b",stroke:"#64748b"}),e.jsx("text",{x:"100",y:"30",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm",children:"25"}),e.jsx("text",{x:"100",y:"70",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px] font-mono",children:"[1] 0x104"}),e.jsx("rect",{x:"140",y:"0",width:"60",height:"50",rx:"6",fill:"#1e293b",stroke:"#64748b"}),e.jsx("text",{x:"170",y:"30",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm",children:"40"}),e.jsx("text",{x:"170",y:"70",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px] font-mono",children:"[2] 0x108"}),e.jsx("rect",{x:"210",y:"0",width:"60",height:"50",rx:"6",fill:"#1e293b",stroke:"#64748b"}),e.jsx("text",{x:"240",y:"30",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm",children:"55"}),e.jsx("text",{x:"240",y:"70",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px] font-mono",children:"[3] 0x10C"}),e.jsx("rect",{x:"280",y:"0",width:"60",height:"50",rx:"6",fill:"#1e293b",stroke:"#64748b"}),e.jsx("text",{x:"310",y:"30",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm",children:"70"}),e.jsx("text",{x:"310",y:"70",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px] font-mono",children:"[4] 0x110"})]}),e.jsx("path",{d:"M 430 150 L 520 150",stroke:"#f59e0b",strokeWidth:"3",strokeDasharray:"6,6",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"475",y:"140",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-bold",children:"Decays to 0x100"}),e.jsx("rect",{x:"530",y:"40",width:"350",height:"220",rx:"12",fill:"#0f172a",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"705",y:"70",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-sm",children:"printArray(int *arr, int size) Frame"}),e.jsxs("g",{transform:"translate(560, 100)",children:[e.jsx("rect",{x:"0",y:"0",width:"130",height:"60",rx:"8",fill:"#1e293b",stroke:"#818cf8"}),e.jsx("text",{x:"65",y:"25",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-xs",children:"arr (Pointer)"}),e.jsx("text",{x:"65",y:"48",textAnchor:"middle",fill:"#38bdf8",className:"font-mono text-sm font-bold",children:"0x100"}),e.jsx("rect",{x:"150",y:"0",width:"130",height:"60",rx:"8",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"215",y:"25",textAnchor:"middle",fill:"#34d399",className:"font-bold text-xs",children:"size (Count)"}),e.jsx("text",{x:"215",y:"48",textAnchor:"middle",fill:"#fff",className:"font-mono text-sm font-bold",children:"5"})]}),e.jsx("rect",{x:"550",y:"190",width:"310",height:"50",rx:"6",fill:"#1e1e2e",stroke:"#334155"}),e.jsx("text",{x:"705",y:"212",textAnchor:"middle",fill:"#f472b6",className:"text-xs font-mono font-bold",children:"sizeof(arr) = 8 Bytes (Pointer Size)"}),e.jsx("text",{x:"705",y:"230",textAnchor:"middle",fill:"#94a3b8",className:"text-[11px]",children:"Modifying *(arr + i) mutates main's memory!"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Parameter Equivalence & Const Safety"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"Equivalent Parameter Signatures"}),e.jsx("p",{className:"text-slate-300",children:"The C compiler treats all four signatures identically:"}),e.jsxs("ul",{className:"space-y-1 font-mono text-emerald-400 bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("li",{children:"1. void f(int *arr, int n);"}),e.jsx("li",{children:"2. void f(int arr[], int n);"}),e.jsx("li",{children:"3. void f(int arr[5], int n); // 5 is ignored!"}),e.jsx("li",{children:"4. void f(int arr[static 5], int n); // C99 hint"})]})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-3",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-sm",children:"Read-Only Safety with Const"}),e.jsx("p",{className:"text-slate-300",children:"Protect callers from accidental data mutations:"}),e.jsxs("div",{className:"font-mono text-xs bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-sky-400",children:"void printArray(const int *arr, int n) {"}),e.jsx("p",{className:"text-rose-400",children:"  // arr[0] = 99; // COMPILE ERROR!"}),e.jsx("p",{className:"text-slate-300",children:'  printf("%d", arr[0]); // Allowed'}),e.jsx("p",{className:"text-sky-400",children:"}"})]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Passing Arrays & In-Place Mutation Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"ArrayPassingDecayDemo.c"}),") demonstrates passing arrays into functions, proves that ",e.jsx("code",{children:"sizeof(arr)"})," evaluates to pointer size inside functions, and demonstrates in-place mutation and ",e.jsx("code",{children:"const"}),"-protected summation."]}),e.jsx(t,{fileModule:d,title:"ArrayPassingDecayDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 Passing Arrays to Functions & Array-to-Pointer Decay
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

Inside main(): sizeof(numbers) = 20 bytes (Full array: 5 x 4B)

1. Initial Array State:
Inside printArray(): sizeof(arr) = 8 bytes (Decayed to pointer!)
Elements: [ 10 25 40 55 70 ]

2. Doubling All Array Elements In-Place...

3. Modified Array State (Mutated via Base Pointer):
Inside printArray(): sizeof(arr) = 8 bytes (Decayed to pointer!)
Elements: [ 20 50 80 110 140 ]

📊 Calculated Average: 80.00`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Never Compute Array Length Inside a Function:"})," Writing ",e.jsx("code",{children:"int len = sizeof(arr)/sizeof(arr[0])"})," inside a function always divides 8 by 4, giving 2! Always pass ",e.jsx("code",{children:"size"})," explicitly."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Never Return a Local Stack Array:"})," A function returning ",e.jsx("code",{children:"int*"})," pointing to a local array returns a deallocated stack address, creating a catastrophic dangling pointer."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Qualify Read-Only Array Functions with ",e.jsx("code",{children:"const"}),":"]})," Always write ",e.jsx("code",{children:"const int arr[]"})," if the function only reads data."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["How can you pass only the second half of an array (from index ",e.jsx("code",{children:"n/2"})," to ",e.jsx("code",{children:"n-1"}),") to a printing function without creating a new copy?",e.jsxs("em",{children:["(Hint: Pass ",e.jsx("code",{children:"&arr[n/2]"})," as the base pointer and ",e.jsx("code",{children:"n - (n/2)"})," as the length!)"]})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_005 Topic 1 FAQs: Passing Arrays & Decay",questions:c})}),e.jsx("section",{children:e.jsx(n,{content:h,title:"Module 002_005 Topic 1 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 1 Note",downloadFileName:"module_002_005_topic1_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Array decay is one of C's greatest performance optimizations because it turns high-cost multi-kilobyte data copies into an instantaneous single pointer passing operation. Embrace pointers and always pass sizes! — Sukanta Hui"})})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),x=`#include <stdio.h>\r
\r
/**\r
 * SearchingAlgorithmsDemo.c\r
 * Demonstrates Linear Search O(n) on unsorted data vs\r
 * Binary Search O(log n) on sorted data with step counters.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
// 1. Linear Search: Works on unsorted or sorted arrays (Time: O(n))\r
int linearSearch(const int arr[], int size, int target, int *comparisonCount) {\r
    *comparisonCount = 0;\r
    for (int i = 0; i < size; i++) {\r
        (*comparisonCount)++;\r
        if (arr[i] == target) {\r
            return i; // Found at index i\r
        }\r
    }\r
    return -1; // Target not found\r
}\r
\r
// 2. Binary Search: Requires array to be sorted in ascending order (Time: O(log n))\r
int binarySearch(const int arr[], int size, int target, int *comparisonCount) {\r
    int low = 0;\r
    int high = size - 1;\r
    *comparisonCount = 0;\r
\r
    while (low <= high) {\r
        (*comparisonCount)++;\r
        // Prevent integer overflow with low + (high - low) / 2\r
        int mid = low + (high - low) / 2;\r
\r
        if (arr[mid] == target) {\r
            return mid; // Target found at index mid\r
        }\r
        if (arr[mid] < target) {\r
            low = mid + 1; // Search right half\r
        } else {\r
            high = mid - 1; // Search left half\r
        }\r
    }\r
    return -1; // Target not found\r
}\r
\r
int main(void) {\r
    // Sorted array of student roll numbers\r
    int rolls[] = {102, 108, 115, 120, 134, 142, 150, 168, 175, 190, 205, 220};\r
    int n = sizeof(rolls) / sizeof(rolls[0]);\r
    int target = 175;\r
    int comparisons = 0;\r
\r
    printf("====================================================\\n");\r
    printf(" Searching Algorithms: Linear Search vs Binary Search\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    printf("Dataset: [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", rolls[i]);\r
    printf("] (Size: %d)\\n\\n", n);\r
\r
    // Linear Search Execution\r
    printf("🔍 1. Running Linear Search for Roll #%d...\\n", target);\r
    int idxLinear = linearSearch(rolls, n, target, &comparisons);\r
    if (idxLinear != -1) {\r
        printf("   ✓ Found at index [%d] in %d comparisons (Time: O(n))\\n\\n", idxLinear, comparisons);\r
    } else {\r
        printf("   ✗ Not found after %d comparisons\\n\\n", comparisons);\r
    }\r
\r
    // Binary Search Execution\r
    printf("⚡ 2. Running Binary Search for Roll #%d...\\n", target);\r
    int idxBinary = binarySearch(rolls, n, target, &comparisons);\r
    if (idxBinary != -1) {\r
        printf("   ✓ Found at index [%d] in %d comparisons (Time: O(log n))\\n\\n", idxBinary, comparisons);\r
    } else {\r
        printf("   ✗ Not found after %d comparisons\\n\\n", comparisons);\r
    }\r
\r
    // Benchmark search on element not in dataset\r
    target = 999;\r
    printf("🔎 3. Worst-Case Search (Missing Element #%d):\\n", target);\r
    linearSearch(rolls, n, target, &comparisons);\r
    printf("   • Linear Search required: %d comparisons (Full array scan)\\n", comparisons);\r
    binarySearch(rolls, n, target, &comparisons);\r
    printf("   • Binary Search required: %d comparisons (Logarithmic tree halving)\\n", comparisons);\r
\r
    return 0;\r
}\r
`,p=[{question:"What is Linear Search and what are its best and worst case time complexities?",shortAnswer:"Linear Search checks every element sequentially. Best Case: O(1) (found at index 0); Worst/Average Case: O(n).",explanation:"Linear search starts from index 0 and compares each element with the target value until found or until the array terminates.",hint:"Sequential check from first to last.",level:"basic"},{question:"What is the mandatory prerequisite for executing Binary Search on an array?",shortAnswer:"The array elements MUST be sorted in either ascending or descending order.",explanation:"Binary search relies on order to determine whether the target lies in the left half or right half of the current interval.",hint:"Sorted sequence is mandatory.",level:"basic"},{question:"What is the time complexity of Binary Search in best, average, and worst cases?",shortAnswer:"Best Case: O(1) (target is middle element); Average & Worst Case: O(log2 n).",explanation:"Because each comparison cuts the remaining search space exactly in half, an array of 1,000,000 elements requires at most ~20 comparisons (log2(1000000) ≈ 19.93).",hint:"Logarithmic halving: O(log n).",level:"basic"},{question:"Why should we calculate mid as low + (high - low) / 2 instead of (low + high) / 2?",shortAnswer:"To prevent potential integer overflow when low and high are very large integers.",explanation:"If (low + high) exceeds 2,147,483,647 (INT_MAX), it wraps around to a negative number, causing an invalid memory access or segmentation fault.",hint:"Prevents INT_MAX integer overflow.",level:"intermediate",codeExample:"int mid = low + (high - low) / 2; // Safe from integer overflow"},{question:"How many comparisons does Binary Search need for an array of size 1024 in the worst case?",shortAnswer:"11 comparisons (log2(1024) + 1 = 10 + 1 = 11).",explanation:"At each step: 1024 -> 512 -> 256 -> 128 -> 64 -> 32 -> 16 -> 8 -> 4 -> 2 -> 1 -> done.",hint:"2^10 = 1024.",level:"basic"},{question:"When is Linear Search preferable over Binary Search?",shortAnswer:"When the array is unsorted, very small (n < 10), or only searched once.",explanation:"Sorting an unsorted array takes O(n log n) time. If you only search once, doing Linear Search O(n) is faster than Sorting + Binary Search.",hint:"One-off search on unsorted data.",level:"intermediate"},{question:"How do you implement Binary Search recursively in C?",shortAnswer:"Pass low and high indices; call binarySearch(arr, low, mid - 1, key) or (arr, mid + 1, high, key).",explanation:"The base condition is if (low > high) return -1;. Each recursive call handles a halved range on the call stack.",hint:"Base case: low > high.",level:"intermediate",codeExample:`int binarySearchRec(int arr[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (arr[mid] == key) return mid;
    if (arr[mid] > key) return binarySearchRec(arr, low, mid - 1, key);
    return binarySearchRec(arr, mid + 1, high, key);
}`},{question:"What is the space complexity of iterative vs recursive Binary Search in C?",shortAnswer:"Iterative: O(1) auxiliary space; Recursive: O(log n) stack frame space.",explanation:"Iterative search modifies loop variables without extra stack allocations. Recursive search places log2 n function frames on the stack.",hint:"Iterative uses constant memory; recursion uses stack frames.",level:"intermediate"},{question:"How do you find the first occurrence (lower bound) of a duplicate element using Binary Search?",shortAnswer:"When arr[mid] == target, save mid and continue searching in the left half (high = mid - 1).",explanation:"Do not stop immediately at the first match. Keep narrowing high = mid - 1 until the search interval collapses.",hint:"high = mid - 1 on match to find leftmost duplicate.",level:"advanced"},{question:"How do you find the last occurrence (upper bound) of a duplicate element using Binary Search?",shortAnswer:"When arr[mid] == target, save mid and continue searching in the right half (low = mid + 1).",explanation:"Setting low = mid + 1 pushes the search boundary towards higher indices to locate the rightmost instance.",hint:"low = mid + 1 on match to find rightmost duplicate.",level:"advanced"},{question:"What is Sentinel Linear Search and how does it optimize standard linear search?",shortAnswer:"It places the search key at the end of the array to eliminate the loop boundary condition (i < n).",explanation:"Saves one comparison per iteration by only testing arr[i] == target inside the loop.",hint:"Places target at arr[n-1] to remove boundary check.",level:"advanced"},{question:"What standard C library function implements Binary Search?",shortAnswer:"bsearch() defined in <stdlib.h>.",explanation:"bsearch() takes a key, array pointer, element count, element size, and a comparator function pointer.",hint:"bsearch() in stdlib.h.",level:"intermediate",codeExample:`#include <stdlib.h>
int *res = bsearch(&key, arr, n, sizeof(int), compareInts);`},{question:"What is Ternary Search and how does its complexity compare to Binary Search?",shortAnswer:"Ternary Search splits the array into three parts (2 mid points) with O(log3 n) comparisons.",explanation:"Although log3 n has fewer recursive levels, it performs 2 comparisons per level (total ~4 log3 n vs ~2 log2 n), making it slightly slower than Binary Search in practice.",hint:"Divides space into three parts using mid1 and mid2.",level:"advanced"},{question:"How do you search for an element in a 2D sorted matrix (sorted row-wise and column-wise)?",shortAnswer:"Start at the top-right corner (or bottom-left) in O(rows + cols) time.",explanation:"If current element > target, move left (col--). If current element < target, move down (row++).",hint:"Top-right staircase search in O(M + N).",level:"advanced"},{question:"What is the return value of Linear Search or Binary Search when the target element is missing?",shortAnswer:"Conventionally -1 (an invalid array index).",explanation:"Because valid array indices in C range from 0 to n - 1, returning -1 unambiguously signals a missing key.",hint:"Sentinel value -1 indicates not found.",level:"basic"},{question:"Can Binary Search be applied to a Singly Linked List effectively?",shortAnswer:"No, because linked lists do not support O(1) random access to the middle node.",explanation:"Finding the middle node of a linked list takes O(n) time, destroying the O(log n) efficiency.",hint:"Lack of constant-time indexing ruins logarithmic speed.",level:"intermediate"},{question:"What is Exponential Search and when is it useful?",shortAnswer:"Finding a range [2^(k-1), 2^k] where target exists, then applying Binary Search.",explanation:"Useful for unbounded (infinite) arrays or streaming data where the array length is unknown beforehand.",hint:"Doubling step search followed by binary search.",level:"advanced"},{question:"What is Interpolation Search and what is its average time complexity on uniformly distributed data?",shortAnswer:"Interpolation Search predicts probe position using numerical value interpolation in O(log log n) time.",explanation:"Like searching for a name starting with 'Z' near the back of a physical telephone directory instead of the middle.",hint:"O(log log n) probe on uniform distribution.",level:"advanced"},{question:"What happens in Binary Search if the array is sorted in descending order?",shortAnswer:"The branching conditions must be inverted: if (arr[mid] < target) high = mid - 1; else low = mid + 1;.",explanation:"Larger elements reside at lower indices and smaller elements reside at higher indices.",hint:"Invert low and high updates for descending order.",level:"intermediate"},{question:"How does caching affect Linear Search performance on modern CPUs?",shortAnswer:"Linear search achieves maximum CPU memory bandwidth due to hardware sequential prefetching.",explanation:"For small arrays (n < 64), linear search is often faster than binary search because all elements sit in the same L1 cache line.",hint:"Hardware prefetchers love sequential memory reads.",level:"advanced"},{question:"What is the worst-case number of comparisons in Linear Search for an array of size n?",shortAnswer:"n comparisons (when the element is at index n - 1 or absent).",explanation:"Every single element from 0 to n - 1 must be evaluated before concluding.",hint:"Evaluates all n items.",level:"basic"},{question:"How can we write a generic linear search function in C that works for any data type?",shortAnswer:"Using void* pointers, element size, and a custom comparator function pointer.",explanation:"Calculate byte offsets as (char*)base + i * elemSize and call comparator(target, currentPtr).",hint:"Generic void* + comparator pointer.",level:"advanced",codeExample:"int genericLinearSearch(const void *base, size_t n, size_t size, const void *key, int (*cmp)(const void*, const void*));"},{question:"How do you count the total occurrences of a target number in a sorted array in O(log n) time?",shortAnswer:"(lastOccurrenceIndex - firstOccurrenceIndex + 1) using two Binary Searches.",explanation:"One binary search finds the first index; second binary search finds the last index.",hint:"Upper bound minus lower bound + 1.",level:"intermediate"},{question:"What is the peak element in an array and how can it be found in O(log n)?",shortAnswer:"An element greater than its immediate neighbors. Binary search moves toward the side with the larger neighbor.",explanation:"If arr[mid] < arr[mid + 1], a peak is guaranteed to exist on the right side (low = mid + 1).",hint:"Follow the ascending slope using binary search.",level:"advanced"},{question:"Why should we avoid modifying array elements while performing a binary search?",shortAnswer:"Mutating elements breaks the sorted ordering invariant, leading to unpredictable or false negative search results.",explanation:"Binary search strictly assumes that the array remains immutable and sorted throughout the lookup.",hint:"Sorted invariant must remain undisturbed.",level:"basic"}],f=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_005: Arrays, Matrix Operations & Searching/Sorting\r
TOPIC 2: Searching Algorithms: Linear Search vs Binary Search\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LINEAR SEARCH (SEQUENTIAL SEARCH)\r
--------------------------------------------------------------------------------\r
- Concept: Iterates from index 0 to n-1, comparing arr[i] with target.\r
- Prerequisite: Works on ANY array (unsorted or sorted).\r
- Time Complexity:\r
    • Best Case   : O(1) (Target is at index 0)\r
    • Worst Case  : O(n) (Target is at last index or absent)\r
    • Average Case: O(n)\r
- Space Complexity: O(1) auxiliary space.\r
\r
2. BINARY SEARCH (DIVIDE & CONQUER)\r
--------------------------------------------------------------------------------\r
- Concept: Repeatedly divides the search range in half.\r
- MANDATORY Prerequisite: Array MUST be sorted in ascending/descending order.\r
- Safe Midpoint Formula:\r
    int mid = low + (high - low) / 2;  // Avoids (low + high) integer overflow!\r
- Time Complexity:\r
    • Best Case   : O(1) (Target is at middle index)\r
    • Worst Case  : O(log2 n)\r
    • Average Case: O(log2 n)\r
- Space Complexity:\r
    • Iterative: O(1)\r
    • Recursive: O(log n) call stack frames.\r
\r
3. COMPARISON BENCHMARK (ARRAY OF 1,000,000 ELEMENTS)\r
--------------------------------------------------------------------------------\r
- Linear Search: Up to 1,000,000 comparisons.\r
- Binary Search: Maximum 20 comparisons! (log2(1000000) ≈ 19.93)\r
\r
4. BEST PRACTICES & SUMMARY CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Use Linear Search for small (n < 15) or one-off searches on unsorted data.\r
[✓] Use Binary Search when frequent lookups are performed on sorted datasets.\r
[✓] Always calculate mid with \`low + (high - low) / 2\`.\r
[✓] Return -1 as sentinel value when target is missing.\r
================================================================================\r
`;function u(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_005 · Topic 2"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Algorithmic Search Foundations"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Searching Algorithms: Linear Search vs. Binary Search & Complexity Analysis"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Compare sequential linear scanning against logarithmic divide-and-conquer binary search. Master step-by-step trace mechanics, calculate best/average/worst case bounds, and understand integer overflow safeguards."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Dictionary Lookup & Guessing Game"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["In our lab, ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Swadeep"})," were challenged to find a contact number in a telephone directory of 1,000,000 citizens in Barrackpore and Naihati."]}),e.jsxs("p",{children:["Abhronila proposed starting from page 1 and reading every single name line-by-line (",e.jsx("strong",{children:"Linear Search"}),"). If the desired person was on page 999,999, it would take hours!"]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"📖 The Power of Logarithmic Halving (Binary Search)"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["Because a telephone directory is already sorted alphabetically, Swadeep opened the directory exactly in the middle. Seeing that the target name starts with 'S', he instantly discarded the first 500,000 names! With each split, the remaining space halves: 1,000,000 → 500,000 → 250,000... In just ",e.jsx("strong",{children:"20 flips"})," ($2^",20," = 1,048,576$), he found the exact entry! That is the difference between $O(n)$ and $O(\\log n)$."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Binary Search Divide-and-Conquer Trace"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 300",className:"w-full min-w-[750px] font-sans",children:[e.jsx("text",{x:"460",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"Binary Search on Target = 175 | Step-by-Step Halving Trace"}),e.jsxs("g",{transform:"translate(40, 60)",children:[e.jsx("text",{x:"0",y:"20",fill:"#f59e0b",className:"font-bold text-xs",children:"Step 1: low=0, high=11, mid=5 [142 < 175] → Search Right Half (low = 6)"}),e.jsx("rect",{x:"0",y:"30",width:"840",height:"35",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("rect",{x:"350",y:"30",width:"70",height:"35",rx:"6",fill:"#e11d48",opacity:"0.6"}),e.jsx("text",{x:"385",y:"53",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs font-bold",children:"142 (mid)"})]}),e.jsxs("g",{transform:"translate(40, 140)",children:[e.jsx("text",{x:"0",y:"20",fill:"#f59e0b",className:"font-bold text-xs",children:"Step 2: low=6, high=11, mid=8 [175 == 175] → MATCH FOUND! Index = 8"}),e.jsx("rect",{x:"0",y:"30",width:"420",height:"35",rx:"6",fill:"#0f172a",stroke:"#334155",opacity:"0.4"}),e.jsx("text",{x:"210",y:"53",textAnchor:"middle",fill:"#64748b",className:"text-xs",children:"Discarded Left Half (0..5)"}),e.jsx("rect",{x:"420",y:"30",width:"420",height:"35",rx:"6",fill:"#1e293b",stroke:"#38bdf8"}),e.jsx("rect",{x:"560",y:"30",width:"70",height:"35",rx:"6",fill:"#10b981"}),e.jsx("text",{x:"595",y:"53",textAnchor:"middle",fill:"#fff",className:"font-mono text-xs font-bold",children:"175 (Found!)"})]}),e.jsx("rect",{x:"40",y:"240",width:"840",height:"40",rx:"8",fill:"#1e1e2e",stroke:"#334155"}),e.jsx("text",{x:"460",y:"265",textAnchor:"middle",fill:"#34d399",className:"text-xs font-mono font-bold",children:"✓ Linear Search took 9 comparisons | Binary Search took only 2 comparisons!"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Algorithm Complexity Comparison"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs md:text-sm text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300 uppercase text-[11px] font-bold",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Algorithm"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Array Requirement"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Best Case"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Average Case"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Worst Case"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Space Complexity"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300 bg-slate-900/60",children:[e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"Linear Search"}),e.jsx("td",{className:"p-3",children:"Unsorted or Sorted"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-3 text-amber-400 font-mono",children:"O(n)"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n)"}),e.jsx("td",{className:"p-3 font-mono",children:"O(1)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-400",children:"Binary Search (Iterative)"}),e.jsx("td",{className:"p-3 font-semibold text-rose-300",children:"Must Be Sorted!"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(log n)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(log n)"}),e.jsx("td",{className:"p-3 font-mono",children:"O(1)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-indigo-400",children:"Binary Search (Recursive)"}),e.jsx("td",{className:"p-3 font-semibold text-rose-300",children:"Must Be Sorted!"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(log n)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(log n)"}),e.jsx("td",{className:"p-3 text-amber-400 font-mono",children:"O(log n) Stack"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Search Algorithms Benchmark Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"SearchingAlgorithmsDemo.c"}),") demonstrates both Linear and Binary search side-by-side with step comparisons counters on identical datasets."]}),e.jsx(t,{fileModule:x,title:"SearchingAlgorithmsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 Searching Algorithms: Linear Search vs Binary Search
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

Dataset: [ 102 108 115 120 134 142 150 168 175 190 205 220 ] (Size: 12)

🔍 1. Running Linear Search for Roll #175...
   ✓ Found at index [8] in 9 comparisons (Time: O(n))

⚡ 2. Running Binary Search for Roll #175...
   ✓ Found at index [8] in 2 comparisons (Time: O(log n))

🔎 3. Worst-Case Search (Missing Element #999):
   • Linear Search required: 12 comparisons (Full array scan)
   • Binary Search required: 4 comparisons (Logarithmic tree halving)`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Applying Binary Search on Unsorted Data:"})," Binary search will fail silently or return false negatives if the dataset is not strictly ordered."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Integer Overflow in Midpoint Calculation:"})," Never write ",e.jsx("code",{children:"(low + high) / 2"}),". When indices are large, their sum can exceed ",e.jsx("code",{children:"INT_MAX"}),". Always use ",e.jsx("code",{children:"low + (high - low) / 2"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Infinite Loop in Binary Search:"})," Ensure loop updates adjust boundaries strictly: ",e.jsx("code",{children:"low = mid + 1"})," or ",e.jsx("code",{children:"high = mid - 1"}),". Omitting the ",e.jsx("code",{children:"+1"})," or ",e.jsx("code",{children:"-1"})," causes an infinite loop when ",e.jsx("code",{children:"low == high"}),"."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["If you have an unsorted array of 1,000,000 elements and you only need to perform a ",e.jsx("strong",{children:"single search"}),", is it faster to sort the array first (taking $O(n \\log n)$) and then do Binary Search, or just do a single Linear Search ($O(n)$)?",e.jsx("em",{children:"(Hint: $O(n) < O(n \\log n)$!)"})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_005 Topic 2 FAQs: Searching Algorithms",questions:p})}),e.jsx("section",{children:e.jsx(n,{content:f,title:"Module 002_005 Topic 2 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 2 Note",downloadFileName:"module_002_005_topic2_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Always test your Binary Search with boundary conditions: searching for the first element, last element, and an element smaller than all or greater than all elements in the array! — Sukanta Hui"})})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),y=`#include <stdio.h>\r
#include <string.h>\r
\r
/**\r
 * SortingAlgorithmsDemo.c\r
 * Demonstrates Bubble Sort (with early-exit flag), Selection Sort (min index tracking),\r
 * and Insertion Sort (shifting) with step-by-step pass logging.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
void printArray(const char *label, const int arr[], int n) {\r
    printf("%-20s: [ ", label);\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("]\\n");\r
}\r
\r
// 1. Optimized Bubble Sort: Repeatedly swaps adjacent out-of-order elements\r
void bubbleSort(int arr[], int n) {\r
    int passes = 0, swaps = 0;\r
    for (int i = 0; i < n - 1; i++) {\r
        int swapped = 0;\r
        passes++;\r
        for (int j = 0; j < n - 1 - i; j++) {\r
            if (arr[j] > arr[j + 1]) {\r
                int temp = arr[j];\r
                arr[j] = arr[j + 1];\r
                arr[j + 1] = temp;\r
                swapped = 1;\r
                swaps++;\r
            }\r
        }\r
        // If no two elements were swapped in inner loop, array is already sorted!\r
        if (!swapped) break;\r
    }\r
    printf("   ↳ Bubble Sort finished in %d passes (%d swaps)\\n", passes, swaps);\r
}\r
\r
// 2. Selection Sort: Finds minimum in unsorted subarray and swaps to current index\r
void selectionSort(int arr[], int n) {\r
    int swaps = 0;\r
    for (int i = 0; i < n - 1; i++) {\r
        int minIdx = i;\r
        for (int j = i + 1; j < n; j++) {\r
            if (arr[j] < arr[minIdx]) {\r
                minIdx = j;\r
            }\r
        }\r
        if (minIdx != i) {\r
            int temp = arr[i];\r
            arr[i] = arr[minIdx];\r
            arr[minIdx] = temp;\r
            swaps++;\r
        }\r
    }\r
    printf("   ↳ Selection Sort finished with %d swaps (Min-index selection)\\n", swaps);\r
}\r
\r
// 3. Insertion Sort: Inserts each element into its correct sorted position by shifting\r
void insertionSort(int arr[], int n) {\r
    int shifts = 0;\r
    for (int i = 1; i < n; i++) {\r
        int key = arr[i];\r
        int j = i - 1;\r
\r
        // Shift elements greater than key one position ahead\r
        while (j >= 0 && arr[j] > key) {\r
            arr[j + 1] = arr[j];\r
            j--;\r
            shifts++;\r
        }\r
        arr[j + 1] = key;\r
    }\r
    printf("   ↳ Insertion Sort finished with %d shifts (Card-hand insertion)\\n", shifts);\r
}\r
\r
int main(void) {\r
    int original[] = {64, 25, 12, 22, 11, 90, 45};\r
    int n = sizeof(original) / sizeof(original[0]);\r
    int copy[7];\r
\r
    printf("====================================================\\n");\r
    printf(" C Sorting Algorithms: Bubble, Selection & Insertion\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    printArray("Initial Unsorted Array", original, n);\r
    printf("\\n");\r
\r
    // 1. Run Bubble Sort\r
    memcpy(copy, original, sizeof(original));\r
    bubbleSort(copy, n);\r
    printArray("Bubble Sorted", copy, n);\r
    printf("\\n");\r
\r
    // 2. Run Selection Sort\r
    memcpy(copy, original, sizeof(original));\r
    selectionSort(copy, n);\r
    printArray("Selection Sorted", copy, n);\r
    printf("\\n");\r
\r
    // 3. Run Insertion Sort\r
    memcpy(copy, original, sizeof(original));\r
    insertionSort(copy, n);\r
    printArray("Insertion Sorted", copy, n);\r
\r
    return 0;\r
}\r
`,b=[{question:"How does the Bubble Sort algorithm work in C?",shortAnswer:"Repeatedly steps through the array, compares adjacent elements, and swaps them if they are in wrong order.",explanation:"With each pass, the largest unsorted element 'bubbles up' to its final position at the end of the array. An array of size n requires up to n - 1 passes.",hint:"Adjacent pairwise comparison and bubble up.",level:"basic"},{question:"What is the best-case time complexity of an optimized Bubble Sort with a swapped flag?",shortAnswer:"O(n) linear time.",explanation:"If no swaps occur during the first pass, the flag remains 0 and the algorithm breaks out immediately, detecting that the array is already sorted.",hint:"Single pass with swapped == 0 check gives O(n).",level:"basic",codeExample:"if (!swapped) break;"},{question:"How does Selection Sort work and how many swaps does it perform?",shortAnswer:"Finds the minimum element from the unsorted subarray and swaps it with the first unsorted position.",explanation:"Selection sort performs at most n - 1 swaps in the entire sort, making it ideal when write operations to memory are expensive (e.g. Flash/EEPROM).",hint:"Minimum element selection; maximum n - 1 swaps.",level:"basic"},{question:"What is the time complexity of Selection Sort in best, average, and worst cases?",shortAnswer:"O(n^2) in ALL cases (best, average, worst).",explanation:"Selection sort always executes both nested loops to locate the minimum index, regardless of whether the array was already sorted.",hint:"Always O(n^2) comparisons.",level:"basic"},{question:"How does Insertion Sort work and what real-world analogy describes it?",shortAnswer:"Builds the sorted array one item at a time by shifting larger elements right and inserting the key in its correct spot.",explanation:"Similar to sorting playing cards in your hand: you take the next card and slide it into its proper place among previously sorted cards.",hint:"Card sorting in hand via right shifts.",level:"basic"},{question:"What is the best-case time complexity of Insertion Sort and when does it occur?",shortAnswer:"O(n) time when the input array is already sorted.",explanation:"The inner while loop condition arr[j] > key immediately evaluates to false, causing only 1 comparison and 0 shifts per outer iteration.",hint:"O(n) on sorted data.",level:"basic"},{question:"What is a 'Stable Sorting Algorithm' and which elementary sorting algorithms are stable?",shortAnswer:"A sort is stable if it preserves the relative order of duplicate keys. Bubble Sort and Insertion Sort are stable; Selection Sort is unstable.",explanation:"Selection sort can jump a minimum element across identical elements, disturbing their original order.",hint:"Maintains relative order of equal elements.",level:"intermediate"},{question:"What is an 'In-Place Sorting Algorithm'?",shortAnswer:"An algorithm that sorts the array using only O(1) auxiliary memory beyond the input array.",explanation:"Bubble Sort, Selection Sort, and Insertion Sort all operate in-place with O(1) extra space.",hint:"O(1) extra memory requirement.",level:"basic"},{question:"Why is Insertion Sort preferred for small arrays or nearly sorted streaming data?",shortAnswer:"Low constant factor overhead, O(n) best-case adaptive performance, and cache-friendly sequential shifts.",explanation:"Modern hybrid sorting algorithms like Timsort (used in Python and Java) and Introsort (in C++ std::sort) use Insertion Sort for subarrays with n < 16.",hint:"Extremely fast on small and almost-sorted datasets.",level:"intermediate"},{question:"How many total comparisons are performed in standard Bubble Sort for an array of size n in worst case?",shortAnswer:"n(n - 1) / 2 comparisons.",explanation:"Pass 1: (n-1), Pass 2: (n-2)... Pass n-1: 1. Sum = n(n-1)/2, which is O(n^2).",hint:"Sum of integers from 1 to n - 1.",level:"basic"},{question:"How do you sort an array of student structs based on marks in descending order using Bubble Sort?",shortAnswer:"Compare s[j].marks < s[j + 1].marks and swap the entire struct.",explanation:"Inverting the comparison operator from > to < sorts the array in descending order.",hint:"Use < for descending sort.",level:"intermediate",codeExample:`if (students[j].marks < students[j + 1].marks) {
    Student temp = students[j];
    students[j] = students[j + 1];
    students[j + 1] = temp;
}`},{question:"What is the standard C library sorting function and how is it invoked?",shortAnswer:"qsort() from <stdlib.h> using a custom comparator function pointer.",explanation:"qsort(array, elementCount, elementSize, compareFunction);",hint:"qsort() in stdlib.h.",level:"intermediate",codeExample:`int cmp(const void *a, const void *b) {
    return (*(int*)a - *(int*)b);
}
qsort(arr, n, sizeof(int), cmp);`},{question:"Why does Selection Sort perform fewer write/swap operations than Bubble Sort?",shortAnswer:"Selection sort performs at most 1 swap per outer pass, whereas Bubble Sort may perform up to n - 1 swaps per pass.",explanation:"Bubble sort swaps immediately upon every out-of-order pair; Selection sort tracks only the minimum index and swaps once per pass.",hint:"1 swap per outer loop vs continuous swaps.",level:"intermediate"},{question:"What is Cocktail Shaker Sort (Bidirectional Bubble Sort)?",shortAnswer:"A variation of Bubble Sort that traverses the array in alternating directions (left-to-right then right-to-left).",explanation:"Solves the 'turtles' problem where small values near the end of the array take many passes to move to the front.",hint:"Bidirectional passes.",level:"advanced"},{question:"How does Shell Sort improve upon basic Insertion Sort?",shortAnswer:"By comparing and sorting elements separated by a diminishing gap sequence before finishing with gap = 1.",explanation:"Allows elements to take large leaps towards their final positions early on, breaking the O(n^2) barrier down to O(n^(4/3)) or O(n log^2 n).",hint:"Gap-based diminishing increment sort.",level:"advanced"},{question:"What is the worst-case input configuration for standard Insertion Sort?",shortAnswer:"An array sorted in strictly reverse (descending) order.",explanation:"Every new element key must shift past all i previously inspected elements, requiring maximum n(n-1)/2 shifts.",hint:"Reverse sorted array.",level:"basic"},{question:"Can Bubble Sort be implemented using recursion in C?",shortAnswer:"Yes. One pass moves the largest element to end; recursive call is made with size n - 1.",explanation:"Base case is if (n == 1) return;. Recursive step runs inner loop for size n - 1.",hint:"Recursive call with reduced size n - 1.",level:"intermediate"},{question:"What is the auxiliary space complexity of Bubble Sort, Selection Sort, and Insertion Sort?",shortAnswer:"O(1) auxiliary space (only a temporary swap variable).",explanation:"All three algorithms sort elements directly in the existing array memory buffer.",hint:"Constant memory overhead.",level:"basic"},{question:"How do you count the number of inversions in an array?",shortAnswer:"Count pairs (i, j) where i < j and arr[i] > arr[j]. Each swap in Bubble Sort resolves exactly 1 inversion.",explanation:"The total number of swaps required by Bubble Sort equals the exact inversion count of the array.",hint:"Swaps in bubble sort equal inversion count.",level:"advanced"},{question:"Why is Quick Sort or Merge Sort preferred over Bubble/Selection Sort for large arrays (n > 10,000)?",shortAnswer:"O(n log n) algorithms scale dramatically better than O(n^2).",explanation:"For n = 1,000,000: O(n^2) = 1,000,000,000,000 operations (~hours); O(n log n) = ~20,000,000 operations (~milliseconds).",hint:"O(n log n) vs O(n^2) scaling.",level:"basic"},{question:"How do you sort an array of strings alphabetically in C using Bubble Sort?",shortAnswer:"Compare adjacent strings using strcmp(arr[j], arr[j+1]) > 0 and swap string pointers or buffers.",explanation:"strcmp returns > 0 when the first string is lexicographically greater than the second.",hint:"Use strcmp() for string comparison.",level:"intermediate",codeExample:`if (strcmp(names[j], names[j + 1]) > 0) {
    char temp[50];
    strcpy(temp, names[j]);
    strcpy(names[j], names[j + 1]);
    strcpy(names[j + 1], temp);
}`},{question:"What is a 'Pass' in sorting algorithms?",shortAnswer:"One complete traversal of the active subarray during which elements are compared and relocated.",explanation:"In Bubble and Selection sort, each pass places at least one element into its final sorted position.",hint:"One complete iteration of the outer loop.",level:"basic"},{question:"What is Binary Insertion Sort and how does it optimize Insertion Sort?",shortAnswer:"It uses Binary Search instead of linear scanning to find the insertion index for key in O(log n) comparisons.",explanation:"Reduces comparison count from O(n^2) to O(n log n), though element shifting still requires O(n^2) data moves.",hint:"Binary search for insertion position.",level:"advanced"},{question:"What is the worst-case number of swaps in Selection Sort for an array of size n?",shortAnswer:"n - 1 swaps.",explanation:"The outer loop runs n - 1 times, and at most 1 swap occurs per iteration.",hint:"At most n - 1 swaps.",level:"basic"},{question:"Why should we avoid writing our own O(n^2) sorting algorithms in production systems code?",shortAnswer:"Standard library qsort() is heavily optimized, handles edge cases, and scales at O(n log n).",explanation:"Elementary sorts should only be used for small arrays, embedded systems with strict RAM constraints, or educational conceptual understanding.",hint:"Use qsort() for production.",level:"basic"}],g=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_005: Arrays, Matrix Operations & Searching/Sorting\r
TOPIC 3: Sorting Algorithms: Bubble Sort, Selection Sort & Insertion Sort\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BUBBLE SORT (ADJACENT SWAPPING)\r
--------------------------------------------------------------------------------\r
- Logic: Compares adjacent elements arr[j] and arr[j+1]; swaps if out of order.\r
- Optimization: Use a 'swapped' boolean flag. If no swaps occur in a pass, break!\r
- Complexities:\r
    • Best Case   : O(n) (Already sorted, 1 pass)\r
    • Worst Case  : O(n^2) (Reverse sorted)\r
    • Space       : O(1)\r
    • Stability   : Stable\r
\r
2. SELECTION SORT (MINIMUM EXTRACTION)\r
--------------------------------------------------------------------------------\r
- Logic: Finds the minimum element in unsorted portion; swaps it to index i.\r
- Key Advantage: Performs at most (n - 1) swaps total (useful for slow Flash memory).\r
- Complexities:\r
    • Best / Worst / Average: O(n^2) (Always tests all pairs)\r
    • Space       : O(1)\r
    • Stability   : Unstable\r
\r
3. INSERTION SORT (CARD INSERTION & SHIFTING)\r
--------------------------------------------------------------------------------\r
- Logic: Takes key arr[i], shifts larger elements to right, inserts key.\r
- Key Advantage: Extremely fast for small (n < 16) or nearly sorted datasets.\r
- Complexities:\r
    • Best Case   : O(n) (Already sorted)\r
    • Worst Case  : O(n^2) (Reverse sorted)\r
    • Space       : O(1)\r
    • Stability   : Stable\r
\r
4. COMPARISON QUICK REFERENCE TABLE\r
--------------------------------------------------------------------------------\r
Algorithm       Best        Average     Worst       Swaps       Stable?\r
Bubble Sort     O(n)        O(n^2)      O(n^2)      O(n^2)      Yes\r
Selection Sort  O(n^2)      O(n^2)      O(n^2)      O(n)        No\r
Insertion Sort  O(n)        O(n^2)      O(n^2)      O(n^2)      Yes\r
================================================================================\r
`;function w(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_005 · Topic 3"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Elementary Sorting Paradigms"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Sorting Algorithms in C: Bubble Sort, Selection Sort & Insertion Sort"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Master the mechanics of fundamental $O(n^2)$ sorting routines. Trace pass-by-pass data swaps, analyze time/space complexities, explore stability, and understand early-exit optimizations."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The 3 Daily Life Sorting Paradigms"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["When ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," were organizing lab exam report cards at our Barrackpore center, ",e.jsx("strong",{children:"Sukanta Hui"})," demonstrated the three natural ways humans sort objects:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950/90 rounded-2xl border border-sky-500/30 space-y-2",children:[e.jsx("span",{className:"text-sky-300 font-bold text-sm block",children:"1. Bubble Sort (Water Bubble):"}),e.jsx("p",{className:"text-slate-300",children:"You walk along the row, comparing adjacent cards. If a heavy card is ahead of a lighter card, swap them. After one pass, the heaviest card bubbles to the rightmost edge!"})]}),e.jsxs("div",{className:"p-4 bg-slate-950/90 rounded-2xl border border-emerald-500/30 space-y-2",children:[e.jsx("span",{className:"text-emerald-300 font-bold text-sm block",children:"2. Selection Sort (Talent Scout):"}),e.jsx("p",{className:"text-slate-300",children:"Scan the entire unorganized pile to spot the single smallest number. Pick it up and swap it directly into position 0. Then scan the rest for the next minimum!"})]}),e.jsxs("div",{className:"p-4 bg-slate-950/90 rounded-2xl border border-purple-500/30 space-y-2",children:[e.jsx("span",{className:"text-purple-300 font-bold text-sm block",children:"3. Insertion Sort (Playing Cards):"}),e.jsx("p",{className:"text-slate-300",children:"Hold sorted cards in your left hand. Pick a new card from the table, shift the larger cards to the right, and slide the new card into its exact slot!"})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: Bubble Sort Pass 1 Execution"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("text",{x:"460",y:"30",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"Bubble Sort Pass 1: [64, 25, 12, 22, 11] → Largest Element 64 Bubbles to End"}),e.jsxs("g",{transform:"translate(60, 60)",children:[e.jsx("text",{x:"0",y:"20",fill:"#f59e0b",className:"text-xs font-bold",children:"Step 1: 64 > 25 → Swap!"}),e.jsx("rect",{x:"0",y:"30",width:"45",height:"40",rx:"6",fill:"#e11d48"}),e.jsx("text",{x:"22",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"25"}),e.jsx("rect",{x:"55",y:"30",width:"45",height:"40",rx:"6",fill:"#38bdf8"}),e.jsx("text",{x:"77",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"64"}),e.jsx("rect",{x:"110",y:"30",width:"45",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"132",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"12"}),e.jsx("rect",{x:"165",y:"30",width:"45",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"187",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"22"}),e.jsx("rect",{x:"220",y:"30",width:"45",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"242",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"11"})]}),e.jsxs("g",{transform:"translate(360, 60)",children:[e.jsx("text",{x:"0",y:"20",fill:"#f59e0b",className:"text-xs font-bold",children:"Step 2: 64 > 12 → Swap!"}),e.jsx("rect",{x:"0",y:"30",width:"45",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"22",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"25"}),e.jsx("rect",{x:"55",y:"30",width:"45",height:"40",rx:"6",fill:"#e11d48"}),e.jsx("text",{x:"77",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"12"}),e.jsx("rect",{x:"110",y:"30",width:"45",height:"40",rx:"6",fill:"#38bdf8"}),e.jsx("text",{x:"132",y:"55",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"64"}),e.jsx("rect",{x:"165",y:"30",width:"45",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"187",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"22"}),e.jsx("rect",{x:"220",y:"30",width:"45",height:"40",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"242",y:"55",textAnchor:"middle",fill:"#94a3b8",className:"text-xs",children:"11"})]}),e.jsxs("g",{transform:"translate(200, 160)",children:[e.jsx("text",{x:"260",y:"20",textAnchor:"middle",fill:"#10b981",className:"text-xs font-bold",children:"End of Pass 1: [25, 12, 22, 11, 64] → 64 is Locked in Final Position!"}),e.jsx("rect",{x:"100",y:"30",width:"55",height:"45",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"127",y:"58",textAnchor:"middle",fill:"#94a3b8",className:"text-sm font-mono",children:"25"}),e.jsx("rect",{x:"165",y:"30",width:"55",height:"45",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"192",y:"58",textAnchor:"middle",fill:"#94a3b8",className:"text-sm font-mono",children:"12"}),e.jsx("rect",{x:"230",y:"30",width:"55",height:"45",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"257",y:"58",textAnchor:"middle",fill:"#94a3b8",className:"text-sm font-mono",children:"22"}),e.jsx("rect",{x:"295",y:"30",width:"55",height:"45",rx:"6",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"322",y:"58",textAnchor:"middle",fill:"#94a3b8",className:"text-sm font-mono",children:"11"}),e.jsx("rect",{x:"360",y:"30",width:"55",height:"45",rx:"6",fill:"#10b981",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"387",y:"58",textAnchor:"middle",fill:"#fff",className:"font-bold text-sm font-mono",children:"64 ✓"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Comparison of Sorting Algorithms"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs md:text-sm text-left border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-800 text-sky-300 uppercase text-[11px] font-bold",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Algorithm"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Best Case"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Average Case"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Worst Case"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Swaps / Writes"}),e.jsx("th",{className:"p-3 border-b border-slate-700",children:"Stability"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300 bg-slate-900/60",children:[e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-sky-300",children:"Bubble Sort (Optimized)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(n)"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-semibold",children:"Stable"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"Selection Sort"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 font-mono text-emerald-400",children:"O(n) (Max n-1)"}),e.jsx("td",{className:"p-3 text-rose-400 font-semibold",children:"Unstable"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-400",children:"Insertion Sort"}),e.jsx("td",{className:"p-3 text-emerald-400 font-mono",children:"O(n)"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 text-rose-400 font-mono",children:"O(n^2)"}),e.jsx("td",{className:"p-3 font-mono",children:"O(n^2) Shifts"}),e.jsx("td",{className:"p-3 text-emerald-400 font-semibold",children:"Stable"})]})]})]})})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Sorting Algorithms Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The following program (",e.jsx("code",{children:"SortingAlgorithmsDemo.c"}),") demonstrates Bubble Sort (with early break flag), Selection Sort (min index swapping), and Insertion Sort (in-place key shifting)."]}),e.jsx(t,{fileModule:y,title:"SortingAlgorithmsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 C Sorting Algorithms: Bubble, Selection & Insertion
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

Initial Unsorted Array : [ 64 25 12 22 11 90 45 ]

   ↳ Bubble Sort finished in 6 passes (10 swaps)
Bubble Sorted        : [ 11 12 22 25 45 64 90 ]

   ↳ Selection Sort finished with 5 swaps (Min-index selection)
Selection Sorted     : [ 11 12 22 25 45 64 90 ]

   ↳ Insertion Sort finished with 10 shifts (Card-hand insertion)
Insertion Sorted     : [ 11 12 22 25 45 64 90 ]`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Inner Loop Range Offset in Bubble Sort:"})," In Bubble Sort, running the inner loop up to ",e.jsx("code",{children:"n - 1"})," instead of ",e.jsx("code",{children:"n - 1 - i"})," causes redundant comparisons against already sorted elements at the tail."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting Early-Exit Flag in Bubble Sort:"})," Without the ",e.jsx("code",{children:"swapped"})," check, Bubble Sort runs in $O(n^2)$ time even when given a completely sorted array."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Off-By-One Index in Insertion Sort:"})," The inner ",e.jsx("code",{children:"while"})," loop must guard with ",e.jsx("code",{children:"j >= 0"})," before checking ",e.jsx("code",{children:"arr[j] > key"})," to prevent negative array indexing out-of-bounds!"]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"Why does Selection Sort perform significantly fewer memory write operations (at most $n-1$ swaps) compared to Bubble Sort (up to $n^2$ swaps)? Why is this critical in microcontroller EEPROM/Flash memory systems?"})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_005 Topic 3 FAQs: Sorting Algorithms",questions:b})}),e.jsx("section",{children:e.jsx(n,{content:g,title:"Module 002_005 Topic 3 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 3 Note",downloadFileName:"module_002_005_topic3_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"When asked in technical interviews why Insertion Sort is taught despite its O(n^2) worst case, always highlight that it runs in O(n) on nearly-sorted data and forms the bedrock of production hybrid algorithms like Timsort and Introsort! — Sukanta Hui"})})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),j=`#include <stdio.h>\r
\r
/**\r
 * MatrixOperationsDemo.c\r
 * Demonstrates 2D array row-major memory mapping, matrix addition,\r
 * matrix transposition, and matrix multiplication in C.\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#define ROWS 3\r
#define COLS 3\r
\r
void printMatrix(const char *name, int matrix[ROWS][COLS]) {\r
    printf("Matrix %s (%dx%d):\\n", name, ROWS, COLS);\r
    for (int i = 0; i < ROWS; i++) {\r
        printf("  [ ");\r
        for (int j = 0; j < COLS; j++) {\r
            printf("%3d ", matrix[i][j]);\r
        }\r
        printf("]\\n");\r
    }\r
    printf("\\n");\r
}\r
\r
// 1. Matrix Addition: C[i][j] = A[i][j] + B[i][j]\r
void addMatrices(int A[ROWS][COLS], int B[ROWS][COLS], int result[ROWS][COLS]) {\r
    for (int i = 0; i < ROWS; i++) {\r
        for (int j = 0; j < COLS; j++) {\r
            result[i][j] = A[i][j] + B[i][j];\r
        }\r
    }\r
}\r
\r
// 2. Matrix Transpose: T[j][i] = A[i][j]\r
void transposeMatrix(int A[ROWS][COLS], int transpose[COLS][ROWS]) {\r
    for (int i = 0; i < ROWS; i++) {\r
        for (int j = 0; j < COLS; j++) {\r
            transpose[j][i] = A[i][j];\r
        }\r
    }\r
}\r
\r
// 3. Matrix Multiplication: C[i][j] = sum(A[i][k] * B[k][j])\r
void multiplyMatrices(int A[ROWS][COLS], int B[ROWS][COLS], int product[ROWS][COLS]) {\r
    for (int i = 0; i < ROWS; i++) {\r
        for (int j = 0; j < COLS; j++) {\r
            product[i][j] = 0;\r
            for (int k = 0; k < COLS; k++) {\r
                product[i][j] += A[i][k] * B[k][j];\r
            }\r
        }\r
    }\r
}\r
\r
int main(void) {\r
    int A[ROWS][COLS] = {\r
        {1, 2, 3},\r
        {4, 5, 6},\r
        {7, 8, 9}\r
    };\r
\r
    int B[ROWS][COLS] = {\r
        {9, 8, 7},\r
        {6, 5, 4},\r
        {3, 2, 1}\r
    };\r
\r
    int sum[ROWS][COLS];\r
    int trans[COLS][ROWS];\r
    int prod[ROWS][COLS];\r
\r
    printf("====================================================\\n");\r
    printf(" 2D Arrays & Matrix Algebra Operations in C\\n");\r
    printf(" Coder & AccoTax | Educator: Sukanta Hui\\n");\r
    printf("====================================================\\n\\n");\r
\r
    // Inspect Row-Major Physical Memory Addresses\r
    printf("🔍 Physical Row-Major Memory Inspection for Matrix A:\\n");\r
    for (int i = 0; i < ROWS; i++) {\r
        for (int j = 0; j < COLS; j++) {\r
            printf("  A[%d][%d] = %d at address %p (Offset: %td bytes)\\n",\r
                   i, j, A[i][j], (void*)&A[i][j], \r
                   (char*)&A[i][j] - (char*)&A[0][0]);\r
        }\r
    }\r
    printf("\\n");\r
\r
    printMatrix("A", A);\r
    printMatrix("B", B);\r
\r
    // 1. Matrix Addition\r
    addMatrices(A, B, sum);\r
    printMatrix("Sum (A + B)", sum);\r
\r
    // 2. Matrix Transposition\r
    transposeMatrix(A, trans);\r
    printMatrix("Transpose of A", trans);\r
\r
    // 3. Matrix Multiplication\r
    multiplyMatrices(A, B, prod);\r
    printMatrix("Product (A * B)", prod);\r
\r
    return 0;\r
}\r
`,A=[{question:"What is row-major order in C and how does it map 2D arrays to 1D physical RAM?",shortAnswer:"Elements of row 0 are placed consecutively in memory, followed immediately by row 1, then row 2, and so on.",explanation:"RAM is linear. A 2D array arr[ROWS][COLS] maps arr[i][j] to flat memory address: Base + ((i * COLS) + j) * sizeof(element).",hint:"Row after row sequentially stored in RAM.",level:"basic"},{question:"Why must the column dimension be specified when passing a 2D array to a function (e.g. void f(int arr[][4]))?",shortAnswer:"The compiler needs the column width to calculate the row offset multiplier (i * COLS).",explanation:"Without knowing how many columns each row holds, the compiler cannot know how many bytes to skip to reach row i.",hint:"COLS determines byte stride per row.",level:"basic"},{question:"What is the memory address calculation formula for arr[i][j] in row-major order?",shortAnswer:"Address(&arr[i][j]) = BaseAddress + ((i * COLS) + j) * sizeof(type).",explanation:"Multiplies row index i by total columns, adds column index j, and scales by element byte size.",hint:"Base + (i * cols + j) * size.",level:"basic"},{question:"What is the condition for two matrices A (m x n) and B (p x q) to be multiplied?",shortAnswer:"The number of columns in matrix A must equal the number of rows in matrix B (n == p).",explanation:"The resulting product matrix C will have dimensions m x q.",hint:"Inner dimensions must match: A(m x n) * B(n x q) = C(m x q).",level:"basic"},{question:"What is the time complexity of standard matrix multiplication of two N x N matrices?",shortAnswer:"O(N^3) cubic time complexity.",explanation:"Three nested loops: outer loop for rows of A (N), middle loop for cols of B (N), and inner loop for dot-product accumulation (N). Total operations = N * N * N = N^3.",hint:"Triple nested loop gives O(N^3).",level:"basic"},{question:"What is the transpose of a matrix and what are its dimensions?",shortAnswer:"An operation that flips a matrix over its diagonal, switching row and column indices: T[j][i] = A[i][j].",explanation:"If original matrix A has dimensions M x N, its transpose has dimensions N x M.",hint:"Rows become columns and columns become rows.",level:"basic",codeExample:`for(int i=0; i<R; i++)
    for(int j=0; j<C; j++)
        trans[j][i] = A[i][j];`},{question:"What is a Symmetric Matrix and how do you verify it in C?",shortAnswer:"A square matrix equal to its transpose (A[i][j] == A[j][i] for all i, j).",explanation:"Must be a square matrix (ROWS == COLS). Check if A[i][j] == A[j][i] for all pairs above the main diagonal.",hint:"Square matrix where A[i][j] == A[j][i].",level:"intermediate"},{question:"What is an Identity Matrix?",shortAnswer:"A square matrix with 1s on the main diagonal (where i == j) and 0s elsewhere.",explanation:"Multiplying any matrix A by an Identity matrix I yields A (A * I = A).",hint:"1s on main diagonal, 0s everywhere else.",level:"basic"},{question:"What is the difference between column-major order and row-major order?",shortAnswer:"Row-major stores row elements consecutively (used in C, C++, Python); column-major stores column elements consecutively (used in Fortran, MATLAB, R).",explanation:"In column-major order, element arr[i][j] is located at Base + (j * ROWS + i) * sizeof(type).",hint:"C is row-major; Fortran/MATLAB is column-major.",level:"intermediate"},{question:"Why is traversing a 2D matrix row-by-row (outer i, inner j) faster than column-by-column in C?",shortAnswer:"Row-by-row traversal accesses contiguous memory, maximizing CPU cache line hits.",explanation:"Accessing memory sequentially loads adjacent elements into L1 cache automatically. Column-wise access jumps across rows, causing cache misses on large matrices.",hint:"Spatial locality and cache line hits.",level:"advanced"},{question:"How do you zero-initialize an entire 2D matrix in C?",shortAnswer:"int matrix[ROWS][COLS] = {0};",explanation:"Setting the first element to 0 causes the compiler to fill all remaining elements in all rows and columns with 0.",hint:"int matrix[R][C] = {0}; initializes all to zero.",level:"basic"},{question:"What is a Sparse Matrix and how is it efficiently represented in memory?",shortAnswer:"A matrix where the majority of elements are zero. Represented as a 3-tuple list (Row, Column, Value).",explanation:"Storing only non-zero entries in a 3-column array or linked list saves immense RAM when dealing with large datasets.",hint:"3-tuple representation: (Row, Col, Non-Zero-Value).",level:"intermediate"},{question:"What is the trace of a square matrix?",shortAnswer:"The sum of elements on the main diagonal (where i == j).",explanation:"Trace = sum of A[i][i] for i from 0 to N - 1.",hint:"Sum of main diagonal elements.",level:"basic"},{question:"How do you calculate the determinant of a 2x2 matrix in C?",shortAnswer:"det = (A[0][0] * A[1][1]) - (A[0][1] * A[1][0]);",explanation:"Product of main diagonal minus product of anti-diagonal.",hint:"ad - bc formula.",level:"basic"},{question:"What is a 3D array in C and how is it declared?",shortAnswer:"An array of 2D arrays: int tensor[PAGES][ROWS][COLS];",explanation:"Memory is allocated as PAGES * ROWS * COLS consecutive elements in linear memory.",hint:"Collection of 2D matrices across pages/depth.",level:"intermediate"},{question:"How do you rotate a square matrix 90 degrees clockwise in-place in C?",shortAnswer:"Step 1: Transpose the matrix; Step 2: Reverse each row.",explanation:"Transposing swaps A[i][j] with A[j][i]. Reversing each row yields the 90-degree clockwise rotation.",hint:"Transpose + Reverse rows = 90 degree rotation.",level:"advanced"},{question:"What is a saddle point of a matrix?",shortAnswer:"An element that is the minimum in its row and the maximum in its column.",explanation:"Find the smallest element in row i; check if it is also the largest in its column.",hint:"Row minimum and column maximum.",level:"intermediate"},{question:"How do you pass a dynamically allocated 2D array (int**) to a function?",shortAnswer:"void func(int **matrix, int rows, int cols);",explanation:"Requires an array of row pointers where each row pointer points to a heap-allocated integer array.",hint:"Pointer-to-pointer parameter signature.",level:"advanced"},{question:"What is the condition for two matrices to be added or subtracted?",shortAnswer:"Both matrices must have identical dimensions (same number of rows and columns).",explanation:"Addition is performed element-by-element: C[i][j] = A[i][j] + B[i][j].",hint:"Dimensions must be equal.",level:"basic"},{question:"What is the total byte size of int matrix[4][5] on a system where sizeof(int) is 4 bytes?",shortAnswer:"80 bytes (4 rows * 5 cols * 4 bytes/int = 80 bytes).",explanation:"sizeof(matrix) evaluates to 80 bytes on the stack.",hint:"4 * 5 * 4 = 80 bytes.",level:"basic"},{question:"How do you check if a matrix is an upper triangular matrix?",shortAnswer:"Verify that all elements below the main diagonal (where i > j) are equal to 0.",explanation:"If any A[i][j] != 0 for i > j, the matrix is not upper triangular.",hint:"Elements with i > j must be 0.",level:"intermediate"},{question:"What is spiral order matrix traversal?",shortAnswer:"Traversing boundaries clockwise: top row, right col, bottom row, left col, shifting boundaries inward.",explanation:"Maintain top, bottom, left, right boundary indices and increment/decrement after each directional pass.",hint:"4-boundary inward spiral traversal.",level:"advanced"},{question:"What is Strassen's Matrix Multiplication Algorithm?",shortAnswer:"A divide-and-conquer algorithm that multiplies two N x N matrices in O(N^2.81) time.",explanation:"Reduces the number of recursive multiplications from 8 to 7, improving asymptotically on O(N^3).",hint:"O(N^2.81) sub-cubic matrix multiplication.",level:"advanced"},{question:"What is the expression *(*(arr + i) + j) in C?",shortAnswer:"The pointer dereference equivalent of arr[i][j].",explanation:"*(arr + i) yields the pointer to row i; adding j offsets to column j; outer * dereferences the value.",hint:"Pointer arithmetic form of 2D indexing.",level:"intermediate"},{question:"Why does C not require the first dimension when declaring initialized 2D arrays (e.g. int m[][2] = {{1,2},{3,4}})?",shortAnswer:"The compiler counts the initializer rows, but column width (2) is mandatory to establish stride.",explanation:"With 4 elements and 2 columns, the compiler infers that there are 4 / 2 = 2 rows.",hint:"Rows are inferred; column width is required.",level:"basic"}],v=`================================================================================\r
CODER & ACCOTAX - C LANGUAGE COMPLETE ROADMAP\r
MODULE 002_005: Arrays, Matrix Operations & Searching/Sorting\r
TOPIC 4: 2D Arrays & Matrices: Row-Major Memory Layout & Matrix Math\r
Educator: Sukanta Hui | Center: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ROW-MAJOR MEMORY MAPPING\r
--------------------------------------------------------------------------------\r
- C stores multi-dimensional arrays in ROW-MAJOR ORDER in contiguous physical RAM.\r
- All elements of Row 0 are stored first, followed by Row 1, Row 2, etc.\r
- Offset Formula:\r
    Address(&arr[i][j]) = BaseAddress + ((i * COLS) + j) * sizeof(Type)\r
- Pointer Dereference Equivalence:\r
    arr[i][j]  ==  *(*(arr + i) + j)\r
\r
2. PASSING 2D ARRAYS TO FUNCTIONS\r
--------------------------------------------------------------------------------\r
- RULE: You MUST declare the column dimension in function parameters!\r
    void process(int matrix[][COLS], int rows); // VALID\r
    void process(int matrix[ROWS][COLS]);       // VALID\r
    void process(int matrix[][]);               // COMPILE ERROR!\r
\r
3. CORE MATRIX ALGORITHMS\r
--------------------------------------------------------------------------------\r
- Addition: C[i][j] = A[i][j] + B[i][j] (Dimensions must match, O(R*C)).\r
- Transpose: T[j][i] = A[i][j] (M x N becomes N x M, O(R*C)).\r
- Multiplication (A[m x n] * B[n x p] = C[m x p]):\r
    for (int i = 0; i < m; i++) {\r
        for (int j = 0; j < p; j++) {\r
            C[i][j] = 0;\r
            for (int k = 0; k < n; k++) {\r
                C[i][j] += A[i][k] * B[k][j];\r
            }\r
        }\r
    }\r
    Time Complexity: O(M * N * P) -> O(N^3) for square matrices.\r
\r
4. MEMORY EFFICIENCY BEST PRACTICES\r
--------------------------------------------------------------------------------\r
[✓] Loop Ordering: Always use outer loop for rows (i) and inner loop for cols (j)\r
    to achieve contiguous cache-line memory prefetching.\r
[✓] Square Matrix Check: Matrix multiplication condition: Cols of A == Rows of B.\r
[✓] Initialize arrays cleanly with: int matrix[R][C] = {0};\r
================================================================================\r
`;function S(){return e.jsxs("div",{className:"mt-4 pt-2 md:pt-4 space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800 shadow-xl",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 002_005 · Topic 4"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"2D Matrix Algebra & Memory Strides"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"2D Arrays, Row-Major Memory Mapping & Matrix Algebra Operations"}),e.jsx("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:"Uncover the physical 1D reality of 2D matrices in RAM. Calculate row-major memory stride offsets, master matrix addition, transposition, and implement $O(N^3)$ triple-nested matrix multiplication."})]}),e.jsxs("section",{className:"space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/20 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 text-xl border border-indigo-500/30",children:"🧑‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-black text-indigo-200 tracking-tight",children:"Teacher's Corner: The Spreadsheet Grid vs Linear RAM"}),e.jsx("p",{className:"text-xs text-indigo-300/80",children:"Classroom discussion by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold",children:"CNAT Classroom Insight"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["During our systems programming workshop in Barrackpore, ",e.jsx("strong",{children:"Debangshu"})," asked: ",e.jsx("em",{children:'"Sir, hardware memory chips only have linear byte addresses (0, 1, 2, 3...). How can the C compiler create a 2-dimensional grid of rows and columns?"'})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm md:text-base",children:"📐 The Theater Seating Row-Major Model"}),e.jsx("p",{className:"text-xs md:text-sm text-slate-300",children:"Imagine cinema hall seating at a theater in Barrackpore with 3 rows of 4 seats each. The theater staff doesn't need 2D physical wiring. They simply install Seat 1..4 in Row 0, then immediately place Seat 5..8 in Row 1, and Seat 9..12 in Row 2!"}),e.jsxs("p",{className:"text-xs md:text-sm text-slate-300",children:["To find seat ",e.jsx("code",{children:"[row][col]"}),", you simply skip past all preceding rows (",e.jsx("code",{children:"row * TotalColumns"}),") and take ",e.jsx("code",{children:"col"})," additional steps:",e.jsx("br",{}),e.jsx("code",{className:"text-emerald-400 font-mono font-bold block pt-1",children:"Linear Memory Address = BaseAddress + ((row * COLS) + col) * sizeof(Type)"})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Semantic Visual Diagram: 2D Matrix Row-Major Linearization"]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 920 310",className:"w-full min-w-[750px] font-sans",children:[e.jsx("text",{x:"460",y:"25",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-sm",children:"Conceptual 2D Grid (3x3) Linearized into Physical RAM Strip (9 Consecutive Elements)"}),e.jsxs("g",{transform:"translate(60, 50)",children:[e.jsx("text",{x:"80",y:"0",textAnchor:"middle",fill:"#f59e0b",className:"font-bold text-xs",children:"Conceptual 2D Table"}),e.jsx("rect",{x:"0",y:"10",width:"160",height:"130",rx:"8",fill:"#0f172a",stroke:"#475569"}),e.jsx("rect",{x:"10",y:"20",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#38bdf8"}),e.jsx("text",{x:"30",y:"40",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A00"}),e.jsx("rect",{x:"60",y:"20",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#38bdf8"}),e.jsx("text",{x:"80",y:"40",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A01"}),e.jsx("rect",{x:"110",y:"20",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#38bdf8"}),e.jsx("text",{x:"130",y:"40",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A02"}),e.jsx("rect",{x:"10",y:"60",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#818cf8"}),e.jsx("text",{x:"30",y:"80",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A10"}),e.jsx("rect",{x:"60",y:"60",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#818cf8"}),e.jsx("text",{x:"80",y:"80",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A11"}),e.jsx("rect",{x:"110",y:"60",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#818cf8"}),e.jsx("text",{x:"130",y:"80",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A12"}),e.jsx("rect",{x:"10",y:"100",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"30",y:"120",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A20"}),e.jsx("rect",{x:"60",y:"100",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"80",y:"120",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A21"}),e.jsx("rect",{x:"110",y:"100",width:"40",height:"30",rx:"4",fill:"#1e293b",stroke:"#34d399"}),e.jsx("text",{x:"130",y:"120",textAnchor:"middle",fill:"#fff",className:"font-bold text-xs",children:"A22"})]}),e.jsx("path",{d:"M 250 115 L 320 115",stroke:"#f59e0b",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"285",y:"105",textAnchor:"middle",fill:"#f59e0b",className:"text-xs font-bold",children:"Linearize"}),e.jsxs("g",{transform:"translate(330, 80)",children:[e.jsx("text",{x:"260",y:"-10",textAnchor:"middle",fill:"#34d399",className:"font-bold text-xs",children:"Physical Linear RAM Memory Order"}),e.jsx("rect",{x:"0",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"27",y:"35",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs",children:"A[0][0]"}),e.jsx("text",{x:"27",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x00"}),e.jsx("rect",{x:"60",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"87",y:"35",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs",children:"A[0][1]"}),e.jsx("text",{x:"87",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x04"}),e.jsx("rect",{x:"120",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"147",y:"35",textAnchor:"middle",fill:"#38bdf8",className:"font-bold text-xs",children:"A[0][2]"}),e.jsx("text",{x:"147",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x08"}),e.jsx("rect",{x:"180",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"207",y:"35",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-xs",children:"A[1][0]"}),e.jsx("text",{x:"207",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x0C"}),e.jsx("rect",{x:"240",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"267",y:"35",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-xs",children:"A[1][1]"}),e.jsx("text",{x:"267",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x10"}),e.jsx("rect",{x:"300",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"327",y:"35",textAnchor:"middle",fill:"#818cf8",className:"font-bold text-xs",children:"A[1][2]"}),e.jsx("text",{x:"327",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x14"}),e.jsx("rect",{x:"360",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"387",y:"35",textAnchor:"middle",fill:"#34d399",className:"font-bold text-xs",children:"A[2][0]"}),e.jsx("text",{x:"387",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x18"}),e.jsx("rect",{x:"420",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"447",y:"35",textAnchor:"middle",fill:"#34d399",className:"font-bold text-xs",children:"A[2][1]"}),e.jsx("text",{x:"447",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x1C"}),e.jsx("rect",{x:"480",y:"10",width:"55",height:"50",rx:"4",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"507",y:"35",textAnchor:"middle",fill:"#34d399",className:"font-bold text-xs",children:"A[2][2]"}),e.jsx("text",{x:"507",y:"52",textAnchor:"middle",fill:"#94a3b8",className:"text-[9px]",children:"0x20"})]}),e.jsx("rect",{x:"60",y:"240",width:"800",height:"40",rx:"8",fill:"#1e1e2e",stroke:"#334155"}),e.jsx("text",{x:"460",y:"265",textAnchor:"middle",fill:"#f472b6",className:"text-xs font-mono font-bold",children:"Offset Formula: Stride = (Row_Index * 3 + Col_Index) * 4 Bytes"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Matrix Algorithms Anatomy"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-sky-300 text-sm",children:"1. Matrix Addition"}),e.jsx("p",{className:"text-slate-300 font-mono text-emerald-400",children:"C[i][j] = A[i][j] + B[i][j]"}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Requires identical dimensions. Double nested loop running in $O(ROWS \\times COLS)$ time."})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm",children:"2. Matrix Transpose"}),e.jsx("p",{className:"text-slate-300 font-mono text-emerald-400",children:"T[j][i] = A[i][j]"}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Flips matrix across main diagonal. $M \\times N$ matrix transforms into $N \\times M$."})]}),e.jsxs("div",{className:"bg-slate-800/50 p-5 rounded-2xl border border-slate-750 space-y-2",children:[e.jsx("h3",{className:"font-bold text-purple-300 text-sm",children:"3. Matrix Multiplication"}),e.jsx("p",{className:"text-slate-300 font-mono text-emerald-400",children:"C[i][j] += A[i][k] * B[k][j]"}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Requires $Cols(A) == Rows(B)$. Triple nested loop with dot-product accumulation in $O(N^3)$ time."})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Complete Matrix Operations Suite Demonstration"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The program below (",e.jsx("code",{children:"MatrixOperationsDemo.c"}),") demonstrates physical memory address calculation, matrix addition, matrix transposition, and matrix dot-product multiplication."]}),e.jsx(t,{fileModule:j,title:"MatrixOperationsDemo.c",editable:!1}),e.jsxs("div",{className:"mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:`====================================================
 2D Arrays & Matrix Algebra Operations in C
 Coder & AccoTax | Educator: Sukanta Hui
====================================================

🔍 Physical Row-Major Memory Inspection for Matrix A:
  A[0][0] = 1 at address 00000084E6DFF6B0 (Offset: 0 bytes)
  A[0][1] = 2 at address 00000084E6DFF6B4 (Offset: 4 bytes)
  A[0][2] = 3 at address 00000084E6DFF6B8 (Offset: 8 bytes)
  A[1][0] = 4 at address 00000084E6DFF6BC (Offset: 12 bytes)
  A[1][1] = 5 at address 00000084E6DFF6C0 (Offset: 16 bytes)
  A[1][2] = 6 at address 00000084E6DFF6C4 (Offset: 20 bytes)
  A[2][0] = 7 at address 00000084E6DFF6C8 (Offset: 24 bytes)
  A[2][1] = 8 at address 00000084E6DFF6CC (Offset: 28 bytes)
  A[2][2] = 9 at address 00000084E6DFF6D0 (Offset: 32 bytes)

Matrix A (3x3):
  [   1   2   3 ]
  [   4   5   6 ]
  [   7   8   9 ]

Matrix B (3x3):
  [   9   8   7 ]
  [   6   5   4 ]
  [   3   2   1 ]

Matrix Sum (A + B) (3x3):
  [  10  10  10 ]
  [  10  10  10 ]
  [  10  10  10 ]

Matrix Transpose of A (3x3):
  [   1   4   7 ]
  [   2   5   8 ]
  [   3   6   9 ]

Matrix Product (A * B) (3x3):
  [  30  24  18 ]
  [  84  69  54 ]
  [ 138 114  90 ]`})]})]}),e.jsxs("section",{className:"space-y-4 bg-rose-950/20 border border-rose-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices"]}),e.jsxs("ul",{className:"list-disc pl-5 text-sm text-slate-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Omitting Column Dimension in Signatures:"})," Declaring ",e.jsx("code",{children:"void f(int m[][])"})," causes a compiler error. Column width is strictly mandatory for stride calculation: ",e.jsx("code",{children:"void f(int m[][COLS])"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Inverted Loop Traversal (Cache Inefficiency):"})," Looping with outer ",e.jsx("code",{children:"j"})," (columns) and inner ",e.jsx("code",{children:"i"})," (rows) jumps across large memory strides on each access, causing massive CPU cache misses on big matrices. Always loop row-first (outer ",e.jsx("code",{children:"i"}),", inner ",e.jsx("code",{children:"j"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Mismatched Matrix Multiplication Dimensions:"})," Multiplying matrices without checking if ",e.jsx("code",{children:"Cols(A) == Rows(B)"})," leads to memory access out of bounds or garbage math results."]})]})]}),e.jsxs("section",{className:"space-y-4 bg-amber-950/20 border border-amber-900/40 p-6 rounded-2xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["How would you rotate an $N \\times N$ square matrix by 90 degrees clockwise in-place with $O(1)$ extra memory?",e.jsx("em",{children:"(Hint: First take the Transpose of the matrix, then reverse each individual row!)"})]})]}),e.jsx("section",{children:e.jsx(r,{title:"Module 002_005 Topic 4 FAQs: 2D Arrays & Matrix Algebra",questions:A})}),e.jsx("section",{children:e.jsx(n,{content:v,title:"Module 002_005 Topic 4 Printable Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 4 Note",downloadFileName:"module_002_005_topic4_note.txt"})}),e.jsx("section",{children:e.jsx(a,{note:"Always loop row-by-row (outer i, inner j) when processing 2D matrices in C. This aligns with hardware cache line fetching and speeds up numerical computations drastically! — Sukanta Hui"})})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{O as T,T as a,B as b,E as c,M as d};
