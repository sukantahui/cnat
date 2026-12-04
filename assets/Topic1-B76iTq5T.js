import{b as g,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as q}from"./TeacherSukantaHui-B4pvtV7J.js";import{F}from"./FAQTemplate-16IfroqC.js";import{P as Y}from"./PlainTextPrint-C6NaUtnE.js";import{E as V}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const G=[{id:1,question:"When pushing a new element into a 0-indexed array-based Min-Heap of current size N, where is the element initially placed before Heapify-Up begins?",options:["At index N (the next available leaf position at the end of the array)","At index 0 (replacing the current minimum element)","At index N / 2 (the middle of the array)","At index 1 (the root's left child)"],answer:"At index N (the next available leaf position at the end of the array)",explanation:"Placing the new key at index N preserves the Complete Binary Tree shape invariant immediately in O(1) time without shifting any existing elements. Heapify-Up then restores the heap-order invariant."},{id:2,question:"In a 0-indexed Binary Heap, if a newly inserted element sits at index i (i > 0), what is the exact index of its parent during Heapify-Up?",options:["(i - 1) / 2 using integer division","i / 2 using integer division","(i + 1) / 2 using integer division","2 * i + 1"],answer:"(i - 1) / 2 using integer division",explanation:"For 0-based indexing, a node at p has children 2p + 1 and 2p + 2. Solving for p in both cases yields (i - 1) / 2 via integer floor division."},{id:3,question:"Why does Pop-Min (extractMin) swap or copy the last leaf into index 0 instead of deleting index 0 and shifting all remaining elements one position left?",options:["Shifting breaks the Complete Binary Tree parent-child index relationships and costs O(N) time, whereas moving the last leaf preserves shape in O(1) time","C arrays do not allow modifying index 0 directly","Shifting elements left would invert a Min-Heap into a Max-Heap","Moving the last leaf guarantees zero swaps are needed afterward"],answer:"Shifting breaks the Complete Binary Tree parent-child index relationships and costs O(N) time, whereas moving the last leaf preserves shape in O(1) time",explanation:"Removing the last leaf shrinks the heap from size N to N - 1 while keeping every remaining level complete from left to right. Placing that single value at index 0 isolates the order violation to the root, which Heapify-Down repairs in O(log N) time."},{id:4,question:"During Heapify-Down in a Min-Heap, suppose node at index i has value 40, its left child has value 15, and its right child has value 25. Which node must index i swap with?",options:["The left child (15), because Min-Heap requires the parent to be smaller than or equal to BOTH children","The right child (25), because 25 is closer to 40","Either child, because both are smaller than 40","No swap is needed because 40 is larger than both children"],answer:"The left child (15), because Min-Heap requires the parent to be smaller than or equal to BOTH children",explanation:"If you swapped 40 with 25, then 25 would become the parent of 15, violating 25 <= 15 on the left branch. A Min-Heap must always promote the SMALLER of the two valid children."},{id:5,question:"Given the Min-Heap [10, 20, 15, 40, 50, 30, 25], what does the array look like immediately after pushing 12 and completing Heapify-Up?",options:["[10, 12, 15, 20, 50, 30, 25, 40]","[10, 20, 12, 40, 50, 30, 25, 15]","[12, 10, 15, 20, 50, 30, 25, 40]","[10, 20, 15, 12, 50, 30, 25, 40]"],answer:"[10, 12, 15, 20, 50, 30, 25, 40]",explanation:"12 is appended at index 7 (child of index 3 = 40). 12 < 40 so they swap (12 moves to index 3). Parent of 3 is index 1 = 20; 12 < 20 so they swap (12 moves to index 1). Parent of 1 is index 0 = 10; 12 >= 10 so Heapify-Up stops."},{id:6,question:"Given the Min-Heap [5, 12, 18, 25, 30, 22, 40], what is the resulting array after a single Pop-Min operation (extracting 5)?",options:["[12, 25, 18, 40, 30, 22]","[12, 18, 22, 25, 30, 40]","[18, 12, 22, 25, 30, 40]","[12, 30, 18, 25, 40, 22]"],answer:"[12, 25, 18, 40, 30, 22]",explanation:"5 is extracted, and last leaf 40 moves to index 0: [40, 12, 18, 25, 30, 22]. At idx 0 (40), smaller child is idx 1 (12), so swap -> [12, 40, 18, 25, 30, 22]. At idx 1 (40), children are idx 3 (25) and idx 4 (30); smaller child is idx 3 (25), so swap -> [12, 25, 18, 40, 30, 22]. Index 3 has no children within size 6, so stop."},{id:7,question:"When Heapify-Up terminates early because heap[i] >= heap[parent], why is it unnecessary to check ancestors higher up the path?",options:["Because all ancestor pairs above parent already satisfied the Min-Heap invariant before this insertion","Because the root is guaranteed to equal zero","Because Heapify-Up always runs Heapify-Down afterward","Because siblings are sorted in ascending order"],answer:"Because all ancestor pairs above parent already satisfied the Min-Heap invariant before this insertion",explanation:"Push only introduces one potential violation between the newly moved element and its current parent. Once parent <= child holds, every ancestor relationship above parent remains untouched and valid."},{id:8,question:"In C, why must Heapify-Down check `left < heap->size` and `right < heap->size` independently before reading `heap->data[left]` or `heap->data[right]`?",options:["A complete binary tree node can have a valid left child while its right child index equals or exceeds size, so reading right without guarding causes out-of-bounds access","In C, array index 0 is reserved for metadata","The right child is always stored in a separate linked list","Checking `left < heap->size` automatically guarantees `right < heap->size`"],answer:"A complete binary tree node can have a valid left child while its right child index equals or exceeds size, so reading right without guarding causes out-of-bounds access",explanation:"For example, in a 2-element heap (size = 2), index 0 has left = 1 (< 2) and right = 2 (out of bounds!). Checking `right < size` separately prevents undefined behavior or reading stale popped values."},{id:9,question:"What is the exact worst-case number of element comparisons performed by Heapify-Up on a Min-Heap containing N elements?",options:["floor(log2 N) comparisons, at most one comparison per tree level","2 * floor(log2 N) comparisons, two per level","N - 1 comparisons, scanning the whole array","1 comparison regardless of N"],answer:"floor(log2 N) comparisons, at most one comparison per tree level",explanation:"A newly inserted node only compares against its single parent at each level while climbing from depth floor(log2 N) to depth 0, requiring at most floor(log2 N) comparisons."},{id:10,question:"Why does Heapify-Down perform up to twice as many comparisons per level as Heapify-Up in the worst case?",options:["At each level, Heapify-Down must compare up to two children against the current smallest candidate to find the minimum child","Heapify-Down visits both subtrees recursively on every step","Heapify-Down sorts each level using insertion sort","Heapify-Down checks the parent index on every downward step as well"],answer:"At each level, Heapify-Down must compare up to two children against the current smallest candidate to find the minimum child",explanation:"Finding `smallest` among `{idx, left, right}` takes up to 2 comparisons per level (left vs idx, then right vs smallest), giving at most 2 * floor(log2 N) comparisons across the height of the heap."},{id:11,question:"What should happen inside `heap_pop_min` when `heap->size` equals 1 before the pop?",options:["Return heap->data[0], set size to 0, and skip Heapify-Down because the heap is now empty","Swap heap->data[0] with heap->data[1] and run Heapify-Down","Decrement size to -1 and return an underflow error","Keep size at 1 and overwrite index 0 with INT_MAX"],answer:"Return heap->data[0], set size to 0, and skip Heapify-Down because the heap is now empty",explanation:"When size drops from 1 to 0, no elements remain in the heap. Moving data[0] onto data[0] and skipping Heapify-Down cleanly leaves an empty heap of size 0."},{id:12,question:"What happens if `heap_push` receives a duplicate value equal to an existing parent (for example, pushing 20 when its parent is already 20)?",options:["With strict `heap[i] < heap[parent]`, Heapify-Up stops immediately without swapping because 20 <= 20 satisfies Min-Heap order","Duplicate values are prohibited and trigger a segmentation fault","The duplicate swaps all the way to index 0 and replaces the root","Both copies of 20 are merged into a single array slot"],answer:"With strict `heap[i] < heap[parent]`, Heapify-Up stops immediately without swapping because 20 <= 20 satisfies Min-Heap order",explanation:"Heaps allow duplicate keys! Using strict `<` (`heap[i] < heap[parent]`) stops immediately on equality, avoiding pointless swaps while preserving `parent <= child`."},{id:13,question:"Why is iterative `heapify_down` generally preferred over recursive `heapify_down` in production C code?",options:["Iterative Heapify-Down uses strictly O(1) auxiliary stack space and eliminates function call overhead per level","Recursive Heapify-Down has O(N^2) time complexity","C compilers cannot compile recursive void functions","Iterative Heapify-Down automatically doubles heap capacity"],answer:"Iterative Heapify-Down uses strictly O(1) auxiliary stack space and eliminates function call overhead per level",explanation:"Heapify-Down is tail-recursive along a single root-to-leaf path. Writing it as a `while` loop guarantees O(1) auxiliary space instead of O(log N) call frames."},{id:14,question:"Which invariant could STILL be violated if you forget to decrement `heap->size` before calling `heapify_down(heap, 0)` during Pop-Min?",options:["The popped element still sits at the last leaf position inside active bounds, so Heapify-Down could inspect or swap it back into the heap","The compiler will refuse to compile the swap helper","Index 0 will become read-only in RAM","Parent indices will shift from `(i - 1) / 2` to `i * 2`"],answer:"The popped element still sits at the last leaf position inside active bounds, so Heapify-Down could inspect or swap it back into the heap",explanation:"You must shrink `heap->size` first (after saving `data[0]` and copying `data[size - 1]` to `data[0]`) so the old tail slot is outside `[0, size - 1]` and never treated as a valid child."},{id:15,question:"Why does `heap_push` achieve O(1) average time complexity on uniformly random inputs while `heap_pop_min` remains Theta(log N) on average?",options:["Over half of a heap's nodes are leaves near the bottom so random pushes stop after ~1-2 swaps on average, whereas pop moves a bottom leaf to the root so it sinks almost all the way down","Because `heap_push` uses a hash table internally","Because `heap_pop_min` always scans the entire array linearly","Because `heap_push` never performs any comparisons"],answer:"Over half of a heap's nodes are leaves near the bottom so random pushes stop after ~1-2 swaps on average, whereas pop moves a bottom leaf to the root so it sinks almost all the way down",explanation:"In a complete binary tree, ~50% of nodes are at the bottom level and ~75% are in the bottom two levels. A random new key rarely beats many levels above it, whereas Pop-Min places one of the largest keys (a leaf) at the root, forcing it to sink nearly log2(N) levels."},{id:16,question:"Suppose you want to convert the Min-Heap `heapify_up` and `heapify_down` functions into a Max-Heap. What exact logic changes are needed?",options:["Flip `<` to `>` when comparing child to parent in `heapify_up` and when selecting the largest child in `heapify_down`","Reverse the parent index formula to `2 * i + 1`","Insert new elements at index 0 and pop from index `size - 1`","Sort the array in descending order after every push"],answer:"Flip `<` to `>` when comparing child to parent in `heapify_up` and when selecting the largest child in `heapify_down`",explanation:"The structural invariant and index formulas `(i - 1) / 2`, `2i + 1`, `2i + 2` are identical for Min-Heap and Max-Heap. Only the ordering predicate flips from `<` (smaller rises) to `>` (larger rises)."},{id:17,question:"In the standard `swap` implementation inside Heapify-Up, what micro-optimization is sometimes called hole-shifting (floating the hole)?",options:["Saving the new key in a temporary variable `key`, shifting larger parents down one slot per step, and writing `key` once at the final resting index","Replacing `temp` swaps with dynamic `malloc` calls at each level","Skipping parent comparisons on odd indices","Storing two copies of every element in adjacent slots"],answer:"Saving the new key in a temporary variable `key`, shifting larger parents down one slot per step, and writing `key` once at the final resting index",explanation:"Instead of 3 memory writes per swap across `k` levels (3k writes), hole-shifting performs 1 write per level plus 1 final write (k + 1 writes), cutting memory writes by roughly two-thirds."},{id:18,question:"Which of the following 0-indexed arrays is NOT a valid Min-Heap, and at which parent-child pair does it fail?",options:["[10, 15, 20, 30, 14, 25], failing at parent index 1 (15) and right child index 4 (14)","[10, 20, 15, 30, 25, 40], valid everywhere","[5, 5, 5, 10, 12], valid everywhere","[1, 100, 2, 200, 300, 3], valid everywhere"],answer:"[10, 15, 20, 30, 14, 25], failing at parent index 1 (15) and right child index 4 (14)",explanation:"At index 1, value is 15. Its right child is at `2 * 1 + 2 = 4`, which holds 14. Since 15 > 14, the Min-Heap invariant `heap[parent] <= heap[child]` is violated."},{id:19,question:"What happens if an implementation of `heapify_down` stops as soon as `heap[idx] <= heap[left]` without checking `right`?",options:["It can leave a violation if `heap[right] < heap[idx] <= heap[left]`, breaking the Min-Heap invariant on the right branch","It is always safe because left child is guaranteed smaller than right child in a Min-Heap","It turns the heap into a Binary Search Tree","It fixes the heap in half the comparisons"],answer:"It can leave a violation if `heap[right] < heap[idx] <= heap[left]`, breaking the Min-Heap invariant on the right branch",explanation:"Min-Heaps impose NO ordering between left and right siblings. The right child can easily be smaller than both `idx` and `left`, so both children must be inspected."},{id:20,question:"After Pop-Min extracts the root from [4, 9, 6, 12, 15, 8], which element temporarily occupies index 0 right before Heapify-Down starts?",options:["8 (the last leaf at index 5)","9 (the left child at index 1)","6 (the right child at index 2)","15 (the largest element in the array)"],answer:"8 (the last leaf at index 5)",explanation:"Pop-Min always promotes the rightmost leaf of the bottom level (array index `size - 1`, which is 8 at index 5) to index 0, even though 15 happens to be larger elsewhere in the tree."},{id:21,question:"Following Question 20, after 8 is placed at index 0 in [8, 9, 6, 12, 15], how many swaps does Heapify-Down perform?",options:["1 swap (8 swaps with right child 6 at index 2, then stops because index 2 has no children)","0 swaps (8 stays at the root)","2 swaps (8 swaps with 9, then with 12)","3 swaps (8 sinks to index 4)"],answer:"1 swap (8 swaps with right child 6 at index 2, then stops because index 2 has no children)",explanation:"At idx 0 (8): left[1]=9, right[2]=6. Smallest is 6 at idx 2, so swap -> [6, 9, 8, 12, 15]. At idx 2, left=5 and right=6 are both >= size (5), so Heapify-Down stops after 1 swap."},{id:22,question:"If you decrease the key at index `k` in a Min-Heap (decrease-key operation), which helper restores the invariant?",options:["heapify_up(heap, k), because a smaller value can only violate the parent above it, never its children below","heapify_down(heap, k), because a smaller value must sink toward the leaves","Both heapify_up and heapify_down starting at index 0","Rebuilding the heap from scratch in O(N log N)"],answer:"heapify_up(heap, k), because a smaller value can only violate the parent above it, never its children below",explanation:"Making `heap[k]` smaller preserves `heap[k] <= heap[child]` (since it was already <= its children), so only `heap[parent(k)] <= heap[k]` may be broken—which `heapify_up(heap, k)` repairs."},{id:23,question:"If you increase the key at index `k` in a Min-Heap (increase-key operation), which helper restores the invariant?",options:["heapify_down(heap, k), because a larger value can only violate its children below it, never its parent above","heapify_up(heap, k), because a larger value must bubble toward index 0","Swap index k with index 0 and run heapify_up","No restoration is ever needed when increasing a key"],answer:"heapify_down(heap, k), because a larger value can only violate its children below it, never its parent above",explanation:"Increasing `heap[k]` keeps `heap[parent(k)] <= heap[k]` valid, but `heap[k]` might now exceed `heap[left]` or `heap[right]`. Running `heapify_down(heap, k)` sinks it until order holds."},{id:24,question:"In our C struct `MinHeap` with `int *data; int size; int capacity;`, why should `destroy_min_heap(MinHeap **heap_ref)` accept a double pointer?",options:["So it can free `data`, free the `MinHeap` struct, and set the caller's pointer `*heap_ref = NULL` to prevent dangling pointer use-after-free bugs","Because C requires double pointers whenever `malloc` is used","To store two separate copies of the heap array in memory","So `heapify_up` can resize the struct on the stack"],answer:"So it can free `data`, free the `MinHeap` struct, and set the caller's pointer `*heap_ref = NULL` to prevent dangling pointer use-after-free bugs",explanation:"Passing `MinHeap **` lets the destructor nullify the caller's variable directly after `free()`, eliminating accidental reuse of stale heap addresses."},{id:25,question:"What is the time complexity of extracting ALL N elements one by one from a Min-Heap using repeated `heap_pop_min` calls?",options:["O(N log N), because each of the N pops takes at most O(log N) Heapify-Down work","O(N), because each pop is O(1) amortized","O(log N), because all pops run in parallel","O(N^2), because each pop shifts N elements"],answer:"O(N log N), because each of the N pops takes at most O(log N) Heapify-Down work",explanation:"Each `heap_pop_min` removes the root and sifts down in O(log N) time. Performing N extractions yields N * O(log N) = O(N log N) total time—the core extraction phase of Heapsort."}],K=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: Heaps, Priority Queues & Huffman Coding (002_002)\r
Topic 1: Heapify-Up and Heapify-Down Mechanics: Invariant restoration during push and pop operations\r
Mentor: Sukanta Hui (Barrackpore, West Bengal)\r
================================================================================\r
\r
1. WHAT IS THE BINARY MIN-HEAP INVARIANT?\r
--------------------------------------------------------------------------------\r
Every valid Binary Min-Heap must obey TWO strict invariants at all times:\r
\r
  A. Structural (Shape) Invariant:\r
     The tree is a Complete Binary Tree stored contiguously in a 1D array\r
     (indices 0 .. size - 1). Every level is full except possibly the last,\r
     which fills strictly from LEFT to RIGHT with zero gaps.\r
\r
  B. Heap-Order Invariant (Min-Heap):\r
     For every node at index i > 0:\r
       heap[parent(i)] <= heap[i]\r
     where:\r
       parent(i)      = (i - 1) / 2\r
       left_child(i)  = 2 * i + 1\r
       right_child(i) = 2 * i + 2\r
\r
Because of these two rules, the global minimum is ALWAYS at root index 0.\r
Notice that siblings have NO ordering requirement between them (left child\r
can be larger or smaller than right child).\r
\r
--------------------------------------------------------------------------------\r
2. PUSH OPERATION & HEAPIFY-UP (SIFT-UP / BUBBLE-UP)\r
--------------------------------------------------------------------------------\r
Goal: Insert key \`val\` without breaking either invariant.\r
\r
Why NOT insert at the root?\r
  Inserting at index 0 would either overwrite the minimum or require shifting\r
  all N elements in O(N) time.\r
\r
Two-Phase Push Protocol:\r
  Phase 1 (Protect Shape):\r
    Place \`val\` at index \`i = heap->size\` (the very next open leaf slot) and\r
    increment \`heap->size\`. Shape invariant is preserved immediately!\r
  Phase 2 (Restore Order via Heapify-Up):\r
    While i > 0:\r
      parent = (i - 1) / 2\r
      if heap[i] < heap[parent]:\r
          swap(heap[i], heap[parent])\r
          i = parent\r
      else:\r
          break   // Parent is already <= child; ancestor path is valid!\r
\r
Example Trace: Push 8 into Min-Heap [15, 20, 30, 35, 42]\r
  Step 1: Append 8 at index 5 -> [15, 20, 30, 35, 42, 8]\r
  Step 2: Compare idx 5 (8) with parent (5-1)/2 = idx 2 (30): 8 < 30 -> SWAP\r
          Array: [15, 20, 8, 35, 42, 30], idx becomes 2\r
  Step 3: Compare idx 2 (8) with parent (2-1)/2 = idx 0 (15): 8 < 15 -> SWAP\r
          Array: [8, 20, 15, 35, 42, 30], idx becomes 0\r
  Step 4: idx == 0 -> STOP. Root is now 8!\r
\r
--------------------------------------------------------------------------------\r
3. POP-MIN OPERATION & HEAPIFY-DOWN (SIFT-DOWN / SINK-DOWN)\r
--------------------------------------------------------------------------------\r
Goal: Remove and return the minimum element at index 0 in O(log N) time.\r
\r
Why NOT delete index 0 and shift elements left?\r
  Shifting elements left breaks parent-child index math AND costs O(N) time!\r
\r
Three-Phase Pop-Min Protocol:\r
  Phase 1 (Extract & Protect Shape):\r
    Save \`min_val = heap[0]\`.\r
    Decrement \`heap->size\`.\r
    If heap->size > 0, copy the LAST leaf \`heap[heap->size]\` into \`heap[0]\`.\r
    (Removing the last leaf keeps the Complete Binary Tree intact!)\r
  Phase 2 (Restore Order via Heapify-Down):\r
    Start at idx = 0:\r
      left  = 2 * idx + 1\r
      right = 2 * idx + 2\r
      smallest = idx\r
      if (left < size  && heap[left]  < heap[smallest]) smallest = left;\r
      if (right < size && heap[right] < heap[smallest]) smallest = right;\r
      if (smallest == idx) break;   // Node <= both valid children -> DONE!\r
      swap(heap[idx], heap[smallest]);\r
      idx = smallest;\r
\r
CRITICAL RULE:\r
  Always swap with the SMALLER of the two valid children (in a Min-Heap).\r
  Swapping with the larger child would place a larger key above the smaller\r
  sibling, immediately breaking the heap-order invariant!\r
\r
Example Trace: Pop-Min from [8, 20, 15, 35, 42, 30]\r
  Step 1: Save 8. Move last leaf (30) to root[0], shrink size to 5.\r
          Array: [30, 20, 15, 35, 42]\r
  Step 2: At idx 0 (30): left[1]=20, right[2]=15.\r
          Smaller child is right[2]=15 (15 < 20 and 15 < 30).\r
          Swap idx 0 (30) <-> idx 2 (15) -> [15, 20, 30, 35, 42], idx becomes 2.\r
  Step 3: At idx 2 (30): left[5] (5 >= size 5), right[6] (6 >= size 5).\r
          No children exist -> smallest == 2 -> STOP!\r
\r
--------------------------------------------------------------------------------\r
4. CORNER CASES & DEFENSIVE C CHECKS\r
--------------------------------------------------------------------------------\r
1. Empty Heap Pop (size == 0):\r
   Must return false / error flag before reading heap[0]. Never decrement size\r
   below 0!\r
2. Full Heap Push (size == capacity):\r
   Reject or realloc() safely before writing heap[size].\r
3. Single-Element Pop (size == 1):\r
   Save heap[0], decrement size to 0, and SKIP Heapify-Down (no nodes remain).\r
4. Half-Full Internal Node (left < size, right == size):\r
   A complete tree node can have ONLY a left child and NO right child. Always\r
   guard BOTH \`left < size\` and \`right < size\` separately!\r
5. Duplicate Values (e.g. parent == child):\r
   Use strict \`<\` (\`heap[child] < heap[parent]\`), NOT \`<=\`, to stop early and\r
   avoid redundant swaps when equal keys meet.\r
\r
--------------------------------------------------------------------------------\r
5. COMPLEXITY & COMPARISON BUDGET SUMMARY\r
--------------------------------------------------------------------------------\r
Height of an N-node Complete Binary Tree: h = floor(log2 N)\r
\r
  Operation   | Worst Time | Average Time | Aux Space        | Max Swaps\r
  ------------+------------+--------------+------------------+-----------\r
  peek_min()  | O(1)       | O(1)         | O(1)             | 0\r
  push(x)     | O(log N)   | O(1)*        | O(1) iterative   | <= h\r
  pop_min()   | O(log N)   | O(log N)     | O(1) iterative   | <= h\r
\r
  * Note: Random insertions into a Min-Heap take O(1) time on average because\r
    most nodes live near the bottom (over half the nodes are leaves!), whereas\r
    pop_min() moves a large leaf to the root so it usually sinks near the bottom\r
    in Theta(log N) steps.\r
  * Comparisons per level:\r
    - Heapify-Up does 1 comparison per level   -> at most floor(log2 N)\r
    - Heapify-Down does 2 comparisons per level -> at most 2 * floor(log2 N)\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,R=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
#include <limits.h>\r
\r
typedef struct {\r
    int *data;\r
    int size;\r
    int capacity;\r
} MinHeap;\r
\r
static void swap_int(int *a, int *b) {\r
    int temp = *a;\r
    *a = *b;\r
    *b = temp;\r
}\r
\r
MinHeap *create_min_heap(int capacity) {\r
    if (capacity <= 0) {\r
        return NULL;\r
    }\r
    MinHeap *heap = (MinHeap *)malloc(sizeof(*heap));\r
    if (!heap) {\r
        return NULL;\r
    }\r
    heap->data = (int *)malloc((size_t)capacity * sizeof(*(heap->data)));\r
    if (!heap->data) {\r
        free(heap);\r
        return NULL;\r
    }\r
    heap->size = 0;\r
    heap->capacity = capacity;\r
    return heap;\r
}\r
\r
void destroy_min_heap(MinHeap **heap_ref) {\r
    if (!heap_ref || !(*heap_ref)) {\r
        return;\r
    }\r
    free((*heap_ref)->data);\r
    (*heap_ref)->data = NULL;\r
    free(*heap_ref);\r
    *heap_ref = NULL;\r
}\r
\r
void print_heap_array(const MinHeap *heap, const char *label) {\r
    printf("  %s [size=%d]: [", label, heap->size);\r
    for (int i = 0; i < heap->size; ++i) {\r
        printf("%d%s", heap->data[i], (i + 1 < heap->size) ? ", " : "");\r
    }\r
    printf("]\\n");\r
}\r
\r
bool verify_min_heap_invariant(const MinHeap *heap) {\r
    for (int i = 0; i < heap->size; ++i) {\r
        int left = 2 * i + 1;\r
        int right = 2 * i + 2;\r
        if (left < heap->size && heap->data[i] > heap->data[left]) {\r
            return false;\r
        }\r
        if (right < heap->size && heap->data[i] > heap->data[right]) {\r
            return false;\r
        }\r
    }\r
    return true;\r
}\r
\r
/*\r
 * Heapify-Up (Sift-Up / Bubble-Up):\r
 * Restores Min-Heap order after appending a new key at index \`idx\`.\r
 * Stops when \`idx == 0\` (reached root) or \`parent <= child\`.\r
 */\r
void heapify_up(MinHeap *heap, int idx, bool trace) {\r
    while (idx > 0) {\r
        int parent = (idx - 1) / 2;\r
        if (trace) {\r
            printf("    [Heapify-Up] compare child[%d]=%d with parent[%d]=%d -> ",\r
                   idx, heap->data[idx], parent, heap->data[parent]);\r
        }\r
        if (heap->data[idx] < heap->data[parent]) {\r
            if (trace) {\r
                printf("SWAP (%d <-> %d)\\n", heap->data[idx], heap->data[parent]);\r
            }\r
            swap_int(&heap->data[idx], &heap->data[parent]);\r
            idx = parent;\r
        } else {\r
            if (trace) {\r
                printf("STOP (invariant restored)\\n");\r
            }\r
            break;\r
        }\r
    }\r
    if (trace && idx == 0) {\r
        printf("    [Heapify-Up] reached root index [0], STOP\\n");\r
    }\r
}\r
\r
/*\r
 * Heapify-Down (Sift-Down / Sink-Down):\r
 * Restores Min-Heap order starting at \`idx\` (typically 0 after Pop-Min).\r
 * Always picks the SMALLER valid child before deciding whether to swap.\r
 */\r
void heapify_down(MinHeap *heap, int idx, bool trace) {\r
    while (true) {\r
        int left = 2 * idx + 1;\r
        int right = 2 * idx + 2;\r
        int smallest = idx;\r
\r
        if (left < heap->size && heap->data[left] < heap->data[smallest]) {\r
            smallest = left;\r
        }\r
        if (right < heap->size && heap->data[right] < heap->data[smallest]) {\r
            smallest = right;\r
        }\r
\r
        if (trace) {\r
            printf("    [Heapify-Down] at[%d]=%d", idx, heap->data[idx]);\r
            if (left < heap->size) {\r
                printf(", left[%d]=%d", left, heap->data[left]);\r
            }\r
            if (right < heap->size) {\r
                printf(", right[%d]=%d", right, heap->data[right]);\r
            }\r
            printf(" -> ");\r
        }\r
\r
        if (smallest != idx) {\r
            if (trace) {\r
                printf("SWAP with smallest[%d]=%d\\n", smallest, heap->data[smallest]);\r
            }\r
            swap_int(&heap->data[idx], &heap->data[smallest]);\r
            idx = smallest;\r
        } else {\r
            if (trace) {\r
                printf("STOP (parent <= valid children)\\n");\r
            }\r
            break;\r
        }\r
    }\r
}\r
\r
bool heap_push(MinHeap *heap, int value, bool trace) {\r
    if (!heap || heap->size >= heap->capacity) {\r
        if (trace) {\r
            printf("PUSH(%d): FAILED (heap full or NULL)\\n", value);\r
        }\r
        return false;\r
    }\r
\r
    int insert_idx = heap->size;\r
    heap->data[insert_idx] = value;\r
    heap->size++;\r
\r
    if (trace) {\r
        printf("\\nPUSH(%d): placed at tail index [%d]\\n", value, insert_idx);\r
        print_heap_array(heap, "Before Heapify-Up");\r
    }\r
\r
    heapify_up(heap, insert_idx, trace);\r
\r
    if (trace) {\r
        print_heap_array(heap, "After  Heapify-Up");\r
        printf("  Invariant valid: %s\\n",\r
               verify_min_heap_invariant(heap) ? "YES" : "NO");\r
    }\r
    return true;\r
}\r
\r
bool heap_pop_min(MinHeap *heap, int *out_min, bool trace) {\r
    if (!heap || heap->size <= 0) {\r
        if (trace) {\r
            printf("\\nPOP_MIN(): FAILED (heap underflow)\\n");\r
        }\r
        return false;\r
    }\r
\r
    int min_val = heap->data[0];\r
    if (out_min) {\r
        *out_min = min_val;\r
    }\r
\r
    if (trace) {\r
        printf("\\nPOP_MIN(): extracted root[0]=%d\\n", min_val);\r
    }\r
\r
    heap->size--;\r
    if (heap->size > 0) {\r
        int moved_leaf = heap->data[heap->size];\r
        heap->data[0] = moved_leaf;\r
        if (trace) {\r
            printf("  Moved last leaf %d -> root[0], shrunk size to %d\\n",\r
                   moved_leaf, heap->size);\r
            print_heap_array(heap, "Before Heapify-Down");\r
        }\r
        heapify_down(heap, 0, trace);\r
    } else if (trace) {\r
        printf("  Heap had 1 element; now empty (no Heapify-Down needed)\\n");\r
    }\r
\r
    if (trace) {\r
        print_heap_array(heap, "After  Heapify-Down");\r
        printf("  Invariant valid: %s\\n",\r
               verify_min_heap_invariant(heap) ? "YES" : "NO");\r
    }\r
    return true;\r
}\r
\r
int main(void) {\r
    MinHeap *heap = create_min_heap(16);\r
    if (!heap) {\r
        fprintf(stderr, "Allocation failure\\n");\r
        return 1;\r
    }\r
\r
    printf("=== Min-Heap Push (Heapify-Up) & Pop-Min (Heapify-Down) Demo ===\\n");\r
\r
    int inputs[] = {35, 20, 42, 15, 30, 8, 20};\r
    int n = (int)(sizeof(inputs) / sizeof(inputs[0]));\r
\r
    for (int i = 0; i < n; ++i) {\r
        heap_push(heap, inputs[i], true);\r
    }\r
\r
    printf("\\n--- Extracting all minimums in ascending priority order ---\\n");\r
    int extracted = INT_MIN;\r
    while (heap_pop_min(heap, &extracted, true)) {\r
        printf("  -> Popped value delivered to caller: %d\\n", extracted);\r
    }\r
\r
    /* Edge case: pop from empty heap */\r
    heap_pop_min(heap, &extracted, true);\r
\r
    destroy_min_heap(&heap);\r
    printf("\\nAll heap memory freed cleanly (heap == %s).\\n",\r
           heap == NULL ? "NULL" : "NON-NULL");\r
    return 0;\r
}\r
`,A=15,_=[{id:"standard",label:"Standard Heap [10..25]",data:[10,20,15,40,50,30,25],hint:"Try pushing 8 (bubbles to root) or Pop-Min (extracts 10)"},{id:"climb",label:"Deep Climb [15..30]",data:[15,25,20,35,40,30],hint:"Push 5 to watch a full 3-level Heapify-Up climb"},{id:"cascade",label:"Pop Cascade [5..40]",data:[5,12,18,25,30,22,40],hint:"Pop-Min extracts 5 and sifts 40 down to a leaf"},{id:"single",label:"Single Node [42]",data:[42],hint:"Pop-Min tests the size == 1 base case (no sift-down)"}];function C(m){const t=Math.floor(Math.log2(m+1)),i=Math.pow(2,t)-1,l=m-i,h=Math.pow(2,t),r=(l+.5)/h*680,d=44+t*74;return{x:r,y:d,depth:t}}function X(m){for(let t=0;t<m.length;t++){const i=2*t+1,l=2*t+2;if(i<m.length&&m[t]>m[i]||l<m.length&&m[t]>m[l])return!1}return!0}function Q(m,t){const i=[...m],l=[],h=i.length;if(i.push(t),l.push({opType:"PUSH",phase:"APPEND",heap:[...i],focusIdx:h,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:`APPEND AT [${h}]`,badgeClass:"bg-sky-500/20 text-sky-300 border-sky-400/50",formula:`insert_idx = size = ${h}`,cLine:`heap->data[${h}] = ${t}; heap->size = ${i.length};`,message:`Phase 1 (Shape): Placed ${t} at tail index [${h}] so the Complete Binary Tree stays gap-free.`,extracted:null,done:h===0}),h===0)return l.push({opType:"PUSH",phase:"DONE",heap:[...i],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"ROOT READY",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"idx == 0 (no parent)",cLine:"/* Single root element satisfies Min-Heap invariant */",message:`Heap was empty, so ${t} at index [0] immediately satisfies the Min-Heap invariant.`,extracted:null,done:!0}),l;let a=h;for(;a>0;){const r=Math.floor((a-1)/2),d=i[a]<i[r];if(l.push({opType:"PUSH",phase:"COMPARE_UP",heap:[...i],focusIdx:a,compareIdx:r,otherChildIdx:null,swappedPair:null,badgeText:d?"VIOLATION → SWAP":"ORDER VALID → STOP",badgeClass:d?"bg-amber-500/20 text-amber-300 border-amber-400/50":"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`parent = (${a} - 1) / 2 = ${r}`,cLine:`if (data[${a}] < data[${r}]) // ${i[a]} < ${i[r]} is ${d?"TRUE":"FALSE"}`,message:d?`Compare child[${a}]=${i[a]} with parent[${r}]=${i[r]}: ${i[a]} is smaller, so parent invariant is broken!`:`Compare child[${a}]=${i[a]} with parent[${r}]=${i[r]}: parent <= child holds. Stopping early!`,extracted:null,done:!d}),!d)return l;const f=i[a];i[a]=i[r],i[r]=f,l.push({opType:"PUSH",phase:"SWAP_UP",heap:[...i],focusIdx:r,compareIdx:a,otherChildIdx:null,swappedPair:[r,a],badgeText:`SWAPPED [${a}] ↔ [${r}]`,badgeClass:"bg-cyan-500/20 text-cyan-300 border-cyan-400/50",formula:`idx ← parent (${r})`,cLine:`swap(&data[${a}], &data[${r}]); idx = ${r};`,message:`Swapped ${i[r]} up to index [${r}] and pushed ${i[a]} down to index [${a}].`,extracted:null,done:r===0}),a=r}return l.push({opType:"PUSH",phase:"DONE",heap:[...i],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"REACHED ROOT [0]",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"idx == 0 → Invariant Restored",cLine:"/* while (idx > 0) terminates at root index 0 */",message:`Value ${i[0]} reached root index [0]. Both Shape and Min-Heap invariants are restored!`,extracted:null,done:!0}),l}function Z(m){if(m.length===0)return[];const t=[...m],i=[],l=t[0];if(i.push({opType:"POP",phase:"PEEK_ROOT",heap:[...t],focusIdx:0,compareIdx:t.length>1?t.length-1:null,otherChildIdx:null,swappedPair:null,badgeText:`EXTRACT MIN = ${l}`,badgeClass:"bg-rose-500/20 text-rose-300 border-rose-400/50",formula:`min_val = heap[0] = ${l}`,cLine:`int min_val = heap->data[0]; // ${l}`,message:t.length===1?`Identified global minimum ${l} at root [0]. Heap has only 1 element.`:`Identified global minimum ${l} at root [0]. Preparing to promote last leaf [${t.length-1}] = ${t[t.length-1]}.`,extracted:l,done:!1}),t.length===1)return i.push({opType:"POP",phase:"DONE",heap:[],focusIdx:null,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"EMPTY HEAP (SIZE 0)",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"size-- → 0 (skip Heapify-Down)",cLine:"heap->size--; /* size == 0, skip heapify_down */",message:`Popped ${l}. Because size became 0, no nodes remain and Heapify-Down is skipped.`,extracted:l,done:!0}),i;const h=t.pop();t[0]=h,i.push({opType:"POP",phase:"PROMOTE_LEAF",heap:[...t],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"LAST LEAF → [0]",badgeClass:"bg-amber-500/20 text-amber-300 border-amber-400/50",formula:`size = ${t.length}, heap[0] ← ${h}`,cLine:`heap->size--; heap->data[0] = heap->data[${t.length}]; // ${h}`,message:`Moved last leaf ${h} into root [0] and shrank size to ${t.length}. Shape is intact; now sinking ${h} down.`,extracted:l,done:!1});let a=0;for(;;){const r=2*a+1,d=2*a+2,f=r<t.length,y=d<t.length;if(!f)return i.push({opType:"POP",phase:"DONE",heap:[...t],focusIdx:a,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"LEAF REACHED → DONE",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`left = ${r} >= size (${t.length})`,cLine:`/* No children inside bounds [0..${t.length-1}]; heapify_down stops */`,message:`Node [${a}]=${t[a]} has no children (left=${r} >= size ${t.length}). Min-Heap invariant is restored!`,extracted:l,done:!0}),i;let o=a;f&&t[r]<t[o]&&(o=r),y&&t[d]<t[o]&&(o=d);const M=o===r?y?d:null:o===d?r:y?d:null,u=o!==a,P=y?`left[${r}]=${t[r]}, right[${d}]=${t[d]}`:`left[${r}]=${t[r]} (no right child)`;if(i.push({opType:"POP",phase:"COMPARE_DOWN",heap:[...t],focusIdx:a,compareIdx:u?o:r,otherChildIdx:u?M:y?d:null,swappedPair:null,badgeText:u?`SMALLEST CHILD [${o}]`:"PARENT <= CHILDREN",badgeClass:u?"bg-amber-500/20 text-amber-300 border-amber-400/50":"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`left=${r}, right=${y?d:"N/A"} → smallest=${o}`,cLine:u?`smallest = ${o}; // ${t[o]} < ${t[a]}`:`smallest == ${a}; // ${t[a]} <= valid children`,message:u?`At [${a}]=${t[a]}: inspected ${P}. Smaller child is [${o}]=${t[o]} → must swap!`:`At [${a}]=${t[a]}: inspected ${P}. Parent is already <= all valid children → invariant restored!`,extracted:l,done:!u}),!u)return i;const T=t[a];t[a]=t[o],t[o]=T,i.push({opType:"POP",phase:"SWAP_DOWN",heap:[...t],focusIdx:o,compareIdx:a,otherChildIdx:null,swappedPair:[a,o],badgeText:`SWAPPED [${a}] ↔ [${o}]`,badgeClass:"bg-cyan-500/20 text-cyan-300 border-cyan-400/50",formula:`idx ← smallest (${o})`,cLine:`swap(&data[${a}], &data[${o}]); idx = ${o};`,message:`Promoted smaller child ${t[a]} to [${a}] and sank ${t[o]} down to [${o}].`,extracted:l,done:!1}),a=o}}function re(){const m=g.useRef([]),[t,i]=g.useState("standard"),[l,h]=g.useState([10,20,15,40,50,30,25]),[a,r]=g.useState([{opType:"IDLE",phase:"READY",heap:[10,20,15,40,50,30,25],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"VALID MIN-HEAP",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"parent(i) = (i - 1) / 2",cLine:"// Ready: enter a value to Push or click Pop-Min to extract root[0]",message:"Min-Heap loaded. Push any number to watch Heapify-Up climb, or Pop-Min to watch Heapify-Down sink.",extracted:null,done:!0}]),[d,f]=g.useState(0),[y,o]=g.useState(!1),[M,u]=g.useState("8"),[P,T]=g.useState([]),[D,j]=g.useState("");g.useEffect(()=>{const n=new IntersectionObserver(s=>{s.forEach(c=>{c.isIntersecting&&c.target.classList.add("is-visible")})},{threshold:.08});return m.current.forEach(s=>{s&&n.observe(s)}),()=>n.disconnect()},[]);const b=n=>{n&&!m.current.includes(n)&&m.current.push(n)};g.useEffect(()=>{if(!y)return;if(d>=a.length-1){o(!1);return}const n=setTimeout(()=>{f(s=>Math.min(s+1,a.length-1))},950);return()=>clearTimeout(n)},[y,d,a.length]);const p=a[d]||a[0],O=d>=a.length-1,w=p.heap,z=X(w),E=n=>{o(!1),j(""),i(n.id),h([...n.data]),T([]),r([{opType:"IDLE",phase:"READY",heap:[...n.data],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"PRESET LOADED",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`size = ${n.data.length} / ${A}`,cLine:`// Loaded preset: ${n.label}`,message:n.hint,extracted:null,done:!0}]),f(0)},$=n=>{o(!1),j("");const s=parseInt(n!==void 0?n:M,10);if(Number.isNaN(s)){j("Enter a valid integer (for example: 8, 17, or 45).");return}const c=a.length>0?a[a.length-1].heap:l;if(c.length>=A){j(`Visualizer tree holds up to ${A} nodes (4 full levels). Pop-Min first!`);return}const x=Q(c,s);h(x[x.length-1].heap),r(x),f(0),o(!0),u("")},U=()=>{o(!1),j("");const n=a.length>0?a[a.length-1].heap:l;if(n.length===0){j("Heap Underflow: cannot Pop-Min from an empty heap (size == 0).");return}const s=Z(n),c=s[0].extracted;h(s[s.length-1].heap),T(x=>[...x,c]),r(s),f(0),o(!0)},B=()=>{const n=Math.floor(Math.random()*60)+1;$(String(n))},W=()=>{const n=_.find(s=>s.id===t)||_[0];E(n)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🪜"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 1"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Heapify-Up and Heapify-Down Mechanics: Invariant restoration during push and pop operations"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Every push and pop on a Binary Heap protects two contracts at once: keeping the tree completely packed from left to right, and restoring parent-before-child priority order in O(log N) swaps."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-201"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🏥"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Emergency Triage Ladder Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Mental Model & Barrackpore Lab Classroom Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Push = Walk-In Patient Climbs Up"}),e.jsxs("p",{className:"leading-relaxed",children:["Suppose an emergency ward ranks patients by urgency number (smaller number = more urgent). A new patient always takes the ",e.jsx("strong",{children:"next empty seat at the back"})," (index ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"size"}),"). If their urgency beats their supervisor above, they swap seats upward (",e.jsx("strong",{children:"Heapify-Up"}),") until the boss above them is strictly more urgent."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-amber-400 font-bold",children:"2. Pop-Min = Doctor Calls #1 & Last Seat Fills In"}),e.jsxs("p",{className:"leading-relaxed",children:["The doctor always treats the person at the front desk (root ",e.jsx("code",{className:"text-amber-300 font-mono",children:"[0]"}),"). To avoid sliding everyone forward one chair, we move the ",e.jsx("strong",{children:"very last patient"})," into seat ",e.jsx("code",{className:"font-mono",children:"[0]"}),", then let them step down (",e.jsx("strong",{children:"Heapify-Down"}),"), always swapping with the ",e.jsx("em",{children:"more urgent"})," of their two direct subordinates."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Shape First, Priority Second"}),e.jsxs("p",{className:"leading-relaxed",children:["Because Push only appends at the tail and Pop-Min only deletes the tail, the array ",e.jsx("strong",{children:"never develops empty holes"}),". Only one local parent-child link can be out of order at a time, and fixing that single path takes at most tree height steps."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:`"Sir, when we call Pop-Min, why don't we just delete index 0 and shift elements [1..N-1] one step left? Isn't the root gone anyway?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Try tracing what happens to index 1 and index 2 if you shift left, Swadeep! Index 2 becomes index 1, which suddenly makes index 3 and 4 its children instead of 5 and 6—the entire tree wiring scrambles, AND shifting costs O(N) time. Swapping the last leaf into index 0 keeps every level packed in O(1) time."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsx("em",{children:`"And during Heapify-Down, if my node is 35, left child is 12, and right child is 20, why can't I swap with 20 since 20 is also smaller than 35?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Because 20 would sit at the parent seat directly above 12! Then parent 20 would be larger than left child 12, breaking the Min-Heap contract. In a Min-Heap, you must ALWAYS promote the smaller of the two valid children."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Wait—what if a node only has a left child and no right child? Yesterday my C loop crashed checking ',e.jsx("code",{className:"font-mono text-amber-200",children:"data[right]"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:['"Same thing bit me on a 2-element heap! Index 0 had ',e.jsx("code",{className:"font-mono text-cyan-300",children:"left = 1 (< 2)"}),", but ",e.jsx("code",{className:"font-mono text-rose-300",children:"right = 2"})," was outside ",e.jsx("code",{className:"font-mono",children:"size"}),". Guarding both ",e.jsx("code",{className:"font-mono",children:"left < size"})," and ",e.jsx("code",{className:"font-mono",children:"right < size"}),' separately fixed it."']})]})]})]})]})}),e.jsx("section",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Min-Heap Push (Heapify-Up) & Pop-Min (Heapify-Down) Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Insert any integer to trace Heapify-Up climbing toward the root, or Pop-Min to watch the last leaf replace the root and sift down."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300",children:["size: ",e.jsx("strong",{className:"text-white",children:w.length})," / ",A]}),e.jsx("span",{className:`px-3 py-1.5 rounded-lg border font-bold ${z?"bg-emerald-950/60 border-emerald-500/40 text-emerald-300":"bg-amber-950/60 border-amber-500/40 text-amber-300"}`,children:z?"Invariant: VALID":"Invariant: RESTORING..."})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Presets:"}),_.map(n=>{const s=n.id===t;return e.jsx("button",{onClick:()=>E(n),className:`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${s?"bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-md":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:n.label},n.id)})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-3 items-center bg-slate-950/80 border border-slate-800 rounded-xl p-4",children:[e.jsxs("form",{onSubmit:n=>{n.preventDefault(),$()},className:"lg:col-span-6 flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:M,onChange:n=>u(n.target.value),placeholder:"Key (e.g. 8)",className:"w-28 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-200 font-mono focus:outline-none focus:border-cyan-400"}),e.jsx("button",{type:"submit",className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"⬆ Push (Heapify-Up)"}),e.jsx("button",{type:"button",onClick:B,className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-300 border border-slate-700 text-xs font-mono transition",children:"+ Random"})]}),e.jsxs("div",{className:"lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-2",children:[e.jsx("button",{type:"button",onClick:U,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"⬇ Pop-Min (Heapify-Down)"}),e.jsx("button",{type:"button",onClick:W,className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs sm:text-sm transition",children:"Reset Heap"})]})]}),D&&e.jsxs("div",{className:"px-4 py-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs font-mono",children:["⚠️ ",D]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-3",children:[e.jsxs("div",{className:"md:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("span",{className:`px-2.5 py-1 rounded-md border text-[11px] font-mono font-bold ${p.badgeClass}`,children:p.badgeText}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Step ",d+1," / ",a.length]})]}),e.jsxs("div",{className:"text-xs font-mono text-sky-300",children:["Index Math: ",e.jsx("span",{className:"text-white",children:p.formula})]})]}),e.jsxs("div",{className:"md:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase tracking-wider",children:"Live C Operation Trace"}),e.jsx("code",{className:"text-xs font-mono text-emerald-300 break-all",children:p.cLine})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[e.jsx("span",{className:"font-mono text-slate-400 uppercase tracking-wider",children:"Complete Binary Tree View (0-Indexed Topology)"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] font-mono",children:[e.jsxs("span",{className:"flex items-center gap-1.5 text-cyan-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," Active Focus"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-amber-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," Compared Target"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-emerald-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"})," Swapped / Valid"]})]})]}),w.length===0?e.jsx("div",{className:"h-44 flex items-center justify-center text-sm font-mono text-slate-500 italic",children:"[ Heap is empty (size == 0) — Push any key to plant a new root! ]"}):e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 680 308",className:"w-full min-w-[540px] max-h-[300px] mx-auto select-none",role:"img","aria-label":"Min-Heap Binary Tree Visualization",children:[w.map((n,s)=>{if(s===0)return null;const c=Math.floor((s-1)/2),x=C(c),v=C(s),N=p.focusIdx===s&&p.compareIdx===c||p.focusIdx===c&&p.compareIdx===s||p.swappedPair&&p.swappedPair.includes(s)&&p.swappedPair.includes(c);return e.jsx("line",{x1:x.x,y1:x.y,x2:v.x,y2:v.y,stroke:N?"#22d3ee":"#334155",strokeWidth:N?3:2,strokeDasharray:N&&!p.swappedPair?"5 4":void 0},`edge-${c}-${s}`)}),w.map((n,s)=>{const{x:c,y:x}=C(s),v=p.focusIdx===s,N=p.compareIdx===s,H=p.otherChildIdx===s,L=p.swappedPair&&p.swappedPair.includes(s);let k="#0f172a",S="#475569",I="#e2e8f0";return L?(k="#064e3b",S="#34d399",I="#ecfdf5"):v?(k="#164e63",S="#22d3ee",I="#ecfeff"):N?(k="#451a03",S="#fbbf24",I="#fef3c7"):H&&(k="#1e1b4b",S="#818cf8",I="#e0e7ff"),e.jsxs("g",{children:[e.jsx("circle",{cx:c,cy:x,r:20,fill:k,stroke:S,strokeWidth:v||N||L?3:2}),e.jsx("text",{x:c,y:x+5,textAnchor:"middle",fill:I,fontSize:"14",fontWeight:"bold",fontFamily:"monospace",children:n}),e.jsxs("text",{x:c,y:x+33,textAnchor:"middle",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:["[",s,"]"]})]},`node-${s}`)})]})})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"text-slate-400 uppercase tracking-wider",children:["1D Contiguous Array Representation (data[0 .. ",Math.max(0,w.length-1),"])"]}),P.length>0&&e.jsxs("span",{className:"text-amber-300",children:["Popped Sequence: [",P.join(", "),"]"]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[64px]",children:w.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500 italic",children:"data[] = []"}):w.map((n,s)=>{const c=p.focusIdx===s,x=p.compareIdx===s,v=p.otherChildIdx===s,N=p.swappedPair&&p.swappedPair.includes(s);let H=s===0?"ROOT":"";return c?H="FOCUS":x?H=p.opType==="PUSH"?"PARENT":"SMALLEST":v&&(H="SIBLING"),e.jsxs("div",{className:`min-w-[58px] px-3 py-2 rounded-xl border font-mono text-center transition-all ${N?"bg-emerald-950/70 border-emerald-400 text-emerald-100 scale-105":c?"bg-cyan-950/80 border-cyan-400 text-cyan-100 scale-105":x?"bg-amber-950/70 border-amber-400 text-amber-100":v?"bg-indigo-950/60 border-indigo-400 text-indigo-100":"bg-slate-900 border-slate-800 text-slate-200"}`,children:[e.jsxs("div",{className:"text-[10px] text-slate-400",children:["[",s,"]"]}),e.jsx("div",{className:"text-base font-bold",children:n}),e.jsx("div",{className:"text-[9px] text-cyan-400 h-3",children:H})]},`cell-${s}`)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("button",{onClick:()=>{o(!1),f(n=>Math.max(0,n-1))},disabled:d===0,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition",children:"◀ Step Back"}),e.jsx("button",{onClick:()=>{o(!1),f(n=>Math.min(a.length-1,n+1))},disabled:O,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Step Forward ▶"}),e.jsx("button",{onClick:()=>{O&&f(0),o(n=>!n)},disabled:a.length<=1,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:y?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:()=>{o(!1),f(a.length-1)},disabled:O,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-sky-300 border border-slate-800 text-xs sm:text-sm font-semibold transition",children:"Skip to End ⏭"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:p.message})]})]})}),e.jsxs("section",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Corner Cases & Complexity Bounds"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Heapify-Up (Push & Decrease-Key)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Appending a new key at index ",e.jsx("code",{className:"font-mono text-cyan-300",children:"size"})," protects the Complete Binary Tree shape immediately. Only the single path up to root ",e.jsx("code",{className:"font-mono",children:"[0]"})," might violate Min-Heap order."]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:["Parent index is ",e.jsx("code",{className:"font-mono text-sky-300",children:"(idx - 1) / 2"}),"."]}),e.jsxs("li",{children:["While ",e.jsx("code",{className:"font-mono",children:"idx > 0"})," and ",e.jsx("code",{className:"font-mono text-amber-300",children:"data[idx] < data[parent]"}),", swap and climb."]}),e.jsxs("li",{children:["As soon as ",e.jsx("code",{className:"font-mono",children:"data[parent] ≤ data[idx]"}),", stop—ancestors above are already valid."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Heapify-Down (Pop-Min & Increase-Key)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Pop-Min removes root ",e.jsx("code",{className:"font-mono",children:"[0]"}),", copies the last leaf ",e.jsx("code",{className:"font-mono",children:"data[size - 1]"})," to ",e.jsx("code",{className:"font-mono",children:"[0]"}),", decrements ",e.jsx("code",{className:"font-mono",children:"size"}),", and sinks the misplaced key downward."]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:["Inspect ",e.jsx("code",{className:"font-mono text-sky-300",children:"left = 2 * idx + 1"})," and ",e.jsx("code",{className:"font-mono text-sky-300",children:"right = 2 * idx + 2"}),"."]}),e.jsxs("li",{children:["Pick ",e.jsx("code",{className:"font-mono text-emerald-300",children:"smallest"})," among ",e.jsx("code",{className:"font-mono",children:"[idx, left, right]"})," within ",e.jsx("code",{className:"font-mono",children:"size"}),"."]}),e.jsxs("li",{children:["If ",e.jsx("code",{className:"font-mono",children:"smallest == idx"}),", stop; otherwise swap and continue from ",e.jsx("code",{className:"font-mono",children:"smallest"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"3️⃣ Critical Corner Cases & Beginner Bugs"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Empty & Single-Node Pop:"})," Reject ",e.jsx("code",{className:"font-mono text-rose-300",children:"size == 0"})," before reading ",e.jsx("code",{className:"font-mono",children:"data[0]"}),". When ",e.jsx("code",{className:"font-mono",children:"size == 1"})," drops to ",e.jsx("code",{className:"font-mono",children:"0"}),", skip Heapify-Down."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Right Child:"})," A node can have ",e.jsx("code",{className:"font-mono",children:"left < size"})," while ",e.jsx("code",{className:"font-mono",children:"right == size"}),". Never assume a right child exists just because left exists!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Duplicate Keys:"})," Use strict ",e.jsx("code",{className:"font-mono",children:"<"})," instead of ",e.jsx("code",{className:"font-mono",children:"≤"})," so equal values stop early without pointless swaps."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Swapping with Larger Child:"})," Promoting the larger child in a Min-Heap immediately breaks order above the smaller sibling."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"4️⃣ Max-Heap Symmetry & Hole-Shifting"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Every structural invariant and index formula stays identical for a Max-Heap—only the comparison signs invert so larger keys bubble up and smaller keys sink down."}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"Min-Heap: child < parent (promote smallest child)"}),e.jsx("div",{children:"Max-Heap: child > parent (promote largest child)"}),e.jsx("div",{className:"text-slate-400 pt-1",children:"Optimization: hole-shifting saves the key in a temp register, shifts parents down (1 write/level), and writes once at the final index."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"⏱️ Time, Space & Comparison Budget"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300",children:["In an N-element Complete Binary Tree of height ",e.jsx("code",{className:"font-mono text-cyan-300",children:"h = floor(log2 N)"}),", Heapify-Up climbs at most ",e.jsx("code",{className:"font-mono",children:"h"})," levels (1 comparison/level), while Heapify-Down descends at most ",e.jsx("code",{className:"font-mono",children:"h"})," levels (up to 2 comparisons/level)."]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation"}),e.jsx("th",{className:"py-2 pr-4",children:"Worst-Case Time"}),e.jsx("th",{className:"py-2 pr-4",children:"Average Time"}),e.jsx("th",{className:"py-2 pr-4",children:"Max Comparisons"}),e.jsx("th",{className:"py-2",children:"Aux Space (Iterative)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"peek_min()"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"0"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"push(x) + Heapify-Up"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300 font-bold",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1) random*"}),e.jsx("td",{className:"py-2.5 pr-4",children:"floor(log2 N)"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"pop_min() + Heapify-Down"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300 font-bold",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"Theta(log N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"2 * floor(log2 N)"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-purple-300",children:"Extract All N Elements"}),e.jsx("td",{className:"py-2.5 pr-4 text-sky-300 font-bold",children:"O(N log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"O(N log N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"~2 N log2 N"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]})]})]})}),e.jsx("p",{className:"text-[11px] text-slate-400 font-mono",children:"* Random push is O(1) on average because over 50% of nodes sit on the bottom leaf level, so a random new key stops climbing after ~1-2 levels."})]})]}),e.jsxs("section",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(V,{code:R,initialCode:R,title:"heapify_mechanics_demo.c"})]}),e.jsx("section",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(F,{questions:G})}),e.jsx("section",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Y,{content:K,title:"DSA Topic Note: Heapify-Up and Heapify-Down Mechanics"})}),e.jsx("section",{ref:b,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(q,{topicName:"Heapify-Up and Heapify-Down Mechanics",mentorAdvice:"Always ask two questions before writing a single line of heap code: (1) Did I preserve the Complete Binary Tree shape first? (2) Did I compare against the SMALLER valid child before swapping down? Master those two invariants and Priority Queues, Heapsort, and Dijkstra become effortless."})})]})]})}export{re as default};
