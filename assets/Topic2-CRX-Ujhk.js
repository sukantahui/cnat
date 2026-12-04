import{b as h,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as Z}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ee}from"./FAQTemplate-16IfroqC.js";import{P as se}from"./PlainTextPrint-C6NaUtnE.js";import{E as te}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const re=[{id:1,question:"How is a 2D array stored inside physical computer RAM?",options:["As a flat, linear 1D sequence of contiguous bytes mapped by an offset formula","As a physical 2D grid of silicon rows and columns dedicated to each matrix","As a binary search tree of row pointers","Inside the CPU registers exclusively"],answer:"As a flat, linear 1D sequence of contiguous bytes mapped by an offset formula",explanation:"Main memory (RAM) is strictly one-dimensional, addressed linearly from 0 upwards. Compilers flatten 2D coordinates (row, col) into a 1D offset."},{id:2,question:"Which memory layout order do C, C++, Java, and Python (NumPy default) use for 2D arrays?",options:["Row-Major order","Column-Major order","Diagonal-Major order","Hilbert-Curve order"],answer:"Row-Major order",explanation:"C, C++, Java, and NumPy (by default) store elements row by row (Row-Major), placing mat[0][0], mat[0][1], mat[0][2]... adjacently in RAM."},{id:3,question:"Which languages or environments famously store 2D matrices in Column-Major order by default?",options:["Fortran, MATLAB, R, and Julia","C, C++, and Rust","JavaScript and Python lists","SQL tables and JSON"],answer:"Fortran, MATLAB, R, and Julia",explanation:"Scientific computing languages like Fortran, MATLAB, R, and Julia pack Column 0 consecutively before Column 1 (Column-Major order)."},{id:4,question:"Given a 0-indexed matrix with R rows and C columns in Row-Major order, what is the 1D flat index for element (r, c)?",options:["(r * C) + c","(c * R) + r","(r * R) + c","(c * C) + r"],answer:"(r * C) + c",explanation:"To reach row r, you must skip r complete rows, each containing C elements, and then move c steps across the current row: r * C + c."},{id:5,question:"Given a 0-indexed matrix with R rows and C columns in Column-Major order, what is the 1D flat index for element (r, c)?",options:["(c * R) + r","(r * C) + c","(r * R) + c","(c * C) + r"],answer:"(c * R) + r",explanation:"In Column-Major order, each complete column holds R elements. To reach column c, you skip c * R elements, then step r down the column: c * R + r."},{id:6,question:"An int matrix `mat[3][4]` starts at Base address 1000, with `sizeof(int) = 4` bytes. What is the byte address of `mat[2][1]` in Row-Major order?",options:["1036","1020","1028","1040"],answer:"1036",explanation:"Flat index = (2 * 4) + 1 = 9. Byte address = 1000 + 9 * 4 = 1036."},{id:7,question:"Using the same 3 x 4 int matrix (`Base = 1000`, `sizeof(int) = 4`), what is the byte address of `mat[2][1]` if stored in Column-Major order?",options:["1020","1036","1024","1012"],answer:"1020",explanation:"In Column-Major, R = 3. Flat index = (1 * 3) + 2 = 5. Byte address = 1000 + 5 * 4 = 1020."},{id:8,question:"Why does C require you to specify the column size when passing a 2D array to a function, such as `void print(int m[][4], int rows)`?",options:["Because Row-Major offset `r * C + c` needs C (number of columns) at compile time to step from one row to the next","Because C only allows 4 columns in any 2D array","Because the number of rows R is used in the Row-Major formula","Because C converts 2D arrays into linked lists without C"],answer:"Because Row-Major offset `r * C + c` needs C (number of columns) at compile time to step from one row to the next",explanation:"Notice R does not appear in `(r * C) + c`! The compiler needs C to know how many elements constitute one row stride."},{id:9,question:"For a 1-indexed array `A[1..10][1..20]` stored in Row-Major order with `Base = 2000` and element size `2` bytes, what is the address of `A[3][5]`?",options:["2088","2130","2068","2090"],answer:"2088",explanation:"With lower bounds Lr=1, Lc=1 and C=20: offset = ((3 - 1) * 20 + (5 - 1)) = 40 + 4 = 44 elements. Address = 2000 + 44 * 2 = 2088."},{id:10,question:"What is the typical size of a single L1/L2 CPU cache line on modern x86-64 and ARM64 processors?",options:["64 bytes","4 bytes","1 kilobyte","1 megabyte"],answer:"64 bytes",explanation:"Modern CPUs fetch memory from RAM into L1/L2 caches in fixed chunks called cache lines, almost universally 64 bytes wide (16 standard 4-byte ints)."},{id:11,question:"When your C program reads `mat[0][0]` (a 4-byte int) from RAM for the first time, what does the memory controller actually load into the L1 cache?",options:["An entire 64-byte cache line containing `mat[0][0]` and up to 15 neighboring elements","Only the exact 4 bytes of `mat[0][0]`","The entire 2D matrix regardless of size","Only the diagonal elements of the matrix"],answer:"An entire 64-byte cache line containing `mat[0][0]` and up to 15 neighboring elements",explanation:"Hardware fetches an entire 64-byte aligned block (cache line) on a cache miss, betting on spatial locality so the next 15 adjacent ints are already in L1."},{id:12,question:"Which nested loop order is dramatically faster for summing a large `int mat[2048][2048]` in C?",options:["Outer loop `r` (rows), inner loop `c` (cols): `sum += mat[r][c]`","Outer loop `c` (cols), inner loop `r` (rows): `sum += mat[r][c]`","Both execute at the exact same speed because both are O(N^2)","Accessing random (r, c) coordinates in a while loop"],answer:"Outer loop `r` (rows), inner loop `c` (cols): `sum += mat[r][c]`",explanation:"In C, `mat[r][c]` with `c` in the inner loop walks with stride 1 (4 bytes), hitting L1 cache 15 out of 16 times and letting the hardware prefetcher stream ahead."},{id:13,question:"In C, if `mat` is `2048 x 2048` ints, what is the byte stride between `mat[0][0]` and `mat[1][0]` when traversing column-first?",options:["8192 bytes (2048 * 4)","4 bytes","64 bytes","2048 bytes"],answer:"8192 bytes (2048 * 4)",explanation:"Moving from row 0 to row 1 in the same column skips an entire row of 2048 integers = 2048 * 4 = 8192 bytes, jumping far past the 64-byte cache line."},{id:14,question:"What type of locality does sequential row-wise traversal exploit in a Row-Major array?",options:["Spatial locality","Network locality","Random entropy","Stack overflow locality"],answer:"Spatial locality",explanation:"Spatial locality means accessing memory addresses physically close to recently accessed addresses—matching how 64-byte cache lines bundle neighbors together."},{id:15,question:"What happens if you traverse a large 2D array with a Column-Major loop in C (`c` outer, `r` inner)?",options:["Nearly every inner-loop read causes an L1 cache miss because each step jumps past the loaded 64-byte cache line","The compiler automatically converts RAM into column-major hardware","It uses half as much RAM","It produces incorrect arithmetic sums"],answer:"Nearly every inner-loop read causes an L1 cache miss because each step jumps past the loaded 64-byte cache line",explanation:"Each read loads 64 bytes (16 ints along the row), uses only 1 int, and discards/evicts the rest before jumping thousands of bytes to the next row."},{id:16,question:"How does a 3D array `A[P][R][C]` map to a flat index `(p, r, c)` in Row-Major order?",options:["(p * R * C) + (r * C) + c","(c * P * R) + (r * P) + p","(p * R) + (r * C) + c","p + r + c"],answer:"(p * R * C) + (r * C) + c",explanation:"Each 2D plane has `R * C` elements, and each row within a plane has `C` elements. So plane `p` skips `p * R * C`, row `r` skips `r * C`, plus `c`."},{id:17,question:"In standard `i-j-k` matrix multiplication (`C[i][j] += A[i][k] * B[k][j]`), why is `B[k][j]` a cache bottleneck in C?",options:["Because `k` is the innermost loop variable, `B[k][j]` steps down a column with huge row strides on every iteration","Because `A[i][k]` is never stored in memory","Because multiplication cannot use L1 cache","Because `C[i][j]` moves diagonally"],answer:"Because `k` is the innermost loop variable, `B[k][j]` steps down a column with huge row strides on every iteration",explanation:"In `i-j-k` order, `k` increments fastest, so `B[k][j]` jumps row by row (`C * 4` bytes per step). Reordering to `i-k-j` makes `B[k][j]` and `C[i][j]` both sweep sequentially by `j`!"},{id:18,question:"What is 'Cache Blocking' (Loop Tiling) in matrix algorithms like transpose or matrix multiplication?",options:["Splitting matrices into small sub-blocks (e.g., 32 x 32) that fit entirely inside L1 cache so reused elements stay hot","Disabling L1 and L2 caches in BIOS to save power","Padding every integer to 64 bytes","Storing matrices on disk instead of RAM"],answer:"Splitting matrices into small sub-blocks (e.g., 32 x 32) that fit entirely inside L1 cache so reused elements stay hot",explanation:"By working on small tiles whose footprint fits in L1 cache, both row-wise and column-wise accesses inside a tile hit L1 instead of evicting lines back to RAM."},{id:19,question:"Why is allocating a dynamic 2D matrix as one flat block `int *m = malloc(R * C * sizeof(int))` often better than `int **rows` (array of row pointers)?",options:["One contiguous block gives a single pointer dereference, guaranteed cross-row spatial locality, and only one `free()` call","Because `int **rows` cannot store negative numbers","Because `malloc(R * C * sizeof(int))` runs on the GPU automatically","Because `int **rows` is forbidden by the C standard"],answer:"One contiguous block gives a single pointer dereference, guaranteed cross-row spatial locality, and only one `free()` call",explanation:"An array of `R` separate `malloc` calls scatters rows across the heap and forces two memory lookups per access (`rows[r]` then `[c]`), whereas a flat 1D buffer is contiguous."},{id:20,question:"In a `5 x 6` matrix stored in Row-Major order, which elements sit immediately before and after `mat[1][5]` in physical RAM?",options:["Before: `mat[1][4]`; After: `mat[2][0]`","Before: `mat[0][5]`; After: `mat[2][5]`","Before: `mat[1][4]`; After: `mat[1][0]`","Before: `mat[0][0]`; After: `mat[2][1]`"],answer:"Before: `mat[1][4]`; After: `mat[2][0]`",explanation:"`mat[1][5]` is the last element of row 1 (index 1*6+5 = 11). Index 10 is `mat[1][4]` and index 12 is the start of row 2, `mat[2][0]`."},{id:21,question:"In a `5 x 6` matrix stored in Column-Major order, which element immediately follows `mat[4][0]` in physical RAM?",options:["`mat[0][1]`","`mat[4][1]`","`mat[0][0]`","`mat[3][0]`"],answer:"`mat[0][1]`",explanation:"With R=5 rows, `mat[4][0]` is the bottom of Column 0 (flat index 4). Immediately after Column 0 ends, Column 1 begins at `mat[0][1]` (flat index 5)."},{id:22,question:"How many 8-byte `double` elements fit inside a single 64-byte CPU cache line?",options:["8 doubles","16 doubles","4 doubles","64 doubles"],answer:"8 doubles",explanation:"64 bytes / 8 bytes per double = 8 doubles per cache line. Thus sequential traversal hits 7 out of 8 reads after 1 miss."},{id:23,question:"For which indices in a square `N x N` matrix (where N > 1) are the Row-Major flat index and Column-Major flat index guaranteed to be identical?",options:["Main diagonal elements where `r == c`","Anti-diagonal elements where `r + c == N - 1`","All elements in Row 0","No elements ever match"],answer:"Main diagonal elements where `r == c`",explanation:"When `R == C == N` and `r == c`, Row-Major gives `r * N + r` and Column-Major gives `r * N + r`—exact same flat index!"},{id:24,question:"What is the time complexity of reading `mat[r][c]` using the mapping formula `Base + ((r * C) + c) * sizeof(type)`?",options:["O(1) constant time","O(r + c) linear time","O(R * C) quadratic time","O(log(R * C)) logarithmic time"],answer:"O(1) constant time",explanation:"Calculating `Base + ((r * C) + c) * w` requires only one multiply-add and one scale—always O(1) regardless of matrix size."},{id:25,question:"Why can power-of-2 row widths (like `mat[2048][2048]`) make column-wise traversal even slower than `mat[2049][2049]`?",options:["Power-of-2 strides map every row's column element to the exact same L1/L2 cache set, causing severe conflict misses (cache thrashing)","Because odd numbers are stored in ROM instead of RAM","Because C forbids arrays whose dimension is a power of 2","Because 2049 elements fit inside 64 bytes"],answer:"Power-of-2 strides map every row's column element to the exact same L1/L2 cache set, causing severe conflict misses (cache thrashing)",explanation:"Set-associative caches use lower/middle address bits as the set index. A stride of 8192 bytes (2^13) repeatedly lands in the same few cache sets, evicting useful lines prematurely."}],ne=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE: MULTI-DIMENSIONAL ARRAYS & CACHE LINES\r
Course: Data Structures & Algorithms in C\r
Educator: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. THE CORE TRUTH: RAM IS ONE-DIMENSIONAL (FLAT)\r
--------------------------------------------------------------------------------\r
We draw a 3 x 4 matrix like a 2D chessboard on paper:\r
\r
        Col 0   Col 1   Col 2   Col 3\r
  Row 0 [ 10 ]  [ 20 ]  [ 30 ]  [ 40 ]\r
  Row 1 [ 50 ]  [ 60 ]  [ 70 ]  [ 80 ]\r
  Row 2 [ 90 ]  [100 ]  [110 ]  [120 ]\r
\r
However, physical RAM has NO rows or columns! RAM is just one long street\r
of numbered byte mailboxes: 0x1000, 0x1004, 0x1008, ...\r
Therefore, the compiler MUST flatten every 2D matrix into a 1D strip.\r
There are two classic ways to flatten a matrix of R rows and C columns:\r
\r
  A. ROW-MAJOR ORDER (Used by C, C++, Python/NumPy default, Java, Rust)\r
     -> Pack Row 0 completely, then Row 1, then Row 2...\r
     Flat RAM: [10, 20, 30, 40 | 50, 60, 70, 80 | 90, 100, 110, 120]\r
               |<--- Row 0 --->|<--- Row 1 --->|<----- Row 2 ----->|\r
\r
  B. COLUMN-MAJOR ORDER (Used by Fortran, MATLAB, Julia, R, Eigen/BLAS)\r
     -> Pack Column 0 completely, then Column 1, then Column 2, then Column 3...\r
     Flat RAM: [10, 50, 90 | 20, 60, 100 | 30, 70, 110 | 40, 80, 120]\r
               |<- Col 0 ->|<-- Col 1 -->|<-- Col 2 -->|<-- Col 3 -->|\r
\r
\r
2. EXACT 2D-TO-1D MAPPING FORMULAS (0-BASED & 1-BASED)\r
--------------------------------------------------------------------------------\r
Let:\r
  R = total number of rows\r
  C = total number of columns\r
  w = sizeof(element) in bytes (e.g., 4 bytes for int, 8 bytes for double)\r
  Base = starting memory address of element [0][0] (or [LB_r][LB_c])\r
\r
[0-BASED INDEXING] (C / C++ / Python / Java)\r
  * Row-Major:\r
      flat_index(r, c) = (r * C) + c\r
      Address(r, c)    = Base + ((r * C) + c) * w\r
\r
  * Column-Major:\r
      flat_index(r, c) = (c * R) + r\r
      Address(r, c)    = Base + ((c * R) + r) * w\r
\r
[GENERAL LOWER-BOUND INDEXING] (Exam / Gate / Fortran: r in [Lr..Ur], c in [Lc..Uc])\r
  Let R = (Ur - Lr + 1) and C = (Uc - Lc + 1):\r
  * Row-Major:\r
      Address(r, c) = Base + ( (r - Lr) * C + (c - Lc) ) * w\r
  * Column-Major:\r
      Address(r, c) = Base + ( (c - Lc) * R + (r - Lr) ) * w\r
\r
Notice:\r
  * Row-major formula depends on C (number of columns), NOT R!\r
    That is why in C, a function parameter \`void fn(int mat[][4])\` MUST\r
    specify the column count \`4\`, while the row count can be omitted!\r
  * Column-major formula depends on R (number of rows), NOT C!\r
\r
\r
3. 3D ARRAYS (PLANES, ROWS, COLUMNS)\r
--------------------------------------------------------------------------------\r
For a 3D array \`A[P][R][C]\` (P planes, R rows per plane, C cols per row):\r
  * Row-Major offset from Base:\r
      flat_index(p, r, c) = (p * R * C) + (r * C) + c\r
  * Column-Major offset from Base:\r
      flat_index(p, r, c) = (c * P * R) + (r * P) + p  (or Fortran dim order)\r
\r
\r
4. L1 / L2 CACHE LINES & SPATIAL LOCALITY\r
--------------------------------------------------------------------------------\r
The CPU does NOT fetch 4 bytes (1 int) from RAM at a time!\r
When you read \`mat[0][0]\`, the memory controller loads an entire **64-byte\r
Cache Line** into ultra-fast L1 Data Cache (typically 64 bytes = 16 ints).\r
\r
  RAM Fetch (64-byte Cache Line):\r
  ┌────┬────┬────┬────┬────┬────┬────┬────┬─────────────────────────┐\r
  │ 10 │ 20 │ 30 │ 40 │ 50 │ 60 │ 70 │ 80 │ ... up to 16 ints (64B) │\r
  └────┴────┴────┴────┴────┴────┴────┴────┴─────────────────────────┘\r
    ^ miss!             ^ hit! ^ hit! ^ hit! ...\r
\r
Case A: Row-Major Loop in C (FAST - Sequential Stride = 1 element = 4 bytes)\r
  for (r = 0; r < N; r++)\r
      for (c = 0; c < N; c++)\r
          sum += mat[r][c];\r
  -> Reads mat[r][0] (1 cache miss loads 16 ints), then [r][1]..[r][15] are\r
     15 FREE L1 cache hits! Miss rate = 1/16 = 6.25%.\r
\r
Case B: Column-Major Loop in C (SLOW - Strided Jump = N * 4 bytes)\r
  for (c = 0; c < N; c++)\r
      for (r = 0; r < N; r++)\r
          sum += mat[r][c];\r
  -> Reads mat[0][c] (cache miss!), next reads mat[1][c] which is N*4 bytes\r
     away (e.g., 8192 bytes away for N=2048). That skips past the 64-byte line!\r
     Every single access triggers a slow L1/L2/RAM miss (~100% miss rate).\r
     Even worse: power-of-2 strides (like N=1024 or 2048) cause cache set\r
     conflict thrashing!\r
\r
\r
5. CACHE BLOCKING / LOOP TILING & MATRIX TRANSPOSE\r
--------------------------------------------------------------------------------\r
When an algorithm MUST access both rows and columns (like Matrix Multiplication\r
C = A * B or Matrix Transpose), how do we stop strided misses on B?\r
  1. Loop Reordering (ikj order instead of ijk for A * B):\r
     Makes both inner loops sweep linearly across rows!\r
  2. Cache Blocking (Tiling):\r
     Divide the large matrix into small B x B tiles (e.g., 32 x 32 ints = 4 KB)\r
     that fit completely inside L1 cache (32 KB - 48 KB), process each tile\r
     completely before moving on.\r
\r
\r
6. COMPLEXITY & MEMORY LATENCY REFERENCE TABLE\r
--------------------------------------------------------------------------------\r
Operation / Access Pattern       | Time Complexity | Cache Misses (N x N int)\r
---------------------------------+-----------------+-------------------------\r
Direct Index Lookup mat[r][c]    | O(1)            | 1 (if cold) / 0 (if hot)\r
Row-wise full scan in C          | O(R * C)        | ~(R * C) / 16  (Fastest)\r
Col-wise full scan in C          | O(R * C)        | ~R * C         (5x-20x slower)\r
Tiled / Blocked Matrix Transpose | O(R * C)        | ~(2 * R * C) / 16\r
Flat 1D heap array vs int** ptrs | O(1) lookup     | 1 deref vs 2 derefs\r
\r
7. TOP BEGINNER TRAPS TO AVOID\r
--------------------------------------------------------------------------------\r
[X] Trap 1: Confusing Row-Major \`(r * C + c)\` with \`(r * R + c)\`.\r
    Always multiply the row index by the NUMBER OF COLUMNS \`C\` (the row width)!\r
[X] Trap 2: Writing \`void print(int a[][])\` in C.\r
    Illegal! C needs the column dimension \`int a[][4]\` to compute \`r * 4 + c\`.\r
[X] Trap 3: Thinking \`int **arr\` (array of malloc pointers) is a contiguous 2D\r
    matrix. Each row is a separate heap allocation scattered in RAM, causing\r
    extra pointer dereferences and broken cross-row cache prefetching.\r
[X] Trap 4: Ignoring loop order in C (\`col\` outer, \`row\` inner) when summing\r
    or copying large matrices—same Big-O O(N^2), but 5x-20x slower in wall time!\r
================================================================================\r
`,$=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdint.h>\r
#include <time.h>\r
\r
/*\r
 * Topic 2: Multi-Dimensional Arrays — Row-Major vs Column-Major Mapping\r
 *          and L1/L2 Cache Line Optimization\r
 *\r
 * Demonstrates:\r
 *  1. Exact 2D-to-1D offset formulas for Row-Major (C/C++/Python) vs\r
 *     Column-Major (Fortran/MATLAB/Julia).\r
 *  2. Base + offset byte address arithmetic verified against actual C pointers.\r
 *  3. L1 Cache-Line traversal benchmark: sequential row-wise walk vs\r
 *     strided column-wise walk on a heap-allocated flat matrix.\r
 */\r
\r
#define DEMO_ROWS 3\r
#define DEMO_COLS 4\r
\r
#define BENCH_ROWS 2048\r
#define BENCH_COLS 2048\r
#define CACHE_LINE_BYTES 64\r
\r
static size_t row_major_index(size_t row, size_t col, size_t num_cols) {\r
    return row * num_cols + col;\r
}\r
\r
static size_t col_major_index(size_t row, size_t col, size_t num_rows) {\r
    return col * num_rows + row;\r
}\r
\r
static void print_mapping_demo(void) {\r
    int matrix[DEMO_ROWS][DEMO_COLS] = {\r
        {10, 20, 30, 40},\r
        {50, 60, 70, 80},\r
        {90, 100, 110, 120}\r
    };\r
\r
    uintptr_t base_addr = (uintptr_t)&matrix[0][0];\r
    size_t elem_size = sizeof(int);\r
\r
    printf("=================================================================\\n");\r
    printf("1. ROW-MAJOR VS COLUMN-MAJOR MAPPING DEMO (3 x 4 int matrix)\\n");\r
    printf("=================================================================\\n");\r
    printf("Base address (&matrix[0][0]) = %p | sizeof(int) = %lu bytes\\n\\n",\r
           (const void *)&matrix[0][0], (unsigned long)elem_size);\r
\r
    printf("C stores 2D arrays in ROW-MAJOR order:\\n");\r
    printf("  flat_index = (row * COLS) + col\\n");\r
    printf("  address    = Base + ((row * COLS) + col) * sizeof(int)\\n\\n");\r
\r
    for (size_t r = 0; r < DEMO_ROWS; r++) {\r
        for (size_t c = 0; c < DEMO_COLS; c++) {\r
            size_t rm_idx = row_major_index(r, c, DEMO_COLS);\r
            size_t cm_idx = col_major_index(r, c, DEMO_ROWS);\r
            uintptr_t actual_addr = (uintptr_t)&matrix[r][c];\r
            uintptr_t formula_addr = base_addr + rm_idx * elem_size;\r
\r
            printf("  Cell(%lu,%lu)=%3d | RowMajor idx=%2lu | ColMajor idx=%2lu | "\r
                   "Offset=+%2luB | Formula==Actual: %s\\n",\r
                   (unsigned long)r, (unsigned long)c, matrix[r][c],\r
                   (unsigned long)rm_idx, (unsigned long)cm_idx,\r
                   (unsigned long)(rm_idx * elem_size),\r
                   (actual_addr == formula_addr) ? "YES" : "NO");\r
        }\r
    }\r
\r
    printf("\\nNotice how Row-Major places row 0 consecutively (0,1,2,3),\\n");\r
    printf("while Column-Major places column 0 consecutively (0,3,6,9) in 1D RAM.\\n\\n");\r
}\r
\r
static void run_cache_benchmark(void) {\r
    size_t total = (size_t)BENCH_ROWS * (size_t)BENCH_COLS;\r
    int *flat = (int *)malloc(total * sizeof(int));\r
    if (!flat) {\r
        fprintf(stderr, "Memory allocation failed for %lu ints.\\n", (unsigned long)total);\r
        return;\r
    }\r
\r
    for (size_t i = 0; i < total; i++) {\r
        flat[i] = (int)(i % 100);\r
    }\r
\r
    printf("=================================================================\\n");\r
    printf("2. L1/L2 CACHE-LINE BENCHMARK (%d x %d = %.2f MB matrix)\\n",\r
           BENCH_ROWS, BENCH_COLS,\r
           (double)(total * sizeof(int)) / (1024.0 * 1024.0));\r
    printf("=================================================================\\n");\r
    printf("1 cache line = %d bytes = %lu ints fetched per RAM miss.\\n\\n",\r
           CACHE_LINE_BYTES, (unsigned long)(CACHE_LINE_BYTES / sizeof(int)));\r
\r
    /* A. Cache-Friendly Sequential Row-Major Traversal (Stride = 1 int = 4B) */\r
    volatile unsigned long sum_row = 0;\r
    clock_t t1 = clock();\r
    for (size_t r = 0; r < BENCH_ROWS; r++) {\r
        size_t row_offset = r * BENCH_COLS;\r
        for (size_t c = 0; c < BENCH_COLS; c++) {\r
            sum_row += (unsigned long)flat[row_offset + c];\r
        }\r
    }\r
    clock_t t2 = clock();\r
    double row_ms = ((double)(t2 - t1) * 1000.0) / CLOCKS_PER_SEC;\r
\r
    /* B. Cache-Hostile Strided Column-Major Traversal (Stride = 2048 ints = 8192B) */\r
    volatile unsigned long sum_col = 0;\r
    clock_t t3 = clock();\r
    for (size_t c = 0; c < BENCH_COLS; c++) {\r
        for (size_t r = 0; r < BENCH_ROWS; r++) {\r
            sum_col += (unsigned long)flat[r * BENCH_COLS + c];\r
        }\r
    }\r
    clock_t t4 = clock();\r
    double col_ms = ((double)(t4 - t3) * 1000.0) / CLOCKS_PER_SEC;\r
\r
    printf("  [Row-wise Inner Loop]  Stride = 4 bytes   | Sum = %lu | Time = %.2f ms\\n",\r
           (unsigned long)sum_row, row_ms);\r
    printf("  [Col-wise Inner Loop]  Stride = %lu bytes | Sum = %lu | Time = %.2f ms\\n",\r
           (unsigned long)((size_t)BENCH_COLS * sizeof(int)),\r
           (unsigned long)sum_col, col_ms);\r
\r
    if (row_ms > 0.0) {\r
        printf("  Speedup (Row-Major spatial locality): %.2fx faster!\\n", col_ms / row_ms);\r
    }\r
\r
    free(flat);\r
    flat = NULL;\r
}\r
\r
int main(void) {\r
    print_mapping_demo();\r
    run_cache_benchmark();\r
    return 0;\r
}\r
`,p=3,u=4,B=[[10,20,30,40],[50,60,70,80],[90,100,110,120]],J=[{label:"int (4 B)",name:"int",size:4},{label:"double (8 B)",name:"double",size:8},{label:"char (1 B)",name:"char",size:1}],ae=[{label:"0x1000 (4096)",value:4096},{label:"0x2000 (8192)",value:8192}];function pe(){const R=h.useRef([]),[i,M]=h.useState("row"),[_,O]=h.useState({r:1,c:2}),[E,T]=h.useState(0),[N,D]=h.useState(4096),I=4,[g,L]=h.useState("row_wise"),[d,m]=h.useState(-1);h.useEffect(()=>{const s=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&n.target.classList.add("is-visible")})},{threshold:.08});return R.current.forEach(t=>{t&&s.observe(t)}),()=>s.disconnect()},[]);const x=s=>{s&&!R.current.includes(s)&&R.current.push(s)},f=J[E],A=(s,t,n=i)=>n==="row"?s*u+t:t*p+s,G=Array.from({length:p*u},(s,t)=>{let n=0,a=0;return i==="row"?(n=Math.floor(t/u),a=t%u):(a=Math.floor(t/p),n=t%p),{flatIdx:t,r:n,c:a,val:B[n][a],byteOffset:t*f.size,addr:N+t*f.size,cacheLineId:Math.floor(t/I)}}),b=[];if(g==="row_wise")for(let s=0;s<p;s++)for(let t=0;t<u;t++)b.push({r:s,c:t});else for(let s=0;s<u;s++)for(let t=0;t<p;t++)b.push({r:t,c:s});const j=(s=>{const t=new Set;let n=0,a=0;const o=[];let y=null;for(let w=0;w<=s&&w<b.length;w++){const{r:F,c:W}=b[w],v=A(F,W),S=Math.floor(v/I),q=t.has(S);q?n++:(a++,t.add(S));const U=y===null?0:Math.abs(v-y);o.push({step:w,r:F,c:W,flat:v,lineId:S,isHit:q,strideBytes:U*f.size,strideElems:U}),y=v}return{hits:n,misses:a,events:o,loadedLines:t}})(d>=0?d:-1),r=d>=0&&j.events.length>0?j.events[j.events.length-1]:null,l=r?r.r:_.r,c=r?r.c:_.c,C=A(l,c),k=C*f.size,P=N+k,Y=`0x${P.toString(16).toUpperCase()}`,X=`0x${N.toString(16).toUpperCase()}`,z=(s,t)=>{m(-1),O({r:s,c:t})},K=()=>{m(s=>s>=b.length-1?0:s+1)},V=()=>{m(b.length-1)},Q=()=>{m(-1),O({r:1,c:2}),M("row"),L("row_wise"),T(0),D(4096)},H=i==="row"&&g==="row_wise"||i==="col"&&g==="col_wise";return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 001_001 · Topic 2"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Multi-Dimensional Arrays: Row-Major vs Column-Major Mapping & L1/L2 Cache Lines"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Discover how compilers flatten 2D grids onto 1D RAM, master exact byte-address formulas, and see why flipping two nested loops can speed up your C code by 10×."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"📚"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Bookshelf Unpacked onto One Long Table"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. RAM Has No Grids!"}),e.jsxs("p",{className:"leading-relaxed",children:["Think of a 3×4 matrix like a bookcase with 3 shelves and 4 books per shelf. Physical RAM, however, is not a bookcase—it is ",e.jsx("strong",{children:"one long straight corridor"})," of numbered slots (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"0..11"}),")."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Two Ways to Unpack"}),e.jsxs("p",{className:"leading-relaxed",children:[e.jsx("strong",{children:"Row-Major (C/Python)"})," unpacks Shelf 0 left-to-right, then Shelf 1, then Shelf 2. ",e.jsx("strong",{children:"Column-Major (Fortran/MATLAB)"})," takes every 1st book from all shelves, then every 2nd book, and so on."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. The CPU's 64-Byte Tray"}),e.jsxs("p",{className:"leading-relaxed",children:["When the CPU fetches 1 book from slow RAM, it carries a ",e.jsx("strong",{children:"64-byte tray (1 Cache Line = 16 ints)"})," into ultra-fast L1 Cache! Reading adjacent books is almost free; jumping shelves drops the tray!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, both loops visit every cell of my 2048×2048 matrix—so both are O(N²). Why did ',e.jsx("code",{className:"text-sky-300 font-mono",children:"mat[r][c]"})," finish in 4 ms while ",e.jsx("code",{className:"text-amber-300 font-mono",children:"mat[c][r]"}),' took 45 ms?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:[`"Great catch, Swadeep! Big-O counts additions, not trips to RAM. In C's Row-Major RAM, `,e.jsx("code",{className:"font-mono",children:"mat[r][c]"})," steps +4 bytes at a time—riding inside the 64-byte L1 cache line. Flipping to ",e.jsx("code",{className:"font-mono",children:"mat[c][r]"}),' jumps +8,192 bytes every iteration, causing a cache miss on almost every single read!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:[`"Aha! And that's also why in C function parameters like `,e.jsx("code",{className:"text-cyan-300 font-mono",children:"void print(int m[][4])"}),", we can leave the row count empty, but the compiler insists on knowing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"4"}),"—because Row-Major needs the column width C to compute ",e.jsx("code",{className:"font-mono",children:"r * C + c"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Abhronila & Debangshu:"})," ",e.jsxs("em",{children:[`"Wait—what if we run Fortran or MATLAB? There it's Column-Major, so `,e.jsx("code",{className:"font-mono",children:"c"})," should be the outer loop and ",e.jsx("code",{className:"font-mono",children:"r"}),' the inner loop! Matching the loop inner index to the memory layout always wins."']})]})]})]})]})}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🗺️"})," 2D-to-1D Row-Major vs Column-Major Memory Mapper"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Click any cell in the 3×4 matrix, toggle layout order, or step through the L1 Cache-Line traversal below."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:()=>{M("row"),m(-1)},className:`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${i==="row"?"bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20":"bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-500/50"}`,children:"Row-Major (C / Python)"}),e.jsx("button",{onClick:()=>{M("col"),m(-1)},className:`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${i==="col"?"bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20":"bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/50"}`,children:"Column-Major (Fortran / MATLAB)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"font-mono text-slate-400",children:"Element Size (w):"}),J.map((s,t)=>e.jsx("button",{onClick:()=>T(t),className:`px-2.5 py-1 rounded-lg font-mono transition border ${E===t?"bg-sky-500/20 border-sky-400 text-sky-300 font-bold":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:s.label},s.name))]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"font-mono text-slate-400",children:"Base Addr:"}),ae.map(s=>e.jsx("button",{onClick:()=>D(s.value),className:`px-2.5 py-1 rounded-lg font-mono transition border ${N===s.value?"bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:s.label},s.value))]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",children:[e.jsxs("div",{className:"lg:col-span-6 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-sky-400 font-bold",children:"Logical 2D View (R = 3, C = 4)"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Click any cell (r, c)"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("div",{className:"inline-block min-w-full",children:[e.jsxs("div",{className:"grid grid-cols-5 gap-2 mb-2 text-center font-mono text-[11px] text-slate-400",children:[e.jsx("div",{}),[0,1,2,3].map(s=>e.jsxs("div",{className:c===s?"text-cyan-300 font-bold":"",children:["Col ",s]},s))]}),B.map((s,t)=>e.jsxs("div",{className:"grid grid-cols-5 gap-2 mb-2 items-center",children:[e.jsxs("div",{className:`text-right pr-2 font-mono text-[11px] ${l===t?"text-cyan-300 font-bold":"text-slate-400"}`,children:["Row ",t]}),s.map((n,a)=>{const o=l===t&&c===a,y=A(t,a),w=i==="row"?l===t:c===a;return e.jsxs("button",{onClick:()=>z(t,a),className:`relative p-2.5 rounded-xl border text-center transition-all duration-200 ${o?i==="row"?"bg-cyan-500/20 border-cyan-400 shadow-lg shadow-cyan-500/20 scale-105":"bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/20 scale-105":w?"bg-slate-800/80 border-slate-600 text-slate-200":"bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-300"}`,children:[e.jsx("div",{className:"text-sm sm:text-base font-bold text-white",children:n}),e.jsxs("div",{className:"text-[10px] font-mono text-slate-400",children:["(",t,",",a,") → #",y]})]},`${t}-${a}`)})]},t))]})}),e.jsxs("div",{className:"text-[11px] font-mono text-slate-400 border-t border-slate-800/80 pt-3",children:["Highlighted strip ="," ",e.jsx("span",{className:i==="row"?"text-cyan-300":"text-amber-300",children:i==="row"?`Row ${l} (contiguous in Row-Major RAM)`:`Column ${c} (contiguous in Column-Major RAM)`})]})]}),e.jsxs("div",{className:"lg:col-span-6 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold",children:"Exact Address Formula Breakdown"}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 font-mono text-xs text-white",children:["mat[",l,"][",c,"] = ",B[l][c]]})]}),e.jsxs("div",{className:"space-y-3 font-mono text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"text-[11px] text-slate-400",children:["1. 1D Flat Index Formula (",i==="row"?"Row-Major":"Column-Major","):"]}),i==="row"?e.jsxs("div",{className:"text-cyan-300",children:["idx = (r × C) + c = (",l," × ",u,") + ",c," ="," ",e.jsx("strong",{className:"text-white text-base",children:C})]}):e.jsxs("div",{className:"text-amber-300",children:["idx = (c × R) + r = (",c," × ",p,") + ",l," ="," ",e.jsx("strong",{className:"text-white text-base",children:C})]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"text-[11px] text-slate-400",children:["2. Byte Offset from Base (",f.name," = ",f.size,"B):"]}),e.jsxs("div",{className:"text-sky-300",children:["offset = ",C," × ",f.size," bytes ="," ",e.jsxs("strong",{className:"text-white text-base",children:["+",k," bytes"]})]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40 space-y-1",children:[e.jsx("div",{className:"text-[11px] text-emerald-300",children:"3. Physical RAM Address (Base + offset):"}),e.jsxs("div",{className:"text-emerald-200",children:["Addr = ",X," + ",k," ="," ",e.jsx("strong",{className:"text-white text-base",children:Y})," ",e.jsxs("span",{className:"text-slate-400 text-xs",children:["(dec ",P,")"]})]})]})]}),e.jsxs("div",{className:"text-xs text-slate-400 leading-relaxed border-t border-slate-800/80 pt-3",children:["Notice: Row-Major uses ",e.jsxs("code",{className:"text-cyan-300 font-mono",children:["C=",u]}),", while Column-Major uses ",e.jsxs("code",{className:"text-amber-300 font-mono",children:["R=",p]}),". On the main diagonal of a square matrix, both yield the exact same index!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm sm:text-base font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🧱"})," Physical 1D RAM Strip & L1 Cache-Line Blocks"]}),e.jsx("p",{className:"text-[11px] text-slate-400 font-mono mt-0.5",children:"Real x86/ARM hardware fetches 64B (16 ints) per cache line; below, each 4-slot block shows one Cache Line fetch."})]}),e.jsx("span",{className:"text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300",children:"Flat RAM[0..11]"})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:[0,1,2].map(s=>{const t=G.filter(o=>o.cacheLineId===s),n=d>=0&&j.loadedLines.has(s),a=r&&r.lineId===s;return e.jsxs("div",{className:`rounded-xl border p-3 transition-all ${a?r.isHit?"border-emerald-400 bg-emerald-950/20":"border-rose-400 bg-rose-950/20":n?"border-sky-500/40 bg-slate-900/90":"border-slate-800 bg-slate-900/40"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2 text-[10px] font-mono",children:[e.jsxs("span",{className:"text-slate-400 font-bold",children:["CACHE LINE #",s]}),a?e.jsx("span",{className:`px-1.5 py-0.5 rounded font-bold ${r.isHit?"bg-emerald-500/20 text-emerald-300":"bg-rose-500/20 text-rose-300"}`,children:r.isHit?"L1 HIT!":"L1 MISS → LOAD LINE"}):n?e.jsx("span",{className:"text-sky-400",children:"In L1 Cache"}):e.jsx("span",{className:"text-slate-500",children:"Cold in RAM"})]}),e.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:t.map(o=>{const y=o.flatIdx===C;return e.jsxs("button",{onClick:()=>z(o.r,o.c),className:`p-2 rounded-lg border text-center transition ${y?i==="row"?"bg-cyan-500/25 border-cyan-400 scale-105":"bg-amber-500/25 border-amber-400 scale-105":"bg-slate-950 border-slate-800 hover:border-slate-600"}`,children:[e.jsxs("div",{className:"text-[9px] font-mono text-slate-400",children:["idx ",o.flatIdx]}),e.jsx("div",{className:"text-xs font-bold text-white",children:o.val}),e.jsxs("div",{className:"text-[9px] font-mono text-cyan-300",children:["(",o.r,",",o.c,")"]}),e.jsxs("div",{className:"text-[9px] font-mono text-slate-500",children:["0x",o.addr.toString(16).toUpperCase()]})]},o.flatIdx)})})]},s)})}),e.jsxs("div",{className:"border-t border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Loop Order:"}),e.jsx("button",{onClick:()=>{L("row_wise"),m(-1)},className:`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition ${g==="row_wise"?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:"for r → for c (Row-Wise)"}),e.jsx("button",{onClick:()=>{L("col_wise"),m(-1)},className:`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition ${g==="col_wise"?"bg-rose-500/20 border-rose-400 text-rose-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:"for c → for r (Col-Wise)"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:K,className:"px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition",children:d<0?"▶ Step Traversal (1/12)":d>=b.length-1?"↻ Restart Stepper":`⏭ Step (${d+2}/12)`}),e.jsx("button",{onClick:V,className:"px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs transition",children:"⚡ Run Full Scan"}),e.jsx("button",{onClick:Q,className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs transition",children:"Reset"})]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-300",children:[e.jsx("span",{children:"📡"}),e.jsx("span",{children:r?e.jsxs(e.Fragment,{children:["Visited ",e.jsxs("strong",{className:"text-white",children:["(",r.r,",",r.c,")"]})," → RAM idx"," ",e.jsx("strong",{className:"text-white",children:r.flat})," | Jump Stride:"," ",e.jsx("strong",{className:r.strideElems<=1?"text-emerald-300":"text-amber-300",children:r.step===0?"Start":`${r.strideElems} elem (${r.strideBytes}B)`})," ","|"," ",e.jsx("strong",{className:r.isHit?"text-emerald-400":"text-rose-400",children:r.isHit?"L1 HIT":"L1 MISS"})]}):e.jsxs(e.Fragment,{children:["Layout:"," ",e.jsx("strong",{className:"text-white",children:i==="row"?"Row-Major":"Column-Major"})," ","+ Loop:"," ",e.jsx("strong",{className:"text-white",children:g==="row_wise"?"Row-Wise":"Col-Wise"})," ","→"," ",e.jsx("strong",{className:H?"text-emerald-400":"text-rose-400",children:H?"Sequential Stride (+1 elem) — High Spatial Locality!":"Strided Jump — Skips Across Cache Lines!"})]})})]}),d>=0&&e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-emerald-400",children:["Hits: ",e.jsx("strong",{children:j.hits})]}),e.jsxs("span",{className:"text-rose-400",children:["Misses: ",e.jsx("strong",{children:j.misses})]})]})]})]})]})}),e.jsxs("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Mapping Formulas, Cache Mechanics & Beginner Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ 0-Based vs General Lower-Bound Formulas"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["For a matrix of ",e.jsx("strong",{children:"R rows"})," and ",e.jsx("strong",{children:"C columns"})," with element size ",e.jsx("code",{className:"font-mono text-sky-300",children:"w"})," bytes:"]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-1.5",children:[e.jsx("div",{children:"Row-Major (0-idx): Base + ((r * C) + c) * w"}),e.jsx("div",{children:"Col-Major (0-idx): Base + ((c * R) + r) * w"}),e.jsx("div",{className:"text-slate-400 pt-1 border-t border-slate-800",children:"General [Lr..Ur][Lc..Uc]: replace r → (r - Lr), c → (c - Lc)"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Why L1 Cache Loves Sequential Stride"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["One L1 cache line is ",e.jsx("strong",{children:"64 bytes"})," (= 16 ",e.jsx("code",{className:"font-mono",children:"int"}),"s or 8 ",e.jsx("code",{className:"font-mono",children:"double"}),"s). Reading ",e.jsx("code",{className:"font-mono text-emerald-300",children:"mat[r][0]"})," brings ",e.jsx("code",{className:"font-mono",children:"mat[r][0..15]"})," into L1 at once!"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Row-wise in C:"})," 1 miss + 15 L1 hits (6.25% miss rate)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Col-wise in C (N=2048):"})," +8,192B jump per step → ~100% miss rate!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Power-of-2 widths (1024, 2048):"})," Cause cache-set conflict thrashing."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"3️⃣ Flat 1D Heap vs Pointer-to-Pointer (int **)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Allocating ",e.jsx("code",{className:"font-mono text-emerald-300",children:"int *m = malloc(R * C * sizeof(int))"})," keeps the entire matrix in ",e.jsx("strong",{children:"one contiguous heap block"})," (1 dereference, 1 ",e.jsx("code",{className:"font-mono",children:"free()"}),"), unlike ",e.jsx("code",{className:"font-mono text-amber-300",children:"int **rows"})," where each row lives at a random heap address."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Multiplying by R instead of C:"})," Row-Major always multiplies row index ",e.jsx("code",{className:"font-mono text-rose-300",children:"r"})," by ",e.jsx("strong",{children:"column width C"}),", never R!"]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Writing ",e.jsx("code",{className:"font-mono",children:"void fn(int m[][])"}),":"]})," Fails to compile because C needs ",e.jsx("code",{className:"font-mono",children:"C"})," to compute row strides."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Matrix Multiply ",e.jsx("code",{className:"font-mono",children:"i-j-k"})," trap:"]})," Reorder to ",e.jsx("code",{className:"font-mono",children:"i-k-j"})," or use ",e.jsx("strong",{children:"Cache Blocking (Tiling)"})," so inner loops stream linearly."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-base font-bold text-cyan-300 mb-3",children:"Complexity & Cache-Line Performance Summary (N × N int Matrix)"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation / Pattern"}),e.jsx("th",{className:"py-2 pr-4",children:"Big-O Time"}),e.jsx("th",{className:"py-2 pr-4",children:"Byte Stride"}),e.jsx("th",{className:"py-2",children:"L1 Cache Behavior"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"Direct Lookup mat[r][c]"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"—"}),e.jsx("td",{className:"py-2.5",children:"Single Base + offset calculation"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"Row-Wise Scan (in C)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N²)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"+4 bytes"}),e.jsx("td",{className:"py-2.5 text-emerald-400",children:"15/16 hits (~6.25% miss rate, hardware prefetcher active)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"Col-Wise Scan (in C)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N²)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"+4N bytes"}),e.jsx("td",{className:"py-2.5 text-rose-400",children:"~100% miss rate (5×–20× slower in wall-clock time)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"Tiled / Blocked Transpose"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N²)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"B×B tile"}),e.jsx("td",{className:"py-2.5 text-sky-300",children:"Fits inside L1 cache (32×32 ints = 4 KB)"})]})]})]})]})]}),e.jsxs("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Mapping & Cache-Line Benchmark"]}),e.jsx(te,{code:$,initialCode:$,title:"matrix_mapping_cache_demo.c"})]}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{questions:re})}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(se,{content:ne,title:"DSA Topic Note: Multi-Dimensional Arrays — Row-Major vs Column-Major Mapping & L1/L2 Cache Lines"})}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{})})]})]})}export{pe as default};
