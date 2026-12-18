import{b as j,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as K,P as J,T as ee}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as te}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";const Ie=[{id:1,question:"Why can a Binary Heap be stored inside a flat 1D array without any left or right child pointers?",options:["Because a Binary Heap is always a Complete Binary Tree with no gaps between levels from left to right","Because every node in a Binary Heap has at most one child","Because Binary Heaps are always sorted in ascending order from index 0 to N - 1","Because C compilers automatically convert tree structs into contiguous arrays"],answer:"Because a Binary Heap is always a Complete Binary Tree with no gaps between levels from left to right",explanation:"A Complete Binary Tree fills every level completely except possibly the last level, which fills strictly from left to right. This guarantees a gapless 1-to-1 level-order mapping onto array indices 0..N-1."},{id:2,question:"In a 0-based 1D array representation of a Binary Heap, what is the index of the left child of a node at index i?",options:["2 * i + 1","2 * i","2 * i + 2","(i - 1) / 2"],answer:"2 * i + 1",explanation:"In 0-based indexing, root is at 0, its children are at 1 and 2. For any node at index i, its left child is at 2 * i + 1 and its right child is at 2 * i + 2."},{id:3,question:"In a 0-based Binary Heap array, what is the index of the right child of a node at index i?",options:["2 * i + 2","2 * i + 1","2 * i - 1","(i + 1) / 2"],answer:"2 * i + 2",explanation:"Since the left child of node i resides at 2 * i + 1, the right child immediately follows it in level-order at 2 * i + 2."},{id:4,question:"For any non-root node at 0-based index i (where i > 0) in a Binary Heap array, which expression computes its parent index using integer division?",options:["(i - 1) / 2","i / 2","(i + 1) / 2","2 * i - 1"],answer:"(i - 1) / 2",explanation:"Both a left child (2p + 1) and a right child (2p + 2) satisfy ((child - 1) / 2) == p under integer floor division for p >= 0."},{id:5,question:"In a 0-based Binary Heap containing N = 11 elements (indices 0..10), what are the parent, left child, and right child indices of the node at index 4?",options:["Parent: 1, Left: 9, Right: 10","Parent: 2, Left: 8, Right: 9","Parent: 1, Left: 8, Right: 9","Parent: 2, Left: 9, Right: 10"],answer:"Parent: 1, Left: 9, Right: 10",explanation:"Parent = (4 - 1) / 2 = 3 / 2 = 1. Left = 2 * 4 + 1 = 9. Right = 2 * 4 + 2 = 10. All three are within [0..10]."},{id:6,question:"What happens in C if you evaluate the 0-based parent formula (i - 1) / 2 when i = 0 without guarding for the root?",options:["It evaluates to 0 because C integer division truncates -1 / 2 toward zero","It evaluates to -1, triggering an automatic array bounds exception","It wraps around to INT_MAX","It causes a compile-time error"],answer:"It evaluates to 0 because C integer division truncates -1 / 2 toward zero",explanation:"In C, (-1) / 2 truncates toward zero and yields 0, NOT -1. If a sift-up loop fails to check i > 0, it will compare heap[0] with itself or misbehave."},{id:7,question:"In a 0-based Binary Heap of size N, which index range contains ONLY leaf nodes (nodes with zero children)?",options:["N / 2 to N - 1","0 to (N / 2) - 1","(N / 2) + 1 to N - 1","N - 2 to N - 1"],answer:"N / 2 to N - 1",explanation:"A node at index i is a leaf iff its left child 2 * i + 1 >= N, which reduces to i >= floor(N / 2). Thus indices N / 2 through N - 1 are all leaves."},{id:8,question:"In a 0-based Binary Heap with N = 12 nodes, which index is the LAST internal (non-leaf) node?",options:["5","6","4","11"],answer:"5",explanation:"Internal nodes occupy indices 0 to (N / 2) - 1. For N = 12, (12 / 2) - 1 = 5. Notice index 5 has left child 11 (< 12) and no right child (12 >= 12)."},{id:9,question:"If a 0-based Binary Heap has an EVEN number of elements N (for example N = 10), what is true about its last internal node at index (N / 2) - 1?",options:["It has a left child at index N - 1, but NO right child","It has a right child, but NO left child","It has both a left child and a right child","It is actually a leaf node with zero children"],answer:"It has a left child at index N - 1, but NO right child",explanation:"For even N, let i = (N / 2) - 1. Then 2*i + 1 = N - 1 (valid last element), while 2*i + 2 = N (out of bounds). That single-child node is a classic corner case!"},{id:10,question:"Given a 0-based Binary Heap array [5, 12, 9, 20, 15, 18, 10], which element is at index 2 and what is its right child?",options:["Value at index 2 is 9, and its right child is 10 at index 6","Value at index 2 is 12, and its right child is 15 at index 4","Value at index 2 is 9, and its right child is 18 at index 5","Value at index 2 is 5, and its right child is 9 at index 2"],answer:"Value at index 2 is 9, and its right child is 10 at index 6",explanation:"Index 2 holds 9. Its left child is at 2 * 2 + 1 = 5 (value 18), and its right child is at 2 * 2 + 2 = 6 (value 10)."},{id:11,question:"How can you tell purely from a 0-based index i (where i > 0) whether node i is a LEFT child or a RIGHT child of its parent?",options:["If i is odd, it is a left child; if i is even, it is a right child","If i is even, it is a left child; if i is odd, it is a right child","If i is divisible by 3, it is a left child","It cannot be determined without reading the parent value"],answer:"If i is odd, it is a left child; if i is even, it is a right child",explanation:"Left children have the form 2 * p + 1 (always odd), while right children have the form 2 * p + 2 = 2 * (p + 1) (always even for i > 0)."},{id:12,question:"If node i is a LEFT child (i > 0 and i is odd) in a 0-based Binary Heap of size N, which index holds its right sibling (if present)?",options:["i + 1 (provided i + 1 < N)","i - 1","2 * i + 1","(i + 1) / 2"],answer:"i + 1 (provided i + 1 < N)",explanation:"Since left child = 2p + 1 and right child = 2p + 2, the right sibling is always directly adjacent at index i + 1 in the flat array."},{id:13,question:"In a 0-based array, how does a 1D Binary Heap save memory compared to a pointer-based binary tree node struct on a 64-bit system?",options:["It stores only the key (e.g., 4 bytes per int) with zero 8-byte left/right pointers and zero struct padding","It compresses integers into 1-bit flags","It stores only leaf nodes and recomputes internal nodes on the fly","It allocates all nodes inside CPU registers rather than RAM"],answer:"It stores only the key (e.g., 4 bytes per int) with zero 8-byte left/right pointers and zero struct padding",explanation:"A pointer-based node on 64-bit C typically needs 4B int + 4B padding + 8B left + 8B right = 24 bytes plus malloc headers, whereas a flat int array uses only 4 bytes per element."},{id:14,question:"Why does traversing from parent to children in a 1D array heap achieve superior CPU cache performance compared to linked tree nodes?",options:["Elements are stored in contiguous memory addresses, allowing 64-byte L1 cache lines and hardware prefetching to serve nearby levels rapidly","Arrays bypass virtual memory translation completely","Linked tree nodes cannot be stored in RAM","Array indexing runs on the GPU instead of the CPU"],answer:"Elements are stored in contiguous memory addresses, allowing 64-byte L1 cache lines and hardware prefetching to serve nearby levels rapidly",explanation:"Contiguous array storage places multiple adjacent heap nodes (such as siblings and top levels) inside the same 64-byte cache line, avoiding pointer-chasing L1 cache misses."},{id:15,question:"Which of the following 0-based arrays satisfies the Min-Heap order invariant (parent <= children for every node)?",options:["[4, 10, 7, 15, 12, 9, 20]","[4, 10, 7, 8, 12, 9, 20]","[10, 4, 7, 15, 12, 9, 20]","[4, 10, 7, 15, 12, 6, 20]"],answer:"[4, 10, 7, 15, 12, 9, 20]",explanation:"Check internal nodes: index 0 (4) <= 10, 7; index 1 (10) <= 15, 12; index 2 (7) <= 9, 20. Every other option has a child smaller than its parent."},{id:16,question:"Which of the following 0-based arrays satisfies the Max-Heap order invariant (parent >= children for every node)?",options:["[50, 35, 40, 20, 30, 15, 25]","[50, 35, 40, 38, 30, 15, 25]","[50, 35, 40, 20, 30, 45, 25]","[35, 50, 40, 20, 30, 15, 25]"],answer:"[50, 35, 40, 20, 30, 15, 25]",explanation:"Index 0 (50) >= 35, 40; index 1 (35) >= 20, 30; index 2 (40) >= 15, 25. All parent-child pairs obey Max-Heap order."},{id:17,question:"If you store a Binary Heap using 1-based indexing [1..N] (leaving index 0 unused) instead of 0-based [0..N-1], what do the parent and left child formulas become?",options:["Parent: i / 2, Left Child: 2 * i","Parent: (i - 1) / 2, Left Child: 2 * i + 1","Parent: (i + 1) / 2, Left Child: 2 * i - 1","Parent: i / 2, Left Child: 2 * i + 2"],answer:"Parent: i / 2, Left Child: 2 * i",explanation:"With root at index 1, children are at 2 and 3, so left = 2*i, right = 2*i + 1, and parent = i / 2, at the cost of one unused slot at index 0."},{id:18,question:"In a 0-based Complete Binary Tree of N = 15 nodes (indices 0..14), what is the height of the tree (root at level 0)?",options:["3","4","2","7"],answer:"3",explanation:"Levels 0, 1, 2, 3 hold 1 + 2 + 4 + 8 = 15 nodes. Therefore floor(log2(15)) = 3, with leaves at indices 7..14 on level 3."},{id:19,question:"In a 0-based Binary Heap of size N, at which array index does Level L (where Level 0 is the root) begin?",options:["2^L - 1","2^L","2^(L - 1)","2^L + 1"],answer:"2^L - 1",explanation:"Levels 0 through L - 1 contain 1 + 2 + ... + 2^(L-1) = 2^L - 1 nodes. Hence the first node of Level L sits at index 2^L - 1 (e.g., Level 0->0, Level 1->1, Level 2->3, Level 3->7)."},{id:20,question:"Using 0-based indexing, which formula finds the index of the GRANDPARENT of node i (assuming i >= 3)?",options:["((i - 1) / 2 - 1) / 2","(i - 2) / 4","i / 4","(i - 1) / 4"],answer:"((i - 1) / 2 - 1) / 2",explanation:"Applying parent(parent(i)) yields ((i - 1) / 2 - 1) / 2. For instance, at i = 7, parent is 3 and grandparent is (3 - 1) / 2 = 1. Note that (i - 3) / 4 also simplifies to the same value for i >= 3."},{id:21,question:"In C, why is checking left < size safer with i < (size - 1) / 2 or size_t when size is near INT_MAX?",options:["Because computing 2 * i + 1 directly can cause signed integer overflow (Undefined Behavior in C)","Because C arrays do not support multiplication inside brackets","Because 2 * i + 1 always returns a negative float","Because size - 1 converts signed ints to pointers"],answer:"Because computing 2 * i + 1 directly can cause signed integer overflow (Undefined Behavior in C)",explanation:"If i is larger than (INT_MAX - 1) / 2, evaluating 2 * i + 1 overflows signed int before the < size comparison runs, causing undefined behavior."},{id:22,question:"When N = 1 in a 0-based Binary Heap, how many internal nodes and how many leaf nodes exist?",options:["0 internal nodes and 1 leaf node (index 0)","1 internal node (index 0) and 0 leaf nodes","1 internal node and 1 leaf node","0 internal nodes and 0 leaf nodes"],answer:"0 internal nodes and 1 leaf node (index 0)",explanation:"Using the boundary formula, internal range is [0 .. (1/2) - 1] which is empty, and leaf range is [1/2 .. 0] = [0 .. 0]. Index 0 is both root and leaf."},{id:23,question:"Where is the MINIMUM element guaranteed to reside in a 0-based Max-Heap of size N (assuming distinct elements)?",options:["Somewhere among the leaf indices N / 2 through N - 1","Always at index N - 1","Always at index 1 or index 2","Always at index (N / 2) - 1"],answer:"Somewhere among the leaf indices N / 2 through N - 1",explanation:"In a Max-Heap, every internal node is greater than its children, so the global minimum cannot be an internal node and must lie in the leaf half [N / 2 .. N - 1]—though not necessarily at N - 1."},{id:24,question:"What is the time complexity to locate the parent, left child, and right child of any node at index i in a 1D array Binary Heap?",options:["O(1) constant time","O(log N) logarithmic time","O(N) linear time","O(N log N) time"],answer:"O(1) constant time",explanation:"Parent (i - 1) / 2, left 2 * i + 1, and right 2 * i + 2 are pure arithmetic offsets on a contiguous array, executing in O(1) constant time."},{id:25,question:"In a 0-based Min-Heap, if a node at index i = 7 has value 15, what must be true about the values at indices 3, 1, and 0?",options:["arr[0] <= arr[1] <= arr[3] <= 15","arr[0] >= arr[1] >= arr[3] >= 15","arr[3] must be strictly less than arr[1]","No relationship exists because index 7 is on a different level"],answer:"arr[0] <= arr[1] <= arr[3] <= 15",explanation:"Tracing parents upward from i = 7 gives (7-1)/2 = 3, (3-1)/2 = 1, and (1-1)/2 = 0. By the Min-Heap invariant along every root-to-node path, ancestors must be <= descendants."}],Te=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module 002_002: Heaps, Priority Queues & Huffman Coding\r
Topic 0: Binary Heap Representation in 1D Arrays (Zero-Based Indexing Math)\r
Mentor: Sukanta Hui (Barrackpore, West Bengal, India)\r
================================================================================\r
\r
1. PLAIN-ENGLISH ANALOGY: THE NUMBERED APARTMENT BUILDING\r
--------------------------------------------------------------------------------\r
Imagine a tournament bracket or a corporate hierarchy drawn as a family tree,\r
except every floor fills strictly from left to right with zero empty seats\r
before opening the next floor down.\r
\r
Because there are NO gaps in any floor (a Complete Binary Tree), you do not\r
need expensive \`struct Node *left, *right\` street-address pointers to find\r
relatives! Instead, you number the rooms sequentially starting at Room 0:\r
\r
  Level 0 (1 room):   [0]\r
  Level 1 (2 rooms):  [1] [2]\r
  Level 2 (4 rooms):  [3] [4] [5] [6]\r
  Level 3 (8 rooms):  [7] [8] [9] ...\r
\r
Just by knowing someone's room number \`i\`, instant arithmetic tells you\r
where their boss (parent) and two direct reports (left and right children)\r
live in a single flat 1D array \`heap[0 .. N-1]\`.\r
\r
\r
2. WHY A BINARY HEAP FITS PERFECTLY IN A 1D ARRAY\r
--------------------------------------------------------------------------------\r
A Binary Heap satisfies TWO strict invariants:\r
  (A) Shape Property (Complete Binary Tree):\r
      Every level is completely filled except possibly the deepest level,\r
      which is filled strictly from LEFT to RIGHT without holes.\r
  (B) Heap-Order Property:\r
      - Min-Heap: For every node i > 0,  heap[(i - 1) / 2] <= heap[i]\r
      - Max-Heap: For every node i > 0,  heap[(i - 1) / 2] >= heap[i]\r
\r
Because of Property (A), level-order (BFS) traversal maps the tree 1-to-1\r
onto array indices 0, 1, 2, ..., N-1 with ZERO wasted slots!\r
\r
\r
3. ZERO-BASED INDEXING FORMULAS (0 .. N-1)\r
--------------------------------------------------------------------------------\r
Given a node at 0-based index \`i\`:\r
\r
  +----------------------+----------------------+------------------------------+\r
  | Relationship         | Formula              | Boundary Guard               |\r
  +----------------------+----------------------+------------------------------+\r
  | Parent               | (i - 1) / 2          | Valid ONLY if i > 0          |\r
  | Left Child           | 2 * i + 1            | Valid ONLY if 2 * i + 1 < N  |\r
  | Right Child          | 2 * i + 2            | Valid ONLY if 2 * i + 2 < N  |\r
  | Left Sibling (if R)  | i - 1                | Valid if i > 0 and i is even |\r
  | Right Sibling (if L) | i + 1                | Valid if i is odd and i+1<N  |\r
  +----------------------+----------------------+------------------------------+\r
\r
Why does \`2 * i + 1\` work?\r
  Notice how many nodes exist BEFORE node \`i\`!\r
  In level-order, every node \`k < i\` occupies 2 child slots ahead of \`i\`'s\r
  children. Plus root \`[0]\` itself takes 1 slot:\r
    - Nodes ahead of \`i\` = \`i\` nodes -> they claim \`2 * i\` child slots.\r
    - Root \`[0]\` claims slot \`0\`.\r
    - Therefore \`i\`'s left child lands right at \`1 + 2 * i = 2 * i + 1\`!\r
    - And \`i\`'s right child lands right next to it at \`2 * i + 2\`!\r
\r
\r
4. WORKED TRACE EXAMPLE (MIN-HEAP, N = 10)\r
--------------------------------------------------------------------------------\r
Tree View (shown as [index]=value):\r
\r
                  [0]=7\r
                /       \\\r
            [1]=9        [2]=12\r
           /     \\      /      \\\r
       [3]=21  [4]=18 [5]=55  [6]=35\r
       /    \\    /\r
   [7]=64 [8]=42 [9]=29\r
\r
Flat 1D Array View:\r
  Index:   0    1    2    3    4    5    6    7    8    9\r
  Value: [ 7 |  9 | 12 | 21 | 18 | 55 | 35 | 64 | 42 | 29 ]\r
\r
Verification Table:\r
  i=0 (7)  : Parent = NONE (root) | Left = 2(0)+1 = [1]=9   | Right = 2(0)+2 = [2]=12\r
  i=1 (9)  : Parent = (1-1)/2=[0] | Left = 2(1)+1 = [3]=21  | Right = 2(1)+2 = [4]=18\r
  i=2 (12) : Parent = (2-1)/2=[0] | Left = 2(2)+1 = [5]=55  | Right = 2(2)+2 = [6]=35\r
  i=3 (21) : Parent = (3-1)/2=[1] | Left = 2(3)+1 = [7]=64  | Right = 2(3)+2 = [8]=42\r
  i=4 (18) : Parent = (4-1)/2=[1] | Left = 2(4)+1 = [9]=29  | Right = 2(4)+2 = 10 (OUT!)\r
  i=5..9   : Leaves! Both 2*i+1 >= 10 and 2*i+2 >= 10.\r
\r
\r
5. INTERNAL NODES VS LEAF NODES BOUNDARY THEOREM\r
--------------------------------------------------------------------------------\r
For a 0-based Complete Binary Tree of size N (with N >= 1):\r
  - Internal (Non-Leaf) Nodes: indices \`0\` through \`(N / 2) - 1\`\r
  - Leaf Nodes:                indices \`N / 2\` through \`N - 1\`\r
  - Last Internal Node:        index \`(N / 2) - 1\` (which is also \`parent(N - 1)\`)\r
\r
Why?\r
  The very first node that has NO left child satisfies:\r
      2 * i + 1 >= N   ==>   2 * i >= N - 1   ==>   i >= ceil((N - 1) / 2) = floor(N / 2).\r
  In C integer arithmetic, \`N / 2\` (for N >= 0) equals \`floor(N / 2)\`!\r
  Example (N = 10):\r
    Internal = [0 .. 4] (5 nodes)\r
    Leaves   = [5 .. 9] (5 nodes) -> roughly HALF of all nodes are leaves!\r
\r
\r
6. 0-BASED VS 1-BASED INDEXING COMPARISON\r
--------------------------------------------------------------------------------\r
  Property              0-Based [0..N-1]          1-Based [1..N] (Index 0 unused)\r
  ------------------------------------------------------------------------------\r
  Root Index            0                         1\r
  Parent of i           (i - 1) / 2               i / 2   (or i >> 1)\r
  Left Child of i       2 * i + 1                 2 * i   (or i << 1)\r
  Right Child of i      2 * i + 2                 2 * i + 1 ((i << 1) | 1)\r
  Last Internal Node    (N / 2) - 1               N / 2\r
  Memory Overhead       0 wasted elements         1 sentinel slot wasted at [0]\r
  Standard in C/C++/JS  YES (matches C arrays)    Common in textbooks / heapsort\r
\r
\r
7. MEMORY & CACHE ADVANTAGE OVER POINTER-BASED TREES\r
--------------------------------------------------------------------------------\r
Pointer Tree Node on 64-bit C:\r
  struct Node { int val; struct Node *left; struct Node *right; };\r
  Size = 4B (val) + 4B (padding) + 8B (left) + 8B (right) = 24 bytes/node!\r
  Plus malloc metadata (~16B) and scattered heap addresses -> frequent L1 cache misses.\r
\r
1D Array Binary Heap in C:\r
  int *data = malloc(N * sizeof(int));\r
  Size = 4 bytes/node (6x smaller!).\r
  Sequential indices sit in the SAME 64-byte CPU L1 cache line (16 ints/line),\r
  delivering dramatic hardware prefetching and zero pointer-dereference overhead.\r
\r
\r
8. CRITICAL CORNER CASES & C TRAPS\r
--------------------------------------------------------------------------------\r
1) The \`(0 - 1) / 2\` C Truncation Trap:\r
   In C, integer division truncates toward ZERO: \`(-1) / 2 == 0\`, NOT \`-1\`!\r
   If you forget \`if (i > 0)\` before \`parentIndex(i)\`, a loop like\r
   \`while (heap[parent(i)] > heap[i])\` will inspect \`heap[0]\` against \`heap[0]\`.\r
   Always guard with \`if (i <= 0)\`!\r
\r
2) Single-Child Internal Node (When N is EVEN):\r
   When N is even (e.g., N = 10), the last internal node \`i = (N / 2) - 1 = 4\`\r
   has a LEFT child (\`2*4 + 1 = 9 < 10\`) but NO right child (\`2*4 + 2 = 10 == N\`).\r
   Always check \`left < N\` and \`right < N\` independently!\r
\r
3) Signed Integer Overflow in \`2 * i + 1\`:\r
   If \`i > (INT_MAX - 2) / 2\`, computing \`2 * i + 1\` directly overflows signed \`int\`\r
   (Undefined Behavior in C). Use \`i < (size - 1) / 2\` or \`size_t\` for huge buffers.\r
\r
4) Empty Heap (N = 0) & Single-Element Heap (N = 1):\r
   At N = 1, \`N / 2 == 0\`, so leaf range starts at 0 -> root \`[0]\` is ALSO a leaf!\r
\r
\r
9. COMPLEXITY SUMMARY\r
--------------------------------------------------------------------------------\r
  Operation                        Time Complexity     Auxiliary Space\r
  --------------------------------------------------------------------\r
  Locate Parent / Left / Right     O(1)                O(1)\r
  Check Leaf vs Internal Node      O(1)                O(1)\r
  Peek Root (Min or Max)           O(1)                O(1)\r
  Storage for N Keys               O(N) build/alloc    O(N) contiguous, 0 ptrs\r
  Random Insert / Delete (next)    O(log N)            O(1) iterative\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,fe=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef enum {\r
    HEAP_MIN = 0,\r
    HEAP_MAX = 1\r
} HeapType;\r
\r
typedef struct {\r
    int *data;\r
    int size;\r
    int capacity;\r
    HeapType type;\r
} BinaryHeap;\r
\r
/* ============================================================================\r
 * Zero-Based Indexing Math Helpers\r
 * ============================================================================ */\r
static int parentIndex(int i) {\r
    /*\r
     * WARNING: Only valid when i > 0!\r
     * For i == 0 (root), (0 - 1) / 2 in C truncates toward zero to 0,\r
     * NOT -1. Always check hasParent(i) before calling parentIndex(i).\r
     */\r
    return (i - 1) / 2;\r
}\r
\r
static int leftChildIndex(int i) {\r
    return 2 * i + 1;\r
}\r
\r
static int rightChildIndex(int i) {\r
    return 2 * i + 2;\r
}\r
\r
static bool hasParent(int i) {\r
    return i > 0;\r
}\r
\r
static bool hasLeftChild(int i, int size) {\r
    /* Overflow-safe check equivalent to (2 * i + 1 < size) for i >= 0 */\r
    return i >= 0 && i < (size - 1) / 2 + ((size - 1) % 2);\r
}\r
\r
static bool hasRightChild(int i, int size) {\r
    return i >= 0 && rightChildIndex(i) < size;\r
}\r
\r
static bool isLeafNode(int i, int size) {\r
    /* Every index in [size / 2 .. size - 1] has no children */\r
    return i >= size / 2 && i < size;\r
}\r
\r
/* ============================================================================\r
 * Dynamic Heap Allocation & Cleanup (Zero Leaks)\r
 * ============================================================================ */\r
static BinaryHeap *createHeap(int initialCapacity, HeapType type) {\r
    if (initialCapacity < 1) {\r
        initialCapacity = 4;\r
    }\r
\r
    BinaryHeap *heap = (BinaryHeap *)malloc(sizeof(*heap));\r
    if (!heap) {\r
        fprintf(stderr, "Error: Failed to allocate BinaryHeap struct.\\n");\r
        return NULL;\r
    }\r
\r
    heap->data = (int *)malloc((size_t)initialCapacity * sizeof(*heap->data));\r
    if (!heap->data) {\r
        fprintf(stderr, "Error: Failed to allocate heap array buffer.\\n");\r
        free(heap);\r
        return NULL;\r
    }\r
\r
    heap->size = 0;\r
    heap->capacity = initialCapacity;\r
    heap->type = type;\r
    return heap;\r
}\r
\r
static void destroyHeap(BinaryHeap **heapPtr) {\r
    if (!heapPtr || !*heapPtr) {\r
        return;\r
    }\r
    free((*heapPtr)->data);\r
    (*heapPtr)->data = NULL;\r
    free(*heapPtr);\r
    *heapPtr = NULL;\r
}\r
\r
static bool ensureCapacity(BinaryHeap *heap) {\r
    if (heap->size < heap->capacity) {\r
        return true;\r
    }\r
    int newCapacity = heap->capacity * 2;\r
    int *resized = (int *)realloc(heap->data, (size_t)newCapacity * sizeof(*heap->data));\r
    if (!resized) {\r
        fprintf(stderr, "Error: realloc failed while expanding heap.\\n");\r
        return false;\r
    }\r
    heap->data = resized;\r
    heap->capacity = newCapacity;\r
    return true;\r
}\r
\r
static void swapInt(int *a, int *b) {\r
    int tmp = *a;\r
    *a = *b;\r
    *b = tmp;\r
}\r
\r
static bool violatesHeapOrder(HeapType type, int parentVal, int childVal) {\r
    if (type == HEAP_MIN) {\r
        return childVal < parentVal;\r
    }\r
    return childVal > parentVal;\r
}\r
\r
static bool insertHeap(BinaryHeap *heap, int value) {\r
    if (!heap || !ensureCapacity(heap)) {\r
        return false;\r
    }\r
\r
    int idx = heap->size;\r
    heap->data[idx] = value;\r
    heap->size++;\r
\r
    /* Sift-Up using parentIndex(idx) = (idx - 1) / 2 */\r
    while (hasParent(idx)) {\r
        int p = parentIndex(idx);\r
        if (violatesHeapOrder(heap->type, heap->data[p], heap->data[idx])) {\r
            swapInt(&heap->data[p], &heap->data[idx]);\r
            idx = p;\r
        } else {\r
            break;\r
        }\r
    }\r
    return true;\r
}\r
\r
/* ============================================================================\r
 * Inspection & Verification Utilities\r
 * ============================================================================ */\r
static bool verifyHeapProperty(const BinaryHeap *heap) {\r
    /* Only internal nodes [0 .. size/2 - 1] have children to verify */\r
    for (int i = 0; i < heap->size / 2; i++) {\r
        int l = leftChildIndex(i);\r
        int r = rightChildIndex(i);\r
\r
        if (l < heap->size && violatesHeapOrder(heap->type, heap->data[i], heap->data[l])) {\r
            return false;\r
        }\r
        if (r < heap->size && violatesHeapOrder(heap->type, heap->data[i], heap->data[r])) {\r
            return false;\r
        }\r
    }\r
    return true;\r
}\r
\r
static void printArrayAndLevels(const BinaryHeap *heap) {\r
    printf("1D Contiguous Array [0..%d]:\\n  Index: ", heap->size - 1);\r
    for (int i = 0; i < heap->size; i++) {\r
        printf("%4d ", i);\r
    }\r
    printf("\\n  Value: ");\r
    for (int i = 0; i < heap->size; i++) {\r
        printf("%4d ", heap->data[i]);\r
    }\r
    printf("\\n\\nLevel-by-Level Tree View:\\n");\r
\r
    int level = 0;\r
    int levelStart = 0;\r
    while (levelStart < heap->size) {\r
        int levelCount = 1 << level;\r
        int levelEnd = levelStart + levelCount;\r
        if (levelEnd > heap->size) {\r
            levelEnd = heap->size;\r
        }\r
        printf("  Level %d: ", level);\r
        for (int i = levelStart; i < levelEnd; i++) {\r
            printf("[%d]=%d  ", i, heap->data[i]);\r
        }\r
        printf("\\n");\r
        levelStart = levelEnd;\r
        level++;\r
    }\r
    printf("\\n");\r
}\r
\r
static void printIndexMappingTable(const BinaryHeap *heap) {\r
    printf("Zero-Based Index Mapping Table (N = %d, Internal: 0..%d, Leaves: %d..%d)\\n",\r
           heap->size, (heap->size / 2) - 1, heap->size / 2, heap->size - 1);\r
    printf("--------------------------------------------------------------------------\\n");\r
    printf("%-6s %-7s %-10s %-14s %-14s %-14s\\n",\r
           "Idx i", "Value", "Role", "Parent(i-1)/2", "Left(2i+1)", "Right(2i+2)");\r
    printf("--------------------------------------------------------------------------\\n");\r
\r
    for (int i = 0; i < heap->size; i++) {\r
        const char *role = (i == 0) ? "ROOT" : (isLeafNode(i, heap->size) ? "LEAF" : "INTERNAL");\r
\r
        printf("%-6d %-7d %-10s ", i, heap->data[i], role);\r
\r
        if (hasParent(i)) {\r
            int p = parentIndex(i);\r
            printf("[%d]=%-10d ", p, heap->data[p]);\r
        } else {\r
            printf("%-14s ", "NONE (Root)");\r
        }\r
\r
        if (hasLeftChild(i, heap->size)) {\r
            int l = leftChildIndex(i);\r
            printf("[%d]=%-10d ", l, heap->data[l]);\r
        } else {\r
            printf("%-14s ", "OUT_OF_BOUNDS");\r
        }\r
\r
        if (hasRightChild(i, heap->size)) {\r
            int r = rightChildIndex(i);\r
            printf("[%d]=%-10d\\n", r, heap->data[r]);\r
        } else {\r
            printf("%-14s\\n", "OUT_OF_BOUNDS");\r
        }\r
    }\r
    printf("--------------------------------------------------------------------------\\n\\n");\r
}\r
\r
int main(void) {\r
    printf("=== Binary Heap Representation in 1D Arrays (0-Based Indexing) ===\\n\\n");\r
\r
    int sampleKeys[] = {42, 18, 35, 7, 29, 55, 12, 64, 21, 9};\r
    int count = (int)(sizeof(sampleKeys) / sizeof(sampleKeys[0]));\r
\r
    BinaryHeap *minHeap = createHeap(4, HEAP_MIN);\r
    if (!minHeap) {\r
        return EXIT_FAILURE;\r
    }\r
\r
    for (int i = 0; i < count; i++) {\r
        if (!insertHeap(minHeap, sampleKeys[i])) {\r
            destroyHeap(&minHeap);\r
            return EXIT_FAILURE;\r
        }\r
    }\r
\r
    printf("[Min-Heap] Valid Heap Invariant: %s\\n",\r
           verifyHeapProperty(minHeap) ? "PASS" : "FAIL");\r
    printArrayAndLevels(minHeap);\r
    printIndexMappingTable(minHeap);\r
\r
    /* Demonstrate the (-1) / 2 trap safely */\r
    printf("[Corner Case Check] Raw C expression (0 - 1) / 2 = %d (truncates toward 0!)\\n",\r
           (0 - 1) / 2);\r
    printf("Always guard root checks with hasParent(i) -> (i > 0).\\n\\n");\r
\r
    BinaryHeap *maxHeap = createHeap(4, HEAP_MAX);\r
    if (!maxHeap) {\r
        destroyHeap(&minHeap);\r
        return EXIT_FAILURE;\r
    }\r
\r
    for (int i = 0; i < count; i++) {\r
        if (!insertHeap(maxHeap, sampleKeys[i])) {\r
            destroyHeap(&minHeap);\r
            destroyHeap(&maxHeap);\r
            return EXIT_FAILURE;\r
        }\r
    }\r
\r
    printf("[Max-Heap] Valid Heap Invariant: %s\\n",\r
           verifyHeapProperty(maxHeap) ? "PASS" : "FAIL");\r
    printArrayAndLevels(maxHeap);\r
\r
    /* Deterministic cleanup */\r
    destroyHeap(&minHeap);\r
    destroyHeap(&maxHeap);\r
    printf("All heap buffers freed cleanly (minHeap=%p, maxHeap=%p).\\n",\r
           (void *)minHeap, (void *)maxHeap);\r
\r
    return EXIT_SUCCESS;\r
}\r
`,ne={complete10:{label:"10-Node Complete (Even N)",values:[42,18,35,7,29,55,12,64,21,9]},perfect7:{label:"7-Node Perfect",values:[50,30,40,10,20,35,15]},almost12:{label:"12-Node (4 Levels)",values:[90,45,72,18,33,60,25,11,8,27,51,14]}};function oe(i,a){const n=[];for(const r of i){n.push(r);let x=n.length-1;for(;x>0;){const t=Math.floor((x-1)/2);if(a==="min"?n[x]<n[t]:n[x]>n[t]){const f=n[t];n[t]=n[x],n[x]=f,x=t}else break}}return n}function qe(i,a,n){const r=i.length;let x=a;for(;;){const t=2*x+1,c=2*x+2;let f=x;if(t<r&&(n==="min"?i[t]<i[f]:i[t]>i[f])&&(f=t),c<r&&(n==="min"?i[c]<i[f]:i[c]>i[f])&&(f=c),f!==x){const N=i[x];i[x]=i[f],i[f]=N,x=f}else break}return i}function Ae(i){return i.map((x,t)=>{const c=Math.floor(Math.log2(t+1)),f=Math.pow(2,c)-1,N=t-f,I=Math.pow(2,c),u=48,L=800-u*2,b=u+(N+.5)/I*L,k=46+c*78;return{idx:t,value:x,level:c,x:b,y:k,parentIdx:t>0?Math.floor((t-1)/2):null,leftIdx:2*t+1<i.length?2*t+1:null,rightIdx:2*t+2<i.length?2*t+2:null}})}function Ce(){const i=j.useRef([]),[a,n]=j.useState("min"),[r,x]=j.useState("complete10"),[t,c]=j.useState(()=>oe(ne.complete10.values,"min")),[f,N]=j.useState(4),[I,u]=j.useState(""),[L,b]=j.useState("derivation"),[k,v]=j.useState("Click any node in the Tree or any cell in the 1D Array [0..9] to inspect its (i-1)/2 parent and 2i+1 / 2i+2 children.");j.useEffect(()=>{const h=new IntersectionObserver(o=>{o.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(o=>{o&&h.observe(o)}),()=>h.disconnect()},[]);const O=h=>{h&&!i.current.includes(h)&&i.current.push(h)},S=t.length===0?null:Math.min(f??0,t.length-1),A=j.useMemo(()=>Ae(t),[t]),l=j.useMemo(()=>{const h=t.length;if(h===0||S===null)return null;const o=S,m=Math.floor((o-1)/2),H=o>0,g=H?m:null,y=2*o+1,s=2*o+2,q=y<h,d=s<h,p=Math.floor(h/2),w=o>=p,T=Math.floor(Math.log2(o+1)),M=o>0&&o%2===1,E=o===0?null:M?o+1<h?o+1:null:o-1;return{i:o,n:h,value:t[o],level:T,hasParent:H,parentIdx:g,parentVal:H?t[g]:null,leftIdx:y,hasLeft:q,leftVal:q?t[y]:null,rightIdx:s,hasRight:d,rightVal:d?t[s]:null,internalBoundary:p,isLeaf:w,roleLabel:o===0?"Root (Internal)":w?"Leaf Node":"Internal Node",childSideLabel:o===0?"Root (No Parent)":M?"Odd index → Left Child":"Even index → Right Child",siblingIdx:E}},[t,S]),C=j.useMemo(()=>t.length===0?140:90+Math.floor(Math.log2(t.length))*78,[t.length]),P=(h,o)=>{N(h);const m=t.length,H=h>0?Math.floor((h-1)/2):"NONE",g=2*h+1<m?2*h+1:"OUT",y=2*h+2<m?2*h+2:"OUT";v(`Selected [${h}] = ${t[h]} from ${o} → Parent: ${H}, Left: ${g}, Right: ${y}.`)},R=h=>{if(h===a)return;n(h);const o=oe([...t],h);c(o),N(0),v(`Rebuilt heap as a ${h==="min"?"Min-Heap (parent <= child)":"Max-Heap (parent >= child)"} using the same ${o.length} values.`)},_=h=>{x(h);const o=oe(ne[h].values,a);c(o);const m=o.length>4?4:0;N(m),v(`Loaded "${ne[h].label}" as a ${a==="min"?"Min-Heap":"Max-Heap"}. Inspecting index [${m}].`)},z=h=>{if(h&&h.preventDefault(),t.length>=15){v("Visualizer capped at 15 nodes (Levels 0–3) so every tree slot stays crisp. Pop root or load a preset to insert more.");return}const o=I.trim()!==""?parseInt(I,10):Math.floor(Math.random()*90+5);if(Number.isNaN(o))return;const m=[...t,o];let H=m.length-1;for(;H>0;){const g=Math.floor((H-1)/2);if(a==="min"?m[H]<m[g]:m[H]>m[g]){const s=m[g];m[g]=m[H],m[H]=s,H=g}else break}c(m),N(H),u(""),v(`Appended ${o} at end of array and sifted up along (i-1)/2 links to final index [${H}].`)},D=()=>{if(t.length===0)return;if(t.length===1){c([]),N(null),v("Removed final element [0]. Heap array is now empty (N = 0).");return}const h=t[0],o=t[t.length-1],m=t.slice(0,-1);m[0]=o,qe(m,0,a),c(m),N(0),v(`Removed root ${h}, moved last element ${o} to [0], and sifted down via 2i+1 / 2i+2.`)},F=h=>l===null?{fill:"#0f172a",stroke:"#334155",text:"#e2e8f0",ring:"border-slate-800 bg-slate-900 text-slate-300",badge:null,badgeColor:""}:h===l.i?{fill:"#083344",stroke:"#22d3ee",text:"#ecfeff",ring:"border-cyan-400 bg-cyan-950/80 text-cyan-100 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-950/80 scale-105",badge:"NODE i",badgeColor:"bg-cyan-500 text-slate-950"}:l.hasParent&&h===l.parentIdx?{fill:"#451a03",stroke:"#f59e0b",text:"#fef3c7",ring:"border-amber-400 bg-amber-950/60 text-amber-100 ring-2 ring-amber-400/30",badge:"PARENT",badgeColor:"bg-amber-400 text-slate-950"}:l.hasLeft&&h===l.leftIdx?{fill:"#022c22",stroke:"#10b981",text:"#d1fae5",ring:"border-emerald-400 bg-emerald-950/60 text-emerald-100 ring-2 ring-emerald-400/30",badge:"LEFT",badgeColor:"bg-emerald-400 text-slate-950"}:l.hasRight&&h===l.rightIdx?{fill:"#0c4a6e",stroke:"#38bdf8",text:"#e0f2fe",ring:"border-sky-400 bg-sky-950/60 text-sky-100 ring-2 ring-sky-400/30",badge:"RIGHT",badgeColor:"bg-sky-400 text-slate-950"}:{fill:"#0f172a",stroke:"#334155",text:"#cbd5e1",ring:"border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-600",badge:null,badgeColor:""};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🌲"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 0"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Binary Heap Representation in 1D Arrays: Zero-based indexing math for parents and children"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["How a hierarchical Complete Binary Tree packs cleanly into a single contiguous C array"," ",e.jsx("code",{className:"text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800",children:"heap[0..N-1]"})," ","using zero pointers and instant"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(i - 1) / 2"}),","," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2 * i + 1"}),", and"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"2 * i + 2"})," arithmetic."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Module: Heaps, Priority Queues & Huffman Coding"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Plain-English Analogy & Classroom Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor: Sukanta Hui · Barrackpore Lab (Swadeep, Tuhina, Abhronila & Debangshu)"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🏢"})," Plain-English Analogy: The Gapless Apartment Directory"]}),e.jsxs("p",{children:["Suppose you manage a multi-story apartment complex built like an upside-down pyramid: Ground Floor (Level 0) has ",e.jsx("strong",{children:"1 penthouse"})," (Room 0), Floor 1 has"," ",e.jsx("strong",{children:"2 apartments"})," (Rooms 1 & 2), Floor 2 has"," ",e.jsx("strong",{children:"4 apartments"})," (Rooms 3, 4, 5, 6), and every new tenant MUST move into the ",e.jsx("strong",{children:"very next empty room from left to right"})," before a new floor opens."]}),e.jsxs("p",{children:["Because there are never any boarded-up empty rooms in the middle, you don't need to store forwarding addresses (",e.jsx("code",{children:"left*"})," and ",e.jsx("code",{children:"right*"})," pointers) on every door! If you live in Room ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"}),", simple mental math finds your upstairs supervisor at"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(i - 1) / 2"})," and your two downstairs neighbors at"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2 * i + 1"})," and"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"2 * i + 2"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, in BSTs and AVL trees we allocated a struct with ',e.jsx("code",{children:"left"})," and"," ",e.jsx("code",{children:"right"}),` pointers for every node. Why don't we do that for a Binary Heap?"`]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Great question, Swadeep! A general BST can lean to one side and leave holes everywhere, so pointers are unavoidable. A Binary Heap, however, is ALWAYS a'," ",e.jsx("strong",{children:"Complete Binary Tree"}),"—every level is packed left-to-right with zero holes. That lets us pack all N keys into a single contiguous"," ",e.jsx("code",{children:"int array"}),' and save 16 bytes of pointers per node on 64-bit C!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsxs("em",{children:[`"Wait—if we use 0-based indexing in C, why isn't the left child just`," ",e.jsx("code",{children:"2 * i"}),' like in 1-based textbook diagrams?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Test it on the root! At ',e.jsx("code",{children:"i = 0"}),", ",e.jsx("code",{children:"2 * 0"})," gives"," ",e.jsx("code",{children:"0"}),"—the root would point to itself! Because slot ",e.jsx("code",{children:"0"})," is occupied by the root, every child shifts right by 1: left becomes"," ",e.jsx("code",{children:"2 * i + 1"})," and right becomes ",e.jsx("code",{children:"2 * i + 2"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"And what if we compute ',e.jsx("code",{children:"(i - 1) / 2"})," for the root"," ",e.jsx("code",{children:"i = 0"}),"? Does C give ",e.jsx("code",{children:"-1"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Careful! In C, integer division truncates toward zero, so'," ",e.jsx("code",{children:"(0 - 1) / 2"})," evaluates to ",e.jsx("code",{children:"0"}),", NOT ",e.jsx("code",{children:"-1"}),"! Always check ",e.jsx("code",{children:"if (i > 0)"})," before calling"," ",e.jsx("code",{children:"parentIndex(i)"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Debangshu:"})," ",e.jsx("em",{children:'"And how do we know instantly which array indices are leaves without checking both children?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Any index where ',e.jsx("code",{children:"2 * i + 1 ≥ N"})," has no left child—and therefore no right child either! Solving that inequality gives"," ",e.jsx("code",{children:"i ≥ N / 2"}),". So indices ",e.jsx("code",{children:"0 .. (N/2) - 1"})," are internal nodes, and ",e.jsx("code",{children:"N/2 .. N - 1"}),' are all leaves!"']})]})]})]})]})}),e.jsx("section",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧭"})," Interactive Tree ↔ 1D Array Index Mapper"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Click ANY node in the tree levels OR any cell in [0..N-1] to highlight parent (i-1)/2, left 2*i+1, and right 2*i+2 simultaneously"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:()=>R("min"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${a==="min"?"bg-cyan-500 text-slate-950 border-cyan-400 shadow":"bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"}`,children:"Min-Heap"}),e.jsx("button",{onClick:()=>R("max"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${a==="max"?"bg-amber-400 text-slate-950 border-amber-300 shadow":"bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"}`,children:"Max-Heap"}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["N = ",e.jsx("strong",{className:"text-white",children:t.length})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Bytes:"," ",e.jsxs("strong",{className:"text-white",children:[t.length*4,"B"]})," ",e.jsxs("span",{className:"text-slate-500",children:["(vs ",t.length*24,"B ptr tree)"]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1",children:"Presets:"}),Object.entries(ne).map(([h,o])=>e.jsx("button",{onClick:()=>_(h),className:`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${r===h?"bg-sky-950/80 border-sky-500/60 text-sky-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:o.label},h))]}),e.jsxs("form",{onSubmit:z,className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:I,onChange:h=>u(h.target.value),placeholder:"Key (e.g. 15)",className:"bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-cyan-200 focus:outline-none focus:border-cyan-400 font-mono w-28"}),e.jsx("button",{type:"submit",className:"px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-all",children:"+ Insert (Sift-Up)"}),e.jsx("button",{type:"button",onClick:D,disabled:t.length===0,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs border border-slate-700 transition-all",children:"Pop Root [0]"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-4 text-xs font-mono px-1",children:[e.jsxs("span",{className:"flex items-center gap-1.5 text-cyan-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-400 inline-block"}),"Selected Node (i)"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-amber-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-amber-400 inline-block"}),"Parent: (i - 1) / 2"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-emerald-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-400 inline-block"}),"Left Child: 2 * i + 1"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-sky-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-sky-400 inline-block"}),"Right Child: 2 * i + 2"]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"1. Logical Complete Binary Tree View (Level-Order Top → Bottom, Left → Right)"}),e.jsx("span",{className:"text-slate-500",children:"Click any circle to inspect"})]}),t.length===0?e.jsx("div",{className:"h-32 flex items-center justify-center text-sm font-mono text-slate-500",children:"Heap is empty (N = 0). Insert a value or load a preset above."}):e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:`0 0 800 ${C}`,className:"w-full min-w-[600px] h-auto select-none",role:"img","aria-label":"Interactive Binary Heap Tree",children:[Array.from({length:Math.floor(Math.log2(t.length))+1},(h,o)=>{const m=46+o*78,H=Math.pow(2,o)-1;return e.jsxs("g",{children:[e.jsx("line",{x1:"36",y1:m,x2:"780",y2:m,stroke:"#1e293b",strokeDasharray:"4 4",strokeWidth:"1"}),e.jsxs("text",{x:"8",y:m+4,fill:"#64748b",fontSize:"10",fontFamily:"monospace",children:["L",o," [",H,"..]"]})]},`lvl-${o}`)}),A.map(h=>{if(h.parentIdx===null)return null;const o=A[h.parentIdx],m=l&&h.idx===l.i&&o.idx===l.parentIdx,H=l&&o.idx===l.i&&h.idx===l.leftIdx,g=l&&o.idx===l.i&&h.idx===l.rightIdx;let y="#334155",s=1.8,q=null,d="#94a3b8";m?(y="#f59e0b",s=3.5,q="(i-1)/2",d="#fbbf24"):H?(y="#10b981",s=3.5,q="2i+1",d="#34d399"):g&&(y="#38bdf8",s=3.5,q="2i+2",d="#38bdf8");const p=(o.x+h.x)/2,w=(o.y+h.y)/2;return e.jsxs("g",{children:[e.jsx("line",{x1:o.x,y1:o.y,x2:h.x,y2:h.y,stroke:y,strokeWidth:s,strokeLinecap:"round"}),q&&e.jsxs("g",{children:[e.jsx("rect",{x:p-22,y:w-9,width:"44",height:"16",rx:"4",fill:"#020617",stroke:y,strokeWidth:"1"}),e.jsx("text",{x:p,y:w+3,textAnchor:"middle",fill:d,fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",children:q})]})]},`edge-${o.idx}-${h.idx}`)}),A.map(h=>{const o=F(h.idx),m=o.badge!==null;return e.jsxs("g",{onClick:()=>P(h.idx,"Tree View"),className:"cursor-pointer",children:[m&&e.jsx("circle",{cx:h.x,cy:h.y,r:"25",fill:"none",stroke:o.stroke,strokeOpacity:"0.35",strokeWidth:"4"}),e.jsx("circle",{cx:h.x,cy:h.y,r:"20",fill:o.fill,stroke:o.stroke,strokeWidth:m?2.8:1.8}),e.jsx("text",{x:h.x,y:h.y+4,textAnchor:"middle",fill:o.text,fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:h.value}),e.jsx("rect",{x:h.x+14,y:h.y-24,width:"24",height:"15",rx:"4",fill:"#0f172a",stroke:o.stroke,strokeWidth:"1"}),e.jsxs("text",{x:h.x+26,y:h.y-13,textAnchor:"middle",fill:"#e2e8f0",fontSize:"9",fontFamily:"monospace",fontWeight:"bold",children:["[",h.idx,"]"]}),o.badge&&e.jsx("text",{x:h.x,y:h.y+33,textAnchor:"middle",fill:o.stroke,fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",children:o.badge})]},`node-${h.idx}`)})]})})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"text-slate-400",children:["2. Physical 1D Contiguous C Array"," ",e.jsxs("code",{className:"text-cyan-300",children:["heap[0..",Math.max(t.length-1,0),"]"]})]}),t.length>0&&e.jsxs("span",{className:"text-slate-400",children:["Internal: ",e.jsxs("span",{className:"text-cyan-300",children:["[0..",Math.max(Math.floor(t.length/2)-1,0),"]"]})," ","| Leaves:"," ",e.jsxs("span",{className:"text-emerald-300",children:["[",Math.floor(t.length/2),"..",t.length-1,"]"]})]})]}),e.jsx("div",{className:"flex flex-wrap items-stretch gap-2.5 py-2",children:t.map((h,o)=>{const m=F(o),H=o>=Math.floor(t.length/2);return e.jsxs("button",{type:"button",onClick:()=>P(o,"1D Array"),className:`relative flex flex-col items-center justify-between min-w-[68px] px-3 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${m.ring}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["arr[",o,"]"]}),e.jsx("span",{className:"text-lg font-bold font-mono my-0.5",children:h}),e.jsxs("span",{className:"text-[9px] font-mono text-slate-500",children:["+",o*4,"B · ",H?"LEAF":"INT"]}),m.badge&&e.jsx("span",{className:`mt-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold font-mono tracking-tight ${m.badgeColor}`,children:m.badge})]},`arr-${o}`)})})]}),l&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsxs("div",{className:"text-[11px] font-mono uppercase text-cyan-400 font-bold",children:["Selected Node i = ",l.i]}),e.jsxs("div",{className:"text-xl font-bold font-mono text-white",children:["heap[",l.i,"] = ",l.value]}),e.jsxs("div",{className:"text-xs text-slate-300 font-mono",children:[l.roleLabel," · Level ",l.level]}),e.jsx("div",{className:"text-[11px] text-slate-400 font-mono",children:l.childSideLabel})]}),e.jsxs("div",{className:"bg-slate-950 border border-amber-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase text-amber-400 font-bold",children:"Parent = (i - 1) / 2"}),l.hasParent?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-sm font-mono text-amber-200",children:["(",l.i," - 1) / 2 ="," ",e.jsx("strong",{className:"text-white text-base",children:l.parentIdx})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-300",children:["heap[",l.parentIdx,"] = ",l.parentVal]}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-400",children:["Order Check: ",l.parentVal," ",a==="min"?"≤":"≥"," ",l.value," ✓"]})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-sm font-mono text-amber-300",children:"Guard: i == 0 → NO PARENT"}),e.jsx("div",{className:"text-[11px] text-slate-400 font-mono",children:"Note: C expression (0 - 1) / 2 evaluates to 0, so always guard with i > 0!"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase text-emerald-400 font-bold",children:"Left Child = 2 * i + 1"}),e.jsxs("div",{className:"text-sm font-mono text-emerald-200",children:["2 * ",l.i," + 1 ="," ",e.jsx("strong",{className:"text-white text-base",children:l.leftIdx})]}),l.hasLeft?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-xs font-mono text-slate-300",children:["heap[",l.leftIdx,"] = ",l.leftVal]}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-400",children:[l.leftIdx," < N (",l.n,") → Valid Child ✓"]})]}):e.jsxs("div",{className:"text-xs font-mono text-rose-400",children:[l.leftIdx," ≥ N (",l.n,") → Out of Bounds (Leaf)"]})]}),e.jsxs("div",{className:"bg-slate-950 border border-sky-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase text-sky-400 font-bold",children:"Right Child = 2 * i + 2"}),e.jsxs("div",{className:"text-sm font-mono text-sky-200",children:["2 * ",l.i," + 2 ="," ",e.jsx("strong",{className:"text-white text-base",children:l.rightIdx})]}),l.hasRight?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-xs font-mono text-slate-300",children:["heap[",l.rightIdx,"] = ",l.rightVal]}),e.jsxs("div",{className:"text-[11px] font-mono text-sky-400",children:[l.rightIdx," < N (",l.n,") → Valid Child ✓"]})]}):e.jsxs("div",{className:"text-xs font-mono text-rose-400",children:[l.rightIdx," ≥ N (",l.n,") → Out of Bounds"]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:k})]})]})}),e.jsxs("section",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Deep Mechanics, Corner Cases & Complexity Bounds"]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>b("derivation"),className:`px-3.5 py-2 rounded-xl border transition-all ${L==="derivation"?"bg-cyan-500 text-slate-950 border-cyan-400":"bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"1. Why Formulas Work"}),e.jsx("button",{onClick:()=>b("corner"),className:`px-3.5 py-2 rounded-xl border transition-all ${L==="corner"?"bg-amber-400 text-slate-950 border-amber-300":"bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"2. Corner Cases & C Traps"}),e.jsx("button",{onClick:()=>b("comparison"),className:`px-3.5 py-2 rounded-xl border transition-all ${L==="comparison"?"bg-emerald-400 text-slate-950 border-emerald-300":"bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"3. 0-Based vs 1-Based & Complexity"})]})]}),L==="derivation"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Deriving 2*i + 1 and 2*i + 2"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Suppose we want the children of node ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"}),". In level-order, there are exactly ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"})," ","nodes numbered ",e.jsx("code",{className:"text-slate-200 font-mono",children:"0, 1, ..., i - 1"})," ","ahead of node ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:["Each of those ",e.jsx("code",{className:"font-mono text-amber-300",children:"i"})," prior nodes claims"," ",e.jsx("strong",{children:"2 child slots"})," ahead of ",e.jsx("code",{className:"font-mono",children:"i"}),"'s children (",e.jsx("code",{className:"font-mono text-amber-300",children:"2 * i"})," slots total)."]}),e.jsxs("li",{children:["The root at index ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0"})," is nobody's child and occupies ",e.jsx("strong",{children:"1 slot"}),"."]}),e.jsxs("li",{children:["Therefore, node ",e.jsx("code",{className:"font-mono",children:"i"}),"'s left child starts immediately at ",e.jsx("code",{className:"font-mono text-emerald-300",children:"1 + 2 * i = 2 * i + 1"}),", and its right child sits at ",e.jsx("code",{className:"font-mono text-sky-300",children:"2 * i + 2"}),"!"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🌿"})," Internal Nodes vs. Leaves (The N / 2 Split)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A node at index ",e.jsx("code",{className:"font-mono text-cyan-300",children:"i"})," is a leaf if and only if its left child index exceeds the array size"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"N"}),":"]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"2 * i + 1 ≥ N  ⇒  i ≥ floor(N / 2)"}),e.jsx("div",{className:"text-slate-400",children:"Internal Nodes: [0 .. (N / 2) - 1]"}),e.jsx("div",{className:"text-slate-400",children:"Leaf Nodes:     [N / 2 .. N - 1]"})]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Roughly half of all elements in any binary heap are leaves! Bottom-up"," ",e.jsx("code",{children:"buildHeap"})," skips all leaf indices completely and starts at"," ",e.jsx("code",{children:"(N / 2) - 1"}),"."]})]})]}),L==="corner"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 1: C Integer Division (0 - 1) / 2 == 0"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["In Python, ",e.jsx("code",{children:"(-1) // 2"})," equals ",e.jsx("code",{children:"-1"}),". In C, integer division truncates toward zero, so ",e.jsx("code",{children:"(0 - 1) / 2"})," evaluates to"," ",e.jsx("strong",{className:"text-rose-400",children:"0"}),"! If a sift-up loop forgets"," ",e.jsx("code",{children:"i > 0"}),", it accesses ",e.jsx("code",{children:"heap[0]"})," forever or reads garbage if negative indices occur elsewhere."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 2: Even N Gives a Single-Child Parent"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Load the ",e.jsx("strong",{children:"10-Node Complete"})," preset above and click index"," ",e.jsx("code",{children:"[4]"}),"! Because ",e.jsx("code",{children:"N = 10"})," is even, node ",e.jsx("code",{children:"4"})," has a valid left child at ",e.jsx("code",{children:"2*4 + 1 = 9"}),", while its right child"," ",e.jsx("code",{children:"2*4 + 2 = 10"})," is out of bounds. Never assume an internal node always has two children!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 3: Signed Overflow in 2 * i + 1"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["For huge arrays near ",e.jsx("code",{children:"INT_MAX / 2"}),", computing"," ",e.jsx("code",{children:"int left = 2 * i + 1"})," before checking ",e.jsx("code",{children:"left < size"})," ","causes signed integer overflow (Undefined Behavior in C). Use ",e.jsx("code",{children:"size_t"})," ","indices or check ",e.jsx("code",{children:"i < (size - 1) / 2 + ((size - 1) % 2)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 4: Tiny Heaps (N = 0 and N = 1)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{children:"N = 1"}),", ",e.jsx("code",{children:"N / 2 == 0"}),", meaning the single root at index ",e.jsx("code",{children:"0"})," is simultaneously the Root AND a Leaf! When"," ",e.jsx("code",{children:"N = 0"}),", guard against accessing ",e.jsx("code",{children:"heap[0]"})," during peek or pop operations."]})]})]}),L==="comparison"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400 mb-4",children:"0-Based [0..N-1] vs. 1-Based [1..N] Indexing Comparison"}),e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Metric / Formula"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"0-Based [0..N-1] (C Standard)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"1-Based [1..N] (Slot 0 Unused)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Root Index"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"0"}),e.jsx("td",{className:"p-3 text-slate-400",children:"1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Parent(i)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"(i - 1) / 2  (guard i > 0)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"i / 2  (or i >> 1, guard i > 1)"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Left Child(i)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"2 * i + 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"2 * i  (or i << 1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Right Child(i)"}),e.jsx("td",{className:"p-3 text-sky-300",children:"2 * i + 2"}),e.jsx("td",{className:"p-3 text-slate-400",children:"2 * i + 1  (or (i << 1) | 1)"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Last Internal Node"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"(N / 2) - 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"N / 2"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Memory Overhead"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"0 wasted slots (100% dense)"}),e.jsx("td",{className:"p-3 text-rose-300",children:"1 sentinel slot wasted at [0]"})]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300 mb-4",children:"Complexity & Memory Architecture Summary"}),e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-sky-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Operation / Metric"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Time Complexity"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Auxiliary Space"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Hardware Notes"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-white",children:"Parent / Left / Right Lookup"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Pure register arithmetic; zero pointer chasing."})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white",children:"Leaf vs. Internal Check"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Single comparison: i ≥ size / 2."})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-white",children:"Contiguous Storage (N ints)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(N) alloc"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"4 * N bytes"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"16 ints pack per 64-byte L1 cache line (vs 24B+ per struct node)."})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white",children:"Sift-Up / Sift-Down Path"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1) iterative"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"At most floor(log2 N) index hops using (i-1)/2 or 2i+1."})]})]})]})]})]})]}),e.jsxs("section",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation (Zero Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Dynamic 1D Heap Array · Index Mapping Table · Heap Order Verifier"})]}),e.jsx(te,{code:fe,initialCode:fe,title:"heap_demo.c"})]}),e.jsx("section",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(K,{title:"Assessment & Concept Check (25 MCQs)",questions:Ie})}),e.jsx("section",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(J,{content:Te,title:"DSA Topic 0 Note: Binary Heap Representation in 1D Arrays (Zero-Based Indexing Math)"})}),e.jsx("section",{ref:O,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(ee,{})})]})]})}const nt=Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"})),He=[{id:1,question:"When pushing a new element into a 0-indexed array-based Min-Heap of current size N, where is the element initially placed before Heapify-Up begins?",options:["At index N (the next available leaf position at the end of the array)","At index 0 (replacing the current minimum element)","At index N / 2 (the middle of the array)","At index 1 (the root's left child)"],answer:"At index N (the next available leaf position at the end of the array)",explanation:"Placing the new key at index N preserves the Complete Binary Tree shape invariant immediately in O(1) time without shifting any existing elements. Heapify-Up then restores the heap-order invariant."},{id:2,question:"In a 0-indexed Binary Heap, if a newly inserted element sits at index i (i > 0), what is the exact index of its parent during Heapify-Up?",options:["(i - 1) / 2 using integer division","i / 2 using integer division","(i + 1) / 2 using integer division","2 * i + 1"],answer:"(i - 1) / 2 using integer division",explanation:"For 0-based indexing, a node at p has children 2p + 1 and 2p + 2. Solving for p in both cases yields (i - 1) / 2 via integer floor division."},{id:3,question:"Why does Pop-Min (extractMin) swap or copy the last leaf into index 0 instead of deleting index 0 and shifting all remaining elements one position left?",options:["Shifting breaks the Complete Binary Tree parent-child index relationships and costs O(N) time, whereas moving the last leaf preserves shape in O(1) time","C arrays do not allow modifying index 0 directly","Shifting elements left would invert a Min-Heap into a Max-Heap","Moving the last leaf guarantees zero swaps are needed afterward"],answer:"Shifting breaks the Complete Binary Tree parent-child index relationships and costs O(N) time, whereas moving the last leaf preserves shape in O(1) time",explanation:"Removing the last leaf shrinks the heap from size N to N - 1 while keeping every remaining level complete from left to right. Placing that single value at index 0 isolates the order violation to the root, which Heapify-Down repairs in O(log N) time."},{id:4,question:"During Heapify-Down in a Min-Heap, suppose node at index i has value 40, its left child has value 15, and its right child has value 25. Which node must index i swap with?",options:["The left child (15), because Min-Heap requires the parent to be smaller than or equal to BOTH children","The right child (25), because 25 is closer to 40","Either child, because both are smaller than 40","No swap is needed because 40 is larger than both children"],answer:"The left child (15), because Min-Heap requires the parent to be smaller than or equal to BOTH children",explanation:"If you swapped 40 with 25, then 25 would become the parent of 15, violating 25 <= 15 on the left branch. A Min-Heap must always promote the SMALLER of the two valid children."},{id:5,question:"Given the Min-Heap [10, 20, 15, 40, 50, 30, 25], what does the array look like immediately after pushing 12 and completing Heapify-Up?",options:["[10, 12, 15, 20, 50, 30, 25, 40]","[10, 20, 12, 40, 50, 30, 25, 15]","[12, 10, 15, 20, 50, 30, 25, 40]","[10, 20, 15, 12, 50, 30, 25, 40]"],answer:"[10, 12, 15, 20, 50, 30, 25, 40]",explanation:"12 is appended at index 7 (child of index 3 = 40). 12 < 40 so they swap (12 moves to index 3). Parent of 3 is index 1 = 20; 12 < 20 so they swap (12 moves to index 1). Parent of 1 is index 0 = 10; 12 >= 10 so Heapify-Up stops."},{id:6,question:"Given the Min-Heap [5, 12, 18, 25, 30, 22, 40], what is the resulting array after a single Pop-Min operation (extracting 5)?",options:["[12, 25, 18, 40, 30, 22]","[12, 18, 22, 25, 30, 40]","[18, 12, 22, 25, 30, 40]","[12, 30, 18, 25, 40, 22]"],answer:"[12, 25, 18, 40, 30, 22]",explanation:"5 is extracted, and last leaf 40 moves to index 0: [40, 12, 18, 25, 30, 22]. At idx 0 (40), smaller child is idx 1 (12), so swap -> [12, 40, 18, 25, 30, 22]. At idx 1 (40), children are idx 3 (25) and idx 4 (30); smaller child is idx 3 (25), so swap -> [12, 25, 18, 40, 30, 22]. Index 3 has no children within size 6, so stop."},{id:7,question:"When Heapify-Up terminates early because heap[i] >= heap[parent], why is it unnecessary to check ancestors higher up the path?",options:["Because all ancestor pairs above parent already satisfied the Min-Heap invariant before this insertion","Because the root is guaranteed to equal zero","Because Heapify-Up always runs Heapify-Down afterward","Because siblings are sorted in ascending order"],answer:"Because all ancestor pairs above parent already satisfied the Min-Heap invariant before this insertion",explanation:"Push only introduces one potential violation between the newly moved element and its current parent. Once parent <= child holds, every ancestor relationship above parent remains untouched and valid."},{id:8,question:"In C, why must Heapify-Down check `left < heap->size` and `right < heap->size` independently before reading `heap->data[left]` or `heap->data[right]`?",options:["A complete binary tree node can have a valid left child while its right child index equals or exceeds size, so reading right without guarding causes out-of-bounds access","In C, array index 0 is reserved for metadata","The right child is always stored in a separate linked list","Checking `left < heap->size` automatically guarantees `right < heap->size`"],answer:"A complete binary tree node can have a valid left child while its right child index equals or exceeds size, so reading right without guarding causes out-of-bounds access",explanation:"For example, in a 2-element heap (size = 2), index 0 has left = 1 (< 2) and right = 2 (out of bounds!). Checking `right < size` separately prevents undefined behavior or reading stale popped values."},{id:9,question:"What is the exact worst-case number of element comparisons performed by Heapify-Up on a Min-Heap containing N elements?",options:["floor(log2 N) comparisons, at most one comparison per tree level","2 * floor(log2 N) comparisons, two per level","N - 1 comparisons, scanning the whole array","1 comparison regardless of N"],answer:"floor(log2 N) comparisons, at most one comparison per tree level",explanation:"A newly inserted node only compares against its single parent at each level while climbing from depth floor(log2 N) to depth 0, requiring at most floor(log2 N) comparisons."},{id:10,question:"Why does Heapify-Down perform up to twice as many comparisons per level as Heapify-Up in the worst case?",options:["At each level, Heapify-Down must compare up to two children against the current smallest candidate to find the minimum child","Heapify-Down visits both subtrees recursively on every step","Heapify-Down sorts each level using insertion sort","Heapify-Down checks the parent index on every downward step as well"],answer:"At each level, Heapify-Down must compare up to two children against the current smallest candidate to find the minimum child",explanation:"Finding `smallest` among `{idx, left, right}` takes up to 2 comparisons per level (left vs idx, then right vs smallest), giving at most 2 * floor(log2 N) comparisons across the height of the heap."},{id:11,question:"What should happen inside `heap_pop_min` when `heap->size` equals 1 before the pop?",options:["Return heap->data[0], set size to 0, and skip Heapify-Down because the heap is now empty","Swap heap->data[0] with heap->data[1] and run Heapify-Down","Decrement size to -1 and return an underflow error","Keep size at 1 and overwrite index 0 with INT_MAX"],answer:"Return heap->data[0], set size to 0, and skip Heapify-Down because the heap is now empty",explanation:"When size drops from 1 to 0, no elements remain in the heap. Moving data[0] onto data[0] and skipping Heapify-Down cleanly leaves an empty heap of size 0."},{id:12,question:"What happens if `heap_push` receives a duplicate value equal to an existing parent (for example, pushing 20 when its parent is already 20)?",options:["With strict `heap[i] < heap[parent]`, Heapify-Up stops immediately without swapping because 20 <= 20 satisfies Min-Heap order","Duplicate values are prohibited and trigger a segmentation fault","The duplicate swaps all the way to index 0 and replaces the root","Both copies of 20 are merged into a single array slot"],answer:"With strict `heap[i] < heap[parent]`, Heapify-Up stops immediately without swapping because 20 <= 20 satisfies Min-Heap order",explanation:"Heaps allow duplicate keys! Using strict `<` (`heap[i] < heap[parent]`) stops immediately on equality, avoiding pointless swaps while preserving `parent <= child`."},{id:13,question:"Why is iterative `heapify_down` generally preferred over recursive `heapify_down` in production C code?",options:["Iterative Heapify-Down uses strictly O(1) auxiliary stack space and eliminates function call overhead per level","Recursive Heapify-Down has O(N^2) time complexity","C compilers cannot compile recursive void functions","Iterative Heapify-Down automatically doubles heap capacity"],answer:"Iterative Heapify-Down uses strictly O(1) auxiliary stack space and eliminates function call overhead per level",explanation:"Heapify-Down is tail-recursive along a single root-to-leaf path. Writing it as a `while` loop guarantees O(1) auxiliary space instead of O(log N) call frames."},{id:14,question:"Which invariant could STILL be violated if you forget to decrement `heap->size` before calling `heapify_down(heap, 0)` during Pop-Min?",options:["The popped element still sits at the last leaf position inside active bounds, so Heapify-Down could inspect or swap it back into the heap","The compiler will refuse to compile the swap helper","Index 0 will become read-only in RAM","Parent indices will shift from `(i - 1) / 2` to `i * 2`"],answer:"The popped element still sits at the last leaf position inside active bounds, so Heapify-Down could inspect or swap it back into the heap",explanation:"You must shrink `heap->size` first (after saving `data[0]` and copying `data[size - 1]` to `data[0]`) so the old tail slot is outside `[0, size - 1]` and never treated as a valid child."},{id:15,question:"Why does `heap_push` achieve O(1) average time complexity on uniformly random inputs while `heap_pop_min` remains Theta(log N) on average?",options:["Over half of a heap's nodes are leaves near the bottom so random pushes stop after ~1-2 swaps on average, whereas pop moves a bottom leaf to the root so it sinks almost all the way down","Because `heap_push` uses a hash table internally","Because `heap_pop_min` always scans the entire array linearly","Because `heap_push` never performs any comparisons"],answer:"Over half of a heap's nodes are leaves near the bottom so random pushes stop after ~1-2 swaps on average, whereas pop moves a bottom leaf to the root so it sinks almost all the way down",explanation:"In a complete binary tree, ~50% of nodes are at the bottom level and ~75% are in the bottom two levels. A random new key rarely beats many levels above it, whereas Pop-Min places one of the largest keys (a leaf) at the root, forcing it to sink nearly log2(N) levels."},{id:16,question:"Suppose you want to convert the Min-Heap `heapify_up` and `heapify_down` functions into a Max-Heap. What exact logic changes are needed?",options:["Flip `<` to `>` when comparing child to parent in `heapify_up` and when selecting the largest child in `heapify_down`","Reverse the parent index formula to `2 * i + 1`","Insert new elements at index 0 and pop from index `size - 1`","Sort the array in descending order after every push"],answer:"Flip `<` to `>` when comparing child to parent in `heapify_up` and when selecting the largest child in `heapify_down`",explanation:"The structural invariant and index formulas `(i - 1) / 2`, `2i + 1`, `2i + 2` are identical for Min-Heap and Max-Heap. Only the ordering predicate flips from `<` (smaller rises) to `>` (larger rises)."},{id:17,question:"In the standard `swap` implementation inside Heapify-Up, what micro-optimization is sometimes called hole-shifting (floating the hole)?",options:["Saving the new key in a temporary variable `key`, shifting larger parents down one slot per step, and writing `key` once at the final resting index","Replacing `temp` swaps with dynamic `malloc` calls at each level","Skipping parent comparisons on odd indices","Storing two copies of every element in adjacent slots"],answer:"Saving the new key in a temporary variable `key`, shifting larger parents down one slot per step, and writing `key` once at the final resting index",explanation:"Instead of 3 memory writes per swap across `k` levels (3k writes), hole-shifting performs 1 write per level plus 1 final write (k + 1 writes), cutting memory writes by roughly two-thirds."},{id:18,question:"Which of the following 0-indexed arrays is NOT a valid Min-Heap, and at which parent-child pair does it fail?",options:["[10, 15, 20, 30, 14, 25], failing at parent index 1 (15) and right child index 4 (14)","[10, 20, 15, 30, 25, 40], valid everywhere","[5, 5, 5, 10, 12], valid everywhere","[1, 100, 2, 200, 300, 3], valid everywhere"],answer:"[10, 15, 20, 30, 14, 25], failing at parent index 1 (15) and right child index 4 (14)",explanation:"At index 1, value is 15. Its right child is at `2 * 1 + 2 = 4`, which holds 14. Since 15 > 14, the Min-Heap invariant `heap[parent] <= heap[child]` is violated."},{id:19,question:"What happens if an implementation of `heapify_down` stops as soon as `heap[idx] <= heap[left]` without checking `right`?",options:["It can leave a violation if `heap[right] < heap[idx] <= heap[left]`, breaking the Min-Heap invariant on the right branch","It is always safe because left child is guaranteed smaller than right child in a Min-Heap","It turns the heap into a Binary Search Tree","It fixes the heap in half the comparisons"],answer:"It can leave a violation if `heap[right] < heap[idx] <= heap[left]`, breaking the Min-Heap invariant on the right branch",explanation:"Min-Heaps impose NO ordering between left and right siblings. The right child can easily be smaller than both `idx` and `left`, so both children must be inspected."},{id:20,question:"After Pop-Min extracts the root from [4, 9, 6, 12, 15, 8], which element temporarily occupies index 0 right before Heapify-Down starts?",options:["8 (the last leaf at index 5)","9 (the left child at index 1)","6 (the right child at index 2)","15 (the largest element in the array)"],answer:"8 (the last leaf at index 5)",explanation:"Pop-Min always promotes the rightmost leaf of the bottom level (array index `size - 1`, which is 8 at index 5) to index 0, even though 15 happens to be larger elsewhere in the tree."},{id:21,question:"Following Question 20, after 8 is placed at index 0 in [8, 9, 6, 12, 15], how many swaps does Heapify-Down perform?",options:["1 swap (8 swaps with right child 6 at index 2, then stops because index 2 has no children)","0 swaps (8 stays at the root)","2 swaps (8 swaps with 9, then with 12)","3 swaps (8 sinks to index 4)"],answer:"1 swap (8 swaps with right child 6 at index 2, then stops because index 2 has no children)",explanation:"At idx 0 (8): left[1]=9, right[2]=6. Smallest is 6 at idx 2, so swap -> [6, 9, 8, 12, 15]. At idx 2, left=5 and right=6 are both >= size (5), so Heapify-Down stops after 1 swap."},{id:22,question:"If you decrease the key at index `k` in a Min-Heap (decrease-key operation), which helper restores the invariant?",options:["heapify_up(heap, k), because a smaller value can only violate the parent above it, never its children below","heapify_down(heap, k), because a smaller value must sink toward the leaves","Both heapify_up and heapify_down starting at index 0","Rebuilding the heap from scratch in O(N log N)"],answer:"heapify_up(heap, k), because a smaller value can only violate the parent above it, never its children below",explanation:"Making `heap[k]` smaller preserves `heap[k] <= heap[child]` (since it was already <= its children), so only `heap[parent(k)] <= heap[k]` may be broken—which `heapify_up(heap, k)` repairs."},{id:23,question:"If you increase the key at index `k` in a Min-Heap (increase-key operation), which helper restores the invariant?",options:["heapify_down(heap, k), because a larger value can only violate its children below it, never its parent above","heapify_up(heap, k), because a larger value must bubble toward index 0","Swap index k with index 0 and run heapify_up","No restoration is ever needed when increasing a key"],answer:"heapify_down(heap, k), because a larger value can only violate its children below it, never its parent above",explanation:"Increasing `heap[k]` keeps `heap[parent(k)] <= heap[k]` valid, but `heap[k]` might now exceed `heap[left]` or `heap[right]`. Running `heapify_down(heap, k)` sinks it until order holds."},{id:24,question:"In our C struct `MinHeap` with `int *data; int size; int capacity;`, why should `destroy_min_heap(MinHeap **heap_ref)` accept a double pointer?",options:["So it can free `data`, free the `MinHeap` struct, and set the caller's pointer `*heap_ref = NULL` to prevent dangling pointer use-after-free bugs","Because C requires double pointers whenever `malloc` is used","To store two separate copies of the heap array in memory","So `heapify_up` can resize the struct on the stack"],answer:"So it can free `data`, free the `MinHeap` struct, and set the caller's pointer `*heap_ref = NULL` to prevent dangling pointer use-after-free bugs",explanation:"Passing `MinHeap **` lets the destructor nullify the caller's variable directly after `free()`, eliminating accidental reuse of stale heap addresses."},{id:25,question:"What is the time complexity of extracting ALL N elements one by one from a Min-Heap using repeated `heap_pop_min` calls?",options:["O(N log N), because each of the N pops takes at most O(log N) Heapify-Down work","O(N), because each pop is O(1) amortized","O(log N), because all pops run in parallel","O(N^2), because each pop shifts N elements"],answer:"O(N log N), because each of the N pops takes at most O(log N) Heapify-Down work",explanation:"Each `heap_pop_min` removes the root and sifts down in O(log N) time. Performing N extractions yields N * O(log N) = O(N log N) total time—the core extraction phase of Heapsort."}],Le=`================================================================================\r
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
`,ue=`#include <stdio.h>\r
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
`,se=15,le=[{id:"standard",label:"Standard Heap [10..25]",data:[10,20,15,40,50,30,25],hint:"Try pushing 8 (bubbles to root) or Pop-Min (extracts 10)"},{id:"climb",label:"Deep Climb [15..30]",data:[15,25,20,35,40,30],hint:"Push 5 to watch a full 3-level Heapify-Up climb"},{id:"cascade",label:"Pop Cascade [5..40]",data:[5,12,18,25,30,22,40],hint:"Pop-Min extracts 5 and sifts 40 down to a leaf"},{id:"single",label:"Single Node [42]",data:[42],hint:"Pop-Min tests the size == 1 base case (no sift-down)"}];function de(i){const a=Math.floor(Math.log2(i+1)),n=Math.pow(2,a)-1,r=i-n,x=Math.pow(2,a),c=(r+.5)/x*680,f=44+a*74;return{x:c,y:f,depth:a}}function Oe(i){for(let a=0;a<i.length;a++){const n=2*a+1,r=2*a+2;if(n<i.length&&i[a]>i[n]||r<i.length&&i[a]>i[r])return!1}return!0}function Pe(i,a){const n=[...i],r=[],x=n.length;if(n.push(a),r.push({opType:"PUSH",phase:"APPEND",heap:[...n],focusIdx:x,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:`APPEND AT [${x}]`,badgeClass:"bg-sky-500/20 text-sky-300 border-sky-400/50",formula:`insert_idx = size = ${x}`,cLine:`heap->data[${x}] = ${a}; heap->size = ${n.length};`,message:`Phase 1 (Shape): Placed ${a} at tail index [${x}] so the Complete Binary Tree stays gap-free.`,extracted:null,done:x===0}),x===0)return r.push({opType:"PUSH",phase:"DONE",heap:[...n],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"ROOT READY",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"idx == 0 (no parent)",cLine:"/* Single root element satisfies Min-Heap invariant */",message:`Heap was empty, so ${a} at index [0] immediately satisfies the Min-Heap invariant.`,extracted:null,done:!0}),r;let t=x;for(;t>0;){const c=Math.floor((t-1)/2),f=n[t]<n[c];if(r.push({opType:"PUSH",phase:"COMPARE_UP",heap:[...n],focusIdx:t,compareIdx:c,otherChildIdx:null,swappedPair:null,badgeText:f?"VIOLATION → SWAP":"ORDER VALID → STOP",badgeClass:f?"bg-amber-500/20 text-amber-300 border-amber-400/50":"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`parent = (${t} - 1) / 2 = ${c}`,cLine:`if (data[${t}] < data[${c}]) // ${n[t]} < ${n[c]} is ${f?"TRUE":"FALSE"}`,message:f?`Compare child[${t}]=${n[t]} with parent[${c}]=${n[c]}: ${n[t]} is smaller, so parent invariant is broken!`:`Compare child[${t}]=${n[t]} with parent[${c}]=${n[c]}: parent <= child holds. Stopping early!`,extracted:null,done:!f}),!f)return r;const N=n[t];n[t]=n[c],n[c]=N,r.push({opType:"PUSH",phase:"SWAP_UP",heap:[...n],focusIdx:c,compareIdx:t,otherChildIdx:null,swappedPair:[c,t],badgeText:`SWAPPED [${t}] ↔ [${c}]`,badgeClass:"bg-cyan-500/20 text-cyan-300 border-cyan-400/50",formula:`idx ← parent (${c})`,cLine:`swap(&data[${t}], &data[${c}]); idx = ${c};`,message:`Swapped ${n[c]} up to index [${c}] and pushed ${n[t]} down to index [${t}].`,extracted:null,done:c===0}),t=c}return r.push({opType:"PUSH",phase:"DONE",heap:[...n],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"REACHED ROOT [0]",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"idx == 0 → Invariant Restored",cLine:"/* while (idx > 0) terminates at root index 0 */",message:`Value ${n[0]} reached root index [0]. Both Shape and Min-Heap invariants are restored!`,extracted:null,done:!0}),r}function Me(i){if(i.length===0)return[];const a=[...i],n=[],r=a[0];if(n.push({opType:"POP",phase:"PEEK_ROOT",heap:[...a],focusIdx:0,compareIdx:a.length>1?a.length-1:null,otherChildIdx:null,swappedPair:null,badgeText:`EXTRACT MIN = ${r}`,badgeClass:"bg-rose-500/20 text-rose-300 border-rose-400/50",formula:`min_val = heap[0] = ${r}`,cLine:`int min_val = heap->data[0]; // ${r}`,message:a.length===1?`Identified global minimum ${r} at root [0]. Heap has only 1 element.`:`Identified global minimum ${r} at root [0]. Preparing to promote last leaf [${a.length-1}] = ${a[a.length-1]}.`,extracted:r,done:!1}),a.length===1)return n.push({opType:"POP",phase:"DONE",heap:[],focusIdx:null,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"EMPTY HEAP (SIZE 0)",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"size-- → 0 (skip Heapify-Down)",cLine:"heap->size--; /* size == 0, skip heapify_down */",message:`Popped ${r}. Because size became 0, no nodes remain and Heapify-Down is skipped.`,extracted:r,done:!0}),n;const x=a.pop();a[0]=x,n.push({opType:"POP",phase:"PROMOTE_LEAF",heap:[...a],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"LAST LEAF → [0]",badgeClass:"bg-amber-500/20 text-amber-300 border-amber-400/50",formula:`size = ${a.length}, heap[0] ← ${x}`,cLine:`heap->size--; heap->data[0] = heap->data[${a.length}]; // ${x}`,message:`Moved last leaf ${x} into root [0] and shrank size to ${a.length}. Shape is intact; now sinking ${x} down.`,extracted:r,done:!1});let t=0;for(;;){const c=2*t+1,f=2*t+2,N=c<a.length,I=f<a.length;if(!N)return n.push({opType:"POP",phase:"DONE",heap:[...a],focusIdx:t,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"LEAF REACHED → DONE",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`left = ${c} >= size (${a.length})`,cLine:`/* No children inside bounds [0..${a.length-1}]; heapify_down stops */`,message:`Node [${t}]=${a[t]} has no children (left=${c} >= size ${a.length}). Min-Heap invariant is restored!`,extracted:r,done:!0}),n;let u=t;N&&a[c]<a[u]&&(u=c),I&&a[f]<a[u]&&(u=f);const L=u===c?I?f:null:u===f?c:I?f:null,b=u!==t,k=I?`left[${c}]=${a[c]}, right[${f}]=${a[f]}`:`left[${c}]=${a[c]} (no right child)`;if(n.push({opType:"POP",phase:"COMPARE_DOWN",heap:[...a],focusIdx:t,compareIdx:b?u:c,otherChildIdx:b?L:I?f:null,swappedPair:null,badgeText:b?`SMALLEST CHILD [${u}]`:"PARENT <= CHILDREN",badgeClass:b?"bg-amber-500/20 text-amber-300 border-amber-400/50":"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`left=${c}, right=${I?f:"N/A"} → smallest=${u}`,cLine:b?`smallest = ${u}; // ${a[u]} < ${a[t]}`:`smallest == ${t}; // ${a[t]} <= valid children`,message:b?`At [${t}]=${a[t]}: inspected ${k}. Smaller child is [${u}]=${a[u]} → must swap!`:`At [${t}]=${a[t]}: inspected ${k}. Parent is already <= all valid children → invariant restored!`,extracted:r,done:!b}),!b)return n;const v=a[t];a[t]=a[u],a[u]=v,n.push({opType:"POP",phase:"SWAP_DOWN",heap:[...a],focusIdx:u,compareIdx:t,otherChildIdx:null,swappedPair:[t,u],badgeText:`SWAPPED [${t}] ↔ [${u}]`,badgeClass:"bg-cyan-500/20 text-cyan-300 border-cyan-400/50",formula:`idx ← smallest (${u})`,cLine:`swap(&data[${t}], &data[${u}]); idx = ${u};`,message:`Promoted smaller child ${a[t]} to [${t}] and sank ${a[u]} down to [${u}].`,extracted:r,done:!1}),t=u}}function Ee(){const i=j.useRef([]),[a,n]=j.useState("standard"),[r,x]=j.useState([10,20,15,40,50,30,25]),[t,c]=j.useState([{opType:"IDLE",phase:"READY",heap:[10,20,15,40,50,30,25],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"VALID MIN-HEAP",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:"parent(i) = (i - 1) / 2",cLine:"// Ready: enter a value to Push or click Pop-Min to extract root[0]",message:"Min-Heap loaded. Push any number to watch Heapify-Up climb, or Pop-Min to watch Heapify-Down sink.",extracted:null,done:!0}]),[f,N]=j.useState(0),[I,u]=j.useState(!1),[L,b]=j.useState("8"),[k,v]=j.useState([]),[O,S]=j.useState("");j.useEffect(()=>{const o=new IntersectionObserver(m=>{m.forEach(H=>{H.isIntersecting&&H.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(m=>{m&&o.observe(m)}),()=>o.disconnect()},[]);const A=o=>{o&&!i.current.includes(o)&&i.current.push(o)};j.useEffect(()=>{if(!I)return;if(f>=t.length-1){u(!1);return}const o=setTimeout(()=>{N(m=>Math.min(m+1,t.length-1))},950);return()=>clearTimeout(o)},[I,f,t.length]);const l=t[f]||t[0],C=f>=t.length-1,P=l.heap,R=Oe(P),_=o=>{u(!1),S(""),n(o.id),x([...o.data]),v([]),c([{opType:"IDLE",phase:"READY",heap:[...o.data],focusIdx:0,compareIdx:null,otherChildIdx:null,swappedPair:null,badgeText:"PRESET LOADED",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/50",formula:`size = ${o.data.length} / ${se}`,cLine:`// Loaded preset: ${o.label}`,message:o.hint,extracted:null,done:!0}]),N(0)},z=o=>{u(!1),S("");const m=parseInt(o!==void 0?o:L,10);if(Number.isNaN(m)){S("Enter a valid integer (for example: 8, 17, or 45).");return}const H=t.length>0?t[t.length-1].heap:r;if(H.length>=se){S(`Visualizer tree holds up to ${se} nodes (4 full levels). Pop-Min first!`);return}const g=Pe(H,m);x(g[g.length-1].heap),c(g),N(0),u(!0),b("")},D=()=>{u(!1),S("");const o=t.length>0?t[t.length-1].heap:r;if(o.length===0){S("Heap Underflow: cannot Pop-Min from an empty heap (size == 0).");return}const m=Me(o),H=m[0].extracted;x(m[m.length-1].heap),v(g=>[...g,H]),c(m),N(0),u(!0)},F=()=>{const o=Math.floor(Math.random()*60)+1;z(String(o))},h=()=>{const o=le.find(m=>m.id===a)||le[0];_(o)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🪜"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 1"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Heapify-Up and Heapify-Down Mechanics: Invariant restoration during push and pop operations"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Every push and pop on a Binary Heap protects two contracts at once: keeping the tree completely packed from left to right, and restoring parent-before-child priority order in O(log N) swaps."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-201"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🏥"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Emergency Triage Ladder Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Mental Model & Barrackpore Lab Classroom Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Push = Walk-In Patient Climbs Up"}),e.jsxs("p",{className:"leading-relaxed",children:["Suppose an emergency ward ranks patients by urgency number (smaller number = more urgent). A new patient always takes the ",e.jsx("strong",{children:"next empty seat at the back"})," (index ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"size"}),"). If their urgency beats their supervisor above, they swap seats upward (",e.jsx("strong",{children:"Heapify-Up"}),") until the boss above them is strictly more urgent."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-amber-400 font-bold",children:"2. Pop-Min = Doctor Calls #1 & Last Seat Fills In"}),e.jsxs("p",{className:"leading-relaxed",children:["The doctor always treats the person at the front desk (root ",e.jsx("code",{className:"text-amber-300 font-mono",children:"[0]"}),"). To avoid sliding everyone forward one chair, we move the ",e.jsx("strong",{children:"very last patient"})," into seat ",e.jsx("code",{className:"font-mono",children:"[0]"}),", then let them step down (",e.jsx("strong",{children:"Heapify-Down"}),"), always swapping with the ",e.jsx("em",{children:"more urgent"})," of their two direct subordinates."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Shape First, Priority Second"}),e.jsxs("p",{className:"leading-relaxed",children:["Because Push only appends at the tail and Pop-Min only deletes the tail, the array ",e.jsx("strong",{children:"never develops empty holes"}),". Only one local parent-child link can be out of order at a time, and fixing that single path takes at most tree height steps."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:`"Sir, when we call Pop-Min, why don't we just delete index 0 and shift elements [1..N-1] one step left? Isn't the root gone anyway?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Try tracing what happens to index 1 and index 2 if you shift left, Swadeep! Index 2 becomes index 1, which suddenly makes index 3 and 4 its children instead of 5 and 6—the entire tree wiring scrambles, AND shifting costs O(N) time. Swapping the last leaf into index 0 keeps every level packed in O(1) time."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsx("em",{children:`"And during Heapify-Down, if my node is 35, left child is 12, and right child is 20, why can't I swap with 20 since 20 is also smaller than 35?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Because 20 would sit at the parent seat directly above 12! Then parent 20 would be larger than left child 12, breaking the Min-Heap contract. In a Min-Heap, you must ALWAYS promote the smaller of the two valid children."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Wait—what if a node only has a left child and no right child? Yesterday my C loop crashed checking ',e.jsx("code",{className:"font-mono text-amber-200",children:"data[right]"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:['"Same thing bit me on a 2-element heap! Index 0 had ',e.jsx("code",{className:"font-mono text-cyan-300",children:"left = 1 (< 2)"}),", but ",e.jsx("code",{className:"font-mono text-rose-300",children:"right = 2"})," was outside ",e.jsx("code",{className:"font-mono",children:"size"}),". Guarding both ",e.jsx("code",{className:"font-mono",children:"left < size"})," and ",e.jsx("code",{className:"font-mono",children:"right < size"}),' separately fixed it."']})]})]})]})]})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Min-Heap Push (Heapify-Up) & Pop-Min (Heapify-Down) Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Insert any integer to trace Heapify-Up climbing toward the root, or Pop-Min to watch the last leaf replace the root and sift down."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300",children:["size: ",e.jsx("strong",{className:"text-white",children:P.length})," / ",se]}),e.jsx("span",{className:`px-3 py-1.5 rounded-lg border font-bold ${R?"bg-emerald-950/60 border-emerald-500/40 text-emerald-300":"bg-amber-950/60 border-amber-500/40 text-amber-300"}`,children:R?"Invariant: VALID":"Invariant: RESTORING..."})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Presets:"}),le.map(o=>{const m=o.id===a;return e.jsx("button",{onClick:()=>_(o),className:`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${m?"bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-md":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:o.label},o.id)})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-3 items-center bg-slate-950/80 border border-slate-800 rounded-xl p-4",children:[e.jsxs("form",{onSubmit:o=>{o.preventDefault(),z()},className:"lg:col-span-6 flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:L,onChange:o=>b(o.target.value),placeholder:"Key (e.g. 8)",className:"w-28 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-200 font-mono focus:outline-none focus:border-cyan-400"}),e.jsx("button",{type:"submit",className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"⬆ Push (Heapify-Up)"}),e.jsx("button",{type:"button",onClick:F,className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-300 border border-slate-700 text-xs font-mono transition",children:"+ Random"})]}),e.jsxs("div",{className:"lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-2",children:[e.jsx("button",{type:"button",onClick:D,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"⬇ Pop-Min (Heapify-Down)"}),e.jsx("button",{type:"button",onClick:h,className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs sm:text-sm transition",children:"Reset Heap"})]})]}),O&&e.jsxs("div",{className:"px-4 py-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs font-mono",children:["⚠️ ",O]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-3",children:[e.jsxs("div",{className:"md:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("span",{className:`px-2.5 py-1 rounded-md border text-[11px] font-mono font-bold ${l.badgeClass}`,children:l.badgeText}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Step ",f+1," / ",t.length]})]}),e.jsxs("div",{className:"text-xs font-mono text-sky-300",children:["Index Math: ",e.jsx("span",{className:"text-white",children:l.formula})]})]}),e.jsxs("div",{className:"md:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase tracking-wider",children:"Live C Operation Trace"}),e.jsx("code",{className:"text-xs font-mono text-emerald-300 break-all",children:l.cLine})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[e.jsx("span",{className:"font-mono text-slate-400 uppercase tracking-wider",children:"Complete Binary Tree View (0-Indexed Topology)"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] font-mono",children:[e.jsxs("span",{className:"flex items-center gap-1.5 text-cyan-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," Active Focus"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-amber-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," Compared Target"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-emerald-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"})," Swapped / Valid"]})]})]}),P.length===0?e.jsx("div",{className:"h-44 flex items-center justify-center text-sm font-mono text-slate-500 italic",children:"[ Heap is empty (size == 0) — Push any key to plant a new root! ]"}):e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 680 308",className:"w-full min-w-[540px] max-h-[300px] mx-auto select-none",role:"img","aria-label":"Min-Heap Binary Tree Visualization",children:[P.map((o,m)=>{if(m===0)return null;const H=Math.floor((m-1)/2),g=de(H),y=de(m),s=l.focusIdx===m&&l.compareIdx===H||l.focusIdx===H&&l.compareIdx===m||l.swappedPair&&l.swappedPair.includes(m)&&l.swappedPair.includes(H);return e.jsx("line",{x1:g.x,y1:g.y,x2:y.x,y2:y.y,stroke:s?"#22d3ee":"#334155",strokeWidth:s?3:2,strokeDasharray:s&&!l.swappedPair?"5 4":void 0},`edge-${H}-${m}`)}),P.map((o,m)=>{const{x:H,y:g}=de(m),y=l.focusIdx===m,s=l.compareIdx===m,q=l.otherChildIdx===m,d=l.swappedPair&&l.swappedPair.includes(m);let p="#0f172a",w="#475569",T="#e2e8f0";return d?(p="#064e3b",w="#34d399",T="#ecfdf5"):y?(p="#164e63",w="#22d3ee",T="#ecfeff"):s?(p="#451a03",w="#fbbf24",T="#fef3c7"):q&&(p="#1e1b4b",w="#818cf8",T="#e0e7ff"),e.jsxs("g",{children:[e.jsx("circle",{cx:H,cy:g,r:20,fill:p,stroke:w,strokeWidth:y||s||d?3:2}),e.jsx("text",{x:H,y:g+5,textAnchor:"middle",fill:T,fontSize:"14",fontWeight:"bold",fontFamily:"monospace",children:o}),e.jsxs("text",{x:H,y:g+33,textAnchor:"middle",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:["[",m,"]"]})]},`node-${m}`)})]})})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"text-slate-400 uppercase tracking-wider",children:["1D Contiguous Array Representation (data[0 .. ",Math.max(0,P.length-1),"])"]}),k.length>0&&e.jsxs("span",{className:"text-amber-300",children:["Popped Sequence: [",k.join(", "),"]"]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[64px]",children:P.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500 italic",children:"data[] = []"}):P.map((o,m)=>{const H=l.focusIdx===m,g=l.compareIdx===m,y=l.otherChildIdx===m,s=l.swappedPair&&l.swappedPair.includes(m);let q=m===0?"ROOT":"";return H?q="FOCUS":g?q=l.opType==="PUSH"?"PARENT":"SMALLEST":y&&(q="SIBLING"),e.jsxs("div",{className:`min-w-[58px] px-3 py-2 rounded-xl border font-mono text-center transition-all ${s?"bg-emerald-950/70 border-emerald-400 text-emerald-100 scale-105":H?"bg-cyan-950/80 border-cyan-400 text-cyan-100 scale-105":g?"bg-amber-950/70 border-amber-400 text-amber-100":y?"bg-indigo-950/60 border-indigo-400 text-indigo-100":"bg-slate-900 border-slate-800 text-slate-200"}`,children:[e.jsxs("div",{className:"text-[10px] text-slate-400",children:["[",m,"]"]}),e.jsx("div",{className:"text-base font-bold",children:o}),e.jsx("div",{className:"text-[9px] text-cyan-400 h-3",children:q})]},`cell-${m}`)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("button",{onClick:()=>{u(!1),N(o=>Math.max(0,o-1))},disabled:f===0,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition",children:"◀ Step Back"}),e.jsx("button",{onClick:()=>{u(!1),N(o=>Math.min(t.length-1,o+1))},disabled:C,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Step Forward ▶"}),e.jsx("button",{onClick:()=>{C&&N(0),u(o=>!o)},disabled:t.length<=1,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:I?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:()=>{u(!1),N(t.length-1)},disabled:C,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-sky-300 border border-slate-800 text-xs sm:text-sm font-semibold transition",children:"Skip to End ⏭"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:l.message})]})]})}),e.jsxs("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Corner Cases & Complexity Bounds"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Heapify-Up (Push & Decrease-Key)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Appending a new key at index ",e.jsx("code",{className:"font-mono text-cyan-300",children:"size"})," protects the Complete Binary Tree shape immediately. Only the single path up to root ",e.jsx("code",{className:"font-mono",children:"[0]"})," might violate Min-Heap order."]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:["Parent index is ",e.jsx("code",{className:"font-mono text-sky-300",children:"(idx - 1) / 2"}),"."]}),e.jsxs("li",{children:["While ",e.jsx("code",{className:"font-mono",children:"idx > 0"})," and ",e.jsx("code",{className:"font-mono text-amber-300",children:"data[idx] < data[parent]"}),", swap and climb."]}),e.jsxs("li",{children:["As soon as ",e.jsx("code",{className:"font-mono",children:"data[parent] ≤ data[idx]"}),", stop—ancestors above are already valid."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Heapify-Down (Pop-Min & Increase-Key)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Pop-Min removes root ",e.jsx("code",{className:"font-mono",children:"[0]"}),", copies the last leaf ",e.jsx("code",{className:"font-mono",children:"data[size - 1]"})," to ",e.jsx("code",{className:"font-mono",children:"[0]"}),", decrements ",e.jsx("code",{className:"font-mono",children:"size"}),", and sinks the misplaced key downward."]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:["Inspect ",e.jsx("code",{className:"font-mono text-sky-300",children:"left = 2 * idx + 1"})," and ",e.jsx("code",{className:"font-mono text-sky-300",children:"right = 2 * idx + 2"}),"."]}),e.jsxs("li",{children:["Pick ",e.jsx("code",{className:"font-mono text-emerald-300",children:"smallest"})," among ",e.jsx("code",{className:"font-mono",children:"[idx, left, right]"})," within ",e.jsx("code",{className:"font-mono",children:"size"}),"."]}),e.jsxs("li",{children:["If ",e.jsx("code",{className:"font-mono",children:"smallest == idx"}),", stop; otherwise swap and continue from ",e.jsx("code",{className:"font-mono",children:"smallest"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"3️⃣ Critical Corner Cases & Beginner Bugs"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Empty & Single-Node Pop:"})," Reject ",e.jsx("code",{className:"font-mono text-rose-300",children:"size == 0"})," before reading ",e.jsx("code",{className:"font-mono",children:"data[0]"}),". When ",e.jsx("code",{className:"font-mono",children:"size == 1"})," drops to ",e.jsx("code",{className:"font-mono",children:"0"}),", skip Heapify-Down."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Missing Right Child:"})," A node can have ",e.jsx("code",{className:"font-mono",children:"left < size"})," while ",e.jsx("code",{className:"font-mono",children:"right == size"}),". Never assume a right child exists just because left exists!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Duplicate Keys:"})," Use strict ",e.jsx("code",{className:"font-mono",children:"<"})," instead of ",e.jsx("code",{className:"font-mono",children:"≤"})," so equal values stop early without pointless swaps."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Swapping with Larger Child:"})," Promoting the larger child in a Min-Heap immediately breaks order above the smaller sibling."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"4️⃣ Max-Heap Symmetry & Hole-Shifting"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Every structural invariant and index formula stays identical for a Max-Heap—only the comparison signs invert so larger keys bubble up and smaller keys sink down."}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"Min-Heap: child < parent (promote smallest child)"}),e.jsx("div",{children:"Max-Heap: child > parent (promote largest child)"}),e.jsx("div",{className:"text-slate-400 pt-1",children:"Optimization: hole-shifting saves the key in a temp register, shifts parents down (1 write/level), and writes once at the final index."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"⏱️ Time, Space & Comparison Budget"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300",children:["In an N-element Complete Binary Tree of height ",e.jsx("code",{className:"font-mono text-cyan-300",children:"h = floor(log2 N)"}),", Heapify-Up climbs at most ",e.jsx("code",{className:"font-mono",children:"h"})," levels (1 comparison/level), while Heapify-Down descends at most ",e.jsx("code",{className:"font-mono",children:"h"})," levels (up to 2 comparisons/level)."]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation"}),e.jsx("th",{className:"py-2 pr-4",children:"Worst-Case Time"}),e.jsx("th",{className:"py-2 pr-4",children:"Average Time"}),e.jsx("th",{className:"py-2 pr-4",children:"Max Comparisons"}),e.jsx("th",{className:"py-2",children:"Aux Space (Iterative)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"peek_min()"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"0"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"push(x) + Heapify-Up"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300 font-bold",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1) random*"}),e.jsx("td",{className:"py-2.5 pr-4",children:"floor(log2 N)"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"pop_min() + Heapify-Down"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300 font-bold",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"Theta(log N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"2 * floor(log2 N)"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-purple-300",children:"Extract All N Elements"}),e.jsx("td",{className:"py-2.5 pr-4 text-sky-300 font-bold",children:"O(N log N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"O(N log N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"~2 N log2 N"}),e.jsx("td",{className:"py-2.5",children:"O(1)"})]})]})]})}),e.jsx("p",{className:"text-[11px] text-slate-400 font-mono",children:"* Random push is O(1) on average because over 50% of nodes sit on the bottom leaf level, so a random new key stops climbing after ~1-2 levels."})]})]}),e.jsxs("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(te,{code:ue,initialCode:ue,title:"heapify_mechanics_demo.c"})]}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:He})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{content:Le,title:"DSA Topic Note: Heapify-Up and Heapify-Down Mechanics"})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Heapify-Up and Heapify-Down Mechanics",mentorAdvice:"Always ask two questions before writing a single line of heap code: (1) Did I preserve the Complete Binary Tree shape first? (2) Did I compare against the SMALLER valid child before swapping down? Master those two invariants and Priority Queues, Heapsort, and Dijkstra become effortless."})})]})]})}const st=Object.freeze(Object.defineProperty({__proto__:null,default:Ee},Symbol.toStringTag,{value:"Module"})),_e=[{id:1,level:"basic",question:"In Floyd's bottom-up buildHeap algorithm on a 0-based array of size N, which indices represent leaf nodes that can be skipped completely?",options:["Indices from floor(N / 2) to N - 1","Indices from 0 to floor(N / 2) - 1","Only the last two indices N - 2 and N - 1","All odd indices in the array"],answer:"Indices from floor(N / 2) to N - 1",explanation:"In a 0-based binary heap, index i has left child at 2*i + 1. Whenever i >= floor(N / 2), 2*i + 1 >= N, so the node has no children and is a trivial 1-element heap."},{id:2,level:"basic",question:"What is the starting index of the backward loop in 0-based Floyd's bottom-up buildHeap for N >= 2 elements?",options:["(N / 2) - 1","N / 2","N - 1","0"],answer:"(N / 2) - 1",explanation:"The last element in a 0-based array is at index N - 1. Its parent is at ((N - 1) - 1) / 2 = (N / 2) - 1, which is the last internal node with at least one child."},{id:3,level:"basic",question:"Why does Floyd's buildHeap loop run BACKWARD from (N / 2) - 1 down to 0 instead of forward from 0 up to (N / 2) - 1?",options:["Sifting down at index i requires its left and right subtrees to already be valid heaps","Backward loops automatically sort the array in ascending order","C compilers optimize decrement loops twice as fast as increment loops","Sifting down at index 0 deletes the root element"],answer:"Sifting down at index i requires its left and right subtrees to already be valid heaps",explanation:"The correctness invariant of siftDown(i) assumes the subtrees rooted at 2i+1 and 2i+2 are already valid heaps. Processing smaller subtrees near the bottom first establishes that invariant."},{id:4,level:"basic",question:"What is the tight worst-case time complexity of Floyd's bottom-up buildHeap on N elements?",options:["Theta(N)","Theta(N log N)","Theta(N^2)","Theta(log N)"],answer:"Theta(N)",explanation:"Although a single siftDown can cost O(log N) at the root, most nodes sit near the bottom with height 0 or 1. Summing work across all heights yields O(N), and inspecting every non-leaf requires Omega(N), giving Theta(N)."},{id:5,level:"basic",question:"What is the auxiliary space complexity of in-place iterative Floyd's buildHeap in C?",options:["O(1) constant extra space","O(log N) heap stack frames","O(N) auxiliary buffer space","O(N log N) pointer table space"],answer:"O(1) constant extra space",explanation:"Iterative siftDown swaps elements directly within the input array using only a few integer index variables and one temporary swap variable, requiring O(1) auxiliary space."},{id:6,level:"basic",question:"Roughly what fraction of nodes in a complete binary tree of N nodes are leaves (height 0)?",options:["About half (ceil(N / 2) nodes)","About one quarter (N / 4 nodes)","Only log2(N) nodes","Exactly sqrt(N) nodes"],answer:"About half (ceil(N / 2) nodes)",explanation:"In any complete binary tree, indices floor(N/2) through N-1 are leaves, which equals ceil(N/2) nodes—more than half of the entire heap does zero swaps during buildHeap."},{id:7,level:"moderate",question:"In the buildHeap proof, why must we measure a node's work by its HEIGHT h rather than its DEPTH d?",options:["siftDown moves a node downward toward the leaves, so the maximum number of swaps equals the edges below it (height h)","Depth is always greater than N","Height and depth are identical for every node in a heap","siftDown moves a node upward toward the root"],answer:"siftDown moves a node downward toward the leaves, so the maximum number of swaps equals the edges below it (height h)",explanation:"Sift-up (top-down) moves toward the root so its worst case is depth d. Sift-down (bottom-up) moves toward a leaf, so its worst case is the node's height h."},{id:8,level:"moderate",question:"At most how many nodes exist at height h in an N-element binary heap (where leaves have height 0)?",options:["ceil(N / 2^(h + 1))","floor(N / 2^h)","2^h","N - 2^h"],answer:"ceil(N / 2^(h + 1))",explanation:"Height 0 (leaves) has ceil(N / 2) = ceil(N / 2^1) nodes; height 1 has at most ceil(N / 4) = ceil(N / 2^2) nodes; in general, height h has at most ceil(N / 2^(h + 1)) nodes."},{id:9,level:"moderate",question:"What is the exact value of the infinite series S = sum_{h=1}^{infinity} (h / 2^h) that appears in the buildHeap proof?",options:["2","1","4","log2(N)"],answer:"2",explanation:"Using S = 1/2 + 2/4 + 3/8 + 4/16 + ..., subtracting S from 2S = 1 + 2/2 + 3/4 + 4/8 + ... gives S = 1 + 1/2 + 1/4 + 1/8 + ... = 2."},{id:10,level:"moderate",question:"Using the bound count(h) <= N / 2^(h + 1) and max swaps h per node, what upper bound does (N / 2) * sum_{h=1}^{infinity} (h / 2^h) evaluate to?",options:["N swaps (and therefore at most 2N comparisons)","N log2(N) swaps","N / 2 swaps","4N swaps"],answer:"N swaps (and therefore at most 2N comparisons)",explanation:"Since sum_{h=1}^{infinity} (h / 2^h) = 2, multiplying by (N / 2) gives (N / 2) * 2 = N swaps. Each downward step checks at most 2 children, bounding total comparisons by 2N."},{id:11,level:"moderate",question:"Why does naive Top-Down heap construction (calling insert/siftUp N times on [1, 2, ..., N]) take Theta(N log N) time instead of Theta(N)?",options:["The ceil(N / 2) leaves sit at depth floor(log2 N) and each must siftUp all the way to the root","insert() allocates a new array on every call","siftUp compares three children at every level","Top-Down construction cannot skip internal nodes"],answer:"The ceil(N / 2) leaves sit at depth floor(log2 N) and each must siftUp all the way to the root",explanation:"When inserting [1, 2, ..., N] into a Max-Heap one by one, every newly appended element is larger than all existing elements, forcing the last N/2 elements to climb Theta(log N) levels each."},{id:12,level:"moderate",question:"Trace Floyd's Max-Heap buildHeap on A = [1, 2, 3, 4, 5, 6, 7] (N = 7). What is the resulting array?",options:["[7, 5, 6, 4, 2, 1, 3]","[7, 6, 5, 4, 3, 2, 1]","[7, 4, 6, 1, 2, 5, 3]","[7, 5, 6, 1, 2, 3, 4]"],answer:"[7, 5, 6, 4, 2, 1, 3]",explanation:"i=2 swaps 3 with 7 -> [1,2,7,4,5,6,3]. i=1 swaps 2 with 5 -> [1,5,7,4,2,6,3]. i=0 swaps 1 with 7, then 1 with 6 -> [7,5,6,4,2,1,3]."},{id:13,level:"moderate",question:"For N = 7 in the dry run on [1, 2, 3, 4, 5, 6, 7], how many total swaps does Floyd's Max-Heap buildHeap perform?",options:["4 swaps","7 swaps","10 swaps","14 swaps"],answer:"4 swaps",explanation:"Node i=2 performs 1 swap, i=1 performs 1 swap, and i=0 performs 2 swaps, for a total of 4 swaps (which equals N - popcount(7) = 7 - 3 = 4)."},{id:14,level:"moderate",question:"In a 1-based binary heap array A[1..N], what is the index of the last non-leaf node where Floyd's loop starts?",options:["floor(N / 2)","floor(N / 2) - 1","floor((N + 1) / 2)","N - 1"],answer:"floor(N / 2)",explanation:"In 1-based indexing, the parent of node N is floor(N / 2), and children of i are 2i and 2i + 1. So floor(N / 2) is the last internal node."},{id:15,level:"moderate",question:"If you store the loop variable i as unsigned `size_t` in `for (size_t i = (n / 2) - 1; i >= 0; i--)`, what bug occurs in C when n = 2 or when i reaches 0?",options:["Unsigned integer underflow wraps i from 0 - 1 to SIZE_MAX, causing an infinite loop and out-of-bounds crash","The compiler automatically converts size_t to signed int","The loop terminates one iteration early at i = 1","It halves the number of swaps"],answer:"Unsigned integer underflow wraps i from 0 - 1 to SIZE_MAX, causing an infinite loop and out-of-bounds crash",explanation:"An unsigned variable is always >= 0. When i is 0 and decrements, it wraps around to SIZE_MAX, and when n = 1, (n / 2) - 1 immediately underflows to SIZE_MAX."},{id:16,level:"moderate",question:"In C, why should buildHeap guard `if (arr == NULL || n <= 1) return;` before starting the loop?",options:["To avoid NULL pointer dereferencing and pointless work when 0 or 1 elements are already trivially a valid heap","Because heaps cannot store negative integers","Because malloc always fails for n <= 1","To force the array into ascending order"],answer:"To avoid NULL pointer dereferencing and pointless work when 0 or 1 elements are already trivially a valid heap",explanation:"An array of 0 or 1 elements has no parent-child pairs and therefore satisfies the heap invariant automatically; checking arr == NULL prevents crashes on invalid pointers."},{id:17,level:"advanced",question:"What is the EXACT worst-case number of swaps performed by bottom-up buildHeap on an N-element heap (where s_2(N) is the number of 1-bits in the binary representation of N)?",options:["N - s_2(N)","2N - 1","N + log2(N)","N / 2"],answer:"N - s_2(N)",explanation:"Each subtree of size 2^k - 1 in the binary decomposition contributes (2^k - 1) - k + ... telescoping across levels to exactly N - s_2(N) swaps (for example, N=15 has 4 one-bits, giving max 15 - 4 = 11 swaps)."},{id:18,level:"advanced",question:"For a perfect binary tree of N = 15 nodes (height H = 3), what is the exact worst-case swap count summed level by level?",options:["11 swaps (8*0 + 4*1 + 2*2 + 1*3)","15 swaps","30 swaps","45 swaps"],answer:"11 swaps (8*0 + 4*1 + 2*2 + 1*3)",explanation:"8 leaves do 0 swaps; 4 nodes at height 1 do at most 1 swap each (4); 2 nodes at height 2 do at most 2 swaps each (4); 1 root at height 3 does at most 3 swaps (3). Total = 4 + 4 + 3 = 11 < 15."},{id:19,level:"advanced",question:"During siftDown in a Max-Heap, why can one single downward step require TWO array comparisons?",options:["One comparison finds the larger of the left and right children, and the second compares that larger child against the parent","One comparison checks if the index is prime, and the second checks parity","The parent must be compared with its grandparent as well","Both children are always swapped sequentially"],answer:"One comparison finds the larger of the left and right children, and the second compares that larger child against the parent",explanation:"Because a parent can have two children (2i+1 and 2i+2), siftDown compares the left and right children first (when both exist) and then compares the winning child with the parent, giving <= 2h comparisons at height h."},{id:20,level:"advanced",question:"Why does Heapsort still take O(N log N) overall even though its initial buildHeap phase takes only O(N) time?",options:["The second phase calls extractMax / siftDown N - 1 times from the root (height ~ log N), costing Theta(N log N)","buildHeap actually takes O(N log N) when called inside Heapsort","Swapping the root with the last element costs O(N) per iteration","Array reversal at the end takes O(N log N)"],answer:"The second phase calls extractMax / siftDown N - 1 times from the root (height ~ log N), costing Theta(N log N)",explanation:"Heapsort runs buildHeap once in O(N), then repeatedly swaps A[0] with A[end] and runs siftDown from the root (index 0) N - 1 times. Total = O(N) + O(N log N) = O(N log N)."},{id:21,level:"advanced",question:"In a d-ary heap (where every internal node has up to d children), how does Floyd's bottom-up buildHeap still compare asymptotically?",options:["Total swaps remain O(N) because the fraction of leaves increases to roughly (d - 1)/d of all nodes, though comparisons pick up a factor of d","It becomes O(N^2) for d >= 3","It becomes O(log N) independent of N","Bottom-up heapification does not work for d > 2"],answer:"Total swaps remain O(N) because the fraction of leaves increases to roughly (d - 1)/d of all nodes, though comparisons pick up a factor of d",explanation:"For fixed d >= 2, sum_{h>=1} h / d^h = d / (d - 1)^2, so swaps are O(N / d) and comparisons across d children per step are O(d * N / d) = O(N)!"},{id:22,level:"advanced",question:"Suppose we implement siftDown recursively in C instead of iteratively. What risk arises if an invalid heap size or corrupted index occurs, and what changes in space complexity?",options:["Space complexity rises from O(1) to O(log N) call-stack frames, and missing base bounds can cause stack overflow","Time complexity degrades to O(N^2)","Recursive siftDown cannot construct a Min-Heap","The compiler disables tail-call execution and deletes the array"],answer:"Space complexity rises from O(1) to O(log N) call-stack frames, and missing base bounds can cause stack overflow",explanation:"Even though siftDown is tail-recursive (at most O(log N) depth), an iterative while loop guarantees strict O(1) stack space regardless of compiler optimization level (-O0 vs -O2)."},{id:23,level:"advanced",question:"In the algebraic proof for S = sum_{h=1}^{infinity} h / 2^h, what happens when we compute 2S - S?",options:["The coefficients (h + 1) - h cancel to 1, reducing the sum to the standard geometric series 1 + 1/2 + 1/4 + ... = 2","Every odd term cancels out leaving 1 / (N log N)","The series diverges to infinity","It yields N - 1 directly"],answer:"The coefficients (h + 1) - h cancel to 1, reducing the sum to the standard geometric series 1 + 1/2 + 1/4 + ... = 2",explanation:"Shifting S by multiplying by 2 aligns (h+1)/2^h with h/2^h, whose difference is 1/2^h—a convergent geometric series summing to 2."},{id:24,level:"advanced",question:"If you need to find the k largest elements from an unsorted array of N integers in RAM where k is small, how does Floyd's O(N) buildHeap help?",options:["Building a Max-Heap in O(N) and extracting k times gives O(N + k log N) time instead of O(N log N) sorting","buildHeap automatically puts the k largest elements in indices 0..k-1 in sorted order","It reduces extraction time to O(1) per element","It avoids having to inspect all N input elements"],answer:"Building a Max-Heap in O(N) and extracting k times gives O(N + k log N) time instead of O(N log N) sorting",explanation:"When k = O(N / log N), O(N + k log N) is linear O(N) overall, strictly beating O(N log N) full sorting or top-down heap insertion."},{id:25,level:"advanced",question:"In C, if `int left = 2 * i + 1;` is computed on a 32-bit signed `int` when `i` exceeds INT_MAX / 2, what bug occurs?",options:["Signed integer overflow (Undefined Behavior in C), which can wrap negative and cause out-of-bounds memory access","The CPU automatically promotes left to a 128-bit integer","siftDown silently skips the left child safely","The heap automatically switches from 0-based to 1-based"],answer:"Signed integer overflow (Undefined Behavior in C), which can wrap negative and cause out-of-bounds memory access",explanation:"Signed overflow is Undefined Behavior in ISO C. For massive arrays approaching INT_MAX / 2, use `size_t` for sizes/child indices (while keeping downward loop termination safe, e.g., `for (size_t i = n / 2; i-- > 0; )`)."}],ze=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: Heaps, Priority Queues & Huffman Coding (002_002)\r
Topic 2: Linear Time Build-Heap Algorithm (Floyd's Bottom-Up O(n) Proof)\r
Mentor: Sukanta Hui (Barrackpore Lab, West Bengal)\r
================================================================================\r
\r
1. THE CORE PARADOX: WHY IS BUILD-HEAP O(N) AND NOT O(N log N)?\r
--------------------------------------------------------------------------------\r
Suppose you are given an unsorted array A[0 .. N-1] of N elements and asked to\r
turn it into a valid Max-Heap (or Min-Heap) in-place.\r
\r
Naive Approach (Top-Down Repeated Insertion / Sift-Up):\r
  - Treat A[0..0] as a heap of size 1.\r
  - For k = 1 to N-1: insert A[k] and siftUp(k).\r
  - Half of all N elements sit at the bottom leaf level (depth ~ log2 N).\r
  - In the worst case (e.g., an ascending array [1, 2, ..., N] turned into a\r
    Max-Heap), each of those N/2 leaves must climb all the way to the root!\r
  - Total work = (N/2) * log2(N) + ... = Theta(N log N).\r
\r
Floyd's Approach (Bottom-Up Heapification / Sift-Down):\r
  - Notice that every leaf node has NO children, so a single-element subtree is\r
    ALREADY a valid heap!\r
  - In a 0-based binary heap of size N:\r
      * Indices [0 .. floor(N/2) - 1]  --> Internal nodes (have >= 1 child)\r
      * Indices [floor(N/2) .. N - 1]  --> Leaves (0 children; skip completely!)\r
  - Loop backward: for i = floor(N/2) - 1 down to 0:\r
        siftDown(A, N, i);\r
  - Why does this flip the cost from O(N log N) to O(N)?\r
    Because the HUGE majority of nodes are near the bottom with tiny height h,\r
    while only ONE node (the root) has the maximum height floor(log2 N)!\r
\r
\r
2. HEIGHT VS. DEPTH (DO NOT MIX THEM UP!)\r
--------------------------------------------------------------------------------\r
  Depth d(v)  = number of edges from the ROOT down to node v.\r
                Root has depth 0; leaves have depth floor(log2 N).\r
  Height h(v) = number of edges on the LONGEST downward path from v to a leaf.\r
                Leaves have height 0; root has height H = floor(log2 N).\r
\r
  Example for a perfect tree of N = 15 nodes (H = 3):\r
\r
        Level / Height h      Node Count       Max Swaps per Node (h)\r
        ----------------      ----------       ----------------------\r
        h = 3 (root)          1                3   (1 * 3 = 3)\r
        h = 2                 2                2   (2 * 2 = 4)\r
        h = 1                 4                1   (4 * 1 = 4)\r
        h = 0 (leaves)        8  (SKIPPED!)    0   (8 * 0 = 0)\r
        -------------------------------------------------------------\r
        Total nodes = 15                       Max total swaps = 11 < N!\r
\r
\r
3. COMPLETE MATHEMATICAL SUMMATION PROOF OF O(N)\r
--------------------------------------------------------------------------------\r
Step 1: Count nodes at height h.\r
  In an N-element complete binary tree (heap), the number of nodes at height h\r
  is at most:\r
      count(h) <= ceil( N / 2^(h + 1) )\r
\r
  Check for N = 15:\r
      h = 0: ceil(15 / 2)  = 8 leaves\r
      h = 1: ceil(15 / 4)  = 4 nodes\r
      h = 2: ceil(15 / 8)  = 2 nodes\r
      h = 3: ceil(15 / 16) = 1 root\r
\r
Step 2: Bound the work of siftDown at height h.\r
  At height h, siftDown can descend at most h edges:\r
      - At most h swaps (each move drops 1 level).\r
      - At most 2h comparisons (up to 2 children checked per level).\r
\r
Step 3: Sum over all heights h = 0 to H = floor(log2 N).\r
  Total Swaps S(N) <= sum_{h=1}^{H} ( N / 2^(h + 1) ) * h\r
                    = (N / 2) * sum_{h=1}^{H} ( h / 2^h )\r
                    < (N / 2) * sum_{h=1}^{infinity} ( h / 2^h )\r
\r
  Wait: what about the ceiling? For any finite tree, a tighter bound using\r
  binary representation shows exact worst-case swaps S(N) <= N - s_2(N), where\r
  s_2(N) is the number of 1-bits in N! And using N / 2^(h+1) + 1 adds at most\r
  H = O(log N) << N, still strictly O(N).\r
\r
Step 4: Evaluate the infinite series S_inf = sum_{h=1}^{infinity} (h / 2^h).\r
  Method A (Calculus / Geometric Series Differentiation):\r
      Recall that for |x| < 1:\r
          sum_{h=0}^{infinity} x^h = 1 / (1 - x)\r
      Differentiate both sides with respect to x:\r
          sum_{h=1}^{infinity} h * x^(h - 1) = 1 / (1 - x)^2\r
      Multiply both sides by x:\r
          sum_{h=1}^{infinity} h * x^h = x / (1 - x)^2\r
      Plug in x = 1/2:\r
          sum_{h=1}^{infinity} h / 2^h = (1/2) / (1 - 1/2)^2 = (1/2) / (1/4) = 2.\r
\r
  Method B (Algebraic Shifting - No Calculus Needed!):\r
      Let S = 1/2 + 2/4 + 3/8 + 4/16 + 5/32 + ...\r
      Multiply by 2:\r
          2S = 1 + 2/2 + 3/4 + 4/8 + 5/16 + ...\r
      Subtract S from 2S term by term:\r
          2S - S = 1 + (2/2 - 1/2) + (3/4 - 2/4) + (4/8 - 3/8) + ...\r
               S = 1 + 1/2 + 1/4 + 1/8 + 1/16 + ...\r
               S = 2.\r
\r
Step 5: Final Complexity Bound.\r
  Total Swaps       <= (N / 2) * 2 = N       (exact worst-case: N - popcount(N))\r
  Total Comparisons <= 2 * N       = 2N      (since 2 comparisons per swap step)\r
  Therefore, Floyd's Build-Heap executes in strictly Theta(N) time and O(1)\r
  auxiliary space (in-place)!\r
\r
\r
4. STEP-BY-STEP DRY RUN (MAX-HEAP ON A = [1, 2, 3, 4, 5, 6, 7], N = 7)\r
--------------------------------------------------------------------------------\r
  Initial array: [1, 2, 3, 4, 5, 6, 7]\r
  Last internal index = floor(7 / 2) - 1 = 3 - 1 = 2.\r
  Leaves skipped: indices 3, 4, 5, 6 (values 4, 5, 6, 7).\r
\r
  Step 1: i = 2 (value = 3, children: A[5]=6, A[6]=7)\r
          Largest child is A[6]=7. Swap A[2] and A[6].\r
          Array: [1, 2, 7, 4, 5, 6, 3]   (1 swap)\r
\r
  Step 2: i = 1 (value = 2, children: A[3]=4, A[4]=5)\r
          Largest child is A[4]=5. Swap A[1] and A[4].\r
          Array: [1, 5, 7, 4, 2, 6, 3]   (1 swap)\r
\r
  Step 3: i = 0 (value = 1, children: A[1]=5, A[2]=7)\r
          Largest child is A[2]=7. Swap A[0] and A[2].\r
          Now at index 2 (value = 1, children: A[5]=6, A[6]=3).\r
          Largest child is A[5]=6. Swap A[2] and A[5].\r
          Array: [7, 5, 6, 4, 2, 1, 3]   (2 swaps)\r
\r
  Total swaps for N = 7: 1 + 1 + 2 = 4 <= 7 (and notice 7 - popcount(7) = 7 - 3 = 4!).\r
  Total comparisons: 2 + 2 + 4 = 8 <= 2 * 7 = 14.\r
\r
\r
5. CRITICAL CORNER CASES & C IMPLEMENTATION PITFALLS\r
--------------------------------------------------------------------------------\r
  1. Empty or single-element array (N = 0 or N = 1):\r
     (N / 2) - 1 is -1 or 0? Wait:\r
       - If N = 0: (0 / 2) - 1 = -1 -> loop \`i >= 0\` does not execute.\r
       - If N = 1: (1 / 2) - 1 = -1 -> loop \`i >= 0\` does not execute.\r
     Still guard explicitly with \`if (arr == NULL || n <= 1) return;\`!\r
     WARNING: If \`i\` is \`size_t\` (unsigned), \`i = (n / 2) - 1\` when \`n == 1\`\r
     underflows to \`SIZE_MAX\` and \`i >= 0\` becomes an infinite loop! Always use\r
     signed \`int\` (or \`ssize_t\`) for downward loops, or guard \`n <= 1\` first.\r
\r
  2. 0-Based vs 1-Based Indexing Confusion:\r
     - 0-based array A[0..N-1]: last internal node = (N / 2) - 1, children = 2i+1, 2i+2.\r
     - 1-based array A[1..N]:   last internal node = N / 2,       children = 2i,   2i+1.\r
     Mixing them skips index 0 or reads out of bounds at A[N]!\r
\r
  3. Integer Overflow on 2 * i + 1:\r
     If N is close to INT_MAX / 2, \`2 * i + 1\` can overflow signed 32-bit \`int\`.\r
     For huge arrays, use \`size_t\` for index arithmetic or guard bounds safely.\r
\r
  4. Forward Loop Bug (0 up to N/2 - 1):\r
     Running siftDown FORWARD from 0 to N/2 - 1 breaks the bottom-up invariant!\r
     Children are not heaps yet when the root sifts down, so a large element deep\r
     in a leaf (like 7 at index 6) may never reach the root.\r
\r
\r
6. COMPLEXITY COMPARISON SUMMARY\r
--------------------------------------------------------------------------------\r
  Method                  Time (Worst)    Time (Avg)   Aux Space   Cache Behavior\r
  ----------------------  --------------  -----------  ----------  --------------\r
  Top-Down (N inserts)    O(N log N)      O(N)         O(1)        Upward jumps\r
  Bottom-Up (Floyd's)     Theta(N)        Theta(N)     O(1)        Local subtrees\r
\r
  Wait: even on RANDOM arrays, Top-Down average is O(N) only if elements are\r
  independent uniform random, whereas sorted/nearly-sorted inputs trigger its\r
  O(N log N) worst case. Floyd's Bottom-Up guarantees Theta(N) in ALL cases,\r
  including worst-case ascending arrays!\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,ge=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct {\r
    long long swaps;\r
    long long comparisons;\r
} BuildMetrics;\r
\r
static void swap_int(int *a, int *b) {\r
    int tmp = *a;\r
    *a = *b;\r
    *b = tmp;\r
}\r
\r
/*\r
 * Bottom-up sift-down (heapify-down) for a 0-based Max-Heap.\r
 * Restores the max-heap invariant for subtree rooted at index \`i\`.\r
 */\r
static void sift_down(int *arr, int n, int i, BuildMetrics *metrics) {\r
    while (1) {\r
        int left = 2 * i + 1;\r
        int right = 2 * i + 2;\r
        int largest = i;\r
\r
        if (left < n) {\r
            metrics->comparisons++;\r
            if (arr[left] > arr[largest]) {\r
                largest = left;\r
            }\r
        }\r
\r
        if (right < n) {\r
            metrics->comparisons++;\r
            if (arr[right] > arr[largest]) {\r
                largest = right;\r
            }\r
        }\r
\r
        if (largest == i) {\r
            break;\r
        }\r
\r
        swap_int(&arr[i], &arr[largest]);\r
        metrics->swaps++;\r
        i = largest;\r
    }\r
}\r
\r
/*\r
 * Floyd's Bottom-Up O(n) Build-Heap:\r
 * Leaves reside at indices [n/2 .. n-1] and already satisfy the heap property\r
 * (height = 0). We sift down only internal nodes from (n/2 - 1) down to 0.\r
 */\r
static void build_heap_bottom_up(int *arr, int n, BuildMetrics *metrics) {\r
    int i;\r
    metrics->swaps = 0;\r
    metrics->comparisons = 0;\r
\r
    if (arr == NULL || n <= 1) {\r
        return;\r
    }\r
\r
    for (i = (n / 2) - 1; i >= 0; i--) {\r
        sift_down(arr, n, i, metrics);\r
    }\r
}\r
\r
/*\r
 * Naive Top-Down O(n log n) Build-Heap via repeated sift-up insertions:\r
 * Included as a baseline benchmark against Floyd's O(n) algorithm.\r
 */\r
static void build_heap_top_down(int *arr, int n, BuildMetrics *metrics) {\r
    int k;\r
    metrics->swaps = 0;\r
    metrics->comparisons = 0;\r
\r
    if (arr == NULL || n <= 1) {\r
        return;\r
    }\r
\r
    for (k = 1; k < n; k++) {\r
        int curr = k;\r
        while (curr > 0) {\r
            int parent = (curr - 1) / 2;\r
            metrics->comparisons++;\r
            if (arr[curr] > arr[parent]) {\r
                swap_int(&arr[curr], &arr[parent]);\r
                metrics->swaps++;\r
                curr = parent;\r
            } else {\r
                break;\r
            }\r
        }\r
    }\r
}\r
\r
static int verify_max_heap(const int *arr, int n) {\r
    int i;\r
    for (i = 0; i <= (n / 2) - 1; i++) {\r
        int left = 2 * i + 1;\r
        int right = 2 * i + 2;\r
        if (left < n && arr[i] < arr[left]) {\r
            return 0;\r
        }\r
        if (right < n && arr[i] < arr[right]) {\r
            return 0;\r
        }\r
    }\r
    return 1;\r
}\r
\r
static void print_array(const char *label, const int *arr, int n) {\r
    int i;\r
    printf("%s [", label);\r
    for (i = 0; i < n; i++) {\r
        printf("%d%s", arr[i], (i + 1 < n) ? ", " : "");\r
    }\r
    printf("]\\n");\r
}\r
\r
int main(void) {\r
    int sample_n = 15;\r
    int *sample_bu = NULL;\r
    int *sample_td = NULL;\r
    int sizes[] = {15, 31, 63, 255, 1023, 4095, 16383};\r
    int num_sizes = (int)(sizeof(sizes) / sizeof(sizes[0]));\r
    int s_idx;\r
    int i;\r
    BuildMetrics bu_metrics;\r
    BuildMetrics td_metrics;\r
\r
    printf("=== Floyd's Bottom-Up O(n) Build-Heap Demo ===\\n");\r
    printf("Worst-case input: strictly ascending array [1, 2, ..., N]\\n\\n");\r
\r
    sample_bu = (int *)malloc((size_t)sample_n * sizeof(*sample_bu));\r
    sample_td = (int *)malloc((size_t)sample_n * sizeof(*sample_td));\r
    if (sample_bu == NULL || sample_td == NULL) {\r
        fprintf(stderr, "Memory allocation failed.\\n");\r
        free(sample_bu);\r
        free(sample_td);\r
        return 1;\r
    }\r
\r
    for (i = 0; i < sample_n; i++) {\r
        sample_bu[i] = i + 1;\r
        sample_td[i] = i + 1;\r
    }\r
\r
    print_array("Initial unsorted (N=15):", sample_bu, sample_n);\r
    build_heap_bottom_up(sample_bu, sample_n, &bu_metrics);\r
    build_heap_top_down(sample_td, sample_n, &td_metrics);\r
\r
    print_array("Bottom-Up Max-Heap:     ", sample_bu, sample_n);\r
    printf("Valid Max-Heap? %s\\n", verify_max_heap(sample_bu, sample_n) ? "YES" : "NO");\r
    printf("N=15 Bottom-Up -> Swaps: %lld, Comparisons: %lld (Leaves skipped: %d)\\n",\r
           bu_metrics.swaps, bu_metrics.comparisons, sample_n - (sample_n / 2));\r
    printf("N=15 Top-Down  -> Swaps: %lld, Comparisons: %lld\\n\\n",\r
           td_metrics.swaps, td_metrics.comparisons);\r
\r
    free(sample_bu);\r
    sample_bu = NULL;\r
    free(sample_td);\r
    sample_td = NULL;\r
\r
    printf("%-8s | %-12s | %-11s | %-13s | %-12s | %-11s\\n",\r
           "N", "BU Swaps", "BU Swaps/N", "BU Comps/N", "TD Swaps", "TD Swaps/N");\r
    printf("---------+--------------+-------------+---------------+--------------+------------\\n");\r
\r
    for (s_idx = 0; s_idx < num_sizes; s_idx++) {\r
        int n = sizes[s_idx];\r
        int *arr_bu = (int *)malloc((size_t)n * sizeof(*arr_bu));\r
        int *arr_td = (int *)malloc((size_t)n * sizeof(*arr_td));\r
\r
        if (arr_bu == NULL || arr_td == NULL) {\r
            fprintf(stderr, "Memory allocation failed for N=%d.\\n", n);\r
            free(arr_bu);\r
            free(arr_td);\r
            return 1;\r
        }\r
\r
        for (i = 0; i < n; i++) {\r
            arr_bu[i] = i + 1;\r
            arr_td[i] = i + 1;\r
        }\r
\r
        build_heap_bottom_up(arr_bu, n, &bu_metrics);\r
        build_heap_top_down(arr_td, n, &td_metrics);\r
\r
        if (!verify_max_heap(arr_bu, n) || !verify_max_heap(arr_td, n)) {\r
            fprintf(stderr, "Heap invariant verification failed for N=%d!\\n", n);\r
            free(arr_bu);\r
            free(arr_td);\r
            return 1;\r
        }\r
\r
        printf("%-8d | %-12lld | %-11.4f | %-13.4f | %-12lld | %-11.4f\\n",\r
               n,\r
               bu_metrics.swaps,\r
               (double)bu_metrics.swaps / (double)n,\r
               (double)bu_metrics.comparisons / (double)n,\r
               td_metrics.swaps,\r
               (double)td_metrics.swaps / (double)n);\r
\r
        free(arr_bu);\r
        arr_bu = NULL;\r
        free(arr_td);\r
        arr_td = NULL;\r
    }\r
\r
    printf("\\nNotice: Bottom-Up Swaps/N stays <= 1.0 (and Comps/N <= 2.0) -> O(N)!\\n");\r
    printf("        Top-Down Swaps/N grows linearly with log2(N)       -> O(N log N)!\\n");\r
    return 0;\r
}\r
`,ce={worst15:{label:"Worst-Case Ascending (N = 15)",data:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]},small7:{label:"Classic Dry-Run (N = 7)",data:[1,2,3,4,5,6,7]},mixed11:{label:"Incomplete Tree (N = 11)",data:[14,29,7,42,18,53,9,61,33,25,70]}};function he(i,a){let n=0,r=i;for(;2*r+1<a;)r=2*r+1,n+=1;return n}function Be(i){const a=[...i];let n=0,r=0;for(let x=1;x<a.length;x++){let t=x;for(;t>0;){const c=Math.floor((t-1)/2);if(r+=1,a[t]>a[c]){const f=a[t];a[t]=a[c],a[c]=f,n+=1,t=c}else break}}return{swaps:n,comparisons:r}}function Re(i){const a=i.length,n=[...i],r=Math.floor(a/2)-1,x=a>0?Math.floor(Math.log2(a)):0,t=()=>{const b={};for(let k=0;k<=x;k++)b[k]={nodes:0,swaps:0,comparisons:0,maxBudget:0};for(let k=0;k<a;k++){const v=he(k,a);b[v].nodes+=1,b[v].maxBudget+=v}return b},c=b=>{const k={};return Object.keys(b).forEach(v=>{k[v]={...b[v]}}),k},f=t(),N=new Set;for(let b=Math.floor(a/2);b<a;b++)N.add(b);let I=0,u=0;const L=[];L.push({array:[...n],phase:"skip-leaves",rootStart:null,activeIdx:null,compareIndices:[],swappedPair:null,settledIndices:Array.from(N),totalSwaps:I,totalComparisons:u,levelWork:c(f),message:a<=1?`Array size N = ${a}. Trivially a valid Max-Heap with 0 swaps.`:`Skipping ${a-Math.floor(a/2)} leaves at indices [${Math.floor(a/2)}..${a-1}] (height 0 → 0 swaps). Starting backward sweep at i = floor(${a}/2) - 1 = ${r}.`});for(let b=r;b>=0;b--){const k=he(b,a);let v=b;for(L.push({array:[...n],phase:"select-node",rootStart:b,activeIdx:v,compareIndices:[],swappedPair:null,settledIndices:Array.from(N),totalSwaps:I,totalComparisons:u,levelWork:c(f),message:`Backward loop selects i = ${b} (value ${n[b]}, height h = ${k}). Its left & right subtrees are already valid Max-Heaps.`});;){const O=2*v+1,S=2*v+2;let A=v;const l=[];if(O<a&&(l.push(O),u+=1,f[k].comparisons+=1,n[O]>n[A]&&(A=O)),S<a&&(l.push(S),u+=1,f[k].comparisons+=1,n[S]>n[A]&&(A=S)),A===v){N.add(b),L.push({array:[...n],phase:"settled",rootStart:b,activeIdx:v,compareIndices:l,swappedPair:null,settledIndices:Array.from(N),totalSwaps:I,totalComparisons:u,levelWork:c(f),message:l.length===0?`Index ${v} has no children; subtree at i = ${b} is a valid Max-Heap.`:`Node[${v}] = ${n[v]} is already ≥ its children (${l.map(R=>`idx ${R}:${n[R]}`).join(", ")}). Subtree rooted at ${b} is now heapified!`});break}const C=n[v],P=n[A];if(n[v]=P,n[A]=C,I+=1,f[k].swaps+=1,L.push({array:[...n],phase:"swap",rootStart:b,activeIdx:A,compareIndices:l,swappedPair:[v,A],settledIndices:Array.from(N),totalSwaps:I,totalComparisons:u,levelWork:c(f),message:`Swapped index ${v} (${C}) with larger child index ${A} (${P}). Element ${C} sifts down to index ${A}.`}),v=A,2*v+1>=a){N.add(b),L.push({array:[...n],phase:"settled",rootStart:b,activeIdx:v,compareIndices:[],swappedPair:null,settledIndices:Array.from(N),totalSwaps:I,totalComparisons:u,levelWork:c(f),message:`Element ${n[v]} reached leaf index ${v}. Subtree rooted at i = ${b} is now a valid Max-Heap!`});break}}}return L.push({array:[...n],phase:"complete",rootStart:null,activeIdx:0,compareIndices:[],swappedPair:null,settledIndices:Array.from({length:a},(b,k)=>k),totalSwaps:I,totalComparisons:u,levelWork:c(f),message:`Floyd's Build-Heap complete! Valid Max-Heap built in ${I} swaps (≤ N = ${a}) and ${u} comparisons (≤ 2N = ${2*a}).`}),L}function De(i){const r=i>0?Math.floor(Math.log2(i)):0,x=34,c=Math.max(270-x-32,1);return Array.from({length:i},(f,N)=>{const I=Math.floor(Math.log2(N+1)),u=Math.pow(2,I)-1,L=N-u,b=Math.pow(2,I),k=(L+.5)/b*720+20,v=r===0?270/2:x+I/r*c;return{x:k,y:v,level:I}})}function Ue(){const i=j.useRef([]),[a,n]=j.useState(ce.worst15.data),[r,x]=j.useState("worst15"),[t,c]=j.useState(""),[f,N]=j.useState(""),[I,u]=j.useState(0),[L,b]=j.useState(!1),k=j.useMemo(()=>Re(a),[a]),v=j.useMemo(()=>Be(a),[a]),O=j.useMemo(()=>De(a.length),[a.length]),S=k[Math.min(I,k.length-1)],A=a.length,l=Math.floor(A/2);j.useEffect(()=>{const g=new IntersectionObserver(y=>{y.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(y=>{y&&g.observe(y)}),()=>g.disconnect()},[]),j.useEffect(()=>{if(!L)return;if(I>=k.length-1){b(!1);return}const g=setTimeout(()=>{u(y=>Math.min(y+1,k.length-1))},850);return()=>clearTimeout(g)},[L,I,k.length]);const C=g=>{g&&!i.current.includes(g)&&i.current.push(g)},P=g=>{b(!1),x(g),n([...ce[g].data]),u(0),N("")},R=()=>{b(!1),x("custom");const y=Array.from({length:15},()=>Math.floor(Math.random()*90)+10);n(y),u(0),N("")},_=()=>{const g=t.split(/[\s,]+/).map(s=>s.trim()).filter(Boolean);if(g.length===0){N("Enter 2 to 15 integers separated by commas or spaces.");return}if(g.length>15){N("Please enter at most 15 numbers so the tree stays clear on screen.");return}const y=g.map(s=>Number(s));if(y.some(s=>!Number.isInteger(s))){N("Only valid integers are allowed (for example: 4, 10, 3, 5, 1, 8, 12).");return}b(!1),x("custom"),n(y),u(0),N("")},z=()=>{b(!1),u(g=>Math.min(g+1,k.length-1))},D=()=>{b(!1),u(g=>Math.max(g-1,0))},F=()=>{b(!1);for(let g=I+1;g<k.length;g++)if(k[g].phase==="select-node"||k[g].phase==="complete"){u(g);return}u(k.length-1)},h=()=>{b(!1),u(0)},o=Object.keys(S.levelWork).map(Number).sort((g,y)=>y-g),m=A>0?(S.totalSwaps/A).toFixed(2):"0.00",H=A>0?(S.totalComparisons/A).toFixed(2):"0.00";return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 2"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Linear Time Build-Heap Algorithm: Mathematical summation proof of O(n) bottom-up heap construction"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why turning an unsorted array of ",e.jsx("span",{className:"font-mono text-cyan-300",children:"N"})," items into a Binary Heap takes strictly ",e.jsx("span",{className:"font-mono text-emerald-300",children:"Θ(N)"})," time with Floyd's bottom-up ",e.jsx("span",{className:"font-mono text-sky-300",children:"siftDown"})," instead of ",e.jsx("span",{className:"font-mono text-amber-300",children:"O(N log N)"}),"."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-202"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Why Bottom-Up Beats Top-Down"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/75 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🏢"})," Plain-English Analogy: Fixing an Office Hierarchy from the Bottom Up"]}),e.jsx("p",{children:"Imagine a 15-person software office where everyone has been seated at random desks, and you must promote the strongest performer to the top so every manager outperforms both direct reports."}),e.jsxs("p",{children:["If you build ",e.jsx("strong",{className:"text-amber-300",children:"Top-Down"})," (hiring one person at a time and letting them climb upward), the 8 junior interns hired last sit at the bottom floor. If the best engineers happen to arrive late, each of those 8 people may climb all the way up 3 flights of stairs to the CEO's chair!"]}),e.jsxs("p",{children:["If you build ",e.jsx("strong",{className:"text-cyan-300",children:"Bottom-Up"})," (Floyd's method), you ",e.jsx("strong",{className:"text-emerald-300",children:"skip all 8 interns completely"}),"—nobody reports to them, so they already satisfy the rule with zero work! Then 4 team leads look down at most 1 floor; 2 senior managers look down at most 2 floors; and only 1 director at the very top ever walks all 3 floors. The crowd at the bottom barely moves, and the few who can move far are rare!"]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, wait a second! In Floyd's loop we still call ",e.jsx("code",{className:"text-cyan-300",children:"siftDown"})," about N/2 times, and ",e.jsx("code",{className:"text-cyan-300",children:"siftDown"})," itself is O(log N). Why isn't N/2 × log N equal to O(N log N)?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Great question, Swadeep! Saying every call costs log N is an overly loose worst-case bound. Only the single root node sits at height log N. Half of all nodes are leaves at height 0, a quarter are at height 1, and an eighth are at height 2.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“Oh! So when we use ",e.jsx("code",{className:"text-emerald-300",children:"siftDown"}),", a node's maximum swaps depend on its ",e.jsx("strong",{children:"height"})," (edges below it), not its ",e.jsx("strong",{children:"depth"})," (edges above it)!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“And when we sum (N / 2^(h+1)) × h across all heights h = 1, 2, 3..., the infinite series ∑ h / 2^h converges to exactly 2, leaving total swaps bounded by N and comparisons bounded by 2N!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-400",children:"Debangshu:"})," ",e.jsxs("em",{children:["“So in C, we just run ",e.jsx("code",{className:"text-cyan-300",children:"for (int i = n / 2 - 1; i >= 0; i--)"}),". Wait—what if someone accidentally makes ",e.jsx("code",{className:"text-amber-300",children:"i"})," an unsigned ",e.jsx("code",{className:"text-amber-300",children:"size_t"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Then ",e.jsx("code",{className:"text-amber-300",children:"i--"})," at 0 wraps around to ",e.jsx("code",{className:"text-amber-300",children:"SIZE_MAX"})," and triggers an infinite loop! Always use a signed counter or guard ",e.jsx("code",{className:"text-emerald-300",children:"n <= 1"})," first.”"]})]})]})]})]})]})}),e.jsx("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Bottom-Up Floyd Build-Heap Stepper (Max-Heap)"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Skips leaves i ≥ ⌊N/2⌋, sweeps backward from i = ⌊N/2⌋ - 1 → 0, and tracks work per height h"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["N = ",e.jsx("strong",{className:"text-white",children:A})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Leaves Skipped: ",e.jsx("strong",{className:"text-white",children:A-l})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Step: ",e.jsxs("strong",{className:"text-white",children:[I+1,"/",k.length]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[Object.entries(ce).map(([g,y])=>e.jsx("button",{onClick:()=>P(g),className:`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${r===g?"bg-cyan-500/20 border-cyan-400 text-cyan-200":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:y.label},g)),e.jsx("button",{onClick:R,className:"px-3 py-1.5 rounded-lg text-xs font-semibold border bg-slate-950 border-slate-800 text-amber-300 hover:border-amber-500/50 transition-all",children:"🎲 Random (N = 15)"}),e.jsxs("div",{className:"flex items-center gap-2 ml-auto",children:[e.jsx("input",{type:"text",value:t,onChange:g=>c(g.target.value),placeholder:"e.g. 3, 9, 2, 1, 4, 8, 7",className:"bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-cyan-200 focus:outline-none focus:border-cyan-500 font-mono w-48 sm:w-56"}),e.jsx("button",{onClick:_,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all",children:"Load Array"})]})]}),f&&e.jsxs("div",{className:"text-xs font-mono text-amber-300 bg-amber-950/40 border border-amber-500/30 rounded-lg px-3 py-2",children:["⚠️ ",f]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("button",{onClick:D,disabled:I===0,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition-all border border-slate-700",children:"⏮ Prev"}),e.jsx("button",{onClick:()=>b(g=>!g),className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md",children:L?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:z,disabled:I>=k.length-1,className:"px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"Micro-Step ⏭"}),e.jsx("button",{onClick:F,disabled:I>=k.length-1,className:"px-3.5 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"Next i (i--) ⤵"}),e.jsx("button",{onClick:()=>{b(!1),u(k.length-1)},disabled:I>=k.length-1,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-amber-300 font-semibold text-xs sm:text-sm transition-all border border-slate-700",children:"Finish All"}),e.jsx("button",{onClick:h,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"text-base leading-none mt-0.5",children:"ℹ️"}),e.jsx("span",{children:S.message})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono",children:[e.jsxs("span",{className:"text-slate-400 uppercase tracking-wider font-semibold",children:["Heap Tree View (Leaves at i ≥ ",l," skipped automatically)"]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1 text-cyan-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," Active Sift Node"]}),e.jsxs("span",{className:"flex items-center gap-1 text-amber-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," Swapped / Compared"]}),e.jsxs("span",{className:"flex items-center gap-1 text-emerald-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"})," Valid Subtree / Skipped Leaf"]})]})]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 760 270",className:"w-full min-w-[540px] h-auto select-none",role:"img","aria-label":"Floyd Bottom-Up Build-Heap Tree Visualization",children:[S.array.map((g,y)=>{if(y===0)return null;const s=Math.floor((y-1)/2),q=O[s],d=O[y],p=S.swappedPair&&(S.swappedPair[0]===s&&S.swappedPair[1]===y||S.swappedPair[1]===s&&S.swappedPair[0]===y);return e.jsx("line",{x1:q.x,y1:q.y,x2:d.x,y2:d.y,stroke:p?"#f59e0b":"#334155",strokeWidth:p?3:1.75},`edge-${s}-${y}`)}),S.array.map((g,y)=>{const{x:s,y:q}=O[y],d=y>=l,p=S.activeIdx===y,w=S.swappedPair&&(S.swappedPair[0]===y||S.swappedPair[1]===y),T=S.compareIndices.includes(y),M=S.settledIndices.includes(y),E=he(y,A);let $="#0f172a",U="#475569",B="#e2e8f0";return M&&($="#064e3b",U="#10b981",B="#d1fae5"),T&&($="#451a03",U="#f59e0b",B="#fef3c7"),w&&($="#78350f",U="#fbbf24",B="#ffffff"),p&&($="#164e63",U="#22d3ee",B="#ffffff"),e.jsxs("g",{children:[e.jsx("circle",{cx:s,cy:q,r:18,fill:$,stroke:U,strokeWidth:p||w?3:2}),e.jsx("text",{x:s,y:q+4,textAnchor:"middle",fill:B,fontSize:"12",fontWeight:"700",fontFamily:"monospace",children:g}),e.jsxs("text",{x:s,y:q+29,textAnchor:"middle",fill:d?"#34d399":"#94a3b8",fontSize:"9",fontFamily:"monospace",children:["[",y,"] h=",E]})]},`node-${y}`)})]})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono",children:[e.jsxs("span",{children:["1D Contiguous Array: ",e.jsxs("strong",{className:"text-sky-300",children:["[0 .. ",Math.max(l-1,0),"] Internal"]})," |"," ",e.jsxs("strong",{className:"text-emerald-400",children:["[",l," .. ",A-1,"] Skipped Leaves"]})]}),e.jsxs("span",{children:["Current sweep pointer:"," ",e.jsx("strong",{className:"text-cyan-300",children:S.rootStart!==null?`i = ${S.rootStart}`:S.phase==="complete"?"Done":"Pre-loop"})]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:S.array.map((g,y)=>{const s=y>=l,q=S.activeIdx===y,d=S.swappedPair&&(S.swappedPair[0]===y||S.swappedPair[1]===y),p=S.compareIndices.includes(y);let w="bg-slate-950 border-slate-800 text-slate-300";return s&&(w="bg-emerald-950/35 border-emerald-700/50 text-emerald-200"),p&&(w="bg-amber-950/50 border-amber-500 text-amber-200"),d&&(w="bg-amber-900/60 border-amber-400 text-white scale-105"),q&&(w="bg-cyan-950 border-cyan-400 text-white scale-105 shadow-md shadow-cyan-950"),e.jsxs("div",{className:`min-w-[52px] flex-1 rounded-lg border p-1.5 text-center transition-all duration-200 ${w}`,children:[e.jsxs("div",{className:"text-[9px] font-mono text-slate-400",children:["[",y,"] ",s?"L":"I"]}),e.jsx("div",{className:"text-sm font-bold font-mono",children:g})]},`arr-${y}`)})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"lg:col-span-2 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-sm font-bold text-sky-300 font-mono uppercase tracking-wider",children:"Live Work Per Tree Height h (Proof Table)"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"∑ (nodes at h) × h ≤ N"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-1.5 pr-3",children:"Height h"}),e.jsx("th",{className:"py-1.5 pr-3",children:"Nodes"}),e.jsx("th",{className:"py-1.5 pr-3",children:"Max Swaps (nodes × h)"}),e.jsx("th",{className:"py-1.5 pr-3",children:"Actual Swaps"}),e.jsx("th",{className:"py-1.5",children:"Actual Comps"})]})}),e.jsx("tbody",{children:o.map(g=>{const y=S.levelWork[g];return e.jsxs("tr",{className:"border-b border-slate-900 text-slate-200",children:[e.jsx("td",{className:"py-1.5 pr-3",children:e.jsxs("span",{className:g===0?"text-emerald-400 font-bold":"text-cyan-300 font-bold",children:["h = ",g," ",g===0?"(Leaves)":""]})}),e.jsx("td",{className:"py-1.5 pr-3",children:y.nodes}),e.jsxs("td",{className:"py-1.5 pr-3 text-slate-400",children:[y.nodes," × ",g," = ",e.jsx("span",{className:"text-sky-300",children:y.maxBudget})]}),e.jsx("td",{className:"py-1.5 pr-3 text-amber-300 font-bold",children:y.swaps}),e.jsx("td",{className:"py-1.5 text-cyan-300",children:y.comparisons})]},`lvl-${g}`)})})]})})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-300 font-mono uppercase tracking-wider",children:"O(N) Bound Meter"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Comparing Bottom-Up vs Top-Down on this exact array:"})]}),e.jsxs("div",{className:"space-y-2.5 text-xs font-mono",children:[e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-300",children:"Bottom-Up Swaps:"}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[S.totalSwaps," (",m,"×N ≤ 1.00×N)"]})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-300",children:"Bottom-Up Comps:"}),e.jsxs("span",{className:"text-cyan-300 font-bold",children:[S.totalComparisons," (",H,"×N ≤ 2.00×N)"]})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-amber-950/30 border border-amber-500/30 flex justify-between items-center",children:[e.jsx("span",{className:"text-amber-200",children:"Top-Down Swaps:"}),e.jsxs("span",{className:"text-amber-400 font-bold",children:[v.swaps," swaps (O(N log N))"]})]})]}),e.jsxs("p",{className:"text-[11px] text-slate-400 leading-relaxed",children:["Notice how ",e.jsx("strong",{className:"text-emerald-300",children:"Total Swaps"})," never exceeds ",e.jsx("strong",{className:"text-white",children:"N"})," (in fact ≤ N - popcount(N)), proving linear ",e.jsx("strong",{className:"text-cyan-300",children:"O(N)"})," work!"]})]})]})]})}),e.jsx("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Step-by-Step Mathematical Summation Proof of O(N)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-cyan-400 uppercase font-bold",children:"Step 1 · Count Nodes at Height h"}),e.jsxs("p",{className:"leading-relaxed",children:["Define ",e.jsx("strong",{children:"height h"})," of a node as the longest downward path from that node to a leaf (so leaves have ",e.jsx("code",{className:"text-emerald-300",children:"h = 0"}),", and the root has ",e.jsx("code",{className:"text-cyan-300",children:"h = ⌊log₂ N⌋"}),"). In an N-element heap, the number of nodes at height ",e.jsx("code",{className:"text-cyan-300",children:"h"})," is at most:"]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-cyan-300 text-center",children:"count(h) ≤ ⌈ N / 2^(h + 1) ⌉"})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-sky-400 uppercase font-bold",children:"Step 2 · Bound Work per Node"}),e.jsxs("p",{className:"leading-relaxed",children:["When ",e.jsx("code",{className:"text-sky-300",children:"siftDown"})," starts at height ",e.jsx("code",{className:"text-cyan-300",children:"h"}),", it moves downward at most ",e.jsx("code",{className:"text-cyan-300",children:"h"})," edges. Each step performs at most 1 swap and 2 child comparisons:"]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-sky-300 text-center",children:"Swaps(node at h) ≤ h  |  Comparisons ≤ 2h"})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-emerald-400 uppercase font-bold",children:"Step 3 · Sum Across All Heights"}),e.jsxs("p",{className:"leading-relaxed",children:["Skipping leaves (",e.jsx("code",{className:"text-emerald-300",children:"h = 0"}),"), total swaps ",e.jsx("code",{className:"text-emerald-300",children:"S(N)"})," satisfy:"]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"S(N) ≤ ∑_(h=1 to ⌊log₂ N⌋) (N / 2^(h+1)) · h"}),e.jsx("div",{children:"     = (N / 2) · ∑_(h=1 to ⌊log₂ N⌋) (h / 2^h)"}),e.jsx("div",{children:"     < (N / 2) · ∑_(h=1 to ∞) (h / 2^h)"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-amber-400 uppercase font-bold",children:"Step 4 · Shifting Trick (No Calculus Needed!)"}),e.jsxs("p",{className:"leading-relaxed",children:["Let ",e.jsx("code",{className:"text-amber-300",children:"G = 1/2 + 2/4 + 3/8 + 4/16 + ..."}),". Double it and subtract:"]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"2G = 1 + 2/2 + 3/4 + 4/8 + ..."}),e.jsx("div",{children:"2G - G = 1 + 1/2 + 1/4 + 1/8 + ... = 2"}),e.jsx("div",{className:"text-emerald-300 font-bold",children:"⇒ S(N) ≤ (N / 2) × 2 = N swaps (≤ 2N comps) ⇒ Θ(N)!"})]})]})]})]})}),e.jsxs("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Corner Cases & Complexity Summary"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Leaf-Skipping Invariant"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["For 0-based indexing, any index ",e.jsx("code",{className:"text-cyan-300",children:"i ≥ ⌊N/2⌋"})," has left child ",e.jsx("code",{className:"text-cyan-300",children:"2i + 1 ≥ N"}),". With zero children, all leaves are already valid 1-node heaps."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["0-based last internal node: ",e.jsx("code",{className:"text-slate-200",children:"(N / 2) - 1"}),"."]}),e.jsxs("li",{children:["1-based last internal node: ",e.jsx("code",{className:"text-slate-200",children:"N / 2"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Why Backward Order Is Mandatory"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("code",{className:"text-sky-300",children:"siftDown(i)"})," assumes both child subtrees at ",e.jsx("code",{className:"text-sky-300",children:"2i + 1"})," and ",e.jsx("code",{className:"text-sky-300",children:"2i + 2"})," are already valid heaps. Running the loop forward from ",e.jsx("code",{className:"text-amber-300",children:"0"})," violates that precondition."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Small subtrees stabilize first near the bottom."}),e.jsx("li",{children:"Contiguous array layout keeps sibling reads in the same L1 cache line."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," C Corner Cases & Defensive Guards"]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Unsigned Loop Underflow:"})," Never write ",e.jsx("code",{className:"text-amber-200",children:"for (size_t i = n/2 - 1; i >= 0; i--)"}),"—when ",e.jsx("code",{className:"text-amber-200",children:"i == 0"}),", ",e.jsx("code",{className:"text-amber-200",children:"i--"})," wraps to ",e.jsx("code",{className:"text-amber-200",children:"SIZE_MAX"}),"!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Empty / Single Element:"})," Always guard ",e.jsx("code",{className:"text-cyan-300",children:"if (arr == NULL || n <= 1) return;"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Signed Overflow:"})," For huge arrays near ",e.jsx("code",{className:"text-slate-200",children:"INT_MAX / 2"}),", ",e.jsx("code",{className:"text-slate-200",children:"2 * i + 1"})," overflows signed ",e.jsx("code",{className:"text-slate-200",children:"int"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Complexity Comparison Summary"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-1.5 pr-2",children:"Algorithm"}),e.jsx("th",{className:"py-1.5 pr-2",children:"Worst Time"}),e.jsx("th",{className:"py-1.5",children:"Aux Space"})]})}),e.jsxs("tbody",{className:"text-slate-200",children:[e.jsxs("tr",{className:"border-b border-slate-800/60",children:[e.jsx("td",{className:"py-1.5 pr-2 text-amber-300",children:"Top-Down (N inserts)"}),e.jsx("td",{className:"py-1.5 pr-2",children:"Θ(N log N)"}),e.jsx("td",{className:"py-1.5",children:"O(1)"})]}),e.jsxs("tr",{className:"border-b border-slate-800/60",children:[e.jsx("td",{className:"py-1.5 pr-2 text-emerald-300 font-bold",children:"Floyd Bottom-Up"}),e.jsx("td",{className:"py-1.5 pr-2 text-emerald-300 font-bold",children:"Θ(N)"}),e.jsx("td",{className:"py-1.5 text-emerald-300",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-1.5 pr-2 text-sky-300",children:"Full Heapsort"}),e.jsx("td",{className:"py-1.5 pr-2",children:"Θ(N log N)"}),e.jsx("td",{className:"py-1.5",children:"O(1)"})]})]})]})}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Exact worst-case swaps for Floyd's algorithm: ",e.jsx("code",{className:"text-emerald-300",children:"N - popcount(N)"}),"."]})]})]})]}),e.jsxs("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Benchmark: Bottom-Up O(N) vs Top-Down O(N log N)"]}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Compiles cleanly with ",e.jsx("code",{className:"text-cyan-300",children:"gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror"}),". Measures actual swaps/N and comparisons/N on worst-case ascending arrays up to N = 16,383."]}),e.jsx(te,{code:ge,initialCode:ge,title:"build_heap_on_demo.c"})]}),e.jsx("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{title:"Topic 2 Mastery Check (25 Exam & Interview Questions)",subtitle:"Test your grasp of Floyd's O(N) Build-Heap summation proof, height vs depth, and C edge cases",questions:_e})}),e.jsx("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{content:ze,title:"DSA Topic 2 Note: Linear Time Build-Heap Algorithm (Floyd's O(n) Proof)"})}),e.jsx("section",{ref:C,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Linear Time Build-Heap Algorithm (Floyd's O(n) Proof)",note:"Whenever you see a loop of N/2 calls to an O(log N) helper, never assume O(N log N) blindly—check how much work happens at each tree height. In Floyd's Build-Heap, the leaves do zero work and the root is alone at the top, collapsing the sum to linear O(N)!"})})]})]})}const rt=Object.freeze(Object.defineProperty({__proto__:null,default:Ue},Symbol.toStringTag,{value:"Module"})),$e=[{id:1,level:"basic",question:"How does a Priority Queue differ from a standard FIFO Queue in data structure behavior?",options:["It always dequeues the element with the highest (or lowest) priority rather than the oldest element","It only permits insertion and deletion from the same end like a stack","It requires all elements to be sorted in RAM at all times","It restricts stored elements to 8-bit unsigned integers"],answer:"It always dequeues the element with the highest (or lowest) priority rather than the oldest element",explanation:"Unlike a FIFO queue where arrival order strictly dictates service order, a Priority Queue always serves the item with the most urgent priority key first, just like an Emergency Room triage desk."},{id:2,level:"basic",question:"Why is a binary heap backed by a dynamic array preferred over an unsorted array or sorted array for a Priority Queue?",options:["It achieves O(log N) amortized enqueue, O(log N) dequeue, and O(1) peek instead of O(N) on one of the operations","It guarantees O(1) worst-case time for both enqueue and dequeue","It removes the need for any comparison function","It eliminates the need to track the current number of elements"],answer:"It achieves O(log N) amortized enqueue, O(log N) dequeue, and O(1) peek instead of O(N) on one of the operations",explanation:"An unsorted array suffers O(N) dequeue scans, while a sorted array suffers O(N) element shifts on enqueue. A binary heap balances both operations at O(log N) while keeping peek at O(1)."},{id:3,level:"basic",question:"In the generic C struct `PriorityQueue`, what is the purpose of the `void **data` member?",options:["It points to a dynamically allocated array of generic `void *` pointers, each pointing to a caller-supplied item","It stores a doubly linked list of heap nodes in reverse order","It holds a 2D matrix of integer priorities with fixed rows","It points to the read-only code segment of the comparator function"],answer:"It points to a dynamically allocated array of generic `void *` pointers, each pointing to a caller-supplied item",explanation:"Because `data` has type `void **`, `data[i]` is a `void *` that can reference any struct (ER patient, graph edge, OS task, or Huffman node) without rewriting the heap logic."},{id:4,level:"basic",question:"What role does the comparator function pointer `int (*cmp)(const void *a, const void *b)` play inside a generic Priority Queue?",options:["It decouples ordering policy from heap mechanics so the same code supports Max-PQ, Min-PQ, and custom structs","It allocates extra heap memory whenever the array becomes full","It converts floating-point priorities into strings before printing","It automatically frees deallocated nodes after `dequeue`"],answer:"It decouples ordering policy from heap mechanics so the same code supports Max-PQ, Min-PQ, and custom structs",explanation:"By delegating priority comparison to `cmp`, flipping `cmp(a, b) > 0` switches between Max-Priority and Min-Priority or compares multi-field structs without touching sift-up or sift-down."},{id:5,level:"basic",question:"In a 0-indexed array heap, where is the highest-priority item always located after heap invariants are restored?",options:["At index 0 (`pq->data[0]`)","At index `pq->size - 1`","At index `pq->capacity / 2`","At index `(pq->size - 1) / 2`"],answer:"At index 0 (`pq->data[0]`)",explanation:"Both Max-Heaps and Min-Heaps keep the extreme-priority element at the tree root, which maps to `data[0]` in 0-based array representation, making `pq_peek()` an O(1) lookup."},{id:6,level:"basic",question:"What is the time complexity of `pq_peek(const PriorityQueue *pq)` on a non-empty binary heap priority queue?",options:["O(1)","O(log N)","O(N)","O(N log N)"],answer:"O(1)",explanation:"Peeking only checks `pq->size == 0` and reads `pq->data[0]` directly without modifying the heap or calling sift-down, so it executes in constant O(1) time."},{id:7,level:"moderate",question:"In `pq_create(size_t initial_cap, PQComparator cmp)`, what should happen if `cmp` is `NULL`?",options:["Return `NULL` immediately because the heap cannot compare items without a comparator","Proceed normally and sort items by raw memory address","Allocate `data` first and wait until the first `dequeue` to fail","Cast `initial_cap` to a function pointer as a fallback"],answer:"Return `NULL` immediately because the heap cannot compare items without a comparator",explanation:"Calling a `NULL` function pointer during sift-up or sift-down causes undefined behavior / segmentation fault. Validating `cmp != NULL` in `pq_create` prevents invalid queue creation."},{id:8,level:"moderate",question:"When `pq->size == pq->capacity` during `pq_enqueue`, why do we double `capacity` (`new_cap = pq->capacity * 2`) instead of increasing it by 1 slot?",options:["Doubling yields O(1) amortized resize cost per enqueue, whereas +1 growth causes O(N^2) total pointer copies over N insertions","C's `realloc()` function refuses to grow buffers by odd numbers","Doubling guarantees that `pq_dequeue` runs in O(1) time","Increasing by 1 corrupts the parent index formula `(i - 1) / 2`"],answer:"Doubling yields O(1) amortized resize cost per enqueue, whereas +1 growth causes O(N^2) total pointer copies over N insertions",explanation:"Geometric growth (2x) copies at most 1 + 2 + 4 + ... + N <= 2N pointers across N insertions, averaging O(1) copy work per insertion. Linear (+1) growth copies 1 + 2 + ... + N = O(N^2)."},{id:9,level:"moderate",question:"Why is writing `pq->data = realloc(pq->data, new_size);` directly considered a dangerous C bug?",options:["If `realloc` fails and returns `NULL`, overwriting `pq->data` loses the only pointer to the existing array, causing a memory leak","`realloc` always frees `pq->data` even when allocation fails","`realloc` cannot resize arrays of `void *` pointers","It automatically zeroes out `pq->size` on success"],answer:"If `realloc` fails and returns `NULL`, overwriting `pq->data` loses the only pointer to the existing array, causing a memory leak",explanation:"On failure, `realloc` returns `NULL` while leaving the original memory block intact. Capturing the result in a temporary `void **resized` preserves `pq->data` so the caller can recover or clean up safely."},{id:10,level:"moderate",question:"Which sequence of steps accurately describes `pq_enqueue` in a dynamic array binary heap?",options:["Ensure capacity (doubling if full), place item at `data[size]`, increment `size`, and sift up toward index 0 while better than parent","Place item at `data[0]`, shift all existing elements right by 1, and increment `size`","Insert item at `data[size]` and run sift-down from index `size - 1`","Append item at `data[size]` and run `qsort` over the whole array"],answer:"Ensure capacity (doubling if full), place item at `data[size]`, increment `size`, and sift up toward index 0 while better than parent",explanation:"Appending at the end preserves the complete binary tree shape, and sifting up restores the heap-order property along a single root-to-leaf path of length at most floor(log2 N)."},{id:11,level:"moderate",question:"In a 0-indexed binary heap, if a node is at index `i > 0`, what is the index of its parent?",options:["`(i - 1) / 2`","`i / 2`","`(i + 1) / 2`","`2 * i - 1`"],answer:"`(i - 1) / 2`",explanation:"In 0-based indexing, root 0 has children 1 and 2 (`(1-1)/2 = 0`, `(2-1)/2 = 0`), node 1 has children 3 and 4 (`(3-1)/2 = 1`, `(4-1)/2 = 1`), and generally `(i - 1) / 2` gives the parent."},{id:12,level:"moderate",question:"Which step happens immediately after saving `top = pq->data[0]` inside `pq_dequeue`?",options:["Copy `pq->data[--pq->size]` into `pq->data[0]` and sift down from index 0","Shift `pq->data[1 .. size-1]` left by one position","Set `pq->data[0] = NULL` and increment `pq->size`","Swap `pq->data[0]` with `pq->data[1]` only"],answer:"Copy `pq->data[--pq->size]` into `pq->data[0]` and sift down from index 0",explanation:"Replacing the removed root with the last leaf (`data[--size]`) preserves the complete binary tree structure in O(1), and sifting down restores heap order in O(log N)."},{id:13,level:"moderate",question:"During sift-down at index `i`, why must we check `right < pq->size` before calling `pq->cmp(pq->data[right], pq->data[left])`?",options:["A node with a valid left child (`2*i + 1 < size`) might have no right child (`2*i + 2 == size`), so reading `data[right]` without bounds checking reads out-of-bounds memory","Because `left` is always greater than `right` in C integer arithmetic","Because the right child is stored at index `2*i` instead of `2*i + 2`","To ensure `pq->capacity` is doubled before comparison"],answer:"A node with a valid left child (`2*i + 1 < size`) might have no right child (`2*i + 2 == size`), so reading `data[right]` without bounds checking reads out-of-bounds memory",explanation:"In a complete binary tree, the last internal node often has only a left child. Short-circuiting `right < pq->size` prevents dereferencing an uninitialized or out-of-bounds slot."},{id:14,level:"moderate",question:"What should `pq_dequeue` return when `pq == NULL` or `pq->size == 0`?",options:["`NULL` safely without modifying `pq->size` or accessing `pq->data[0]`","An uninitialized `void *` pointer from `pq->data[-1]`","The stale pointer previously stored at `pq->data[0]`","It should decrement `pq->size` to `-1` and return `pq->data[0]`"],answer:"`NULL` safely without modifying `pq->size` or accessing `pq->data[0]`",explanation:"Since `size` is an unsigned `size_t`, decrementing `0` wraps around to `SIZE_MAX`! Checking `pq == NULL || pq->size == 0` first is critical to prevent unsigned underflow and segfaults."},{id:15,level:"moderate",question:"Suppose `size_t` is used for `pq->size`. What catastrophic bug occurs if you forget `if (pq->size == 0) return NULL;` before executing `pq->data[--pq->size]`?",options:["Unsigned integer underflow wraps `pq->size` from `0` to `SIZE_MAX` (e.g., `18446744073709551615`), causing out-of-bounds memory access","The compiler automatically converts `size_t` to `float`","`pq->size` stops at `0` because `size_t` saturates at zero","`pq->capacity` resets to `0` automatically"],answer:"Unsigned integer underflow wraps `pq->size` from `0` to `SIZE_MAX` (e.g., `18446744073709551615`), causing out-of-bounds memory access",explanation:"Unlike signed integers, `size_t` is unsigned; decrementing `0` wraps modulo 2^64 (or 2^32), making `2*i + 1 < pq->size` true across huge garbage indices and triggering a crash."},{id:16,level:"basic",question:"In an ER Triage Priority Queue, two patients arrive with the exact same priority `8`: `#104` arrives before `#109`. How can the comparator guarantee FIFO tie-breaking?",options:["When priorities are equal, compare monotonic arrival `id`s and return `> 0` for the smaller `id`","Always return `0` from the comparator whenever priorities are equal","Double the queue capacity whenever two priorities match","Store both patients inside `pq->data[0]`"],answer:"When priorities are equal, compare monotonic arrival `id`s and return `> 0` for the smaller `id`",explanation:"A binary heap is not naturally stable on ties because swaps can reorder equal keys. Including a strictly increasing `id` (or timestamp) as a tie-breaker in `cmp` restores deterministic FIFO fairness."},{id:17,level:"advanced",question:"If an ER Priority Queue starts with `capacity = 2`, after how many total `enqueue` operations (with zero `dequeue`s) will `capacity` become `8`?",options:["On the 5th enqueue (size becomes 5, forcing capacity to double from 4 to 8)","On the 3rd enqueue","On the 4th enqueue","On the 8th enqueue"],answer:"On the 5th enqueue (size becomes 5, forcing capacity to double from 4 to 8)",explanation:"Enqueue 1 & 2 fit in cap=2. Enqueue 3 triggers 2->4. Enqueue 4 fits in cap=4 (size=4). Enqueue 5 sees size==capacity (4==4) and triggers 4->8."},{id:18,level:"moderate",question:"When `pq_destroy(PriorityQueue *pq, void (*free_item)(void *))` runs while 3 items remain in the queue, why does it accept a `free_item` callback?",options:["Because `PriorityQueue` only holds opaque `void *` pointers and cannot know whether items were heap-allocated individually or need custom destructor cleanup","Because `free(pq->data)` automatically frees every struct pointed to by `data[i]`","Because `free_item` is required by C99 to free `size_t` variables","To re-sort the remaining items before program exit"],answer:"Because `PriorityQueue` only holds opaque `void *` pointers and cannot know whether items were heap-allocated individually or need custom destructor cleanup",explanation:"Calling `free(pq->data)` only releases the array of pointers, not the `TriageTask` structs those pointers point to. Passing `free` (or a custom destructor) lets `pq_destroy` clean up un-dequeued payloads without leaks."},{id:19,level:"moderate",question:"What happens if the caller stores pointers to stack-allocated local structs (or static constants) inside `PriorityQueue`?",options:["Pass `NULL` as `free_item` to `pq_destroy`, and ensure those stack structs outlive the `PriorityQueue`","Pass `free` as `free_item` to `pq_destroy` anyway","The `PriorityQueue` automatically copies stack structs onto the heap","`pq_peek()` will return `NULL` for stack structs"],answer:"Pass `NULL` as `free_item` to `pq_destroy`, and ensure those stack structs outlive the `PriorityQueue`",explanation:"Calling `free()` on stack or static addresses is undefined behavior. Passing `free_item = NULL` skips item freeing while still freeing `pq->data` and `pq` itself."},{id:20,level:"advanced",question:"What is the key architectural trade-off between storing `void **data` (array of pointers) versus a contiguous `char *buffer` with `size_t elem_size` in a generic C Priority Queue?",options:["`void **data` avoids copying large structs during heap swaps (swapping only 8-byte pointers), whereas a flat `char *` buffer gives better cache locality for tiny payloads","`void **data` has O(1) dequeue while flat `char *` has O(N) dequeue","Flat `char *` buffers cannot use `realloc()` to grow capacity","`void **data` does not require a comparator function pointer"],answer:"`void **data` avoids copying large structs during heap swaps (swapping only 8-byte pointers), whereas a flat `char *` buffer gives better cache locality for tiny payloads",explanation:"Swapping two pointers takes 3 register moves regardless of struct size, whereas `memcpy` of a 256-byte struct on every sift step is costly. Conversely, small structs in a flat buffer avoid extra pointer indirection."},{id:21,level:"moderate",question:"In `pq_create`, why is `malloc(initial_cap * sizeof(*(pq->data)))` preferred over `malloc(initial_cap * sizeof(int))`?",options:["`sizeof(*(pq->data))` evaluates to `sizeof(void *)` (8 bytes on 64-bit, 4 bytes on 32-bit), preventing buffer under-allocation on 64-bit systems","`sizeof(int)` is always larger than `sizeof(void *)`","`sizeof(*(pq->data))` allocates space for the full `TriageTask` struct directly","`sizeof(int)` causes a syntax error inside `malloc`"],answer:"`sizeof(*(pq->data))` evaluates to `sizeof(void *)` (8 bytes on 64-bit, 4 bytes on 32-bit), preventing buffer under-allocation on 64-bit systems",explanation:"On LP64 platforms (64-bit Linux/Windows), `int` is 4 bytes while `void *` is 8 bytes. Using `sizeof(*(pq->data))` binds the allocation size directly to the pointer element type and prevents heap corruption."},{id:22,level:"moderate",question:"In `pq_destroy`, why is it good defensive practice to set `pq->data = NULL; pq->size = 0; pq->capacity = 0;` right before `free(pq)`?",options:["It neutralizes internal metadata in case any stale reference inspects the struct, helping catch use-after-free bugs early","It forces the OS to wipe all physical RAM pages immediately","It is mandatory in C11 for `free(pq)` to compile","It shrinks the executable binary size"],answer:"It neutralizes internal metadata in case any stale reference inspects the struct, helping catch use-after-free bugs early",explanation:"Clearing internal pointers and counters before freeing prevents accidental reuse of dangling `data` pointers and makes debugging use-after-free errors immediate and deterministic."},{id:23,level:"advanced",question:"Suppose we have a Max-PQ holding priorities `[9, 7, 5, 3, 2]` (0-indexed). After calling `pq_dequeue()`, which element is temporarily moved to index `0` BEFORE sift-down begins?",options:["`2` (from the last occupied slot, index 4)","`7` (the left child of root)","`5` (the right child of root)","`3` (index 3)"],answer:"`2` (from the last occupied slot, index 4)",explanation:"`pq_dequeue` saves root `9`, decrements `size` from 5 to 4, and moves `data[4]` (`2`) to `data[0]`. Sift-down then swaps `2` with `7` (larger child) and then `3`, producing `[7, 3, 5, 2]`."},{id:24,level:"advanced",question:"In Question 23, starting from `[9, 7, 5, 3, 2]`, what is the exact array state after `pq_dequeue()` finishes sift-down?",options:["`[7, 3, 5, 2]`","`[7, 5, 3, 2]`","`[7, 2, 5, 3]`","`[5, 7, 3, 2]`"],answer:"`[7, 3, 5, 2]`",explanation:"At `i = 0` (`2`), children are `7` (idx 1) and `5` (idx 2). `7` wins, so swap `2` and `7` -> `[7, 2, 5, 3]`. At `i = 1` (`2`), only child is `3` (idx 3). `3 > 2`, so swap `2` and `3` -> `[7, 3, 5, 2]`."},{id:25,level:"basic",question:"Which classic algorithms and systems directly rely on a Priority Queue backed by a binary heap?",options:["Dijkstra's shortest path, Prim's MST, Huffman coding tree construction, and OS/ER task schedulers","Binary search on a static sorted array and linear stack reversal","Bubble sort and hash table chaining exclusively","Singly linked list midpoint detection using fast and slow pointers"],answer:"Dijkstra's shortest path, Prim's MST, Huffman coding tree construction, and OS/ER task schedulers",explanation:"Whenever a system or algorithm repeatedly extracts the minimum-cost or maximum-priority item while dynamically inserting new candidates (Dijkstra, Prim, Huffman, schedulers), a heap-backed Priority Queue is the standard engine."}],Fe=`================================================================================\r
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
`,be=`#include <stdio.h>\r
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
`,ye=["Cardiac Arrest","Stroke Alert","High Fever","Deep Laceration","Ankle Sprain","Severe Asthma","Migraine Check","Fractured Wrist","Allergic Shock","Routine Dressing"];function Z(i,a,n){return i.priority!==a.priority?n==="max"?i.priority>a.priority?1:-1:i.priority<a.priority?1:-1:i.id<a.id?1:i.id>a.id?-1:0}function pe(i,a){const n=[...i],r=n.length;for(let x=Math.floor(r/2)-1;x>=0;x--){let t=x;for(;2*t+1<r;){let c=2*t+1;const f=c+1;if(f<r&&Z(n[f],n[c],a)>0&&(c=f),Z(n[c],n[t],a)>0){const N=n[t];n[t]=n[c],n[c]=N,t=c}else break}}return n}const Ne=[{id:101,name:"High Fever",priority:7,addr:"0x2A10"},{id:102,name:"Ankle Sprain",priority:3,addr:"0x2A38"},{id:103,name:"Deep Laceration",priority:5,addr:"0x2A60"}];function We(){const i=j.useRef([]),[a,n]=j.useState("max"),[r,x]=j.useState(()=>pe(Ne,"max")),[t,c]=j.useState(4),[f,N]=j.useState(0),[I,u]=j.useState(104),[L,b]=j.useState(""),[k,v]=j.useState("9"),[O,S]=j.useState([]),[A,l]=j.useState([]),[C,P]=j.useState(null),[R,_]=j.useState({op:"READY",cCall:"pq_create(4, cmp_triage_max)",swapSteps:["Heap initialized with 3 triage tasks inside capacity = 4 slots."],summary:"Enqueue tasks to watch Sift-Up and watch capacity double (4 -> 8 -> 16) when size hits capacity!"});j.useEffect(()=>{const d=new IntersectionObserver(p=>{p.forEach(w=>{w.isIntersecting&&w.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(p=>{p&&d.observe(p)}),()=>d.disconnect()},[]);const z=d=>{d&&!i.current.includes(d)&&i.current.push(d)},D=d=>`0x${(10752+(d-100)*40).toString(16).toUpperCase()}`,F=d=>{if(d===a)return;const p=pe(r,d);n(d),x(p),l(p.length>0?[0]:[]),P("peek"),_({op:"COMPARATOR SWITCH",cCall:d==="max"?"pq->cmp = cmp_triage_max  // Higher priority number wins":"pq->cmp = cmp_triage_min  // Lower priority number wins",swapSteps:[`Re-heapified ${p.length} items using the ${d==="max"?"Max-Priority":"Min-Priority"} comparator.`],summary:d==="max"?"Switched comparator to MAX-PRIORITY (ER Triage: highest urgency number sits at data[0]).":"Switched comparator to MIN-PRIORITY (Shortest Job First: smallest number sits at data[0])."})},h=(d,p,w,T,M,E,$)=>{let U=p,B=!1,Q=T;d.length>=p&&(U=p*2,B=!0,Q+=1);const ae={id:w,name:M,priority:E,addr:D(w)},W=[...d,ae];let G=W.length-1;const X=[],xe=[G];for(;G>0;){const V=Math.floor((G-1)/2);if(Z(W[G],W[V],$)>0){X.push(`Sift-Up: swap(data[${G}] Pri ${W[G].priority}, data[${V}] Pri ${W[V].priority})`);const Se=W[G];W[G]=W[V],W[V]=Se,xe.push(V),G=V}else{X.push(`Heap invariant satisfied: data[${G}] (Pri ${W[G].priority}) stops below parent data[${V}] (Pri ${W[V].priority}).`);break}}return X.length===0&&X.push("Placed directly at root data[0] (queue was empty)."),{nextArr:W,nextCap:U,didResize:B,nextResizeCount:Q,newItem:ae,finalIdx:G,swaps:X,touched:xe}},o=()=>{const d=parseInt(k,10),p=isNaN(d)?Math.floor(Math.random()*10+1):Math.max(1,Math.min(99,d)),w=L.trim()!==""?L.trim().slice(0,24):ye[(I-101)%ye.length],T=h(r,t,I,f,w,p,a);x(T.nextArr),c(T.nextCap),N(T.nextResizeCount),u(E=>E+1),b(""),l(T.touched),P(T.didResize?"resize":"enqueue");const M=T.didResize?[`[RESIZE] size (${r.length}) == capacity (${t}) -> realloc() doubled capacity ${t} -> ${T.nextCap} slots!`]:[];_({op:T.didResize?"RESIZE + ENQUEUE":"ENQUEUE O(log N)",cCall:`pq_enqueue(pq, make_task(${T.newItem.id}, ${T.newItem.priority}, "${T.newItem.name}"))`,swapSteps:[...M,...T.swaps],summary:T.didResize?`Capacity doubled from ${t} to ${T.nextCap} via realloc()! Enqueued "${T.newItem.name}" (Pri ${T.newItem.priority}), settling at data[${T.finalIdx}].`:`Enqueued "${T.newItem.name}" (Pri ${T.newItem.priority}) at ${T.newItem.addr}; after Sift-Up it settled at data[${T.finalIdx}].`})},m=()=>{let d=r,p=t,w=I,T=f;const M=[];let E=!1;[{name:"Cardiac Arrest",pri:10},{name:"Stroke Alert",pri:9},{name:"Routine Check",pri:2}].forEach(U=>{const B=h(d,p,w,T,U.name,U.pri,a);B.didResize&&(E=!0,M.push(`[RESIZE] capacity doubled ${p} -> ${B.nextCap} before inserting "${U.name}"`)),M.push(`Enqueued #${w} "${U.name}" (Pri ${U.pri}) -> settled at data[${B.finalIdx}]`),d=B.nextArr,p=B.nextCap,w+=1,T=B.nextResizeCount}),x(d),c(p),u(w),N(T),l([0]),P(E?"resize":"enqueue"),_({op:E?"BURST + REALLOC":"BURST ENQUEUE",cCall:"3x pq_enqueue(pq, item)  // stress-testing dynamic growth",swapSteps:M,summary:E?`Inserted 3 tasks and triggered dynamic capacity doubling! Current size = ${d.length}, capacity = ${p}.`:`Inserted 3 tasks into existing buffer (size = ${d.length}/${p}).`})},H=()=>{if(r.length===0){P("underflow"),l([]),_({op:"PEEK GUARD",cCall:"pq_peek(pq) -> NULL (size == 0)",swapSteps:["Guard check: pq->size == 0, returned NULL safely in O(1)."],summary:"Queue is empty! pq_peek() returned NULL without dereferencing data[0]."});return}const d=r[0];P("peek"),l([0]),_({op:"PEEK O(1)",cCall:`pq_peek(pq) -> data[0] (${d.addr})`,swapSteps:[`Direct O(1) read at root index 0: #${d.id} "${d.name}" (Pri ${d.priority}). Zero swaps.`],summary:`Top priority task is #${d.id} "${d.name}" (Pri ${d.priority}) at data[0]. Queue size remains ${r.length}.`})},g=()=>{if(r.length===0){P("underflow"),l([]),_({op:"UNDERFLOW GUARD",cCall:"pq_dequeue(pq) -> NULL (size == 0)",swapSteps:["Guard check: pq->size == 0 prevented unsigned size_t underflow!"],summary:"Underflow blocked! Cannot dequeue from an empty priority queue (pq_dequeue returns NULL)."});return}const d=r[0],p=[...r],w=[],T=[0];if(p.length===1)p.pop(),w.push(`Removed sole root #${d.id} "${d.name}". Heap is now empty (size = 0).`);else{const M=p.pop();p[0]=M,w.push(`Replaced root #${d.id} (Pri ${d.priority}) with last leaf #${M.id} (Pri ${M.priority}) at data[0].`);let E=0;const $=p.length;for(;2*E+1<$;){const U=2*E+1,B=U+1;let Q=U;if(B<$&&Z(p[B],p[U],a)>0&&(Q=B),Z(p[Q],p[E],a)>0){w.push(`Sift-Down: swap(data[${E}] Pri ${p[E].priority}, data[${Q}] Pri ${p[Q].priority})`);const ae=p[E];p[E]=p[Q],p[Q]=ae,T.push(Q),E=Q}else{w.push(`Heap invariant restored at data[${E}] (Pri ${p[E].priority}).`);break}}}x(p),S(M=>[d,...M].slice(0,6)),l(T),P("dequeue"),_({op:"DEQUEUE O(log N)",cCall:`served = (TriageTask *)pq_dequeue(pq); // #${d.id} "${d.name}", then free(served)`,swapSteps:w,summary:`Served #${d.id} "${d.name}" (Pri ${d.priority}). ${p.length>0?`New top at data[0] is #${p[0].id} "${p[0].name}" (Pri ${p[0].priority}).`:"Queue is now empty."}`})},y=()=>{x([]),l([]),P("underflow"),_({op:"EMPTY",cCall:"pq->size = 0  // capacity stays allocated until pq_destroy()",swapSteps:[`Cleared active items (size = 0), while dynamic array capacity (${t} slots) remains ready for reuse.`],summary:"Emptied all active items. Try clicking Peek or Dequeue to test the empty-queue guard!"})},s=()=>{const d=pe(Ne,a);x(d),c(4),N(0),u(104),S([]),l([]),P(null),b(""),v("9"),_({op:"RESET",cCall:`pq_create(4, ${a==="max"?"cmp_triage_max":"cmp_triage_min"})`,swapSteps:["Reset dynamic array to capacity = 4 with 3 initial triage tasks."],summary:"Simulator reset to initial state (size = 3, capacity = 4)."})},q=[];if(r.length>0){let d=0,p=1;for(;d<r.length;)q.push(r.slice(d,d+p).map((w,T)=>({item:w,index:d+T}))),d+=p,p*=2}return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🏥"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 3"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Priority Queue Implementation in C: Generic priority queue struct backed by dynamic array heap"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Build a reusable, type-agnostic Priority Queue in C using ",e.jsx("code",{className:"font-mono text-cyan-300",children:"void **"})," pointers, a comparator callback, ",e.jsx("code",{className:"font-mono text-amber-300",children:"realloc()"})," capacity doubling, and ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(log N)"})," sift-up / sift-down operations."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-202"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🚑"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Hospital ER Triage Desk & Stretchable Waiting Bench"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Mental Model & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Urgency Beats Arrival Time"}),e.jsxs("p",{className:"leading-relaxed",children:["In a regular canteen line (FIFO queue), whoever arrives first gets served first. In a hospital Emergency Room, a patient arriving with a ",e.jsx("strong",{children:"Cardiac Arrest (Pri 10)"})," jumps straight ahead of someone waiting with an ",e.jsx("strong",{children:"Ankle Sprain (Pri 3)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. One Generic Clipboard (`void *` + `cmp`)"}),e.jsxs("p",{className:"leading-relaxed",children:["Instead of building one Priority Queue for ER patients, another for Dijkstra graph edges, and a third for Huffman nodes, our C struct holds generic ",e.jsx("code",{className:"font-mono text-sky-300",children:"void *"})," tags plus a ",e.jsx("code",{className:"font-mono text-amber-300",children:"cmp"})," rulebook that defines who wins."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Auto-Doubling Bench (`realloc`)"}),e.jsxs("p",{className:"leading-relaxed",children:["What if a 4-seat waiting bench fills up during a busy night? Rather than turning patients away (static overflow), we double the bench via ",e.jsx("code",{className:"font-mono text-emerald-300",children:"realloc()"})," (4 → 8 → 16) so enqueues stay ",e.jsx("code",{className:"font-mono",children:"O(log N)"})," amortized!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, in C++ we have ',e.jsx("code",{className:"font-mono text-cyan-300",children:"std::priority_queue<T>"}),", but C has no templates. How can one ",e.jsx("code",{className:"font-mono text-sky-300",children:"PriorityQueue"}),' struct store ER patients today and Huffman tree nodes tomorrow?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Store an array of generic pointers—',e.jsx("code",{className:"font-mono text-sky-300",children:"void **data"}),"—and a comparator function pointer ",e.jsx("code",{className:"font-mono text-amber-300",children:"int (*cmp)(const void *a, const void *b)"}),". Inside sift-up and sift-down, the heap never inspects struct fields directly; it just asks ",e.jsx("code",{className:"font-mono",children:"cmp(data[child], data[parent]) > 0"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"And when ',e.jsx("code",{className:"font-mono text-amber-300",children:"size == capacity"}),", why double capacity with ",e.jsx("code",{className:"font-mono",children:"capacity * 2"}),"? Also, can we write ",e.jsx("code",{className:"font-mono text-rose-300",children:"pq->data = realloc(pq->data, ...)"}),' directly?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Two sharp points, Tuhina! Doubling keeps total pointer copies across N insertions bounded by 2N—so resizing is ',e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1)"})," amortized. And NEVER overwrite ",e.jsx("code",{className:"font-mono",children:"pq->data"})," directly! Always capture ",e.jsx("code",{className:"font-mono text-cyan-300",children:"void **resized = realloc(...)"})," in a temp pointer first; if ",e.jsx("code",{className:"font-mono",children:"realloc"})," returns ",e.jsx("code",{className:"font-mono",children:"NULL"}),", ",e.jsx("code",{className:"font-mono",children:"pq->data"}),' would otherwise leak."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Abhronila:"})," ",e.jsx("em",{children:'"Sir, what if two ER patients arrive with the exact same priority 8? Will a binary heap serve the earlier arrival first?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Not automatically—heap swaps can reorder equal keys! To guarantee FIFO fairness on ties, store an incrementing ',e.jsx("code",{className:"font-mono text-sky-300",children:"id"})," inside each task and break priority ties inside ",e.jsx("code",{className:"font-mono",children:"cmp"})," by favoring the smaller ",e.jsx("code",{className:"font-mono",children:"id"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Debangshu:"})," ",e.jsxs("em",{children:['"One last check, Sir: when we call ',e.jsx("code",{className:"font-mono text-rose-300",children:"pq_destroy(pq)"}),", is ",e.jsx("code",{className:"font-mono",children:"free(pq->data); free(pq);"}),' enough if tasks are still inside?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Careful! ',e.jsx("code",{className:"font-mono",children:"free(pq->data)"})," only frees the array of pointers, not the heap-allocated structs they point to. Pass an optional ",e.jsx("code",{className:"font-mono text-emerald-300",children:"void (*free_item)(void *)"})," callback to ",e.jsx("code",{className:"font-mono",children:"pq_destroy"})," so any remaining items are freed cleanly before freeing ",e.jsx("code",{className:"font-mono",children:"pq->data"}),'."']})]})]})]})]})}),e.jsx("section",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🏥"})," ER Triage & Dynamic Heap Priority Queue Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Enqueue tasks with ",e.jsx("code",{className:"font-mono text-sky-300",children:"(name, priority)"}),", peek or dequeue in ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(log N)"}),", and watch ",e.jsx("code",{className:"font-mono text-amber-300",children:"realloc()"})," double capacity when full."]})]}),e.jsxs("div",{className:"inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>F("max"),className:`px-3 py-1.5 rounded-lg transition ${a==="max"?"bg-cyan-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Max-PQ (ER Triage)"}),e.jsx("button",{onClick:()=>F("min"),className:`px-3 py-1.5 rounded-lg transition ${a==="min"?"bg-emerald-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Min-PQ (Shortest Job)"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"pq->size"}),e.jsx("div",{className:"text-lg font-bold text-cyan-300",children:r.length})]}),e.jsxs("div",{className:`p-3 rounded-xl border transition-colors ${C==="resize"?"bg-amber-950/40 border-amber-400":"bg-slate-950 border-slate-800"}`,children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"pq->capacity"}),e.jsxs("div",{className:"text-lg font-bold text-amber-300",children:[t," ",e.jsx("span",{className:"text-[11px] font-normal text-slate-400",children:"slots"})]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"realloc() Doublings"}),e.jsxs("div",{className:"text-lg font-bold text-sky-300",children:[f,"x"]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"pq_peek() Root"}),e.jsx("div",{className:"text-sm font-bold text-emerald-300 truncate",children:r.length>0?`#${r[0].id} (Pri ${r[0].priority})`:"NULL (Empty)"})]})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-[11px] font-mono text-slate-400",children:[e.jsxs("span",{children:["Dynamic Buffer Fill: ",r.length," / ",t," pointers used (",t*8," bytes on 64-bit)"]}),e.jsx("span",{className:r.length===t?"text-amber-400 font-bold":"text-slate-400",children:r.length===t?"AT CAPACITY — next enqueue triggers 2x realloc()!":`${t-r.length} free slot(s) before resize`})]}),e.jsx("div",{className:"w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden",children:e.jsx("div",{className:`h-full transition-all duration-300 ${r.length===t?"bg-gradient-to-r from-amber-500 to-rose-500":"bg-gradient-to-r from-cyan-500 to-emerald-400"}`,style:{width:`${Math.min(100,r.length/t*100)}%`}})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("input",{type:"text",value:L,onChange:d=>b(d.target.value),onKeyDown:d=>{d.key==="Enter"&&o()},placeholder:"Task / Patient (auto)",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-cyan-200 focus:outline-none focus:border-cyan-500 w-44 sm:w-48"}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5",children:[e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Pri:"}),e.jsx("input",{type:"number",min:1,max:99,value:k,onChange:d=>v(d.target.value),onKeyDown:d=>{d.key==="Enter"&&o()},className:"bg-transparent text-xs sm:text-sm text-amber-300 font-mono font-bold w-12 focus:outline-none"})]}),e.jsx("button",{onClick:o,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/50",children:"⬆ Enqueue O(log N)"}),e.jsx("button",{onClick:m,className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-semibold text-xs sm:text-sm transition",title:"Enqueue 3 tasks at once to observe capacity doubling",children:"⚡ Burst +3 (Trigger Resize)"}),e.jsx("button",{onClick:H,className:"px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"👁 Peek O(1)"}),e.jsx("button",{onClick:g,className:"px-3.5 py-2 rounded-xl bg-rose-500/90 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⬇ Dequeue Top O(log N)"}),e.jsx("button",{onClick:y,className:"px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-semibold transition",children:"Empty"}),e.jsx("button",{onClick:s,className:"px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition",children:"Reset"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"rounded-2xl border border-cyan-500/30 bg-slate-950/90 p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2.5",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-sm sm:text-base font-bold text-cyan-300 font-mono",children:"1. Logical Binary Heap Tree"}),e.jsx("p",{className:"text-[11px] text-slate-400",children:a==="max"?"Parent priority ≥ Children (Root = Highest Urgency)":"Parent cost ≤ Children (Root = Lowest Cost)"})]}),e.jsxs("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300",children:["Levels: ",q.length]})]}),r.length===0?e.jsx("div",{className:"p-8 rounded-xl border border-dashed border-rose-500/40 bg-rose-950/15 text-center font-mono text-xs text-rose-300",children:"pq->size == 0 (Empty Heap). Enqueue a task or test Peek/Dequeue Underflow!"}):e.jsx("div",{className:"space-y-4 py-2 overflow-x-auto",children:q.map((d,p)=>e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"text-[10px] font-mono text-slate-500 uppercase tracking-wider text-center",children:["Level ",p]}),e.jsx("div",{className:"flex flex-wrap justify-center gap-2.5",children:d.map(({item:w,index:T})=>{const M=T===0,E=A.includes(T);return e.jsxs("div",{className:`px-3 py-2 rounded-xl border font-mono text-xs transition-all duration-200 min-w-[118px] text-center ${M&&C==="peek"?"bg-amber-950/60 border-amber-400 shadow-lg shadow-amber-950/50":E?"bg-cyan-950/60 border-cyan-400 shadow-md shadow-cyan-950/60":M?"bg-emerald-950/40 border-emerald-500/60":"bg-slate-900 border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 mb-0.5",children:[e.jsxs("span",{children:["[",T,"]"]}),e.jsxs("span",{className:"text-amber-300 font-bold",children:["Pri ",w.priority]})]}),e.jsx("div",{className:"font-sans font-semibold text-white truncate max-w-[120px]",children:w.name}),e.jsxs("div",{className:"text-[10px] text-sky-400/80 mt-0.5",children:["#",w.id," ",M?"• ROOT":""]})]},w.id)})})]},p))})]}),e.jsxs("div",{className:"rounded-2xl border border-amber-500/30 bg-slate-950/90 p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2.5",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm sm:text-base font-bold text-amber-300 font-mono",children:["2. Backing Dynamic Array (",e.jsx("code",{className:"text-cyan-300",children:"void **data"}),")"]}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Slots ",e.jsxs("code",{className:"font-mono",children:["0..",t-1]})," allocated on heap (doubles when full)"]})]}),e.jsxs("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300",children:["cap = ",t]})]}),e.jsx("div",{className:"space-y-2 max-h-[340px] overflow-y-auto pr-1",children:Array.from({length:t},(d,p)=>{const w=p<r.length?r[p]:null,T=A.includes(p),M=2*p+1,E=2*p+2;return e.jsxs("div",{className:`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border font-mono text-xs transition-all ${w?p===0&&C==="peek"?"bg-amber-950/50 border-amber-400":T?"bg-cyan-950/50 border-cyan-400":"bg-slate-900 border-slate-700 text-slate-100":"bg-slate-950/50 border-slate-800/70 border-dashed text-slate-600"}`,children:[e.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 shrink-0",children:["data[",p,"]"]}),w?e.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[e.jsx("span",{className:"text-sky-400 shrink-0",children:w.addr}),e.jsx("span",{className:"text-slate-500",children:"→"}),e.jsxs("span",{className:"font-sans font-semibold text-white truncate",children:["#",w.id," ",w.name]})]}):e.jsx("span",{className:"text-slate-600 italic",children:"[ reserved unused slot ]"})]}),w&&e.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold",children:["Pri ",w.priority]}),e.jsxs("span",{className:"hidden sm:inline text-[10px] text-slate-500",children:["L:",M<r.length?M:"—"," R:",E<r.length?E:"—"]})]})]},p)})})]})]}),e.jsxs("div",{className:"grid grid-cols-1 gap-4",children:[O.length>0&&e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-xl p-3.5 flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"✅ Served Order (Dequeued):"}),O.map((d,p)=>e.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-700/50 text-emerald-200",children:["#",d.id," ",d.name," (Pri ",d.priority,")"]},`${d.id}-${p}`))]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 font-mono text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2",children:[e.jsxs("span",{className:`px-2.5 py-0.5 rounded border font-bold ${C==="resize"?"bg-amber-500/20 border-amber-400 text-amber-300":C==="underflow"?"bg-rose-500/20 border-rose-400 text-rose-300":"bg-cyan-500/20 border-cyan-500/40 text-cyan-300"}`,children:["FRAME: ",R.op]}),e.jsx("span",{className:"text-sky-300 truncate",children:R.cCall})]}),e.jsx("ul",{className:"space-y-1 text-slate-300",children:R.swapSteps.map((d,p)=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-cyan-500",children:"▸"}),e.jsx("span",{children:d})]},p))}),e.jsxs("div",{className:"pt-1 text-cyan-200 flex items-start gap-2 font-sans text-xs sm:text-sm",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{children:R.summary})]})]})]})]})}),e.jsxs("section",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Corner Cases & Complexity"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Generic Struct + Comparator Pattern"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["By storing ",e.jsx("code",{className:"font-mono text-sky-300",children:"void **data"})," and a function pointer ",e.jsx("code",{className:"font-mono text-amber-300",children:"PQComparator cmp"}),", a single heap engine works for ER tasks, Dijkstra edges, or Huffman trees."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-1",children:[e.jsx("div",{children:"typedef int (*PQComparator)(const void *a, const void *b);"}),e.jsx("div",{children:"typedef struct { void **data; size_t size, capacity; PQComparator cmp; } PriorityQueue;"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"2️⃣ Safe Capacity Doubling (`realloc`)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Doubling capacity when ",e.jsx("code",{className:"font-mono",children:"size == capacity"})," yields ",e.jsx("strong",{className:"text-emerald-300",children:"O(1) amortized"})," resize cost. Always assign ",e.jsx("code",{className:"font-mono",children:"realloc()"})," into a temporary pointer first so ",e.jsx("code",{className:"font-mono",children:"pq->data"})," is never lost on OOM."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"void **tmp = realloc(pq->data, new_cap * sizeof(*(pq->data)));"}),e.jsx("div",{children:"if (!tmp) return 0; // original pq->data intact"}),e.jsx("div",{children:"pq->data = tmp; pq->capacity = new_cap;"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"3️⃣ Enqueue (Sift-Up) & Dequeue (Sift-Down)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-cyan-300",children:"Enqueue"})," appends at ",e.jsx("code",{className:"font-mono",children:"data[size++]"})," and swaps upward with ",e.jsx("code",{className:"font-mono",children:"(i - 1) / 2"}),". ",e.jsx("strong",{className:"text-rose-300",children:"Dequeue"})," swaps root ",e.jsx("code",{className:"font-mono",children:"data[0]"})," with ",e.jsx("code",{className:"font-mono",children:"data[--size]"})," and sifts downward to the stronger child (",e.jsx("code",{className:"font-mono",children:"2i+1"})," or ",e.jsx("code",{className:"font-mono",children:"2i+2"}),")."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Swapping pointers (",e.jsx("code",{className:"font-mono",children:"void *"}),") takes O(1) regardless of struct payload size."]}),e.jsxs("li",{children:["Both paths traverse at most tree height ",e.jsx("code",{className:"font-mono",children:"⌊log₂ N⌋"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Corner Cases & Memory Safety Traps"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Unsigned ",e.jsx("code",{className:"font-mono text-rose-300",children:"size_t"})," underflow:"]})," Guard ",e.jsx("code",{className:"font-mono",children:"if (pq->size == 0) return NULL;"})," before ",e.jsx("code",{className:"font-mono",children:"--pq->size"}),", or ",e.jsx("code",{className:"font-mono",children:"0"})," wraps to ",e.jsx("code",{className:"font-mono",children:"SIZE_MAX"}),"!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Unchecked right child:"})," Always check ",e.jsx("code",{className:"font-mono",children:"right < pq->size"})," before calling ",e.jsx("code",{className:"font-mono",children:"cmp(data[right], data[left])"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Destructor ownership:"})," Pass a ",e.jsx("code",{className:"font-mono",children:"free_item"})," callback to ",e.jsx("code",{className:"font-mono",children:"pq_destroy()"})," when items are heap-allocated, and ",e.jsx("code",{className:"font-mono",children:"NULL"})," if items live on the stack."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300 mb-4",children:"Priority Queue Backing Structure Comparison"}),e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Backing Structure"}),e.jsx("th",{className:"py-2 px-4",children:"Enqueue"}),e.jsx("th",{className:"py-2 px-4",children:"Peek Top"}),e.jsx("th",{className:"py-2 px-4",children:"Dequeue Top"}),e.jsx("th",{className:"py-2 pl-4",children:"Growth & Cache"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Unsorted Dynamic Array"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1) amort."}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Contiguous; slow dequeue"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Sorted Dynamic Array"}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N) shift"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1) (tail)"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Contiguous; slow enqueue"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Sorted Linked List"}),e.jsx("td",{className:"py-2.5 px-4 text-rose-400",children:"O(N) walk"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Pointer chasing; +8B/node"})]}),e.jsxs("tr",{className:"bg-cyan-950/20",children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300 font-bold",children:"Dynamic Array Binary Heap"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-300 font-bold",children:"O(log N) amort."}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-300 font-bold",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pl-4 text-cyan-200",children:"2x realloc; L1-friendly"})]})]})]})]})]}),e.jsxs("section",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation (Generic Dynamic Priority Queue)"]}),e.jsx(te,{code:be,initialCode:be,title:"priority_queue_demo.c"})]}),e.jsx("section",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{title:"Priority Queue & Dynamic Array Heap Mastery (25 Questions)",subtitle:"Test your grasp of generic void** structs, comparators, realloc() doubling, and O(log N) heap invariants",questions:$e})}),e.jsx("section",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{content:Fe,title:"DSA Topic Note: Generic Priority Queue Struct Backed by Dynamic Array Heap in C"})}),e.jsx("section",{ref:z,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Generic Priority Queue in C",mentorAdvice:"When implementing a generic Priority Queue in C, treat memory ownership as seriously as heap math. Always use a temporary pointer for realloc(), guard size == 0 before decrementing size_t, and give your struct a clean pq_destroy() destructor so zero bytes leak under AddressSanitizer or Valgrind."})})]})]})}const it=Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"})),Ge=[{id:1,question:"What fundamental property guarantees that Huffman codes can be decoded unambiguously without delimiter characters between symbols?",options:["The Prefix-Free Property: no symbol's codeword is a prefix of any other symbol's codeword","Every symbol is encoded using an identical fixed bit width","All codewords always begin with a 1-bit parity flag","Symbols are sorted alphabetically inside the compressed bitstream"],answer:"The Prefix-Free Property: no symbol's codeword is a prefix of any other symbol's codeword",explanation:"Because real symbols are placed exclusively at the leaves of the Huffman binary tree, no leaf can be an ancestor of another leaf, ensuring no codeword is a prefix of another."},{id:2,question:"Why does Huffman Coding place all input characters strictly at leaf nodes rather than internal nodes?",options:["An internal node represents an ancestor path prefix; placing a symbol there would make its code a prefix of its descendants' codes","Internal nodes cannot store char fields in C structs","Min-Heaps only allow leaf nodes to be extracted","It reduces the number of tree nodes from 2k to k"],answer:"An internal node represents an ancestor path prefix; placing a symbol there would make its code a prefix of its descendants' codes",explanation:"If an internal node held a character with code '10' and a descendant leaf had code '101', the decoder reading '101' would not know whether to stop at '10' or continue to '101'."},{id:3,question:"Given k >= 1 distinct characters with non-zero frequency, how many total nodes exist in the completed Huffman tree?",options:["2k - 1 nodes (k leaves and k - 1 internal nodes)","2k + 1 nodes","k * log2(k) nodes","k nodes total"],answer:"2k - 1 nodes (k leaves and k - 1 internal nodes)",explanation:"Every greedy merge combines 2 existing nodes under 1 new internal parent. To reduce k trees down to 1 root takes k - 1 merges, creating k - 1 internal nodes plus the k original leaves."},{id:4,question:"During Huffman tree construction using a Min-Heap of k initial symbols, how many times is `extractMin` called in total across the merge loop?",options:["2(k - 1) times","k times","k - 1 times","k * (k - 1) times"],answer:"2(k - 1) times",explanation:"Each of the k - 1 merge iterations extracts the two smallest nodes from the Min-Heap (2 extractMin calls) and inserts 1 combined parent node, giving 2(k - 1) extractions in the merge loop."},{id:5,question:"For the classic frequency set {a:5, b:9, c:12, d:13, e:16, f:45}, which two nodes are merged in the very first step?",options:["'a' (5) and 'b' (9) to form an internal node of weight 14","'e' (16) and 'f' (45) to form an internal node of weight 61","'c' (12) and 'd' (13) to form an internal node of weight 25","'a' (5) and 'f' (45) to form an internal node of weight 50"],answer:"'a' (5) and 'b' (9) to form an internal node of weight 14",explanation:"Huffman's greedy rule always extracts the two smallest-frequency nodes first. Among {5, 9, 12, 13, 16, 45}, the two minimums are 5 ('a') and 9 ('b')."},{id:6,question:"Using the frequency set {a:5, b:9, c:12, d:13, e:16, f:45} (100 total characters), what is the minimum total number of bits produced by Huffman coding?",options:["224 bits","300 bits","256 bits","180 bits"],answer:"224 bits",explanation:"Lengths are f:1 (45*1=45), c:3 (12*3=36), d:3 (13*3=39), e:3 (16*3=48), a:4 (5*4=20), b:4 (9*4=36). Sum = 45 + 36 + 39 + 48 + 20 + 36 = 224 bits, compared to 300 bits for 3-bit fixed encoding."},{id:7,question:"In the second merge step for {a:5, b:9, c:12, d:13, e:16, f:45} (after a:5 and b:9 merge into 14), which two nodes are extracted next?",options:["'c' (12) and 'd' (13) to form an internal node of weight 25","Internal node (14) and 'c' (12) to form weight 26","Internal node (14) and 'e' (16) to form weight 30","'d' (13) and 'e' (16) to form weight 29"],answer:"'c' (12) and 'd' (13) to form an internal node of weight 25",explanation:"After step 1, the Min-Heap holds {12, 13, 14, 16, 45}. The two smallest weights are 12 ('c') and 13 ('d'), which merge into weight 25."},{id:8,question:"Why is a binary Min-Heap preferred over re-sorting an array at every merge step?",options:["Min-Heap reduces the tree construction time from O(k^2 log k) to O(k log k)","Min-Heap guarantees the output string is always shorter than the header","Arrays cannot store pointers to tree structs in C","Min-Heap eliminates the need for DFS during code generation"],answer:"Min-Heap reduces the tree construction time from O(k^2 log k) to O(k log k)",explanation:"Extracting two minimums and inserting one merged node takes O(log k) per step in a Min-Heap across k - 1 steps -> O(k log k), whereas re-sorting at each step takes O(k^2 log k)."},{id:9,question:"What is the maximum capacity ever needed for the Min-Heap array when compressing an arbitrary ASCII/byte stream?",options:["k (at most 256 for 8-bit bytes), because every merge removes 2 nodes and adds 1, shrinking heap size by 1","2k - 1, because internal nodes are also inserted into the heap","N (the total length of the input string)","2^k, because tree height can grow exponentially"],answer:"k (at most 256 for 8-bit bytes), because every merge removes 2 nodes and adds 1, shrinking heap size by 1",explanation:"The heap starts with k leaves. Each iteration extracts 2 nodes and inserts 1 merged node, so heap size strictly decreases (k, k-1, ..., 1) and never exceeds k."},{id:10,question:"What critical bug occurs if a C program counts frequencies using `freq[str[i]]++` on a string containing bytes >= 128 without casting?",options:["On platforms with signed char, str[i] is negative (-128..-1), causing out-of-bounds negative array indexing","The compiler refuses to compile any array indexed by char","Frequency counts wrap around at 127","malloc automatically frees the array"],answer:"On platforms with signed char, str[i] is negative (-128..-1), causing out-of-bounds negative array indexing",explanation:"Always cast to `(unsigned char)str[i]` before indexing `freq[256]`, guaranteeing an index in the safe range [0, 255]."},{id:11,question:'What happens in a naive Huffman DFS `generateCodes` function if the input consists of only 1 unique character (e.g., "AAAAA")?',options:["The merge loop runs 0 times and the root is a leaf at depth 0, producing an empty 0-bit code unless explicitly handled as '0'","The Min-Heap crashes with a divide-by-zero error","The single character automatically receives the 8-bit code '00000000'","The while loop runs infinitely"],answer:"The merge loop runs 0 times and the root is a leaf at depth 0, producing an empty 0-bit code unless explicitly handled as '0'",explanation:"When k = 1, `while (heap->size > 1)` is immediately false. Depth at the root leaf is 0, so a guard `if (depth == 0)` must assign at least a 1-bit code like '0' so the decoder knows how many characters to emit."},{id:12,question:"When decoding a Huffman-compressed bitstream using the Huffman tree, what happens each time you follow a bit '0' or '1' and land on a leaf node?",options:["Emit the leaf's character and immediately reset the traversal cursor back to the root","Delete the leaf node from the tree and continue from its sibling","Skip the next bit as a stop delimiter","Push the character onto a Min-Heap"],answer:"Emit the leaf's character and immediately reset the traversal cursor back to the root",explanation:"Because Huffman codes are prefix-free, hitting a leaf unambiguously terminates the current symbol's code; the next bit in the stream immediately begins the next symbol from the root."},{id:13,question:"What is the worst-case maximum height (longest codeword length) of a Huffman tree with k distinct symbols?",options:["k - 1 bits, which occurs when frequencies grow like Fibonacci numbers (1, 1, 2, 3, 5, 8, ...)","Always ceil(log2(k)) bits","Always 8 bits","2k bits"],answer:"k - 1 bits, which occurs when frequencies grow like Fibonacci numbers (1, 1, 2, 3, 5, 8, ...)",explanation:"If symbol frequencies follow the Fibonacci sequence, every newly merged subtree is still smaller than or equal to the next symbol, creating a completely skewed tree of height k - 1."},{id:14,question:"If all k symbols in an input file appear with the exact same frequency (uniform distribution), what does the Huffman tree look like?",options:["A balanced (complete/nearly complete) tree where code lengths are either floor(log2 k) or ceil(log2 k), giving little or no savings over fixed-length encoding","A maximally skewed linear chain of height k - 1","Every symbol receives a 1-bit code","Huffman coding fails to terminate"],answer:"A balanced (complete/nearly complete) tree where code lengths are either floor(log2 k) or ceil(log2 k), giving little or no savings over fixed-length encoding",explanation:"Huffman coding exploits skewed frequency distributions. When all characters are equally likely, entropy is maximized and variable-length coding degenerates to balanced fixed-width lengths."},{id:15,question:"In the C `HuffmanNode` struct, why do we include an explicit `int isLeaf` flag instead of checking `ch != '*'`?",options:["Because the actual input text itself might contain the literal '*' character as a valid symbol","Because C forbids comparing char fields inside structs","Because checking `isLeaf` makes `malloc` allocate half as much memory","Because internal nodes do not have left and right pointers"],answer:"Because the actual input text itself might contain the literal '*' character as a valid symbol",explanation:"Using a sentinel character like '$' or '*' fails if the user compresses text containing '$' or '*'. Checking `isLeaf` (or `!node->left && !node->right`) works cleanly for all 256 byte values."},{id:16,question:"What is the time complexity of decoding a compressed bitstream of total length B bits using the Huffman tree?",options:["O(B), because each bit advances the tree cursor by exactly one edge","O(B log k), because each bit requires a heap extraction","O(B^2), because the tree must be rebuilt for every character","O(k^2), independent of bitstream length"],answer:"O(B), because each bit advances the tree cursor by exactly one edge",explanation:"Each bit in the encoded stream moves the pointer one step down (`left` or `right`) in O(1) time, so decoding the entire B-bit stream takes O(B) time."},{id:17,question:"What is the total time complexity of the entire Huffman compression pipeline on an input of length N with k distinct symbols?",options:["O(N + k log k), where O(N) scans/encodes the text and O(k log k) builds the tree","O(N^2 log N)","O(k^3)","O(N log N * k)"],answer:"O(N + k log k), where O(N) scans/encodes the text and O(k log k) builds the tree",explanation:"Frequency counting and encoding each scan N characters in O(N) time (using a direct codeTable lookup), while the Min-Heap merges k symbols in O(k log k)."},{id:18,question:"What is the time complexity of building the initial Min-Heap of k leaf nodes using bottom-up `minHeapify` (Floyd's algorithm) vs k repeated insertions?",options:["O(k) for bottom-up buildMinHeap vs O(k log k) for k repeated insertions","O(k log k) for bottom-up buildMinHeap vs O(k^2) for k insertions","O(1) for both","O(k^2) for bottom-up buildMinHeap"],answer:"O(k) for bottom-up buildMinHeap vs O(k log k) for k repeated insertions",explanation:"Bottom-up `buildMinHeap` starts at index `(k / 2) - 1` and sifts down, summing heights across levels to O(k). Subsequent k - 1 merges still take O(k log k)."},{id:19,question:"Which traversal order MUST be used in C to free all dynamically allocated nodes of a Huffman tree without Use-After-Free bugs?",options:["Post-order traversal: free left subtree, free right subtree, then free the current node","Pre-order traversal: free the current node first, then traverse left and right","Level-order traversal without storing child pointers","Free only the root node; the OS immediately reclaims children during execution"],answer:"Post-order traversal: free left subtree, free right subtree, then free the current node",explanation:"Freeing a parent before reading `node->left` and `node->right` is a Use-After-Free error. Post-order ensures both subtrees are freed before releasing the parent."},{id:20,question:"Can Huffman Coding produce multiple different valid codebooks for the exact same frequency table?",options:["Yes: ties in Min-Heap frequencies or swapping left/right (0/1) branches yield different codes with the exact same optimal total bit length","No: the Huffman tree is always mathematically unique down to every 0 and 1 bit","Only if the input length N is a prime number","Only when fixed-length codes are shorter than Huffman codes"],answer:"Yes: ties in Min-Heap frequencies or swapping left/right (0/1) branches yield different codes with the exact same optimal total bit length",explanation:"Swapping left/right children flips 0s and 1s without changing codeword lengths, and breaking frequency ties differently changes subtree shapes while preserving minimum weighted path length."},{id:21,question:"In the Kraft-McMillan inequality for a binary prefix-free code with codeword lengths l_1, l_2, ..., l_k, what condition holds for any completed Huffman tree (k >= 2)?",options:["Sum of 2^(-l_i) over all k symbols equals exactly 1","Sum of 2^(-l_i) is strictly greater than k","Sum of l_i equals 2^k","Product of l_i equals 1"],answer:"Sum of 2^(-l_i) over all k symbols equals exactly 1",explanation:"Because a Huffman tree for k >= 2 is a full binary tree (every internal node has 2 children), its leaves partition the entire probability space so sum(2^-l_i) = 1."},{id:22,question:"Why might Huffman compression make a very tiny 10-byte file LARGER instead of smaller on disk?",options:["The compressed file must also store the codebook or frequency header so the decoder can reconstruct the tree","Huffman trees always pad every character to 16 bits","Min-Heap nodes take 64 bytes inside the output bitstream","Huffman coding is lossy on files under 1 KB"],answer:"The compressed file must also store the codebook or frequency header so the decoder can reconstruct the tree",explanation:"Without storing the frequency table or canonical code lengths in the file header, a decoder cannot rebuild the Huffman tree; on tiny inputs, header overhead outweighs payload savings."},{id:23,question:"If symbol frequencies are already given in sorted non-decreasing order, can a Huffman tree be constructed faster than O(k log k)?",options:["Yes, in O(k) time using two FIFO queues (one for sorted leaves, one for newly merged internal nodes)","No, Omega(k log k) is an unbreakable lower bound even for sorted frequencies","Yes, in O(1) time without visiting all k symbols","Only by using a Max-Heap instead of a Min-Heap"],answer:"Yes, in O(k) time using two FIFO queues (one for sorted leaves, one for newly merged internal nodes)",explanation:"Since newly merged parent sums are monotonically non-decreasing, the two smallest nodes at every step always sit at the fronts of the two queues, allowing O(1) extraction per merge."},{id:24,question:"In `minHeapify(heap, idx)` for a 0-indexed array storing `HuffmanNode *`, what are the left and right child indices?",options:["left = 2 * idx + 1 and right = 2 * idx + 2","left = 2 * idx and right = 2 * idx + 1","left = idx / 2 and right = idx / 2 + 1","left = idx + 1 and right = idx + 2"],answer:"left = 2 * idx + 1 and right = 2 * idx + 2",explanation:"In a 0-indexed binary heap stored in a contiguous C array, node `idx` has children at `2*idx + 1` and `2*idx + 2`, and parent at `(idx - 1) / 2`."},{id:25,question:"Which statement accurately describes the optimality of Huffman Coding?",options:["Among all instantaneous (prefix-free) symbol-by-symbol codes, Huffman coding produces the minimum expected codeword length","Huffman coding always achieves a 90% compression ratio regardless of input entropy","Huffman coding is a lossy compression algorithm like JPEG","Huffman coding always outperforms LZ77 + Huffman (DEFLATE) on repeated substrings"],answer:"Among all instantaneous (prefix-free) symbol-by-symbol codes, Huffman coding produces the minimum expected codeword length",explanation:"Huffman's greedy algorithm is mathematically proven optimal for symbol-by-symbol prefix-free lossless coding, though multi-symbol dictionary methods like LZ77 (used alongside Huffman in ZIP/PNG) capture repeated phrases too."}],Qe=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE: HUFFMAN CODING & PREFIX CODE TREES\r
Course: Data Structures & Algorithms in C (Module 002_002 · Topic 4)\r
Mentor: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. THE CORE IDEA: WHY VARIABLE-LENGTH PREFIX CODES WIN\r
--------------------------------------------------------------------------------\r
Suppose we want to compress a 100-character message containing 6 distinct symbols:\r
  a: 5,  b: 9,  c: 12,  d: 13,  e: 16,  f: 45   (Total = 100 characters)\r
\r
* 8-bit ASCII fixed-length encoding:\r
    100 * 8 = 800 bits.\r
* 3-bit fixed-length encoding (since ceil(log2(6)) = 3):\r
    100 * 3 = 300 bits.\r
* Huffman Variable-Length Prefix-Free Encoding:\r
    Give 'f' (freq 45) a tiny 1-bit code, and give rare 'a' (5) and 'b' (9)\r
    longer 4-bit codes!\r
    Total = 45*1 + 12*3 + 13*3 + 16*3 + 5*4 + 9*4\r
          = 45 + 36 + 39 + 48 + 20 + 36 = 224 bits!\r
    -> Saves 25.3% over 3-bit fixed-length and 72.0% over 8-bit ASCII!\r
\r
WHY "PREFIX-FREE" MATTERS:\r
If 'a' = "0", 'b' = "1", and 'c' = "01", then the bitstream "01" is ambiguous\r
(is it "ab" or "c"?). To decode WITHOUT delimiter spaces, NO codeword may be\r
a prefix of any other codeword.\r
By placing ALL real characters exclusively at the LEAVES of a binary tree\r
(and storing only frequency sums at internal nodes), no leaf is ever an\r
ancestor of another leaf -> Prefix-Free Property is guaranteed!\r
\r
\r
2. THE 3-STAGE HUFFMAN CONSTRUCTION PIPELINE\r
--------------------------------------------------------------------------------\r
STAGE 1: Frequency Counting (O(N) time, O(256) space)\r
  Scan the input buffer once using an array \`int freq[256] = {0}\`.\r
  Always cast to \`(unsigned char)text[i]\` before indexing \`freq[...]\`, because\r
  signed \`char\` can be negative for extended bytes (>= 128), causing UB!\r
\r
STAGE 2: Greedy Bottom-Up Tree Construction via Min-Heap (O(k log k) time)\r
  Let k = number of distinct characters with freq > 0.\r
  1. Create k leaf nodes (ch, freq, isLeaf = 1) and build a Min-Heap keyed by\r
     frequency (O(k) using Floyd's bottom-up heapify).\r
  2. Repeat (k - 1) times while heap.size > 1:\r
       a. left  = extractMin(heap)   // smallest frequency\r
       b. right = extractMin(heap)   // second-smallest frequency\r
       c. parent = createNode('*', left->freq + right->freq, isLeaf=0, left, right)\r
       d. insertMinHeap(heap, parent)\r
  3. The single remaining node in the heap is the Huffman Tree Root!\r
\r
STAGE 3: Prefix Code Generation via DFS (O(k) time)\r
  Walk from root to every leaf:\r
    - Stepping to \`left\` appends '0'\r
    - Stepping to \`right\` appends '1'\r
    - Reaching a leaf records the accumulated bit string in \`codeTable[root->ch]\`.\r
\r
\r
3. STEP-BY-STEP WORKED TRACE: {a:5, b:9, c:12, d:13, e:16, f:45}\r
--------------------------------------------------------------------------------\r
Initial Min-Heap (size 6): [ a:5, b:9, c:12, d:13, e:16, f:45 ]\r
\r
Merge 1: Extract (a:5) & (b:9)   -> Internal (*:14) -> Heap: [ c:12, d:13, *:14, e:16, f:45 ]\r
Merge 2: Extract (c:12) & (d:13) -> Internal (*:25) -> Heap: [ *:14, e:16, *:25, f:45 ]\r
Merge 3: Extract (*:14) & (e:16) -> Internal (*:30) -> Heap: [ *:25, *:30, f:45 ]\r
Merge 4: Extract (*:25) & (*:30) -> Internal (*:55) -> Heap: [ f:45, *:55 ]\r
Merge 5: Extract (f:45) & (*:55) -> Root (*:100)    -> Heap: [ *:100 ] (DONE!)\r
\r
Resulting Huffman Tree (0 = Left, 1 = Right):\r
\r
                     (*:100)\r
                    0/     \\1\r
                 [f:45]   (*:55)\r
                         0/     \\1\r
                      (*:25)    (*:30)\r
                     0/   \\1   0/    \\1\r
                  [c:12][d:13](*:14) [e:16]\r
                              0/  \\1\r
                           [a:5]  [b:9]\r
\r
Generated Prefix Codes:\r
  f (45) -> 0      (1 bit)   -> 45 * 1 = 45 bits\r
  c (12) -> 100    (3 bits)  -> 12 * 3 = 36 bits\r
  d (13) -> 101    (3 bits)  -> 13 * 3 = 39 bits\r
  a ( 5) -> 1100   (4 bits)  ->  5 * 4 = 20 bits\r
  b ( 9) -> 1101   (4 bits)  ->  9 * 4 = 36 bits\r
  e (16) -> 111    (3 bits)  -> 16 * 3 = 48 bits\r
  Total Bits = 224 bits (Avg = 2.24 bits/char).\r
\r
\r
4. DECODING & INVARIANTS\r
--------------------------------------------------------------------------------\r
* Decoding is a stateless tree walk from \`root\`:\r
    Read next bit: '0' -> curr = curr->left; '1' -> curr = curr->right.\r
    When \`curr->isLeaf == 1\`, emit \`curr->ch\` and reset \`curr = root\`!\r
* Total nodes in a Huffman tree with k >= 1 unique symbols:\r
    Always exact Full Binary Tree with k leaves and (k - 1) internal nodes\r
    = (2k - 1) total nodes!\r
* Min-Heap Capacity Bound:\r
    Each merge pops 2 nodes and pushes 1 node (net change = -1).\r
    Therefore, heap size NEVER exceeds initial k (at most 256 for 8-bit bytes).\r
\r
\r
5. CORNER CASES & C IMPLEMENTATION TRAPS\r
--------------------------------------------------------------------------------\r
1. Single Unique Symbol (k = 1, e.g., "AAAA"):\r
   The \`while (heap->size > 1)\` loop runs 0 times! The root itself is a leaf at\r
   DFS depth 0. If not handled, the generated code would be "" (0 bits), making\r
   decoding impossible! Fix: if (root->isLeaf && depth == 0) assign code "0".\r
2. Signed \`char\` Array Index Trap:\r
   On platforms where \`char\` is signed (-128..127), \`freq[str[i]]\` accesses\r
   negative indices for extended ASCII/UTF-8 bytes! Always cast \`(unsigned char)\`.\r
3. Memory Leaks on Tree & Codebook:\r
   Every \`HuffmanNode\` is \`malloc\`ed; free the tree via post-order traversal\r
   (\`freeTree(left); freeTree(right); free(root);\`) and free every non-NULL\r
   entry in \`codeTable[256]\`.\r
4. Small-File Header Overhead:\r
   In real file formats, the codebook or frequency table must be stored in the\r
   compressed file header so the decoder can rebuild the exact same tree. For\r
   very short strings, header size can exceed bit savings.\r
\r
\r
6. COMPLEXITY SUMMARY (N = input length, k = unique symbols <= 256)\r
--------------------------------------------------------------------------------\r
Phase                     | Time Complexity | Auxiliary Space\r
--------------------------+-----------------+---------------------------------\r
Frequency Count           | O(N)            | O(Sigma) = O(256) = O(1)\r
Build Initial Min-Heap    | O(k)            | O(k) heap pointer array\r
(k - 1) Greedy Merges     | O(k log k)      | O(k) tree nodes (2k - 1 total)\r
DFS Prefix Code Gen       | O(k)            | O(h) recursion stack (h <= k-1)\r
Encoding (Table Lookup)   | O(N)            | O(Total Encoded Bits)\r
Decoding (Tree Walk)      | O(B)            | O(1) cursor + output buffer\r
\r
Note: If symbols are ALREADY sorted by frequency, Huffman tree construction\r
can even be done in O(k) time using two FIFO queues (one for sorted leaves,\r
one for merged internal nodes)! With a Min-Heap, it is O(k log k), which for\r
k <= 256 takes microseconds.\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,we=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
#define ALPHABET_SIZE 256\r
\r
typedef struct HuffmanNode {\r
    unsigned char ch;\r
    int freq;\r
    int isLeaf;\r
    struct HuffmanNode *left;\r
    struct HuffmanNode *right;\r
} HuffmanNode;\r
\r
typedef struct {\r
    int size;\r
    int capacity;\r
    HuffmanNode **array;\r
} MinHeap;\r
\r
static HuffmanNode *createNode(unsigned char ch, int freq, int isLeaf,\r
                               HuffmanNode *left, HuffmanNode *right) {\r
    HuffmanNode *node = (HuffmanNode *)malloc(sizeof(*node));\r
    if (!node) {\r
        fprintf(stderr, "Memory allocation failed for HuffmanNode.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    node->ch = ch;\r
    node->freq = freq;\r
    node->isLeaf = isLeaf;\r
    node->left = left;\r
    node->right = right;\r
    return node;\r
}\r
\r
static MinHeap *createMinHeap(int capacity) {\r
    MinHeap *heap = (MinHeap *)malloc(sizeof(*heap));\r
    if (!heap) {\r
        fprintf(stderr, "Memory allocation failed for MinHeap.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    heap->size = 0;\r
    heap->capacity = capacity > 0 ? capacity : 1;\r
    heap->array = (HuffmanNode **)malloc((size_t)heap->capacity * sizeof(*heap->array));\r
    if (!heap->array) {\r
        fprintf(stderr, "Memory allocation failed for MinHeap array.\\n");\r
        free(heap);\r
        exit(EXIT_FAILURE);\r
    }\r
    return heap;\r
}\r
\r
static void swapNodes(HuffmanNode **a, HuffmanNode **b) {\r
    HuffmanNode *tmp = *a;\r
    *a = *b;\r
    *b = tmp;\r
}\r
\r
static void minHeapify(MinHeap *heap, int idx) {\r
    int smallest = idx;\r
    int left = 2 * idx + 1;\r
    int right = 2 * idx + 2;\r
\r
    if (left < heap->size && heap->array[left]->freq < heap->array[smallest]->freq) {\r
        smallest = left;\r
    }\r
    if (right < heap->size && heap->array[right]->freq < heap->array[smallest]->freq) {\r
        smallest = right;\r
    }\r
    if (smallest != idx) {\r
        swapNodes(&heap->array[idx], &heap->array[smallest]);\r
        minHeapify(heap, smallest);\r
    }\r
}\r
\r
static HuffmanNode *extractMin(MinHeap *heap) {\r
    if (heap->size <= 0) {\r
        return NULL;\r
    }\r
    HuffmanNode *minNode = heap->array[0];\r
    heap->array[0] = heap->array[heap->size - 1];\r
    heap->size--;\r
    if (heap->size > 0) {\r
        minHeapify(heap, 0);\r
    }\r
    return minNode;\r
}\r
\r
static void insertMinHeap(MinHeap *heap, HuffmanNode *node) {\r
    if (heap->size >= heap->capacity) {\r
        fprintf(stderr, "MinHeap capacity overflow.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    int i = heap->size;\r
    heap->array[i] = node;\r
    heap->size++;\r
\r
    while (i > 0) {\r
        int parent = (i - 1) / 2;\r
        if (heap->array[parent]->freq <= heap->array[i]->freq) {\r
            break;\r
        }\r
        swapNodes(&heap->array[parent], &heap->array[i]);\r
        i = parent;\r
    }\r
}\r
\r
static void buildMinHeap(MinHeap *heap) {\r
    for (int i = (heap->size / 2) - 1; i >= 0; i--) {\r
        minHeapify(heap, i);\r
    }\r
}\r
\r
static void generateCodes(const HuffmanNode *root, char *buffer, int depth,\r
                          char *codeTable[ALPHABET_SIZE], int tracePrint) {\r
    if (!root) {\r
        return;\r
    }\r
\r
    if (root->isLeaf) {\r
        /* Corner case: single unique symbol gets code "0" (1 bit) */\r
        if (depth == 0) {\r
            buffer[0] = '0';\r
            buffer[1] = '\\0';\r
        } else {\r
            buffer[depth] = '\\0';\r
        }\r
\r
        size_t len = strlen(buffer);\r
        codeTable[root->ch] = (char *)malloc(len + 1);\r
        if (!codeTable[root->ch]) {\r
            fprintf(stderr, "Memory allocation failed for code string.\\n");\r
            exit(EXIT_FAILURE);\r
        }\r
        memcpy(codeTable[root->ch], buffer, len + 1);\r
\r
        if (tracePrint) {\r
            if (root->ch == ' ') {\r
                printf("  ' ' (space) | freq = %3d | code = %-10s | len = %zu bits\\n",\r
                       root->freq, codeTable[root->ch], len);\r
            } else {\r
                printf("  '%c'         | freq = %3d | code = %-10s | len = %zu bits\\n",\r
                       root->ch, root->freq, codeTable[root->ch], len);\r
            }\r
        }\r
        return;\r
    }\r
\r
    buffer[depth] = '0';\r
    generateCodes(root->left, buffer, depth + 1, codeTable, tracePrint);\r
\r
    buffer[depth] = '1';\r
    generateCodes(root->right, buffer, depth + 1, codeTable, tracePrint);\r
}\r
\r
static HuffmanNode *buildHuffmanTreeFromFreqs(const unsigned char symbols[],\r
                                              const int freqs[], int count,\r
                                              int traceMerges) {\r
    if (count <= 0) {\r
        return NULL;\r
    }\r
\r
    MinHeap *heap = createMinHeap(count);\r
    for (int i = 0; i < count; i++) {\r
        heap->array[i] = createNode(symbols[i], freqs[i], 1, NULL, NULL);\r
    }\r
    heap->size = count;\r
    buildMinHeap(heap);\r
\r
    int step = 1;\r
    while (heap->size > 1) {\r
        HuffmanNode *left = extractMin(heap);\r
        HuffmanNode *right = extractMin(heap);\r
        HuffmanNode *merged = createNode('*', left->freq + right->freq, 0, left, right);\r
        insertMinHeap(heap, merged);\r
\r
        if (traceMerges) {\r
            char lLabel = left->isLeaf ? (char)left->ch : '*';\r
            char rLabel = right->isLeaf ? (char)right->ch : '*';\r
            printf("  Merge %d: (%c:%d) + (%c:%d) -> internal(*:%d) | heap size = %d\\n",\r
                   step++, lLabel, left->freq, rLabel, right->freq,\r
                   merged->freq, heap->size);\r
        }\r
    }\r
\r
    HuffmanNode *root = extractMin(heap);\r
    free(heap->array);\r
    free(heap);\r
    return root;\r
}\r
\r
static void freeHuffmanTree(HuffmanNode *root) {\r
    if (!root) {\r
        return;\r
    }\r
    freeHuffmanTree(root->left);\r
    freeHuffmanTree(root->right);\r
    free(root);\r
}\r
\r
static void freeCodeTable(char *codeTable[ALPHABET_SIZE]) {\r
    for (int i = 0; i < ALPHABET_SIZE; i++) {\r
        free(codeTable[i]);\r
        codeTable[i] = NULL;\r
    }\r
}\r
\r
static void runClrsBenchmark(void) {\r
    printf("=== PART 1: Classic CLRS Huffman Construction Trace ===\\n");\r
    const unsigned char symbols[] = {'a', 'b', 'c', 'd', 'e', 'f'};\r
    const int freqs[] = {5, 9, 12, 13, 16, 45};\r
    const int count = (int)(sizeof(symbols) / sizeof(symbols[0]));\r
\r
    HuffmanNode *root = buildHuffmanTreeFromFreqs(symbols, freqs, count, 1);\r
\r
    char *codeTable[ALPHABET_SIZE] = {NULL};\r
    char buffer[ALPHABET_SIZE + 1];\r
    printf("\\nGenerated Prefix-Free Codes:\\n");\r
    generateCodes(root, buffer, 0, codeTable, 1);\r
\r
    int totalChars = 0;\r
    int huffmanBits = 0;\r
    for (int i = 0; i < count; i++) {\r
        int f = freqs[i];\r
        int len = (int)strlen(codeTable[symbols[i]]);\r
        totalChars += f;\r
        huffmanBits += f * len;\r
    }\r
\r
    int fixed3Bits = totalChars * 3;\r
    int ascii8Bits = totalChars * 8;\r
    double savingsVsFixed = 100.0 * (fixed3Bits - huffmanBits) / fixed3Bits;\r
    double savingsVsAscii = 100.0 * (ascii8Bits - huffmanBits) / ascii8Bits;\r
\r
    printf("\\nBit Savings Summary (Total symbols = %d):\\n", totalChars);\r
    printf("  8-bit ASCII fixed   : %d bits\\n", ascii8Bits);\r
    printf("  3-bit fixed (6 sym) : %d bits\\n", fixed3Bits);\r
    printf("  Huffman variable    : %d bits (saves %.1f%% vs 3-bit, %.1f%% vs ASCII)\\n\\n",\r
           huffmanBits, savingsVsFixed, savingsVsAscii);\r
\r
    freeCodeTable(codeTable);\r
    freeHuffmanTree(root);\r
}\r
\r
static void runStringRoundTrip(const char *text) {\r
    printf("=== PART 2: Frequency Count, Encode & Decode Round-Trip ===\\n");\r
    printf("Input Text (%zu chars): \\"%s\\"\\n", strlen(text), text);\r
\r
    int freqMap[ALPHABET_SIZE] = {0};\r
    size_t textLen = strlen(text);\r
    for (size_t i = 0; i < textLen; i++) {\r
        /* Cast to unsigned char prevents negative array indexing for bytes >= 128 */\r
        freqMap[(unsigned char)text[i]]++;\r
    }\r
\r
    unsigned char symbols[ALPHABET_SIZE];\r
    int freqs[ALPHABET_SIZE];\r
    int uniqueCount = 0;\r
    for (int i = 0; i < ALPHABET_SIZE; i++) {\r
        if (freqMap[i] > 0) {\r
            symbols[uniqueCount] = (unsigned char)i;\r
            freqs[uniqueCount] = freqMap[i];\r
            uniqueCount++;\r
        }\r
    }\r
\r
    HuffmanNode *root = buildHuffmanTreeFromFreqs(symbols, freqs, uniqueCount, 0);\r
    if (!root) {\r
        printf("Empty input string: nothing to encode.\\n");\r
        return;\r
    }\r
\r
    char *codeTable[ALPHABET_SIZE] = {NULL};\r
    char scratch[ALPHABET_SIZE + 1];\r
    printf("\\nPrefix Codebook (%d unique symbols):\\n", uniqueCount);\r
    generateCodes(root, scratch, 0, codeTable, 1);\r
\r
    size_t encodedBitsLen = 0;\r
    for (size_t i = 0; i < textLen; i++) {\r
        encodedBitsLen += strlen(codeTable[(unsigned char)text[i]]);\r
    }\r
\r
    char *encoded = (char *)malloc(encodedBitsLen + 1);\r
    char *decoded = (char *)malloc(textLen + 1);\r
    if (!encoded || !decoded) {\r
        fprintf(stderr, "Memory allocation failed for bit buffers.\\n");\r
        free(encoded);\r
        free(decoded);\r
        freeCodeTable(codeTable);\r
        freeHuffmanTree(root);\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    size_t writePos = 0;\r
    for (size_t i = 0; i < textLen; i++) {\r
        const char *code = codeTable[(unsigned char)text[i]];\r
        size_t clen = strlen(code);\r
        memcpy(encoded + writePos, code, clen);\r
        writePos += clen;\r
    }\r
    encoded[writePos] = '\\0';\r
\r
    /* Decode bit-by-bit by walking the Huffman tree from root to leaf */\r
    size_t outPos = 0;\r
    const HuffmanNode *curr = root;\r
    for (size_t i = 0; i < encodedBitsLen; i++) {\r
        if (root->isLeaf) {\r
            decoded[outPos++] = (char)root->ch;\r
            continue;\r
        }\r
        curr = (encoded[i] == '0') ? curr->left : curr->right;\r
        if (curr->isLeaf) {\r
            decoded[outPos++] = (char)curr->ch;\r
            curr = root;\r
        }\r
    }\r
    decoded[outPos] = '\\0';\r
\r
    printf("\\nEncoded Bitstream (%zu bits vs %zu ASCII bits):\\n  %s\\n",\r
           encodedBitsLen, textLen * 8, encoded);\r
    printf("Decoded Text:\\n  \\"%s\\"\\n", decoded);\r
    printf("Lossless Integrity Check: %s\\n",\r
           strcmp(text, decoded) == 0 ? "PASS (exact byte match)" : "FAIL");\r
\r
    free(encoded);\r
    free(decoded);\r
    freeCodeTable(codeTable);\r
    freeHuffmanTree(root);\r
}\r
\r
int main(void) {\r
    runClrsBenchmark();\r
    runStringRoundTrip("BARRACKPORE LAB HUFFMAN");\r
    return 0;\r
}\r
`,ve=[{id:"clrs",label:"CLRS Classic (6 symbols)",sourceText:null,entries:[{ch:"a",freq:5},{ch:"b",freq:9},{ch:"c",freq:12},{ch:"d",freq:13},{ch:"e",freq:16},{ch:"f",freq:45}]},{id:"mississippi",label:'"MISSISSIPPI"',sourceText:"MISSISSIPPI",entries:null},{id:"abracadabra",label:'"ABRACADABRA"',sourceText:"ABRACADABRA",entries:null},{id:"single",label:'Corner Case: "AAAA"',sourceText:"AAAA",entries:null}];function je(i){const a=new Map;for(const n of i)a.set(n,(a.get(n)||0)+1);return Array.from(a.entries()).sort((n,r)=>n[1]-r[1]||n[0].localeCompare(r[0])).map(([n,r])=>({ch:n,freq:r}))}function Y(i){return i===" "?"SPC":i===`
`?"\\n":i==="	"?"\\t":i}function re(i,a){return i.freq!==a.freq?i.freq-a.freq:i.order-a.order}function me(i,a){let n=a;const r=2*a+1,x=2*a+2;r<i.length&&re(i[r],i[n])<0&&(n=r),x<i.length&&re(i[x],i[n])<0&&(n=x),n!==a&&([i[a],i[n]]=[i[n],i[a]],me(i,n))}function Ve(i){const a=[...i];for(let n=Math.floor(a.length/2)-1;n>=0;n--)me(a,n);return a}function ie(i){if(i.length===0)return null;const a=i[0],n=i.pop();return i.length>0&&(i[0]=n,me(i,0)),a}function Ye(i,a){i.push(a);let n=i.length-1;for(;n>0;){const r=Math.floor((n-1)/2);if(re(i[r],i[n])<=0)break;[i[r],i[n]]=[i[n],i[r]],n=r}}function ke(i){if(i.length<2)return[];const a=[...i],n=ie(a),r=ie(a);return[n.id,r.id]}function Xe(i){let a=1;const n=i.map((f,N)=>({id:a++,order:N,ch:f.ch,freq:f.freq,isLeaf:!0,left:null,right:null}));let r=Ve(n);const x=[{step:0,heap:[...r],nextTwoIds:ke(r),justMergedIds:[],justCreatedId:null,narration:r.length===1?`Single-symbol corner case: Min-Heap has 1 leaf ('${Y(r[0].ch)}': ${r[0].freq}). No merges needed — assign 1-bit code "0".`:`Initialized Min-Heap with ${r.length} symbol leaves. Ready to extract the two smallest frequencies.`}];let t=1,c=n.length;for(;r.length>1;){const f=[...r],N=ie(f),I=ie(f),u={id:a++,order:c++,ch:"*",freq:N.freq+I.freq,isLeaf:!1,left:N,right:I};Ye(f,u),r=f;const L=N.isLeaf?`'${Y(N.ch)}':${N.freq}`:`(*:${N.freq})`,b=I.isLeaf?`'${Y(I.ch)}':${I.freq}`:`(*:${I.freq})`;x.push({step:t,heap:[...r],nextTwoIds:ke(r),justMergedIds:[N.id,I.id],justCreatedId:u.id,narration:`Merge #${t}: Extracted ${L} & ${b} → Created internal node (*:${u.freq}) → Re-inserted into Min-Heap (size = ${r.length}).`}),t++}return x}function Ze(i){if(!i)return[];const a=[];function n(r,x,t){if(!r)return;const c=[...t,r.id];if(r.isLeaf){const f=x.length===0?"0":x;a.push({id:r.id,ch:r.ch,freq:r.freq,code:f,nodePath:c});return}n(r.left,x+"0",c),n(r.right,x+"1",c)}return n(i,"",[]),a.sort((r,x)=>r.code.length-x.code.length||x.freq-r.freq)}function Ke(i){const a=[],n=[];let r=0,x=0;const t=66,c=76,f=36,N=44;function I(k,v,O){if(!k)return null;if(v>x&&(x=v),k.isLeaf){const R=N+r*t,_=f+v*c;r+=1;const z={...k,x:R,y:_,depth:v,treeIdx:O};return a.push(z),z}const S=I(k.left,v+1,O),A=I(k.right,v+1,O),l=(S.x+A.x)/2,C=f+v*c,P={...k,x:l,y:C,depth:v,treeIdx:O};return a.push(P),n.push({fromId:P.id,toId:S.id,x1:l,y1:C,x2:S.x,y2:S.y,bit:"0"}),n.push({fromId:P.id,toId:A.id,x1:l,y1:C,x2:A.x,y2:A.y,bit:"1"}),P}const u=[...i].sort((k,v)=>re(k,v));u.forEach((k,v)=>{I(k,0,v),v<u.length-1&&(r+=.45)});const L=Math.max(660,N*2+Math.max(0,r-1)*t),b=Math.max(210,f+x*c+52);return{nodes:a,edges:n,width:L,height:b}}function Je(){const i=j.useRef([]),[a,n]=j.useState("clrs"),[r,x]=j.useState("BARRACKPORE"),[t,c]=j.useState(ve[0].entries),[f,N]=j.useState(null),[I,u]=j.useState(0),[L,b]=j.useState(null),[k,v]=j.useState("");j.useEffect(()=>{const s=new IntersectionObserver(q=>{q.forEach(d=>{d.isIntersecting&&d.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(q=>{q&&s.observe(q)}),()=>s.disconnect()},[]);const O=s=>{s&&!i.current.includes(s)&&i.current.push(s)},S=j.useMemo(()=>Xe(t),[t]),A=Math.min(I,S.length-1),l=S[A],C=l.heap.length===1,P=S.length-1,R=j.useMemo(()=>Ke(l.heap),[l]),_=j.useMemo(()=>C?Ze(l.heap[0]):[],[C,l]),z=j.useMemo(()=>{if(!L||!C)return new Set;const s=_.find(q=>q.id===L);return s?new Set(s.nodePath):new Set},[L,C,_]),D=j.useMemo(()=>{const s=t.reduce((U,B)=>U+B.freq,0),q=t.length,d=q<=1?1:Math.ceil(Math.log2(q)),p=s*d,w=s*8,T=C?_.reduce((U,B)=>U+B.freq*B.code.length,0):0,M=C&&s>0?(T/s).toFixed(2):"—",E=C&&p>0?((p-T)/p*100).toFixed(1):"0.0",$=C&&w>0?((w-T)/w*100).toFixed(1):"0.0";return{totalChars:s,uniqueCount:q,fixedBitWidth:d,fixedTotalBits:p,asciiTotalBits:w,huffmanTotalBits:T,avgBitsPerChar:M,savedVsFixed:E,savedVsAscii:$}},[t,C,_]),F=j.useMemo(()=>{const s=new Map;return _.forEach(q=>s.set(q.ch,q.code)),s},[_]),h=s=>{n(s.id),v(""),b(null),u(0),s.entries?(c(s.entries),N(null)):(c(je(s.sourceText)),N(s.sourceText))},o=()=>{const s=r;if(!s||s.length===0){v("Please type at least 1 character to count frequencies.");return}if(s.length>64){v("Please keep custom text at 64 characters or fewer for clear tree layout.");return}v(""),n("custom"),N(s),c(je(s)),b(null),u(0)},m=()=>{A<S.length-1&&(u(A+1),b(null))},H=()=>{A>0&&(u(A-1),b(null))},g=()=>{u(S.length-1),b(null)},y=()=>{u(0),b(null)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 4"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Huffman Coding Tree Construction: Frequency Counting, Min-Heap Extraction & Prefix Code Generation"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Turn skewed character counts into optimal variable-length binary codes using a Min-Heap, guarantee unambiguous decoding with the Prefix-Free property, and measure real bit savings."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-204"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"📮"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Telegraph Operator's Envelope Trick"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Don't Pay 8 Bits for Everything"}),e.jsxs("p",{className:"leading-relaxed",children:["ASCII gives every letter an equal 8-bit box, whether it appears 45 times (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"'f'"}),") or 5 times (",e.jsx("code",{className:"text-amber-300 font-mono",children:"'a'"}),"). Just like Samuel Morse gave ",e.jsx("code",{className:"font-mono",children:"'E'"})," a single dot (",e.jsx("code",{className:"font-mono",children:"."}),") and ",e.jsx("code",{className:"font-mono",children:"'Q'"})," a long pattern, common letters deserve tiny 1-bit or 2-bit codes!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Pair the Least-Used Letters First"}),e.jsxs("p",{className:"leading-relaxed",children:["A ",e.jsx("strong",{children:"Min-Heap"})," acts like an automatic sorting tray that always hands you the two lightest weights. Merge those two lightest nodes under a joint sum, drop the new bundle back in, and repeat—pushing rare letters down to deeper branches!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Leaves-Only = Zero Delimiters"}),e.jsxs("p",{className:"leading-relaxed",children:["In Morse code, operators pause between letters so ",e.jsx("code",{className:"font-mono",children:".-"})," isn't confused with ",e.jsx("code",{className:"font-mono",children:"ET"}),". Huffman puts characters ",e.jsx("strong",{children:"only at tree leaves"}),": once a path reaches a leaf, the symbol ends—no spaces needed!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, if ',e.jsx("code",{className:"text-cyan-300 font-mono",children:"'f'"})," gets ",e.jsx("code",{className:"font-mono",children:"0"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'c'"})," gets ",e.jsx("code",{className:"font-mono",children:"100"}),", how does the computer split a mashed-up stream like ",e.jsx("code",{className:"text-amber-300 font-mono",children:"0100111"}),' without commas between bits?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Trace it from the root! Read ',e.jsx("code",{className:"font-mono",children:"0"})," → you immediately hit leaf ",e.jsx("code",{className:"font-mono",children:"'f'"}),", emit it, and jump back to the root. Next read ",e.jsx("code",{className:"font-mono",children:"1 → 0 → 0"})," → leaf ",e.jsx("code",{className:"font-mono",children:"'c'"}),'! Because no leaf is ever an ancestor of another leaf, no codeword can ever masquerade as the start of a longer one."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"And why do we keep extracting from a ',e.jsx("strong",{children:"Min-Heap"})," instead of just calling ",e.jsx("code",{className:"font-mono",children:"qsort()"}),' on an array at every step?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Re-sorting at every step costs O(k² log k). A Min-Heap extracts the two minimums and inserts their combined parent in O(log k) per merge, finishing all k − 1 merges in ',e.jsx("strong",{children:"O(k log k)"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Abhronila & Debangshu:"})," ",e.jsxs("em",{children:['"Wait—we spotted two C traps too! If we compress ',e.jsx("code",{className:"font-mono",children:'"AAAA"'})," (just 1 unique symbol), the merge loop runs 0 times so DFS depth is 0—we must give it code ",e.jsx("code",{className:"font-mono",children:'"0"'}),"! And when counting frequencies in ",e.jsx("code",{className:"font-mono",children:"freq[256]"}),", we must cast ",e.jsx("code",{className:"font-mono",children:"(unsigned char)"}),` so bytes ≥ 128 don't become negative indices!"`]})]})]})]})]})}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌲"})," Interactive Huffman Compression Stepper"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Count frequencies → Extract 2 smallest from Min-Heap → Build Prefix Tree & inspect bit savings"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Merge Step:"," ",e.jsxs("strong",{className:"text-white",children:[A," / ",P]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-400",children:["Heap Size: ",e.jsx("strong",{className:"text-white",children:l.heap.length})]}),e.jsx("div",{className:`px-3 py-1.5 rounded-lg border font-semibold ${C?"bg-emerald-950/60 border-emerald-500/50 text-emerald-300":"bg-amber-950/50 border-amber-500/40 text-amber-300"}`,children:C?"Tree Complete ✓":"Building Tree..."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1",children:"Datasets:"}),ve.map(s=>e.jsx("button",{onClick:()=>h(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${a===s.id?"bg-cyan-600 text-slate-950 border-cyan-400 shadow":"bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-500/50"}`,children:s.label},s.id))]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[e.jsx("input",{type:"text",value:r,onChange:s=>x(s.target.value),placeholder:"Type custom text (e.g. DATA STRUCTURES)",className:"flex-1 min-w-[200px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm text-cyan-200 font-mono focus:outline-none focus:border-cyan-400"}),e.jsx("button",{onClick:o,className:"px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"Count Frequencies & Load"})]}),k&&e.jsx("p",{className:"text-xs text-rose-400 font-mono",children:k})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("button",{onClick:m,disabled:C,className:`px-4 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-md ${C?"bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed":"bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-950/60"}`,children:[e.jsx("span",{children:"🔀"}),e.jsx("span",{children:"Merge Two Smallest"})]}),e.jsx("button",{onClick:H,disabled:A===0,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 font-semibold text-sm border border-slate-700 transition-all",children:"⏮ Step Back"}),e.jsx("button",{onClick:g,disabled:C,className:"px-3.5 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 disabled:opacity-40 disabled:cursor-not-allowed text-cyan-300 font-semibold text-sm border border-cyan-700/60 transition-all",children:"⏭ Auto-Finish Tree"}),e.jsx("button",{onClick:y,className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-sm border border-slate-700 transition-all",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"text-base leading-none mt-0.5",children:"ℹ️"}),e.jsx("span",{children:l.narration})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4",children:[e.jsxs("div",{className:"lg:col-span-4 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:"Stage 1: Character Frequencies"}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["N = ",D.totalChars,", k = ",D.uniqueCount]})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:t.map(s=>e.jsxs("div",{className:"px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs flex items-center gap-1.5",children:[e.jsxs("span",{className:"text-emerald-300 font-bold",children:["'",Y(s.ch),"'"]}),e.jsx("span",{className:"text-slate-500",children:":"}),e.jsx("span",{className:"text-cyan-300 font-semibold",children:s.freq})]},s.ch))})]}),e.jsxs("div",{className:"lg:col-span-8 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Stage 2: Live Min-Heap Array (0-Indexed)"}),e.jsxs("div",{className:"flex items-center gap-3 text-[11px] font-mono",children:[e.jsx("span",{className:"text-amber-300",children:"■ Next 2 to Extract"}),e.jsx("span",{className:"text-emerald-300",children:"■ Just Merged"})]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2.5",children:l.heap.map((s,q)=>{const d=l.nextTwoIds.includes(s.id),p=l.justCreatedId===s.id;return e.jsxs("div",{className:`px-3 py-2 rounded-xl border font-mono text-xs flex flex-col items-center min-w-[68px] transition-all ${d?"bg-amber-950/50 border-amber-400 text-amber-200 shadow-md shadow-amber-950/50":p?"bg-emerald-950/50 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-950/50":"bg-slate-900 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{className:"text-[10px] text-slate-400",children:["idx[",q,"]"]}),e.jsx("span",{className:"font-bold text-sm",children:s.isLeaf?`'${Y(s.ch)}'`:"(*)"}),e.jsxs("span",{className:"text-[11px] text-cyan-300",children:["freq: ",s.freq]})]},s.id)})})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:C?"Completed Huffman Binary Tree (Hover/Click a leaf or code row to trace path)":"Min-Heap Forest (Each merge joins the 2 lightest trees under a new internal parent)"}),e.jsxs("div",{className:"flex items-center gap-4 text-[11px] font-mono",children:[e.jsx("span",{className:"text-cyan-400",children:"Left Edge = 0"}),e.jsx("span",{className:"text-amber-400",children:"Right Edge = 1"})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-lg bg-slate-950 border border-slate-900",children:e.jsxs("svg",{viewBox:`0 0 ${R.width} ${R.height}`,className:"w-full min-w-[540px] h-auto max-h-[420px]",role:"img","aria-label":"Huffman Coding Tree Visualization",children:[R.edges.map(s=>{const q=z.has(s.fromId)&&z.has(s.toId),d=(s.x1+s.x2)/2,p=(s.y1+s.y2)/2,w=q?"#34d399":s.bit==="0"?"#22d3ee":"#fbbf24";return e.jsxs("g",{children:[e.jsx("line",{x1:s.x1,y1:s.y1,x2:s.x2,y2:s.y2,stroke:w,strokeWidth:q?3.2:1.8,strokeOpacity:z.size>0&&!q?.25:.85}),e.jsx("circle",{cx:d,cy:p,r:10,fill:"#020617",stroke:w,strokeWidth:1.2,opacity:z.size>0&&!q?.35:1}),e.jsx("text",{x:d,y:p+3.5,textAnchor:"middle",fontSize:"11",fontWeight:"700",fontFamily:"monospace",fill:w,opacity:z.size>0&&!q?.35:1,children:s.bit})]},`${s.fromId}-${s.toId}`)}),R.nodes.map(s=>{const q=l.nextTwoIds.includes(s.id),d=l.justCreatedId===s.id,p=z.has(s.id),w=z.size>0&&!p;let T=s.isLeaf?"#064e3b":"#0f172a",M=s.isLeaf?"#34d399":"#38bdf8";return q?(T="#451a03",M="#fbbf24"):d&&(T="#065f46",M="#22d3ee"),p&&(T="#047857",M="#6ee7b7"),e.jsxs("g",{opacity:w?.3:1,onMouseEnter:()=>{s.isLeaf&&C&&b(s.id)},onMouseLeave:()=>{s.isLeaf&&C&&b(null)},onClick:()=>{s.isLeaf&&C&&b(E=>E===s.id?null:s.id)},style:{cursor:s.isLeaf&&C?"pointer":"default"},children:[e.jsx("circle",{cx:s.x,cy:s.y,r:s.isLeaf?22:19,fill:T,stroke:M,strokeWidth:p||q?2.8:2}),s.isLeaf?e.jsxs(e.Fragment,{children:[e.jsx("text",{x:s.x,y:s.y-2,textAnchor:"middle",fontSize:"12",fontWeight:"700",fontFamily:"monospace",fill:"#ecfeff",children:Y(s.ch)}),e.jsx("text",{x:s.x,y:s.y+12,textAnchor:"middle",fontSize:"10",fontFamily:"monospace",fill:"#a7f3d0",children:s.freq})]}):e.jsx("text",{x:s.x,y:s.y+4,textAnchor:"middle",fontSize:"12",fontWeight:"700",fontFamily:"monospace",fill:"#bae6fd",children:s.freq})]},s.id)})]})})]}),C?e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/90 border border-emerald-500/30 rounded-xl p-4 overflow-x-auto space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Stage 3: Generated Prefix-Free Binary Codes"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Hover any row to trace tree path"})]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-3",children:"Symbol"}),e.jsx("th",{className:"py-2 pr-3",children:"Freq"}),e.jsx("th",{className:"py-2 pr-3",children:"Huffman Code"}),e.jsx("th",{className:"py-2 pr-3",children:"Len"}),e.jsx("th",{className:"py-2",children:"Subtotal Bits"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/70",children:_.map(s=>{const q=L===s.id;return e.jsxs("tr",{onMouseEnter:()=>b(s.id),onMouseLeave:()=>b(null),className:`transition-colors cursor-pointer ${q?"bg-emerald-950/50":"hover:bg-slate-900/70"}`,children:[e.jsxs("td",{className:"py-2 pr-3 font-bold text-emerald-300",children:["'",Y(s.ch),"'"]}),e.jsx("td",{className:"py-2 pr-3 text-slate-300",children:s.freq}),e.jsx("td",{className:"py-2 pr-3",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700/60 text-cyan-300 font-bold",children:s.code})}),e.jsxs("td",{className:"py-2 pr-3 text-sky-300",children:[s.code.length," b"]}),e.jsxs("td",{className:"py-2 text-amber-300",children:[s.freq," × ",s.code.length," = ",s.freq*s.code.length]})]},s.id)})})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/90 border border-cyan-500/30 rounded-xl p-4 space-y-4",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Compression & Bit Savings Summary"}),e.jsxs("div",{className:"space-y-3 text-xs font-mono",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"8-bit ASCII Fixed"}),e.jsxs("span",{children:[D.asciiTotalBits," bits"]})]}),e.jsx("div",{className:"h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:"h-full bg-rose-500/80 w-full rounded-full"})})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsxs("span",{children:[D.fixedBitWidth,"-bit Fixed (",D.uniqueCount," sym)"]}),e.jsxs("span",{children:[D.fixedTotalBits," bits"]})]}),e.jsx("div",{className:"h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:"h-full bg-amber-500/85 rounded-full transition-all duration-500",style:{width:`${Math.min(100,Math.round(D.fixedTotalBits/D.asciiTotalBits*100))}%`}})})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-emerald-300 font-bold",children:[e.jsx("span",{children:"Huffman Variable-Length"}),e.jsxs("span",{children:[D.huffmanTotalBits," bits"]})]}),e.jsx("div",{className:"h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:"h-full bg-emerald-400 rounded-full transition-all duration-500",style:{width:`${Math.min(100,Math.max(4,Math.round(D.huffmanTotalBits/D.asciiTotalBits*100)))}%`}})})]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Avg Bits / Char"}),e.jsx("div",{className:"text-base font-bold text-cyan-300",children:D.avgBitsPerChar})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30",children:[e.jsx("div",{className:"text-[10px] text-emerald-300/80",children:"Saved vs Fixed / ASCII"}),e.jsxs("div",{className:"text-sm font-bold text-emerald-300",children:[D.savedVsFixed,"% / ",D.savedVsAscii,"%"]})]})]}),f&&e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5",children:[e.jsxs("div",{className:"text-[10px] font-mono uppercase text-sky-400",children:['Encoded Bitstream for "',f,'":']}),e.jsx("div",{className:"flex flex-wrap gap-1 font-mono text-[11px] break-all",children:Array.from(f).map((s,q)=>e.jsx("span",{title:`'${Y(s)}' → ${F.get(s)}`,className:"px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300",children:F.get(s)},q))})]})]})]}):e.jsx("div",{className:"bg-slate-950/70 border border-amber-500/30 rounded-xl p-4 text-xs sm:text-sm font-mono text-amber-300 flex items-center justify-between gap-4",children:e.jsxs("span",{children:["⏳ ",P-A," merge",P-A===1?"":"s"," remaining. Click ",e.jsx("strong",{children:"Merge Two Smallest"})," until heap size reaches 1 to generate prefix codes and bit savings."]})})]})}),e.jsxs("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Three-Stage Mechanics, Corner Cases & Complexity Bounds"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400",children:["1️⃣ Stage 1: Frequency Counting (",e.jsx("code",{className:"font-mono",children:"freq[256]"}),")"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A single linear pass counts occurrences of every byte in ",e.jsx("strong",{children:"O(N)"})," time. Using a flat 256-slot array gives O(1) increments with zero hash collisions."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300",children:"freq[(unsigned char)text[i]]++;"}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Only symbols with ",e.jsx("code",{className:"font-mono text-sky-300",children:"freq > 0"})," become leaf nodes in the Min-Heap."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Stage 2: Min-Heap Greedy Merges"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["With ",e.jsx("strong",{children:"k"})," distinct symbols, bottom-up ",e.jsx("code",{className:"font-mono text-sky-300",children:"buildMinHeap"})," runs in ",e.jsx("strong",{children:"O(k)"}),". The loop runs ",e.jsx("strong",{children:"k − 1"})," times:"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Extract 2 smallest nodes: ",e.jsx("code",{className:"font-mono",children:"left"})," & ",e.jsx("code",{className:"font-mono",children:"right"})," (2 × O(log k))."]}),e.jsxs("li",{children:["Create internal parent with weight ",e.jsx("code",{className:"font-mono",children:"left->freq + right->freq"}),"."]}),e.jsx("li",{children:"Re-insert parent (1 × O(log k)); heap size shrinks by 1 each step."}),e.jsxs("li",{children:["Final tree always contains exact ",e.jsx("strong",{children:"2k − 1"})," nodes (k leaves, k − 1 internal)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"3️⃣ Stage 3: Prefix Code Generation & Decoding"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A single ",e.jsx("strong",{children:"O(k)"})," DFS records ",e.jsx("code",{className:"font-mono text-cyan-300",children:"'0'"})," for left edges and ",e.jsx("code",{className:"font-mono text-amber-300",children:"'1'"})," for right edges."]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Instantaneous Decoding:"})," Walk from root bit-by-bit; when ",e.jsx("code",{className:"font-mono",children:"curr->isLeaf"})," is true, emit symbol and reset to ",e.jsx("code",{className:"font-mono",children:"root"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Kraft-McMillan Equality:"})," For k ≥ 2, ",e.jsx("code",{className:"font-mono",children:"Σ 2^(-len_i) = 1"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Non-Uniqueness:"})," Swapping 0/1 branches or tie-breaking yields equally optimal bit totals."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Critical Corner Cases & C Traps"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Single Unique Character (",e.jsx("code",{className:"font-mono text-amber-300",children:'"AAAA"'}),"):"]})," Merge loop runs 0 times! Guard ",e.jsx("code",{className:"font-mono",children:"if (depth == 0)"})," to emit ",e.jsx("code",{className:"font-mono",children:'"0"'})," instead of an empty 0-bit code."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Signed ",e.jsx("code",{className:"font-mono",children:"char"})," UB:"]})," Always cast ",e.jsx("code",{className:"font-mono",children:"(unsigned char)"})," before indexing ",e.jsx("code",{className:"font-mono",children:"freq[256]"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Sentinel Character Clash:"})," Use an explicit ",e.jsx("code",{className:"font-mono",children:"isLeaf"})," flag instead of ",e.jsx("code",{className:"font-mono",children:"ch != '*'"})," so ",e.jsx("code",{className:"font-mono",children:"'*'"})," or ",e.jsx("code",{className:"font-mono",children:"'$'"})," can be compressed safely."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Post-Order Cleanup:"})," Free children before parent in ",e.jsx("code",{className:"font-mono",children:"freeHuffmanTree()"})," to prevent Use-After-Free bugs."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-base font-bold text-cyan-300 mb-3",children:"Asymptotic Complexity & Structural Summary (N = Input Length, k = Unique Symbols ≤ 256)"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Pipeline Phase"}),e.jsx("th",{className:"py-2 pr-4",children:"Time Complexity"}),e.jsx("th",{className:"py-2 pr-4",children:"Auxiliary Space"}),e.jsx("th",{className:"py-2",children:"Key Invariant"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"Frequency Counting"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(256) = O(1)"}),e.jsx("td",{className:"py-2.5",children:"Direct lookup via (unsigned char) index"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"Build Initial Min-Heap"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"O(k)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(k) pointers"}),e.jsx("td",{className:"py-2.5",children:"Heap capacity never exceeds k"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"k − 1 Greedy Merges"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(k log k)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(2k − 1) nodes"}),e.jsx("td",{className:"py-2.5",children:"2 extractMin + 1 insertMin per merge"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"DFS Prefix Code Gen"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(k)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(h), h ≤ k − 1"}),e.jsx("td",{className:"py-2.5",children:"Worst-case height k − 1 on Fibonacci weights"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"Encode / Decode"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N) / O(B bits)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(B) bitstream"}),e.jsx("td",{className:"py-2.5",children:"Lossless prefix-free tree walk"})]})]})]})]})]}),e.jsxs("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(te,{code:we,initialCode:we,title:"huffman_coding_demo.c"})]}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:Ge})}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{content:Qe,filename:"huffman_coding_note.txt",title:"DSA Topic Note: Huffman Coding Tree Construction & Prefix Code Generation"})}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{})})]})]})}const ot=Object.freeze(Object.defineProperty({__proto__:null,default:Je},Symbol.toStringTag,{value:"Module"}));export{nt as T,st as a,rt as b,it as c,ot as d};
