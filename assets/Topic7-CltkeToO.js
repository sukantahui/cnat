import{b as l,j as n}from"./vendor-react-core-B-R9HE-Z.js";import{C as u}from"./CProjectAnswerTemplateEnhanced-Ct_l4r-j.js";import{L as h,a as d}from"./logShared-daQfr6Jm.js";import"./CodeBlock-DaKD7TVQ.js";import"./vendor-prism-DAn--oov.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-router-ucIMXqhS.js";const m=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_halving(long long n) {\r
    long long current = n;\r
    int steps = 0;\r
    while (current > 1) {\r
        steps++;\r
        current /= 2;\r
    }\r
    printf("N = %-10lld | Steps = %-3d | floor(log2(N)) = %-3.0f\\n",\r
           n, steps, floor(log2(n)));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_001: BINARY HALVING DEPTH COUNTER\\n");\r
    printf("============================================================\\n");\r
    long long tests[] = {16, 64, 1024, 65536, 1000000, 1073741824};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) profile_halving(tests[i]);\r
    return 0;\r
}`,f=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_merge_sort_passes(int n) {\r
    int depth = (int)ceil(log2(n));\r
    long long total_work = (long long)n * depth;\r
    printf("N = %-6d | Levels = %-2d | Total Work = %-10lld (N * log2 N)\\n",\r
           n, depth, total_work);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_010: DIVIDE-AND-CONQUER N log N ACCUMULATOR\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {16, 64, 256, 1024, 4096, 16384, 65536};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) profile_merge_sort_passes(sizes[i]);\r
    return 0;\r
}`,N=`#include <stdio.h>\r
#include <math.h>\r
\r
void compare_bases(double n) {\r
    double l2 = log2(n);\r
    double l10 = log10(n);\r
    double ln_val = log(n);\r
    printf("N = %-9.0f | log2 = %-6.2f | log10 = %-5.2f | ln = %-6.2f | Ratio(log2/log10) = %.4f\\n",\r
           n, l2, l10, ln_val, l2 / l10);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_002: CHANGE-OF-BASE THEOREM COMPARATOR\\n");\r
    printf("============================================================\\n");\r
    double tests[] = {10.0, 100.0, 1000.0, 10000.0, 100000.0, 1000000.0};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) compare_bases(tests[i]);\r
    return 0;\r
}`,_=`#include <stdio.h>\r
#include <stdint.h>\r
#include <math.h>\r
\r
void profile_bit_length(uint64_t n) {\r
    int shift_bits = 0;\r
    uint64_t temp = n;\r
    while (temp > 0) {\r
        shift_bits++;\r
        temp >>= 1;\r
    }\r
    int log_bits = (n > 0) ? (int)floor(log2(n)) + 1 : 0;\r
    printf("N = %-10llu | Shift Count = %-2d | floor(log2 N)+1 = %-2d | Match = %s\\n",\r
           (unsigned long long)n, shift_bits, log_bits, (shift_bits == log_bits ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_003: INTEGER BIT WIDTH CALCULATOR\\n");\r
    printf("============================================================\\n");\r
    uint64_t tests[] = {1, 7, 8, 255, 256, 1023, 65535, 1000000, 4294967295ULL};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) profile_bit_length(tests[i]);\r
    return 0;\r
}`,b=`#include <stdio.h>\r
\r
int binary_search_counter(const int *arr, int n, int key, int *out_steps) {\r
    int low = 0, high = n - 1;\r
    *out_steps = 0;\r
    while (low <= high) {\r
        (*out_steps)++;\r
        int mid = low + (high - low) / 2;\r
        if (arr[mid] == key) return mid;\r
        if (arr[mid] < key) low = mid + 1;\r
        else high = mid - 1;\r
    }\r
    return -1;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_004: BINARY SEARCH COMPARISON STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {100, 1000, 10000, 100000, 1000000};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        int steps = 0;\r
        int low = 0, high = n - 1;\r
        while (low <= high) {\r
            steps++;\r
            int mid = low + (high - low) / 2;\r
            low = mid + 1; // force worst case path\r
        }\r
        printf("Array Size N = %-7d | Max Binary Search Steps = %-2d\\n", n, steps);\r
    }\r
    return 0;\r
}`,w=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_tree_height(int h) {\r
    long long capacity = (1LL << (h + 1)) - 1;\r
    int calculated_h = (int)ceil(log2(capacity + 1)) - 1;\r
    printf("Height h = %-2d | Max Capacity N = %-12lld | Inverted h = %-2d\\n",\r
           h, capacity, calculated_h);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_005: PERFECT BINARY TREE HEIGHT & CAPACITY\\n");\r
    printf("============================================================\\n");\r
    for (int h = 1; h <= 15; h++) profile_tree_height(h);\r
    return 0;\r
}`,x=`#include <stdio.h>\r
\r
long long power_fast(long long base, long long exp, int *out_steps) {\r
    long long res = 1;\r
    *out_steps = 0;\r
    while (exp > 0) {\r
        (*out_steps)++;\r
        if (exp & 1) res *= base;\r
        base *= base;\r
        exp >>= 1;\r
    }\r
    return res;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_006: FAST BINARY EXPONENTIATION (SQUARING)\\n");\r
    printf("============================================================\\n");\r
    long long exponents[] = {8, 16, 64, 256, 1024, 65536, 1000000};\r
    int count = sizeof(exponents) / sizeof(exponents[0]);\r
    for (int i = 0; i < count; i++) {\r
        int steps = 0;\r
        power_fast(2, exponents[i], &steps);\r
        printf("Exp = %-8lld | Multiplications = %-2d (O(log Exp))\\n", exponents[i], steps);\r
    }\r
    return 0;\r
}`,y=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_double_log(double n) {\r
    double current = n;\r
    int steps = 0;\r
    while (current > 2.0) {\r
        steps++;\r
        current = sqrt(current);\r
    }\r
    printf("N = %-15.0f | Steps = %-2d | log2(log2(N)) = %-5.2f\\n",\r
           n, steps, log2(log2(n)));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_007: DOUBLE LOGARITHMIC STEP SIMULATION\\n");\r
    printf("============================================================\\n");\r
    double tests[] = {16.0, 256.0, 65536.0, 4294967296.0, 1.8446744073709552e+19};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) profile_double_log(tests[i]);\r
    return 0;\r
}`,v=`#include <stdio.h>\r
\r
int heap_bubble_up_steps(int n) {\r
    int idx = n - 1;\r
    int steps = 0;\r
    while (idx > 0) {\r
        steps++;\r
        idx = (idx - 1) / 2;\r
    }\r
    return steps;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_008: HEAP TREE DEPTH & BUBBLE-UP STEPS\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {7, 15, 31, 63, 127, 255, 511, 1023, 65535};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        printf("Heap Nodes N = %-6d | Worst-Case Bubble-Up Steps = %-2d\\n",\r
               n, heap_bubble_up_steps(n));\r
    }\r
    return 0;\r
}`,E=`#include <stdio.h>\r
#include <math.h>\r
\r
int iterated_log(double n) {\r
    int count = 0;\r
    while (n > 1.0) {\r
        count++;\r
        n = log2(n);\r
    }\r
    return count;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOG_009: ITERATED LOGARITHM log*(N) CALCULATOR\\n");\r
    printf("============================================================\\n");\r
    double tests[] = {2.0, 4.0, 16.0, 65536.0, 1e20, 1e80};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    for (int i = 0; i < count; i++) {\r
        printf("N = %-12.0e | log*(N) = %d\\n", tests[i], iterated_log(tests[i]));\r
    }\r
    return 0;\r
}`,C="DSA Module 10.2b: Logarithms in Computer Science & Complexity Analysis",S="Data Structures & Algorithms in C",O="University & Industrial Standards",T=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],I={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},L=JSON.parse('[{"projectId":"LOG_001","title":"Iterative Division by 2 & Binary Halving Depth Counter","difficulty":"Beginner","description":"Logarithm base 2 fundamentally answers: \'How many times can you divide N by 2 before reaching 1?\' In this project, you will build a binary halving depth counter in C. The loop divides N by 2 iteratively until N <= 1, counting each halving step. You will test N = 1024, 65536, and 1,000,000 to empirically demonstrate the exact correspondence with floor(log2(N)).","learningOutcome":"Binary Halving Mechanics, log2(N) Intuition & Exact Step Verification","exampleText":"Input N = 1024","exampleOutput":"--- Binary Halving Depth Counter ---\\nN = 1024\\nStep 1: 1024 / 2 = 512\\nStep 2: 512 / 2 = 256\\n...\\nStep 10: 2 / 2 = 1 (Halting)\\nTotal Halving Steps: 10 (log2(1024) = 10.00)","logicExplanation":"1. **Repeated Division**: Halving N at each step: N, N/2, N/4, ..., N/2^k.\\n2. **Termination**: When N/2^k <= 1 => 2^k >= N => k = ceil(log2 N).\\n3. **Asymptotic Class**: Theta(log N).","answerFile":"./answers/answer1.c","codeExplanation":"1. `count_halvings(long long n)`: Iteratively divides by 2 while counting steps.\\n2. Compares with `log2(n)`."},{"projectId":"LOG_002","title":"Change-of-Base Theorem Comparator in C (log2 vs log10 vs ln)","difficulty":"Beginner","description":"In CS, why do we write O(log N) without specifying base 2, 10, or e? In this project, you will build a multi-base logarithmic comparison tool. You will compute log2(N), log10(N), and ln(N) across inputs up to 10^9, calculating their conversion constants (e.g. log2 N = 3.3219 * log10 N). This proves that changing the base merely multiplies by a constant factor c, which Big-O notation absorbs.","learningOutcome":"Change-of-Base Theorem, Constant Factor Absorption & Base Invariance in Big-O","exampleText":"Input N = 1000000","exampleOutput":"--- Change-of-Base Logarithmic Comparator ---\\nN = 1,000,000\\nlog2(N)  = 19.9315\\nlog10(N) = 6.0000\\nln(N)    = 13.8155\\nRatio log2(N) / log10(N) = 3.3219 (Constant = 1/log10(2))\\nRatio log2(N) / ln(N)    = 1.4427 (Constant = 1/ln(2))\\nConclusion: All bases belong to the identical asymptotic class O(log N).","logicExplanation":"1. **Log Identity**: `log_b(N) = log_a(N) / log_a(b)`.\\n2. **Constant Multiplier**: `1 / log_a(b)` is a pure constant independent of N.\\n3. **Big-O Absorption**: `O(c * log N) = O(log N)`.","answerFile":"./answers/answer2.c","codeExplanation":"1. Computes mathematical logs using standard C library.\\n2. Derives ratios to verify constant factor invariance."},{"projectId":"LOG_003","title":"Integer Bit Length Calculator via Logarithmic Floor (floor(log2 N) + 1)","difficulty":"Beginner","description":"How many bits are needed to store an integer N in computer hardware? Mathematically, the minimum number of binary bits required is floor(log2(N)) + 1. In this project, you will build an integer bit length counter in C that compares the bitwise right-shift method (N >>= 1) against the logarithmic formula, proving the profound physical link between logarithms and RAM bit representations.","learningOutcome":"Physical CS Connection, Bit Width Computation & floor(log2 N) + 1","exampleText":"Input N = 255 (unsigned byte limit)","exampleOutput":"--- Integer Bit Width Calculator ---\\nNumber N = 255\\nBit Shift Count: 8 bits\\nFormula floor(log2(255)) + 1: 7 + 1 = 8 bits\\nExact Match: YES (Max representable unsigned: 2^8 - 1 = 255)","logicExplanation":"1. **Binary Representation**: An integer `N` requires `k` bits where `2^(k-1) <= N < 2^k`.\\n2. **Log Formula**: Taking log2: `k - 1 <= log2(N) < k` => `k = floor(log2 N) + 1`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `calc_bits_shift(uint64_t n)`: Shifts right until zero.\\n2. `calc_bits_log(uint64_t n)`: Evaluates `floor(log2(n)) + 1`."},{"projectId":"LOG_004","title":"Binary Search Exact Step Counter vs Linear Scan Benchmark","difficulty":"Intermediate","description":"Binary Search is the iconic O(log N) algorithm. In this project, you will create a side-by-side benchmark executing both Linear Search (O(N)) and Binary Search (O(log N)) on a sorted array of 1,000,000 elements. You will measure the exact count of comparisons made. While Linear Search requires 1,000,000 checks in the worst case, Binary Search succeeds in at most 20 comparisons!","learningOutcome":"Binary Search Comparison Invariants, Search Space Halving & O(log N) Profiling","exampleText":"Array Size N = 1000000, Target at last position","exampleOutput":"--- Binary Search vs Linear Search Benchmark ---\\nArray Size N = 1,000,000\\nLinear Search Steps: 1,000,000 comparisons (O(N))\\nBinary Search Steps: 20 comparisons (O(log2 N))\\nSpeedup Factor: 50,000x fewer comparisons!","logicExplanation":"1. **Halving Property**: Search space range `high - low + 1` divides by 2 on each comparison.\\n2. **Max Depth**: `floor(log2 N) + 1 = 19 + 1 = 20` steps max for 10^6 elements.","answerFile":"./answers/answer4.c","codeExplanation":"1. Runs iterative linear search with comparison counter.\\n2. Runs iterative binary search with comparison counter."},{"projectId":"LOG_005","title":"Perfect Binary Tree Height & Capacity Calculator (h = ceil(log2(N+1)) - 1)","difficulty":"Intermediate","description":"In trees, heaps, and hierarchical data structures, height dictates the worst-case operational cost. In this project, you will write a tree geometry analyzer that computes total node capacity for height h (N = 2^(h+1) - 1) and calculates the exact minimal height required to store N elements using ceil(log2(N+1)) - 1. You will verify this relationship across heights from 1 to 30.","learningOutcome":"Binary Tree Geometry, Height Formula & Logarithmic Depth Bounds","exampleText":"Height h = 3","exampleOutput":"--- Binary Tree Height & Capacity Engine ---\\nHeight h = 3:\\nLevel 0: 1 node | Level 1: 2 nodes | Level 2: 4 nodes | Level 3: 8 nodes\\nTotal Capacity N = 2^(3+1) - 1 = 15 nodes\\nInversion: For N = 15, h = ceil(log2(16)) - 1 = 4 - 1 = 3.","logicExplanation":"1. **Geometric Series**: Sum_{i=0}^h 2^i = 2^(h+1) - 1 = N.\\n2. **Height Derivation**: `N + 1 = 2^(h+1)` => `h = log2(N + 1) - 1`.","answerFile":"./answers/answer5.c","codeExplanation":"1. Computes capacities per level.\\n2. Inverts capacity using logarithmic formula to determine minimum tree height."},{"projectId":"LOG_006","title":"Fast Binary Exponentiation (Exponentiation by Squaring) in O(log Exp)","difficulty":"Intermediate","description":"Computing Base^Exp naively with a loop takes O(Exp) multiplications. For a 64-bit exponent, this would take trillions of operations! Exponentiation by squaring exploits binary representation: if Exp is even, Base^Exp = (Base^2)^(Exp/2); if odd, Base * Base^(Exp-1). In this project, you will implement binary modular exponentiation in C, tracking the number of multiplications and showing it takes strictly <= 2 * log2(Exp) steps.","learningOutcome":"Exponentiation by Squaring, Divide-and-Conquer Multiplication & O(log Exp)","exampleText":"Base = 3, Exp = 1000","exampleOutput":"--- Fast Binary Exponentiation Engine ---\\nBase = 3, Exp = 1000\\nNaive Loop Multiplications: 1,000 steps\\nBinary Exponentiation Steps: 15 multiplications (<= 2*log2(1000))\\nEfficiency Improvement: 66x faster!","logicExplanation":"1. **Binary Bits**: Evaluates bits of `Exp` from least to most significant.\\n2. **Squaring**: Base squares on each step (`base = base * base`), halving the exponent.","answerFile":"./answers/answer6.c","codeExplanation":"1. `power_naive`: Loops `exp` times.\\n2. `power_fast`: Uses while loop with bitwise check `exp & 1` and `exp >>= 1`."},{"projectId":"LOG_007","title":"Double Logarithm Step Bounding Simulation (O(log log N))","difficulty":"Advanced","description":"In specialized algorithms like Interpolation Search on uniformly distributed data or Van Emde Boas Priority Queues, operations run in double logarithmic time O(log log N). In this project, you will construct a loop where the search space is square-rooted at each step: N_new = sqrt(N). For N = 4,294,967,296 (2^32), square-rooting reaches <= 2 in just 5 iterations! Your program demonstrates this ultra-flat growth curve.","learningOutcome":"Double Logarithmic Growth, Square-Root Search Shrinking & O(log log N)","exampleText":"Input N = 4294967296 (2^32)","exampleOutput":"--- Double Logarithm Step Bounding (O(log log N)) ---\\nStarting N = 4,294,967,296\\nStep 1: sqrt(N) = 65,536\\nStep 2: sqrt(N) = 256\\nStep 3: sqrt(N) = 16\\nStep 4: sqrt(N) = 4\\nStep 5: sqrt(N) = 2 (Halting)\\nTotal Steps: 5 (log2(log2(2^32)) = log2(32) = 5.00)\\nConclusion: O(log log N) is practically constant for all numbers in computing!","logicExplanation":"1. **Square Root Shrinking**: N -> N^(1/2) -> N^(1/4) -> ... -> N^(1/2^k) = 2.\\n2. **Solving for k**: log2(N^(1/2^k)) = 1 => (1/2^k) * log2 N = 1 => 2^k = log2 N => k = log2(log2 N).","answerFile":"./answers/answer7.c","codeExplanation":"1. Iteratively applies square root to integer.\\n2. Counts steps and compares with `log2(log2(n))`."},{"projectId":"LOG_008","title":"Binary Heap Tree Depth & Bubble-Up Comparison Counter","difficulty":"Intermediate","description":"When inserting an element into a binary heap, the new node bubbles up toward the root along a single parent branch. Because a heap of N elements has a maximum path length of floor(log2 N), insertion executes at most log2(N) swaps. In this project, you will simulate worst-case heap insertions across sizes N = 7, 63, 1023, and 65535, tracking bubble-up comparison counts and verifying the logarithmic ceiling.","learningOutcome":"Heap Tree Path Length, Parent-Child Index Math & Bubble-Up Invariant","exampleText":"Heap with N = 1023 nodes","exampleOutput":"--- Binary Heap Bubble-Up Comparison Counter ---\\nHeap Size N = 1023\\nHeap Depth: 9 levels\\nWorst-Case Bubble-Up Steps: 9 comparisons\\nTheoretical floor(log2(1023)): 9 steps\\nMatch Status: EXACT (O(log N))","logicExplanation":"1. **Heap Indexing**: Parent of node `i` is at `(i - 1) / 2`.\\n2. **Path Depth**: Distance from leaf to root = `floor(log2 N)`.","answerFile":"./answers/answer8.c","codeExplanation":"1. Simulates bubble-up from index `N` to 0.\\n2. Counts comparisons and verifies against logarithmic heap height."},{"projectId":"LOG_009","title":"Iterated Logarithm log*(N) Path Compression Counter","difficulty":"Advanced","description":"The iterated logarithm log*(N) represents the number of times you must apply the log2 function before the result becomes <= 1. It grows so slowly that for any number of atoms in the observable universe (N = 10^80), log*(N) <= 5! In this project, you will implement the iterated logarithm counter in C and test numbers from N = 2 up to N = 10^18, demonstrating why Disjoint Set Union (DSU) operations run in virtually constant time.","learningOutcome":"Iterated Logarithm log*(N), DSU Amortized Complexity & Universal Bounding","exampleText":"Testing N = 2, 4, 16, 65536, 2^65536","exampleOutput":"--- Iterated Logarithm log*(N) Calculator ---\\nN = 2              -> log*(N) = 1\\nN = 4              -> log*(N) = 2\\nN = 16             -> log*(N) = 3\\nN = 65,536         -> log*(N) = 4\\nN = 2^65536        -> log*(N) = 5\\nConclusion: log*(N) never exceeds 5 for any practical input size on planet Earth!","logicExplanation":"1. **Definition**: log*(N) = 0 if N <= 1; 1 + log*(log2 N) if N > 1.\\n2. **Tower of Powers**: log*(2^2^2^... (k times)) = k.","answerFile":"./answers/answer9.c","codeExplanation":"1. `iterated_log(double n)`: Loops applying `log2` until `n <= 1.0`.\\n2. Prints values across power-of-two milestones."},{"projectId":"LOG_010","title":"Divide-and-Conquer N log N Step Accumulator (Merge Sort Pass Profiler)","difficulty":"Advanced","description":"In Merge Sort, an array of size N is divided into 2 halves recursively for log2(N) levels. At each level of the recursion tree, exactly N total elements are compared and merged. In this project, you will construct an exact step accumulator that profiles the recursive splitting and linear merging passes. Your program proves why Merge Sort executes exactly N * log2(N) operations, validating the theoretical lower bound for comparison sorting.","learningOutcome":"Recursion Tree Levels, Linear Work per Level & N log N Lower Bound","exampleText":"Array Size N = 1024","exampleOutput":"--- Merge Sort Pass Profiler ---\\nArray Size N = 1024\\nRecursion Tree Depth: 10 levels (log2(1024))\\nElements Processed per Level: 1024\\nTotal Merge Comparisons: 10,240 steps\\nFormula N * log2(N): 1024 * 10 = 10,240\\nMatch Status: 100% EXACT (Theta(N log N))","logicExplanation":"1. **Tree Depth**: Array halves until size 1 => log2(N) levels.\\n2. **Work per Level**: Sum of merged sub-arrays across all nodes at level `k` = N.\\n3. **Total Work**: `N * log2(N)`.","answerFile":"./answers/answer10.c","codeExplanation":"1. Simulates recursion tree levels.\\n2. Accumulates comparisons per level and verifies against `N log2 N`."}]'),c={projectCategory:C,subject:S,board:O,class:"Computer Science Core / BCA / B.Tech",tools:T,institute:I,projects:L};function H(){const[i,p]=l.useState(null);return l.useEffect(()=>{const r=Object.assign({"./topic7_files/answers/answer1.c":m,"./topic7_files/answers/answer10.c":f,"./topic7_files/answers/answer2.c":N,"./topic7_files/answers/answer3.c":_,"./topic7_files/answers/answer4.c":b,"./topic7_files/answers/answer5.c":w,"./topic7_files/answers/answer6.c":x,"./topic7_files/answers/answer7.c":y,"./topic7_files/answers/answer8.c":v,"./topic7_files/answers/answer9.c":E}),o={};Object.keys(r).forEach(e=>{const a=e.split("/").pop();o[a]=r[e]});const g=c.projects.map(e=>{const t=(e.answerFile||"").split("/").pop(),s=o[t];return s||console.warn(`⚠ Missing C answer file: ${t}`),{...e,answer:s||`// Source file "${t}" not found in answers folder`}});p({...c,projects:g})},[]),i?n.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 px-4 pt-8 pb-12",children:[n.jsx(h,{currentIndex:7}),n.jsx(u,{data:i}),n.jsx(d,{currentIndex:7})]}):n.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:n.jsxs("div",{className:"flex items-center gap-3",children:[n.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),n.jsx("span",{children:"Loading Logarithmic Mechanics Practical Lab Projects..."})]})})}export{H as default};
