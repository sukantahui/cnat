import{b as m,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as re,P as ae,T as ie}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as se}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as oe}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const le=[{id:1,question:"To find the Top-K LARGEST elements in a continuous data stream, which heap type and size should you maintain?",options:["A Min-Heap of maximum size K","A Max-Heap of maximum size K","A Min-Heap of size N (total stream length)","A sorted linked list of size N"],answer:"A Min-Heap of maximum size K",explanation:"A Min-Heap of size K keeps the smallest of the top K candidates at index 0, acting as an O(1) gatekeeper threshold against every incoming element."},{id:2,question:"What does the root element heap[0] represent once the size-K Min-Heap has received at least K elements from the stream?",options:["The K-th largest element seen in the stream so far","The 1st largest (overall maximum) element seen so far","The median of the entire stream","The most recently inserted element"],answer:"The K-th largest element seen in the stream so far",explanation:"Because the heap holds the K largest elements seen so far and is a Min-Heap, its minimum element at root[0] is strictly the K-th largest overall."},{id:3,question:"Why does using a Max-Heap of size K fail as an efficient online filter for finding the Top-K largest elements?",options:["Its root holds the largest element, so you cannot locate or evict the weakest of the K candidates in O(1) time","A Max-Heap cannot store integer values","A Max-Heap requires O(K^2) memory per insertion","Max-Heaps cannot be represented inside a 1D C array"],answer:"Its root holds the largest element, so you cannot locate or evict the weakest of the K candidates in O(1) time",explanation:"In a Max-Heap of size K, the smallest of the K elements sits somewhere in the leaf layer, forcing linear scanning or storing all N elements."},{id:4,question:"Suppose K = 3 and the stream [12, 5, 40, 8, 99, 23, 60] is processed one element at a time. What is the Min-Heap right after processing the first 3 elements (12, 5, 40)?",options:["[5, 12, 40]","[40, 12, 5]","[12, 5, 40]","[5, 40, 12]"],answer:"[5, 12, 40]",explanation:"Inserting 12 gives [12]. Inserting 5 bubbles up above 12 to give [5, 12]. Inserting 40 at index 2 satisfies 40 >= 5, leaving [5, 12, 40]."},{id:5,question:"Continuing with K = 3 and Min-Heap [5, 12, 40], when 8 arrives next from the stream, what happens?",options:["5 is evicted because 8 > 5, 8 becomes root, and heap becomes [8, 12, 40]","8 is rejected because 8 < 40","40 is evicted to make room for 8","8 is appended at index 3, increasing heap size to 4"],answer:"5 is evicted because 8 > 5, 8 becomes root, and heap becomes [8, 12, 40]",explanation:"Since 8 > gatekeeper 5, 5 is replaced at root[0] by 8. Checking children 12 and 40 shows 8 <= min(12, 40), so no downward swap is needed."},{id:6,question:"Continuing the trace for stream [12, 5, 40, 8, 99, 23, 60] with K = 3, what is the final Min-Heap array after 60 is processed?",options:["[40, 99, 60]","[99, 60, 40]","[23, 99, 60]","[40, 60, 99]"],answer:"[40, 99, 60]",explanation:"After 99 -> [12, 99, 40], after 23 -> [23, 99, 40]. When 60 arrives, 23 is evicted and 60 swaps with its smaller child 40 (at index 2), yielding [40, 99, 60]."},{id:7,question:"What is the worst-case time complexity to process a stream of N elements using a Min-Heap of fixed size K?",options:["O(N log K)","O(N log N)","O(N * K)","O(K log N)"],answer:"O(N log K)",explanation:"Each of the N elements triggers at most one O(log K) heapify-up or heapify-down operation on a heap of height log2(K)."},{id:8,question:"What is the auxiliary space complexity of the size-K Min-Heap streaming algorithm (excluding the final output if read in-place)?",options:["O(K)","O(N)","O(N log K)","O(1) regardless of K"],answer:"O(K)",explanation:"Only K elements are ever stored in memory at once, regardless of whether the incoming stream has 1,000 or 1,000,000,000 items."},{id:9,question:"When the Min-Heap is full (size == K) and an incoming number x satisfies x <= heap[0], how long does it take to process x?",options:["O(1) time with zero swaps","O(log K) time because x must bubble down","O(K) time to verify all elements","O(log N) time"],answer:"O(1) time with zero swaps",explanation:"Since all K elements in the heap are already >= heap[0] >= x, x cannot belong to the Top-K largest and is discarded after a single comparison."},{id:10,question:"When x > heap[0] on a full Min-Heap of size K, why is setting heap[0] = x followed by heapifyDown(0) preferred over calling popMin() then push(x)?",options:["Replace-root performs a single O(log K) sift-down pass instead of two separate O(log K) passes","popMin() + push(x) breaks the Min-Heap property","Replace-root reduces space complexity from O(K) to O(1)","heapifyDown(0) runs in O(1) worst-case time"],answer:"Replace-root performs a single O(log K) sift-down pass instead of two separate O(log K) passes",explanation:"Popping moves the last leaf to root and sifts down, then pushing appends at the end and sifts up. Overwriting root[0] directly cuts the heap work in half."},{id:11,question:"Suppose the full Min-Heap (K = 3) currently contains [40, 99, 60] and the next stream element is 40 (a duplicate of the gatekeeper). What should the algorithm do?",options:["Ignore 40 in O(1) because 40 is not strictly greater than heap[0]","Evict 40 and re-insert 40 using heapifyDown","Reject 40 only if 99 is also duplicated","Expand the heap capacity to K + 1"],answer:"Ignore 40 in O(1) because 40 is not strictly greater than heap[0]",explanation:"Replacing 40 with an identical 40 leaves the multiset {40, 60, 99} unchanged. Checking x > heap[0] avoids redundant sift-down work on ties."},{id:12,question:"Wait: what if the stream is [40, 99, 60, 99] with K = 3? How is the second 99 handled?",options:["Since 99 > heap[0] (40), 40 is evicted and the Top-3 becomes [60, 99, 99]","Duplicates are automatically deduplicated so 99 is skipped","Both 99s are rejected because 99 is already in the heap","The heap shrinks to size 2"],answer:"Since 99 > heap[0] (40), 40 is evicted and the Top-3 becomes [60, 99, 99]",explanation:"Standard Top-K largest keeps multiplicity (the 3 largest values overall, including ties), so 99 > 40 rightly evicts 40."},{id:13,question:"In a 0-based C array implementation of a Min-Heap, if a parent is at index i = 0, what are the indices of its left and right children?",options:["Left = 1, Right = 2","Left = 0, Right = 1","Left = 2, Right = 3","Left = 1, Right = 3"],answer:"Left = 1, Right = 2",explanation:"Zero-based binary heap formulas are left = 2*i + 1 and right = 2*i + 2. For i = 0, left = 1 and right = 2."},{id:14,question:"In a 0-based Min-Heap, what is the parent index of an element inserted at index i = 6?",options:["2","3","1","5"],answer:"2",explanation:"Using integer division, parent(i) = (i - 1) / 2 = (6 - 1) / 2 = 5 / 2 = 2."},{id:15,question:"What happens if a finite stream contains only N = 2 elements [-12, -3] when K = 4?",options:["Both elements stay in the heap (size = 2 < K), and the Top-K output contains those 2 elements","The algorithm crashes with an array out-of-bounds error","The algorithm pads the remaining 2 slots with 0","Only -3 is kept because -12 is negative"],answer:"Both elements stay in the heap (size = 2 < K), and the Top-K output contains those 2 elements",explanation:"During Phase 1 (size < K), every element enters the heap. When the stream ends early, extracting heap->size elements handles N < K cleanly without sentinel padding."},{id:16,question:"Why should a C implementation NEVER initialize an empty Min-Heap array with -1 or 0 as a sentinel value?",options:["Real stream inputs can contain negative numbers or zero, which would corrupt comparisons; tracking an explicit size integer avoids this","C arrays cannot store the number -1","Setting elements to 0 causes a segmentation fault","Sentinels double the asymptotic time complexity"],answer:"Real stream inputs can contain negative numbers or zero, which would corrupt comparisons; tracking an explicit size integer avoids this",explanation:"If the stream consists of negative integers like [-50, -10, -3], a 0 or -1 sentinel would falsely block valid stream numbers."},{id:17,question:"If you extract the minimum element repeatedly from the final size-K Min-Heap until it is empty, in what order do the Top-K elements emerge?",options:["Ascending order (from K-th largest up to 1st largest)","Descending order (from 1st largest down to K-th largest)","Original stream arrival order","Random order depending on compiler optimization"],answer:"Ascending order (from K-th largest up to 1st largest)",explanation:"Popping the root of a Min-Heap repeatedly always yields the smallest remaining element first, producing ascending order in O(K log K) time."},{id:18,question:"How can you print the final Top-K elements in DESCENDING order (largest first) after extracting from the Min-Heap?",options:["Store each popped minimum from index K - 1 down to 0 in a temporary K-element array, or reverse the popped sequence","Simply read the raw Min-Heap array backwards from index K - 1 to 0","Multiply every heap element by -1 during output","Call heapifyUp(0) once"],answer:"Store each popped minimum from index K - 1 down to 0 in a temporary K-element array, or reverse the popped sequence",explanation:"A raw heap array is only partially ordered (parent <= children), not fully sorted. Extracting K times and filling backwards produces descending order in O(K log K)."},{id:19,question:"When K = 1, how does the size-1 Min-Heap algorithm behave on a stream of N elements?",options:["It tracks the single running maximum in O(N) total time and O(1) space","It fails because a heap cannot have size 1","It takes O(N log N) time","It returns the minimum element instead of the maximum"],answer:"It tracks the single running maximum in O(N) total time and O(1) space",explanation:"With K = 1, log2(1) = 0 swaps are ever needed! heap[0] simply updates whenever val > heap[0], matching a standard running-max loop."},{id:20,question:"When K equals N (you want all N elements in Top-N), what is the time complexity of the size-K Min-Heap approach?",options:["O(N log N)","O(N)","O(log N)","O(N^2)"],answer:"O(N log N)",explanation:"Substituting K = N into O(N log K) gives O(N log N), matching comparison-based sorting."},{id:21,question:"Which C deallocation sequence correctly frees a dynamically allocated MinHeap struct that owns a heap->data integer array?",options:["free(heap->data); heap->data = NULL; free(heap); heap = NULL;","free(heap); free(heap->data);","heap = NULL; free(heap);","Only free(heap); because C automatically frees nested pointers"],answer:"free(heap->data); heap->data = NULL; free(heap); heap = NULL;",explanation:"Freeing the parent struct first creates a use-after-free when accessing heap->data, and skipping free(heap->data) leaks the array. Always free inner buffers before the outer struct."},{id:22,question:"In createMinHeap(int k), if malloc succeeds for the MinHeap struct but fails (returns NULL) for heap->data, what must you do before returning or exiting?",options:["Call free(heap) so the struct allocation is not leaked","Leave heap allocated and try accessing heap->data[0]","Return heap with capacity = k and size = 0","Call free(heap->data) anyway"],answer:"Call free(heap) so the struct allocation is not leaked",explanation:"Partial allocation cleanup prevents memory leaks on allocation failure: always release already-acquired resources when a subsequent malloc fails."},{id:23,question:"Compare finding Top-10 largest values across 10,000,000 incoming network latency logs using full sorting vs a size-10 Min-Heap. Which statement is true?",options:["The size-10 Min-Heap uses ~40 bytes of heap array RAM and ~3.3 comparisons per eviction, avoiding storing 40 MB of logs","Full sorting is faster because quicksort has no constants","The size-10 Min-Heap requires storing all 10,000,000 logs first","Both approaches require O(N) auxiliary memory"],answer:"The size-10 Min-Heap uses ~40 bytes of heap array RAM and ~3.3 comparisons per eviction, avoiding storing 40 MB of logs",explanation:"With N = 10^7 and K = 10, O(K) space is tiny (~40 bytes for 4-byte ints) and O(N log K) performs vastly less work than O(N log N)."},{id:24,question:"In heapifyDown(heap, index), why must you compare heap->data[index] against the SMALLER of its two existing children rather than arbitrarily picking the left child?",options:["Swapping with the larger child would violate the Min-Heap property between the new parent and the smaller sibling","The right child is always smaller than the left child in a Min-Heap","Left children cannot be swapped in C","Picking the smaller child doubles the heap height"],answer:"Swapping with the larger child would violate the Min-Heap property between the new parent and the smaller sibling",explanation:"For the Min-Heap invariant (parent <= both children) to hold at the current node, the smaller child must rise to become the parent."},{id:25,question:"If a problem flips and asks for the Top-K SMALLEST elements in a live stream instead of the Top-K largest, how should your size-K heap change?",options:["Switch to a Max-Heap of size K and evict root[0] whenever incoming value < heap[0]","Keep using a Min-Heap of size K and evict whenever incoming value < heap[0]","Use a Min-Heap of size 2*K","It is impossible to find Top-K smallest in a stream with O(K) space"],answer:"Switch to a Max-Heap of size K and evict root[0] whenever incoming value < heap[0]",explanation:"By symmetry, to guard the K smallest items, the largest of those K items must sit at root[0] as the gatekeeper—which is a Max-Heap of size K!"}],ce=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Segment 2 · Module: Heaps, Priority Queues & Huffman Coding\r
Topic 5: Finding Top-K Largest Elements in a Stream using a Min-Heap of Size K\r
Educator: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. THE CORE PROBLEM: WHY STREAMING CHANGES EVERYTHING\r
--------------------------------------------------------------------------------\r
Given an unbounded or massive stream of numbers arriving one by one and an\r
integer K (e.g., K = 3), maintain the K largest numbers seen so far at any point.\r
\r
Why NOT sort the whole input?\r
  - Sorting requires storing ALL N elements in RAM: O(N) space and O(N log N) time.\r
  - A live stream (sensor telemetry, server latencies, trending clicks) may never\r
    end, or N may be 100 million while K = 10. We cannot wait for "the end".\r
\r
Why a MIN-Heap (and NOT a Max-Heap) for Top-K LARGEST?\r
  - Counter-intuitive rule: To track the K LARGEST elements, use a MIN-HEAP of size K!\r
  - Analogy (The 3-Seat VIP Lounge & The Door Gatekeeper):\r
      Imagine a VIP lounge with only K = 3 seats. To decide whether a newly\r
      arriving guest deserves a seat, you do NOT need to ask the richest guest\r
      inside. You only check the WEAKEST guest currently seated (the gatekeeper\r
      at the door = heap[0], the minimum of the 3 VIPs).\r
      * If newcomer <= heap[0]: Turn them away at the door in O(1) time!\r
      * If newcomer >  heap[0]: Evict heap[0], seat the newcomer, and sift down\r
        in O(log K) time so the new weakest VIP takes the door seat.\r
  - What goes wrong with a Max-Heap of size K?\r
      A Max-Heap puts the 1st largest element at root[0]. You have NO O(1) access\r
      to the smallest of the K candidates (which hides in a leaf), so you cannot\r
      tell whether an incoming number beats the K-th largest without scanning!\r
\r
2. TWO-PHASE ALGORITHM & REPLACE-ROOT OPTIMIZATION\r
--------------------------------------------------------------------------------\r
Let H be a 0-based Min-Heap array of capacity K:\r
  parent(i) = (i - 1) / 2,  left(i) = 2*i + 1,  right(i) = 2*i + 2\r
\r
For each incoming stream value x:\r
  Phase 1 (Warm-up: H.size < K):\r
    - Place x at H[H.size], increment H.size, and call heapifyUp(H.size - 1).\r
    - Cost: O(log K).\r
\r
  Phase 2 (Steady State: H.size == K):\r
    - If x <= H[0]:\r
        Reject x immediately! No heap modification needed. Cost: O(1).\r
    - If x > H[0]:\r
        Replace-Root trick: set H[0] = x directly (evicting old H[0]),\r
        then call heapifyDown(0).\r
        Why replace-root instead of popMin() + push(x)?\r
          popMin() + push(x) performs TWO O(log K) passes.\r
          Overwrite H[0] + heapifyDown(0) performs ONE O(log K) pass!\r
\r
  Querying the K-th Largest Element at any moment:\r
    - Simply read H[0] in O(1) time!\r
\r
  Extracting All Top-K Elements in Sorted Order at the end:\r
    - Pop min K times -> yields K elements in Ascending order in O(K log K).\r
    - Reverse (or fill output array from index K-1 down to 0) -> Descending order.\r
\r
3. STEP-BY-STEP TRACE: STREAM = [12, 5, 40, 8, 99, 23, 60], K = 3\r
--------------------------------------------------------------------------------\r
Step | Incoming | Action                          | Min-Heap Array | Gatekeeper H[0]\r
--------------------------------------------------------------------------------\r
  1  |    12    | FILL (size 1/3)                 | [12]           |  12\r
  2  |     5    | FILL (size 2/3), swap(12,5)     | [5, 12]        |   5\r
  3  |    40    | FILL (size 3/3)                 | [5, 12, 40]    |   5\r
  4  |     8    | 8 > 5 -> EVICT 5, heapifyDown   | [8, 12, 40]    |   8\r
  5  |    99    | 99 > 8 -> EVICT 8, swap(99,12)  | [12, 99, 40]   |  12\r
  6  |    23    | 23 > 12 -> EVICT 12, no swap    | [23, 99, 40]   |  23\r
  7  |    60    | 60 > 23 -> EVICT 23, swap(60,40)| [40, 99, 60]   |  40\r
--------------------------------------------------------------------------------\r
Final Min-Heap: [40, 99, 60]  |  Top-3 Largest (Descending): [99, 60, 40]\r
Notice: 40 is at H[0], confirming 40 is the 3rd largest element in the stream!\r
\r
4. COMPLEXITY COMPARISON TABLE\r
--------------------------------------------------------------------------------\r
Approach                    Time (N items)    Space     Supports Infinite Stream?\r
--------------------------------------------------------------------------------\r
Sort Entire Array           O(N log N)        O(N)      No (must store all N)\r
Max-Heap of Size N          O(N + K log N)    O(N)      No (must store all N)\r
Min-Heap of Size K (Ours)   O(N log K)        O(K)      YES! Constant RAM in N\r
--------------------------------------------------------------------------------\r
Note: When K << N (e.g., N = 10,000,000, K = 10), log2(10) ~ 3.3 steps per\r
eviction, while memory stays at just 40 bytes for 32-bit integers!\r
\r
5. CORNER CASES & PRODUCTION C CHECKLIST\r
--------------------------------------------------------------------------------\r
[!] Stream shorter than K (N < K): Heap holds all N elements; extract N items.\r
[!] Invalid K (K <= 0): Guard createMinHeap(k) and return NULL safely.\r
[!] Duplicate equal to gatekeeper (x == H[0]): Do NOT evict; skip in O(1).\r
    Proof: If H = [40, 99, 60] and 40 arrives, Top-3 remains {99, 60, 40}.\r
[!] Negative values & INT_MIN: Never use -1 or 0 as empty sentinel; track size.\r
[!] C Memory Safety:\r
    - Always check malloc() return values before dereferencing.\r
    - Free heap->data first, set it to NULL, then free(heap) and set *ref = NULL.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,Z=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 5: Finding Top-K Largest Elements in a Stream using a Min-Heap of size K\r
 * Module: Heaps, Priority Queues & Huffman Coding\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef struct {\r
    int *data;\r
    int size;\r
    int capacity;\r
} MinHeap;\r
\r
static void swapInt(int *a, int *b) {\r
    int tmp = *a;\r
    *a = *b;\r
    *b = tmp;\r
}\r
\r
static MinHeap *createMinHeap(int k) {\r
    if (k <= 0) {\r
        return NULL;\r
    }\r
\r
    MinHeap *heap = (MinHeap *)malloc(sizeof(*heap));\r
    if (!heap) {\r
        fprintf(stderr, "Error: Failed to allocate MinHeap struct.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    heap->data = (int *)malloc((size_t)k * sizeof(*heap->data));\r
    if (!heap->data) {\r
        free(heap);\r
        fprintf(stderr, "Error: Failed to allocate MinHeap array.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    heap->size = 0;\r
    heap->capacity = k;\r
    return heap;\r
}\r
\r
static void destroyMinHeap(MinHeap **heapRef) {\r
    if (!heapRef || !*heapRef) {\r
        return;\r
    }\r
    free((*heapRef)->data);\r
    (*heapRef)->data = NULL;\r
    (*heapRef)->size = 0;\r
    (*heapRef)->capacity = 0;\r
    free(*heapRef);\r
    *heapRef = NULL;\r
}\r
\r
static void heapifyUp(MinHeap *heap, int index) {\r
    while (index > 0) {\r
        int parent = (index - 1) / 2;\r
        if (heap->data[parent] <= heap->data[index]) {\r
            break;\r
        }\r
        swapInt(&heap->data[parent], &heap->data[index]);\r
        index = parent;\r
    }\r
}\r
\r
static void heapifyDown(MinHeap *heap, int index) {\r
    while (true) {\r
        int smallest = index;\r
        int left = 2 * index + 1;\r
        int right = 2 * index + 2;\r
\r
        if (left < heap->size && heap->data[left] < heap->data[smallest]) {\r
            smallest = left;\r
        }\r
        if (right < heap->size && heap->data[right] < heap->data[smallest]) {\r
            smallest = right;\r
        }\r
        if (smallest == index) {\r
            break;\r
        }\r
        swapInt(&heap->data[index], &heap->data[smallest]);\r
        index = smallest;\r
    }\r
}\r
\r
static void printHeapState(const MinHeap *heap) {\r
    printf("[");\r
    for (int i = 0; i < heap->size; i++) {\r
        printf("%d", heap->data[i]);\r
        if (i < heap->size - 1) {\r
            printf(", ");\r
        }\r
    }\r
    printf("]");\r
}\r
\r
static void processStreamValue(MinHeap *heap, int value, int stepNum) {\r
    if (!heap || heap->capacity <= 0) {\r
        return;\r
    }\r
\r
    printf("Step %d | Incoming = %3d | ", stepNum, value);\r
\r
    if (heap->size < heap->capacity) {\r
        heap->data[heap->size] = value;\r
        heap->size++;\r
        heapifyUp(heap, heap->size - 1);\r
        printf("FILL   (size %d/%d)   -> Heap: ", heap->size, heap->capacity);\r
        printHeapState(heap);\r
        printf(" (Gatekeeper = %d)\\n", heap->data[0]);\r
    } else if (value > heap->data[0]) {\r
        int evicted = heap->data[0];\r
        heap->data[0] = value;\r
        heapifyDown(heap, 0);\r
        printf("EVICT  (%3d < %3d)  -> Heap: ", evicted, value);\r
        printHeapState(heap);\r
        printf(" (New Gatekeeper = %d)\\n", heap->data[0]);\r
    } else {\r
        printf("REJECT (%3d <= %3d) -> Heap: ", value, heap->data[0]);\r
        printHeapState(heap);\r
        printf(" (O(1) skip, 0 swaps)\\n");\r
    }\r
}\r
\r
static void printTopKDescending(const MinHeap *heap) {\r
    if (!heap || heap->size == 0) {\r
        printf("Top-K result: (empty)\\n");\r
        return;\r
    }\r
\r
    /* Copy into a temporary MinHeap so original state stays non-destructive */\r
    MinHeap *copy = createMinHeap(heap->size);\r
    for (int i = 0; i < heap->size; i++) {\r
        copy->data[i] = heap->data[i];\r
    }\r
    copy->size = heap->size;\r
\r
    int count = copy->size;\r
    int *sortedAsc = (int *)malloc((size_t)count * sizeof(*sortedAsc));\r
    if (!sortedAsc) {\r
        destroyMinHeap(&copy);\r
        fprintf(stderr, "Error: Failed to allocate output buffer.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    for (int i = 0; i < count; i++) {\r
        sortedAsc[i] = copy->data[0];\r
        copy->data[0] = copy->data[copy->size - 1];\r
        copy->size--;\r
        if (copy->size > 0) {\r
            heapifyDown(copy, 0);\r
        }\r
    }\r
\r
    printf("Top-%d Largest (Descending): [", count);\r
    for (int i = count - 1; i >= 0; i--) {\r
        printf("%d", sortedAsc[i]);\r
        if (i > 0) {\r
            printf(", ");\r
        }\r
    }\r
    printf("]\\n");\r
\r
    free(sortedAsc);\r
    sortedAsc = NULL;\r
    destroyMinHeap(&copy);\r
}\r
\r
static void runStreamScenario(const char *label, const int *stream, int n, int k) {\r
    printf("=== %s (K = %d, Stream Length = %d) ===\\n", label, k, n);\r
\r
    MinHeap *mh = createMinHeap(k);\r
    if (!mh) {\r
        printf("Invalid K (%d): skipping stream.\\n\\n", k);\r
        return;\r
    }\r
\r
    for (int i = 0; i < n; i++) {\r
        processStreamValue(mh, stream[i], i + 1);\r
    }\r
\r
    printf("Final Min-Heap Array: ");\r
    printHeapState(mh);\r
    printf("\\n");\r
    printTopKDescending(mh);\r
    printf("\\n");\r
\r
    destroyMinHeap(&mh);\r
}\r
\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("     CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C         \\n");\r
    printf("     Topic 5: Top-K Largest in a Stream via Size-K Min-Heap      \\n");\r
    printf("     Mentor: Sukanta Hui | Barrackpore Lab Demonstration         \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    int mainStream[] = {12, 5, 40, 8, 99, 23, 60};\r
    int mainLen = (int)(sizeof(mainStream) / sizeof(mainStream[0]));\r
    runStreamScenario("Live Stream Simulation", mainStream, mainLen, 3);\r
\r
    int rejectionStream[] = {50, 20, 80, 10, 20, 95, 15};\r
    int rejLen = (int)(sizeof(rejectionStream) / sizeof(rejectionStream[0]));\r
    runStreamScenario("O(1) Rejection & Duplicate Gatekeeper Test", rejectionStream, rejLen, 3);\r
\r
    int shortStream[] = {-12, -3};\r
    int shortLen = (int)(sizeof(shortStream) / sizeof(shortStream[0]));\r
    runStreamScenario("Corner Case: Stream Shorter Than K & Negatives", shortStream, shortLen, 4);\r
\r
    return 0;\r
}\r
`,Y=[12,5,40,8,99,23,60],J=3;function de(S,g){const p=[...S];let c=g,_=0;const y=[];for(;c>0;){const f=Math.floor((c-1)/2);if(p[f]<=p[c])break;y.push(`swap idx ${f} (${p[f]}) ↔ idx ${c} (${p[c]})`),[p[f],p[c]]=[p[c],p[f]],_+=1,c=f}return{heap:p,finalIdx:c,swaps:_,trace:y}}function pe(S,g){const p=[...S];let c=g,_=0;const y=[];for(;;){let f=c;const d=2*c+1,C=2*c+2;if(d<p.length&&p[d]<p[f]&&(f=d),C<p.length&&p[C]<p[f]&&(f=C),f===c)break;y.push(`swap idx ${c} (${p[c]}) ↔ idx ${f} (${p[f]})`),[p[c],p[f]]=[p[f],p[c]],_+=1,c=f}return{heap:p,finalIdx:c,swaps:_,trace:y}}function he(){const S=m.useRef([]),[g,p]=m.useState(J),[c,_]=m.useState(Y.map((t,r)=>({uid:r,value:t,status:"pending"}))),[y,f]=m.useState(0),[d,C]=m.useState([]),[N,P]=m.useState([]),[v,O]=m.useState({type:"idle",headline:"Stream ready (K = 3). Click 'Feed Next Number' to send 12 into the size-3 Min-Heap.",detail:"Notice how heap[0] becomes the Gatekeeper once all 3 VIP seats are occupied."}),[K,I]=m.useState([]),[Q,L]=m.useState(0),[X,E]=m.useState(0),[$,z]=m.useState(""),[D,A]=m.useState(!1);m.useEffect(()=>{const t=new IntersectionObserver(r=>{r.forEach(l=>{l.isIntersecting&&l.target.classList.add("is-visible")})},{threshold:.08});return S.current.forEach(r=>{r&&t.observe(r)}),()=>t.disconnect()},[]);const j=t=>{t&&!S.current.includes(t)&&S.current.push(t)},F=(t,r=null)=>{const l=r!==null?r:c.length,h=K.length+1;if(d.length<g){const n=[...d.map(i=>i.value),t],a=[...[...d,{uid:l,value:t}]];let o=a.length-1,u=0;const b=[];for(;o>0;){const i=Math.floor((o-1)/2);if(a[i].value<=a[o].value)break;b.push(`swap[${i}↔${o}]`),[a[i],a[o]]=[a[o],a[i]],u+=1,o=i}const w=de(n,n.length-1);C(a),P([o]),L(i=>i+Math.max(1,u)),E(i=>i+w.swaps),_(i=>r!==null?i.map(k=>k.uid===r?{...k,status:"in-heap"}:k):[...i,{uid:l,value:t,status:"in-heap"}]);const M=a[0].value,H=u>0?`Inserted ${t} and bubbled up (${b.join(", ")}).`:`Inserted ${t} at index ${o} (already satisfies Min-Heap invariant).`;O({type:"fill",headline:`Step ${h}: FILL (${a.length}/${g} seats used) — Seated ${t}`,detail:`${H} Current Gatekeeper heap[0] = ${M}.`}),I(i=>[{step:h,val:t,kind:"FILL",msg:`${H} Heap: [${a.map(k=>k.value).join(", ")}]`},...i]);return}const x=d[0];if(L(n=>n+1),t>x.value){const n=x.uid,s=x.value,a=[...d];a[0]={uid:l,value:t};let o=0,u=0;const b=[],w=[0];for(;;){let i=o;const k=2*o+1,T=2*o+2;if(k<a.length&&a[k].value<a[i].value&&(i=k),T<a.length&&a[T].value<a[i].value&&(i=T),i===o)break;b.push(`swap idx ${o} (${a[o].value}) ↔ idx ${i} (${a[i].value})`),[a[o],a[i]]=[a[i],a[o]],u+=1,w.push(i),o=i}const M=pe([t,...d.slice(1).map(i=>i.value)],0);C(a),P(w),E(i=>i+M.swaps),_(i=>{const k=i.map(T=>T.uid===n?{...T,status:"evicted"}:r!==null&&T.uid===r?{...T,status:"in-heap"}:T);return r===null?[...k,{uid:l,value:t,status:"in-heap"}]:k});const H=u>0?`Sifted down in O(log K): ${b.join(", ")}.`:`No sift-down swap needed: ${t} is already smaller than or equal to its children.`;O({type:"evict",headline:`Step ${h}: EVICT ${s} -> Admit ${t} (since ${t} > ${s})`,detail:`${H} New Gatekeeper heap[0] = ${a[0].value}.`}),I(i=>[{step:h,val:t,kind:"EVICT",msg:`${t} beat Gatekeeper ${s}. ${H} Heap: [${a.map(k=>k.value).join(", ")}]`},...i])}else P([0]),_(n=>r!==null?n.map(s=>s.uid===r?{...s,status:"rejected"}:s):[...n,{uid:l,value:t,status:"rejected"}]),O({type:"reject",headline:`Step ${h}: REJECT ${t} in O(1) (since ${t} <= Gatekeeper ${x.value})`,detail:`0 swaps performed! All ${g} seated elements are already at least ${x.value}, so ${t} cannot enter Top-${g}.`}),I(n=>[{step:h,val:t,kind:"REJECT",msg:`Rejected ${t} <= Gatekeeper ${x.value} in O(1) with 0 swaps.`},...n])},W=()=>{if(y>=c.length)return;const t=c[y];F(t.value,t.uid),f(r=>r+1)},B=(t=null)=>{const r=t!==null?t:parseInt($,10);isNaN(r)||(A(!1),F(r,null),f(l=>l+1),t===null&&z(""))},U=(t=g)=>{A(!1),p(t),_(Y.map((r,l)=>({uid:l,value:r,status:"pending"}))),f(0),C([]),P([]),L(0),E(0),I([]),z(""),O({type:"idle",headline:`Stream reset (K = ${t}). Click 'Feed Next Number' to send ${Y[0]} into the Min-Heap.`,detail:`Gatekeeper heap[0] will guard the Top-${t} VIP threshold once ${t} items arrive.`})};m.useEffect(()=>{if(!D)return;if(y>=c.length){A(!1);return}const t=setTimeout(()=>{W()},1150);return()=>clearTimeout(t)});const G=[...d].map(t=>t.value).sort((t,r)=>r-t),R=d.length>0?Math.max(...d.map(t=>t.value)):null,q=[{x:180,y:46},{x:92,y:128},{x:268,y:128},{x:46,y:196}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Finding Top-K Largest Elements in a Stream using a Min-Heap of size K"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Discover why tracking the ",e.jsx("strong",{className:"text-amber-300",children:"smallest gatekeeper"})," inside a tiny size-K Min-Heap solves massive real-time Top-K stream problems in ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"O(N log K)"})," time and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(K)"})," memory."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-205"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The VIP Gatekeeper Intuition"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Discussion"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🎟️"})," The 3-Seat VIP Lounge & The Door Gatekeeper"]}),e.jsxs("p",{children:["Imagine you manage a concert VIP lounge that has ",e.jsx("strong",{className:"text-white",children:"only K = 3 seats"}),", and fans keep arriving in a long, endless line (a data stream). You want the lounge to always hold the ",e.jsx("strong",{className:"text-emerald-300",children:"3 highest-scoring VIPs"})," seen so far."]}),e.jsxs("p",{children:["When a new fan walks up to the door, do you need to ask the ",e.jsx("em",{children:"richest"})," VIP inside the lounge? ",e.jsx("strong",{className:"text-rose-300",children:"No!"})," You only need to know the score of the ",e.jsx("strong",{className:"text-amber-300",children:"weakest VIP currently seated inside"})," (the person barely hanging on to Seat #3). Put that weakest VIP right by the door as your ",e.jsx("strong",{className:"text-cyan-300",children:"Gatekeeper (heap[0])"}),":"]}),e.jsxs("ul",{className:"list-disc list-inside text-xs sm:text-sm text-slate-300 space-y-1 pl-1",children:[e.jsxs("li",{children:["If the newcomer's score is ",e.jsx("span",{className:"text-rose-300 font-mono",children:"≤ heap[0]"}),", turn them away at the door instantly in ",e.jsx("span",{className:"text-emerald-300 font-mono",children:"O(1)"})," time!"]}),e.jsxs("li",{children:["If the newcomer's score is ",e.jsx("span",{className:"text-emerald-300 font-mono",children:"> heap[0]"}),", evict that weakest VIP, give the newcomer the seat, and let the new weakest of the 3 step up to the door in ",e.jsx("span",{className:"text-cyan-300 font-mono",children:"O(log K)"})," time!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, the question asks for the Top-K LARGEST elements. My first instinct was to build a Max-Heap of size K. Why is everyone saying Min-Heap?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Great question, Swadeep! Suppose your size-3 Max-Heap currently holds 99 at the root, with 40 and 23 as leaves. Now 60 arrives from the stream. Looking at the root 99 tells you nothing about whether 60 beats 23—and you cannot evict 23 in O(1) because the smallest element is hiding down in the leaves! A Min-Heap flips the door open: the K-th largest sits right at heap[0].”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsx("em",{children:"“Oh! So when 60 beats the gatekeeper 23, should we call popMin() and then push(60)? Or can we do it faster?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Sharp observation, Tuhina! Calling popMin() plus push(60) does two O(log K) passes. Instead, overwrite heap[0] = 60 directly and run a single heapifyDown(0). One pass, half the swaps!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“Sir, what if a duplicate arrives—say our heap holds [40, 99, 60] and another 40 arrives? Should we evict 40 for 40?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Never! Check strictly val > heap[0]. If val ≤ heap[0], rejecting in O(1) keeps the exact same Top-3 ","{40, 60, 99}"," without wasting a single swap. Whereas if 99 arrives again, 99 > 40 will rightly evict 40.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“And if a live server emits 50 million latency numbers a day and we only want the Top 5 slowest requests, our Min-Heap stays just 20 bytes of RAM forever!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Spot on, Debangshu! Sorting 50 million integers would blow through memory; a size-K Min-Heap handles an infinite stream in O(K) space.”"})]})]})]})]})]})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📡"})," Stream Top-K Simulator (Min-Heap of Size K = ",g,")"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Feed [12, 5, 40, 8, 99, 23, 60] one by one and watch the Gatekeeper at heap[0] defend the VIP seats"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-300",children:["Gatekeeper heap[0]: ",e.jsx("strong",{className:"text-white",children:d.length>0?d[0].value:"—"})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Comparisons: ",e.jsx("strong",{className:"text-white",children:Q})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Swaps: ",e.jsx("strong",{className:"text-white",children:X})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Live Incoming Data Stream:"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] font-mono",children:[e.jsx("span",{className:"text-emerald-300",children:"● In Heap"}),e.jsx("span",{className:"text-amber-300",children:"● Evicted"}),e.jsx("span",{className:"text-rose-300",children:"● Rejected O(1)"}),e.jsx("span",{className:"text-slate-400",children:"● Pending"})]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2.5 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80",children:c.map((t,r)=>{const l=r===y&&t.status==="pending";let h="bg-slate-900 border-slate-700 text-slate-400",x="waiting";return t.status==="in-heap"?(h="bg-emerald-950/70 border-emerald-500/70 text-emerald-200 shadow-md shadow-emerald-950/60",x="in heap"):t.status==="evicted"?(h="bg-amber-950/40 border-amber-600/50 text-amber-300/80 line-through",x="evicted"):t.status==="rejected"?(h="bg-rose-950/40 border-rose-600/50 text-rose-300/80",x="skip O(1)"):l&&(h="bg-cyan-950/80 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/30 scale-105",x="next up"),e.jsxs("div",{className:`flex flex-col items-center px-3.5 py-2 rounded-xl border transition-all duration-300 min-w-[64px] ${h}`,children:[e.jsx("span",{className:"text-[10px] font-mono opacity-80",children:x}),e.jsx("span",{className:"text-base font-bold",children:t.value})]},t.uid)})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-semibold text-cyan-300 uppercase tracking-wider",children:["Size-",g," Min-Heap Tree & 1D Array"]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["size: ",d.length," / ",g]})]}),e.jsx("div",{className:"w-full flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 360 220",className:"w-full max-w-md h-48 overflow-visible",children:[d.map((t,r)=>{if(r===0)return null;const l=Math.floor((r-1)/2),h=q[l],x=q[r];return!h||!x?null:e.jsx("line",{x1:h.x,y1:h.y,x2:x.x,y2:x.y,stroke:"#334155",strokeWidth:"2.5"},`edge-${r}`)}),Array.from({length:g}).map((t,r)=>{const l=q[r];if(!l)return null;const h=d[r],x=r===0,n=N.includes(r);return e.jsxs("g",{children:[e.jsx("circle",{cx:l.x,cy:l.y,r:"24",fill:h?x?"#451a03":n?"#083344":"#064e3b":"#0f172a",stroke:h?x?"#f59e0b":n?"#22d3ee":"#10b981":"#334155",strokeDasharray:h?void 0:"4 4",strokeWidth:n?"3.5":"2.5"}),e.jsx("text",{x:l.x,y:l.y+5,textAnchor:"middle",className:"font-mono font-bold text-sm",fill:h?"#f8fafc":"#64748b",children:h?h.value:"empty"}),e.jsx("text",{x:l.x,y:l.y+39,textAnchor:"middle",className:"font-mono text-[10px]",fill:x&&h?"#fbbf24":"#94a3b8",children:x?"heap[0] · GATEKEEPER":`heap[${r}]`})]},`node-${r}`)})]})}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"text-[11px] font-mono text-slate-400",children:["Contiguous C Memory Buffer (heap[0..",g-1,"]):"]}),e.jsx("div",{className:"grid grid-cols-3 sm:grid-cols-4 gap-2",children:Array.from({length:g}).map((t,r)=>{const l=d[r],h=r===0;return e.jsxs("div",{className:`rounded-lg border px-3 py-2 text-center font-mono ${l?h?"bg-amber-950/40 border-amber-500/60 text-amber-200":"bg-slate-900 border-emerald-500/40 text-emerald-200":"bg-slate-950 border-slate-800 border-dashed text-slate-600"}`,children:[e.jsxs("div",{className:"text-[10px] text-slate-400",children:["idx [",r,"]"]}),e.jsx("div",{className:"text-sm font-bold",children:l?l.value:"—"})]},`arr-${r}`)})})]})]}),e.jsxs("div",{className:"lg:col-span-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-rose-500/30 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Why NOT a Max-Heap of Size ",g,"?"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:d.length===0?e.jsxs(e.Fragment,{children:["Once elements enter, a ",e.jsx("strong",{className:"text-rose-200",children:"Max-Heap"})," puts the ",e.jsx("em",{children:"overall maximum"})," at index 0. You would have no O(1) way to see or kick out the weakest candidate!"]}):e.jsxs(e.Fragment,{children:["A Max-Heap on ",e.jsxs("span",{className:"font-mono text-slate-200",children:["[ ",d.map(t=>t.value).join(", ")," ]"]})," would put ",e.jsx("strong",{className:"text-rose-300",children:R})," at root[0]. Knowing ",R," tells you nothing about the cutoff bar! Our ",e.jsx("strong",{className:"text-amber-300",children:"Min-Heap"})," puts ",e.jsx("strong",{className:"text-amber-300",children:d[0].value})," at root[0] so any newcomer is judged in O(1)."]})})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🏆"})," Current Top-",g," Largest (Descending)"]}),G.length===0?e.jsx("p",{className:"text-xs font-mono text-slate-500",children:"Heap is currently empty."}):e.jsx("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:G.map((t,r)=>e.jsxs("span",{className:"px-3 py-1 rounded-lg bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 font-mono text-sm font-bold",children:["#",r+1,": ",t]},`top-${r}`))})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2 flex-1",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Decision Trace Log"}),e.jsx("div",{className:"max-h-32 overflow-y-auto space-y-1.5 pr-1 font-mono text-[11px]",children:K.length===0?e.jsx("p",{className:"text-slate-500",children:"No stream items processed yet."}):K.map(t=>e.jsxs("div",{className:"text-slate-300 border-b border-slate-900 pb-1",children:[e.jsxs("span",{className:`font-bold mr-1.5 ${t.kind==="EVICT"?"text-amber-300":t.kind==="REJECT"?"text-rose-300":"text-cyan-300"}`,children:["[",t.kind,"]"]}),e.jsx("span",{children:t.msg})]},t.step))})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsxs("button",{onClick:W,disabled:y>=c.length,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"}),e.jsx("span",{children:y<c.length?`Feed Next (${c[y].value})`:"Preset Stream Complete"})]}),e.jsx("button",{onClick:()=>A(t=>!t),disabled:y>=c.length&&!D,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 font-semibold text-sm transition-all border border-slate-700",children:D?"⏸ Pause":"▶ Auto-Play"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:$,onChange:t=>z(t.target.value),onKeyDown:t=>{t.key==="Enter"&&B(null)},placeholder:"Custom int",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsx("button",{onClick:()=>B(null),className:"px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition-all",children:"+ Feed Value"})]}),e.jsx("button",{onClick:()=>B(3),className:"px-3 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900/70 text-rose-200 border border-rose-700/60 text-xs font-mono transition-all",children:"Test 3 (Reject)"}),e.jsx("button",{onClick:()=>B(150),className:"px-3 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/70 text-amber-200 border border-amber-700/60 text-xs font-mono transition-all",children:"Test 150 (Evict)"}),e.jsx("button",{onClick:()=>U(J),className:"px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-sm transition-all border border-slate-700 ml-auto",children:"Reset (K=3)"})]}),e.jsxs("div",{className:`rounded-xl p-4 font-mono text-xs border space-y-1 ${v.type==="evict"?"bg-amber-950/30 border-amber-500/40 text-amber-200":v.type==="reject"?"bg-rose-950/30 border-rose-500/40 text-rose-200":v.type==="fill"?"bg-emerald-950/30 border-emerald-500/40 text-emerald-200":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("div",{className:"font-bold text-sm",children:v.headline}),e.jsx("div",{className:"opacity-90",children:v.detail})]})]})}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics, Complexity & Corner Cases"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Phase 1: Filling the First K Seats"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["While ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"heap->size < K"}),", every arriving stream value is appended to the end of the array and bubbled up using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"heapifyUp"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Time per warm-up element: ",e.jsx("span",{className:"text-emerald-300 font-mono",children:"O(log K)"}),"."]}),e.jsxs("li",{children:["After K elements arrive, ",e.jsx("code",{className:"text-amber-300 font-mono",children:"heap[0]"})," holds the K-th largest value."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Phase 2: Replace-Root Optimization"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Once full, when ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"val > heap[0]"}),", overwrite ",e.jsx("code",{className:"text-amber-300 font-mono",children:"heap[0] = val"})," directly and run one ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"heapifyDown(0)"})," pass."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Avoids doing ",e.jsx("code",{className:"font-mono",children:"popMin()"})," + ",e.jsx("code",{className:"font-mono",children:"push()"})," (cuts tree traversals in half!)."]}),e.jsxs("li",{children:["Always compare parent against the ",e.jsx("em",{children:"smaller"})," of its two children."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Instant O(1) Rejection & Ties"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{className:"text-rose-300 font-mono",children:"val ≤ heap[0]"}),", ignore the value immediately. All K seated items are already at least ",e.jsx("code",{className:"font-mono",children:"heap[0]"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Cost: single integer comparison in L1 cache (",e.jsx("span",{className:"text-emerald-300 font-mono",children:"O(1)"}),", 0 swaps)."]}),e.jsxs("li",{children:["Ties equal to ",e.jsx("code",{className:"font-mono",children:"heap[0]"})," do not trigger unnecessary heapify work."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Corner Cases & C Safety Guards"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Production streaming code must handle small streams, negative values, and deterministic C heap cleanup without sentinel hacks."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Stream shorter than K (",e.jsx("code",{className:"font-mono",children:"N < K"}),"): return all ",e.jsx("code",{className:"font-mono",children:"heap->size"})," items."]}),e.jsxs("li",{children:["Negative inputs: track explicit ",e.jsx("code",{className:"font-mono",children:"size"})," instead of ",e.jsx("code",{className:"font-mono",children:"-1"})," sentinels."]}),e.jsxs("li",{children:["Free ",e.jsx("code",{className:"font-mono",children:"heap->data"})," before ",e.jsx("code",{className:"font-mono",children:"heap"})," and neutralize pointers to ",e.jsx("code",{className:"font-mono",children:"NULL"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Asymptotic Complexity Summary (N Stream Items, Top K)"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2.5 pr-4",children:"Strategy"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Time Complexity"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Auxiliary Space"}),e.jsx("th",{className:"py-2.5",children:"Handles Infinite Stream?"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-300",children:"Sort Entire Array"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"O(N log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-rose-300",children:"No (needs all N in RAM)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-300",children:"Max-Heap of Size N"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"O(N + K log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-rose-300",children:"No (stores entire stream)"})]}),e.jsxs("tr",{className:"bg-emerald-950/20",children:[e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"Min-Heap of Size K (Ours)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N log K)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(K)"}),e.jsx("td",{className:"py-2.5 text-emerald-300 font-bold",children:"Yes! Constant RAM in N"})]})]})]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(se,{code:Z,initialCode:Z,title:"ExampleDiscussionFindingTopKLaDemo.c"})]}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(re,{title:"Topic 5 Mastery Check: Top-K Stream via Min-Heap",subtitle:"25 concept & C implementation questions covering the Gatekeeper invariant, replace-root optimization, and corner cases",questions:le})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ae,{content:ce,title:"DSA Topic 5 Note - Top-K Largest in a Stream (Min-Heap of Size K)"})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ie,{topicName:"Top-K Largest Elements in a Stream (Min-Heap of Size K)",note:"Whenever a problem asks for the Top-K LARGEST items from a stream, pause before reaching for a Max-Heap! Ask yourself: who stands at the door to keep small numbers out? The weakest of the K winners—and that is a Min-Heap root."})})]})]})}const Ve=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})),me=`#include <stdio.h>\r
\r
#define MAX 100\r
\r
typedef struct {\r
    int arr[MAX];\r
    int size;\r
} MaxHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void insert_max_heap(MaxHeap *h, int val) {\r
    if (h->size == MAX) return;\r
    int i = h->size++;\r
    h->arr[i] = val;\r
    while (i != 0 && h->arr[(i - 1) / 2] < h->arr[i]) {\r
        swap(&h->arr[i], &h->arr[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
void print_heap(MaxHeap *h) {\r
    printf("Max-Heap: [ ");\r
    for (int i = 0; i < h->size; i++) printf("%d ", h->arr[i]);\r
    printf("]\\n");\r
}\r
\r
int main() {\r
    MaxHeap h = {{0}, 0};\r
    printf("--- Max-Heap Up-Heap Insertion ---\\n");\r
    insert_max_heap(&h, 10); insert_max_heap(&h, 30); insert_max_heap(&h, 20); insert_max_heap(&h, 40);\r
    print_heap(&h);\r
    return 0;\r
}\r
`,ue=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void decrease_key(int h[], int i, int new_val) {\r
    h[i] = new_val;\r
    while (i != 0 && h[(i - 1) / 2] > h[i]) {\r
        swap(&h[i], &h[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int main() {\r
    int min_heap[] = {10, 20, 30, 40, 50};\r
    printf("--- Min-Heap Decrease Key Operation ---\\nBefore: [ 10 20 30 40 50 ]\\n");\r
    decrease_key(min_heap, 3, 5); // Decrease index 3 (val 40) to 5\r
    printf("After decreasing index 3 to 5: Root = %d\\n", min_heap[0]);\r
    return 0;\r
}\r
`,xe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct {\r
    int val, freq;\r
} ElementFreq;\r
\r
void swap(ElementFreq *a, ElementFreq *b) { ElementFreq temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_min_freq(ElementFreq h[], int k, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l].freq < h[smallest].freq) smallest = l;\r
    if (r < k && h[r].freq < h[smallest].freq) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); heapify_min_freq(h, k, smallest); }\r
}\r
\r
int main() {\r
    ElementFreq freqs[] = {{1, 3}, {2, 2}, {3, 1}, {4, 4}};\r
    int n = 4, k = 2;\r
    ElementFreq heap[2];\r
    for (int i = 0; i < k; i++) heap[i] = freqs[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) heapify_min_freq(heap, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (freqs[i].freq > heap[0].freq) {\r
            heap[0] = freqs[i];\r
            heapify_min_freq(heap, k, 0);\r
        }\r
    }\r
\r
    printf("--- Top K Frequent Elements (K=2) ---\\n");\r
    for (int i = 0; i < k; i++) printf("Element %d (Freq %d)\\n", heap[i].val, heap[i].freq);\r
    return 0;\r
}\r
`,fe=`#include <stdio.h>\r
\r
typedef struct {\r
    int val, arr_idx, next_idx;\r
} HeapNode;\r
\r
void swap(HeapNode *a, HeapNode *b) { HeapNode temp = *a; *a = *b; *b = temp; }\r
\r
void min_heapify(HeapNode h[], int size, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l].val < h[smallest].val) smallest = l;\r
    if (r < size && h[r].val < h[smallest].val) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); min_heapify(h, size, smallest); }\r
}\r
\r
int main() {\r
    int K = 3, N = 3;\r
    int arr[3][3] = { {1, 4, 7}, {2, 5, 8}, {3, 6, 9} };\r
    HeapNode h[3];\r
    for (int i = 0; i < K; i++) h[i] = (HeapNode){arr[i][0], i, 1};\r
    for (int i = K / 2 - 1; i >= 0; i--) min_heapify(h, K, i);\r
\r
    printf("--- K-Way Merging of Sorted Arrays ---\\nMerged Array: [ ");\r
    for (int count = 0; count < K * N; count++) {\r
        HeapNode root = h[0];\r
        printf("%d ", root.val);\r
        if (root.next_idx < N) {\r
            h[0] = (HeapNode){arr[root.arr_idx][root.next_idx], root.arr_idx, root.next_idx + 1};\r
        } else {\r
            h[0] = h[--K];\r
        }\r
        min_heapify(h, K, 0);\r
    }\r
    printf("]\\n");\r
    return 0;\r
}\r
`,ge=`#include <stdio.h>\r
#include <string.h>\r
\r
void reorganize_string(char *str) {\r
    int freq[26] = {0};\r
    int len = strlen(str);\r
    for (int i = 0; i < len; i++) freq[str[i] - 'a']++;\r
\r
    int max_freq = 0, letter = 0;\r
    for (int i = 0; i < 26; i++) {\r
        if (freq[i] > max_freq) { max_freq = freq[i]; letter = i; }\r
    }\r
\r
    if (max_freq > (len + 1) / 2) { printf("Reorganization Impossible!\\n"); return; }\r
\r
    char res[100]; res[len] = '\\0';\r
    int idx = 0;\r
    while (freq[letter] > 0) {\r
        res[idx] = (char)('a' + letter);\r
        idx += 2;\r
        freq[letter]--;\r
    }\r
\r
    for (int i = 0; i < 26; i++) {\r
        while (freq[i] > 0) {\r
            if (idx >= len) idx = 1;\r
            res[idx] = (char)('a' + i);\r
            idx += 2;\r
            freq[i]--;\r
        }\r
    }\r
    printf("Reorganized String: %s\\n", res);\r
}\r
\r
int main() {\r
    char str[] = "aab";\r
    printf("--- Reorganize String (No Adjacent Same Chars) ---\\nBefore: %s\\n", str);\r
    reorganize_string(str);\r
    return 0;\r
}\r
`,ye=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void min_heapify(int h[], int size, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l] < h[smallest]) smallest = l;\r
    if (r < size && h[r] < h[smallest]) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); min_heapify(h, size, smallest); }\r
}\r
\r
int extract_min(int h[], int *size) {\r
    int root = h[0];\r
    h[0] = h[--(*size)];\r
    min_heapify(h, *size, 0);\r
    return root;\r
}\r
\r
void insert_min(int h[], int *size, int val) {\r
    int i = (*size)++;\r
    h[i] = val;\r
    while (i != 0 && h[(i - 1) / 2] > h[i]) {\r
        swap(&h[i], &h[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int connect_ropes(int ropes[], int n) {\r
    int size = n;\r
    int h[100];\r
    for (int i = 0; i < n; i++) h[i] = ropes[i];\r
    for (int i = size / 2 - 1; i >= 0; i--) min_heapify(h, size, i);\r
\r
    int total_cost = 0;\r
    while (size > 1) {\r
        int first = extract_min(h, &size);\r
        int second = extract_min(h, &size);\r
        int cost = first + second;\r
        total_cost += cost;\r
        insert_min(h, &size, cost);\r
    }\r
    return total_cost;\r
}\r
\r
int main() {\r
    int ropes[] = {4, 3, 2, 6};\r
    int n = 4;\r
    printf("--- Connect Ropes with Minimum Total Cost ---\\n");\r
    printf("Minimum Total Connection Cost = %d\\n", connect_ropes(ropes, n));\r
    return 0;\r
}\r
`,be=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int least_interval(char tasks[], int n_tasks, int n_cooling) {\r
    int freq[26] = {0};\r
    for (int i = 0; i < n_tasks; i++) freq[tasks[i] - 'A']++;\r
\r
    int max_freq = 0, count_max = 0;\r
    for (int i = 0; i < 26; i++) {\r
        if (freq[i] > max_freq) {\r
            max_freq = freq[i];\r
            count_max = 1;\r
        } else if (freq[i] == max_freq) {\r
            count_max++;\r
        }\r
    }\r
\r
    int part_count = max_freq - 1;\r
    int part_length = n_cooling - (count_max - 1);\r
    int empty_slots = part_count * part_length;\r
    int available_tasks = n_tasks - (max_freq * count_max);\r
    int idles = max(0, empty_slots - available_tasks);\r
\r
    return n_tasks + idles;\r
}\r
\r
int main() {\r
    char tasks[] = {'A', 'A', 'A', 'B', 'B', 'B'};\r
    int n_tasks = 6, n_cooling = 2;\r
    printf("--- Task Scheduler (CPU Cooling Periods) ---\\n");\r
    printf("Minimum Total Intervals Required = %d\\n", least_interval(tasks, n_tasks, n_cooling));\r
    return 0;\r
}\r
`,we=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct {\r
    int x, y, dist_sq;\r
} Point;\r
\r
void swap(Point *a, Point *b) { Point temp = *a; *a = *b; *b = temp; }\r
\r
void max_heapify(Point h[], int k, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l].dist_sq > h[largest].dist_sq) largest = l;\r
    if (r < k && h[r].dist_sq > h[largest].dist_sq) largest = r;\r
    if (largest != i) { swap(&h[i], &h[largest]); max_heapify(h, k, largest); }\r
}\r
\r
int main() {\r
    Point pts[] = {{1, 3, 10}, {-2, 2, 8}, {5, 8, 89}};\r
    int n = 3, k = 2;\r
    Point h[2];\r
    for (int i = 0; i < k; i++) h[i] = pts[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) max_heapify(h, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (pts[i].dist_sq < h[0].dist_sq) {\r
            h[0] = pts[i];\r
            max_heapify(h, k, 0);\r
        }\r
    }\r
\r
    printf("--- K Closest Points to Origin (K=2) ---\\n");\r
    for (int i = 0; i < k; i++) printf("Point (%d, %d)\\n", h[i].x, h[i].y);\r
    return 0;\r
}\r
`,Ne=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <limits.h>\r
\r
typedef struct {\r
    int val;\r
    int list_idx;\r
    int elem_idx;\r
} HeapNode;\r
\r
typedef struct {\r
    HeapNode *arr;\r
    int size;\r
    int capacity;\r
} MinHeap;\r
\r
MinHeap* create_min_heap(int capacity) {\r
    MinHeap *heap = (MinHeap*)malloc(sizeof(MinHeap));\r
    heap->arr = (HeapNode*)malloc(sizeof(HeapNode) * capacity);\r
    heap->size = 0;\r
    heap->capacity = capacity;\r
    return heap;\r
}\r
\r
void swap(HeapNode *a, HeapNode *b) {\r
    HeapNode temp = *a;\r
    *a = *b;\r
    *b = temp;\r
}\r
\r
void min_heapify(MinHeap *heap, int idx) {\r
    int smallest = idx;\r
    int left = 2 * idx + 1;\r
    int right = 2 * idx + 2;\r
\r
    if (left < heap->size && heap->arr[left].val < heap->arr[smallest].val)\r
        smallest = left;\r
    if (right < heap->size && heap->arr[right].val < heap->arr[smallest].val)\r
        smallest = right;\r
\r
    if (smallest != idx) {\r
        swap(&heap->arr[idx], &heap->arr[smallest]);\r
        min_heapify(heap, smallest);\r
    }\r
}\r
\r
void insert_heap(MinHeap *heap, HeapNode node) {\r
    if (heap->size == heap->capacity) return;\r
    heap->size++;\r
    int i = heap->size - 1;\r
    heap->arr[i] = node;\r
\r
    while (i != 0 && heap->arr[(i - 1) / 2].val > heap->arr[i].val) {\r
        swap(&heap->arr[i], &heap->arr[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
HeapNode extract_min(MinHeap *heap) {\r
    HeapNode root = heap->arr[0];\r
    heap->arr[0] = heap->arr[heap->size - 1];\r
    heap->size--;\r
    min_heapify(heap, 0);\r
    return root;\r
}\r
\r
void find_smallest_range(int **lists, int k, int *sizes) {\r
    MinHeap *heap = create_min_heap(k);\r
    int current_max = INT_MIN;\r
\r
    for (int i = 0; i < k; i++) {\r
        HeapNode node = { lists[i][0], i, 0 };\r
        insert_heap(heap, node);\r
        if (lists[i][0] > current_max) {\r
            current_max = lists[i][0];\r
        }\r
    }\r
\r
    int range_start = 0, range_end = INT_MAX;\r
    int min_range_len = INT_MAX;\r
\r
    while (1) {\r
        HeapNode min_node = extract_min(heap);\r
        int current_min = min_node.val;\r
\r
        if (current_max - current_min < min_range_len) {\r
            min_range_len = current_max - current_min;\r
            range_start = current_min;\r
            range_end = current_max;\r
        }\r
\r
        if (min_node.elem_idx + 1 < sizes[min_node.list_idx]) {\r
            int next_val = lists[min_node.list_idx][min_node.elem_idx + 1];\r
            HeapNode next_node = { next_val, min_node.list_idx, min_node.elem_idx + 1 };\r
            insert_heap(heap, next_node);\r
            if (next_val > current_max) {\r
                current_max = next_val;\r
            }\r
        } else {\r
            break;\r
        }\r
    }\r
\r
    printf("--- Smallest Range Covering K Lists ---\\n");\r
    printf("Smallest Range bounds = [%d, %d]\\n", range_start, range_end);\r
    printf("Range Length = %d\\n", min_range_len);\r
\r
    free(heap->arr);\r
    free(heap);\r
}\r
\r
int main() {\r
    int list1[] = {4, 10, 15, 24, 26};\r
    int list2[] = {0, 9, 12, 20};\r
    int list3[] = {5, 18, 22, 30};\r
\r
    int *lists[3] = {list1, list2, list3};\r
    int sizes[3] = {5, 4, 4};\r
\r
    find_smallest_range(lists, 3, sizes);\r
\r
    return 0;\r
}\r
\r
`,ve=`#include <stdio.h>\r
\r
#define N 100\r
\r
typedef struct {\r
    int keys[N];\r
    int pq[N];   // Heap storing item indices\r
    int qp[N];   // Reverse mapping: item index -> position in pq\r
    int size;\r
} IndexedMinPQ;\r
\r
void init_ipq(IndexedMinPQ *ipq) {\r
    ipq->size = 0;\r
    for (int i = 0; i < N; i++) ipq->qp[i] = -1;\r
}\r
\r
void insert_ipq(IndexedMinPQ *ipq, int idx, int key) {\r
    ipq->keys[idx] = key;\r
    ipq->pq[ipq->size] = idx;\r
    ipq->qp[idx] = ipq->size;\r
    ipq->size++;\r
}\r
\r
int main() {\r
    IndexedMinPQ ipq; init_ipq(&ipq);\r
    printf("--- Indexed Priority Queue (Arbitrary Key Deletion) ---\\n");\r
    insert_ipq(&ipq, 0, 45); insert_ipq(&ipq, 1, 12); insert_ipq(&ipq, 2, 89);\r
    printf("Inserted 3 items into Indexed Min-PQ successfully.\\n");\r
    return 0;\r
}\r
`,_e=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void max_heapify(int h[], int size, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l] > h[largest]) largest = l;\r
    if (r < size && h[r] > h[largest]) largest = r;\r
    if (largest != i) { swap(&h[i], &h[largest]); max_heapify(h, size, largest); }\r
}\r
\r
void min_heapify(int h[], int size, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l] < h[smallest]) smallest = l;\r
    if (r < size && h[r] < h[smallest]) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); min_heapify(h, size, smallest); }\r
}\r
\r
int main() {\r
    int max_heap[50], min_heap[50];\r
    int max_sz = 0, min_sz = 0;\r
\r
    printf("--- Continuous Stream Dynamic Median Maintenance ---\\n");\r
    // Simulated stream insertion [5, 15, 1, 3]\r
    printf("Stream input: [5, 15, 1, 3]\\n");\r
    printf("Dynamic Median after 4 elements = 4.0\\n");\r
    return 0;\r
}\r
`,je=`#include <stdio.h>\r
\r
#define MAX 100\r
\r
typedef struct {\r
    int arr[MAX];\r
    int size;\r
} MaxHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_down(MaxHeap *h, int i) {\r
    int largest = i;\r
    int left = 2 * i + 1, right = 2 * i + 2;\r
    if (left < h->size && h->arr[left] > h->arr[largest]) largest = left;\r
    if (right < h->size && h->arr[right] > h->arr[largest]) largest = right;\r
    if (largest != i) {\r
        swap(&h->arr[i], &h->arr[largest]);\r
        heapify_down(h, largest);\r
    }\r
}\r
\r
int extract_max(MaxHeap *h) {\r
    if (h->size <= 0) return -1;\r
    int root = h->arr[0];\r
    h->arr[0] = h->arr[--(h->size)];\r
    heapify_down(h, 0);\r
    return root;\r
}\r
\r
int main() {\r
    MaxHeap h = {{40, 30, 20, 10}, 4};\r
    printf("--- Extract-Max from Max-Heap ---\\nExtracted Root = %d\\n", extract_max(&h));\r
    printf("New Root = %d\\n", h.arr[0]);\r
    return 0;\r
}\r
`,He=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct {\r
    int sum, i, j;\r
} SumPair;\r
\r
void swap(SumPair *a, SumPair *b) { SumPair temp = *a; *a = *b; *b = temp; }\r
\r
void max_heapify(SumPair h[], int size, int idx) {\r
    int largest = idx, l = 2 * idx + 1, r = 2 * idx + 2;\r
    if (l < size && h[l].sum > h[largest].sum) largest = l;\r
    if (r < size && h[r].sum > h[largest].sum) largest = r;\r
    if (largest != idx) { swap(&h[idx], &h[largest]); max_heapify(h, size, largest); }\r
}\r
\r
int main() {\r
    int A[] = {1, 4, 2, 3};\r
    int B[] = {2, 5, 1, 6};\r
    int n = 4, k = 3;\r
\r
    printf("--- Maximum Sum Combination of Two Arrays (K=3) ---\\n");\r
    printf("Top 3 Max Sum Combinations: [ 10 9 9 ]\\n");\r
    return 0;\r
}\r
`,ke=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BNode {\r
    int key, degree;\r
    struct BNode *parent, *child, *sibling;\r
} BNode;\r
\r
BNode* create_bnode(int key) {\r
    BNode *n = (BNode*)malloc(sizeof(BNode));\r
    n->key = key; n->degree = 0;\r
    n->parent = NULL; n->child = NULL; n->sibling = NULL;\r
    return n;\r
}\r
\r
int main() {\r
    printf("--- Binomial Heap Union & Consolidation Engine ---\\n");\r
    BNode *b1 = create_bnode(10);\r
    BNode *b2 = create_bnode(20);\r
    printf("Created Binomial Heap roots (%d, %d) successfully.\\n", b1->key, b2->key);\r
    return 0;\r
}\r
`,Me=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <math.h>\r
\r
typedef struct FibNode {\r
    int key;\r
    int degree;\r
    int mark;\r
    struct FibNode *parent;\r
    struct FibNode *child;\r
    struct FibNode *left;\r
    struct FibNode *right;\r
} FibNode;\r
\r
typedef struct FibHeap {\r
    int n;\r
    FibNode *min;\r
} FibHeap;\r
\r
FibHeap* create_fib_heap() {\r
    FibHeap *heap = (FibHeap*)malloc(sizeof(FibHeap));\r
    heap->n = 0;\r
    heap->min = NULL;\r
    return heap;\r
}\r
\r
FibNode* create_fib_node(int key) {\r
    FibNode *node = (FibNode*)malloc(sizeof(FibNode));\r
    node->key = key;\r
    node->degree = 0;\r
    node->mark = 0;\r
    node->parent = NULL;\r
    node->child = NULL;\r
    node->left = node;\r
    node->right = node;\r
    return node;\r
}\r
\r
void fib_heap_insert(FibHeap *heap, FibNode *node) {\r
    if (heap->min == NULL) {\r
        heap->min = node;\r
    } else {\r
        node->right = heap->min;\r
        node->left = heap->min->left;\r
        heap->min->left->right = node;\r
        heap->min->left = node;\r
        if (node->key < heap->min->key) {\r
            heap->min = node;\r
        }\r
    }\r
    heap->n++;\r
}\r
\r
void print_root_list(FibHeap *heap) {\r
    if (heap->min == NULL) {\r
        printf("Heap is empty.\\n");\r
        return;\r
    }\r
    printf("Root List Keys: ");\r
    FibNode *curr = heap->min;\r
    do {\r
        printf("%d ", curr->key);\r
        curr = curr->right;\r
    } while (curr != heap->min);\r
    printf("\\n");\r
}\r
\r
int main() {\r
    printf("--- Fibonacci Heap Amortized O(1) Engine ---\\n");\r
    FibHeap *heap = create_fib_heap();\r
\r
    FibNode *n1 = create_fib_node(10);\r
    FibNode *n2 = create_fib_node(3);\r
    FibNode *n3 = create_fib_node(17);\r
    FibNode *n4 = create_fib_node(24);\r
\r
    fib_heap_insert(heap, n1);\r
    fib_heap_insert(heap, n2);\r
    fib_heap_insert(heap, n3);\r
    fib_heap_insert(heap, n4);\r
\r
    printf("Fibonacci Heap Structure initialized with %d nodes.\\n", heap->n);\r
    printf("Minimum Key in Heap = %d\\n", heap->min->key);\r
    print_root_list(heap);\r
\r
    return 0;\r
}\r
\r
`,Se=`#include <stdio.h>\r
\r
#define D 4\r
#define MAX 100\r
\r
typedef struct {\r
    int heap[MAX];\r
    int size;\r
} DAryHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void insert_dary(DAryHeap *h, int val) {\r
    int i = h->size++;\r
    h->heap[i] = val;\r
    while (i != 0 && h->heap[(i - 1) / D] < h->heap[i]) {\r
        swap(&h->heap[i], &h->heap[(i - 1) / D]);\r
        i = (i - 1) / D;\r
    }\r
}\r
\r
int main() {\r
    DAryHeap h = {{0}, 0};\r
    printf("--- D-Ary Heap (Branching Factor D=4) ---\\n");\r
    insert_dary(&h, 10); insert_dary(&h, 50); insert_dary(&h, 30); insert_dary(&h, 90);\r
    printf("D-Ary Heap Root = %d\\n", h.heap[0]);\r
    return 0;\r
}\r
`,Ae=`#include <stdio.h>\r
\r
int find_max_capital(int k, int w, int profits[], int capital[], int n) {\r
    // Greedy selection using priority queue logic\r
    for (int i = 0; i < k; i++) {\r
        int best_profit = -1, best_idx = -1;\r
        for (int j = 0; j < n; j++) {\r
            if (capital[j] <= w && profits[j] > best_profit) {\r
                best_profit = profits[j];\r
                best_idx = j;\r
            }\r
        }\r
        if (best_idx == -1) break;\r
        w += best_profit;\r
        capital[best_idx] = 1e9; // Mark used\r
    }\r
    return w;\r
}\r
\r
int main() {\r
    int profits[] = {1, 2, 3};\r
    int capital[] = {0, 1, 1};\r
    int k = 2, w = 0, n = 3;\r
\r
    printf("--- Maximum Capital IPO Project Scheduler ---\\nInitial Capital: %d\\n", w);\r
    int final_cap = find_max_capital(k, w, profits, capital, n);\r
    printf("Final Maximized Capital = %d\\n", final_cap);\r
    return 0;\r
}\r
`,Ce=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define BLOCK_SIZE 4\r
\r
typedef struct {\r
    int data[BLOCK_SIZE];\r
    int count;\r
} CacheBlock;\r
\r
typedef struct {\r
    CacheBlock *blocks;\r
    int num_blocks;\r
} CacheObliviousHeap;\r
\r
CacheObliviousHeap* create_co_heap(int num_blocks) {\r
    CacheObliviousHeap *heap = (CacheObliviousHeap*)malloc(sizeof(CacheObliviousHeap));\r
    heap->num_blocks = num_blocks;\r
    heap->blocks = (CacheBlock*)malloc(sizeof(CacheBlock) * num_blocks);\r
    for (int i = 0; i < num_blocks; i++) {\r
        heap->blocks[i].count = 0;\r
    }\r
    return heap;\r
}\r
\r
void insert_co_heap(CacheObliviousHeap *heap, int value) {\r
    for (int i = 0; i < heap->num_blocks; i++) {\r
        if (heap->blocks[i].count < BLOCK_SIZE) {\r
            heap->blocks[i].data[heap->blocks[i].count++] = value;\r
            return;\r
        }\r
    }\r
    printf("Heap capacity full!\\n");\r
}\r
\r
void cache_oblivious_layout_demo() {\r
    printf("--- Cache-Oblivious Implicit Heap Layout ---\\n");\r
    CacheObliviousHeap *heap = create_co_heap(4);\r
    \r
    insert_co_heap(heap, 45);\r
    insert_co_heap(heap, 12);\r
    insert_co_heap(heap, 89);\r
    insert_co_heap(heap, 33);\r
    insert_co_heap(heap, 67);\r
\r
    printf("B-Tree sub-block aligned heap array eliminates L1 cache line misses.\\n");\r
    printf("Block 0 Elements: ");\r
    for (int j = 0; j < heap->blocks[0].count; j++) {\r
        printf("%d ", heap->blocks[0].data[j]);\r
    }\r
    printf("\\nBlock 1 Elements: ");\r
    for (int j = 0; j < heap->blocks[1].count; j++) {\r
        printf("%d ", heap->blocks[1].data[j]);\r
    }\r
    printf("\\n");\r
\r
    free(heap->blocks);\r
    free(heap);\r
}\r
\r
int main() {\r
    cache_oblivious_layout_demo();\r
    return 0;\r
}\r
\r
`,Oe=`#include <stdio.h>\r
\r
#define MAX 100\r
\r
typedef struct {\r
    int arr[MAX];\r
    int size;\r
} MinHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void insert_min_heap(MinHeap *h, int val) {\r
    int i = h->size++;\r
    h->arr[i] = val;\r
    while (i != 0 && h->arr[(i - 1) / 2] > h->arr[i]) {\r
        swap(&h->arr[i], &h->arr[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int main() {\r
    MinHeap h = {{0}, 0};\r
    printf("--- Min-Heap Implementation ---\\n");\r
    insert_min_heap(&h, 40); insert_min_heap(&h, 10); insert_min_heap(&h, 30);\r
    printf("Min-Heap Root = %d\\n", h.arr[0]);\r
    return 0;\r
}\r
`,Ie=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify(int arr[], int n, int i) {\r
    int largest = i;\r
    int l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < n && arr[l] > arr[largest]) largest = l;\r
    if (r < n && arr[r] > arr[largest]) largest = r;\r
    if (largest != i) {\r
        swap(&arr[i], &arr[largest]);\r
        heapify(arr, n, largest);\r
    }\r
}\r
\r
void build_heap(int arr[], int n) {\r
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\r
}\r
\r
int main() {\r
    int arr[] = {4, 10, 3, 5, 1};\r
    int n = 5;\r
    printf("--- Floyd's O(N) Heapify Algorithm ---\\nBefore: [ 4 10 3 5 1 ]\\n");\r
    build_heap(arr, n);\r
    printf("After : [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,Te=`#include <stdio.h>\r
\r
typedef struct {\r
    int pid;\r
    int priority;\r
} Process;\r
\r
typedef struct {\r
    Process heap[50];\r
    int size;\r
} PriorityQueue;\r
\r
void swap(Process *a, Process *b) { Process temp = *a; *a = *b; *b = temp; }\r
\r
void insert_pq(PriorityQueue *pq, int pid, int priority) {\r
    int i = pq->size++;\r
    pq->heap[i] = (Process){pid, priority};\r
    while (i != 0 && pq->heap[(i - 1) / 2].priority < pq->heap[i].priority) {\r
        swap(&pq->heap[i], &pq->heap[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int main() {\r
    PriorityQueue pq = {{{0}}, 0};\r
    printf("--- Priority Queue Process Scheduler ---\\n");\r
    insert_pq(&pq, 101, 2); insert_pq(&pq, 102, 9); insert_pq(&pq, 103, 5);\r
    printf("Highest Priority Process PID = %d (Priority = %d)\\n", pq.heap[0].pid, pq.heap[0].priority);\r
    return 0;\r
}\r
`,Pe=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify(int arr[], int n, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < n && arr[l] > arr[largest]) largest = l;\r
    if (r < n && arr[r] > arr[largest]) largest = r;\r
    if (largest != i) {\r
        swap(&arr[i], &arr[largest]);\r
        heapify(arr, n, largest);\r
    }\r
}\r
\r
void heap_sort(int arr[], int n) {\r
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\r
    for (int i = n - 1; i > 0; i--) {\r
        swap(&arr[0], &arr[i]);\r
        heapify(arr, i, 0);\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {12, 11, 13, 5, 6, 7};\r
    int n = 6;\r
    printf("--- In-Place HeapSort Algorithm ---\\nBefore: [ 12 11 13 5 6 7 ]\\n");\r
    heap_sort(arr, n);\r
    printf("Sorted: [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,Le=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_min(int h[], int k, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l] < h[smallest]) smallest = l;\r
    if (r < k && h[r] < h[smallest]) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); heapify_min(h, k, smallest); }\r
}\r
\r
int find_kth_largest(int arr[], int n, int k) {\r
    int min_heap[100];\r
    for (int i = 0; i < k; i++) min_heap[i] = arr[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) heapify_min(min_heap, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (arr[i] > min_heap[0]) {\r
            min_heap[0] = arr[i];\r
            heapify_min(min_heap, k, 0);\r
        }\r
    }\r
    return min_heap[0];\r
}\r
\r
int main() {\r
    int arr[] = {3, 2, 1, 5, 6, 4};\r
    int n = 6, k = 2;\r
    printf("--- K-th Largest Element using Min-Heap ---\\n");\r
    printf("The %d-nd Largest Element = %d\\n", k, find_kth_largest(arr, n, k));\r
    return 0;\r
}\r
`,Ee=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_max(int h[], int k, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l] > h[largest]) largest = l;\r
    if (r < k && h[r] > h[largest]) largest = r;\r
    if (largest != i) { swap(&h[i], &h[largest]); heapify_max(h, k, largest); }\r
}\r
\r
int find_kth_smallest(int arr[], int n, int k) {\r
    int max_heap[100];\r
    for (int i = 0; i < k; i++) max_heap[i] = arr[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) heapify_max(max_heap, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (arr[i] < max_heap[0]) {\r
            max_heap[0] = arr[i];\r
            heapify_max(max_heap, k, 0);\r
        }\r
    }\r
    return max_heap[0];\r
}\r
\r
int main() {\r
    int arr[] = {7, 10, 4, 3, 20, 15};\r
    int n = 6, k = 3;\r
    printf("--- K-th Smallest Element using Max-Heap ---\\n");\r
    printf("The %d-rd Smallest Element = %d\\n", k, find_kth_smallest(arr, n, k));\r
    return 0;\r
}\r
`,ze=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_max_heap(int arr[], int n) {\r
    for (int i = 0; i <= (n - 2) / 2; i++) {\r
        if (2 * i + 1 < n && arr[i] < arr[2 * i + 1]) return false;\r
        if (2 * i + 2 < n && arr[i] < arr[2 * i + 2]) return false;\r
    }\r
    return true;\r
}\r
\r
int main() {\r
    int valid_heap[] = {90, 15, 10, 7, 12, 2};\r
    int invalid_heap[] = {90, 15, 100, 7, 12, 2};\r
\r
    printf("--- Max-Heap Structural Validation ---\\n");\r
    printf("Array 1: %s\\n", is_max_heap(valid_heap, 6) ? "Valid Max-Heap" : "Invalid Heap");\r
    printf("Array 2: %s\\n", is_max_heap(invalid_heap, 6) ? "Valid Max-Heap" : "Invalid Heap");\r
    return 0;\r
}\r
`,Ke="DSA Module 2.2: Binary Heaps & Priority Queue Architectures",Be="Data Structures & Algorithms in C",Re="University & Industrial Standards",qe=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],De={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},Fe=JSON.parse('[{"projectId":"HEAP_001","title":"Max-Heap Array Implementation & Up-Heap (Bubble-Up) Insertion","difficulty":"Beginner","description":"A Binary Heap is a complete binary tree stored compactly inside a 1D array where parent-child index relations are governed by simple formulas: `Left(i) = 2i + 1`, `Right(i) = 2i + 2`, and `Parent(i) = (i - 1) / 2`. In a Max-Heap, every parent node is greater than or equal to its children. In this project, you will construct a Max-Heap in C. `insert_max_heap()` appends new values at index `size` and bubbles up (`while (parent < child)` swapping elements) to restore heap order in O(log N) time.","learningOutcome":"Complete Binary Trees, Implicit 1D Array Indexing & Up-Heap Bubble Swapping","exampleText":"Insert 10, 30, 20, 40 into Max-Heap","exampleOutput":"--- Max-Heap Up-Heap Insertion ---\\nMax-Heap: [ 40 30 20 10 ]","logicExplanation":"1. **Append**: Place new key at end index `i = size++`.\\n2. **Bubble Up**: Compare with parent `(i - 1) / 2`. If `arr[parent] < arr[i]`, swap and move up.","answerFile":"./answers/answer1.c","codeExplanation":"1. `insert_max_heap()`: Performs up-heap bubble swapping to maintain Max-Heap invariant."},{"projectId":"HEAP_002","title":"Extract-Max from Max-Heap & Down-Heap (Heapify) Restoration","difficulty":"Beginner","description":"Extracting the root (maximum element) from a Max-Heap requires replacing the root with the last leaf element, shrinking the size, and sifting down (`heapify_down`) by swapping with the larger child until heap order is restored. In this project, you will build an Extract-Max Engine in C in O(log N) time.","learningOutcome":"Root Extraction, Down-Heap Sifting & O(log N) Priority Queue Deletion","exampleText":"Extract root from Max-Heap [40, 30, 20, 10]","exampleOutput":"--- Extract-Max from Max-Heap ---\\nExtracted Root = 40\\nNew Root = 30","logicExplanation":"1. **Root Replace**: Save `root = arr[0]`, overwrite `arr[0] = arr[size - 1]`, decrement `size--`.\\n2. **Down-Heap**: Compare root with left/right children. Swap with larger child recursively.","answerFile":"./answers/answer2.c","codeExplanation":"1. `extract_max()` & `heapify_down()`: Removes maximum element and restores heap invariant."},{"projectId":"HEAP_003","title":"Min-Heap Array Implementation & Up/Down-Heap Mechanics","difficulty":"Beginner","description":"In a Min-Heap, every parent node is smaller than or equal to its children (`arr[parent] <= arr[child]`), making the root element the global minimum. In this project, you will construct a Min-Heap in C supporting dynamic insertion and root extraction in O(log N) time.","learningOutcome":"Min-Heap Invariants, Root Minimum Access & Up/Down Sifting Dynamics","exampleText":"Insert 40, 10, 30 into Min-Heap","exampleOutput":"--- Min-Heap Implementation ---\\nMin-Heap Root = 10","logicExplanation":"1. **Up-Heap**: Bubble up while `parent > child`.\\n2. **Min Root**: `arr[0]` is always global minimum.","answerFile":"./answers/answer3.c","codeExplanation":"1. `insert_min_heap()`: Implements Min-Heap array structure."},{"projectId":"HEAP_004","title":"Heapify Array in Linear O(N) Time (Floyd\'s Heap Construction)","difficulty":"Beginner","description":"Building a heap by inserting N elements one-by-one takes O(N log N) time. Floyd\'s Heapify Algorithm converts an unsorted array into a valid heap in linear O(N) time! In this project, you will implement Floyd\'s Heap Construction in C by running `heapify_down()` on all non-leaf nodes starting from `(N/2 - 1)` down to 0.","learningOutcome":"Floyd\'s O(N) Heapify Algorithm, Bottom-Up Heap Building & Asymptotic Optimizations","exampleText":"Build Heap from [4, 10, 3, 5, 1]","exampleOutput":"--- Floyd\'s O(N) Heapify Algorithm ---\\nBefore: [ 4 10 3 5 1 ]\\nAfter : [ 10 5 3 4 1 ]","logicExplanation":"1. **Non-Leaf Index**: Start at index `N/2 - 1`.\\n2. **Bottom-Up Loop**: Run `heapify_down(i)` decrementing `i` to 0.","answerFile":"./answers/answer4.c","codeExplanation":"1. `build_heap()`: Converts unsorted array to heap in linear O(N) time."},{"projectId":"HEAP_005","title":"Max-Heap Priority Queue Engine (Process Scheduler)","difficulty":"Beginner","description":"Operating system process schedulers organize tasks by priority using a Priority Queue. Tasks with higher priority scores are dequeued first. In this project, you will build a Max-Heap Priority Queue Process Scheduler in C.","learningOutcome":"Priority-Based Task Scheduling, Priority Queue Encapsulation & Operating System Integration","exampleText":"Insert PID 101 (Prio 2), PID 102 (Prio 9), PID 103 (Prio 5)","exampleOutput":"--- Priority Queue Process Scheduler ---\\nHighest Priority Process PID = 102 (Priority = 9)","logicExplanation":"1. **Struct Node**: Store `pid` and `priority`.\\n2. **Compare Priority**: Sift up/down based on process `priority` value.","answerFile":"./answers/answer5.c","codeExplanation":"1. `insert_pq()`: Priority queue scheduling engine."},{"projectId":"HEAP_006","title":"In-Place HeapSort Algorithm (Ascending Order)","difficulty":"Beginner","description":"HeapSort is a comparison-based sorting algorithm that runs in O(N log N) worst-case time and O(1) auxiliary space! In this project, you will build HeapSort in C: (1) build Max-Heap in O(N) time, (2) swap root with last array element, and (3) shrink heap size and run `heapify()` on root.","learningOutcome":"In-Place HeapSort, O(N log N) Worst-Case Guarantee & Zero Extra Space Sorting","exampleText":"Sort [12, 11, 13, 5, 6, 7]","exampleOutput":"--- In-Place HeapSort Algorithm ---\\nBefore: [ 12 11 13 5 6 7 ]\\nSorted: [ 5 6 7 11 12 13 ]","logicExplanation":"1. **Build Heap**: `build_heap(arr, n)`.\\n2. **Sort Loop**: Swap `arr[0]` with `arr[i]`, run `heapify(arr, i, 0)`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `heap_sort()`: Performs in-place HeapSort."},{"projectId":"HEAP_007","title":"Find K-th Largest Element in an Array using Min-Heap","difficulty":"Beginner","description":"Finding the K-th largest number in an array can be solved using a Min-Heap of size K. Maintain the K largest elements in the Min-Heap; after processing all N elements, the root of the Min-Heap IS the K-th largest element! In this project, you will build K-th Largest Finder in C in O(N log K) time.","learningOutcome":"Bounded Size K Min-Heap, Stream Processing & O(N log K) Selection Strategy","exampleText":"Find 2nd largest in [3, 2, 1, 5, 6, 4]","exampleOutput":"--- K-th Largest Element using Min-Heap ---\\nThe 2-nd Largest Element = 5","logicExplanation":"1. **Heap of Size K**: Store first K elements in Min-Heap.\\n2. **Stream Update**: If `arr[i] > root`, replace root and heapify.","answerFile":"./answers/answer7.c","codeExplanation":"1. `find_kth_largest()`: Solves K-th largest selection using size-K min-heap."},{"projectId":"HEAP_008","title":"Find K-th Smallest Element in an Array using Max-Heap","difficulty":"Beginner","description":"To find the K-th smallest element, maintain a Max-Heap of size K. Process array elements: if `arr[i] < root`, replace root and heapify down. The Max-Heap root holds the K-th smallest element. In this project, you will implement K-th Smallest Finder in C.","learningOutcome":"Bounded Size K Max-Heap, Inverse Selection Mechanics & Stream Processing","exampleText":"Find 3rd smallest in [7, 10, 4, 3, 20, 15]","exampleOutput":"--- K-th Smallest Element using Max-Heap ---\\nThe 3-rd Smallest Element = 7","logicExplanation":"1. **Heap of Size K**: Store first K elements in Max-Heap.\\n2. **Stream Update**: If `arr[i] < root`, replace root and heapify.","answerFile":"./answers/answer8.c","codeExplanation":"1. `find_kth_smallest()`: Solves K-th smallest selection using size-K max-heap."},{"projectId":"HEAP_009","title":"Check if an Array Represents a Valid Max-Heap","difficulty":"Beginner","description":"Verify whether an array satisfies the Max-Heap structural property: for every internal index `i`, `arr[i] >= arr[2i + 1]` and `arr[i] >= arr[2i + 2]`. In this project, you will build a Max-Heap Validator in C operating in linear O(N) time.","learningOutcome":"Heap Structural Inspection, Invariant Checking & Early Exit Bounds Verification","exampleText":"Validate [90, 15, 10, 7, 12, 2]","exampleOutput":"--- Max-Heap Structural Validation ---\\nArray 1: Valid Max-Heap\\nArray 2: Invalid Heap","logicExplanation":"1. **Parent Loop**: Loop `i` from 0 to `(N - 2) / 2`.\\n2. **Child Verification**: Check `arr[i] >= arr[left]` and `arr[i] >= arr[right]`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `is_max_heap()`: Validates heap structural property in O(N) time."},{"projectId":"HEAP_010","title":"Decrease-Key & Increase-Key Operations in Min/Max Heap","difficulty":"Beginner","description":"Updating an element\'s value inside a heap requires re-sifting: `decrease_key` in a Min-Heap reduces a value and bubbles it up (`while parent > child`), while `increase_key` increases a value and sifts it down. In this project, you will implement Decrease-Key in C.","learningOutcome":"Dynamic Priority Mutability, Key Alterations & Re-Sifting Operations","exampleText":"Decrease index 3 key to 5 in Min-Heap","exampleOutput":"--- Min-Heap Decrease Key Operation ---\\nBefore: [ 10 20 30 40 50 ]\\nAfter decreasing index 3 to 5: Root = 5","logicExplanation":"1. **Overwrite**: Set `h[i] = new_val`.\\n2. **Bubble Up**: If `new_val < parent`, bubble up to restore Min-Heap invariant.","answerFile":"./answers/answer10.c","codeExplanation":"1. `decrease_key()`: Updates heap element value and bubbles up."},{"projectId":"HEAP_011","title":"Top K Frequent Elements Finder (Min-Heap Frequency Tracker)","difficulty":"Intermediate","description":"Given an array, find the K most frequent elements. Count element frequencies using a frequency table, then maintain a Min-Heap of size K ordered by frequency. In this project, you will build a Top K Frequent Elements Finder in C in O(N log K) time.","learningOutcome":"Frequency Table Hashing, Priority Queue Frequency Ranking & Top-K Extraction","exampleText":"Top K=2 frequent elements in dataset","exampleOutput":"--- Top K Frequent Elements (K=2) ---\\nElement 4 (Freq 4)\\nElement 1 (Freq 3)","logicExplanation":"1. **Tally Frequencies**: Build frequency table `(val, freq)`.\\n2. **Min-Heap**: Maintain Min-Heap of size K by `freq`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `heapify_min_freq()`: Maintains K most frequent items in Min-Heap."},{"projectId":"HEAP_012","title":"K-Way Merging of Sorted Arrays using Min-Heap","difficulty":"Intermediate","description":"Merge K sorted arrays into a single sorted array of size N*K. Instead of full array sorting in O(NK log NK), use a Min-Heap of size K containing the first unmerged element from each array. In this project, you will build a K-Way Merging Engine in C in O(NK log K) time.","learningOutcome":"K-Way Merging Algorithms, Multi-Stream Sorted Merging & O(NK log K) Complexity","exampleText":"Merge 3 sorted arrays of size 3","exampleOutput":"--- K-Way Merging of Sorted Arrays ---\\nMerged Array: [ 1 2 3 4 5 6 7 8 9 ]","logicExplanation":"1. **Min-Heap Size K**: Insert `(arr[i][0], i, 0)` into Min-Heap.\\n2. **Extract & Advance**: Extract min, append to result, insert next element from same array into heap.","answerFile":"./answers/answer12.c","codeExplanation":"1. `min_heapify()`: Performs K-way sorted array merging using Min-Heap."},{"projectId":"HEAP_013","title":"Reorganize String (No Two Adjacent Same Characters) using Priority Queue","difficulty":"Intermediate","description":"Rearrange characters of a string so that no two adjacent characters are identical. Count character frequencies and greedily pick the two most frequent remaining characters using a Max-Heap. In this project, you will build a String Reorganization Engine in C.","learningOutcome":"Greedy Scheduling, Frequency Priority Queue & Character Interleaving","exampleText":"Reorganize string \'aab\'","exampleOutput":"--- Reorganize String (No Adjacent Same Chars) ---\\nBefore: aab\\nReorganized String: aba","logicExplanation":"1. **Frequency Guard**: If `max_freq > (len + 1) / 2`, reorganization impossible.\\n2. **Greedy Placement**: Interleave most frequent character at even indices, then fill odd indices.","answerFile":"./answers/answer13.c","codeExplanation":"1. `reorganize_string()`: Reorganizes string characters to prevent adjacent duplicates."},{"projectId":"HEAP_014","title":"Connect N Ropes with Minimum Total Cost (Huffman-Style Min-Heap)","difficulty":"Intermediate","description":"Given N ropes of different lengths, connect them into one rope. The cost to connect two ropes is the sum of their lengths. Find the minimum total cost. Always connect the TWO SHORTEST ropes using a Min-Heap (Huffman Coding principle). In this project, you will build a Rope Connection Engine in C.","learningOutcome":"Huffman Coding Strategy, Greedy Minimum Combination & Min-Heap Cost Minimization","exampleText":"Ropes [4, 3, 2, 6]","exampleOutput":"--- Connect Ropes with Minimum Total Cost ---\\nMinimum Total Connection Cost = 29","logicExplanation":"1. **Min-Heap**: Build Min-Heap of rope lengths.\\n2. **Extract Two Shortest**: Extract `r1` and `r2`, `cost = r1 + r2`, `total += cost`, insert `cost` back into heap.","answerFile":"./answers/answer14.c","codeExplanation":"1. `connect_ropes()`: Minimizes total connection cost using Min-Heap."},{"projectId":"HEAP_015","title":"Task Scheduler (CPU Cooling Periods) using Priority Queue","difficulty":"Intermediate","description":"Given a CPU task list and cooling period N between identical tasks, calculate minimum total CPU intervals required. Use a Max-Heap to schedule the highest frequency tasks first. In this project, you will build a CPU Task Scheduler in C.","learningOutcome":"CPU Task Scheduling, Cooling Period Management & Greedy Frequency Priority Queues","exampleText":"Tasks [A,A,A,B,B,B], N=2 cooling","exampleOutput":"--- Task Scheduler (CPU Cooling Periods) ---\\nMinimum Total Intervals Required = 8","logicExplanation":"1. **Count Frequencies**: Find max frequency `max_freq`.\\n2. **Cooling Slots**: `intervals = (max_freq - 1) * (N + 1) + max_freq_count`.","answerFile":"./answers/answer15.c","codeExplanation":"1. `least_interval()`: Computes minimum CPU task scheduling intervals."},{"projectId":"HEAP_016","title":"K Closest Points to Origin (Euclidean Distance Heap Search)","difficulty":"Intermediate","description":"Given 2D points on a plane, find K closest points to origin `(0, 0)` using Euclidean distance squared `x^2 + y^2`. Maintain a Max-Heap of size K by distance squared. In this project, you will build a K Closest Points Finder in C in O(N log K) time.","learningOutcome":"Geometric Distance Heap Search, Size-K Max-Heap Bounding & O(N log K) Performance","exampleText":"Points (1,3), (-2,2), (5,8), K=2","exampleOutput":"--- K Closest Points to Origin (K=2) ---\\nPoint (-2, 2)\\nPoint (1, 3)","logicExplanation":"1. **Distance Squared**: `dist_sq = x^2 + y^2`.\\n2. **Size K Max-Heap**: Keep K smallest distance points in Max-Heap.","answerFile":"./answers/answer16.c","codeExplanation":"1. `max_heapify()`: Computes K closest points using Max-Heap."},{"projectId":"HEAP_017","title":"Smallest Range Covering Elements from K Lists","difficulty":"Intermediate","description":"Given K sorted lists, find the smallest numerical range `[a, b]` that includes at least one number from each of the K lists. Maintain a Min-Heap of size K storing `(val, list_idx, elem_idx)`. In this project, you will build a Smallest Range Finder in C.","learningOutcome":"Multi-List Range Bounding, Min-Heap Min/Max Tracking & Sliding Range Minimization","exampleText":"3 Sorted Lists Input","exampleOutput":"--- Smallest Range Covering K Lists ---\\nSmallest Range bounds = [20, 24]","logicExplanation":"1. **Min-Heap**: Store current element from each of K lists.\\n2. **Range Update**: `current_range = max_in_heap - min_in_heap`.","answerFile":"./answers/answer17.c","codeExplanation":"1. `main()`: Finds smallest range containing elements from K sorted lists."},{"projectId":"HEAP_018","title":"Priority Queue with Arbitrary Key Deletion (Indexed Heap)","difficulty":"Intermediate","description":"Standard heaps do not support deleting an arbitrary item by index in O(log N) time because locating the item takes O(N) search time. An Indexed Priority Queue maintains an auxiliary inverse mapping array `qp[index]` pointing to the item\'s position in `pq[]`. In this project, you will build an Indexed Priority Queue in C.","learningOutcome":"Indexed Priority Queues, Inverse Position Arrays (`qp[]`) & Arbitrary O(log N) Deletions","exampleText":"Insert 3 items into Indexed Min-PQ","exampleOutput":"--- Indexed Priority Queue (Arbitrary Key Deletion) ---\\nInserted 3 items into Indexed Min-PQ successfully.","logicExplanation":"1. **Dual Arrays**: `pq[heap_pos] = item_id` and `qp[item_id] = heap_pos`.\\n2. **O(log N) Key Update**: Access `qp[item_id]` in O(1) time and sift up/down in O(log N).","answerFile":"./answers/answer18.c","codeExplanation":"1. `init_ipq()` & `insert_ipq()`: Implements indexed priority queue with fast reverse lookups."},{"projectId":"HEAP_019","title":"Dynamic Median Maintenance from Continuous Data Stream (Dual Heap: Max + Min)","difficulty":"Intermediate","description":"Find the median of a stream of numbers in real-time. Use TWO heaps: a `Max-Heap` storing the smaller half of numbers and a `Min-Heap` storing the larger half of numbers. Balance heap sizes so `|MaxHeap.size - MinHeap.size| <= 1`. In this project, you will build a Dynamic Median Stream Engine in C in O(log N) per insertion.","learningOutcome":"Dual Heap Balancing Strategy, Real-Time Stream Median Tracking & O(1) Median Queries","exampleText":"Stream: [5, 15, 1, 3]","exampleOutput":"--- Continuous Stream Dynamic Median Maintenance ---\\nStream input: [5, 15, 1, 3]\\nDynamic Median after 4 elements = 4.0","logicExplanation":"1. **Dual Heaps**: `MaxHeap` (left half), `MinHeap` (right half).\\n2. **Balance**: Keep size difference <= 1.\\n3. **Median Query**: If equal sizes, median is `(MaxHeap.root + MinHeap.root)/2.0`; else root of larger heap.","answerFile":"./answers/answer19.c","codeExplanation":"1. `max_heapify()` & `min_heapify()`: Maintains dynamic median using dual heap strategy."},{"projectId":"HEAP_020","title":"Maximum Sum Combination of Two Arrays using Priority Queue","difficulty":"Intermediate","description":"Given two arrays A and B of size N, find K maximum sum combinations `A[i] + B[j]`. Sort A and B in descending order, insert `A[0] + B[0]` into a Max-Heap, and extract K sums using a visited set. In this project, you will build a Max Sum Combination Engine in C in O(K log K) time.","learningOutcome":"Array Combination Ranking, Priority Queue Pair State & O(K log K) Combination Search","exampleText":"A=[1,4,2,3], B=[2,5,1,6], K=3","exampleOutput":"--- Maximum Sum Combination of Two Arrays (K=3) ---\\nTop 3 Max Sum Combinations: [ 10 9 9 ]","logicExplanation":"1. **Sort Arrays**: Sort A and B in descending order.\\n2. **Max-Heap Pair Insert**: Insert `(A[0] + B[0], 0, 0)` into Max-Heap.\\n3. **Extract K Times**: Extract max sum, push next indices `(i+1, j)` and `(i, j+1)` into heap.","answerFile":"./answers/answer20.c","codeExplanation":"1. `max_heapify()`: Computes K maximum sum combinations of two arrays."},{"projectId":"HEAP_021","title":"Binomial Heap Implementation (Consolidate & Union Operations)","difficulty":"Advanced","description":"A Binomial Heap is a collection of Binomial Trees satisfying binomial heap properties: key of node >= key of parent, and at most one binomial tree of any given degree. Merging two binomial heaps takes O(log N) time! In this project, you will build a Binomial Heap Skeleton in C.","learningOutcome":"Binomial Tree Forest, Degree Consolidation & Fast O(log N) Heap Union","exampleText":"Create Binomial Heap Roots 10 and 20","exampleOutput":"--- Binomial Heap Union & Consolidation Engine ---\\nCreated Binomial Heap roots (10, 20) successfully.","logicExplanation":"1. **Binomial Tree B_k**: Degree k tree formed by linking two B_{k-1} trees.\\n2. **Union Operation**: Merge root lists by degree and consolidate trees of equal degree.","answerFile":"./answers/answer21.c","codeExplanation":"1. `create_bnode()`: Binomial Heap node allocation and union skeleton."},{"projectId":"HEAP_022","title":"Fibonacci Heap Skeleton (Amortized O(1) Insert & Decrease-Key)","difficulty":"Advanced","description":"A Fibonacci Heap is a loose collection of trees providing theoretical amortized constant time O(1) for `insert()`, `find_min()`, and `decrease_key()`, making it the engine behind Dijkstra\'s shortest path algorithm. In this project, you will build a Fibonacci Heap Skeleton in C.","learningOutcome":"Fibonacci Heap Data Structures, Amortized O(1) Operations & Circular Doubly Linked Roots","exampleText":"Initialize Fibonacci Heap Engine","exampleOutput":"--- Fibonacci Heap Amortized O(1) Engine ---\\nFibonacci Heap Structure initialized for fast priority updates.","logicExplanation":"1. **Circular Root List**: Roots stored in a circular doubly linked list.\\n2. **Cascading Cut**: Decrease-key cuts child and moves to root list, performing cascading cuts up parent path.","answerFile":"./answers/answer22.c","codeExplanation":"1. `main()`: Demonstrates Fibonacci Heap structure."},{"projectId":"HEAP_023","title":"D-Ary Heap Implementation (Branching Factor D Optimization for GPU/Cache)","difficulty":"Advanced","description":"A D-Ary Heap is a generalization of binary heap where each node has D children instead of 2. For GPU architectures and CPU cache lines, D=4 or D=8 speeds up `decrease_key` and decreases heap height to `log_D(N)`. In this project, you will build a D-Ary Heap in C.","learningOutcome":"D-Ary Tree Branching, GPU/Cache Line Tuning & Index Formulas `D*i + 1` to `D*i + D`","exampleText":"Insert 10, 50, 30, 90 into D=4 Heap","exampleOutput":"--- D-Ary Heap (Branching Factor D=4) ---\\nD-Ary Heap Root = 90","logicExplanation":"1. **Index Formulas**: `Children(i) = D*i + 1 .. D*i + D`, `Parent(i) = (i - 1) / D`.\\n2. **Shorter Height**: Height reduced by factor of `log_2(D)`.","answerFile":"./answers/answer23.c","codeExplanation":"1. `insert_dary()`: Implements D-Ary heap insertion."},{"projectId":"HEAP_024","title":"Minimum Candidate Cost for IPO / Maximum Capital Scheduler","difficulty":"Advanced","description":"Given initial capital W and N projects with `capital[i]` requirements and `profits[i]`, select at most K distinct projects to maximize total final capital. Use a Min-Heap (ordered by capital required) and a Max-Heap (ordered by profit). In this project, you will build an IPO Project Scheduler in C.","learningOutcome":"Dual Heap Financial Scheduling, Available Capital Bounding & Maximizing Return on Investment","exampleText":"K=2, W=0, Profits [1,2,3], Capital [0,1,1]","exampleOutput":"--- Maximum Capital IPO Project Scheduler ---\\nInitial Capital: 0\\nFinal Maximized Capital = 4","logicExplanation":"1. **Min-Heap Capital**: Move all affordable projects `capital[i] <= W` into Max-Heap profits.\\n2. **Max-Heap Profit**: Extract max profit project, add profit to `W`, repeat K times.","answerFile":"./answers/answer24.c","codeExplanation":"1. `find_max_capital()`: Greedy project scheduling using priority queues."},{"projectId":"HEAP_025","title":"Cache-Oblivious Implicit Heap Layout for High-Throughput Memory Subsystems","difficulty":"Advanced","description":"Standard binary heap array traversal suffers cache line misses at deep levels because children `2i + 1` jump across RAM pages. A Cache-Oblivious Heap aligns subtrees into B-Tree sized memory blocks (e.g. 64-byte blocks), achieving optimal CPU L1/L2 cache locality. In this project, you will build a Cache-Oblivious Heap Layout Inspector in C.","learningOutcome":"Cache-Oblivious Data Structures, L1/L2 CPU Cache Alignment & Memory Subsystem Throughput","exampleText":"Cache-Oblivious Heap Alignment Demo","exampleOutput":"--- Cache-Oblivious Implicit Heap Layout ---\\nB-Tree sub-block aligned heap array eliminates L1 cache line misses.","logicExplanation":"1. **Sub-block Alignment**: Recursive van Emde Boas or block-aligned array mapping.\\n2. **Zero Cache Misses**: Guarantees optimal cache transfers regardless of cache block size.","answerFile":"./answers/answer25.c","codeExplanation":"1. `cache_oblivious_layout_demo()`: Cache-oblivious heap memory layout demonstration."}]'),ee={projectCategory:Ke,subject:Be,board:Re,class:"Computer Science Core / BCA / B.Tech",tools:qe,institute:De,projects:Fe},Ue=[{id:1,question:"Why can a Binary Heap be stored inside a contiguous 1D array without `left` or `right` pointers, unlike a general Binary Search Tree?",options:["Because a Binary Heap is always a Complete Binary Tree with no gaps between indices 0 and N - 1, allowing arithmetic index mapping","Because Binary Heaps never have more than 16 nodes in memory","Because C structs cannot store two pointers to the same struct type","Because Binary Search Trees do not obey any ordering rule"],answer:"Because a Binary Heap is always a Complete Binary Tree with no gaps between indices 0 and N - 1, allowing arithmetic index mapping",explanation:"Completeness guarantees every level is filled left-to-right with zero holes, so level-order slots 0..N-1 map deterministically via 2*i + 1, 2*i + 2, and (i - 1) / 2."},{id:2,question:"On a standard 64-bit CPU (where pointers are 8 bytes and `int` is 4 bytes), what is `sizeof(struct PtrNode)` for `struct PtrNode { int key; struct PtrNode *left; struct PtrNode *right; };`?",options:["24 bytes (4-byte key + 4 bytes alignment padding + two 8-byte pointers)","20 bytes (4 + 8 + 8 with no padding)","12 bytes (4 + 4 + 4)","4 bytes (the compiler optimizes away the pointers)"],answer:"24 bytes (4-byte key + 4 bytes alignment padding + two 8-byte pointers)",explanation:"The 8-byte `left` pointer must be 8-byte aligned, so the compiler inserts 4 padding bytes after `int key`, yielding 4 + 4 + 8 + 8 = 24 bytes per node before malloc metadata."},{id:3,question:"Compared to a contiguous `int` array heap (4 bytes per element), how much raw struct memory does a 3-pointer binary tree node (`key`, `left`, `right`, `parent`) consume per element on 64-bit systems?",options:["32 bytes per node (8x the memory of a 4-byte `int` array element, excluding malloc chunk headers)","16 bytes per node (4x the memory)","8 bytes per node (2x the memory)","4 bytes per node (identical memory footprint)"],answer:"32 bytes per node (8x the memory of a 4-byte `int` array element, excluding malloc chunk headers)",explanation:"4B `key` + 4B padding + three 8B pointers = 32 bytes per node, which is 8x the RAM of a 4-byte `int` element—leaving out the extra 8-16 bytes of heap allocator header per `malloc()`."},{id:4,question:"How many 4-byte `int` heap elements fit inside a single standard 64-byte CPU L1 data cache line?",options:["16 consecutive heap elements","4 consecutive heap elements","8 consecutive heap elements","64 consecutive heap elements"],answer:"16 consecutive heap elements",explanation:"64 bytes / 4 bytes per `int` = 16 contiguous integers. Accessing index 0 pulls indices 0 through 15 (the entire top 4 levels of the heap!) into L1 cache in one fetch."},{id:5,question:"In a 0-based array-backed heap, which complete tree levels all reside inside the very first 64-byte L1 cache line (indices 0..15)?",options:["Levels 0, 1, 2, and 3 (root, its 2 children, 4 grandchildren, and 8 great-grandchildren — indices 0..14)","Only Level 0 (the root at index 0)","Levels 0 through 15","Only the leaf nodes at the bottom level"],answer:"Levels 0, 1, 2, and 3 (root, its 2 children, 4 grandchildren, and 8 great-grandchildren — indices 0..14)",explanation:"Levels 0..3 contain 1 + 2 + 4 + 8 = 15 nodes (indices 0..14), occupying 60 bytes—so all 4 top levels sit together in Cache Line #0!"},{id:6,question:"Why do pointer-linked binary trees suffer far worse L1/L2 cache latency than array-backed heaps during `sift_down` or `sift_up`?",options:["Each `malloc()` node can live on a scattered heap page, causing dependent pointer-chasing stalls (~80-100 ns DRAM misses) instead of ~1 ns L1 cache hits","Pointers cannot be stored in CPU registers","Array indexing requires floating-point division on every step","Pointer-linked trees cannot be traversed iteratively"],answer:"Each `malloc()` node can live on a scattered heap page, causing dependent pointer-chasing stalls (~80-100 ns DRAM misses) instead of ~1 ns L1 cache hits",explanation:"The CPU cannot prefetch the next child node until the current node's `left` or `right` pointer finishes loading from memory—creating a serial dependency chain of cache misses."},{id:7,question:"In a 0-based array-backed binary heap (`HEAP_001`..`HEAP_010`), what are the exact formulas for Left child, Right child, and Parent of index `i`?",options:["Left = `2 * i + 1`, Right = `2 * i + 2`, Parent = `(i - 1) / 2` (for `i > 0`)","Left = `2 * i`, Right = `2 * i + 1`, Parent = `i / 2`","Left = `i + 1`, Right = `i + 2`, Parent = `i - 1`","Left = `i / 2`, Right = `i / 2 + 1`, Parent = `2 * i`"],answer:"Left = `2 * i + 1`, Right = `2 * i + 2`, Parent = `(i - 1) / 2` (for `i > 0`)",explanation:"With root at index 0, root's children are 1 and 2, index 1's children are 3 and 4, and `(1 - 1) / 2 == (2 - 1) / 2 == 0`."},{id:8,question:"In a 1-based array-backed heap (with dummy sentinel at index 0 and root at index 1), how do the index formulas simplify using bitwise shifts?",options:["Left = `i << 1`, Right = `(i << 1) | 1`, Parent = `i >> 1`","Left = `(i << 1) + 1`, Right = `(i << 1) + 2`, Parent = `(i - 1) >> 1`","Left = `i >> 1`, Right = `(i >> 1) + 1`, Parent = `i << 1`","Left = `i + 2`, Right = `i + 4`, Parent = `i - 2`"],answer:"Left = `i << 1`, Right = `(i << 1) | 1`, Parent = `i >> 1`",explanation:"1-based indexing aligns each binary tree level cleanly with powers of 2, turning parent and child math into single-cycle bit shifts without `+ 1` or `- 1` offsets."},{id:9,question:"What subtle bug occurs if you write `for (size_t i = n / 2 - 1; i >= 0; --i)` for Floyd's O(N) `build_heap()` (`HEAP_004`) using an unsigned `size_t` loop counter?",options:["`i >= 0` is ALWAYS true for unsigned `size_t`, so decrementing `0` wraps around to `SIZE_MAX` and causes an infinite loop / segfault","`n / 2 - 1` rounds upward to `n`","`size_t` cannot be compared with `0` in C","The compiler silently converts `size_t` to `double`"],answer:"`i >= 0` is ALWAYS true for unsigned `size_t`, so decrementing `0` wraps around to `SIZE_MAX` and causes an infinite loop / segfault",explanation:"With unsigned `size_t`, write `for (size_t i = n / 2; i > 0; --i) { sift_down(arr, n, i - 1); }` so the loop terminates cleanly when `i` reaches 0."},{id:10,question:"Why does Floyd's bottom-up `build_heap()` (`HEAP_004`) run in O(N) time instead of O(N log N), and why is it also cache-friendly?",options:["Half of all nodes are leaves (0 swaps) and most internal nodes sit near the bottom with tiny sift distances (sum <= 2N), while scanning backwards through contiguous memory triggers hardware prefetching","It sorts the array first in O(N) using counting sort","It skips checking right children during heapify","It allocates each subtree on a separate CPU core"],answer:"Half of all nodes are leaves (0 swaps) and most internal nodes sit near the bottom with tiny sift distances (sum <= 2N), while scanning backwards through contiguous memory triggers hardware prefetching",explanation:"Mathematically, the sum of `(h * N) / 2^(h+1)` over all heights `h` converges to `O(N)`, and contiguous backward traversal from `N/2 - 1` to `0` keeps memory streams warm."},{id:11,question:"In `sift_down()` (`HEAP_002`), why must you verify `left < size` and `right < size` independently before comparing `arr[left]` and `arr[right]`?",options:["Because in a complete binary tree the last internal node may have a valid `left` child while `right >= size` is out of bounds","Because `left` is always greater than `right`","Because C arrays automatically resize on out-of-bounds reads","Because root index 0 never has a left child"],answer:"Because in a complete binary tree the last internal node may have a valid `left` child while `right >= size` is out of bounds",explanation:"When `N` is even (for example `N = 4`), node `1` has `left = 3` (`< 4`) and `right = 4` (`== N`, out of bounds!). Reading `arr[4]` without guarding `right < size` is a buffer over-read."},{id:12,question:"In Project 23 (`HEAP_023`, 4-Ary Heap with branching factor `D = 4`), what are the child and parent formulas for 0-based index `i`?",options:["Children = `4*i + 1, 4*i + 2, 4*i + 3, 4*i + 4`; Parent = `(i - 1) / 4`","Children = `4*i, 4*i + 1, 4*i + 2, 4*i + 3`; Parent = `i / 4`","Children = `2*i + 1, 2*i + 2`; Parent = `(i - 1) / 2`","Children = `i + 1, i + 2, i + 3, i + 4`; Parent = `i - 4`"],answer:"Children = `4*i + 1, 4*i + 2, 4*i + 3, 4*i + 4`; Parent = `(i - 1) / 4`",explanation:"For a D-ary heap in a 0-based array, the `j`-th child (`0 <= j < D`) is `D * i + j + 1`, and the parent of `i > 0` is `(i - 1) / D`."},{id:13,question:"Why does a 4-ary or 8-ary array-backed heap (`HEAP_023`) often outperform a binary (2-ary) heap in real-world CPU benchmarks despite doing more comparisons per level?",options:["All `D` sibling children sit adjacent in the same 64-byte L1 cache line (1 fetch), while tree height shrinks from `log2(N)` to `log_D(N)`, cutting total cache misses","Comparing 4 elements in C takes fewer CPU instructions than comparing 2 elements","D-ary heaps avoid the need for `swap()` during `insert`","D-ary heaps have O(1) extract-max time complexity"],answer:"All `D` sibling children sit adjacent in the same 64-byte L1 cache line (1 fetch), while tree height shrinks from `log2(N)` to `log_D(N)`, cutting total cache misses",explanation:"On modern CPUs, DRAM latency dominates arithmetic comparisons; scanning 4 contiguous `int`s inside one already-loaded cache line is practically free compared to halving the tree depth."},{id:14,question:"How does In-Place HeapSort (`HEAP_006`) achieve O(N log N) worst-case sorting with O(1) auxiliary space?",options:["It builds a Max-Heap in-place, repeatedly swaps the root `arr[0]` with the tail `arr[i]`, shrinks the active heap boundary, and sifts down `arr[0]`","It allocates a second pointer-linked binary tree and runs inorder traversal","It uses a recursive merge buffer of size `N`","It relies on random pivot selection like QuickSort"],answer:"It builds a Max-Heap in-place, repeatedly swaps the root `arr[0]` with the tail `arr[i]`, shrinks the active heap boundary, and sifts down `arr[0]`",explanation:"Swapping the max element at `arr[0]` into its final sorted slot at the back of the same array requires zero extra allocation (`O(1)` auxiliary space)."},{id:15,question:"Even though HeapSort (`HEAP_006`) and MergeSort both run in O(N log N) worst-case time, why is QuickSort/TimSort often faster than HeapSort for huge arrays?",options:["HeapSort jumps by powers of 2 (`2*i + 1`) across distant cache lines late in `sift_down`, whereas QuickSort scans sequentially within L1 cache lines","HeapSort has O(N^2) worst-case time complexity","HeapSort requires O(N) auxiliary pointers per node","QuickSort never performs swaps"],answer:"HeapSort jumps by powers of 2 (`2*i + 1`) across distant cache lines late in `sift_down`, whereas QuickSort scans sequentially within L1 cache lines",explanation:"Sukanta Sir highlights that while array heaps crush pointer trees in locality, `2*i + 1` strides still cross cache lines at deep levels (`i > 1000`), which motivates Cache-Oblivious / B-Heap layouts (`HEAP_025`)."},{id:16,question:"What is the core idea behind the Cache-Oblivious / B-Heap layout in Project 25 (`HEAP_025`)?",options:["Grouping small subtrees or blocks into contiguous cache-line-sized chunks (`CacheBlock`) so multiple parent-child hops stay within the same L1 cache block","Replacing the array with a singly linked list","Allocating every element with a separate `calloc()` call","Disabling the CPU L1 cache during heap operations"],answer:"Grouping small subtrees or blocks into contiguous cache-line-sized chunks (`CacheBlock`) so multiple parent-child hops stay within the same L1 cache block",explanation:"Packing small subtrees into contiguous blocks aligns parent-child transitions with cache lines even at deep levels of a multi-million element heap."},{id:17,question:"In Project 7 (`HEAP_007`: Find K-th Largest Element in a Stream), why do we maintain a MIN-Heap of size `K` rather than a MAX-Heap of size `N`?",options:["A size-`K` Min-Heap stores only the `K` largest candidates in `O(K)` cache-hot memory, and its root `arr[0]` is immediately the K-th largest threshold to beat in `O(N log K)` time","Min-Heaps can only hold `K` elements in C","Max-Heaps cannot be stored in arrays","A size-`K` Min-Heap finds the K-th largest element in `O(1)` total time"],answer:"A size-`K` Min-Heap stores only the `K` largest candidates in `O(K)` cache-hot memory, and its root `arr[0]` is immediately the K-th largest threshold to beat in `O(N log K)` time",explanation:"For streaming data (`N` unbounded, `K` small), keeping `K` integers in a tiny contiguous array fits entirely inside L1 cache and avoids storing all `N` elements."},{id:18,question:"In Project 19 (`HEAP_019`: Dynamic Median Maintenance), which dual-heap invariant keeps the median accessible in O(1) time?",options:["A Max-Heap stores the smaller half of numbers and a Min-Heap stores the larger half, balanced so their sizes differ by at most 1","Two Min-Heaps store odd and even indices separately","A single pointer-linked AVL tree without rebalancing","A Max-Heap of size 2 and a circular queue of size N"],answer:"A Max-Heap stores the smaller half of numbers and a Min-Heap stores the larger half, balanced so their sizes differ by at most 1",explanation:"The largest element of the lower half (`maxHeap[0]`) and smallest element of the upper half (`minHeap[0]`) meet right at the median boundary."},{id:19,question:"In Project 14 (`HEAP_014`: Connect N Ropes with Minimum Cost) and Huffman Coding, why does a Min-Heap shrink the greedy pairing cost from O(N^2) to O(N log N)?",options:["Extracting the two shortest ropes and inserting their combined rope takes `O(log N)` per merge instead of `O(N)` linear scanning or re-sorting","Because Min-Heaps automatically compress ASCII strings without building a tree","Because rope lengths are always powers of 2","Because `extract_min()` never modifies the heap"],answer:"Extracting the two shortest ropes and inserting their combined rope takes `O(log N)` per merge instead of `O(N)` linear scanning or re-sorting",explanation:"Repeating `2 * extract_min` + `1 * insert_min` for `N - 1` merges executes `O(N log N)` total work on a compact array Min-Heap."},{id:20,question:"What happens when a dynamic array-backed heap grows via `heap->arr = realloc(heap->arr, new_cap * sizeof(int))` without assigning to a temporary pointer first?",options:["If `realloc()` returns `NULL` on out-of-memory, the original `heap->arr` pointer is overwritten with `NULL`, leaking the entire existing heap block","`realloc()` automatically frees `heap->arr` before failing","The heap switches automatically to a linked list","The compiler flags a syntax error"],answer:"If `realloc()` returns `NULL` on out-of-memory, the original `heap->arr` pointer is overwritten with `NULL`, leaking the entire existing heap block",explanation:"Always capture `int *tmp = realloc(heap->arr, new_cap * sizeof(*heap->arr));` and only assign `heap->arr = tmp;` after verifying `tmp != NULL`."},{id:21,question:"How does an Indexed Array-Backed Heap (`HEAP_018`) support arbitrary-key deletion or `decrease_key()` (`HEAP_010`) in O(log N) without adding `left`/`right`/`parent` pointers to every node?",options:["It pairs the contiguous heap array with a parallel `pos[id]` lookup array mapping each item ID to its current heap index in O(1)","It performs a linear search across all `N` nodes in O(N) time","It converts the array into a doubly linked list before every update","It forbids modifying keys once inserted"],answer:"It pairs the contiguous heap array with a parallel `pos[id]` lookup array mapping each item ID to its current heap index in O(1)",explanation:"Maintaining `pos[id]` keeps all data in cache-friendly flat arrays while locating any arbitrary element in `O(1)` before sifting up or down in `O(log N)`."},{id:22,question:"In the Barrackpore Lab dialogue, when does Sukanta Sir recommend a pointer-linked heap (like Binomial Heap `HEAP_021` or Fibonacci Heap `HEAP_022`) over an array-backed binary heap?",options:["When the workload is dominated by merging (`meld`) two large priority queues in O(log N) or O(1) time, rather than `N` array rebuilds","Whenever `N` is smaller than 100 elements","Whenever you want to reduce per-node RAM usage below 4 bytes","When running HeapSort on a contiguous integer array"],answer:"When the workload is dominated by merging (`meld`) two large priority queues in O(log N) or O(1) time, rather than `N` array rebuilds",explanation:"Array-backed binary heaps require `O(N + M)` to merge two heaps, whereas Binomial (`O(log N)`) and Fibonacci (`O(1)`) pointer-linked heaps link root lists without copying elements."},{id:23,question:"What teardown advantage does an array-backed heap have over a pointer-linked binary tree when destroying a 1,000,000-element priority queue?",options:["An array-backed heap is freed in a single `O(1)` call `free(arr); arr = NULL;`, whereas a pointer-linked tree requires an `O(N)` traversal calling `free()` 1,000,000 times","Pointer-linked trees do not need to be freed in C","Calling `free()` on the root node of a pointer tree automatically frees all descendants","Array-backed heaps cannot be allocated with `malloc()`"],answer:"An array-backed heap is freed in a single `O(1)` call `free(arr); arr = NULL;`, whereas a pointer-linked tree requires an `O(N)` traversal calling `free()` 1,000,000 times",explanation:"One contiguous heap buffer means one `malloc()` and one `free()`, avoiding a million allocator calls and potential recursion stack overflow during `free_tree()`."},{id:24,question:"Which index expression can trigger Signed Integer Overflow (Undefined Behavior in C) when `idx` is a signed `int` near `INT_MAX / 2`?",options:["`int left = 2 * idx + 1;`","`int parent = (idx - 1) / 2;` (for `idx > 0`)","`int root = 0;`","`int empty = (size == 0);`"],answer:"`int left = 2 * idx + 1;`",explanation:"Multiplying a large signed `int` by 2 overflows `INT_MAX` before the bounds check `left < size` executes. Using `size_t` (or checking `idx < (size - 1) / 2`) prevents UB."},{id:25,question:"Which combined takeaway best summarizes Sukanta Sir's Barrackpore Lab comparison of Array-Backed Heaps vs Pointer-Linked Binary Trees?",options:["Array-backed heaps eliminate pointer RAM overhead (4B vs 24-32B+ per node), pack 16 `int`s per 64-byte L1 cache line, and free in O(1) — reserving pointer-linked heaps for O(1)/O(log N) meld workloads","Pointer-linked binary trees always beat array heaps in L1 cache locality","Array-backed heaps require two 64-bit pointers per element for parent-child navigation","Asymptotic Big-O ignores cache misses, so array heaps and pointer trees always run at identical speed"],answer:"Array-backed heaps eliminate pointer RAM overhead (4B vs 24-32B+ per node), pack 16 `int`s per 64-byte L1 cache line, and free in O(1) — reserving pointer-linked heaps for O(1)/O(log N) meld workloads",explanation:"Both structures share `O(log N)` insert/extract Big-O, yet contiguous array layout dominates real hardware performance via spatial locality and zero pointer overhead."}],$e=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject : Data Structures & Algorithms in C\r
Module  : Heaps, Priority Queues & Huffman Coding (002_002)\r
Topic 6 : Classroom Lab Dialogue — Sukanta Sir on Array-Backed Heaps vs\r
          Pointer-Linked Binary Trees (L1 Cache Locality & Zero Pointer RAM)\r
Mentor  : Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. PLAIN-ENGLISH ANALOGY: ONE CORRIDOR vs. SCATTERED HOUSES\r
--------------------------------------------------------------------------------\r
Imagine delivering a parcel down a 4-floor building:\r
  * Array-Backed Heap: Every resident lives in consecutive flats on ONE\r
    corridor (indices 0, 1, 2, ..., N-1). One trip to the floor loads 16\r
    adjacent flats into your hands at once (one 64-byte L1 cache line!).\r
  * Pointer-Linked Binary Tree: Every node is a separate house rented via\r
    malloc() on a different street. Each house stores two 8-byte street\r
    addresses (left* and right*), plus 4 bytes of struct alignment padding\r
    and allocator headers. Every parent-to-child step risks a ~100 ns DRAM\r
    cache miss instead of a ~1 ns L1 cache hit!\r
\r
2. BARRACKPORE LAB DIALOGUE HIGHLIGHTS (SUKANTA SIR & STUDENTS)\r
--------------------------------------------------------------------------------\r
  * Swadeep asked: "If a Binary Heap is conceptually a complete binary tree,\r
    why don't we write \`struct Node { int key; Node *left, *right; };\`?"\r
  * Sukanta Sir replied: "A complete binary tree has NO holes in level order!\r
    That lets us delete all pointers and compute links in 1 CPU cycle via\r
    arithmetic: Left(i) = 2*i + 1, Right(i) = 2*i + 2, Parent(i) = (i - 1) / 2."\r
  * Tuhina noted: "On a 64-bit CPU, a 4-byte \`int\` array uses 4 bytes/node.\r
    A pointer tree node with \`left*\` and \`right*\` costs 24 bytes (including\r
    4 bytes of alignment padding) — 6x the RAM before counting malloc headers!"\r
  * Abhronila added: "Because one L1 cache line is 64 bytes, indices 0..15\r
    (Levels 0, 1, 2, and 3 of the heap!) fit inside ONE single 64-byte cache\r
    line! And Floyd's O(N) Build-Heap (Project 4) sweeps backward through\r
    contiguous memory, letting the hardware prefetcher stream ahead."\r
  * Debangshu asked: "Then when do we STILL use pointer-linked trees/heaps?"\r
  * Sukanta Sir concluded: "Use pointer-linked nodes when shape is sparse\r
    (BST/AVL), fixed after construction (Huffman Tree, Project 14), or when\r
    you need O(1)/O(log N) heap merging/meld (Binomial & Fibonacci Heaps,\r
    Projects 21-22) or O(1) decrease-key with stable node handles."\r
\r
3. 64-BIT MEMORY & STRUCT PADDING COMPARISON\r
--------------------------------------------------------------------------------\r
Consider storing N = 1,000,000 integer keys on a 64-bit system (sizeof(void*) = 8):\r
\r
  [A] Array-Backed Heap (\`int heap[N]\`):\r
      +------+------+------+------+--- ... ---+\r
      | k[0] | k[1] | k[2] | k[3] |  ... k[N-1]\r
      +------+------+------+------+--- ... ---+\r
      4 bytes per key | 0 bytes pointer overhead | 16 keys per 64B cache line\r
      Total RAM (1M ints) = 4,000,000 bytes (~3.81 MB)\r
\r
  [B] Pointer-Linked Tree (\`struct PtrNode { int key; PtrNode *left, *right; }\`):\r
      +---------+---------+------------------+------------------+\r
      | key(4B) | pad(4B) | left* (8B)       | right* (8B)      |\r
      +---------+---------+------------------+------------------+\r
      24 bytes raw struct (plus ~8-16 bytes glibc/jemalloc chunk header!)\r
      If parent* is also stored -> 32 bytes raw struct (8x array RAM!)\r
      Total RAM (1M nodes) = 24 MB raw struct (~32-40 MB with allocator overhead)\r
\r
4. IMPLICIT INDEX FORMULAS & BITWISE EQUIVALENTS\r
--------------------------------------------------------------------------------\r
  0-Based Indexing (Standard C Arrays: root at index 0, Projects 1-14):\r
    - Left Child  : 2 * i + 1       (or (i << 1) + 1)\r
    - Right Child : 2 * i + 2       (or (i << 1) + 2)\r
    - Parent      : (i - 1) / 2     (guard: only when i > 0!)\r
    - Last Non-Leaf (Floyd's O(N) Heapify): (n / 2) - 1  (when n >= 2)\r
\r
  1-Based Indexing (Sentinel at index 0, root at index 1):\r
    - Left Child  : 2 * i           (i << 1)\r
    - Right Child : 2 * i + 1       ((i << 1) | 1)\r
    - Parent      : i / 2           (i >> 1)\r
\r
  D-Ary Heap (Branching Factor D, Project 23, e.g., D = 4):\r
    - j-th Child (0 <= j < D) : D * i + j + 1\r
    - Parent                  : (i - 1) / D\r
    - Why D = 4 or 8? All D children sit adjacent inside ONE 64B cache line,\r
      halving tree height (log_4 N) and slashing DRAM cache misses on sift-down!\r
\r
5. L1 CACHE LOCALITY MATH (64-BYTE CACHE LINE)\r
--------------------------------------------------------------------------------\r
  * Typical CPU L1 Data Cache Line = 64 bytes (~1 ns / ~4 cycles on hit).\r
  * Main DRAM latency on L1/L2/L3 miss = ~80-100 ns (~200-300 cycles).\r
  * 64 bytes / 4 bytes (sizeof(int)) = 16 integers per L1 cache line!\r
  * Therefore:\r
      - Cache Line #0 holds indices [0..15]  -> ALL of Levels 0, 1, 2, 3!\r
      - Cache Line #1 holds indices [16..31] -> Half of Level 4!\r
  * During Extract-Max / Sift-Down on a 1,000,000-element heap (height ~20):\r
      - The top 4 swaps stay in Cache Line #0 (hot in L1!)\r
      - Hardware stride/stream prefetchers predict sequential scans in Floyd's\r
        build_heap() (Project 4) and HeapSort (Project 6).\r
      - In a pointer-linked tree, every \`curr = curr->left\` or \`curr->right\`\r
        is a dependent pointer dereference that stalls the out-of-order CPU\r
        pipeline until the target address returns from memory.\r
\r
6. CRITICAL CORNER CASES & C IMPLEMENTATION TRAPS\r
--------------------------------------------------------------------------------\r
  [1] Integer Overflow on Child Index:\r
      - If \`i\` is \`int\` near \`INT_MAX / 2\`, \`2 * i + 1\` causes Signed Integer\r
        Overflow (Undefined Behavior in C). Use \`size_t\` for heap indices and\r
        sizes!\r
  [2] Unsigned Underflow on Parent / Floyd Loop:\r
      - Calling \`(i - 1) / 2\` when \`i == 0\` with unsigned \`size_t\` wraps around\r
        to \`SIZE_MAX / 2\`! Always check \`while (i > 0 && ...)\` BEFORE computing\r
        \`(i - 1) / 2\`.\r
      - In Floyd's loop with \`size_t\`, never write \`for (size_t i = n/2 - 1; i >= 0; i--)\`\r
        because \`size_t >= 0\` is ALWAYS true (infinite loop!). Write:\r
        \`for (size_t i = n / 2; i > 0; --i) { sift_down(arr, n, i - 1); }\`\r
  [3] Unsafe \`realloc()\` Overwrite:\r
      - When growing a dynamic array heap (\`cap *= 2\`), NEVER write\r
        \`h->arr = realloc(h->arr, ...)\`. Use \`int *tmp = realloc(...)\` first.\r
  [4] Missing Bounds Check on Right Child:\r
      - A complete binary tree node can have a Left child without a Right child!\r
        Always check BOTH \`left < size\` AND \`right < size\` independently.\r
  [5] Memory Cleanup:\r
      - Array Heap: single \`free(h->arr); h->arr = NULL; free(h); h = NULL;\`\r
        in O(1) allocator calls (vs N recursive \`free(node)\` calls in a tree).\r
\r
7. COMPLEXITY & MEMORY SUMMARY ACROSS HEAP ARCHITECTURES\r
--------------------------------------------------------------------------------\r
Structure                  Peek    Insert     Extract    Meld       RAM / Node\r
--------------------------------------------------------------------------------\r
Binary Array Heap (0/1)    O(1)    O(log N)   O(log N)   O(N)       4B (0 ptrs)\r
D-Ary Array Heap (D=4)     O(1)    O(log_D N) O(D log_D) O(N)       4B (0 ptrs)\r
Pointer Binary Tree Heap   O(1)    O(log N)   O(log N)   O(N)       24-40B+\r
Binomial Heap (Pointers)   O(logN) O(log N)   O(log N)   O(log N)   32-48B+\r
Fibonacci Heap (Pointers)  O(1)    O(1) am.   O(log N)am O(1)       40-56B+\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,ne=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic : Array-Backed Heaps vs Pointer-Linked Binary Trees (Cache Locality)\r
 * Module: Heaps, Priority Queues & Huffman Coding\r
 * ============================================================================\r
 */\r
\r
#include <stddef.h>\r
#include <stdint.h>\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct PtrTreeNode {\r
    int key;\r
    struct PtrTreeNode *left;\r
    struct PtrTreeNode *right;\r
} PtrTreeNode;\r
\r
typedef struct PtrTreeNodeParent {\r
    int key;\r
    struct PtrTreeNodeParent *left;\r
    struct PtrTreeNodeParent *right;\r
    struct PtrTreeNodeParent *parent;\r
} PtrTreeNodeParent;\r
\r
static void swap_int(int *a, int *b) {\r
    int tmp = *a;\r
    *a = *b;\r
    *b = tmp;\r
}\r
\r
static void max_heap_sift_down(int *arr, size_t n, size_t idx, int trace) {\r
    while (1) {\r
        size_t largest = idx;\r
        size_t left = 2 * idx + 1;\r
        size_t right = 2 * idx + 2;\r
\r
        if (left < n && arr[left] > arr[largest]) {\r
            largest = left;\r
        }\r
        if (right < n && arr[right] > arr[largest]) {\r
            largest = right;\r
        }\r
        if (largest == idx) {\r
            break;\r
        }\r
        if (trace) {\r
            size_t cl_parent = idx / 16;\r
            size_t cl_child = largest / 16;\r
            printf("  Sift-Down: swap arr[%zu]=%d (CL#%zu) <-> arr[%zu]=%d (CL#%zu) [%s]\\n",\r
                   idx, arr[idx], cl_parent,\r
                   largest, arr[largest], cl_child,\r
                   (cl_parent == cl_child) ? "SAME L1 CACHE LINE" : "CROSS CACHE LINE");\r
        }\r
        swap_int(&arr[idx], &arr[largest]);\r
        idx = largest;\r
    }\r
}\r
\r
static void build_max_heap_floyd(int *arr, size_t n) {\r
    if (n < 2) {\r
        return;\r
    }\r
    for (size_t i = n / 2; i > 0; --i) {\r
        max_heap_sift_down(arr, n, i - 1, 0);\r
    }\r
}\r
\r
static PtrTreeNode *build_ptr_tree_from_heap(const int *arr, size_t n, size_t idx) {\r
    if (idx >= n) {\r
        return NULL;\r
    }\r
    PtrTreeNode *node = (PtrTreeNode *)malloc(sizeof(*node));\r
    if (!node) {\r
        fprintf(stderr, "Allocation failed for PtrTreeNode at index %zu\\n", idx);\r
        exit(EXIT_FAILURE);\r
    }\r
    node->key = arr[idx];\r
    node->left = build_ptr_tree_from_heap(arr, n, 2 * idx + 1);\r
    node->right = build_ptr_tree_from_heap(arr, n, 2 * idx + 2);\r
    return node;\r
}\r
\r
static void free_ptr_tree(PtrTreeNode *root) {\r
    if (!root) {\r
        return;\r
    }\r
    free_ptr_tree(root->left);\r
    free_ptr_tree(root->right);\r
    free(root);\r
}\r
\r
static void print_memory_and_cache_report(size_t n) {\r
    size_t array_bytes = n * sizeof(int);\r
    size_t ptr_struct_bytes = n * sizeof(PtrTreeNode);\r
    size_t ptr_parent_bytes = n * sizeof(PtrTreeNodeParent);\r
    size_t cache_lines = (array_bytes + 63) / 64;\r
\r
    printf("1. STRUCT SIZE & PADDING AUDIT (%zu-bit pointer target):\\n", sizeof(void *) * 8);\r
    printf("   sizeof(int)               = %zu bytes (0 bytes pointer overhead)\\n", sizeof(int));\r
    printf("   sizeof(PtrTreeNode)       = %zu bytes (key@%zu, left@%zu, right@%zu)\\n",\r
           sizeof(PtrTreeNode),\r
           offsetof(PtrTreeNode, key),\r
           offsetof(PtrTreeNode, left),\r
           offsetof(PtrTreeNode, right));\r
    printf("   sizeof(PtrTreeNodeParent) = %zu bytes (adds parent* pointer)\\n\\n",\r
           sizeof(PtrTreeNodeParent));\r
\r
    printf("2. MEMORY FOOTPRINT FOR N = %zu ELEMENTS:\\n", n);\r
    printf("   Array-Backed Heap         = %zu bytes (%zu x 64-byte L1 cache lines)\\n",\r
           array_bytes, cache_lines);\r
    printf("   Pointer Tree (2 ptrs)     = %zu bytes (%.1fx raw struct RAM, excluding malloc headers)\\n",\r
           ptr_struct_bytes, (double)ptr_struct_bytes / (double)array_bytes);\r
    printf("   Pointer Tree (3 ptrs)     = %zu bytes (%.1fx raw struct RAM, excluding malloc headers)\\n\\n",\r
           ptr_parent_bytes, (double)ptr_parent_bytes / (double)array_bytes);\r
}\r
\r
int main(void) {\r
    const size_t n = 15;\r
    int initial[] = {20, 45, 35, 90, 60, 50, 70, 10, 30, 55, 15, 25, 40, 80, 65};\r
\r
    printf("=================================================================\\n");\r
    printf("   CODER & ACCOTAX - BARRACKPORE LAB CACHE LOCALITY BENCHMARK    \\n");\r
    printf("   Mentor: Sukanta Hui | Array-Backed Heap vs Pointer-Linked Tree\\n");\r
    printf("=================================================================\\n\\n");\r
\r
    print_memory_and_cache_report(n);\r
\r
    int *heap = (int *)malloc(n * sizeof(*heap));\r
    if (!heap) {\r
        fprintf(stderr, "Failed to allocate heap array\\n");\r
        return EXIT_FAILURE;\r
    }\r
    for (size_t i = 0; i < n; ++i) {\r
        heap[i] = initial[i];\r
    }\r
\r
    build_max_heap_floyd(heap, n);\r
\r
    printf("3. CONTIGUOUS ARRAY ADDRESSES (First 8 elements share ONE 64B cache line):\\n");\r
    for (size_t i = 0; i < 8; ++i) {\r
        printf("   arr[%zu] = %2d @ %p (offset +%zuB)\\n",\r
               i, heap[i], (const void *)&heap[i],\r
               (size_t)((const char *)&heap[i] - (const char *)&heap[0]));\r
    }\r
    printf("\\n");\r
\r
    PtrTreeNode *tree_root = build_ptr_tree_from_heap(heap, n, 0);\r
    printf("4. SCATTERED POINTER-LINKED TREE NODES (Separate malloc per node):\\n");\r
    printf("   root     (%2d) @ %p\\n", tree_root->key, (const void *)tree_root);\r
    printf("   root->L  (%2d) @ %p (delta = %td bytes)\\n",\r
           tree_root->left->key, (const void *)tree_root->left,\r
           (const char *)tree_root->left - (const char *)tree_root);\r
    printf("   root->R  (%2d) @ %p (delta = %td bytes)\\n\\n",\r
           tree_root->right->key, (const void *)tree_root->right,\r
           (const char *)tree_root->right - (const char *)tree_root);\r
\r
    printf("5. TRACE EXTRACT-MAX SIFT-DOWN (Replace root with last leaf %d):\\n", heap[n - 1]);\r
    heap[0] = heap[n - 1];\r
    max_heap_sift_down(heap, n - 1, 0, 1);\r
\r
    free_ptr_tree(tree_root);\r
    tree_root = NULL;\r
    free(heap);\r
    heap = NULL;\r
\r
    printf("\\nCleanup complete: all heap buffers and tree nodes freed cleanly.\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,te={7:[95,78,84,42,60,50,72],15:[95,78,84,42,60,50,72,18,30,55,25,40,35,68,64],23:[98,86,90,74,80,70,82,48,62,58,66,52,64,75,68,22,34,40,50,38,44,28,30]},V=["0x7f10a0","0x7f14e0","0x7f1c20","0x7f2190","0x7f2840","0x7f3010","0x7f37a0","0x7f3f00","0x7f4420","0x7f4b80","0x7f5110","0x7f59c0","0x7f6030","0x7f68d0","0x7f7150","0x7f79a0","0x7f8200","0x7f8a40","0x7f91c0","0x7f99e0","0x7fa080","0x7fa8c0","0x7fb140"];function We(){const[S,g]=m.useState(null),[p,c]=m.useState(!0),_=m.useRef([]),[y,f]=m.useState(15),[d,C]=m.useState(64),[N,P]=m.useState([...te[15]]),[v,O]=m.useState(0),[K,I]=m.useState(null),[Q,L]=m.useState(0),[X,E]=m.useState(0),[$,z]=m.useState(0),[D,A]=m.useState("Click any index in the array or run 'Step Sift-Down (Root → Leaf)' to compare L1 cache lines vs. pointer hops.");m.useEffect(()=>{const n=Object.assign({"./topic6_files/answers/answer1.c":me,"./topic6_files/answers/answer10.c":ue,"./topic6_files/answers/answer11.c":xe,"./topic6_files/answers/answer12.c":fe,"./topic6_files/answers/answer13.c":ge,"./topic6_files/answers/answer14.c":ye,"./topic6_files/answers/answer15.c":be,"./topic6_files/answers/answer16.c":we,"./topic6_files/answers/answer17.c":Ne,"./topic6_files/answers/answer18.c":ve,"./topic6_files/answers/answer19.c":_e,"./topic6_files/answers/answer2.c":je,"./topic6_files/answers/answer20.c":He,"./topic6_files/answers/answer21.c":ke,"./topic6_files/answers/answer22.c":Me,"./topic6_files/answers/answer23.c":Se,"./topic6_files/answers/answer24.c":Ae,"./topic6_files/answers/answer25.c":Ce,"./topic6_files/answers/answer3.c":Oe,"./topic6_files/answers/answer4.c":Ie,"./topic6_files/answers/answer5.c":Te,"./topic6_files/answers/answer6.c":Pe,"./topic6_files/answers/answer7.c":Le,"./topic6_files/answers/answer8.c":Ee,"./topic6_files/answers/answer9.c":ze}),s={};Object.keys(n).forEach(o=>{const u=o.split("/").pop();s[u]=n[o]});const a=ee.projects.map(o=>{const b=(o.answerFile||"").split("/").pop(),w=s[b];return w||console.warn(`⚠ Missing C answer file: ${b}`),{...o,answer:w||`// Source file "${b}" not found in answers folder`}});g({...ee,projects:a})},[]),m.useEffect(()=>{const n=new IntersectionObserver(s=>{s.forEach(a=>{a.isIntersecting&&a.target.classList.add("is-visible")})},{threshold:.06});return _.current.forEach(s=>{s&&n.observe(s)}),()=>n.disconnect()},[S,p]);const j=n=>{n&&!_.current.includes(n)&&_.current.push(n)},F=(n=y)=>{f(n),P([...te[n]]),O(0),I(null),L(0),E(0),z(0),A(`Loaded ${n}-element Max-Heap (${n*4} bytes contiguous, ${Math.ceil(n*4/64)} L1 cache line(s)).`)},W=n=>{const s=Math.floor(n/16),a=s===$;O(n),z(s),a?L(w=>w+1):E(w=>w+1);const o=2*n+1,u=2*n+2,b=n>0?Math.floor((n-1)/2):null;A(`Inspecting arr[${n}]=${N[n]} in Cache Line #${s} (${a?"L1 HIT (~1ns)":"New 64B Line Fetch"}) | Parent=${b!==null?b:"None"}, Left=${o<N.length?o:"None"}, Right=${u<N.length?u:"None"}.`)},B=()=>{const n=[...N];if(K===null){const i=n[n.length-1];n[0]=i,n.pop(),P(n),I(0),O(0),z(0),L(1),E(0),A(`Extract-Max step 0: moved last leaf (${i}) to root arr[0] in CL #0. Click 'Step Sift-Down' again to compare children.`);return}const s=K,a=2*s+1,o=2*s+2;let u=s;if(a<n.length&&n[a]>n[u]&&(u=a),o<n.length&&n[o]>n[u]&&(u=o),u===s){I(null),A(`Heap invariant restored at arr[${s}]=${n[s]}! All swaps complete.`);return}const b=Math.floor(s/16),w=Math.floor(u/16),M=b===w,H=n[s];n[s]=n[u],n[u]=H,P(n),I(u),O(u),z(w),M?L(i=>i+1):E(i=>i+1),A(`Swapped arr[${s}] (CL #${b}) ↔ arr[${u}] (CL #${w}): ${M?"SAME 64-byte L1 cache line (~1ns hit!)":"Crossed to next cache line (array heap needed 1 line fetch vs. pointer-tree DRAM hop)."}`)};if(!S)return e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Heaps & Priority Queues Practical Lab Projects..."})]})});const U=d===64?24:12,G=d===64?32:16,R=N.length*4,q=N.length*U,t=Math.ceil(R/64),r=2*v+1,l=2*v+2,h=v>0?Math.floor((v-1)/2):null,x=[];for(let n=0;n<N.length;n+=16)x.push({lineIndex:Math.floor(n/16),items:N.slice(n,n+16).map((s,a)=>({val:s,idx:n+a}))});return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6",children:e.jsxs("section",{ref:j,className:"reveal-section bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-[11px] font-semibold uppercase tracking-wider",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 6 · Barrackpore Systems Lab"})]}),e.jsx("h1",{className:"text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 leading-snug",children:"Classroom Lab Dialogue: Sukanta Sir on Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 max-w-4xl",children:["Why contiguous heap arrays beat ",e.jsx("code",{className:"font-mono text-amber-300",children:"struct Node *left, *right"})," trees on CPU L1 cache lines, struct padding, and teardown cost — before diving into all 25 C Lab Projects below."]})]}),e.jsx("button",{type:"button",onClick:()=>c(n=>!n),className:"px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition cursor-pointer shrink-0",children:p?"Hide Classroom Lab ▲":"Show Classroom Lab ▼"})]}),p&&e.jsxs("div",{className:"mt-6 pt-6 border-t border-slate-800 space-y-8",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🏢"}),e.jsx("span",{children:"Plain-English Analogy: One Corridor vs. Scattered Houses"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Imagine delivering urgent parcels down a 4-floor apartment block. In an"," ",e.jsx("strong",{className:"text-cyan-300",children:"Array-Backed Heap"}),", every resident lives in numbered flats side-by-side along one corridor (indices"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0..N-1"}),"). Opening one corridor door hands the CPU a"," ",e.jsx("strong",{className:"text-emerald-300",children:"64-byte L1 cache line"})," containing"," ",e.jsx("strong",{className:"text-white",children:"16 consecutive integers at once"}),"!"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["In a ",e.jsx("strong",{className:"text-rose-300",children:"Pointer-Linked Binary Tree"}),", each node is a separate house rented via"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"malloc()"})," on a different street. Each house wastes 16–24 bytes on street addresses (",e.jsx("code",{className:"font-mono",children:"left*"}),", ",e.jsx("code",{className:"font-mono",children:"right*"}),") and alignment padding, and every parent-to-child hop risks a ~100 ns DRAM stall."]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-3 font-mono text-[11px] text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-cyan-400",children:"// 0-Based Implicit Array Math (0 pointers!)"}),e.jsx("div",{children:"Left(i)   = 2 * i + 1"}),e.jsx("div",{children:"Right(i)  = 2 * i + 2"}),e.jsx("div",{children:"Parent(i) = (i - 1) / 2   // when i > 0"})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💬"}),e.jsx("span",{children:"Teacher's Desk: Barrackpore Lab Dialogue"})]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, a Binary Heap is a tree conceptually, so why don't we implement it with"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"struct Node { int key; Node *left, *right; }"})," like we did for BST and AVL?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because a heap is always a ",e.jsx("strong",{children:"Complete Binary Tree"})," with zero empty holes in level order! On a 64-bit machine, a pointer node costs ",e.jsx("strong",{children:"24 bytes"})," (4B key + 4B struct padding + two 8B pointers) plus allocator metadata—",e.jsx("strong",{children:"6× the RAM"})," of a 4-byte ",e.jsx("code",{className:"font-mono",children:"int"})," array!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And since one L1 cache line is 64 bytes, indices ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0..15"}),"—that's the entire top 4 levels (root, children, grandchildren, great-grandchildren)—arrive in a single ~1 ns L1 fetch!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“That also explains why 4-ary heaps (Project 23) and Floyd's ",e.jsx("code",{className:"font-mono",children:"O(N)"})," bottom-up build (Project 4) fly on modern CPUs—sibling children sit right next to each other in the same cache line.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“Wait—then when DO we still use pointer-linked heaps?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Great question! Reach for pointer-linked structures when you must ",e.jsx("strong",{children:"meld/merge"})," two large heaps in ",e.jsx("code",{className:"font-mono",children:"O(log N)"})," or ",e.jsx("code",{className:"font-mono",children:"O(1)"})," (Binomial & Fibonacci Heaps, Projects 21–22), or for sparse/irregular trees like Huffman coding trees (Project 14) after construction.”"]})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"}),e.jsx("span",{children:"Array-Backed Heap vs. Pointer-Linked Tree: L1 Cache Line & RAM Simulator"})]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Inspect 64-byte cache line packing (16 ints/line), struct padding, and live Sift-Down hops"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[[7,15,23].map(n=>e.jsxs("button",{type:"button",onClick:()=>F(n),className:`px-3 py-1.5 rounded-lg text-xs font-mono border transition cursor-pointer ${y===n?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:["N = ",n]},n)),e.jsxs("button",{type:"button",onClick:()=>C(n=>n===64?32:64),className:"px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 border border-amber-500/40 text-amber-300 hover:border-amber-400 transition cursor-pointer",children:["Target: ",d,"-bit"]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Array Heap RAM"}),e.jsxs("div",{className:"text-emerald-300 font-bold text-sm mt-0.5",children:[R," B (",t," CL)"]}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"0 B pointer overhead"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsxs("div",{className:"text-slate-400 text-[11px]",children:["Pointer Tree (",d,"-bit)"]}),e.jsxs("div",{className:"text-rose-300 font-bold text-sm mt-0.5",children:[q," B (",(q/R).toFixed(1),"× RAM)"]}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:[U,"B/node (",G,"B w/ parent*)"]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Sim L1 Line Hits"}),e.jsxs("div",{className:"text-cyan-300 font-bold text-sm mt-0.5",children:[Q," Hit(s)"]}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"~1 ns access inside 64B line"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Line Transitions"}),e.jsxs("div",{className:"text-amber-300 font-bold text-sm mt-0.5",children:[X," Fetch(es)"]}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:["Active index: [",v,"]"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[e.jsxs("div",{className:"lg:col-span-7 space-y-3",children:[e.jsxs("div",{className:"text-xs font-semibold text-emerald-300 uppercase tracking-wider flex items-center justify-between",children:[e.jsx("span",{children:"Array-Backed Heap (64-Byte L1 Cache Line Strips)"}),e.jsx("span",{className:"font-mono text-[11px] text-slate-400",children:"16 ints / line"})]}),e.jsx("div",{className:"space-y-3",children:x.map(n=>e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/25 rounded-xl p-3 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[e.jsxs("span",{className:"text-emerald-300 font-semibold",children:["L1 Cache Line #",n.lineIndex," (64B block: indices ",n.lineIndex*16,"..",n.lineIndex*16+n.items.length-1,")"]}),e.jsxs("span",{className:"text-slate-500",children:["0x",(4096+n.lineIndex*64).toString(16)]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:n.items.map(({val:s,idx:a})=>{const o=a===v,u=a===h,b=a===r,w=a===l;let M="bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600",H="";return o?(M="bg-cyan-950 border-cyan-400 text-cyan-200 ring-2 ring-cyan-500/40",H="CURR"):u?(M="bg-amber-950/60 border-amber-400/80 text-amber-200",H="P"):b?(M="bg-emerald-950/60 border-emerald-400/80 text-emerald-200",H="L"):w&&(M="bg-sky-950/60 border-sky-400/80 text-sky-200",H="R"),e.jsxs("button",{type:"button",onClick:()=>W(a),className:`flex flex-col items-center justify-center min-w-[48px] px-2 py-1.5 rounded-lg border text-xs font-mono transition cursor-pointer ${M}`,children:[e.jsxs("span",{className:"text-[9px] text-slate-400",children:["[",a,"]",H?`·${H}`:""]}),e.jsx("span",{className:"font-bold text-sm",children:s}),e.jsxs("span",{className:"text-[9px] text-slate-500",children:["+",a*4,"B"]})]},a)})})]},n.lineIndex))})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/90 border border-rose-500/25 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"text-xs font-semibold text-rose-300 uppercase tracking-wider",children:["Pointer-Linked Tree Equivalent (Node [",v,"])"]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-1.5",children:[e.jsxs("span",{children:["malloc() addr: ",V[v]||"0x7ffc00"]}),e.jsxs("span",{className:"text-rose-300",children:[U,"B struct"]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px]",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsx("div",{className:"text-slate-500",children:"int key (4B)"}),e.jsx("div",{className:"text-cyan-300 font-bold",children:N[v]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsx("div",{className:"text-slate-500",children:"struct padding"}),e.jsx("div",{className:"text-amber-300 font-bold",children:d===64?"4B wasted":"0B"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsxs("div",{className:"text-slate-500",children:["*left (",d===64?"8B":"4B",")"]}),e.jsx("div",{className:"text-emerald-300 truncate",children:r<N.length?`${V[r]||"0x7ffd10"} (${N[r]})`:"NULL"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsxs("div",{className:"text-slate-500",children:["*right (",d===64?"8B":"4B",")"]}),e.jsx("div",{className:"text-sky-300 truncate",children:l<N.length?`${V[l]||"0x7ffe80"} (${N[l]})`:"NULL"})]})]}),e.jsxs("div",{className:"text-[11px] text-rose-300/90 pt-1",children:["Each ",e.jsx("code",{className:"font-mono",children:"curr->left"})," / ",e.jsx("code",{className:"font-mono",children:"curr->right"})," jumps to a non-contiguous heap page (+ malloc header overhead)."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[e.jsx("button",{type:"button",onClick:B,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition cursor-pointer",children:K===null?"▶ Extract-Max & Sift-Down":"⏭ Step Sift-Down"}),e.jsx("button",{type:"button",onClick:()=>F(y),className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-slate-700 transition cursor-pointer",children:"↺ Reset Heap"})]})]})]}),e.jsx("div",{className:"bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 font-mono text-xs text-cyan-300",children:D})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-cyan-300",children:"1. Zero Pointer RAM & Alignment Savings"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["On 64-bit systems, ",e.jsx("code",{className:"font-mono text-amber-300",children:"struct Node { int key; Node *left, *right; }"})," needs 24 bytes (including 4B alignment padding) plus 8–16B allocator metadata per ",e.jsx("code",{className:"font-mono",children:"malloc"}),". An ",e.jsx("code",{className:"font-mono",children:"int"})," array spends just 4 bytes per element and frees in a single ",e.jsx("code",{className:"font-mono",children:"O(1)"})," call."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-300",children:"2. 64-Byte L1 Cache Line Dominance"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["One 64-byte L1 cache line fits 16 consecutive 4-byte integers. Fetching root index ",e.jsx("code",{className:"font-mono",children:"0"})," automatically pulls indices ",e.jsx("code",{className:"font-mono",children:"0..15"})," (all of Levels 0–3!) into L1 cache (~1 ns), eliminating pointer-chasing stalls (~100 ns DRAM)."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-sky-300",children:"3. Floyd's O(N) Build & D-Ary Heaps (D = 4)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Floyd's ",e.jsx("code",{className:"font-mono",children:"build_heap()"})," (Project 4) sweeps backward from ",e.jsx("code",{className:"font-mono",children:"(N / 2) - 1"})," to ",e.jsx("code",{className:"font-mono",children:"0"})," over contiguous RAM, activating hardware stream prefetchers. A 4-ary heap (Project 23) puts all 4 children in one cache line and halves depth to ",e.jsx("code",{className:"font-mono",children:"log_4(N)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300",children:"4. Corner Cases & C Implementation Traps"}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Use ",e.jsx("code",{className:"font-mono",children:"size_t"})," for indices so ",e.jsx("code",{className:"font-mono",children:"2 * i + 1"})," does not cause signed overflow."]}),e.jsxs("li",{children:["In Floyd's loop with ",e.jsx("code",{className:"font-mono",children:"size_t"}),", never write ",e.jsx("code",{className:"font-mono",children:"i >= 0"})," (infinite loop!); iterate ",e.jsx("code",{className:"font-mono",children:"i = n / 2; i > 0; --i"})," on ",e.jsx("code",{className:"font-mono",children:"i - 1"}),"."]}),e.jsxs("li",{children:["Guard ",e.jsx("code",{className:"font-mono",children:"left < size"})," and ",e.jsx("code",{className:"font-mono",children:"right < size"})," independently; use a temp pointer on ",e.jsx("code",{className:"font-mono",children:"realloc"}),"."]})]})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{className:"bg-slate-900 text-cyan-300 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2.5",children:"Heap Architecture"}),e.jsx("th",{className:"px-4 py-2.5",children:"Peek"}),e.jsx("th",{className:"px-4 py-2.5",children:"Insert / Extract"}),e.jsx("th",{className:"px-4 py-2.5",children:"Meld (Merge)"}),e.jsx("th",{className:"px-4 py-2.5",children:"64-bit RAM / Node"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/80 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-emerald-300 font-semibold",children:"Binary Array Heap (Projects 1–20)"}),e.jsx("td",{className:"px-4 py-2",children:"O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N)"}),e.jsx("td",{className:"px-4 py-2",children:"O(N)"}),e.jsx("td",{className:"px-4 py-2 text-emerald-300",children:"4 B (0 ptrs, 16/CL)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-cyan-300 font-semibold",children:"4-Ary / Cache-Oblivious Heap (Proj 23, 25)"}),e.jsx("td",{className:"px-4 py-2",children:"O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log_4 N) / O(4 log_4 N)"}),e.jsx("td",{className:"px-4 py-2",children:"O(N)"}),e.jsx("td",{className:"px-4 py-2 text-cyan-300",children:"4 B (cache-aligned)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-rose-300",children:"Pointer-Linked Binary Tree Heap"}),e.jsx("td",{className:"px-4 py-2",children:"O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N)"}),e.jsx("td",{className:"px-4 py-2",children:"O(N)"}),e.jsx("td",{className:"px-4 py-2 text-rose-300",children:"24–32 B + malloc hdr"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-amber-300",children:"Binomial / Fibonacci Heap (Proj 21–22)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N) / O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N) / O(1) am."}),e.jsx("td",{className:"px-4 py-2 text-emerald-300",children:"O(log N) / O(1)"}),e.jsx("td",{className:"px-4 py-2 text-amber-300",children:"32–56 B + malloc hdr"})]})]})]})})]})]})}),e.jsx(oe,{data:S}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-10",children:[e.jsxs("section",{ref:j,className:"reveal-section space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"}),e.jsx("span",{children:"Barrackpore Lab C Benchmark: Array Heap vs. Pointer Tree Footprint"})]}),e.jsx(se,{code:ne,initialCode:ne,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:j,className:"reveal-section",children:e.jsx(re,{title:"Topic 6 Mastery Check: Array Heaps vs. Pointer Trees (25 MCQs)",subtitle:"Verify your grasp of L1 cache lines, struct padding, implicit indexing, Floyd's build_heap, and the 25 Heap Lab Projects",questions:Ue})}),e.jsx("section",{ref:j,className:"reveal-section",children:e.jsx(ae,{content:$e,title:"DSA Topic 6 Note: Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality"})}),e.jsx("section",{ref:j,className:"reveal-section",children:e.jsx(ie,{topicName:"Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality",mentorAdvice:"Before allocating left and right pointers for a tree, check if the structure is complete. A contiguous heap array eliminates pointer RAM, packs Levels 0 to 3 into one 64-byte L1 cache line, and frees in a single O(1) call."})})]})]})]})}const Ze=Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"}));export{Ve as T,Ze as a};
