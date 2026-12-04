import{b as g,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as $}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as _}from"./FAQTemplate-16IfroqC.js";import{P as G}from"./PlainTextPrint-C6NaUtnE.js";import{E as Y}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const X=[{id:1,question:"Why can a Binary Heap be stored inside a flat 1D array without any left or right child pointers?",options:["Because a Binary Heap is always a Complete Binary Tree with no gaps between levels from left to right","Because every node in a Binary Heap has at most one child","Because Binary Heaps are always sorted in ascending order from index 0 to N - 1","Because C compilers automatically convert tree structs into contiguous arrays"],answer:"Because a Binary Heap is always a Complete Binary Tree with no gaps between levels from left to right",explanation:"A Complete Binary Tree fills every level completely except possibly the last level, which fills strictly from left to right. This guarantees a gapless 1-to-1 level-order mapping onto array indices 0..N-1."},{id:2,question:"In a 0-based 1D array representation of a Binary Heap, what is the index of the left child of a node at index i?",options:["2 * i + 1","2 * i","2 * i + 2","(i - 1) / 2"],answer:"2 * i + 1",explanation:"In 0-based indexing, root is at 0, its children are at 1 and 2. For any node at index i, its left child is at 2 * i + 1 and its right child is at 2 * i + 2."},{id:3,question:"In a 0-based Binary Heap array, what is the index of the right child of a node at index i?",options:["2 * i + 2","2 * i + 1","2 * i - 1","(i + 1) / 2"],answer:"2 * i + 2",explanation:"Since the left child of node i resides at 2 * i + 1, the right child immediately follows it in level-order at 2 * i + 2."},{id:4,question:"For any non-root node at 0-based index i (where i > 0) in a Binary Heap array, which expression computes its parent index using integer division?",options:["(i - 1) / 2","i / 2","(i + 1) / 2","2 * i - 1"],answer:"(i - 1) / 2",explanation:"Both a left child (2p + 1) and a right child (2p + 2) satisfy ((child - 1) / 2) == p under integer floor division for p >= 0."},{id:5,question:"In a 0-based Binary Heap containing N = 11 elements (indices 0..10), what are the parent, left child, and right child indices of the node at index 4?",options:["Parent: 1, Left: 9, Right: 10","Parent: 2, Left: 8, Right: 9","Parent: 1, Left: 8, Right: 9","Parent: 2, Left: 9, Right: 10"],answer:"Parent: 1, Left: 9, Right: 10",explanation:"Parent = (4 - 1) / 2 = 3 / 2 = 1. Left = 2 * 4 + 1 = 9. Right = 2 * 4 + 2 = 10. All three are within [0..10]."},{id:6,question:"What happens in C if you evaluate the 0-based parent formula (i - 1) / 2 when i = 0 without guarding for the root?",options:["It evaluates to 0 because C integer division truncates -1 / 2 toward zero","It evaluates to -1, triggering an automatic array bounds exception","It wraps around to INT_MAX","It causes a compile-time error"],answer:"It evaluates to 0 because C integer division truncates -1 / 2 toward zero",explanation:"In C, (-1) / 2 truncates toward zero and yields 0, NOT -1. If a sift-up loop fails to check i > 0, it will compare heap[0] with itself or misbehave."},{id:7,question:"In a 0-based Binary Heap of size N, which index range contains ONLY leaf nodes (nodes with zero children)?",options:["N / 2 to N - 1","0 to (N / 2) - 1","(N / 2) + 1 to N - 1","N - 2 to N - 1"],answer:"N / 2 to N - 1",explanation:"A node at index i is a leaf iff its left child 2 * i + 1 >= N, which reduces to i >= floor(N / 2). Thus indices N / 2 through N - 1 are all leaves."},{id:8,question:"In a 0-based Binary Heap with N = 12 nodes, which index is the LAST internal (non-leaf) node?",options:["5","6","4","11"],answer:"5",explanation:"Internal nodes occupy indices 0 to (N / 2) - 1. For N = 12, (12 / 2) - 1 = 5. Notice index 5 has left child 11 (< 12) and no right child (12 >= 12)."},{id:9,question:"If a 0-based Binary Heap has an EVEN number of elements N (for example N = 10), what is true about its last internal node at index (N / 2) - 1?",options:["It has a left child at index N - 1, but NO right child","It has a right child, but NO left child","It has both a left child and a right child","It is actually a leaf node with zero children"],answer:"It has a left child at index N - 1, but NO right child",explanation:"For even N, let i = (N / 2) - 1. Then 2*i + 1 = N - 1 (valid last element), while 2*i + 2 = N (out of bounds). That single-child node is a classic corner case!"},{id:10,question:"Given a 0-based Binary Heap array [5, 12, 9, 20, 15, 18, 10], which element is at index 2 and what is its right child?",options:["Value at index 2 is 9, and its right child is 10 at index 6","Value at index 2 is 12, and its right child is 15 at index 4","Value at index 2 is 9, and its right child is 18 at index 5","Value at index 2 is 5, and its right child is 9 at index 2"],answer:"Value at index 2 is 9, and its right child is 10 at index 6",explanation:"Index 2 holds 9. Its left child is at 2 * 2 + 1 = 5 (value 18), and its right child is at 2 * 2 + 2 = 6 (value 10)."},{id:11,question:"How can you tell purely from a 0-based index i (where i > 0) whether node i is a LEFT child or a RIGHT child of its parent?",options:["If i is odd, it is a left child; if i is even, it is a right child","If i is even, it is a left child; if i is odd, it is a right child","If i is divisible by 3, it is a left child","It cannot be determined without reading the parent value"],answer:"If i is odd, it is a left child; if i is even, it is a right child",explanation:"Left children have the form 2 * p + 1 (always odd), while right children have the form 2 * p + 2 = 2 * (p + 1) (always even for i > 0)."},{id:12,question:"If node i is a LEFT child (i > 0 and i is odd) in a 0-based Binary Heap of size N, which index holds its right sibling (if present)?",options:["i + 1 (provided i + 1 < N)","i - 1","2 * i + 1","(i + 1) / 2"],answer:"i + 1 (provided i + 1 < N)",explanation:"Since left child = 2p + 1 and right child = 2p + 2, the right sibling is always directly adjacent at index i + 1 in the flat array."},{id:13,question:"In a 0-based array, how does a 1D Binary Heap save memory compared to a pointer-based binary tree node struct on a 64-bit system?",options:["It stores only the key (e.g., 4 bytes per int) with zero 8-byte left/right pointers and zero struct padding","It compresses integers into 1-bit flags","It stores only leaf nodes and recomputes internal nodes on the fly","It allocates all nodes inside CPU registers rather than RAM"],answer:"It stores only the key (e.g., 4 bytes per int) with zero 8-byte left/right pointers and zero struct padding",explanation:"A pointer-based node on 64-bit C typically needs 4B int + 4B padding + 8B left + 8B right = 24 bytes plus malloc headers, whereas a flat int array uses only 4 bytes per element."},{id:14,question:"Why does traversing from parent to children in a 1D array heap achieve superior CPU cache performance compared to linked tree nodes?",options:["Elements are stored in contiguous memory addresses, allowing 64-byte L1 cache lines and hardware prefetching to serve nearby levels rapidly","Arrays bypass virtual memory translation completely","Linked tree nodes cannot be stored in RAM","Array indexing runs on the GPU instead of the CPU"],answer:"Elements are stored in contiguous memory addresses, allowing 64-byte L1 cache lines and hardware prefetching to serve nearby levels rapidly",explanation:"Contiguous array storage places multiple adjacent heap nodes (such as siblings and top levels) inside the same 64-byte cache line, avoiding pointer-chasing L1 cache misses."},{id:15,question:"Which of the following 0-based arrays satisfies the Min-Heap order invariant (parent <= children for every node)?",options:["[4, 10, 7, 15, 12, 9, 20]","[4, 10, 7, 8, 12, 9, 20]","[10, 4, 7, 15, 12, 9, 20]","[4, 10, 7, 15, 12, 6, 20]"],answer:"[4, 10, 7, 15, 12, 9, 20]",explanation:"Check internal nodes: index 0 (4) <= 10, 7; index 1 (10) <= 15, 12; index 2 (7) <= 9, 20. Every other option has a child smaller than its parent."},{id:16,question:"Which of the following 0-based arrays satisfies the Max-Heap order invariant (parent >= children for every node)?",options:["[50, 35, 40, 20, 30, 15, 25]","[50, 35, 40, 38, 30, 15, 25]","[50, 35, 40, 20, 30, 45, 25]","[35, 50, 40, 20, 30, 15, 25]"],answer:"[50, 35, 40, 20, 30, 15, 25]",explanation:"Index 0 (50) >= 35, 40; index 1 (35) >= 20, 30; index 2 (40) >= 15, 25. All parent-child pairs obey Max-Heap order."},{id:17,question:"If you store a Binary Heap using 1-based indexing [1..N] (leaving index 0 unused) instead of 0-based [0..N-1], what do the parent and left child formulas become?",options:["Parent: i / 2, Left Child: 2 * i","Parent: (i - 1) / 2, Left Child: 2 * i + 1","Parent: (i + 1) / 2, Left Child: 2 * i - 1","Parent: i / 2, Left Child: 2 * i + 2"],answer:"Parent: i / 2, Left Child: 2 * i",explanation:"With root at index 1, children are at 2 and 3, so left = 2*i, right = 2*i + 1, and parent = i / 2, at the cost of one unused slot at index 0."},{id:18,question:"In a 0-based Complete Binary Tree of N = 15 nodes (indices 0..14), what is the height of the tree (root at level 0)?",options:["3","4","2","7"],answer:"3",explanation:"Levels 0, 1, 2, 3 hold 1 + 2 + 4 + 8 = 15 nodes. Therefore floor(log2(15)) = 3, with leaves at indices 7..14 on level 3."},{id:19,question:"In a 0-based Binary Heap of size N, at which array index does Level L (where Level 0 is the root) begin?",options:["2^L - 1","2^L","2^(L - 1)","2^L + 1"],answer:"2^L - 1",explanation:"Levels 0 through L - 1 contain 1 + 2 + ... + 2^(L-1) = 2^L - 1 nodes. Hence the first node of Level L sits at index 2^L - 1 (e.g., Level 0->0, Level 1->1, Level 2->3, Level 3->7)."},{id:20,question:"Using 0-based indexing, which formula finds the index of the GRANDPARENT of node i (assuming i >= 3)?",options:["((i - 1) / 2 - 1) / 2","(i - 2) / 4","i / 4","(i - 1) / 4"],answer:"((i - 1) / 2 - 1) / 2",explanation:"Applying parent(parent(i)) yields ((i - 1) / 2 - 1) / 2. For instance, at i = 7, parent is 3 and grandparent is (3 - 1) / 2 = 1. Note that (i - 3) / 4 also simplifies to the same value for i >= 3."},{id:21,question:"In C, why is checking left < size safer with i < (size - 1) / 2 or size_t when size is near INT_MAX?",options:["Because computing 2 * i + 1 directly can cause signed integer overflow (Undefined Behavior in C)","Because C arrays do not support multiplication inside brackets","Because 2 * i + 1 always returns a negative float","Because size - 1 converts signed ints to pointers"],answer:"Because computing 2 * i + 1 directly can cause signed integer overflow (Undefined Behavior in C)",explanation:"If i is larger than (INT_MAX - 1) / 2, evaluating 2 * i + 1 overflows signed int before the < size comparison runs, causing undefined behavior."},{id:22,question:"When N = 1 in a 0-based Binary Heap, how many internal nodes and how many leaf nodes exist?",options:["0 internal nodes and 1 leaf node (index 0)","1 internal node (index 0) and 0 leaf nodes","1 internal node and 1 leaf node","0 internal nodes and 0 leaf nodes"],answer:"0 internal nodes and 1 leaf node (index 0)",explanation:"Using the boundary formula, internal range is [0 .. (1/2) - 1] which is empty, and leaf range is [1/2 .. 0] = [0 .. 0]. Index 0 is both root and leaf."},{id:23,question:"Where is the MINIMUM element guaranteed to reside in a 0-based Max-Heap of size N (assuming distinct elements)?",options:["Somewhere among the leaf indices N / 2 through N - 1","Always at index N - 1","Always at index 1 or index 2","Always at index (N / 2) - 1"],answer:"Somewhere among the leaf indices N / 2 through N - 1",explanation:"In a Max-Heap, every internal node is greater than its children, so the global minimum cannot be an internal node and must lie in the leaf half [N / 2 .. N - 1]—though not necessarily at N - 1."},{id:24,question:"What is the time complexity to locate the parent, left child, and right child of any node at index i in a 1D array Binary Heap?",options:["O(1) constant time","O(log N) logarithmic time","O(N) linear time","O(N log N) time"],answer:"O(1) constant time",explanation:"Parent (i - 1) / 2, left 2 * i + 1, and right 2 * i + 2 are pure arithmetic offsets on a contiguous array, executing in O(1) constant time."},{id:25,question:"In a 0-based Min-Heap, if a node at index i = 7 has value 15, what must be true about the values at indices 3, 1, and 0?",options:["arr[0] <= arr[1] <= arr[3] <= 15","arr[0] >= arr[1] >= arr[3] >= 15","arr[3] must be strictly less than arr[1]","No relationship exists because index 7 is on a different level"],answer:"arr[0] <= arr[1] <= arr[3] <= 15",explanation:"Tracing parents upward from i = 7 gives (7-1)/2 = 3, (3-1)/2 = 1, and (1-1)/2 = 0. By the Min-Heap invariant along every root-to-node path, ancestors must be <= descendants."}],Z=`================================================================================\r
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
`,z=`#include <stdio.h>\r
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
`,k={complete10:{label:"10-Node Complete (Even N)",values:[42,18,35,7,29,55,12,64,21,9]},perfect7:{label:"7-Node Perfect",values:[50,30,40,10,20,35,15]},almost12:{label:"12-Node (4 Levels)",values:[90,45,72,18,33,60,25,11,8,27,51,14]}};function E(i,x){const d=[];for(const v of i){d.push(v);let o=d.length-1;for(;o>0;){const a=Math.floor((o-1)/2);if(x==="min"?d[o]<d[a]:d[o]>d[a]){const h=d[a];d[a]=d[o],d[o]=h,o=a}else break}}return d}function K(i,x,d){const v=i.length;let o=x;for(;;){const a=2*o+1,c=2*o+2;let h=o;if(a<v&&(d==="min"?i[a]<i[h]:i[a]>i[h])&&(h=a),c<v&&(d==="min"?i[c]<i[h]:i[c]>i[h])&&(h=c),h!==o){const p=i[o];i[o]=i[h],i[h]=p,o=h}else break}return i}function Q(i){return i.map((o,a)=>{const c=Math.floor(Math.log2(a+1)),h=Math.pow(2,c)-1,p=a-h,I=Math.pow(2,c),C=48,y=800-C*2,L=C+(p+.5)/I*y,B=46+c*78;return{idx:a,value:o,level:c,x:L,y:B,parentIdx:a>0?Math.floor((a-1)/2):null,leftIdx:2*a+1<i.length?2*a+1:null,rightIdx:2*a+2<i.length?2*a+2:null}})}function ie(){const i=g.useRef([]),[x,d]=g.useState("min"),[v,o]=g.useState("complete10"),[a,c]=g.useState(()=>E(k.complete10.values,"min")),[h,p]=g.useState(4),[I,C]=g.useState(""),[y,L]=g.useState("derivation"),[B,j]=g.useState("Click any node in the Tree or any cell in the 1D Array [0..9] to inspect its (i-1)/2 parent and 2i+1 / 2i+2 children.");g.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const b=t=>{t&&!i.current.includes(t)&&i.current.push(t)},T=a.length===0?null:Math.min(h??0,a.length-1),S=g.useMemo(()=>Q(a),[a]),r=g.useMemo(()=>{const t=a.length;if(t===0||T===null)return null;const n=T,s=Math.floor((n-1)/2),l=n>0,m=l?s:null,f=2*n+1,u=2*n+2,N=f<t,w=u<t,H=Math.floor(t/2),A=n>=H,W=Math.floor(Math.log2(n+1)),O=n>0&&n%2===1,q=n===0?null:O?n+1<t?n+1:null:n-1;return{i:n,n:t,value:a[n],level:W,hasParent:l,parentIdx:m,parentVal:l?a[m]:null,leftIdx:f,hasLeft:N,leftVal:N?a[f]:null,rightIdx:u,hasRight:w,rightVal:w?a[u]:null,internalBoundary:H,isLeaf:A,roleLabel:n===0?"Root (Internal)":A?"Leaf Node":"Internal Node",childSideLabel:n===0?"Root (No Parent)":O?"Odd index → Left Child":"Even index → Right Child",siblingIdx:q}},[a,T]),D=g.useMemo(()=>a.length===0?140:90+Math.floor(Math.log2(a.length))*78,[a.length]),R=(t,n)=>{p(t);const s=a.length,l=t>0?Math.floor((t-1)/2):"NONE",m=2*t+1<s?2*t+1:"OUT",f=2*t+2<s?2*t+2:"OUT";j(`Selected [${t}] = ${a[t]} from ${n} → Parent: ${l}, Left: ${m}, Right: ${f}.`)},P=t=>{if(t===x)return;d(t);const n=E([...a],t);c(n),p(0),j(`Rebuilt heap as a ${t==="min"?"Min-Heap (parent <= child)":"Max-Heap (parent >= child)"} using the same ${n.length} values.`)},F=t=>{o(t);const n=E(k[t].values,x);c(n);const s=n.length>4?4:0;p(s),j(`Loaded "${k[t].label}" as a ${x==="min"?"Min-Heap":"Max-Heap"}. Inspecting index [${s}].`)},V=t=>{if(t&&t.preventDefault(),a.length>=15){j("Visualizer capped at 15 nodes (Levels 0–3) so every tree slot stays crisp. Pop root or load a preset to insert more.");return}const n=I.trim()!==""?parseInt(I,10):Math.floor(Math.random()*90+5);if(Number.isNaN(n))return;const s=[...a,n];let l=s.length-1;for(;l>0;){const m=Math.floor((l-1)/2);if(x==="min"?s[l]<s[m]:s[l]>s[m]){const u=s[m];s[m]=s[l],s[l]=u,l=m}else break}c(s),p(l),C(""),j(`Appended ${n} at end of array and sifted up along (i-1)/2 links to final index [${l}].`)},U=()=>{if(a.length===0)return;if(a.length===1){c([]),p(null),j("Removed final element [0]. Heap array is now empty (N = 0).");return}const t=a[0],n=a[a.length-1],s=a.slice(0,-1);s[0]=n,K(s,0,x),c(s),p(0),j(`Removed root ${t}, moved last element ${n} to [0], and sifted down via 2i+1 / 2i+2.`)},M=t=>r===null?{fill:"#0f172a",stroke:"#334155",text:"#e2e8f0",ring:"border-slate-800 bg-slate-900 text-slate-300",badge:null,badgeColor:""}:t===r.i?{fill:"#083344",stroke:"#22d3ee",text:"#ecfeff",ring:"border-cyan-400 bg-cyan-950/80 text-cyan-100 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-950/80 scale-105",badge:"NODE i",badgeColor:"bg-cyan-500 text-slate-950"}:r.hasParent&&t===r.parentIdx?{fill:"#451a03",stroke:"#f59e0b",text:"#fef3c7",ring:"border-amber-400 bg-amber-950/60 text-amber-100 ring-2 ring-amber-400/30",badge:"PARENT",badgeColor:"bg-amber-400 text-slate-950"}:r.hasLeft&&t===r.leftIdx?{fill:"#022c22",stroke:"#10b981",text:"#d1fae5",ring:"border-emerald-400 bg-emerald-950/60 text-emerald-100 ring-2 ring-emerald-400/30",badge:"LEFT",badgeColor:"bg-emerald-400 text-slate-950"}:r.hasRight&&t===r.rightIdx?{fill:"#0c4a6e",stroke:"#38bdf8",text:"#e0f2fe",ring:"border-sky-400 bg-sky-950/60 text-sky-100 ring-2 ring-sky-400/30",badge:"RIGHT",badgeColor:"bg-sky-400 text-slate-950"}:{fill:"#0f172a",stroke:"#334155",text:"#cbd5e1",ring:"border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-600",badge:null,badgeColor:""};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🌲"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 0"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Binary Heap Representation in 1D Arrays: Zero-based indexing math for parents and children"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["How a hierarchical Complete Binary Tree packs cleanly into a single contiguous C array"," ",e.jsx("code",{className:"text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800",children:"heap[0..N-1]"})," ","using zero pointers and instant"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(i - 1) / 2"}),","," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2 * i + 1"}),", and"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"2 * i + 2"})," arithmetic."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Module: Heaps, Priority Queues & Huffman Coding"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Plain-English Analogy & Classroom Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor: Sukanta Hui · Barrackpore Lab (Swadeep, Tuhina, Abhronila & Debangshu)"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🏢"})," Plain-English Analogy: The Gapless Apartment Directory"]}),e.jsxs("p",{children:["Suppose you manage a multi-story apartment complex built like an upside-down pyramid: Ground Floor (Level 0) has ",e.jsx("strong",{children:"1 penthouse"})," (Room 0), Floor 1 has"," ",e.jsx("strong",{children:"2 apartments"})," (Rooms 1 & 2), Floor 2 has"," ",e.jsx("strong",{children:"4 apartments"})," (Rooms 3, 4, 5, 6), and every new tenant MUST move into the ",e.jsx("strong",{children:"very next empty room from left to right"})," before a new floor opens."]}),e.jsxs("p",{children:["Because there are never any boarded-up empty rooms in the middle, you don't need to store forwarding addresses (",e.jsx("code",{children:"left*"})," and ",e.jsx("code",{children:"right*"})," pointers) on every door! If you live in Room ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"}),", simple mental math finds your upstairs supervisor at"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(i - 1) / 2"})," and your two downstairs neighbors at"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2 * i + 1"})," and"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"2 * i + 2"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, in BSTs and AVL trees we allocated a struct with ',e.jsx("code",{children:"left"})," and"," ",e.jsx("code",{children:"right"}),` pointers for every node. Why don't we do that for a Binary Heap?"`]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Great question, Swadeep! A general BST can lean to one side and leave holes everywhere, so pointers are unavoidable. A Binary Heap, however, is ALWAYS a'," ",e.jsx("strong",{children:"Complete Binary Tree"}),"—every level is packed left-to-right with zero holes. That lets us pack all N keys into a single contiguous"," ",e.jsx("code",{children:"int array"}),' and save 16 bytes of pointers per node on 64-bit C!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsxs("em",{children:[`"Wait—if we use 0-based indexing in C, why isn't the left child just`," ",e.jsx("code",{children:"2 * i"}),' like in 1-based textbook diagrams?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Test it on the root! At ',e.jsx("code",{children:"i = 0"}),", ",e.jsx("code",{children:"2 * 0"})," gives"," ",e.jsx("code",{children:"0"}),"—the root would point to itself! Because slot ",e.jsx("code",{children:"0"})," is occupied by the root, every child shifts right by 1: left becomes"," ",e.jsx("code",{children:"2 * i + 1"})," and right becomes ",e.jsx("code",{children:"2 * i + 2"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"And what if we compute ',e.jsx("code",{children:"(i - 1) / 2"})," for the root"," ",e.jsx("code",{children:"i = 0"}),"? Does C give ",e.jsx("code",{children:"-1"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Careful! In C, integer division truncates toward zero, so'," ",e.jsx("code",{children:"(0 - 1) / 2"})," evaluates to ",e.jsx("code",{children:"0"}),", NOT ",e.jsx("code",{children:"-1"}),"! Always check ",e.jsx("code",{children:"if (i > 0)"})," before calling"," ",e.jsx("code",{children:"parentIndex(i)"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Debangshu:"})," ",e.jsx("em",{children:'"And how do we know instantly which array indices are leaves without checking both children?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Any index where ',e.jsx("code",{children:"2 * i + 1 ≥ N"})," has no left child—and therefore no right child either! Solving that inequality gives"," ",e.jsx("code",{children:"i ≥ N / 2"}),". So indices ",e.jsx("code",{children:"0 .. (N/2) - 1"})," are internal nodes, and ",e.jsx("code",{children:"N/2 .. N - 1"}),' are all leaves!"']})]})]})]})]})}),e.jsx("section",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧭"})," Interactive Tree ↔ 1D Array Index Mapper"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Click ANY node in the tree levels OR any cell in [0..N-1] to highlight parent (i-1)/2, left 2*i+1, and right 2*i+2 simultaneously"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:()=>P("min"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${x==="min"?"bg-cyan-500 text-slate-950 border-cyan-400 shadow":"bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"}`,children:"Min-Heap"}),e.jsx("button",{onClick:()=>P("max"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${x==="max"?"bg-amber-400 text-slate-950 border-amber-300 shadow":"bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"}`,children:"Max-Heap"}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["N = ",e.jsx("strong",{className:"text-white",children:a.length})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Bytes:"," ",e.jsxs("strong",{className:"text-white",children:[a.length*4,"B"]})," ",e.jsxs("span",{className:"text-slate-500",children:["(vs ",a.length*24,"B ptr tree)"]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1",children:"Presets:"}),Object.entries(k).map(([t,n])=>e.jsx("button",{onClick:()=>F(t),className:`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${v===t?"bg-sky-950/80 border-sky-500/60 text-sky-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:n.label},t))]}),e.jsxs("form",{onSubmit:V,className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:I,onChange:t=>C(t.target.value),placeholder:"Key (e.g. 15)",className:"bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-cyan-200 focus:outline-none focus:border-cyan-400 font-mono w-28"}),e.jsx("button",{type:"submit",className:"px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-all",children:"+ Insert (Sift-Up)"}),e.jsx("button",{type:"button",onClick:U,disabled:a.length===0,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs border border-slate-700 transition-all",children:"Pop Root [0]"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-4 text-xs font-mono px-1",children:[e.jsxs("span",{className:"flex items-center gap-1.5 text-cyan-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-400 inline-block"}),"Selected Node (i)"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-amber-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-amber-400 inline-block"}),"Parent: (i - 1) / 2"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-emerald-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-400 inline-block"}),"Left Child: 2 * i + 1"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-sky-300",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-sky-400 inline-block"}),"Right Child: 2 * i + 2"]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"1. Logical Complete Binary Tree View (Level-Order Top → Bottom, Left → Right)"}),e.jsx("span",{className:"text-slate-500",children:"Click any circle to inspect"})]}),a.length===0?e.jsx("div",{className:"h-32 flex items-center justify-center text-sm font-mono text-slate-500",children:"Heap is empty (N = 0). Insert a value or load a preset above."}):e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:`0 0 800 ${D}`,className:"w-full min-w-[600px] h-auto select-none",role:"img","aria-label":"Interactive Binary Heap Tree",children:[Array.from({length:Math.floor(Math.log2(a.length))+1},(t,n)=>{const s=46+n*78,l=Math.pow(2,n)-1;return e.jsxs("g",{children:[e.jsx("line",{x1:"36",y1:s,x2:"780",y2:s,stroke:"#1e293b",strokeDasharray:"4 4",strokeWidth:"1"}),e.jsxs("text",{x:"8",y:s+4,fill:"#64748b",fontSize:"10",fontFamily:"monospace",children:["L",n," [",l,"..]"]})]},`lvl-${n}`)}),S.map(t=>{if(t.parentIdx===null)return null;const n=S[t.parentIdx],s=r&&t.idx===r.i&&n.idx===r.parentIdx,l=r&&n.idx===r.i&&t.idx===r.leftIdx,m=r&&n.idx===r.i&&t.idx===r.rightIdx;let f="#334155",u=1.8,N=null,w="#94a3b8";s?(f="#f59e0b",u=3.5,N="(i-1)/2",w="#fbbf24"):l?(f="#10b981",u=3.5,N="2i+1",w="#34d399"):m&&(f="#38bdf8",u=3.5,N="2i+2",w="#38bdf8");const H=(n.x+t.x)/2,A=(n.y+t.y)/2;return e.jsxs("g",{children:[e.jsx("line",{x1:n.x,y1:n.y,x2:t.x,y2:t.y,stroke:f,strokeWidth:u,strokeLinecap:"round"}),N&&e.jsxs("g",{children:[e.jsx("rect",{x:H-22,y:A-9,width:"44",height:"16",rx:"4",fill:"#020617",stroke:f,strokeWidth:"1"}),e.jsx("text",{x:H,y:A+3,textAnchor:"middle",fill:w,fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",children:N})]})]},`edge-${n.idx}-${t.idx}`)}),S.map(t=>{const n=M(t.idx),s=n.badge!==null;return e.jsxs("g",{onClick:()=>R(t.idx,"Tree View"),className:"cursor-pointer",children:[s&&e.jsx("circle",{cx:t.x,cy:t.y,r:"25",fill:"none",stroke:n.stroke,strokeOpacity:"0.35",strokeWidth:"4"}),e.jsx("circle",{cx:t.x,cy:t.y,r:"20",fill:n.fill,stroke:n.stroke,strokeWidth:s?2.8:1.8}),e.jsx("text",{x:t.x,y:t.y+4,textAnchor:"middle",fill:n.text,fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:t.value}),e.jsx("rect",{x:t.x+14,y:t.y-24,width:"24",height:"15",rx:"4",fill:"#0f172a",stroke:n.stroke,strokeWidth:"1"}),e.jsxs("text",{x:t.x+26,y:t.y-13,textAnchor:"middle",fill:"#e2e8f0",fontSize:"9",fontFamily:"monospace",fontWeight:"bold",children:["[",t.idx,"]"]}),n.badge&&e.jsx("text",{x:t.x,y:t.y+33,textAnchor:"middle",fill:n.stroke,fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",children:n.badge})]},`node-${t.idx}`)})]})})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"text-slate-400",children:["2. Physical 1D Contiguous C Array"," ",e.jsxs("code",{className:"text-cyan-300",children:["heap[0..",Math.max(a.length-1,0),"]"]})]}),a.length>0&&e.jsxs("span",{className:"text-slate-400",children:["Internal: ",e.jsxs("span",{className:"text-cyan-300",children:["[0..",Math.max(Math.floor(a.length/2)-1,0),"]"]})," ","| Leaves:"," ",e.jsxs("span",{className:"text-emerald-300",children:["[",Math.floor(a.length/2),"..",a.length-1,"]"]})]})]}),e.jsx("div",{className:"flex flex-wrap items-stretch gap-2.5 py-2",children:a.map((t,n)=>{const s=M(n),l=n>=Math.floor(a.length/2);return e.jsxs("button",{type:"button",onClick:()=>R(n,"1D Array"),className:`relative flex flex-col items-center justify-between min-w-[68px] px-3 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${s.ring}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["arr[",n,"]"]}),e.jsx("span",{className:"text-lg font-bold font-mono my-0.5",children:t}),e.jsxs("span",{className:"text-[9px] font-mono text-slate-500",children:["+",n*4,"B · ",l?"LEAF":"INT"]}),s.badge&&e.jsx("span",{className:`mt-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold font-mono tracking-tight ${s.badgeColor}`,children:s.badge})]},`arr-${n}`)})})]}),r&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsxs("div",{className:"text-[11px] font-mono uppercase text-cyan-400 font-bold",children:["Selected Node i = ",r.i]}),e.jsxs("div",{className:"text-xl font-bold font-mono text-white",children:["heap[",r.i,"] = ",r.value]}),e.jsxs("div",{className:"text-xs text-slate-300 font-mono",children:[r.roleLabel," · Level ",r.level]}),e.jsx("div",{className:"text-[11px] text-slate-400 font-mono",children:r.childSideLabel})]}),e.jsxs("div",{className:"bg-slate-950 border border-amber-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase text-amber-400 font-bold",children:"Parent = (i - 1) / 2"}),r.hasParent?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-sm font-mono text-amber-200",children:["(",r.i," - 1) / 2 ="," ",e.jsx("strong",{className:"text-white text-base",children:r.parentIdx})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-300",children:["heap[",r.parentIdx,"] = ",r.parentVal]}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-400",children:["Order Check: ",r.parentVal," ",x==="min"?"≤":"≥"," ",r.value," ✓"]})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-sm font-mono text-amber-300",children:"Guard: i == 0 → NO PARENT"}),e.jsx("div",{className:"text-[11px] text-slate-400 font-mono",children:"Note: C expression (0 - 1) / 2 evaluates to 0, so always guard with i > 0!"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase text-emerald-400 font-bold",children:"Left Child = 2 * i + 1"}),e.jsxs("div",{className:"text-sm font-mono text-emerald-200",children:["2 * ",r.i," + 1 ="," ",e.jsx("strong",{className:"text-white text-base",children:r.leftIdx})]}),r.hasLeft?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-xs font-mono text-slate-300",children:["heap[",r.leftIdx,"] = ",r.leftVal]}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-400",children:[r.leftIdx," < N (",r.n,") → Valid Child ✓"]})]}):e.jsxs("div",{className:"text-xs font-mono text-rose-400",children:[r.leftIdx," ≥ N (",r.n,") → Out of Bounds (Leaf)"]})]}),e.jsxs("div",{className:"bg-slate-950 border border-sky-500/40 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase text-sky-400 font-bold",children:"Right Child = 2 * i + 2"}),e.jsxs("div",{className:"text-sm font-mono text-sky-200",children:["2 * ",r.i," + 2 ="," ",e.jsx("strong",{className:"text-white text-base",children:r.rightIdx})]}),r.hasRight?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-xs font-mono text-slate-300",children:["heap[",r.rightIdx,"] = ",r.rightVal]}),e.jsxs("div",{className:"text-[11px] font-mono text-sky-400",children:[r.rightIdx," < N (",r.n,") → Valid Child ✓"]})]}):e.jsxs("div",{className:"text-xs font-mono text-rose-400",children:[r.rightIdx," ≥ N (",r.n,") → Out of Bounds"]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:B})]})]})}),e.jsxs("section",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Deep Mechanics, Corner Cases & Complexity Bounds"]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>L("derivation"),className:`px-3.5 py-2 rounded-xl border transition-all ${y==="derivation"?"bg-cyan-500 text-slate-950 border-cyan-400":"bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"1. Why Formulas Work"}),e.jsx("button",{onClick:()=>L("corner"),className:`px-3.5 py-2 rounded-xl border transition-all ${y==="corner"?"bg-amber-400 text-slate-950 border-amber-300":"bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"2. Corner Cases & C Traps"}),e.jsx("button",{onClick:()=>L("comparison"),className:`px-3.5 py-2 rounded-xl border transition-all ${y==="comparison"?"bg-emerald-400 text-slate-950 border-emerald-300":"bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"3. 0-Based vs 1-Based & Complexity"})]})]}),y==="derivation"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Deriving 2*i + 1 and 2*i + 2"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Suppose we want the children of node ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"}),". In level-order, there are exactly ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"})," ","nodes numbered ",e.jsx("code",{className:"text-slate-200 font-mono",children:"0, 1, ..., i - 1"})," ","ahead of node ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"i"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:["Each of those ",e.jsx("code",{className:"font-mono text-amber-300",children:"i"})," prior nodes claims"," ",e.jsx("strong",{children:"2 child slots"})," ahead of ",e.jsx("code",{className:"font-mono",children:"i"}),"'s children (",e.jsx("code",{className:"font-mono text-amber-300",children:"2 * i"})," slots total)."]}),e.jsxs("li",{children:["The root at index ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0"})," is nobody's child and occupies ",e.jsx("strong",{children:"1 slot"}),"."]}),e.jsxs("li",{children:["Therefore, node ",e.jsx("code",{className:"font-mono",children:"i"}),"'s left child starts immediately at ",e.jsx("code",{className:"font-mono text-emerald-300",children:"1 + 2 * i = 2 * i + 1"}),", and its right child sits at ",e.jsx("code",{className:"font-mono text-sky-300",children:"2 * i + 2"}),"!"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🌿"})," Internal Nodes vs. Leaves (The N / 2 Split)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A node at index ",e.jsx("code",{className:"font-mono text-cyan-300",children:"i"})," is a leaf if and only if its left child index exceeds the array size"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"N"}),":"]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"2 * i + 1 ≥ N  ⇒  i ≥ floor(N / 2)"}),e.jsx("div",{className:"text-slate-400",children:"Internal Nodes: [0 .. (N / 2) - 1]"}),e.jsx("div",{className:"text-slate-400",children:"Leaf Nodes:     [N / 2 .. N - 1]"})]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Roughly half of all elements in any binary heap are leaves! Bottom-up"," ",e.jsx("code",{children:"buildHeap"})," skips all leaf indices completely and starts at"," ",e.jsx("code",{children:"(N / 2) - 1"}),"."]})]})]}),y==="corner"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 1: C Integer Division (0 - 1) / 2 == 0"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["In Python, ",e.jsx("code",{children:"(-1) // 2"})," equals ",e.jsx("code",{children:"-1"}),". In C, integer division truncates toward zero, so ",e.jsx("code",{children:"(0 - 1) / 2"})," evaluates to"," ",e.jsx("strong",{className:"text-rose-400",children:"0"}),"! If a sift-up loop forgets"," ",e.jsx("code",{children:"i > 0"}),", it accesses ",e.jsx("code",{children:"heap[0]"})," forever or reads garbage if negative indices occur elsewhere."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 2: Even N Gives a Single-Child Parent"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Load the ",e.jsx("strong",{children:"10-Node Complete"})," preset above and click index"," ",e.jsx("code",{children:"[4]"}),"! Because ",e.jsx("code",{children:"N = 10"})," is even, node ",e.jsx("code",{children:"4"})," has a valid left child at ",e.jsx("code",{children:"2*4 + 1 = 9"}),", while its right child"," ",e.jsx("code",{children:"2*4 + 2 = 10"})," is out of bounds. Never assume an internal node always has two children!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 3: Signed Overflow in 2 * i + 1"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["For huge arrays near ",e.jsx("code",{children:"INT_MAX / 2"}),", computing"," ",e.jsx("code",{children:"int left = 2 * i + 1"})," before checking ",e.jsx("code",{children:"left < size"})," ","causes signed integer overflow (Undefined Behavior in C). Use ",e.jsx("code",{children:"size_t"})," ","indices or check ",e.jsx("code",{children:"i < (size - 1) / 2 + ((size - 1) % 2)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Trap 4: Tiny Heaps (N = 0 and N = 1)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{children:"N = 1"}),", ",e.jsx("code",{children:"N / 2 == 0"}),", meaning the single root at index ",e.jsx("code",{children:"0"})," is simultaneously the Root AND a Leaf! When"," ",e.jsx("code",{children:"N = 0"}),", guard against accessing ",e.jsx("code",{children:"heap[0]"})," during peek or pop operations."]})]})]}),y==="comparison"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400 mb-4",children:"0-Based [0..N-1] vs. 1-Based [1..N] Indexing Comparison"}),e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Metric / Formula"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"0-Based [0..N-1] (C Standard)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"1-Based [1..N] (Slot 0 Unused)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Root Index"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"0"}),e.jsx("td",{className:"p-3 text-slate-400",children:"1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Parent(i)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"(i - 1) / 2  (guard i > 0)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"i / 2  (or i >> 1, guard i > 1)"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Left Child(i)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"2 * i + 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"2 * i  (or i << 1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Right Child(i)"}),e.jsx("td",{className:"p-3 text-sky-300",children:"2 * i + 2"}),e.jsx("td",{className:"p-3 text-slate-400",children:"2 * i + 1  (or (i << 1) | 1)"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Last Internal Node"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"(N / 2) - 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"N / 2"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-bold text-white",children:"Memory Overhead"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"0 wasted slots (100% dense)"}),e.jsx("td",{className:"p-3 text-rose-300",children:"1 sentinel slot wasted at [0]"})]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300 mb-4",children:"Complexity & Memory Architecture Summary"}),e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-sky-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Operation / Metric"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Time Complexity"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Auxiliary Space"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Hardware Notes"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-white",children:"Parent / Left / Right Lookup"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Pure register arithmetic; zero pointer chasing."})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white",children:"Leaf vs. Internal Check"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Single comparison: i ≥ size / 2."})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-white",children:"Contiguous Storage (N ints)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(N) alloc"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"4 * N bytes"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"16 ints pack per 64-byte L1 cache line (vs 24B+ per struct node)."})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white",children:"Sift-Up / Sift-Down Path"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1) iterative"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"At most floor(log2 N) index hops using (i-1)/2 or 2i+1."})]})]})]})]})]})]}),e.jsxs("section",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation (Zero Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Dynamic 1D Heap Array · Index Mapping Table · Heap Order Verifier"})]}),e.jsx(Y,{code:z,initialCode:z,title:"heap_demo.c"})]}),e.jsx("section",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(_,{title:"Assessment & Concept Check (25 MCQs)",questions:X})}),e.jsx("section",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(G,{content:Z,title:"DSA Topic 0 Note: Binary Heap Representation in 1D Arrays (Zero-Based Indexing Math)"})}),e.jsx("section",{ref:b,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx($,{})})]})]})}export{ie as default};
