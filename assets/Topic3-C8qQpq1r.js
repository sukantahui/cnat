import{b as m,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as se}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ie}from"./FAQTemplate-16IfroqC.js";import{P as ne}from"./PlainTextPrint-C6NaUtnE.js";import{E as oe}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const le=[{id:1,level:"basic",question:"How does a Priority Queue differ from a standard FIFO Queue in data structure behavior?",options:["It always dequeues the element with the highest (or lowest) priority rather than the oldest element","It only permits insertion and deletion from the same end like a stack","It requires all elements to be sorted in RAM at all times","It restricts stored elements to 8-bit unsigned integers"],answer:"It always dequeues the element with the highest (or lowest) priority rather than the oldest element",explanation:"Unlike a FIFO queue where arrival order strictly dictates service order, a Priority Queue always serves the item with the most urgent priority key first, just like an Emergency Room triage desk."},{id:2,level:"basic",question:"Why is a binary heap backed by a dynamic array preferred over an unsorted array or sorted array for a Priority Queue?",options:["It achieves O(log N) amortized enqueue, O(log N) dequeue, and O(1) peek instead of O(N) on one of the operations","It guarantees O(1) worst-case time for both enqueue and dequeue","It removes the need for any comparison function","It eliminates the need to track the current number of elements"],answer:"It achieves O(log N) amortized enqueue, O(log N) dequeue, and O(1) peek instead of O(N) on one of the operations",explanation:"An unsorted array suffers O(N) dequeue scans, while a sorted array suffers O(N) element shifts on enqueue. A binary heap balances both operations at O(log N) while keeping peek at O(1)."},{id:3,level:"basic",question:"In the generic C struct `PriorityQueue`, what is the purpose of the `void **data` member?",options:["It points to a dynamically allocated array of generic `void *` pointers, each pointing to a caller-supplied item","It stores a doubly linked list of heap nodes in reverse order","It holds a 2D matrix of integer priorities with fixed rows","It points to the read-only code segment of the comparator function"],answer:"It points to a dynamically allocated array of generic `void *` pointers, each pointing to a caller-supplied item",explanation:"Because `data` has type `void **`, `data[i]` is a `void *` that can reference any struct (ER patient, graph edge, OS task, or Huffman node) without rewriting the heap logic."},{id:4,level:"basic",question:"What role does the comparator function pointer `int (*cmp)(const void *a, const void *b)` play inside a generic Priority Queue?",options:["It decouples ordering policy from heap mechanics so the same code supports Max-PQ, Min-PQ, and custom structs","It allocates extra heap memory whenever the array becomes full","It converts floating-point priorities into strings before printing","It automatically frees deallocated nodes after `dequeue`"],answer:"It decouples ordering policy from heap mechanics so the same code supports Max-PQ, Min-PQ, and custom structs",explanation:"By delegating priority comparison to `cmp`, flipping `cmp(a, b) > 0` switches between Max-Priority and Min-Priority or compares multi-field structs without touching sift-up or sift-down."},{id:5,level:"basic",question:"In a 0-indexed array heap, where is the highest-priority item always located after heap invariants are restored?",options:["At index 0 (`pq->data[0]`)","At index `pq->size - 1`","At index `pq->capacity / 2`","At index `(pq->size - 1) / 2`"],answer:"At index 0 (`pq->data[0]`)",explanation:"Both Max-Heaps and Min-Heaps keep the extreme-priority element at the tree root, which maps to `data[0]` in 0-based array representation, making `pq_peek()` an O(1) lookup."},{id:6,level:"basic",question:"What is the time complexity of `pq_peek(const PriorityQueue *pq)` on a non-empty binary heap priority queue?",options:["O(1)","O(log N)","O(N)","O(N log N)"],answer:"O(1)",explanation:"Peeking only checks `pq->size == 0` and reads `pq->data[0]` directly without modifying the heap or calling sift-down, so it executes in constant O(1) time."},{id:7,level:"moderate",question:"In `pq_create(size_t initial_cap, PQComparator cmp)`, what should happen if `cmp` is `NULL`?",options:["Return `NULL` immediately because the heap cannot compare items without a comparator","Proceed normally and sort items by raw memory address","Allocate `data` first and wait until the first `dequeue` to fail","Cast `initial_cap` to a function pointer as a fallback"],answer:"Return `NULL` immediately because the heap cannot compare items without a comparator",explanation:"Calling a `NULL` function pointer during sift-up or sift-down causes undefined behavior / segmentation fault. Validating `cmp != NULL` in `pq_create` prevents invalid queue creation."},{id:8,level:"moderate",question:"When `pq->size == pq->capacity` during `pq_enqueue`, why do we double `capacity` (`new_cap = pq->capacity * 2`) instead of increasing it by 1 slot?",options:["Doubling yields O(1) amortized resize cost per enqueue, whereas +1 growth causes O(N^2) total pointer copies over N insertions","C's `realloc()` function refuses to grow buffers by odd numbers","Doubling guarantees that `pq_dequeue` runs in O(1) time","Increasing by 1 corrupts the parent index formula `(i - 1) / 2`"],answer:"Doubling yields O(1) amortized resize cost per enqueue, whereas +1 growth causes O(N^2) total pointer copies over N insertions",explanation:"Geometric growth (2x) copies at most 1 + 2 + 4 + ... + N <= 2N pointers across N insertions, averaging O(1) copy work per insertion. Linear (+1) growth copies 1 + 2 + ... + N = O(N^2)."},{id:9,level:"moderate",question:"Why is writing `pq->data = realloc(pq->data, new_size);` directly considered a dangerous C bug?",options:["If `realloc` fails and returns `NULL`, overwriting `pq->data` loses the only pointer to the existing array, causing a memory leak","`realloc` always frees `pq->data` even when allocation fails","`realloc` cannot resize arrays of `void *` pointers","It automatically zeroes out `pq->size` on success"],answer:"If `realloc` fails and returns `NULL`, overwriting `pq->data` loses the only pointer to the existing array, causing a memory leak",explanation:"On failure, `realloc` returns `NULL` while leaving the original memory block intact. Capturing the result in a temporary `void **resized` preserves `pq->data` so the caller can recover or clean up safely."},{id:10,level:"moderate",question:"Which sequence of steps accurately describes `pq_enqueue` in a dynamic array binary heap?",options:["Ensure capacity (doubling if full), place item at `data[size]`, increment `size`, and sift up toward index 0 while better than parent","Place item at `data[0]`, shift all existing elements right by 1, and increment `size`","Insert item at `data[size]` and run sift-down from index `size - 1`","Append item at `data[size]` and run `qsort` over the whole array"],answer:"Ensure capacity (doubling if full), place item at `data[size]`, increment `size`, and sift up toward index 0 while better than parent",explanation:"Appending at the end preserves the complete binary tree shape, and sifting up restores the heap-order property along a single root-to-leaf path of length at most floor(log2 N)."},{id:11,level:"moderate",question:"In a 0-indexed binary heap, if a node is at index `i > 0`, what is the index of its parent?",options:["`(i - 1) / 2`","`i / 2`","`(i + 1) / 2`","`2 * i - 1`"],answer:"`(i - 1) / 2`",explanation:"In 0-based indexing, root 0 has children 1 and 2 (`(1-1)/2 = 0`, `(2-1)/2 = 0`), node 1 has children 3 and 4 (`(3-1)/2 = 1`, `(4-1)/2 = 1`), and generally `(i - 1) / 2` gives the parent."},{id:12,level:"moderate",question:"Which step happens immediately after saving `top = pq->data[0]` inside `pq_dequeue`?",options:["Copy `pq->data[--pq->size]` into `pq->data[0]` and sift down from index 0","Shift `pq->data[1 .. size-1]` left by one position","Set `pq->data[0] = NULL` and increment `pq->size`","Swap `pq->data[0]` with `pq->data[1]` only"],answer:"Copy `pq->data[--pq->size]` into `pq->data[0]` and sift down from index 0",explanation:"Replacing the removed root with the last leaf (`data[--size]`) preserves the complete binary tree structure in O(1), and sifting down restores heap order in O(log N)."},{id:13,level:"moderate",question:"During sift-down at index `i`, why must we check `right < pq->size` before calling `pq->cmp(pq->data[right], pq->data[left])`?",options:["A node with a valid left child (`2*i + 1 < size`) might have no right child (`2*i + 2 == size`), so reading `data[right]` without bounds checking reads out-of-bounds memory","Because `left` is always greater than `right` in C integer arithmetic","Because the right child is stored at index `2*i` instead of `2*i + 2`","To ensure `pq->capacity` is doubled before comparison"],answer:"A node with a valid left child (`2*i + 1 < size`) might have no right child (`2*i + 2 == size`), so reading `data[right]` without bounds checking reads out-of-bounds memory",explanation:"In a complete binary tree, the last internal node often has only a left child. Short-circuiting `right < pq->size` prevents dereferencing an uninitialized or out-of-bounds slot."},{id:14,level:"moderate",question:"What should `pq_dequeue` return when `pq == NULL` or `pq->size == 0`?",options:["`NULL` safely without modifying `pq->size` or accessing `pq->data[0]`","An uninitialized `void *` pointer from `pq->data[-1]`","The stale pointer previously stored at `pq->data[0]`","It should decrement `pq->size` to `-1` and return `pq->data[0]`"],answer:"`NULL` safely without modifying `pq->size` or accessing `pq->data[0]`",explanation:"Since `size` is an unsigned `size_t`, decrementing `0` wraps around to `SIZE_MAX`! Checking `pq == NULL || pq->size == 0` first is critical to prevent unsigned underflow and segfaults."},{id:15,level:"moderate",question:"Suppose `size_t` is used for `pq->size`. What catastrophic bug occurs if you forget `if (pq->size == 0) return NULL;` before executing `pq->data[--pq->size]`?",options:["Unsigned integer underflow wraps `pq->size` from `0` to `SIZE_MAX` (e.g., `18446744073709551615`), causing out-of-bounds memory access","The compiler automatically converts `size_t` to `float`","`pq->size` stops at `0` because `size_t` saturates at zero","`pq->capacity` resets to `0` automatically"],answer:"Unsigned integer underflow wraps `pq->size` from `0` to `SIZE_MAX` (e.g., `18446744073709551615`), causing out-of-bounds memory access",explanation:"Unlike signed integers, `size_t` is unsigned; decrementing `0` wraps modulo 2^64 (or 2^32), making `2*i + 1 < pq->size` true across huge garbage indices and triggering a crash."},{id:16,level:"basic",question:"In an ER Triage Priority Queue, two patients arrive with the exact same priority `8`: `#104` arrives before `#109`. How can the comparator guarantee FIFO tie-breaking?",options:["When priorities are equal, compare monotonic arrival `id`s and return `> 0` for the smaller `id`","Always return `0` from the comparator whenever priorities are equal","Double the queue capacity whenever two priorities match","Store both patients inside `pq->data[0]`"],answer:"When priorities are equal, compare monotonic arrival `id`s and return `> 0` for the smaller `id`",explanation:"A binary heap is not naturally stable on ties because swaps can reorder equal keys. Including a strictly increasing `id` (or timestamp) as a tie-breaker in `cmp` restores deterministic FIFO fairness."},{id:17,level:"advanced",question:"If an ER Priority Queue starts with `capacity = 2`, after how many total `enqueue` operations (with zero `dequeue`s) will `capacity` become `8`?",options:["On the 5th enqueue (size becomes 5, forcing capacity to double from 4 to 8)","On the 3rd enqueue","On the 4th enqueue","On the 8th enqueue"],answer:"On the 5th enqueue (size becomes 5, forcing capacity to double from 4 to 8)",explanation:"Enqueue 1 & 2 fit in cap=2. Enqueue 3 triggers 2->4. Enqueue 4 fits in cap=4 (size=4). Enqueue 5 sees size==capacity (4==4) and triggers 4->8."},{id:18,level:"moderate",question:"When `pq_destroy(PriorityQueue *pq, void (*free_item)(void *))` runs while 3 items remain in the queue, why does it accept a `free_item` callback?",options:["Because `PriorityQueue` only holds opaque `void *` pointers and cannot know whether items were heap-allocated individually or need custom destructor cleanup","Because `free(pq->data)` automatically frees every struct pointed to by `data[i]`","Because `free_item` is required by C99 to free `size_t` variables","To re-sort the remaining items before program exit"],answer:"Because `PriorityQueue` only holds opaque `void *` pointers and cannot know whether items were heap-allocated individually or need custom destructor cleanup",explanation:"Calling `free(pq->data)` only releases the array of pointers, not the `TriageTask` structs those pointers point to. Passing `free` (or a custom destructor) lets `pq_destroy` clean up un-dequeued payloads without leaks."},{id:19,level:"moderate",question:"What happens if the caller stores pointers to stack-allocated local structs (or static constants) inside `PriorityQueue`?",options:["Pass `NULL` as `free_item` to `pq_destroy`, and ensure those stack structs outlive the `PriorityQueue`","Pass `free` as `free_item` to `pq_destroy` anyway","The `PriorityQueue` automatically copies stack structs onto the heap","`pq_peek()` will return `NULL` for stack structs"],answer:"Pass `NULL` as `free_item` to `pq_destroy`, and ensure those stack structs outlive the `PriorityQueue`",explanation:"Calling `free()` on stack or static addresses is undefined behavior. Passing `free_item = NULL` skips item freeing while still freeing `pq->data` and `pq` itself."},{id:20,level:"advanced",question:"What is the key architectural trade-off between storing `void **data` (array of pointers) versus a contiguous `char *buffer` with `size_t elem_size` in a generic C Priority Queue?",options:["`void **data` avoids copying large structs during heap swaps (swapping only 8-byte pointers), whereas a flat `char *` buffer gives better cache locality for tiny payloads","`void **data` has O(1) dequeue while flat `char *` has O(N) dequeue","Flat `char *` buffers cannot use `realloc()` to grow capacity","`void **data` does not require a comparator function pointer"],answer:"`void **data` avoids copying large structs during heap swaps (swapping only 8-byte pointers), whereas a flat `char *` buffer gives better cache locality for tiny payloads",explanation:"Swapping two pointers takes 3 register moves regardless of struct size, whereas `memcpy` of a 256-byte struct on every sift step is costly. Conversely, small structs in a flat buffer avoid extra pointer indirection."},{id:21,level:"moderate",question:"In `pq_create`, why is `malloc(initial_cap * sizeof(*(pq->data)))` preferred over `malloc(initial_cap * sizeof(int))`?",options:["`sizeof(*(pq->data))` evaluates to `sizeof(void *)` (8 bytes on 64-bit, 4 bytes on 32-bit), preventing buffer under-allocation on 64-bit systems","`sizeof(int)` is always larger than `sizeof(void *)`","`sizeof(*(pq->data))` allocates space for the full `TriageTask` struct directly","`sizeof(int)` causes a syntax error inside `malloc`"],answer:"`sizeof(*(pq->data))` evaluates to `sizeof(void *)` (8 bytes on 64-bit, 4 bytes on 32-bit), preventing buffer under-allocation on 64-bit systems",explanation:"On LP64 platforms (64-bit Linux/Windows), `int` is 4 bytes while `void *` is 8 bytes. Using `sizeof(*(pq->data))` binds the allocation size directly to the pointer element type and prevents heap corruption."},{id:22,level:"moderate",question:"In `pq_destroy`, why is it good defensive practice to set `pq->data = NULL; pq->size = 0; pq->capacity = 0;` right before `free(pq)`?",options:["It neutralizes internal metadata in case any stale reference inspects the struct, helping catch use-after-free bugs early","It forces the OS to wipe all physical RAM pages immediately","It is mandatory in C11 for `free(pq)` to compile","It shrinks the executable binary size"],answer:"It neutralizes internal metadata in case any stale reference inspects the struct, helping catch use-after-free bugs early",explanation:"Clearing internal pointers and counters before freeing prevents accidental reuse of dangling `data` pointers and makes debugging use-after-free errors immediate and deterministic."},{id:23,level:"advanced",question:"Suppose we have a Max-PQ holding priorities `[9, 7, 5, 3, 2]` (0-indexed). After calling `pq_dequeue()`, which element is temporarily moved to index `0` BEFORE sift-down begins?",options:["`2` (from the last occupied slot, index 4)","`7` (the left child of root)","`5` (the right child of root)","`3` (index 3)"],answer:"`2` (from the last occupied slot, index 4)",explanation:"`pq_dequeue` saves root `9`, decrements `size` from 5 to 4, and moves `data[4]` (`2`) to `data[0]`. Sift-down then swaps `2` with `7` (larger child) and then `3`, producing `[7, 3, 5, 2]`."},{id:24,level:"advanced",question:"In Question 23, starting from `[9, 7, 5, 3, 2]`, what is the exact array state after `pq_dequeue()` finishes sift-down?",options:["`[7, 3, 5, 2]`","`[7, 5, 3, 2]`","`[7, 2, 5, 3]`","`[5, 7, 3, 2]`"],answer:"`[7, 3, 5, 2]`",explanation:"At `i = 0` (`2`), children are `7` (idx 1) and `5` (idx 2). `7` wins, so swap `2` and `7` -> `[7, 2, 5, 3]`. At `i = 1` (`2`), only child is `3` (idx 3). `3 > 2`, so swap `2` and `3` -> `[7, 3, 5, 2]`."},{id:25,level:"basic",question:"Which classic algorithms and systems directly rely on a Priority Queue backed by a binary heap?",options:["Dijkstra's shortest path, Prim's MST, Huffman coding tree construction, and OS/ER task schedulers","Binary search on a static sorted array and linear stack reversal","Bubble sort and hash table chaining exclusively","Singly linked list midpoint detection using fast and slow pointers"],answer:"Dijkstra's shortest path, Prim's MST, Huffman coding tree construction, and OS/ER task schedulers",explanation:"Whenever a system or algorithm repeatedly extracts the minimum-cost or maximum-priority item while dynamically inserting new candidates (Dijkstra, Prim, Huffman, schedulers), a heap-backed Priority Queue is the standard engine."}],de=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: Heaps, Priority Queues & Huffman Coding\r
Topic 3: Priority Queue Implementation in C\r
         (Generic Priority Queue Struct Backed by Dynamic Array Heap)\r
Mentor: Sukanta Hui (Barrackpore Lab, West Bengal)\r
================================================================================\r
\r
1. WHAT IS A PRIORITY QUEUE? (THE ER TRIAGE MENTAL MODEL)\r
--------------------------------------------------------------------------------\r
A normal FIFO queue serves whoever arrived first. A Priority Queue serves\r
whoever has the HIGHEST URGENCY (or lowest cost in a Min-PQ), regardless of\r
arrival order.\r
\r
Think of a Hospital Emergency Room (ER) triage desk:\r
  - A patient with a sprained ankle arrives at 9:00 AM (Priority 3).\r
  - A patient with a high fever arrives at 9:05 AM (Priority 7).\r
  - A cardiac arrest patient arrives at 9:06 AM (Priority 10).\r
Even though the sprain arrived first, the ER treats Priority 10 immediately!\r
\r
2. WHY BACK IT WITH A DYNAMIC ARRAY BINARY HEAP?\r
--------------------------------------------------------------------------------\r
Compare three candidate backing structures for N items:\r
  +------------------------+------------+--------------+---------+\r
  | Structure              | Enqueue    | Dequeue Top  | Peek    |\r
  +------------------------+------------+--------------+---------+\r
  | Unsorted Array         | O(1)       | O(N) scan    | O(N)    |\r
  | Sorted Array           | O(N) shift | O(1)         | O(1)    |\r
  | Binary Heap (Dynamic)  | O(log N)*  | O(log N)     | O(1)    |\r
  +------------------------+------------+--------------+---------+\r
  * Enqueue is O(log N) amortized because occasional capacity doubling is O(N)\r
    spread over N/2 insertions -> O(1) amortized resize + O(log N) sift-up.\r
\r
Why a DYNAMIC array instead of a fixed-size array?\r
  - Fixed array (MAX_QUEUE) wastes RAM if overestimated or overflows if full.\r
  - Dynamic array starts small (e.g., capacity = 2 or 4) and doubles via\r
    realloc() whenever size == capacity.\r
\r
3. THE GENERIC C STRUCT DESIGN\r
--------------------------------------------------------------------------------\r
In C, we make the Priority Queue generic (usable for ER patients, Dijkstra\r
edges, OS jobs, or Huffman nodes) by storing \`void **\` plus a comparator:\r
\r
  typedef int (*PQComparator)(const void *a, const void *b);\r
\r
  typedef struct {\r
      void **data;       /* Heap-allocated array of generic item pointers   */\r
      size_t size;       /* Number of active items currently in the heap    */\r
      size_t capacity;   /* Total allocated slots in data[]                 */\r
      PQComparator cmp;  /* > 0 if 'a' has higher priority than 'b'         */\r
  } PriorityQueue;\r
\r
Key insight:\r
  Flipping ONLY the comparator function turns a Max-Priority Queue into a\r
  Min-Priority Queue without changing a single line of heap code!\r
\r
4. SAFE CAPACITY DOUBLING WITH realloc()\r
--------------------------------------------------------------------------------\r
When size == capacity, double new_cap = capacity * 2:\r
\r
  void **resized = realloc(pq->data, new_cap * sizeof(*(pq->data)));\r
  if (resized == NULL) {\r
      /* pq->data is STILL valid! Return error cleanly without leaking it. */\r
      return 0;\r
  }\r
  pq->data = resized;\r
  pq->capacity = new_cap;\r
\r
TRAP: Never write \`pq->data = realloc(pq->data, ...);\` directly! If realloc()\r
returns NULL on out-of-memory, overwriting \`pq->data\` permanently leaks the\r
original buffer.\r
\r
Why double (2x) instead of growing by +1?\r
  - Growing by +1 copies 1 + 2 + 3 + ... + N = O(N^2) pointers over N inserts.\r
  - Doubling copies 2 + 4 + 8 + ... + N <= 2N pointers over N inserts -> O(1)\r
    amortized resize cost per enqueue!\r
\r
5. ZERO-BASED HEAP INDEX ARITHMETIC\r
--------------------------------------------------------------------------------\r
For any valid index \`i\` in \`0 <= i < size\`:\r
  - Parent index:      (i - 1) / 2       (only when i > 0)\r
  - Left child index:  2 * i + 1         (valid if < size)\r
  - Right child index: 2 * i + 2         (valid if < size)\r
  - Highest priority:  pq->data[0]       (root of the complete binary tree)\r
\r
6. CORE OPERATIONS STEP BY STEP\r
--------------------------------------------------------------------------------\r
A. PEEK -> O(1) worst-case\r
   1. Guard: if (pq == NULL || pq->size == 0) return NULL;\r
   2. Return pq->data[0].\r
\r
B. ENQUEUE (Push + Sift-Up) -> O(log N) amortized\r
   1. Guard against NULL queue/item; ensure size < capacity (double if full).\r
   2. Place new item at index i = pq->size; increment pq->size.\r
   3. While i > 0:\r
      parent = (i - 1) / 2;\r
      if (pq->cmp(pq->data[i], pq->data[parent]) > 0)\r
          swap(&pq->data[i], &pq->data[parent]), i = parent;\r
      else\r
          break;\r
\r
C. DEQUEUE (Extract Top + Sift-Down) -> O(log N) worst-case\r
   1. Guard: if (pq == NULL || pq->size == 0) return NULL;\r
   2. Save root = pq->data[0].\r
   3. Move last item to root: pq->data[0] = pq->data[--pq->size].\r
   4. Sift-down from i = 0 while left = 2*i + 1 < pq->size:\r
      - Pick best = left; if (right < pq->size && cmp(data[right], data[left]) > 0)\r
        best = right.\r
      - If cmp(data[best], data[i]) > 0, swap data[i] and data[best], i = best;\r
        else break.\r
   5. Return root.\r
\r
7. MEMORY OWNERSHIP & ZERO-LEAK CLEANUP\r
--------------------------------------------------------------------------------\r
Because \`data[]\` stores \`void *\` pointers to caller objects, ownership must\r
be explicit:\r
  - \`pq_dequeue()\` returns the \`void *\` payload to the caller; the caller is\r
    responsible for calling \`free(served)\` when done.\r
  - \`pq_destroy(pq, free_item)\` walks \`0 .. pq->size - 1\` calling \`free_item\`\r
    (if non-NULL) for any remaining items, then calls \`free(pq->data)\`, sets\r
    \`pq->data = NULL\`, and calls \`free(pq)\`.\r
\r
8. SUMMARY OF COMPLEXITY & PITFALLS\r
--------------------------------------------------------------------------------\r
  - Create / Empty Check : O(1)\r
  - Peek Highest         : O(1)\r
  - Enqueue              : O(log N) amortized (O(N) on resize step)\r
  - Dequeue Highest      : O(log N) worst-case\r
  - Auxiliary Space      : O(N) for N item pointers (<= 2N capacity slots)\r
\r
Common Bugs to Avoid:\r
  1. Calling \`pq_dequeue\` without checking \`size == 0\` -> underflow / UB.\r
  2. Writing \`2*i + 2 < size\` unchecked or comparing \`right\` before checking\r
     \`right < pq->size\`.\r
  3. Overwriting \`pq->data\` directly with \`realloc\` without a temporary pointer.\r
  4. Leaking un-dequeued payloads inside \`pq_destroy()\` or forgetting to free\r
     \`pq->data\` before \`free(pq)\`.\r
  5. Ignoring tie-breaking in comparators when FIFO fairness for equal\r
     priorities is required (include a monotonic arrival \`id\` in the struct!).\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,Y=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
/* Comparator returns > 0 when 'a' has higher priority than 'b' */\r
typedef int (*PQComparator)(const void *a, const void *b);\r
\r
/* Generic Priority Queue backed by a dynamically resizing array heap */\r
typedef struct {\r
    void **data;\r
    size_t size;\r
    size_t capacity;\r
    PQComparator cmp;\r
} PriorityQueue;\r
\r
/* Domain payload: ER Triage Patient / Task */\r
typedef struct {\r
    int id;\r
    int priority;\r
    char name[40];\r
} TriageTask;\r
\r
static void swap_ptrs(void **a, void **b) {\r
    void *tmp = *a;\r
    *a = *b;\r
    *b = tmp;\r
}\r
\r
PriorityQueue *pq_create(size_t initial_cap, PQComparator cmp) {\r
    if (cmp == NULL) return NULL;\r
    if (initial_cap == 0) initial_cap = 4;\r
\r
    PriorityQueue *pq = (PriorityQueue *)malloc(sizeof(*pq));\r
    if (pq == NULL) return NULL;\r
\r
    pq->data = (void **)malloc(initial_cap * sizeof(*(pq->data)));\r
    if (pq->data == NULL) {\r
        free(pq);\r
        return NULL;\r
    }\r
\r
    pq->size = 0;\r
    pq->capacity = initial_cap;\r
    pq->cmp = cmp;\r
    return pq;\r
}\r
\r
static int pq_ensure_capacity(PriorityQueue *pq) {\r
    if (pq->size < pq->capacity) return 1;\r
\r
    size_t new_cap = pq->capacity * 2;\r
    void **resized = (void **)realloc(pq->data, new_cap * sizeof(*(pq->data)));\r
    if (resized == NULL) {\r
        fprintf(stderr, "[ERROR] realloc failed while growing capacity from %zu\\n", pq->capacity);\r
        return 0;\r
    }\r
\r
    printf("[RESIZE] Dynamic array doubled: capacity %zu -> %zu slots\\n", pq->capacity, new_cap);\r
    pq->data = resized;\r
    pq->capacity = new_cap;\r
    return 1;\r
}\r
\r
int pq_enqueue(PriorityQueue *pq, void *item) {\r
    if (pq == NULL || item == NULL) return 0;\r
    if (!pq_ensure_capacity(pq)) return 0;\r
\r
    size_t i = pq->size;\r
    pq->data[pq->size++] = item;\r
\r
    /* Heapify-Up (Sift-Up): restore heap invariant in O(log N) */\r
    while (i > 0) {\r
        size_t parent = (i - 1) / 2;\r
        if (pq->cmp(pq->data[i], pq->data[parent]) > 0) {\r
            swap_ptrs(&pq->data[i], &pq->data[parent]);\r
            i = parent;\r
        } else {\r
            break;\r
        }\r
    }\r
    return 1;\r
}\r
\r
void *pq_peek(const PriorityQueue *pq) {\r
    if (pq == NULL || pq->size == 0) return NULL;\r
    return pq->data[0];\r
}\r
\r
void *pq_dequeue(PriorityQueue *pq) {\r
    if (pq == NULL || pq->size == 0) return NULL;\r
\r
    void *top = pq->data[0];\r
    pq->data[0] = pq->data[--pq->size];\r
\r
    /* Heapify-Down (Sift-Down): restore heap invariant in O(log N) */\r
    size_t i = 0;\r
    while (2 * i + 1 < pq->size) {\r
        size_t left = 2 * i + 1;\r
        size_t right = left + 1;\r
        size_t best = left;\r
\r
        if (right < pq->size && pq->cmp(pq->data[right], pq->data[left]) > 0) {\r
            best = right;\r
        }\r
        if (pq->cmp(pq->data[best], pq->data[i]) > 0) {\r
            swap_ptrs(&pq->data[i], &pq->data[best]);\r
            i = best;\r
        } else {\r
            break;\r
        }\r
    }\r
    return top;\r
}\r
\r
void pq_destroy(PriorityQueue *pq, void (*free_item)(void *)) {\r
    if (pq == NULL) return;\r
    if (free_item != NULL) {\r
        for (size_t i = 0; i < pq->size; i++) {\r
            free_item(pq->data[i]);\r
            pq->data[i] = NULL;\r
        }\r
    }\r
    free(pq->data);\r
    pq->data = NULL;\r
    pq->size = 0;\r
    pq->capacity = 0;\r
    free(pq);\r
}\r
\r
/* Max-Priority comparator: higher priority number wins; lower id breaks ties */\r
int cmp_triage_max(const void *a, const void *b) {\r
    const TriageTask *ta = (const TriageTask *)a;\r
    const TriageTask *tb = (const TriageTask *)b;\r
    if (ta->priority != tb->priority) {\r
        return (ta->priority > tb->priority) ? 1 : -1;\r
    }\r
    return (ta->id < tb->id) ? 1 : ((ta->id > tb->id) ? -1 : 0);\r
}\r
\r
/* Min-Priority comparator: lower priority number wins (e.g. shortest job first) */\r
int cmp_triage_min(const void *a, const void *b) {\r
    const TriageTask *ta = (const TriageTask *)a;\r
    const TriageTask *tb = (const TriageTask *)b;\r
    if (ta->priority != tb->priority) {\r
        return (ta->priority < tb->priority) ? 1 : -1;\r
    }\r
    return (ta->id < tb->id) ? 1 : ((ta->id > tb->id) ? -1 : 0);\r
}\r
\r
static TriageTask *make_task(int id, int priority, const char *name) {\r
    TriageTask *t = (TriageTask *)malloc(sizeof(*t));\r
    if (t == NULL) return NULL;\r
    t->id = id;\r
    t->priority = priority;\r
    strncpy(t->name, name, sizeof(t->name) - 1);\r
    t->name[sizeof(t->name) - 1] = '\\0';\r
    return t;\r
}\r
\r
int main(void) {\r
    printf("=== Generic Dynamic-Array Priority Queue (ER Triage Demo) ===\\n\\n");\r
\r
    /* Start with capacity = 2 to clearly observe 2 -> 4 -> 8 doubling */\r
    PriorityQueue *er = pq_create(2, cmp_triage_max);\r
    if (er == NULL) {\r
        fprintf(stderr, "Failed to allocate PriorityQueue.\\n");\r
        return 1;\r
    }\r
\r
    const struct {\r
        int id;\r
        int priority;\r
        const char *name;\r
    } arrivals[] = {\r
        {101, 3, "Ankle Sprain"},\r
        {102, 7, "High Fever"},\r
        {103, 10, "Cardiac Arrest"},\r
        {104, 5, "Deep Laceration"},\r
        {105, 9, "Stroke Alert"}\r
    };\r
\r
    size_t count = sizeof(arrivals) / sizeof(arrivals[0]);\r
    for (size_t i = 0; i < count; i++) {\r
        TriageTask *t = make_task(arrivals[i].id, arrivals[i].priority, arrivals[i].name);\r
        if (t == NULL || !pq_enqueue(er, t)) {\r
            free(t);\r
            pq_destroy(er, free);\r
            return 1;\r
        }\r
        TriageTask *top = (TriageTask *)pq_peek(er);\r
        printf("[ENQUEUE] #%d %-16s (Pri %2d) | size=%zu cap=%zu | peek='#%d %s (Pri %d)'\\n",\r
               t->id, t->name, t->priority, er->size, er->capacity,\r
               top->id, top->name, top->priority);\r
    }\r
\r
    printf("\\n--- Serving ER Patients in Max-Priority Order ---\\n");\r
    while (er->size > 0) {\r
        TriageTask *served = (TriageTask *)pq_dequeue(er);\r
        printf("[DEQUEUE] Treating #%d %-16s (Pri %2d) | remaining=%zu\\n",\r
               served->id, served->name, served->priority, er->size);\r
        free(served);\r
    }\r
\r
    /* Underflow guard check on empty queue */\r
    if (pq_dequeue(er) == NULL && pq_peek(er) == NULL) {\r
        printf("[GUARD]   Empty queue safely returned NULL on peek/dequeue.\\n");\r
    }\r
    pq_destroy(er, free);\r
\r
    printf("\\n--- Reusing Same Generic Struct as Min-Priority Queue ---\\n");\r
    PriorityQueue *min_pq = pq_create(2, cmp_triage_min);\r
    if (min_pq == NULL) return 1;\r
\r
    pq_enqueue(min_pq, make_task(201, 45, "Log Archive (45ms)"));\r
    pq_enqueue(min_pq, make_task(202, 8, "Heartbeat Ping (8ms)"));\r
    pq_enqueue(min_pq, make_task(203, 19, "Cache Flush (19ms)"));\r
\r
    while (min_pq->size > 0) {\r
        TriageTask *job = (TriageTask *)pq_dequeue(min_pq);\r
        printf("[DEQUEUE-MIN] Ran #%d %-22s (Cost %d)\\n", job->id, job->name, job->priority);\r
        free(job);\r
    }\r
    pq_destroy(min_pq, free);\r
\r
    printf("\\nAll dynamic heap buffers and task payloads freed cleanly.\\n");\r
    return 0;\r
}\r
`,K=["Cardiac Arrest","Stroke Alert","High Fever","Deep Laceration","Ankle Sprain","Severe Asthma","Migraine Check","Fractured Wrist","Allergic Shock","Routine Dressing"];function E(y,d,c){return y.priority!==d.priority?c==="max"?y.priority>d.priority?1:-1:y.priority<d.priority?1:-1:y.id<d.id?1:y.id>d.id?-1:0}function Q(y,d){const c=[...y],i=c.length;for(let b=Math.floor(i/2)-1;b>=0;b--){let n=b;for(;2*n+1<i;){let f=2*n+1;const k=f+1;if(k<i&&E(c[k],c[f],d)>0&&(f=k),E(c[f],c[n],d)>0){const z=c[n];c[n]=c[f],c[f]=z,n=f}else break}}return c}const Z=[{id:101,name:"High Fever",priority:7,addr:"0x2A10"},{id:102,name:"Ankle Sprain",priority:3,addr:"0x2A38"},{id:103,name:"Deep Laceration",priority:5,addr:"0x2A60"}];function fe(){const y=m.useRef([]),[d,c]=m.useState("max"),[i,b]=m.useState(()=>Q(Z,"max")),[n,f]=m.useState(4),[k,z]=m.useState(0),[O,T]=m.useState(104),[I,A]=m.useState(""),[D,$]=m.useState("9"),[M,H]=m.useState([]),[B,q]=m.useState([]),[_,N]=m.useState(null),[S,w]=m.useState({op:"READY",cCall:"pq_create(4, cmp_triage_max)",swapSteps:["Heap initialized with 3 triage tasks inside capacity = 4 slots."],summary:"Enqueue tasks to watch Sift-Up and watch capacity double (4 -> 8 -> 16) when size hits capacity!"});m.useEffect(()=>{const t=new IntersectionObserver(r=>{r.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.08});return y.current.forEach(r=>{r&&t.observe(r)}),()=>t.disconnect()},[]);const j=t=>{t&&!y.current.includes(t)&&y.current.push(t)},X=t=>`0x${(10752+(t-100)*40).toString(16).toUpperCase()}`,F=t=>{if(t===d)return;const r=Q(i,t);c(t),b(r),q(r.length>0?[0]:[]),N("peek"),w({op:"COMPARATOR SWITCH",cCall:t==="max"?"pq->cmp = cmp_triage_max  // Higher priority number wins":"pq->cmp = cmp_triage_min  // Lower priority number wins",swapSteps:[`Re-heapified ${r.length} items using the ${t==="max"?"Max-Priority":"Min-Priority"} comparator.`],summary:t==="max"?"Switched comparator to MAX-PRIORITY (ER Triage: highest urgency number sits at data[0]).":"Switched comparator to MIN-PRIORITY (Shortest Job First: smallest number sits at data[0])."})},W=(t,r,s,a,l,o,L)=>{let u=r,p=!1,g=a;t.length>=r&&(u=r*2,p=!0,g+=1);const C={id:s,name:l,priority:o,addr:X(s)},h=[...t,C];let x=h.length-1;const P=[],G=[x];for(;x>0;){const v=Math.floor((x-1)/2);if(E(h[x],h[v],L)>0){P.push(`Sift-Up: swap(data[${x}] Pri ${h[x].priority}, data[${v}] Pri ${h[v].priority})`);const ae=h[x];h[x]=h[v],h[v]=ae,G.push(v),x=v}else{P.push(`Heap invariant satisfied: data[${x}] (Pri ${h[x].priority}) stops below parent data[${v}] (Pri ${h[v].priority}).`);break}}return P.length===0&&P.push("Placed directly at root data[0] (queue was empty)."),{nextArr:h,nextCap:u,didResize:p,nextResizeCount:g,newItem:C,finalIdx:x,swaps:P,touched:G}},U=()=>{const t=parseInt(D,10),r=isNaN(t)?Math.floor(Math.random()*10+1):Math.max(1,Math.min(99,t)),s=I.trim()!==""?I.trim().slice(0,24):K[(O-101)%K.length],a=W(i,n,O,k,s,r,d);b(a.nextArr),f(a.nextCap),z(a.nextResizeCount),T(o=>o+1),A(""),q(a.touched),N(a.didResize?"resize":"enqueue");const l=a.didResize?[`[RESIZE] size (${i.length}) == capacity (${n}) -> realloc() doubled capacity ${n} -> ${a.nextCap} slots!`]:[];w({op:a.didResize?"RESIZE + ENQUEUE":"ENQUEUE O(log N)",cCall:`pq_enqueue(pq, make_task(${a.newItem.id}, ${a.newItem.priority}, "${a.newItem.name}"))`,swapSteps:[...l,...a.swaps],summary:a.didResize?`Capacity doubled from ${n} to ${a.nextCap} via realloc()! Enqueued "${a.newItem.name}" (Pri ${a.newItem.priority}), settling at data[${a.finalIdx}].`:`Enqueued "${a.newItem.name}" (Pri ${a.newItem.priority}) at ${a.newItem.addr}; after Sift-Up it settled at data[${a.finalIdx}].`})},V=()=>{let t=i,r=n,s=O,a=k;const l=[];let o=!1;[{name:"Cardiac Arrest",pri:10},{name:"Stroke Alert",pri:9},{name:"Routine Check",pri:2}].forEach(u=>{const p=W(t,r,s,a,u.name,u.pri,d);p.didResize&&(o=!0,l.push(`[RESIZE] capacity doubled ${r} -> ${p.nextCap} before inserting "${u.name}"`)),l.push(`Enqueued #${s} "${u.name}" (Pri ${u.pri}) -> settled at data[${p.finalIdx}]`),t=p.nextArr,r=p.nextCap,s+=1,a=p.nextResizeCount}),b(t),f(r),T(s),z(a),q([0]),N(o?"resize":"enqueue"),w({op:o?"BURST + REALLOC":"BURST ENQUEUE",cCall:"3x pq_enqueue(pq, item)  // stress-testing dynamic growth",swapSteps:l,summary:o?`Inserted 3 tasks and triggered dynamic capacity doubling! Current size = ${t.length}, capacity = ${r}.`:`Inserted 3 tasks into existing buffer (size = ${t.length}/${r}).`})},J=()=>{if(i.length===0){N("underflow"),q([]),w({op:"PEEK GUARD",cCall:"pq_peek(pq) -> NULL (size == 0)",swapSteps:["Guard check: pq->size == 0, returned NULL safely in O(1)."],summary:"Queue is empty! pq_peek() returned NULL without dereferencing data[0]."});return}const t=i[0];N("peek"),q([0]),w({op:"PEEK O(1)",cCall:`pq_peek(pq) -> data[0] (${t.addr})`,swapSteps:[`Direct O(1) read at root index 0: #${t.id} "${t.name}" (Pri ${t.priority}). Zero swaps.`],summary:`Top priority task is #${t.id} "${t.name}" (Pri ${t.priority}) at data[0]. Queue size remains ${i.length}.`})},ee=()=>{if(i.length===0){N("underflow"),q([]),w({op:"UNDERFLOW GUARD",cCall:"pq_dequeue(pq) -> NULL (size == 0)",swapSteps:["Guard check: pq->size == 0 prevented unsigned size_t underflow!"],summary:"Underflow blocked! Cannot dequeue from an empty priority queue (pq_dequeue returns NULL)."});return}const t=i[0],r=[...i],s=[],a=[0];if(r.length===1)r.pop(),s.push(`Removed sole root #${t.id} "${t.name}". Heap is now empty (size = 0).`);else{const l=r.pop();r[0]=l,s.push(`Replaced root #${t.id} (Pri ${t.priority}) with last leaf #${l.id} (Pri ${l.priority}) at data[0].`);let o=0;const L=r.length;for(;2*o+1<L;){const u=2*o+1,p=u+1;let g=u;if(p<L&&E(r[p],r[u],d)>0&&(g=p),E(r[g],r[o],d)>0){s.push(`Sift-Down: swap(data[${o}] Pri ${r[o].priority}, data[${g}] Pri ${r[g].priority})`);const C=r[o];r[o]=r[g],r[g]=C,a.push(g),o=g}else{s.push(`Heap invariant restored at data[${o}] (Pri ${r[o].priority}).`);break}}}b(r),H(l=>[t,...l].slice(0,6)),q(a),N("dequeue"),w({op:"DEQUEUE O(log N)",cCall:`served = (TriageTask *)pq_dequeue(pq); // #${t.id} "${t.name}", then free(served)`,swapSteps:s,summary:`Served #${t.id} "${t.name}" (Pri ${t.priority}). ${r.length>0?`New top at data[0] is #${r[0].id} "${r[0].name}" (Pri ${r[0].priority}).`:"Queue is now empty."}`})},te=()=>{b([]),q([]),N("underflow"),w({op:"EMPTY",cCall:"pq->size = 0  // capacity stays allocated until pq_destroy()",swapSteps:[`Cleared active items (size = 0), while dynamic array capacity (${n} slots) remains ready for reuse.`],summary:"Emptied all active items. Try clicking Peek or Dequeue to test the empty-queue guard!"})},re=()=>{const t=Q(Z,d);b(t),f(4),z(0),T(104),H([]),q([]),N(null),A(""),$("9"),w({op:"RESET",cCall:`pq_create(4, ${d==="max"?"cmp_triage_max":"cmp_triage_min"})`,swapSteps:["Reset dynamic array to capacity = 4 with 3 initial triage tasks."],summary:"Simulator reset to initial state (size = 3, capacity = 4)."})},R=[];if(i.length>0){let t=0,r=1;for(;t<i.length;)R.push(i.slice(t,t+r).map((s,a)=>({item:s,index:t+a}))),t+=r,r*=2}return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🏥"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 3"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Priority Queue Implementation in C: Generic priority queue struct backed by dynamic array heap"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Build a reusable, type-agnostic Priority Queue in C using ",e.jsx("code",{className:"font-mono text-cyan-300",children:"void **"})," pointers, a comparator callback, ",e.jsx("code",{className:"font-mono text-amber-300",children:"realloc()"})," capacity doubling, and ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(log N)"})," sift-up / sift-down operations."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-202"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🚑"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Hospital ER Triage Desk & Stretchable Waiting Bench"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Mental Model & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Urgency Beats Arrival Time"}),e.jsxs("p",{className:"leading-relaxed",children:["In a regular canteen line (FIFO queue), whoever arrives first gets served first. In a hospital Emergency Room, a patient arriving with a ",e.jsx("strong",{children:"Cardiac Arrest (Pri 10)"})," jumps straight ahead of someone waiting with an ",e.jsx("strong",{children:"Ankle Sprain (Pri 3)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. One Generic Clipboard (`void *` + `cmp`)"}),e.jsxs("p",{className:"leading-relaxed",children:["Instead of building one Priority Queue for ER patients, another for Dijkstra graph edges, and a third for Huffman nodes, our C struct holds generic ",e.jsx("code",{className:"font-mono text-sky-300",children:"void *"})," tags plus a ",e.jsx("code",{className:"font-mono text-amber-300",children:"cmp"})," rulebook that defines who wins."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Auto-Doubling Bench (`realloc`)"}),e.jsxs("p",{className:"leading-relaxed",children:["What if a 4-seat waiting bench fills up during a busy night? Rather than turning patients away (static overflow), we double the bench via ",e.jsx("code",{className:"font-mono text-emerald-300",children:"realloc()"})," (4 → 8 → 16) so enqueues stay ",e.jsx("code",{className:"font-mono",children:"O(log N)"})," amortized!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, in C++ we have ',e.jsx("code",{className:"font-mono text-cyan-300",children:"std::priority_queue<T>"}),", but C has no templates. How can one ",e.jsx("code",{className:"font-mono text-sky-300",children:"PriorityQueue"}),' struct store ER patients today and Huffman tree nodes tomorrow?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Store an array of generic pointers—',e.jsx("code",{className:"font-mono text-sky-300",children:"void **data"}),"—and a comparator function pointer ",e.jsx("code",{className:"font-mono text-amber-300",children:"int (*cmp)(const void *a, const void *b)"}),". Inside sift-up and sift-down, the heap never inspects struct fields directly; it just asks ",e.jsx("code",{className:"font-mono",children:"cmp(data[child], data[parent]) > 0"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"And when ',e.jsx("code",{className:"font-mono text-amber-300",children:"size == capacity"}),", why double capacity with ",e.jsx("code",{className:"font-mono",children:"capacity * 2"}),"? Also, can we write ",e.jsx("code",{className:"font-mono text-rose-300",children:"pq->data = realloc(pq->data, ...)"}),' directly?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Two sharp points, Tuhina! Doubling keeps total pointer copies across N insertions bounded by 2N—so resizing is ',e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1)"})," amortized. And NEVER overwrite ",e.jsx("code",{className:"font-mono",children:"pq->data"})," directly! Always capture ",e.jsx("code",{className:"font-mono text-cyan-300",children:"void **resized = realloc(...)"})," in a temp pointer first; if ",e.jsx("code",{className:"font-mono",children:"realloc"})," returns ",e.jsx("code",{className:"font-mono",children:"NULL"}),", ",e.jsx("code",{className:"font-mono",children:"pq->data"}),' would otherwise leak."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Abhronila:"})," ",e.jsx("em",{children:'"Sir, what if two ER patients arrive with the exact same priority 8? Will a binary heap serve the earlier arrival first?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Not automatically—heap swaps can reorder equal keys! To guarantee FIFO fairness on ties, store an incrementing ',e.jsx("code",{className:"font-mono text-sky-300",children:"id"})," inside each task and break priority ties inside ",e.jsx("code",{className:"font-mono",children:"cmp"})," by favoring the smaller ",e.jsx("code",{className:"font-mono",children:"id"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Debangshu:"})," ",e.jsxs("em",{children:['"One last check, Sir: when we call ',e.jsx("code",{className:"font-mono text-rose-300",children:"pq_destroy(pq)"}),", is ",e.jsx("code",{className:"font-mono",children:"free(pq->data); free(pq);"}),' enough if tasks are still inside?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Careful! ',e.jsx("code",{className:"font-mono",children:"free(pq->data)"})," only frees the array of pointers, not the heap-allocated structs they point to. Pass an optional ",e.jsx("code",{className:"font-mono text-emerald-300",children:"void (*free_item)(void *)"})," callback to ",e.jsx("code",{className:"font-mono",children:"pq_destroy"})," so any remaining items are freed cleanly before freeing ",e.jsx("code",{className:"font-mono",children:"pq->data"}),'."']})]})]})]})]})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🏥"})," ER Triage & Dynamic Heap Priority Queue Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Enqueue tasks with ",e.jsx("code",{className:"font-mono text-sky-300",children:"(name, priority)"}),", peek or dequeue in ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(log N)"}),", and watch ",e.jsx("code",{className:"font-mono text-amber-300",children:"realloc()"})," double capacity when full."]})]}),e.jsxs("div",{className:"inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>F("max"),className:`px-3 py-1.5 rounded-lg transition ${d==="max"?"bg-cyan-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Max-PQ (ER Triage)"}),e.jsx("button",{onClick:()=>F("min"),className:`px-3 py-1.5 rounded-lg transition ${d==="min"?"bg-emerald-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Min-PQ (Shortest Job)"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"pq->size"}),e.jsx("div",{className:"text-lg font-bold text-cyan-300",children:i.length})]}),e.jsxs("div",{className:`p-3 rounded-xl border transition-colors ${_==="resize"?"bg-amber-950/40 border-amber-400":"bg-slate-950 border-slate-800"}`,children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"pq->capacity"}),e.jsxs("div",{className:"text-lg font-bold text-amber-300",children:[n," ",e.jsx("span",{className:"text-[11px] font-normal text-slate-400",children:"slots"})]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"realloc() Doublings"}),e.jsxs("div",{className:"text-lg font-bold text-sky-300",children:[k,"x"]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"pq_peek() Root"}),e.jsx("div",{className:"text-sm font-bold text-emerald-300 truncate",children:i.length>0?`#${i[0].id} (Pri ${i[0].priority})`:"NULL (Empty)"})]})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-[11px] font-mono text-slate-400",children:[e.jsxs("span",{children:["Dynamic Buffer Fill: ",i.length," / ",n," pointers used (",n*8," bytes on 64-bit)"]}),e.jsx("span",{className:i.length===n?"text-amber-400 font-bold":"text-slate-400",children:i.length===n?"AT CAPACITY — next enqueue triggers 2x realloc()!":`${n-i.length} free slot(s) before resize`})]}),e.jsx("div",{className:"w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden",children:e.jsx("div",{className:`h-full transition-all duration-300 ${i.length===n?"bg-gradient-to-r from-amber-500 to-rose-500":"bg-gradient-to-r from-cyan-500 to-emerald-400"}`,style:{width:`${Math.min(100,i.length/n*100)}%`}})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("input",{type:"text",value:I,onChange:t=>A(t.target.value),onKeyDown:t=>{t.key==="Enter"&&U()},placeholder:"Task / Patient (auto)",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-cyan-200 focus:outline-none focus:border-cyan-500 w-44 sm:w-48"}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5",children:[e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Pri:"}),e.jsx("input",{type:"number",min:1,max:99,value:D,onChange:t=>$(t.target.value),onKeyDown:t=>{t.key==="Enter"&&U()},className:"bg-transparent text-xs sm:text-sm text-amber-300 font-mono font-bold w-12 focus:outline-none"})]}),e.jsx("button",{onClick:U,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/50",children:"⬆ Enqueue O(log N)"}),e.jsx("button",{onClick:V,className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-semibold text-xs sm:text-sm transition",title:"Enqueue 3 tasks at once to observe capacity doubling",children:"⚡ Burst +3 (Trigger Resize)"}),e.jsx("button",{onClick:J,className:"px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"👁 Peek O(1)"}),e.jsx("button",{onClick:ee,className:"px-3.5 py-2 rounded-xl bg-rose-500/90 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⬇ Dequeue Top O(log N)"}),e.jsx("button",{onClick:te,className:"px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-semibold transition",children:"Empty"}),e.jsx("button",{onClick:re,className:"px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition",children:"Reset"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"rounded-2xl border border-cyan-500/30 bg-slate-950/90 p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2.5",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-sm sm:text-base font-bold text-cyan-300 font-mono",children:"1. Logical Binary Heap Tree"}),e.jsx("p",{className:"text-[11px] text-slate-400",children:d==="max"?"Parent priority ≥ Children (Root = Highest Urgency)":"Parent cost ≤ Children (Root = Lowest Cost)"})]}),e.jsxs("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300",children:["Levels: ",R.length]})]}),i.length===0?e.jsx("div",{className:"p-8 rounded-xl border border-dashed border-rose-500/40 bg-rose-950/15 text-center font-mono text-xs text-rose-300",children:"pq->size == 0 (Empty Heap). Enqueue a task or test Peek/Dequeue Underflow!"}):e.jsx("div",{className:"space-y-4 py-2 overflow-x-auto",children:R.map((t,r)=>e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"text-[10px] font-mono text-slate-500 uppercase tracking-wider text-center",children:["Level ",r]}),e.jsx("div",{className:"flex flex-wrap justify-center gap-2.5",children:t.map(({item:s,index:a})=>{const l=a===0,o=B.includes(a);return e.jsxs("div",{className:`px-3 py-2 rounded-xl border font-mono text-xs transition-all duration-200 min-w-[118px] text-center ${l&&_==="peek"?"bg-amber-950/60 border-amber-400 shadow-lg shadow-amber-950/50":o?"bg-cyan-950/60 border-cyan-400 shadow-md shadow-cyan-950/60":l?"bg-emerald-950/40 border-emerald-500/60":"bg-slate-900 border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 mb-0.5",children:[e.jsxs("span",{children:["[",a,"]"]}),e.jsxs("span",{className:"text-amber-300 font-bold",children:["Pri ",s.priority]})]}),e.jsx("div",{className:"font-sans font-semibold text-white truncate max-w-[120px]",children:s.name}),e.jsxs("div",{className:"text-[10px] text-sky-400/80 mt-0.5",children:["#",s.id," ",l?"• ROOT":""]})]},s.id)})})]},r))})]}),e.jsxs("div",{className:"rounded-2xl border border-amber-500/30 bg-slate-950/90 p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2.5",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm sm:text-base font-bold text-amber-300 font-mono",children:["2. Backing Dynamic Array (",e.jsx("code",{className:"text-cyan-300",children:"void **data"}),")"]}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Slots ",e.jsxs("code",{className:"font-mono",children:["0..",n-1]})," allocated on heap (doubles when full)"]})]}),e.jsxs("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300",children:["cap = ",n]})]}),e.jsx("div",{className:"space-y-2 max-h-[340px] overflow-y-auto pr-1",children:Array.from({length:n},(t,r)=>{const s=r<i.length?i[r]:null,a=B.includes(r),l=2*r+1,o=2*r+2;return e.jsxs("div",{className:`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border font-mono text-xs transition-all ${s?r===0&&_==="peek"?"bg-amber-950/50 border-amber-400":a?"bg-cyan-950/50 border-cyan-400":"bg-slate-900 border-slate-700 text-slate-100":"bg-slate-950/50 border-slate-800/70 border-dashed text-slate-600"}`,children:[e.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 shrink-0",children:["data[",r,"]"]}),s?e.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[e.jsx("span",{className:"text-sky-400 shrink-0",children:s.addr}),e.jsx("span",{className:"text-slate-500",children:"→"}),e.jsxs("span",{className:"font-sans font-semibold text-white truncate",children:["#",s.id," ",s.name]})]}):e.jsx("span",{className:"text-slate-600 italic",children:"[ reserved unused slot ]"})]}),s&&e.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold",children:["Pri ",s.priority]}),e.jsxs("span",{className:"hidden sm:inline text-[10px] text-slate-500",children:["L:",l<i.length?l:"—"," R:",o<i.length?o:"—"]})]})]},r)})})]})]}),e.jsxs("div",{className:"grid grid-cols-1 gap-4",children:[M.length>0&&e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-xl p-3.5 flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"✅ Served Order (Dequeued):"}),M.map((t,r)=>e.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-700/50 text-emerald-200",children:["#",t.id," ",t.name," (Pri ",t.priority,")"]},`${t.id}-${r}`))]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 font-mono text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2",children:[e.jsxs("span",{className:`px-2.5 py-0.5 rounded border font-bold ${_==="resize"?"bg-amber-500/20 border-amber-400 text-amber-300":_==="underflow"?"bg-rose-500/20 border-rose-400 text-rose-300":"bg-cyan-500/20 border-cyan-500/40 text-cyan-300"}`,children:["FRAME: ",S.op]}),e.jsx("span",{className:"text-sky-300 truncate",children:S.cCall})]}),e.jsx("ul",{className:"space-y-1 text-slate-300",children:S.swapSteps.map((t,r)=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-cyan-500",children:"▸"}),e.jsx("span",{children:t})]},r))}),e.jsxs("div",{className:"pt-1 text-cyan-200 flex items-start gap-2 font-sans text-xs sm:text-sm",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{children:S.summary})]})]})]})]})}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Corner Cases & Complexity"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Generic Struct + Comparator Pattern"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["By storing ",e.jsx("code",{className:"font-mono text-sky-300",children:"void **data"})," and a function pointer ",e.jsx("code",{className:"font-mono text-amber-300",children:"PQComparator cmp"}),", a single heap engine works for ER tasks, Dijkstra edges, or Huffman trees."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-1",children:[e.jsx("div",{children:"typedef int (*PQComparator)(const void *a, const void *b);"}),e.jsx("div",{children:"typedef struct { void **data; size_t size, capacity; PQComparator cmp; } PriorityQueue;"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"2️⃣ Safe Capacity Doubling (`realloc`)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Doubling capacity when ",e.jsx("code",{className:"font-mono",children:"size == capacity"})," yields ",e.jsx("strong",{className:"text-emerald-300",children:"O(1) amortized"})," resize cost. Always assign ",e.jsx("code",{className:"font-mono",children:"realloc()"})," into a temporary pointer first so ",e.jsx("code",{className:"font-mono",children:"pq->data"})," is never lost on OOM."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"void **tmp = realloc(pq->data, new_cap * sizeof(*(pq->data)));"}),e.jsx("div",{children:"if (!tmp) return 0; // original pq->data intact"}),e.jsx("div",{children:"pq->data = tmp; pq->capacity = new_cap;"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"3️⃣ Enqueue (Sift-Up) & Dequeue (Sift-Down)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-cyan-300",children:"Enqueue"})," appends at ",e.jsx("code",{className:"font-mono",children:"data[size++]"})," and swaps upward with ",e.jsx("code",{className:"font-mono",children:"(i - 1) / 2"}),". ",e.jsx("strong",{className:"text-rose-300",children:"Dequeue"})," swaps root ",e.jsx("code",{className:"font-mono",children:"data[0]"})," with ",e.jsx("code",{className:"font-mono",children:"data[--size]"})," and sifts downward to the stronger child (",e.jsx("code",{className:"font-mono",children:"2i+1"})," or ",e.jsx("code",{className:"font-mono",children:"2i+2"}),")."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Swapping pointers (",e.jsx("code",{className:"font-mono",children:"void *"}),") takes O(1) regardless of struct payload size."]}),e.jsxs("li",{children:["Both paths traverse at most tree height ",e.jsx("code",{className:"font-mono",children:"⌊log₂ N⌋"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Corner Cases & Memory Safety Traps"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Unsigned ",e.jsx("code",{className:"font-mono text-rose-300",children:"size_t"})," underflow:"]})," Guard ",e.jsx("code",{className:"font-mono",children:"if (pq->size == 0) return NULL;"})," before ",e.jsx("code",{className:"font-mono",children:"--pq->size"}),", or ",e.jsx("code",{className:"font-mono",children:"0"})," wraps to ",e.jsx("code",{className:"font-mono",children:"SIZE_MAX"}),"!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Unchecked right child:"})," Always check ",e.jsx("code",{className:"font-mono",children:"right < pq->size"})," before calling ",e.jsx("code",{className:"font-mono",children:"cmp(data[right], data[left])"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Destructor ownership:"})," Pass a ",e.jsx("code",{className:"font-mono",children:"free_item"})," callback to ",e.jsx("code",{className:"font-mono",children:"pq_destroy()"})," when items are heap-allocated, and ",e.jsx("code",{className:"font-mono",children:"NULL"})," if items live on the stack."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300 mb-4",children:"Priority Queue Backing Structure Comparison"}),e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Backing Structure"}),e.jsx("th",{className:"py-2 px-4",children:"Enqueue"}),e.jsx("th",{className:"py-2 px-4",children:"Peek Top"}),e.jsx("th",{className:"py-2 px-4",children:"Dequeue Top"}),e.jsx("th",{className:"py-2 pl-4",children:"Growth & Cache"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Unsorted Dynamic Array"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1) amort."}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Contiguous; slow dequeue"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Sorted Dynamic Array"}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N) shift"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1) (tail)"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Contiguous; slow enqueue"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Sorted Linked List"}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N) walk"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Pointer chasing; +8B/node"})]}),e.jsxs("tr",{className:"bg-cyan-950/20",children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300 font-bold",children:"Dynamic Array Binary Heap"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-300 font-bold",children:"O(log N) amort."}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-300 font-bold",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pl-4 text-cyan-200",children:"2x realloc; L1-friendly"})]})]})]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation (Generic Dynamic Priority Queue)"]}),e.jsx(oe,{code:Y,initialCode:Y,title:"priority_queue_demo.c"})]}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ie,{title:"Priority Queue & Dynamic Array Heap Mastery (25 Questions)",subtitle:"Test your grasp of generic void** structs, comparators, realloc() doubling, and O(log N) heap invariants",questions:le})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ne,{content:de,title:"DSA Topic Note: Generic Priority Queue Struct Backed by Dynamic Array Heap in C"})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(se,{topicName:"Generic Priority Queue in C",mentorAdvice:"When implementing a generic Priority Queue in C, treat memory ownership as seriously as heap math. Always use a temporary pointer for realloc(), guard size == 0 before decrementing size_t, and give your struct a clean pq_destroy() destructor so zero bytes leak under AddressSanitizer or Valgrind."})})]})]})}export{fe as default};
