import{b as g,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as Z}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ee}from"./FAQTemplate-16IfroqC.js";import{P as te}from"./PlainTextPrint-C6NaUtnE.js";import{E as ae}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const se=[{id:1,question:"To find the Top-K LARGEST elements in a continuous data stream, which heap type and size should you maintain?",options:["A Min-Heap of maximum size K","A Max-Heap of maximum size K","A Min-Heap of size N (total stream length)","A sorted linked list of size N"],answer:"A Min-Heap of maximum size K",explanation:"A Min-Heap of size K keeps the smallest of the top K candidates at index 0, acting as an O(1) gatekeeper threshold against every incoming element."},{id:2,question:"What does the root element heap[0] represent once the size-K Min-Heap has received at least K elements from the stream?",options:["The K-th largest element seen in the stream so far","The 1st largest (overall maximum) element seen so far","The median of the entire stream","The most recently inserted element"],answer:"The K-th largest element seen in the stream so far",explanation:"Because the heap holds the K largest elements seen so far and is a Min-Heap, its minimum element at root[0] is strictly the K-th largest overall."},{id:3,question:"Why does using a Max-Heap of size K fail as an efficient online filter for finding the Top-K largest elements?",options:["Its root holds the largest element, so you cannot locate or evict the weakest of the K candidates in O(1) time","A Max-Heap cannot store integer values","A Max-Heap requires O(K^2) memory per insertion","Max-Heaps cannot be represented inside a 1D C array"],answer:"Its root holds the largest element, so you cannot locate or evict the weakest of the K candidates in O(1) time",explanation:"In a Max-Heap of size K, the smallest of the K elements sits somewhere in the leaf layer, forcing linear scanning or storing all N elements."},{id:4,question:"Suppose K = 3 and the stream [12, 5, 40, 8, 99, 23, 60] is processed one element at a time. What is the Min-Heap right after processing the first 3 elements (12, 5, 40)?",options:["[5, 12, 40]","[40, 12, 5]","[12, 5, 40]","[5, 40, 12]"],answer:"[5, 12, 40]",explanation:"Inserting 12 gives [12]. Inserting 5 bubbles up above 12 to give [5, 12]. Inserting 40 at index 2 satisfies 40 >= 5, leaving [5, 12, 40]."},{id:5,question:"Continuing with K = 3 and Min-Heap [5, 12, 40], when 8 arrives next from the stream, what happens?",options:["5 is evicted because 8 > 5, 8 becomes root, and heap becomes [8, 12, 40]","8 is rejected because 8 < 40","40 is evicted to make room for 8","8 is appended at index 3, increasing heap size to 4"],answer:"5 is evicted because 8 > 5, 8 becomes root, and heap becomes [8, 12, 40]",explanation:"Since 8 > gatekeeper 5, 5 is replaced at root[0] by 8. Checking children 12 and 40 shows 8 <= min(12, 40), so no downward swap is needed."},{id:6,question:"Continuing the trace for stream [12, 5, 40, 8, 99, 23, 60] with K = 3, what is the final Min-Heap array after 60 is processed?",options:["[40, 99, 60]","[99, 60, 40]","[23, 99, 60]","[40, 60, 99]"],answer:"[40, 99, 60]",explanation:"After 99 -> [12, 99, 40], after 23 -> [23, 99, 40]. When 60 arrives, 23 is evicted and 60 swaps with its smaller child 40 (at index 2), yielding [40, 99, 60]."},{id:7,question:"What is the worst-case time complexity to process a stream of N elements using a Min-Heap of fixed size K?",options:["O(N log K)","O(N log N)","O(N * K)","O(K log N)"],answer:"O(N log K)",explanation:"Each of the N elements triggers at most one O(log K) heapify-up or heapify-down operation on a heap of height log2(K)."},{id:8,question:"What is the auxiliary space complexity of the size-K Min-Heap streaming algorithm (excluding the final output if read in-place)?",options:["O(K)","O(N)","O(N log K)","O(1) regardless of K"],answer:"O(K)",explanation:"Only K elements are ever stored in memory at once, regardless of whether the incoming stream has 1,000 or 1,000,000,000 items."},{id:9,question:"When the Min-Heap is full (size == K) and an incoming number x satisfies x <= heap[0], how long does it take to process x?",options:["O(1) time with zero swaps","O(log K) time because x must bubble down","O(K) time to verify all elements","O(log N) time"],answer:"O(1) time with zero swaps",explanation:"Since all K elements in the heap are already >= heap[0] >= x, x cannot belong to the Top-K largest and is discarded after a single comparison."},{id:10,question:"When x > heap[0] on a full Min-Heap of size K, why is setting heap[0] = x followed by heapifyDown(0) preferred over calling popMin() then push(x)?",options:["Replace-root performs a single O(log K) sift-down pass instead of two separate O(log K) passes","popMin() + push(x) breaks the Min-Heap property","Replace-root reduces space complexity from O(K) to O(1)","heapifyDown(0) runs in O(1) worst-case time"],answer:"Replace-root performs a single O(log K) sift-down pass instead of two separate O(log K) passes",explanation:"Popping moves the last leaf to root and sifts down, then pushing appends at the end and sifts up. Overwriting root[0] directly cuts the heap work in half."},{id:11,question:"Suppose the full Min-Heap (K = 3) currently contains [40, 99, 60] and the next stream element is 40 (a duplicate of the gatekeeper). What should the algorithm do?",options:["Ignore 40 in O(1) because 40 is not strictly greater than heap[0]","Evict 40 and re-insert 40 using heapifyDown","Reject 40 only if 99 is also duplicated","Expand the heap capacity to K + 1"],answer:"Ignore 40 in O(1) because 40 is not strictly greater than heap[0]",explanation:"Replacing 40 with an identical 40 leaves the multiset {40, 60, 99} unchanged. Checking x > heap[0] avoids redundant sift-down work on ties."},{id:12,question:"Wait: what if the stream is [40, 99, 60, 99] with K = 3? How is the second 99 handled?",options:["Since 99 > heap[0] (40), 40 is evicted and the Top-3 becomes [60, 99, 99]","Duplicates are automatically deduplicated so 99 is skipped","Both 99s are rejected because 99 is already in the heap","The heap shrinks to size 2"],answer:"Since 99 > heap[0] (40), 40 is evicted and the Top-3 becomes [60, 99, 99]",explanation:"Standard Top-K largest keeps multiplicity (the 3 largest values overall, including ties), so 99 > 40 rightly evicts 40."},{id:13,question:"In a 0-based C array implementation of a Min-Heap, if a parent is at index i = 0, what are the indices of its left and right children?",options:["Left = 1, Right = 2","Left = 0, Right = 1","Left = 2, Right = 3","Left = 1, Right = 3"],answer:"Left = 1, Right = 2",explanation:"Zero-based binary heap formulas are left = 2*i + 1 and right = 2*i + 2. For i = 0, left = 1 and right = 2."},{id:14,question:"In a 0-based Min-Heap, what is the parent index of an element inserted at index i = 6?",options:["2","3","1","5"],answer:"2",explanation:"Using integer division, parent(i) = (i - 1) / 2 = (6 - 1) / 2 = 5 / 2 = 2."},{id:15,question:"What happens if a finite stream contains only N = 2 elements [-12, -3] when K = 4?",options:["Both elements stay in the heap (size = 2 < K), and the Top-K output contains those 2 elements","The algorithm crashes with an array out-of-bounds error","The algorithm pads the remaining 2 slots with 0","Only -3 is kept because -12 is negative"],answer:"Both elements stay in the heap (size = 2 < K), and the Top-K output contains those 2 elements",explanation:"During Phase 1 (size < K), every element enters the heap. When the stream ends early, extracting heap->size elements handles N < K cleanly without sentinel padding."},{id:16,question:"Why should a C implementation NEVER initialize an empty Min-Heap array with -1 or 0 as a sentinel value?",options:["Real stream inputs can contain negative numbers or zero, which would corrupt comparisons; tracking an explicit size integer avoids this","C arrays cannot store the number -1","Setting elements to 0 causes a segmentation fault","Sentinels double the asymptotic time complexity"],answer:"Real stream inputs can contain negative numbers or zero, which would corrupt comparisons; tracking an explicit size integer avoids this",explanation:"If the stream consists of negative integers like [-50, -10, -3], a 0 or -1 sentinel would falsely block valid stream numbers."},{id:17,question:"If you extract the minimum element repeatedly from the final size-K Min-Heap until it is empty, in what order do the Top-K elements emerge?",options:["Ascending order (from K-th largest up to 1st largest)","Descending order (from 1st largest down to K-th largest)","Original stream arrival order","Random order depending on compiler optimization"],answer:"Ascending order (from K-th largest up to 1st largest)",explanation:"Popping the root of a Min-Heap repeatedly always yields the smallest remaining element first, producing ascending order in O(K log K) time."},{id:18,question:"How can you print the final Top-K elements in DESCENDING order (largest first) after extracting from the Min-Heap?",options:["Store each popped minimum from index K - 1 down to 0 in a temporary K-element array, or reverse the popped sequence","Simply read the raw Min-Heap array backwards from index K - 1 to 0","Multiply every heap element by -1 during output","Call heapifyUp(0) once"],answer:"Store each popped minimum from index K - 1 down to 0 in a temporary K-element array, or reverse the popped sequence",explanation:"A raw heap array is only partially ordered (parent <= children), not fully sorted. Extracting K times and filling backwards produces descending order in O(K log K)."},{id:19,question:"When K = 1, how does the size-1 Min-Heap algorithm behave on a stream of N elements?",options:["It tracks the single running maximum in O(N) total time and O(1) space","It fails because a heap cannot have size 1","It takes O(N log N) time","It returns the minimum element instead of the maximum"],answer:"It tracks the single running maximum in O(N) total time and O(1) space",explanation:"With K = 1, log2(1) = 0 swaps are ever needed! heap[0] simply updates whenever val > heap[0], matching a standard running-max loop."},{id:20,question:"When K equals N (you want all N elements in Top-N), what is the time complexity of the size-K Min-Heap approach?",options:["O(N log N)","O(N)","O(log N)","O(N^2)"],answer:"O(N log N)",explanation:"Substituting K = N into O(N log K) gives O(N log N), matching comparison-based sorting."},{id:21,question:"Which C deallocation sequence correctly frees a dynamically allocated MinHeap struct that owns a heap->data integer array?",options:["free(heap->data); heap->data = NULL; free(heap); heap = NULL;","free(heap); free(heap->data);","heap = NULL; free(heap);","Only free(heap); because C automatically frees nested pointers"],answer:"free(heap->data); heap->data = NULL; free(heap); heap = NULL;",explanation:"Freeing the parent struct first creates a use-after-free when accessing heap->data, and skipping free(heap->data) leaks the array. Always free inner buffers before the outer struct."},{id:22,question:"In createMinHeap(int k), if malloc succeeds for the MinHeap struct but fails (returns NULL) for heap->data, what must you do before returning or exiting?",options:["Call free(heap) so the struct allocation is not leaked","Leave heap allocated and try accessing heap->data[0]","Return heap with capacity = k and size = 0","Call free(heap->data) anyway"],answer:"Call free(heap) so the struct allocation is not leaked",explanation:"Partial allocation cleanup prevents memory leaks on allocation failure: always release already-acquired resources when a subsequent malloc fails."},{id:23,question:"Compare finding Top-10 largest values across 10,000,000 incoming network latency logs using full sorting vs a size-10 Min-Heap. Which statement is true?",options:["The size-10 Min-Heap uses ~40 bytes of heap array RAM and ~3.3 comparisons per eviction, avoiding storing 40 MB of logs","Full sorting is faster because quicksort has no constants","The size-10 Min-Heap requires storing all 10,000,000 logs first","Both approaches require O(N) auxiliary memory"],answer:"The size-10 Min-Heap uses ~40 bytes of heap array RAM and ~3.3 comparisons per eviction, avoiding storing 40 MB of logs",explanation:"With N = 10^7 and K = 10, O(K) space is tiny (~40 bytes for 4-byte ints) and O(N log K) performs vastly less work than O(N log N)."},{id:24,question:"In heapifyDown(heap, index), why must you compare heap->data[index] against the SMALLER of its two existing children rather than arbitrarily picking the left child?",options:["Swapping with the larger child would violate the Min-Heap property between the new parent and the smaller sibling","The right child is always smaller than the left child in a Min-Heap","Left children cannot be swapped in C","Picking the smaller child doubles the heap height"],answer:"Swapping with the larger child would violate the Min-Heap property between the new parent and the smaller sibling",explanation:"For the Min-Heap invariant (parent <= both children) to hold at the current node, the smaller child must rise to become the parent."},{id:25,question:"If a problem flips and asks for the Top-K SMALLEST elements in a live stream instead of the Top-K largest, how should your size-K heap change?",options:["Switch to a Max-Heap of size K and evict root[0] whenever incoming value < heap[0]","Keep using a Min-Heap of size K and evict whenever incoming value < heap[0]","Use a Min-Heap of size 2*K","It is impossible to find Top-K smallest in a stream with O(K) space"],answer:"Switch to a Max-Heap of size K and evict root[0] whenever incoming value < heap[0]",explanation:"By symmetry, to guard the K smallest items, the largest of those K items must sit at root[0] as the gatekeeper—which is a Max-Heap of size K!"}],ne=`================================================================================\r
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
`,Y=`/**\r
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
`,q=[12,5,40,8,99,23,60],_=3;function re(w,m){const l=[...w];let n=m,y=0;const u=[];for(;n>0;){const c=Math.floor((n-1)/2);if(l[c]<=l[n])break;u.push(`swap idx ${c} (${l[c]}) ↔ idx ${n} (${l[n]})`),[l[c],l[n]]=[l[n],l[c]],y+=1,n=c}return{heap:l,finalIdx:n,swaps:y,trace:u}}function ie(w,m){const l=[...w];let n=m,y=0;const u=[];for(;;){let c=n;const d=2*n+1,j=2*n+2;if(d<l.length&&l[d]<l[c]&&(c=d),j<l.length&&l[j]<l[c]&&(c=j),c===n)break;u.push(`swap idx ${n} (${l[n]}) ↔ idx ${c} (${l[c]})`),[l[n],l[c]]=[l[c],l[n]],y+=1,n=c}return{heap:l,finalIdx:n,swaps:y,trace:u}}function xe(){const w=g.useRef([]),[m,l]=g.useState(_),[n,y]=g.useState(q.map((t,a)=>({uid:a,value:t,status:"pending"}))),[u,c]=g.useState(0),[d,j]=g.useState([]),[V,T]=g.useState([]),[S,M]=g.useState({type:"idle",headline:"Stream ready (K = 3). Click 'Feed Next Number' to send 12 into the size-3 Min-Heap.",detail:"Notice how heap[0] becomes the Gatekeeper once all 3 VIP seats are occupied."}),[A,O]=g.useState([]),[X,L]=g.useState(0),[J,E]=g.useState(0),[F,R]=g.useState(""),[$,I]=g.useState(!1);g.useEffect(()=>{const t=new IntersectionObserver(a=>{a.forEach(r=>{r.isIntersecting&&r.target.classList.add("is-visible")})},{threshold:.08});return w.current.forEach(a=>{a&&t.observe(a)}),()=>t.disconnect()},[]);const N=t=>{t&&!w.current.includes(t)&&w.current.push(t)},W=(t,a=null)=>{const r=a!==null?a:n.length,o=A.length+1;if(d.length<m){const x=[...d.map(s=>s.value),t],i=[...[...d,{uid:r,value:t}]];let h=i.length-1,K=0;const k=[];for(;h>0;){const s=Math.floor((h-1)/2);if(i[s].value<=i[h].value)break;k.push(`swap[${s}↔${h}]`),[i[s],i[h]]=[i[h],i[s]],K+=1,h=s}const z=re(x,x.length-1);j(i),T([h]),L(s=>s+Math.max(1,K)),E(s=>s+z.swaps),y(s=>a!==null?s.map(f=>f.uid===a?{...f,status:"in-heap"}:f):[...s,{uid:r,value:t,status:"in-heap"}]);const P=i[0].value,H=K>0?`Inserted ${t} and bubbled up (${k.join(", ")}).`:`Inserted ${t} at index ${h} (already satisfies Min-Heap invariant).`;M({type:"fill",headline:`Step ${o}: FILL (${i.length}/${m} seats used) — Seated ${t}`,detail:`${H} Current Gatekeeper heap[0] = ${P}.`}),O(s=>[{step:o,val:t,kind:"FILL",msg:`${H} Heap: [${i.map(f=>f.value).join(", ")}]`},...s]);return}const p=d[0];if(L(x=>x+1),t>p.value){const x=p.uid,v=p.value,i=[...d];i[0]={uid:r,value:t};let h=0,K=0;const k=[],z=[0];for(;;){let s=h;const f=2*h+1,b=2*h+2;if(f<i.length&&i[f].value<i[s].value&&(s=f),b<i.length&&i[b].value<i[s].value&&(s=b),s===h)break;k.push(`swap idx ${h} (${i[h].value}) ↔ idx ${s} (${i[s].value})`),[i[h],i[s]]=[i[s],i[h]],K+=1,z.push(s),h=s}const P=ie([t,...d.slice(1).map(s=>s.value)],0);j(i),T(z),E(s=>s+P.swaps),y(s=>{const f=s.map(b=>b.uid===x?{...b,status:"evicted"}:a!==null&&b.uid===a?{...b,status:"in-heap"}:b);return a===null?[...f,{uid:r,value:t,status:"in-heap"}]:f});const H=K>0?`Sifted down in O(log K): ${k.join(", ")}.`:`No sift-down swap needed: ${t} is already smaller than or equal to its children.`;M({type:"evict",headline:`Step ${o}: EVICT ${v} -> Admit ${t} (since ${t} > ${v})`,detail:`${H} New Gatekeeper heap[0] = ${i[0].value}.`}),O(s=>[{step:o,val:t,kind:"EVICT",msg:`${t} beat Gatekeeper ${v}. ${H} Heap: [${i.map(f=>f.value).join(", ")}]`},...s])}else T([0]),y(x=>a!==null?x.map(v=>v.uid===a?{...v,status:"rejected"}:v):[...x,{uid:r,value:t,status:"rejected"}]),M({type:"reject",headline:`Step ${o}: REJECT ${t} in O(1) (since ${t} <= Gatekeeper ${p.value})`,detail:`0 swaps performed! All ${m} seated elements are already at least ${p.value}, so ${t} cannot enter Top-${m}.`}),O(x=>[{step:o,val:t,kind:"REJECT",msg:`Rejected ${t} <= Gatekeeper ${p.value} in O(1) with 0 swaps.`},...x])},G=()=>{if(u>=n.length)return;const t=n[u];W(t.value,t.uid),c(a=>a+1)},C=(t=null)=>{const a=t!==null?t:parseInt(F,10);isNaN(a)||(I(!1),W(a,null),c(r=>r+1),t===null&&R(""))},Q=(t=m)=>{I(!1),l(t),y(q.map((a,r)=>({uid:r,value:a,status:"pending"}))),c(0),j([]),T([]),L(0),E(0),O([]),R(""),M({type:"idle",headline:`Stream reset (K = ${t}). Click 'Feed Next Number' to send ${q[0]} into the Min-Heap.`,detail:`Gatekeeper heap[0] will guard the Top-${t} VIP threshold once ${t} items arrive.`})};g.useEffect(()=>{if(!$)return;if(u>=n.length){I(!1);return}const t=setTimeout(()=>{G()},1150);return()=>clearTimeout(t)});const B=[...d].map(t=>t.value).sort((t,a)=>a-t),U=d.length>0?Math.max(...d.map(t=>t.value)):null,D=[{x:180,y:46},{x:92,y:128},{x:268,y:128},{x:46,y:196}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Finding Top-K Largest Elements in a Stream using a Min-Heap of size K"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Discover why tracking the ",e.jsx("strong",{className:"text-amber-300",children:"smallest gatekeeper"})," inside a tiny size-K Min-Heap solves massive real-time Top-K stream problems in ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"O(N log K)"})," time and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(K)"})," memory."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-205"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The VIP Gatekeeper Intuition"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Discussion"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🎟️"})," The 3-Seat VIP Lounge & The Door Gatekeeper"]}),e.jsxs("p",{children:["Imagine you manage a concert VIP lounge that has ",e.jsx("strong",{className:"text-white",children:"only K = 3 seats"}),", and fans keep arriving in a long, endless line (a data stream). You want the lounge to always hold the ",e.jsx("strong",{className:"text-emerald-300",children:"3 highest-scoring VIPs"})," seen so far."]}),e.jsxs("p",{children:["When a new fan walks up to the door, do you need to ask the ",e.jsx("em",{children:"richest"})," VIP inside the lounge? ",e.jsx("strong",{className:"text-rose-300",children:"No!"})," You only need to know the score of the ",e.jsx("strong",{className:"text-amber-300",children:"weakest VIP currently seated inside"})," (the person barely hanging on to Seat #3). Put that weakest VIP right by the door as your ",e.jsx("strong",{className:"text-cyan-300",children:"Gatekeeper (heap[0])"}),":"]}),e.jsxs("ul",{className:"list-disc list-inside text-xs sm:text-sm text-slate-300 space-y-1 pl-1",children:[e.jsxs("li",{children:["If the newcomer's score is ",e.jsx("span",{className:"text-rose-300 font-mono",children:"≤ heap[0]"}),", turn them away at the door instantly in ",e.jsx("span",{className:"text-emerald-300 font-mono",children:"O(1)"})," time!"]}),e.jsxs("li",{children:["If the newcomer's score is ",e.jsx("span",{className:"text-emerald-300 font-mono",children:"> heap[0]"}),", evict that weakest VIP, give the newcomer the seat, and let the new weakest of the 3 step up to the door in ",e.jsx("span",{className:"text-cyan-300 font-mono",children:"O(log K)"})," time!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, the question asks for the Top-K LARGEST elements. My first instinct was to build a Max-Heap of size K. Why is everyone saying Min-Heap?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Great question, Swadeep! Suppose your size-3 Max-Heap currently holds 99 at the root, with 40 and 23 as leaves. Now 60 arrives from the stream. Looking at the root 99 tells you nothing about whether 60 beats 23—and you cannot evict 23 in O(1) because the smallest element is hiding down in the leaves! A Min-Heap flips the door open: the K-th largest sits right at heap[0].”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsx("em",{children:"“Oh! So when 60 beats the gatekeeper 23, should we call popMin() and then push(60)? Or can we do it faster?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Sharp observation, Tuhina! Calling popMin() plus push(60) does two O(log K) passes. Instead, overwrite heap[0] = 60 directly and run a single heapifyDown(0). One pass, half the swaps!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“Sir, what if a duplicate arrives—say our heap holds [40, 99, 60] and another 40 arrives? Should we evict 40 for 40?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Never! Check strictly val > heap[0]. If val ≤ heap[0], rejecting in O(1) keeps the exact same Top-3 ","{40, 60, 99}"," without wasting a single swap. Whereas if 99 arrives again, 99 > 40 will rightly evict 40.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“And if a live server emits 50 million latency numbers a day and we only want the Top 5 slowest requests, our Min-Heap stays just 20 bytes of RAM forever!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Spot on, Debangshu! Sorting 50 million integers would blow through memory; a size-K Min-Heap handles an infinite stream in O(K) space.”"})]})]})]})]})]})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📡"})," Stream Top-K Simulator (Min-Heap of Size K = ",m,")"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Feed [12, 5, 40, 8, 99, 23, 60] one by one and watch the Gatekeeper at heap[0] defend the VIP seats"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-300",children:["Gatekeeper heap[0]: ",e.jsx("strong",{className:"text-white",children:d.length>0?d[0].value:"—"})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Comparisons: ",e.jsx("strong",{className:"text-white",children:X})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Swaps: ",e.jsx("strong",{className:"text-white",children:J})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Live Incoming Data Stream:"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] font-mono",children:[e.jsx("span",{className:"text-emerald-300",children:"● In Heap"}),e.jsx("span",{className:"text-amber-300",children:"● Evicted"}),e.jsx("span",{className:"text-rose-300",children:"● Rejected O(1)"}),e.jsx("span",{className:"text-slate-400",children:"● Pending"})]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2.5 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80",children:n.map((t,a)=>{const r=a===u&&t.status==="pending";let o="bg-slate-900 border-slate-700 text-slate-400",p="waiting";return t.status==="in-heap"?(o="bg-emerald-950/70 border-emerald-500/70 text-emerald-200 shadow-md shadow-emerald-950/60",p="in heap"):t.status==="evicted"?(o="bg-amber-950/40 border-amber-600/50 text-amber-300/80 line-through",p="evicted"):t.status==="rejected"?(o="bg-rose-950/40 border-rose-600/50 text-rose-300/80",p="skip O(1)"):r&&(o="bg-cyan-950/80 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/30 scale-105",p="next up"),e.jsxs("div",{className:`flex flex-col items-center px-3.5 py-2 rounded-xl border transition-all duration-300 min-w-[64px] ${o}`,children:[e.jsx("span",{className:"text-[10px] font-mono opacity-80",children:p}),e.jsx("span",{className:"text-base font-bold",children:t.value})]},t.uid)})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-semibold text-cyan-300 uppercase tracking-wider",children:["Size-",m," Min-Heap Tree & 1D Array"]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["size: ",d.length," / ",m]})]}),e.jsx("div",{className:"w-full flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 360 220",className:"w-full max-w-md h-48 overflow-visible",children:[d.map((t,a)=>{if(a===0)return null;const r=Math.floor((a-1)/2),o=D[r],p=D[a];return!o||!p?null:e.jsx("line",{x1:o.x,y1:o.y,x2:p.x,y2:p.y,stroke:"#334155",strokeWidth:"2.5"},`edge-${a}`)}),Array.from({length:m}).map((t,a)=>{const r=D[a];if(!r)return null;const o=d[a],p=a===0,x=V.includes(a);return e.jsxs("g",{children:[e.jsx("circle",{cx:r.x,cy:r.y,r:"24",fill:o?p?"#451a03":x?"#083344":"#064e3b":"#0f172a",stroke:o?p?"#f59e0b":x?"#22d3ee":"#10b981":"#334155",strokeDasharray:o?void 0:"4 4",strokeWidth:x?"3.5":"2.5"}),e.jsx("text",{x:r.x,y:r.y+5,textAnchor:"middle",className:"font-mono font-bold text-sm",fill:o?"#f8fafc":"#64748b",children:o?o.value:"empty"}),e.jsx("text",{x:r.x,y:r.y+39,textAnchor:"middle",className:"font-mono text-[10px]",fill:p&&o?"#fbbf24":"#94a3b8",children:p?"heap[0] · GATEKEEPER":`heap[${a}]`})]},`node-${a}`)})]})}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"text-[11px] font-mono text-slate-400",children:["Contiguous C Memory Buffer (heap[0..",m-1,"]):"]}),e.jsx("div",{className:"grid grid-cols-3 sm:grid-cols-4 gap-2",children:Array.from({length:m}).map((t,a)=>{const r=d[a],o=a===0;return e.jsxs("div",{className:`rounded-lg border px-3 py-2 text-center font-mono ${r?o?"bg-amber-950/40 border-amber-500/60 text-amber-200":"bg-slate-900 border-emerald-500/40 text-emerald-200":"bg-slate-950 border-slate-800 border-dashed text-slate-600"}`,children:[e.jsxs("div",{className:"text-[10px] text-slate-400",children:["idx [",a,"]"]}),e.jsx("div",{className:"text-sm font-bold",children:r?r.value:"—"})]},`arr-${a}`)})})]})]}),e.jsxs("div",{className:"lg:col-span-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-rose-500/30 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Why NOT a Max-Heap of Size ",m,"?"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:d.length===0?e.jsxs(e.Fragment,{children:["Once elements enter, a ",e.jsx("strong",{className:"text-rose-200",children:"Max-Heap"})," puts the ",e.jsx("em",{children:"overall maximum"})," at index 0. You would have no O(1) way to see or kick out the weakest candidate!"]}):e.jsxs(e.Fragment,{children:["A Max-Heap on ",e.jsxs("span",{className:"font-mono text-slate-200",children:["[ ",d.map(t=>t.value).join(", ")," ]"]})," would put ",e.jsx("strong",{className:"text-rose-300",children:U})," at root[0]. Knowing ",U," tells you nothing about the cutoff bar! Our ",e.jsx("strong",{className:"text-amber-300",children:"Min-Heap"})," puts ",e.jsx("strong",{className:"text-amber-300",children:d[0].value})," at root[0] so any newcomer is judged in O(1)."]})})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🏆"})," Current Top-",m," Largest (Descending)"]}),B.length===0?e.jsx("p",{className:"text-xs font-mono text-slate-500",children:"Heap is currently empty."}):e.jsx("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:B.map((t,a)=>e.jsxs("span",{className:"px-3 py-1 rounded-lg bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 font-mono text-sm font-bold",children:["#",a+1,": ",t]},`top-${a}`))})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2 flex-1",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Decision Trace Log"}),e.jsx("div",{className:"max-h-32 overflow-y-auto space-y-1.5 pr-1 font-mono text-[11px]",children:A.length===0?e.jsx("p",{className:"text-slate-500",children:"No stream items processed yet."}):A.map(t=>e.jsxs("div",{className:"text-slate-300 border-b border-slate-900 pb-1",children:[e.jsxs("span",{className:`font-bold mr-1.5 ${t.kind==="EVICT"?"text-amber-300":t.kind==="REJECT"?"text-rose-300":"text-cyan-300"}`,children:["[",t.kind,"]"]}),e.jsx("span",{children:t.msg})]},t.step))})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsxs("button",{onClick:G,disabled:u>=n.length,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"}),e.jsx("span",{children:u<n.length?`Feed Next (${n[u].value})`:"Preset Stream Complete"})]}),e.jsx("button",{onClick:()=>I(t=>!t),disabled:u>=n.length&&!$,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 font-semibold text-sm transition-all border border-slate-700",children:$?"⏸ Pause":"▶ Auto-Play"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:F,onChange:t=>R(t.target.value),onKeyDown:t=>{t.key==="Enter"&&C(null)},placeholder:"Custom int",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsx("button",{onClick:()=>C(null),className:"px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition-all",children:"+ Feed Value"})]}),e.jsx("button",{onClick:()=>C(3),className:"px-3 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900/70 text-rose-200 border border-rose-700/60 text-xs font-mono transition-all",children:"Test 3 (Reject)"}),e.jsx("button",{onClick:()=>C(150),className:"px-3 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/70 text-amber-200 border border-amber-700/60 text-xs font-mono transition-all",children:"Test 150 (Evict)"}),e.jsx("button",{onClick:()=>Q(_),className:"px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-sm transition-all border border-slate-700 ml-auto",children:"Reset (K=3)"})]}),e.jsxs("div",{className:`rounded-xl p-4 font-mono text-xs border space-y-1 ${S.type==="evict"?"bg-amber-950/30 border-amber-500/40 text-amber-200":S.type==="reject"?"bg-rose-950/30 border-rose-500/40 text-rose-200":S.type==="fill"?"bg-emerald-950/30 border-emerald-500/40 text-emerald-200":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("div",{className:"font-bold text-sm",children:S.headline}),e.jsx("div",{className:"opacity-90",children:S.detail})]})]})}),e.jsxs("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics, Complexity & Corner Cases"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Phase 1: Filling the First K Seats"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["While ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"heap->size < K"}),", every arriving stream value is appended to the end of the array and bubbled up using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"heapifyUp"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Time per warm-up element: ",e.jsx("span",{className:"text-emerald-300 font-mono",children:"O(log K)"}),"."]}),e.jsxs("li",{children:["After K elements arrive, ",e.jsx("code",{className:"text-amber-300 font-mono",children:"heap[0]"})," holds the K-th largest value."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Phase 2: Replace-Root Optimization"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Once full, when ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"val > heap[0]"}),", overwrite ",e.jsx("code",{className:"text-amber-300 font-mono",children:"heap[0] = val"})," directly and run one ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"heapifyDown(0)"})," pass."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Avoids doing ",e.jsx("code",{className:"font-mono",children:"popMin()"})," + ",e.jsx("code",{className:"font-mono",children:"push()"})," (cuts tree traversals in half!)."]}),e.jsxs("li",{children:["Always compare parent against the ",e.jsx("em",{children:"smaller"})," of its two children."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Instant O(1) Rejection & Ties"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{className:"text-rose-300 font-mono",children:"val ≤ heap[0]"}),", ignore the value immediately. All K seated items are already at least ",e.jsx("code",{className:"font-mono",children:"heap[0]"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Cost: single integer comparison in L1 cache (",e.jsx("span",{className:"text-emerald-300 font-mono",children:"O(1)"}),", 0 swaps)."]}),e.jsxs("li",{children:["Ties equal to ",e.jsx("code",{className:"font-mono",children:"heap[0]"})," do not trigger unnecessary heapify work."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Corner Cases & C Safety Guards"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Production streaming code must handle small streams, negative values, and deterministic C heap cleanup without sentinel hacks."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Stream shorter than K (",e.jsx("code",{className:"font-mono",children:"N < K"}),"): return all ",e.jsx("code",{className:"font-mono",children:"heap->size"})," items."]}),e.jsxs("li",{children:["Negative inputs: track explicit ",e.jsx("code",{className:"font-mono",children:"size"})," instead of ",e.jsx("code",{className:"font-mono",children:"-1"})," sentinels."]}),e.jsxs("li",{children:["Free ",e.jsx("code",{className:"font-mono",children:"heap->data"})," before ",e.jsx("code",{className:"font-mono",children:"heap"})," and neutralize pointers to ",e.jsx("code",{className:"font-mono",children:"NULL"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Asymptotic Complexity Summary (N Stream Items, Top K)"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2.5 pr-4",children:"Strategy"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Time Complexity"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Auxiliary Space"}),e.jsx("th",{className:"py-2.5",children:"Handles Infinite Stream?"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-300",children:"Sort Entire Array"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"O(N log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-rose-300",children:"No (needs all N in RAM)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-300",children:"Max-Heap of Size N"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"O(N + K log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-rose-300",children:"No (stores entire stream)"})]}),e.jsxs("tr",{className:"bg-emerald-950/20",children:[e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"Min-Heap of Size K (Ours)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N log K)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(K)"}),e.jsx("td",{className:"py-2.5 text-emerald-300 font-bold",children:"Yes! Constant RAM in N"})]})]})]})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(ae,{code:Y,initialCode:Y,title:"ExampleDiscussionFindingTopKLaDemo.c"})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{title:"Topic 5 Mastery Check: Top-K Stream via Min-Heap",subtitle:"25 concept & C implementation questions covering the Gatekeeper invariant, replace-root optimization, and corner cases",questions:se})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(te,{content:ne,title:"DSA Topic 5 Note - Top-K Largest in a Stream (Min-Heap of Size K)"})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{topicName:"Top-K Largest Elements in a Stream (Min-Heap of Size K)",note:"Whenever a problem asks for the Top-K LARGEST items from a stream, pause before reaching for a Max-Heap! Ask yourself: who stands at the door to keep small numbers out? The weakest of the K winners—and that is a Min-Heap root."})})]})]})}export{xe as default};
