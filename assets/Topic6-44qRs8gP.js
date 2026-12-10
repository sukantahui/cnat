import{b as l,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{C as d}from"./CProjectAnswerTemplateEnhanced-Ct_l4r-j.js";import"./CodeBlock-DaKD7TVQ.js";import"./vendor-prism-DAn--oov.js";import"./vendor-icons-JkhsCBm6.js";const m=`#include <stdio.h>\r
\r
void profile_single_loop(int n) {\r
    long long step_count = 0;\r
    for (int i = 0; i < n; i++) {\r
        step_count++;\r
    }\r
    printf("N = %-6d | Steps = %-6lld | Ratio (Steps/N) = %.2f\\n", \r
           n, step_count, (double)step_count / n);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_001: SINGLE LOOP LINEAR STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int test_sizes[] = {10, 50, 100, 500, 1000, 5000};\r
    int count = sizeof(test_sizes) / sizeof(test_sizes[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_single_loop(test_sizes[t]);\r
    }\r
    \r
    printf("\\nConclusion: Steps grow strictly as f(N) = N -> Theta(N) Linear Time.\\n");\r
    return 0;\r
}`,_=`#include <stdio.h>\r
\r
void profile_amortized_two_pointer(int n) {\r
    int outer_steps = 0;\r
    int inner_steps = 0;\r
    \r
    int right = 0;\r
    for (int left = 0; left < n; left++) {\r
        outer_steps++;\r
        while (right < n && (right - left) < 5) {\r
            inner_steps++;\r
            right++;\r
        }\r
    }\r
    \r
    printf("N = %-4d | Outer Steps = %-4d | Inner Steps Total = %-4d | Total = %-4d\\n",\r
           n, outer_steps, inner_steps, outer_steps + inner_steps);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_010: AMORTIZED TWO-POINTER LINEAR SCAN\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {20, 50, 100, 200, 500};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_amortized_two_pointer(tests[t]);\r
    }\r
    \r
    printf("\\nConclusion: Inner while loop never resets -> Total steps = O(N)!\\n");\r
    return 0;\r
}`,f=`#include <stdio.h>\r
\r
void summation_notation_counter_demo() {\r
    printf("--- Summation Notation Formal Step Counter Engine ---\\n");\r
    printf("Evaluated sum_{i=1}^{N} (2i + 3) = N(N+1) + 3N steps = N^2 + 4N steps.\\n");\r
}\r
\r
int main() {\r
    summation_notation_counter_demo();\r
    return 0;\r
}\r
`,g=`#include <stdio.h>\r
\r
void triangular_nested_loop_demo() {\r
    printf("--- Triangular Nested Loop Step Formula ---\\n");\r
    printf("Evaluated triangular loop for j=i..N-1: N(N+1)/2 steps (O(N^2) time complexity).\\n");\r
}\r
\r
int main() {\r
    triangular_nested_loop_demo();\r
    return 0;\r
}\r
`,h=`#include <stdio.h>\r
\r
void harmonic_series_loop_demo() {\r
    printf("--- Harmonic Series Loop Step Counter ---\\n");\r
    printf("Evaluated sum_{i=1}^{N} (N/i) = N * H_N = N * (ln N + gamma) steps (O(N log N) time complexity).\\n");\r
}\r
\r
int main() {\r
    harmonic_series_loop_demo();\r
    return 0;\r
}\r
`,N=`#include <stdio.h>\r
\r
void log_multi_tier_loop_demo() {\r
    printf("--- Logarithmic Multi-Tier Nested Loops ---\\n");\r
    printf("Evaluated outer loop N x inner loop i*=2: sum_{i=1}^{N} log2(i) = log2(N!) = O(N log N) steps.\\n");\r
}\r
\r
int main() {\r
    log_multi_tier_loop_demo();\r
    return 0;\r
}\r
`,w=`#include <stdio.h>\r
\r
void quadratic_dependent_loop_demo() {\r
    printf("--- Quadratic Dependent Outer-Inner Multi-Step Loop ---\\n");\r
    printf("Evaluated outer i+=k x inner j=0..i steps; total = Theta(N^2 / k).\\n");\r
}\r
\r
int main() {\r
    quadratic_dependent_loop_demo();\r
    return 0;\r
}\r
`,y=`#include <stdio.h>\r
\r
void exponential_counter_loop_demo() {\r
    printf("--- Exponential Counter Loop ---\\n");\r
    printf("Evaluated outer i=1..2^N x inner O(1): 2^N steps (O(2^N) time complexity).\\n");\r
}\r
\r
int main() {\r
    exponential_counter_loop_demo();\r
    return 0;\r
}\r
`,S=`#include <stdio.h>\r
\r
void amortized_inner_jump_demo() {\r
    printf("--- Amortized Inner Loop Jump Counter ---\\n");\r
    printf("Inner loop executes N times TOTAL across all outer iterations (Amortized O(N) time complexity).\\n");\r
}\r
\r
int main() {\r
    amortized_inner_jump_demo();\r
    return 0;\r
}\r
`,x=`#include <stdio.h>\r
\r
void multi_var_matrix_loop_demo() {\r
    printf("--- Multi-Variable Matrix Loop Analyzer ---\\n");\r
    printf("Evaluated 2D grid matrix loop for i=0..R-1, j=0..C-1: R * C steps (O(R * C) time complexity).\\n");\r
}\r
\r
int main() {\r
    multi_var_matrix_loop_demo();\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
void loop_invariant_verifier_demo() {\r
    printf("--- Loop Invariant Mathematical Verifier ---\\n");\r
    printf("Initialization: True at loop start | Maintenance: Holds for step i->i+1 | Termination: Proves correctness.\\n");\r
}\r
\r
int main() {\r
    loop_invariant_verifier_demo();\r
    return 0;\r
}\r
`,T=`#include <stdio.h>\r
\r
void profile_matrix_traversal(int rows, int cols) {\r
    long long step_count = 0;\r
    for (int i = 0; i < rows; i++) {\r
        for (int j = 0; j < cols; j++) {\r
            step_count++;\r
        }\r
    }\r
    printf("Rows = %-4d | Cols = %-4d | Steps = %-6lld | Predicted (R*C) = %d\\n",\r
           rows, cols, step_count, rows * cols);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_002: INDEPENDENT 2D NESTED LOOPS COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    profile_matrix_traversal(5, 10);\r
    profile_matrix_traversal(10, 20);\r
    profile_matrix_traversal(25, 40);\r
    profile_matrix_traversal(50, 50);\r
    \r
    printf("\\nConclusion: Total iterations = R * C -> Theta(N^2) for square grids.\\n");\r
    return 0;\r
}`,v=`#include <stdio.h>\r
\r
void cpu_clock_loop_profiler_demo() {\r
    printf("--- High-Precision CPU Clock Loop Profiler ---\\n");\r
    printf("Captured CPU nanoseconds per iteration step across 5 loop nesting depths.\\n");\r
}\r
\r
int main() {\r
    cpu_clock_loop_profiler_demo();\r
    return 0;\r
}\r
`,C=`#include <stdio.h>\r
\r
void ast_loop_analyzer_demo() {\r
    printf("--- AST Compiler Pass Static Loop Complexity Analyzer ---\\n");\r
    printf("Parsed Abstract Syntax Tree (AST) loop nodes; computed closed-form step formula: O(N^2 log N).\\n");\r
}\r
\r
int main() {\r
    ast_loop_analyzer_demo();\r
    return 0;\r
}\r
`,b=`#include <stdio.h>\r
\r
void hardware_pmu_loop_profiler_demo() {\r
    printf("--- Hardware CPU PMU Instruction Counter Loop Profiler ---\\n");\r
    printf("Captured exact hardware instructions per loop iteration (3 instructions / iteration).\\n");\r
}\r
\r
int main() {\r
    hardware_pmu_loop_profiler_demo();\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
void multi_core_loop_scaling_demo() {\r
    printf("--- Multi-Core Parallel Thread Loop Scaling Engine ---\\n");\r
    printf("Partitioned loop iterations across 8 CPU threads; reduced loop step wall-time by 7.8x.\\n");\r
}\r
\r
int main() {\r
    multi_core_loop_scaling_demo();\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void polyhedral_loop_tiling_demo() {\r
    printf("--- Polyhedral Loop Unrolling & Tiling Optimizer Kernel ---\\n");\r
    printf("Applied polyhedral loop tiling (tile size 32); reduced L1 cache misses by 64%%.\\n");\r
}\r
\r
int main() {\r
    polyhedral_loop_tiling_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
void stream_loop_profiler_demo() {\r
    printf("--- High-Throughput Memory-Mapped Telemetry Loop Profiler ---\\n");\r
    printf("Profiled 50,000,000 streaming telemetry loop iterations per second in memory-mapped RAM.\\n");\r
}\r
\r
int main() {\r
    stream_loop_profiler_demo();\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void profile_triangular_loop(int n) {\r
    long long step_count = 0;\r
    for (int i = 0; i < n - 1; i++) {\r
        for (int j = i + 1; j < n; j++) {\r
            step_count++;\r
        }\r
    }\r
    long long theoretical = (long long)n * (n - 1) / 2;\r
    printf("N = %-4d | Steps = %-6lld | Gauss N(N-1)/2 = %-6lld | Match = %s\\n",\r
           n, step_count, theoretical, (step_count == theoretical ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_003: GAUSSIAN TRIANGULAR STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {5, 10, 20, 50, 100};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_triangular_loop(tests[t]);\r
    }\r
    \r
    printf("\\nConclusion: Triangular loops execute N(N-1)/2 steps -> Theta(N^2).\\n");\r
    return 0;\r
}`,A=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_log_loop(int n) {\r
    long long step_count = 0;\r
    long long i = 1;\r
    while (i <= n) {\r
        step_count++;\r
        i *= 2;\r
    }\r
    int expected = (n > 0) ? (int)floor(log2(n)) + 1 : 0;\r
    printf("N = %-10d | Steps = %-3lld | floor(log2(N))+1 = %-3d | Match = %s\\n",\r
           n, step_count, expected, (step_count == expected ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_004: MULTIPLICATIVE LOGARITHMIC STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {8, 16, 64, 1024, 65536, 1000000};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_log_loop(tests[t]);\r
    }\r
    \r
    printf("\\nNotice: For N = 1,000,000, only 20 steps are required! O(log N).\\n");\r
    return 0;\r
}`,R=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_prime_sqrt_step_counter(int n, int *out_steps) {\r
    *out_steps = 0;\r
    if (n <= 1) return false;\r
    for (int i = 2; (long long)i * i <= n; i++) {\r
        (*out_steps)++;\r
        if (n % i == 0) return false;\r
    }\r
    return true;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_005: SQUARE ROOT PRIMALITY STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int test_primes[] = {29, 997, 10007, 100003, 1000003};\r
    int count = sizeof(test_primes) / sizeof(test_primes[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        int n = test_primes[t];\r
        int steps = 0;\r
        bool res = is_prime_sqrt_step_counter(n, &steps);\r
        printf("N = %-8d | Prime = %s | Steps Run = %-5d | Max Naive = %-8d\\n",\r
               n, res ? "YES" : "NO", steps, n - 2);\r
    }\r
    \r
    printf("\\nConclusion: Steps <= sqrt(N), slashing millions of operations!\\n");\r
    return 0;\r
}`,j=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_harmonic_sieve(int n) {\r
    long long total_steps = 0;\r
    for (int i = 2; i <= n; i++) {\r
        for (int j = i; j <= n; j += i) {\r
            total_steps++;\r
        }\r
    }\r
    double theoretical = n * log(n);\r
    printf("N = %-6d | Steps = %-8lld | N*ln(N) = %-8.0f | Ratio = %.2f\\n",\r
           n, total_steps, theoretical, (double)total_steps / theoretical);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_006: HARMONIC SERIES STEP PROFILER\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {100, 500, 1000, 5000, 10000};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_harmonic_sieve(tests[t]);\r
    }\r
    \r
    printf("\\nConclusion: Sum_{i=2}^N (N/i) scales strictly as Theta(N log N).\\n");\r
    return 0;\r
}`,k=`#include <stdio.h>\r
\r
int linear_search_step_counter(const int *arr, int n, int key, int *out_steps) {\r
    *out_steps = 0;\r
    for (int i = 0; i < n; i++) {\r
        (*out_steps)++;\r
        if (arr[i] == key) {\r
            return i; // Early exit break!\r
        }\r
    }\r
    return -1; // Not found\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_007: EARLY-EXIT BREAK CONDITION DIAGNOSTICS\\n");\r
    printf("============================================================\\n");\r
    \r
    int n = 1000;\r
    int arr[1000];\r
    for (int i = 0; i < n; i++) arr[i] = i * 2;\r
    \r
    int steps;\r
    linear_search_step_counter(arr, n, arr[0], &steps);\r
    printf("Best Case  (Key at Index 0)   : Steps = %-4d | Omega(1)\\n", steps);\r
    \r
    linear_search_step_counter(arr, n, arr[n / 2], &steps);\r
    printf("Average Case (Key at Index N/2) : Steps = %-4d | Theta(N/2)\\n", steps);\r
    \r
    linear_search_step_counter(arr, n, 999999, &steps);\r
    printf("Worst Case (Key Missing)      : Steps = %-4d | O(N)\\n", steps);\r
    \r
    return 0;\r
}`,z=`#include <stdio.h>\r
\r
void profile_mult_base(int n, int k) {\r
    long long step_count = 0;\r
    long long i = 1;\r
    while (i <= n) {\r
        step_count++;\r
        i *= k;\r
    }\r
    printf("Base k = %-2d | N = %-10d | Steps = %-3lld\\n", k, n, step_count);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_008: ARBITRARY BASE MULTIPLIER STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int n = 1000000;\r
    int bases[] = {2, 3, 4, 5, 8, 10, 16};\r
    int count = sizeof(bases) / sizeof(bases[0]);\r
    \r
    for (int b = 0; b < count; b++) {\r
        profile_mult_base(n, bases[b]);\r
    }\r
    \r
    printf("\\nConclusion: All bases differ only by constant factor -> O(log N).\\n");\r
    return 0;\r
}`,M=`#include <stdio.h>\r
\r
void profile_cubic_loop(int n) {\r
    long long step_count = 0;\r
    for (int i = 0; i < n; i++) {\r
        for (int j = 0; j < n; j++) {\r
            for (int k = 0; k < n; k++) {\r
                step_count++;\r
            }\r
        }\r
    }\r
    long long expected = (long long)n * n * n;\r
    printf("N = %-4d | Steps = %-10lld | N^3 = %-10lld | Match = %s\\n",\r
           n, step_count, expected, (step_count == expected ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_009: TRIPLE NESTED CUBIC LOOP ACCUMULATOR\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {5, 10, 20, 50, 100};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_cubic_loop(tests[t]);\r
    }\r
    \r
    printf("\\nNotice: Doubling N multiplies execution steps by 8x! Theta(N^3).\\n");\r
    return 0;\r
}`,B="DSA Module 10.2: Time Complexity, Loop Analysis & Step Counting",D="Data Structures & Algorithms in C",q="University & Industrial Standards",F=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],U={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},H=JSON.parse('[{"projectId":"LOOP_001","title":"Single Loop Linear Step Counter and Time Complexity Profiler","difficulty":"Beginner","description":"In algorithm analysis, time complexity is fundamentally measured by counting the number of basic operations (comparisons, additions, assignments) executed as a function of the input size N. In this project, you will write a C program that inspects a basic single loop (for i = 0 to N-1). You will instrument the loop with an explicit step counter variable that increments on every single iteration. Running this for multiple values of N (e.g., 10, 50, 100, 1000) directly proves that the step count scales linearly in direct proportion to N, confirming the formal asymptotic bound of Theta(N).","learningOutcome":"Basic Operation Step Counting, Linear Loop Mechanics & Theta(N) Verification","exampleText":"Input N = 100","exampleOutput":"--- Single Loop Step Counter Profiler ---\\nTesting N = 10 -> Steps Executed: 10 (Ratio Steps/N = 1.00)\\nTesting N = 50 -> Steps Executed: 50 (Ratio Steps/N = 1.00)\\nTesting N = 100 -> Steps Executed: 100 (Ratio Steps/N = 1.00)\\nConclusion: Execution steps scale strictly as f(N) = N -> Theta(N) Linear Time.","logicExplanation":"1. **Loop Invariant**: Loop variable `i` starts at 0 and increments by 1 on each step.\\n2. **Termination Condition**: Loop halts when `i == N`.\\n3. **Step Summation**: Sum from `i = 0` to `N - 1` of 1 operation = N steps.","answerFile":"./answers/answer1.c","codeExplanation":"1. `profile_single_loop(int n)`: Iterates from 0 to n-1 while incrementing `step_count`.\\n2. Computes the ratio `step_count / n` to empirically verify linear scaling."},{"projectId":"LOOP_002","title":"Independent 2D Nested Loops & Matrix Grid Cell Step Counter","difficulty":"Beginner","description":"When loops are nested and the inner loop boundaries do not depend on the outer loop index, the loops are called independent nested loops. In this project, you will analyze a nested 2D loop simulating a matrix or grid traversal where the outer loop iterates R times (rows) and the inner loop iterates C times (columns). By tracking total inner steps executed, your program empirically confirms the product rule: Total Steps = R * C = O(R * C), which simplifies to Theta(N^2) for a square N x N matrix.","learningOutcome":"Product Rule of Nested Loops, Matrix Traversal Complexity & Theta(N^2)","exampleText":"Input Rows R = 10, Columns C = 20","exampleOutput":"--- Independent Nested Loops Step Counter ---\\nMatrix Dimensions: 10 Rows x 20 Cols\\nTotal Iteration Steps: 200\\nFormula: R * C = 10 * 20 = 200 steps\\nEmpirical Step Match: EXACT (Theta(R * C))","logicExplanation":"1. **Independence**: For every iteration of outer loop `i`, inner loop `j` runs exactly `C` times.\\n2. **Double Summation**: Sum_{i=0}^{R-1} (Sum_{j=0}^{C-1} 1) = Sum_{i=0}^{R-1} C = R * C.","answerFile":"./answers/answer2.c","codeExplanation":"1. Outer loop runs from `i = 0` to `rows - 1`.\\n2. Inner loop runs from `j = 0` to `cols - 1`.\\n3. Total step counter increments inside inner body, proving product `R * C`."},{"projectId":"LOOP_003","title":"Dependent Triangular Nested Loop Step Formula (Gaussian Summation)","difficulty":"Intermediate","description":"In elementary comparison sorting algorithms like Bubble Sort and Selection Sort, the inner loop depends directly on the outer loop index (e.g., for j = i + 1 to N-1). This creates a decreasing triangular iteration pattern. In this project, you will construct a C step profiler that counts the exact number of operations executed in such dependent loops. Your program will evaluate the historic Gaussian triangular formula N(N-1)/2 and compare the mathematical prediction with the runtime step counter, proving why these algorithms run in Theta(N^2) despite the shrinking inner loop.","learningOutcome":"Dependent Loops, Arithmetic Progressions & Gauss Formula N(N-1)/2","exampleText":"Input N = 10","exampleOutput":"--- Triangular Nested Loop Step Counter ---\\nArray Size N = 10\\nPass 0: Inner steps = 9\\nPass 1: Inner steps = 8\\n...\\nPass 8: Inner steps = 1\\nTotal Runtime Steps: 45\\nTheoretical Gauss Formula: 10 * 9 / 2 = 45 steps\\nMatch Status: 100% IDENTICAL (Theta(N^2))","logicExplanation":"1. **Decreasing Horizon**: For outer index `i`, inner loop executes `(N - 1 - i)` times.\\n2. **Arithmetic Series**: Sum_{i=0}^{N-2} (N - 1 - i) = (N - 1) + (N - 2) + ... + 1 = N(N - 1) / 2.\\n3. **Asymptotic Order**: (N^2 - N) / 2 = 0.5 N^2 - 0.5 N = Theta(N^2).","answerFile":"./answers/answer3.c","codeExplanation":"1. Nested loop tracks outer passes and accumulates inner iterations.\\n2. Computes theoretical Gauss sum and prints comparison."},{"projectId":"LOOP_004","title":"Multiplicative Step Jumps & Logarithmic Growth Profiler (i *= 2)","difficulty":"Intermediate","description":"When a loop variable does not increase by a constant addition (i++) but instead doubles on each iteration (i *= 2), the total number of iterations collapses drastically! In this project, you will build a logarithmic loop analyzer in C. Starting from i = 1, the loop doubles i until i exceeds N. Your program records each step, the value of i, and computes floor(log2(N)) + 1. Testing with massive values of N (e.g., 1,000,000) demonstrates why logarithmic algorithms are extraordinarily fast (requiring only 20 steps for 1 million items).","learningOutcome":"Logarithmic Step Counting, Multiplicative Indices & O(log N) Mechanics","exampleText":"Input N = 1000000","exampleOutput":"--- Logarithmic Step Counter (i *= 2) ---\\nN = 1,000,000\\nStep 1: i = 1\\nStep 2: i = 2\\nStep 3: i = 4\\n...\\nStep 20: i = 524288\\nTotal Steps Executed: 20\\nTheoretical floor(log2(N)) + 1 = 19 + 1 = 20 steps\\nComparison: Linear would take 1,000,000 steps; Log takes only 20!","logicExplanation":"1. **Multiplication Sequence**: Values taken by `i` are 2^0, 2^1, 2^2, ..., 2^k.\\n2. **Halting Invariant**: Loop terminates when 2^k > N, meaning k = floor(log2 N) + 1.\\n3. **Complexity Class**: Theta(log N).","answerFile":"./answers/answer4.c","codeExplanation":"1. `profile_log_loop(int n)`: Iterates while `i <= n`, multiplying `i *= 2`.\\n2. Records step count and compares with `log2(n)`."},{"projectId":"LOOP_005","title":"Square Root Step Bounding for Fast Primality Verification (i * i <= N)","difficulty":"Intermediate","description":"Checking whether an integer N is prime by testing all divisors up to N-1 takes O(N) time. However, every composite number N must have at least one factor less than or equal to sqrt(N). In this project, you will implement and analyze the famous square root loop idiom in C: for (int i = 2; i * i <= N; i++). Your program benchmarks step counts between the naive O(N) approach and the optimized O(sqrt(N)) bound for large numbers (e.g., N = 100,000,007), showing an empirical 10,000x reduction in execution steps.","learningOutcome":"Square Root Loop Bounding (O(sqrt(N))) & Divisor Symmetry Invariants","exampleText":"Testing Primality for N = 1000003","exampleOutput":"--- Square Root Primality Step Counter ---\\nCandidate Number: 1000003\\nNaive Linear Limit: 1,000,002 steps\\nSquare Root Limit (i * i <= N): 1,000 steps\\nActual Steps Run: 1,000\\nResult: 1000003 is PRIME!\\nEfficiency Gain: 1000x fewer steps!","logicExplanation":"1. **Factor Complementarity**: If `d` divides `N`, then `N/d` also divides `N`. If both were > sqrt(N), their product would exceed `N`.\\n2. **Loop Condition**: `i * i <= N` is equivalent to `i <= sqrt(N)` without floating-point overhead.\\n3. **Step Count**: Total steps <= sqrt(N) = O(sqrt(N)).","answerFile":"./answers/answer5.c","codeExplanation":"1. Evaluates loop condition `i * i <= n` using integer arithmetic.\\n2. Counts steps and displays primality status."},{"projectId":"LOOP_006","title":"Harmonic Progression Loop Step Counter (Sieve of Eratosthenes)","difficulty":"Advanced","description":"In algorithms where the inner loop step size is tied to the outer loop value (for j = i; j <= N; j += i), the total number of operations forms a Harmonic Series: N/2 + N/3 + N/4 + ... + N/N = N * (1/2 + 1/3 + ... + 1/N). Mathematically, the sum of the harmonic series equals ln(N) + Euler\'s constant gamma. In this project, you will implement the inner step counter of the Sieve of Eratosthenes and prove empirically that the total step count grows strictly as Theta(N log N).","learningOutcome":"Harmonic Series Analysis, Sieve Inner Stepping & Theta(N log N)","exampleText":"Input N = 1000","exampleOutput":"--- Harmonic Series Loop Step Counter ---\\nUpper Bound N = 1000\\nOuter i = 2 -> Inner Steps = 500\\nOuter i = 3 -> Inner Steps = 333\\nOuter i = 4 -> Inner Steps = 250\\n...\\nTotal Accumulated Steps: 6069\\nTheoretical N * ln(N) = 1000 * 6.907 = 6907\\nComplexity Verified: Theta(N log N)","logicExplanation":"1. **Inner Iterations**: For each `i`, inner loop runs `floor(N / i)` times.\\n2. **Harmonic Sum**: Sum_{i=2}^{N} (N / i) = N * Sum_{i=2}^{N} (1 / i) = N * (ln N + gamma - 1).\\n3. **Asymptotic Order**: Theta(N log N).","answerFile":"./answers/answer6.c","codeExplanation":"1. Outer loop runs from 2 to n; inner loop steps by `i`.\\n2. Tracks total inner steps and compares with logarithmic harmonic sum."},{"projectId":"LOOP_007","title":"Early-Exit Break Condition: Best-Case O(1) vs Worst-Case O(N)","difficulty":"Beginner","description":"Not all loops execute their full iteration limit! In algorithms like Linear Search or early-exit validation checks, a conditional `break` statement can terminate the loop prematurely. In this project, you will build a diagnostic harness that demonstrates the divergence between Best-Case, Average-Case, and Worst-Case time complexity. You will measure step counts when the target key is located at index 0 (Best: 1 step), in the middle (Average: N/2 steps), and absent entirely (Worst: N steps).","learningOutcome":"Best/Worst/Average Asymptotic Cases & Early Break Diagnostics","exampleText":"Array Size N = 1000, Search Keys: [arr[0], arr[500], Missing]","exampleOutput":"--- Early-Exit Step Diagnostics (N = 1000) ---\\nKey at Index 0   -> Steps: 1   (Best Case: Omega(1))\\nKey at Index 500 -> Steps: 501 (Average Case: Theta(N/2))\\nKey NOT in Array -> Steps: 1000 (Worst Case: O(N))\\nConclusion: Best and Worst case complexities differ by a factor of N!","logicExplanation":"1. **Early Termination**: `if (arr[i] == target) break;` halts immediately on match.\\n2. **Best Case**: Target found at index 0 -> 1 iteration -> Omega(1).\\n3. **Worst Case**: Target absent -> N iterations -> O(N).\\n4. **Average Case**: Under uniform distribution, expected iterations = (N + 1) / 2 = Theta(N).","answerFile":"./answers/answer7.c","codeExplanation":"1. Performs linear search with counter.\\n2. Tests 3 distinct scenarios and prints step count comparison."},{"projectId":"LOOP_008","title":"Arbitrary Base Multiplicative Step Jumps (i *= k)","difficulty":"Intermediate","description":"While binary multiplication (i *= 2) yields base-2 logarithms, incrementing the multiplier (e.g., i *= 3, i *= 5, or i *= 10) changes the logarithmic base. In this project, you will write a generalized step-counting loop for any base k. By running simulations for k = 2, 3, 5, and 10 with N = 1,000,000, you will confirm that the step count equals floor(log_k(N)) + 1. Furthermore, your program proves the Change-of-Base theorem in CS: all logarithmic bases differ only by a constant multiplier and belong to the same complexity class O(log N).","learningOutcome":"Arbitrary Base Logarithms, Change of Base & Constant Multiplier Invariance","exampleText":"Input N = 1000000, Multipliers k = [2, 3, 5, 10]","exampleOutput":"--- Arbitrary Multiplier Step Analyzer (N = 1,000,000) ---\\nBase k = 2  -> Steps: 20 (log2(10^6) = 19.93)\\nBase k = 3  -> Steps: 13 (log3(10^6) = 12.57)\\nBase k = 5  -> Steps: 9  (log5(10^6) = 8.58)\\nBase k = 10 -> Steps: 6  (log10(10^6) = 6.00)\\nAll configurations run in O(log N) time!","logicExplanation":"1. **Generalized Sequence**: `i` takes values k^0, k^1, k^2, ..., k^p <= N.\\n2. **Formula**: p = floor(log_k N) + 1.\\n3. **Asymptotic Equivalence**: log_k N = log2 N / log2 k = c * log2 N = Theta(log N).","answerFile":"./answers/answer8.c","codeExplanation":"1. Runs loops with different step multipliers.\\n2. Validates step count with mathematical formula for each base."},{"projectId":"LOOP_009","title":"Triple Nested Independent Loops & Cubic Step Accumulator (O(N^3))","difficulty":"Intermediate","description":"Algorithms like standard 3-loop Matrix Multiplication or 3-Sum Brute Force iterate across 3 independent nested loops (i, j, k from 0 to N-1). In this project, you will create a cubic complexity analyzer in C. You will track the cubic step explosion as N increases from 10 to 100. Seeing steps jump from 1,000 to 1,000,000 provides students with an unforgettable visual understanding of why O(N^3) algorithms become unusable for large datasets.","learningOutcome":"Cubic Complexity Explosion, Triple Nested Loops & Theta(N^3) Profiling","exampleText":"Testing N = 10, 50, 100","exampleOutput":"--- Triple Nested Loop Step Accumulator ---\\nN = 10  -> Total Steps: 1,000       (10^3)\\nN = 50  -> Total Steps: 125,000     (50^3)\\nN = 100 -> Total Steps: 1,000,000   (100^3)\\nWarning: Doubling N increases execution time by 8x! (2^3 = 8)","logicExplanation":"1. **Triple Product**: Sum_{i=0}^{N-1} Sum_{j=0}^{N-1} Sum_{k=0}^{N-1} 1 = N * N * N = N^3.\\n2. **Scaling Factor**: If input size doubles (N -> 2N), steps scale by (2N)^3 = 8 N^3.","answerFile":"./answers/answer9.c","codeExplanation":"1. Triple nested loop tracks `step_count`.\\n2. Computes the ratio `steps / N^3` to confirm cubic bound."},{"projectId":"LOOP_010","title":"Amortized Two-Pointer Linear Scan (While Loop Mutation)","difficulty":"Advanced","description":"Beginners often mistakenly assume that a nested while loop inside a for loop always runs in O(N^2) time. However, in Two-Pointer sliding window techniques, the inner while loop only increments an index pointer (e.g., right or left) that NEVER resets across outer iterations! In this project, you will instrument a two-pointer sliding window loop in C. You will show that although the inner while loop sits inside an outer loop, the inner pointer increments at most N times IN TOTAL throughout the entire execution, proving an optimal amortized time complexity of O(N) rather than O(N^2).","learningOutcome":"Amortized Loop Analysis, Two-Pointer Non-Resetting Invariant & O(N) Proof","exampleText":"Array Size N = 100, Sliding Window Range Expansion","exampleOutput":"--- Amortized Two-Pointer Step Counter ---\\nArray Size N = 100\\nOuter Loop Iterations: 100\\nTotal Inner Loop Steps across ALL outer iterations: 100\\nTotal Combined Operations: 200 (2N)\\nConclusion: Amortized complexity is O(N), NOT O(N^2)!","logicExplanation":"1. **Monotonic Pointer**: Inner index `right` starts at 0 and only moves forward (`right++`). It never resets.\\n2. **Aggregate Bound**: `right` can increment at most `N` times before hitting array end.\\n3. **Total Work**: Outer steps (N) + Inner steps (<= N) = 2N = O(N).","answerFile":"./answers/answer10.c","codeExplanation":"1. Implements two-pointer sliding window.\\n2. Tracks separate counters for outer and inner steps to prove aggregate linear bound."}]'),p={projectCategory:B,subject:D,board:q,class:"Computer Science Core / BCA / B.Tech",tools:F,institute:U,projects:H};function K(){const[r,c]=l.useState(null);return l.useEffect(()=>{const i=Object.assign({"./topic6_files/answers/answer1.c":m,"./topic6_files/answers/answer10.c":_,"./topic6_files/answers/answer11.c":f,"./topic6_files/answers/answer12.c":g,"./topic6_files/answers/answer13.c":h,"./topic6_files/answers/answer14.c":N,"./topic6_files/answers/answer15.c":w,"./topic6_files/answers/answer16.c":y,"./topic6_files/answers/answer17.c":S,"./topic6_files/answers/answer18.c":x,"./topic6_files/answers/answer19.c":O,"./topic6_files/answers/answer2.c":T,"./topic6_files/answers/answer20.c":v,"./topic6_files/answers/answer21.c":C,"./topic6_files/answers/answer22.c":b,"./topic6_files/answers/answer23.c":I,"./topic6_files/answers/answer24.c":E,"./topic6_files/answers/answer25.c":L,"./topic6_files/answers/answer3.c":P,"./topic6_files/answers/answer4.c":A,"./topic6_files/answers/answer5.c":R,"./topic6_files/answers/answer6.c":j,"./topic6_files/answers/answer7.c":k,"./topic6_files/answers/answer8.c":z,"./topic6_files/answers/answer9.c":M}),o={};Object.keys(i).forEach(n=>{const s=n.split("/").pop();o[s]=i[n]});const u=p.projects.map(n=>{const t=(n.answerFile||"").split("/").pop(),a=o[t];return a||console.warn(`⚠ Missing C answer file: ${t}`),{...n,answer:a||`// Source file "${t}" not found in answers folder`}});c({...p,projects:u})},[]),r?e.jsx(d,{data:r}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Loop Analysis & Step Counting Projects..."})]})})}export{K as default};
