import{b as l,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{C as d}from"./CProjectAnswerTemplateEnhanced-DGZYsIuy.js";import"./CodeBlock-ftXESl-C.js";import"./vendor-prism-CMwpo_qY.js";import"./vendor-icons-JkhsCBm6.js";const m=`#include <stdio.h>\r
\r
long long sim_case1(int n, long long *leaf_count) {\r
    if (n <= 1) {\r
        (*leaf_count)++;\r
        return 1;\r
    }\r
    long long work = n;\r
    for (int i = 0; i < 4; i++) {\r
        work += sim_case1(n / 2, leaf_count);\r
    }\r
    return work;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_001: MASTER THEOREM CASE 1 SIMULATOR\\n");\r
    printf("   Recurrence: T(n) = 4T(n/2) + O(n) -> Theta(n^2)\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {4, 8, 16, 32, 64};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long leaves = 0;\r
        long long total = sim_case1(n, &leaves);\r
        printf("n = %-3d | Leaves = %-6lld | Total Work = %-7lld | n^2 = %d\\n",\r
               n, leaves, total, n * n);\r
    }\r
    return 0;\r
}`,h=`#include <stdio.h>\r
#include <math.h>\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_010: QUICKSORT RECURRENCE COMPARATOR\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {100, 500, 1000, 2000, 5000};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long best = (long long)(n * log2(n));\r
        long long worst = (long long)n * (n + 1) / 2;\r
        printf("n = %-4d | Best (n log2 n) = %-7lld | Worst (n(n+1)/2) = %-10lld | Ratio = %.1fx\\n",\r
               n, best, worst, (double)worst / best);\r
    }\r
    return 0;\r
}`,f=`#include <stdio.h>\r
#include <math.h>\r
\r
long long sim_case2(int n, int depth) {\r
    if (n <= 1) return 1;\r
    return n + 2 * sim_case2(n / 2, depth + 1);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_002: MASTER THEOREM CASE 2 SIMULATOR\\n");\r
    printf("   Recurrence: T(n) = 2T(n/2) + O(n) -> Theta(n log n)\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {8, 16, 32, 64, 128, 256, 512, 1024};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long total = sim_case2(n, 0);\r
        double theoretical = n * log2(n);\r
        printf("n = %-4d | Total Work = %-7lld | n*log2(n) = %-7.0f | Ratio = %.2f\\n",\r
               n, total, theoretical, (double)total / theoretical);\r
    }\r
    return 0;\r
}`,T=`#include <stdio.h>\r
\r
long long sim_case3(int n) {\r
    if (n <= 1) return 1;\r
    return n + 2 * sim_case3(n / 4);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_003: MASTER THEOREM CASE 3 SIMULATOR\\n");\r
    printf("   Recurrence: T(n) = 2T(n/4) + O(n) -> Theta(n)\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {16, 64, 256, 1024, 4096, 16384};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long total = sim_case3(n);\r
        printf("n = %-5d | Total Work = %-7lld | Ratio (Work/n) = %.2f\\n",\r
               n, total, (double)total / n);\r
    }\r
    return 0;\r
}`,g=`#include <stdio.h>\r
\r
int trace_binary_search(int n, int call_depth) {\r
    printf("  Depth %2d: Subproblem size n = %-6d\\n", call_depth, n);\r
    if (n <= 1) return 1;\r
    return 1 + trace_binary_search(n / 2, call_depth + 1);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_004: BINARY SEARCH RECURRENCE TRACER\\n");\r
    printf("   Recurrence: T(n) = T(n/2) + O(1) -> Theta(log n)\\n");\r
    printf("============================================================\\n");\r
    int n = 1024;\r
    printf("Tracing for n = %d:\\n", n);\r
    int calls = trace_binary_search(n, 1);\r
    printf("Total Calls Executed: %d\\n", calls);\r
    return 0;\r
}`,_=`#include <stdio.h>\r
\r
long long fib_counter(int n, long long *calls) {\r
    (*calls)++;\r
    if (n <= 1) return n;\r
    return fib_counter(n - 1, calls) + fib_counter(n - 2, calls);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_005: NAIVE FIBONACCI CALL EXPLOSION\\n");\r
    printf("   Recurrence: T(n) = T(n-1) + T(n-2) + 1 -> O(2^n)\\n");\r
    printf("============================================================\\n");\r
    for (int n = 5; n <= 30; n += 5) {\r
        long long calls = 0;\r
        long long val = fib_counter(n, &calls);\r
        printf("n = %-2d | Fib(n) = %-10lld | Recursive Calls = %-10lld\\n",\r
               n, val, calls);\r
    }\r
    return 0;\r
}`,C=`#include <stdio.h>\r
#include <math.h>\r
\r
long long karatsuba_sim(int n) {\r
    if (n <= 1) return 1;\r
    return n + 3 * karatsuba_sim(n / 2);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_006: KARATSUBA MULTIPLICATION RECURRENCE\\n");\r
    printf("   Recurrence: T(n) = 3T(n/2) + O(n) -> Theta(n^1.585)\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {8, 16, 32, 64, 128, 256, 512, 1024};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long steps = karatsuba_sim(n);\r
        long long schoolbook = (long long)n * n;\r
        printf("Digits = %-4d | Karatsuba = %-8lld | Schoolbook(n^2) = %-10lld | Speedup = %.1fx\\n",\r
               n, steps, schoolbook, (double)schoolbook / steps);\r
    }\r
    return 0;\r
}`,b=`#include <stdio.h>\r
\r
long long strassen_sim(int n) {\r
    if (n <= 1) return 1;\r
    return (long long)n * n + 7 * strassen_sim(n / 2);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_007: STRASSEN MATRIX MULTIPLICATION\\n");\r
    printf("   Recurrence: T(n) = 7T(n/2) + O(n^2) -> Theta(n^2.807)\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {4, 8, 16, 32, 64, 128, 256};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long steps = strassen_sim(n);\r
        long long cubic = (long long)n * n * n;\r
        printf("Matrix Size = %-3d | Strassen = %-10lld | Standard(n^3) = %-10lld\\n",\r
               n, steps, cubic);\r
    }\r
    return 0;\r
}`,R=`#include <stdio.h>\r
\r
long long linear_decrement_sim(int n) {\r
    if (n <= 1) return 1;\r
    return n + linear_decrement_sim(n - 1);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_008: LINEAR REDUCTION RECURRENCE\\n");\r
    printf("   Recurrence: T(n) = T(n-1) + O(n) -> Theta(n^2)\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {10, 20, 50, 100, 200};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long steps = linear_decrement_sim(n);\r
        long long expected = (long long)n * (n + 1) / 2;\r
        printf("n = %-3d | Steps = %-6lld | Gauss n(n+1)/2 = %-6lld | Match = %s\\n",\r
               n, steps, expected, (steps == expected ? "YES" : "NO"));\r
    }\r
    return 0;\r
}`,v=`#include <stdio.h>\r
#include <math.h>\r
\r
long long akra_bazzi_sim(int n) {\r
    if (n <= 2) return 1;\r
    return n + akra_bazzi_sim(n / 3) + akra_bazzi_sim(2 * n / 3);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT REC_009: AKRA-BAZZI UNEQUAL SPLIT SIMULATOR\\n");\r
    printf("   Recurrence: T(n) = T(n/3) + T(2n/3) + n -> Theta(n log n)\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {27, 81, 243, 729, 2187};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        long long steps = akra_bazzi_sim(n);\r
        double theoretical = n * log(n);\r
        printf("n = %-4d | Steps = %-7lld | n*ln(n) = %-7.0f | Ratio = %.2f\\n",\r
               n, steps, theoretical, (double)steps / theoretical);\r
    }\r
    return 0;\r
}`,w="DSA Module 10.3: Recurrence Relations & Divide-and-Conquer Complexity",x="Data Structures & Algorithms in C",E="University & Industrial Standards",O=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],y={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},S=JSON.parse('[{"projectId":"REC_001","title":"Master Theorem Case 1 Profiler: T(n) = 4T(n/2) + O(n) -> Theta(n^2)","difficulty":"Intermediate","description":"When the work at the leaves dominates the root (log_b(a) > c), Master Theorem Case 1 applies. In this project, you will simulate the recurrence T(n) = 4T(n/2) + n in C. You will track recursive calls, work performed at each level, and total leaf nodes, verifying that execution steps grow strictly as Theta(n^2).","learningOutcome":"Master Theorem Case 1, Leaf-Heavy Tree Analysis & Theta(n^log_b a)","exampleText":"Input n = 16","exampleOutput":"--- Master Theorem Case 1 Simulator ---\\nT(16) -> 4 subproblems of size 8 + 16 work\\nTotal Leaves: 256 (16^2)\\nTotal Operations: 496 steps\\nTheoretical Bound: Theta(n^2) = 256","logicExplanation":"1. **Form**: a = 4, b = 2, f(n) = n. log_2(4) = 2 > 1.\\n2. **Complexity**: Theta(n^(log_b a)) = Theta(n^2).","answerFile":"./answers/answer1.c","codeExplanation":"1. `recurrence_case1(int n)`: Recursive function counting operations.\\n2. Prints tree depth and leaf counts."},{"projectId":"REC_002","title":"Master Theorem Case 2 Profiler: T(n) = 2T(n/2) + O(n) -> Theta(n log n)","difficulty":"Intermediate","description":"When work is balanced evenly across all levels (log_b(a) == c), Master Theorem Case 2 applies (e.g. Merge Sort). In this project, you will simulate T(n) = 2T(n/2) + n in C. You will show that each level of the recursion tree performs exactly n operations, leading directly to the Theta(n log n) total.","learningOutcome":"Master Theorem Case 2, Balanced Level Work & Theta(n log n)","exampleText":"Input n = 64","exampleOutput":"--- Master Theorem Case 2 Simulator ---\\nDepth: 6 levels\\nWork per level: 64 operations\\nTotal Work: 64 * 6 = 384 steps (n * log2 n)\\nMatch: EXACT","logicExplanation":"1. **Form**: a = 2, b = 2, f(n) = n. log_2(2) = 1 == 1.\\n2. **Complexity**: Theta(n^1 * log n) = Theta(n log n).","answerFile":"./answers/answer2.c","codeExplanation":"1. Recursively simulates balanced split.\\n2. Tracks work per depth level."},{"projectId":"REC_003","title":"Master Theorem Case 3 Profiler: T(n) = 2T(n/4) + O(n) -> Theta(n)","difficulty":"Intermediate","description":"When work at the root dominates the leaves (log_b(a) < c), Master Theorem Case 3 applies. In this project, you will simulate T(n) = 2T(n/4) + n in C. You will prove that root work constitutes the overwhelming majority of execution, resulting in linear Theta(n) time.","learningOutcome":"Master Theorem Case 3, Root-Heavy Tree Dynamics & Theta(n)","exampleText":"Input n = 256","exampleOutput":"--- Master Theorem Case 3 Simulator ---\\nRoot work = 256 | Level 1 = 128 | Level 2 = 64...\\nTotal Work: 512 <= 2n steps\\nBound Verified: Theta(n) Linear Time","logicExplanation":"1. **Form**: a = 2, b = 4, f(n) = n. log_4(2) = 0.5 < 1.\\n2. **Regularity**: 2 * (n/4) = n/2 <= c * n for c = 0.5 < 1.\\n3. **Complexity**: Theta(f(n)) = Theta(n).","answerFile":"./answers/answer3.c","codeExplanation":"1. Simulates geometric decreasing work per level.\\n2. Computes asymptotic ratio to confirm linear bound."},{"projectId":"REC_004","title":"Binary Search Recurrence Tracer: T(n) = T(n/2) + O(1) -> Theta(log n)","difficulty":"Beginner","description":"Binary Search solves a single subproblem of size n/2 with O(1) comparison work. In this project, you will trace the exact recurrence T(n) = T(n/2) + 1 in C, tracking call stack frames and verifying the logarithmic bound.","learningOutcome":"Binary Search Recurrence Tree, Single-Branch Halving & O(log n)","exampleText":"Input n = 1024","exampleOutput":"--- Binary Search Recurrence Tracer ---\\nCall 1: n = 1024\\nCall 2: n = 512\\n...\\nCall 11: n = 1 (Base Case)\\nTotal Recursive Calls: 11 (ceil(log2(1024)) + 1)","logicExplanation":"1. **Form**: a = 1, b = 2, f(n) = 1. log_2(1) = 0 == 0.\\n2. **Complexity**: Theta(log n).","answerFile":"./answers/answer4.c","codeExplanation":"1. Traces recursive binary search halving.\\n2. Prints activation record chain."},{"projectId":"REC_005","title":"Naive Recursive Fibonacci Explosion: T(n) = T(n-1) + T(n-2) + O(1) -> O(2^n)","difficulty":"Intermediate","description":"Why does naive recursive Fibonacci crash for n > 45? In this project, you will instrument the naive recursive Fibonacci function in C, counting total function calls for n = 5 to 30. You will show calls growing as Theta(phi^n) where phi = 1.618, demonstrating catastrophic exponential growth.","learningOutcome":"Overlapping Subproblems, Exponential Recurrence & Dynamic Programming Need","exampleText":"Input n = 20","exampleOutput":"--- Naive Fibonacci Call Count Analyzer ---\\nn = 10 -> Calls: 177\\nn = 15 -> Calls: 1,973\\nn = 20 -> Calls: 21,891\\nn = 25 -> Calls: 242,785\\nGrowth Rate: Every +5 to n multiplies calls by ~11x! Theta(1.618^n).","logicExplanation":"1. **Recurrence**: T(n) = T(n-1) + T(n-2) + 1.\\n2. **Characteristic Equation**: r^2 - r - 1 = 0 => r = (1 + sqrt(5))/2 = 1.618033.\\n3. **Complexity**: Theta(phi^n) = O(2^n).","answerFile":"./answers/answer5.c","codeExplanation":"1. `fib_instrumented(int n, long long *calls)`: Increments call counter on every invocation.\\n2. Prints exponential step explosion table."},{"projectId":"REC_006","title":"Karatsuba Fast Multiplication Recurrence: T(n) = 3T(n/2) + O(n) -> O(n^1.585)","difficulty":"Advanced","description":"Grade-school multiplication takes O(n^2) operations. Anatoly Karatsuba discovered in 1960 that 2 n-digit numbers can be multiplied using only 3 recursive multiplications instead of 4! In this project, you will simulate the Karatsuba recurrence in C and prove its complexity Theta(n^log2(3)) = Theta(n^1.585).","learningOutcome":"Sub-Quadratic Divide-and-Conquer, Karatsuba Recurrence & log2(3)","exampleText":"Input n = 1024 digits","exampleOutput":"--- Karatsuba vs Schoolbook Multiplication Profiler ---\\nDigits n = 1024\\nSchoolbook Steps (n^2): 1,048,576 operations\\nKaratsuba Steps (n^1.585): 59,049 operations\\nOperations Reduced by: 17.7x!","logicExplanation":"1. **Form**: a = 3, b = 2, f(n) = n. log_2(3) = 1.58496 > 1.\\n2. **Master Theorem Case 1**: Theta(n^log2(3)) = O(n^1.585).","answerFile":"./answers/answer6.c","codeExplanation":"1. Simulates recursion tree with branching factor 3.\\n2. Evaluates asymptotic performance gain over schoolbook method."},{"projectId":"REC_007","title":"Strassen\'s Matrix Multiplication Recurrence: T(n) = 7T(n/2) + O(n^2) -> O(n^2.807)","difficulty":"Advanced","description":"Standard matrix multiplication requires 8 recursive calls for (n/2) x (n/2) submatrices, taking O(n^3). Volker Strassen reduced this to 7 multiplications using algebraic ingenuity. In this project, you will simulate Strassen\'s recurrence in C and confirm the asymptotic threshold O(n^log2(7)) = O(n^2.807).","learningOutcome":"Strassen Matrix Recurrence, Algebraic Work Reduction & O(n^2.807)","exampleText":"Input Matrix Size n = 512","exampleOutput":"--- Strassen Matrix Multiplication Simulator ---\\nMatrix Size n = 512 x 512\\nStandard Multiplication Steps (n^3): 134,217,728 operations\\nStrassen Multiplication Steps (n^2.807): 40,353,607 operations\\nGain: 3.3x faster for n = 512!","logicExplanation":"1. **Form**: a = 7, b = 2, f(n) = n^2. log_2(7) = 2.807 > 2.\\n2. **Master Theorem Case 1**: Theta(n^log2(7)) = O(n^2.807).","answerFile":"./answers/answer7.c","codeExplanation":"1. Simulates 7 subproblems of size n/2 plus 18 additions.\\n2. Compares theoretical operations with cubic baseline."},{"projectId":"REC_008","title":"Linear Reduction Recurrence: T(n) = T(n-1) + O(n) -> Theta(n^2)","difficulty":"Intermediate","description":"When a divide-and-conquer algorithm fails to divide evenly and instead shrinks by only 1 element (e.g., QuickSort with worst-case pivot), the recurrence becomes T(n) = T(n-1) + n. In this project, you will trace this linear decrement recurrence and show that it yields the arithmetic series sum n(n+1)/2 = Theta(n^2).","learningOutcome":"Unbalanced Partitioning, Arithmetic Recurrence Expansion & Worst-Case QuickSort","exampleText":"Input n = 100","exampleOutput":"--- Linear Decrement Recurrence Simulator ---\\nn = 100\\nDepth: 100 levels (T(100) -> T(99) -> ... -> T(1))\\nTotal Operations: 5,050 steps\\nFormula n(n+1)/2: 100 * 101 / 2 = 5,050\\nMatch: 100% IDENTICAL (Theta(n^2))","logicExplanation":"1. **Expansion**: T(n) = n + (n-1) + (n-2) + ... + 1 = n(n+1)/2.\\n2. **Complexity**: Theta(n^2).","answerFile":"./answers/answer8.c","codeExplanation":"1. Simulates single decrement recursion.\\n2. Sums costs across activation frames."},{"projectId":"REC_009","title":"Akra-Bazzi Unequal Split Simulator: T(n) = T(n/3) + T(2n/3) + O(n)","difficulty":"Advanced","description":"What happens when subproblems are unequal (e.g. n/3 and 2n/3)? Master Theorem fails here! The generalized Akra-Bazzi method solves it by finding p such that (1/3)^p + (2/3)^p = 1. Here p = 1, yielding Theta(n log n). In this project, you will simulate this unequal partition recurrence in C and empirically verify the Theta(n log n) bound.","learningOutcome":"Akra-Bazzi Intuition, Unequal Divide-and-Conquer Splits & Theta(n log n)","exampleText":"Input n = 729","exampleOutput":"--- Akra-Bazzi Unequal Split Simulator ---\\nRecurrence: T(n) = T(n/3) + T(2n/3) + n\\nTesting n = 729\\nTotal Work across all branches: 5,832 operations\\nRatio Work / (n * ln n): 1.22 (Constant asymptotic bound)\\nProves: Theta(n log n)","logicExplanation":"1. **Characteristic**: (1/3)^p + (2/3)^p = 1 => p = 1.\\n2. **Akra-Bazzi Formula**: T(n) = Theta(n^p * (1 + integral_1^n f(u)/u^(p+1) du)) = Theta(n log n).","answerFile":"./answers/answer9.c","codeExplanation":"1. Recursively calls n/3 and 2n/3 branches.\\n2. Accumulates linear merge cost and verifies asymptotic constant."},{"projectId":"REC_010","title":"Quick Sort Recurrence Comparator: Best O(n log n) vs Worst O(n^2)","difficulty":"Intermediate","description":"QuickSort\'s runtime is governed by pivot selection. Balanced pivots yield T(n) = 2T(n/2) + n = O(n log n). Pathological pivots (already sorted array with first element pivot) yield T(n) = T(n-1) + n = O(n^2). In this project, you will build a side-by-side recurrence comparator in C that proves why randomized pivot selection is critical for enterprise software.","learningOutcome":"Pivot Quality Impact, Recurrence Bifurcation & Randomized Pivot Safety","exampleText":"Array Size n = 2000","exampleOutput":"--- QuickSort Recurrence Comparator (n = 2000) ---\\nBalanced Pivot Recurrence Steps: 21,940 operations (O(n log n))\\nWorst-Case Pivot Recurrence Steps: 2,001,000 operations (O(n^2))\\nPerformance Gap: Worst case is 91x slower and risks Call Stack Overflow!","logicExplanation":"1. **Best Case**: T(n) = 2T(n/2) + n => Master Theorem Case 2 => Theta(n log n).\\n2. **Worst Case**: T(n) = T(n-1) + n => Arithmetic Series => Theta(n^2).","answerFile":"./answers/answer10.c","codeExplanation":"1. Runs both recurrence models.\\n2. Outputs comparison table and warns about stack depth."}]'),c={projectCategory:w,subject:x,board:E,class:"Computer Science Core / BCA / B.Tech",tools:O,institute:y,projects:S};function j(){const[t,u]=l.useState(null);return l.useEffect(()=>{const i=Object.assign({"./topic7_files/answers/answer1.c":m,"./topic7_files/answers/answer10.c":h,"./topic7_files/answers/answer2.c":f,"./topic7_files/answers/answer3.c":T,"./topic7_files/answers/answer4.c":g,"./topic7_files/answers/answer5.c":_,"./topic7_files/answers/answer6.c":C,"./topic7_files/answers/answer7.c":b,"./topic7_files/answers/answer8.c":R,"./topic7_files/answers/answer9.c":v}),a={};Object.keys(i).forEach(n=>{const o=n.split("/").pop();a[o]=i[n]});const p=c.projects.map(n=>{const r=(n.answerFile||"").split("/").pop(),s=a[r];return s||console.warn(`⚠ Missing C answer file: ${r}`),{...n,answer:s||`// Source file "${r}" not found in answers folder`}});u({...c,projects:p})},[]),t?e.jsx(d,{data:t}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Recurrence Relations & Divide-and-Conquer Practical Lab..."})]})})}export{j as default};
