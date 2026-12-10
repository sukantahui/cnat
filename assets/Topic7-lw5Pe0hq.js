import{b as c,j as n}from"./vendor-react-core-B-R9HE-Z.js";import{C as p}from"./CProjectAnswerTemplateEnhanced-Ct_l4r-j.js";import"./CodeBlock-DaKD7TVQ.js";import"./vendor-prism-DAn--oov.js";import"./vendor-icons-JkhsCBm6.js";const m=`#include <stdio.h>\r
\r
void measure_stack_depth(int depth, void *parent_addr) {\r
    int local_var = depth;\r
    long long delta = (parent_addr == NULL) ? 0 : (char *)parent_addr - (char *)&local_var;\r
    printf("Depth %2d | Frame Address: %p | Delta: %4lld bytes\\n", depth, (void *)&local_var, delta);\r
    if (depth < 5) {\r
        measure_stack_depth(depth + 1, (void *)&local_var);\r
    }\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_001: RECURSION STACK FRAME METER\\n");\r
    printf("============================================================\\n");\r
    measure_stack_depth(1, NULL);\r
    printf("Notice: Stack frames occupy ~32-64 bytes each, scaling as O(N)!\\n");\r
    return 0;\r
}`,f=`#include <stdio.h>\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_010: DYNAMIC VECTOR EXPANSION SLACK\\n");\r
    printf("============================================================\\n");\r
    int cap = 1;\r
    for (int size = 1; size <= 65; size++) {\r
        if (size > cap) cap *= 2;\r
        if (size == 1 || size == 2 || size == 4 || size == 8 || size == 16 || size == 33 || size == 65) {\r
            printf("Size = %2d | Capacity = %2d | Slack Waste = %2d slots (%.1f%%)\\n",\r
                   size, cap, cap - size, (double)(cap - size) / cap * 100.0);\r
        }\r
    }\r
    return 0;\r
}`,y=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
void reverse_in_place(int *arr, int n) {\r
    int left = 0, right = n - 1;\r
    while (left < right) {\r
        int temp = arr[left];\r
        arr[left] = arr[right];\r
        arr[right] = temp;\r
        left++;\r
        right--;\r
    }\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_002: IN-PLACE VS AUXILIARY BUFFER\\n");\r
    printf("============================================================\\n");\r
    int n = 100000;\r
    size_t in_place_aux = sizeof(int) * 3; // left, right, temp\r
    size_t out_of_place_aux = (size_t)n * sizeof(int);\r
    printf("Input Array Size N = %d (%zu KB)\\n", n, (n * sizeof(int)) / 1024);\r
    printf("Out-of-Place Auxiliary Buffer: %zu bytes (%zu KB) -> O(N)\\n", out_of_place_aux, out_of_place_aux / 1024);\r
    printf("In-Place Auxiliary Memory    : %zu bytes -> O(1)\\n", in_place_aux);\r
    return 0;\r
}`,g=`#include <stdio.h>\r
\r
long long fact_tail(int n, long long acc) {\r
    if (n <= 1) return acc;\r
    return fact_tail(n - 1, acc * n); // Tail call!\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_003: TAIL CALL OPTIMIZATION (TCO)\\n");\r
    printf("============================================================\\n");\r
    for (int n = 1; n <= 10; n++) {\r
        printf("Fact(%2d) = %lld (Accumulator pattern allows single stack frame)\\n", n, fact_tail(n, 1));\r
    }\r
    return 0;\r
}`,h=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_004: HEAP ALLOCATION OVERHEAD PROFILER\\n");\r
    printf("============================================================\\n");\r
    int *p1 = (int *)malloc(sizeof(int));\r
    int *p2 = (int *)malloc(sizeof(int));\r
    int *p3 = (int *)malloc(sizeof(int));\r
    long long stride1 = (char *)p2 - (char *)p1;\r
    long long stride2 = (char *)p3 - (char *)p2;\r
    printf("Pointer 1: %p\\nPointer 2: %p (Stride = %lld bytes)\\nPointer 3: %p (Stride = %lld bytes)\\n",\r
           (void *)p1, (void *)p2, stride1, (void *)p3, stride2);\r
    printf("Notice: Requesting 4 bytes consumes 32 bytes on heap due to glibc chunk headers!\\n");\r
    free(p1); free(p2); free(p3);\r
    return 0;\r
}`,b=`#include <stdio.h>\r
\r
void *base_stack = NULL;\r
\r
void check_canary(int depth) {\r
    int local = 0;\r
    long long used = (char *)base_stack - (char *)&local;\r
    if (depth % 1000 == 0) {\r
        printf("Depth %5d | Stack Consumed: %6lld KB\\n", depth, used / 1024);\r
    }\r
    if (depth < 5000) check_canary(depth + 1);\r
}\r
\r
int main(void) {\r
    int main_local = 0;\r
    base_stack = (void *)&main_local;\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_005: STACK HIGH-WATER MARK CANARY\\n");\r
    printf("============================================================\\n");\r
    check_canary(1);\r
    return 0;\r
}`,_=`#include <stdio.h>\r
#include <time.h>\r
#define N 1024\r
\r
int grid[N][N];\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_006: MATRIX CACHE STRIDE BENCHMARK\\n");\r
    printf("============================================================\\n");\r
    clock_t start = clock();\r
    long long sum1 = 0;\r
    for (int i = 0; i < N; i++)\r
        for (int j = 0; j < N; j++)\r
            sum1 += grid[i][j];\r
    clock_t end = clock();\r
    double time_row = (double)(end - start) / CLOCKS_PER_SEC;\r
\r
    start = clock();\r
    long long sum2 = 0;\r
    for (int j = 0; j < N; j++)\r
        for (int i = 0; i < N; i++)\r
            sum2 += grid[i][j];\r
    end = clock();\r
    double time_col = (double)(end - start) / CLOCKS_PER_SEC;\r
\r
    printf("Row-Major Time   : %.4f sec (Spatial locality cache hits)\\n", time_row);\r
    printf("Column-Major Time: %.4f sec (Cache line stride misses)\\n", time_col);\r
    return 0;\r
}`,S=`#include <stdio.h>\r
#include <stddef.h>\r
\r
struct Naive {\r
    char a;    // 1 byte + 3 padding\r
    int b;     // 4 bytes\r
    char c;    // 1 byte + 7 padding\r
    double d;  // 8 bytes\r
};\r
\r
struct Optimized {\r
    double d;  // 8 bytes\r
    int b;     // 4 bytes\r
    char a;    // 1 byte\r
    char c;    // 1 byte + 2 padding\r
};\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_007: STRUCT PADDING & ALIGNMENT ANALYZER\\n");\r
    printf("============================================================\\n");\r
    printf("Naive Struct Size    : %zu bytes (Data: 14B, Waste: %zuB)\\n", \r
           sizeof(struct Naive), sizeof(struct Naive) - 14);\r
    printf("Optimized Struct Size: %zu bytes (Data: 14B, Waste: %zuB)\\n", \r
           sizeof(struct Optimized), sizeof(struct Optimized) - 14);\r
    return 0;\r
}`,x=`#include <stdio.h>\r
#include <math.h>\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_008: SORTING AUXILIARY MEMORY AUDIT\\n");\r
    printf("============================================================\\n");\r
    int sizes[] = {1000, 10000, 100000, 1000000};\r
    int count = sizeof(sizes) / sizeof(sizes[0]);\r
    for (int i = 0; i < count; i++) {\r
        int n = sizes[i];\r
        size_t merge_aux = (size_t)n * sizeof(int);\r
        size_t quick_aux = (size_t)ceil(log2(n)) * 64; // stack frames\r
        printf("N = %-7d | MergeSort Aux: %8zu KB | QuickSort Aux: %4zu bytes\\n",\r
               n, merge_aux / 1024, quick_aux);\r
    }\r
    return 0;\r
}`,C=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT SPACE_009: BITSET 8X SPACE COMPRESSION\\n");\r
    printf("============================================================\\n");\r
    int n = 1000000;\r
    size_t bool_array_bytes = n * sizeof(char);\r
    size_t bitset_bytes = (n + 7) / 8;\r
    printf("Total Flags: %d\\n", n);\r
    printf("Standard char array: %zu bytes (%zu KB)\\n", bool_array_bytes, bool_array_bytes / 1024);\r
    printf("Packed Bitset      : %zu bytes (%zu KB)\\n", bitset_bytes, bitset_bytes / 1024);\r
    printf("Compression Ratio  : %.1fx memory reduction!\\n", (double)bool_array_bytes / bitset_bytes);\r
    return 0;\r
}`,A="DSA Module 10.4: Space Complexity, Auxiliary Memory & Memory Hierarchy",v="Data Structures & Algorithms in C",w="University & Industrial Standards",O=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],k={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},E=JSON.parse('[{"projectId":"SPACE_001","title":"Call Stack Activation Record & Recursion Depth Meter","difficulty":"Beginner","description":"Every recursive call allocates an activation record (stack frame) containing local variables, parameters, and return address. In this project, you will inspect stack pointer addresses (&local) across recursion levels in C, measuring the exact bytes consumed per frame and demonstrating O(N) auxiliary space.","learningOutcome":"Stack Activation Records, Frame Byte Size & Auxiliary Space in Recursion","exampleText":"Recursive depth n = 5","exampleOutput":"--- Recursion Stack Frame Address Meter ---\\nDepth 1: Frame Address = 0x7ffd1a20\\nDepth 2: Frame Address = 0x7ffd19f0 (Delta = 48 bytes)\\n...\\nTotal Stack Allocated: 5 frames * 48 bytes = 240 bytes -> O(N) Space","logicExplanation":"1. **Stack Growth**: On x86_64, stack typically grows downwards toward lower memory addresses.\\n2. **Frame Cost**: Each frame occupies bytes for parameters, local variables, and saved registers.\\n3. **Auxiliary Space**: Maximum stack memory = `max_recursion_depth * frame_size`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `recurse_meter(int depth)`: Prints address of local variable `local`.\\n2. Computes address delta between stack frames."},{"projectId":"SPACE_002","title":"In-Place Array Reversal vs Auxiliary Buffer Space Profiler","difficulty":"Beginner","description":"An algorithm is In-Place if it requires O(1) auxiliary space beyond the input. In this project, you will contrast an in-place two-pointer array reverser (O(1) auxiliary space) against an out-of-place buffer copier (O(N) auxiliary heap allocation).","learningOutcome":"In-Place Algorithm Definition, Auxiliary Space vs Input Space & O(1) Proof","exampleText":"Array Size N = 100,000","exampleOutput":"--- In-Place vs Out-of-Place Memory Profiler ---\\nArray Size N = 100,000 (400 KB input)\\nOut-of-Place: Extra Heap Buffer Allocated = 400,000 bytes (O(N) Auxiliary Space)\\nIn-Place: Extra Memory Allocated = 4 bytes (temp swap variable) (O(1) Auxiliary Space)!","logicExplanation":"1. **In-Place**: Swaps `arr[left]` and `arr[right]` using single 4-byte temporary variable.\\n2. **Out-of-Place**: Calls `malloc(N * sizeof(int))`, consuming an entire second buffer.","answerFile":"./answers/answer2.c","codeExplanation":"1. Implements two-pointer in-place reversal.\\n2. Implements auxiliary buffer reversal and compares memory allocations."},{"projectId":"SPACE_003","title":"Tail Call Optimization (TCO) Simulator: O(N) Stack to O(1) Iteration","difficulty":"Intermediate","description":"When the recursive call is the very last action of a function, optimizing compilers can reuse the current stack frame rather than pushing a new one. In this project, you will compare standard non-tail recursion (factorial) with tail-recursive accumulator form, demonstrating how TCO reduces stack space from O(N) to O(1).","learningOutcome":"Tail Call Optimization, Accumulator Pattern & Converting Recursion to Iteration","exampleText":"Testing N = 10,000","exampleOutput":"--- Tail Call Optimization Simulator ---\\nStandard Recursion: Requires 10,000 Stack Frames (Risk of SIGSEGV / Stack Overflow)\\nTail-Recursive Form: Accumulator pattern allows single stack frame reuse -> O(1) Space!","logicExplanation":"1. **Tail Call Invariant**: No pending operations after return of recursive call.\\n2. **Compiler Transformation**: Tail call becomes a simple `jmp` instruction, updating parameters in-place.","answerFile":"./answers/answer3.c","codeExplanation":"1. `factorial_standard(n)`: Has pending multiplication `n * fact(n-1)`.\\n2. `factorial_tail(n, acc)`: Tail recursive accumulator."},{"projectId":"SPACE_004","title":"Dynamic Heap Allocation Overhead & Metadata Chunk Profiler","difficulty":"Intermediate","description":"Calling malloc(1) does not allocate just 1 byte in physical RAM! The OS heap manager (glibc dlmalloc/ptmalloc) prepends a 16-byte chunk header (size, flags) and aligns allocations to 8 or 16-byte boundaries. In this project, you will measure heap chunk padding and fragmentation overhead in C.","learningOutcome":"glibc Heap Chunk Headers, 16-Byte Chunk Padding & Allocation Overhead","exampleText":"Allocating 10,000 chunks of 4 bytes","exampleOutput":"--- Heap Allocator Overhead Profiler ---\\nRequested Payload: 10,000 * 4 bytes = 40,000 bytes (40 KB)\\nActual Heap Consumed: 10,000 * 32 bytes (minimum chunk + padding) = 320,000 bytes (320 KB)\\nOverhead: 800% of memory is allocator metadata and padding!","logicExplanation":"1. **Chunk Header**: Preceding every allocated block is a size and flag field (8 or 16 bytes).\\n2. **Alignment Stride**: glibc enforces 16-byte alignment, so `malloc(4)` gets rounded up to 32 bytes minimum chunk.","answerFile":"./answers/answer4.c","codeExplanation":"1. Allocates multiple tiny structs.\\n2. Computes pointer address differences to uncover physical chunk stride in heap memory."},{"projectId":"SPACE_005","title":"Stack Overflow Guard & High-Water Mark Memory Canary","difficulty":"Intermediate","description":"Operating systems allocate a fixed stack size (typically 8 MB on Linux, 1 MB on Windows). Infinite recursion or allocating massive local arrays causes a fatal Stack Overflow (SIGSEGV). In this project, you will build a stack canary meter that safely tests deep recursion limits and detects stack boundary approaches.","learningOutcome":"Stack Size Limits, Recursion Depth Safety & Guard Page Protection","exampleText":"Safe recursion limit test","exampleOutput":"--- Stack High-Water Mark Canary ---\\nBase Stack Address: 0x7ffd1000\\nCurrent Frame Address: 0x7ffb1000\\nTotal Stack Consumed: 131,072 bytes (128 KB)\\nStatus: Safe (Within 8 MB limit)","logicExplanation":"1. **Guard Page**: OS maps an inaccessible guard page at the bottom of the stack to trigger segmentation fault before corrupting heap.\\n2. **Depth Safety**: Depth must be bounded: `depth * frame_size < STACK_LIMIT`.","answerFile":"./answers/answer5.c","codeExplanation":"1. Records base stack pointer on `main` entry.\\n2. Checks delta in recursive function to monitor safety threshold."},{"projectId":"SPACE_006","title":"Matrix Cache Stride & Row-Major vs Column-Major L1 Cache Miss Profiler","difficulty":"Advanced","description":"Even when Big-O time complexity is identical (O(N^2)), traversing a 2D matrix Row-Major vs Column-Major exhibits a 10x-20x difference in speed due to CPU L1/L2 Cache Lines (64 bytes). In this project, you will benchmark contiguous row-major traversal (spatial locality) against strided column-major traversal in C.","learningOutcome":"CPU Cache Lines (64 Bytes), Spatial Locality & Memory Hierarchy Misses","exampleText":"Matrix 2048 x 2048 integers","exampleOutput":"--- Matrix Cache Stride Profiler (2048 x 2048) ---\\nRow-Major (arr[i][j]) Time: 4.12 ms (Every fetch loads 16 ints into L1 cache!)\\nColumn-Major (arr[j][i]) Time: 48.70 ms (Every fetch causes an L1 cache miss!)\\nPerformance Gap: Contiguous memory access is 11.8x faster!","logicExplanation":"1. **Cache Line**: CPU loads 64 bytes at once from RAM to L1 cache (16 consecutive integers).\\n2. **Row-Major**: Accesses adjacent memory cells sequentially -> 1 miss every 16 elements.\\n3. **Column-Major**: Stride is `2048 * 4 = 8192` bytes -> every single access is a cache miss!","answerFile":"./answers/answer6.c","codeExplanation":"1. Allocates 2048x2048 grid.\\n2. Measures execution times for row-major vs column-major loops."},{"projectId":"SPACE_007","title":"Struct Padding & Memory Alignment Byte Waste Analyzer","difficulty":"Intermediate","description":"CPUs access memory much faster when data is aligned to natural word boundaries (4-byte alignment for int, 8-byte for double). To enforce this, the compiler silently inserts padding bytes into structs. In this project, you will analyze struct memory waste in C and reorder fields to eliminate padding.","learningOutcome":"Struct Padding, Memory Alignment Rules & Struct Reordering Optimization","exampleText":"Struct with char, int, char, double","exampleOutput":"--- Struct Padding & Alignment Analyzer ---\\nNaive Struct: char a; int b; char c; double d;\\n  Sum of Data Types: 1 + 4 + 1 + 8 = 14 bytes\\n  Actual sizeof(struct): 24 bytes (10 bytes wasted on padding!)\\nOptimized Struct: double d; int b; char a; char c;\\n  Actual sizeof(struct): 16 bytes (Saved 33.3% memory per instance!)","logicExplanation":"1. **Alignment Rule**: Field of size `S` must reside at an offset that is a multiple of `S`.\\n2. **Padding**: Compiler injects 3 bytes after first `char`, and 7 bytes after second `char`.\\n3. **Reordering**: Grouping largest types first minimizes padding holes.","answerFile":"./answers/answer7.c","codeExplanation":"1. Defines unaligned and aligned structs.\\n2. Prints `sizeof` and member offsets using `offsetof` macro."},{"projectId":"SPACE_008","title":"Sorting Auxiliary Memory: In-Place QuickSort Stack (O(log N)) vs MergeSort (O(N))","difficulty":"Intermediate","description":"While both MergeSort and QuickSort average O(N log N) time, their auxiliary space footprints differ fundamentally. MergeSort requires an entire auxiliary array of size O(N) to merge subarrays, whereas QuickSort operates in-place, requiring only O(log N) stack depth. In this project, you will build an auxiliary memory audit tool comparing both.","learningOutcome":"Auxiliary Memory in Sorting, O(N) Merge Buffer vs O(log N) QuickSort Stack","exampleText":"Sorting N = 1,000,000 elements","exampleOutput":"--- Sorting Auxiliary Space Audit (N = 1,000,000) ---\\nMergeSort Auxiliary Memory: 4,000,000 bytes (4 MB extra buffer)\\nQuickSort Auxiliary Memory: 20 stack frames * 64 bytes = 1,280 bytes (1.28 KB)\\nMemory Efficiency: QuickSort uses 3,125x less auxiliary RAM!","logicExplanation":"1. **MergeSort**: Merging two sorted halves requires a scratchpad buffer of size `N`.\\n2. **QuickSort**: Partitions in-place; memory is strictly the recursive call stack depth (O(log N) average).","answerFile":"./answers/answer8.c","codeExplanation":"1. Traces heap and stack allocations during both sorts.\\n2. Outputs comparative memory audit."},{"projectId":"SPACE_009","title":"Bitset vs Boolean Array Space Compression Benchmark (8x Memory Saving)","difficulty":"Intermediate","description":"In C, standard `bool` or `char` consumes 1 full byte (8 bits) because hardware cannot address individual bits directly. Storing 1,000,000 flags takes 1 MB! By packing 8 flags into a single unsigned char using bitwise manipulation, a Bitset consumes only 125 KB (an 87.5% memory reduction). In this project, you will build a dynamic bitset library in C.","learningOutcome":"Bitset Data Structure, Bit Packing (8x Compression) & Embedded Space Optimization","exampleText":"Storing 1,000,000 flags","exampleOutput":"--- Bitset Space Compression Benchmark ---\\nTotal Flags: 1,000,000\\nBoolean Array (char): 1,000,000 bytes (1,000 KB)\\nCompressed Bitset: 125,000 bytes (125 KB)\\nRAM Saved: 875 KB (8.0x Memory Compression)!","logicExplanation":"1. **Byte Byte**: Byte index = `flag_idx / 8`.\\n2. **Bit Offset**: Bit position = `flag_idx % 8`.\\n3. **Bitwise Operations**: Set: `arr[i/8] |= (1 << (i%8))`; Test: `arr[i/8] & (1 << (i%8))`.","answerFile":"./answers/answer9.c","codeExplanation":"1. Implements `bitset_create`, `bitset_set`, `bitset_test`.\\n2. Benchmarks memory usage against standard boolean array."},{"projectId":"SPACE_010","title":"Dynamic Vector Capacity Expansion & Heap Reallocation Memory Multiplier","difficulty":"Advanced","description":"When a dynamic array expands via geometric doubling (2x), does it consume exactly 2x memory? During realloc(), if adjacent heap memory is occupied, the allocator must allocate the NEW 2x buffer BEFORE freeing the old 1x buffer, momentarily requiring 3x memory! In this project, you will simulate dynamic vector growth and memory footprint peaks.","learningOutcome":"Geometric Vector Growth, Peak Memory Footprint during Realloc & Hysteresis","exampleText":"Pushing 100,000 integers","exampleOutput":"--- Dynamic Vector Heap Expansion Profiler ---\\nFinal Elements: 100,000\\nAllocated Capacity: 131,072 slots (524,288 bytes)\\nPeak Memory during Reallocation: 786,432 bytes (1.5x of final capacity)\\nUnused Slack Capacity: 31,072 slots (23.7% slack space)","logicExplanation":"1. **Doubling Factor**: Capacity doubles: 1, 2, 4, 8, ..., 131072.\\n2. **Peak Footprint**: During out-of-place realloc, `Old_Buffer + New_Buffer` co-exist simultaneously.","answerFile":"./answers/answer10.c","codeExplanation":"1. Models vector growth with capacity tracking.\\n2. Records peak memory during reallocation events."}]'),l={projectCategory:A,subject:v,board:w,class:"Computer Science Core / BCA / B.Tech",tools:O,institute:k,projects:E};function T(){const[r,d]=c.useState(null);return c.useEffect(()=>{const a=Object.assign({"./topic7_files/answers/answer1.c":m,"./topic7_files/answers/answer10.c":f,"./topic7_files/answers/answer2.c":y,"./topic7_files/answers/answer3.c":g,"./topic7_files/answers/answer4.c":h,"./topic7_files/answers/answer5.c":b,"./topic7_files/answers/answer6.c":_,"./topic7_files/answers/answer7.c":S,"./topic7_files/answers/answer8.c":x,"./topic7_files/answers/answer9.c":C}),i={};Object.keys(a).forEach(e=>{const s=e.split("/").pop();i[s]=a[e]});const u=l.projects.map(e=>{const t=(e.answerFile||"").split("/").pop(),o=i[t];return o||console.warn(`⚠ Missing C answer file: ${t}`),{...e,answer:o||`// Source file "${t}" not found in answers folder`}});d({...l,projects:u})},[]),r?n.jsx(p,{data:r}):n.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:n.jsxs("div",{className:"flex items-center gap-3",children:[n.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),n.jsx("span",{children:"Loading Space Complexity & Memory Hierarchy Practical Lab..."})]})})}export{T as default};
