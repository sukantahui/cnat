import{b as j,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as Y}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as V}from"./FAQTemplate-16IfroqC.js";import{P as Z}from"./PlainTextPrint-C6NaUtnE.js";import{E as K}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const Q=[{id:1,level:"basic",question:"In Floyd's bottom-up buildHeap algorithm on a 0-based array of size N, which indices represent leaf nodes that can be skipped completely?",options:["Indices from floor(N / 2) to N - 1","Indices from 0 to floor(N / 2) - 1","Only the last two indices N - 2 and N - 1","All odd indices in the array"],answer:"Indices from floor(N / 2) to N - 1",explanation:"In a 0-based binary heap, index i has left child at 2*i + 1. Whenever i >= floor(N / 2), 2*i + 1 >= N, so the node has no children and is a trivial 1-element heap."},{id:2,level:"basic",question:"What is the starting index of the backward loop in 0-based Floyd's bottom-up buildHeap for N >= 2 elements?",options:["(N / 2) - 1","N / 2","N - 1","0"],answer:"(N / 2) - 1",explanation:"The last element in a 0-based array is at index N - 1. Its parent is at ((N - 1) - 1) / 2 = (N / 2) - 1, which is the last internal node with at least one child."},{id:3,level:"basic",question:"Why does Floyd's buildHeap loop run BACKWARD from (N / 2) - 1 down to 0 instead of forward from 0 up to (N / 2) - 1?",options:["Sifting down at index i requires its left and right subtrees to already be valid heaps","Backward loops automatically sort the array in ascending order","C compilers optimize decrement loops twice as fast as increment loops","Sifting down at index 0 deletes the root element"],answer:"Sifting down at index i requires its left and right subtrees to already be valid heaps",explanation:"The correctness invariant of siftDown(i) assumes the subtrees rooted at 2i+1 and 2i+2 are already valid heaps. Processing smaller subtrees near the bottom first establishes that invariant."},{id:4,level:"basic",question:"What is the tight worst-case time complexity of Floyd's bottom-up buildHeap on N elements?",options:["Theta(N)","Theta(N log N)","Theta(N^2)","Theta(log N)"],answer:"Theta(N)",explanation:"Although a single siftDown can cost O(log N) at the root, most nodes sit near the bottom with height 0 or 1. Summing work across all heights yields O(N), and inspecting every non-leaf requires Omega(N), giving Theta(N)."},{id:5,level:"basic",question:"What is the auxiliary space complexity of in-place iterative Floyd's buildHeap in C?",options:["O(1) constant extra space","O(log N) heap stack frames","O(N) auxiliary buffer space","O(N log N) pointer table space"],answer:"O(1) constant extra space",explanation:"Iterative siftDown swaps elements directly within the input array using only a few integer index variables and one temporary swap variable, requiring O(1) auxiliary space."},{id:6,level:"basic",question:"Roughly what fraction of nodes in a complete binary tree of N nodes are leaves (height 0)?",options:["About half (ceil(N / 2) nodes)","About one quarter (N / 4 nodes)","Only log2(N) nodes","Exactly sqrt(N) nodes"],answer:"About half (ceil(N / 2) nodes)",explanation:"In any complete binary tree, indices floor(N/2) through N-1 are leaves, which equals ceil(N/2) nodes—more than half of the entire heap does zero swaps during buildHeap."},{id:7,level:"moderate",question:"In the buildHeap proof, why must we measure a node's work by its HEIGHT h rather than its DEPTH d?",options:["siftDown moves a node downward toward the leaves, so the maximum number of swaps equals the edges below it (height h)","Depth is always greater than N","Height and depth are identical for every node in a heap","siftDown moves a node upward toward the root"],answer:"siftDown moves a node downward toward the leaves, so the maximum number of swaps equals the edges below it (height h)",explanation:"Sift-up (top-down) moves toward the root so its worst case is depth d. Sift-down (bottom-up) moves toward a leaf, so its worst case is the node's height h."},{id:8,level:"moderate",question:"At most how many nodes exist at height h in an N-element binary heap (where leaves have height 0)?",options:["ceil(N / 2^(h + 1))","floor(N / 2^h)","2^h","N - 2^h"],answer:"ceil(N / 2^(h + 1))",explanation:"Height 0 (leaves) has ceil(N / 2) = ceil(N / 2^1) nodes; height 1 has at most ceil(N / 4) = ceil(N / 2^2) nodes; in general, height h has at most ceil(N / 2^(h + 1)) nodes."},{id:9,level:"moderate",question:"What is the exact value of the infinite series S = sum_{h=1}^{infinity} (h / 2^h) that appears in the buildHeap proof?",options:["2","1","4","log2(N)"],answer:"2",explanation:"Using S = 1/2 + 2/4 + 3/8 + 4/16 + ..., subtracting S from 2S = 1 + 2/2 + 3/4 + 4/8 + ... gives S = 1 + 1/2 + 1/4 + 1/8 + ... = 2."},{id:10,level:"moderate",question:"Using the bound count(h) <= N / 2^(h + 1) and max swaps h per node, what upper bound does (N / 2) * sum_{h=1}^{infinity} (h / 2^h) evaluate to?",options:["N swaps (and therefore at most 2N comparisons)","N log2(N) swaps","N / 2 swaps","4N swaps"],answer:"N swaps (and therefore at most 2N comparisons)",explanation:"Since sum_{h=1}^{infinity} (h / 2^h) = 2, multiplying by (N / 2) gives (N / 2) * 2 = N swaps. Each downward step checks at most 2 children, bounding total comparisons by 2N."},{id:11,level:"moderate",question:"Why does naive Top-Down heap construction (calling insert/siftUp N times on [1, 2, ..., N]) take Theta(N log N) time instead of Theta(N)?",options:["The ceil(N / 2) leaves sit at depth floor(log2 N) and each must siftUp all the way to the root","insert() allocates a new array on every call","siftUp compares three children at every level","Top-Down construction cannot skip internal nodes"],answer:"The ceil(N / 2) leaves sit at depth floor(log2 N) and each must siftUp all the way to the root",explanation:"When inserting [1, 2, ..., N] into a Max-Heap one by one, every newly appended element is larger than all existing elements, forcing the last N/2 elements to climb Theta(log N) levels each."},{id:12,level:"moderate",question:"Trace Floyd's Max-Heap buildHeap on A = [1, 2, 3, 4, 5, 6, 7] (N = 7). What is the resulting array?",options:["[7, 5, 6, 4, 2, 1, 3]","[7, 6, 5, 4, 3, 2, 1]","[7, 4, 6, 1, 2, 5, 3]","[7, 5, 6, 1, 2, 3, 4]"],answer:"[7, 5, 6, 4, 2, 1, 3]",explanation:"i=2 swaps 3 with 7 -> [1,2,7,4,5,6,3]. i=1 swaps 2 with 5 -> [1,5,7,4,2,6,3]. i=0 swaps 1 with 7, then 1 with 6 -> [7,5,6,4,2,1,3]."},{id:13,level:"moderate",question:"For N = 7 in the dry run on [1, 2, 3, 4, 5, 6, 7], how many total swaps does Floyd's Max-Heap buildHeap perform?",options:["4 swaps","7 swaps","10 swaps","14 swaps"],answer:"4 swaps",explanation:"Node i=2 performs 1 swap, i=1 performs 1 swap, and i=0 performs 2 swaps, for a total of 4 swaps (which equals N - popcount(7) = 7 - 3 = 4)."},{id:14,level:"moderate",question:"In a 1-based binary heap array A[1..N], what is the index of the last non-leaf node where Floyd's loop starts?",options:["floor(N / 2)","floor(N / 2) - 1","floor((N + 1) / 2)","N - 1"],answer:"floor(N / 2)",explanation:"In 1-based indexing, the parent of node N is floor(N / 2), and children of i are 2i and 2i + 1. So floor(N / 2) is the last internal node."},{id:15,level:"moderate",question:"If you store the loop variable i as unsigned `size_t` in `for (size_t i = (n / 2) - 1; i >= 0; i--)`, what bug occurs in C when n = 2 or when i reaches 0?",options:["Unsigned integer underflow wraps i from 0 - 1 to SIZE_MAX, causing an infinite loop and out-of-bounds crash","The compiler automatically converts size_t to signed int","The loop terminates one iteration early at i = 1","It halves the number of swaps"],answer:"Unsigned integer underflow wraps i from 0 - 1 to SIZE_MAX, causing an infinite loop and out-of-bounds crash",explanation:"An unsigned variable is always >= 0. When i is 0 and decrements, it wraps around to SIZE_MAX, and when n = 1, (n / 2) - 1 immediately underflows to SIZE_MAX."},{id:16,level:"moderate",question:"In C, why should buildHeap guard `if (arr == NULL || n <= 1) return;` before starting the loop?",options:["To avoid NULL pointer dereferencing and pointless work when 0 or 1 elements are already trivially a valid heap","Because heaps cannot store negative integers","Because malloc always fails for n <= 1","To force the array into ascending order"],answer:"To avoid NULL pointer dereferencing and pointless work when 0 or 1 elements are already trivially a valid heap",explanation:"An array of 0 or 1 elements has no parent-child pairs and therefore satisfies the heap invariant automatically; checking arr == NULL prevents crashes on invalid pointers."},{id:17,level:"advanced",question:"What is the EXACT worst-case number of swaps performed by bottom-up buildHeap on an N-element heap (where s_2(N) is the number of 1-bits in the binary representation of N)?",options:["N - s_2(N)","2N - 1","N + log2(N)","N / 2"],answer:"N - s_2(N)",explanation:"Each subtree of size 2^k - 1 in the binary decomposition contributes (2^k - 1) - k + ... telescoping across levels to exactly N - s_2(N) swaps (for example, N=15 has 4 one-bits, giving max 15 - 4 = 11 swaps)."},{id:18,level:"advanced",question:"For a perfect binary tree of N = 15 nodes (height H = 3), what is the exact worst-case swap count summed level by level?",options:["11 swaps (8*0 + 4*1 + 2*2 + 1*3)","15 swaps","30 swaps","45 swaps"],answer:"11 swaps (8*0 + 4*1 + 2*2 + 1*3)",explanation:"8 leaves do 0 swaps; 4 nodes at height 1 do at most 1 swap each (4); 2 nodes at height 2 do at most 2 swaps each (4); 1 root at height 3 does at most 3 swaps (3). Total = 4 + 4 + 3 = 11 < 15."},{id:19,level:"advanced",question:"During siftDown in a Max-Heap, why can one single downward step require TWO array comparisons?",options:["One comparison finds the larger of the left and right children, and the second compares that larger child against the parent","One comparison checks if the index is prime, and the second checks parity","The parent must be compared with its grandparent as well","Both children are always swapped sequentially"],answer:"One comparison finds the larger of the left and right children, and the second compares that larger child against the parent",explanation:"Because a parent can have two children (2i+1 and 2i+2), siftDown compares the left and right children first (when both exist) and then compares the winning child with the parent, giving <= 2h comparisons at height h."},{id:20,level:"advanced",question:"Why does Heapsort still take O(N log N) overall even though its initial buildHeap phase takes only O(N) time?",options:["The second phase calls extractMax / siftDown N - 1 times from the root (height ~ log N), costing Theta(N log N)","buildHeap actually takes O(N log N) when called inside Heapsort","Swapping the root with the last element costs O(N) per iteration","Array reversal at the end takes O(N log N)"],answer:"The second phase calls extractMax / siftDown N - 1 times from the root (height ~ log N), costing Theta(N log N)",explanation:"Heapsort runs buildHeap once in O(N), then repeatedly swaps A[0] with A[end] and runs siftDown from the root (index 0) N - 1 times. Total = O(N) + O(N log N) = O(N log N)."},{id:21,level:"advanced",question:"In a d-ary heap (where every internal node has up to d children), how does Floyd's bottom-up buildHeap still compare asymptotically?",options:["Total swaps remain O(N) because the fraction of leaves increases to roughly (d - 1)/d of all nodes, though comparisons pick up a factor of d","It becomes O(N^2) for d >= 3","It becomes O(log N) independent of N","Bottom-up heapification does not work for d > 2"],answer:"Total swaps remain O(N) because the fraction of leaves increases to roughly (d - 1)/d of all nodes, though comparisons pick up a factor of d",explanation:"For fixed d >= 2, sum_{h>=1} h / d^h = d / (d - 1)^2, so swaps are O(N / d) and comparisons across d children per step are O(d * N / d) = O(N)!"},{id:22,level:"advanced",question:"Suppose we implement siftDown recursively in C instead of iteratively. What risk arises if an invalid heap size or corrupted index occurs, and what changes in space complexity?",options:["Space complexity rises from O(1) to O(log N) call-stack frames, and missing base bounds can cause stack overflow","Time complexity degrades to O(N^2)","Recursive siftDown cannot construct a Min-Heap","The compiler disables tail-call execution and deletes the array"],answer:"Space complexity rises from O(1) to O(log N) call-stack frames, and missing base bounds can cause stack overflow",explanation:"Even though siftDown is tail-recursive (at most O(log N) depth), an iterative while loop guarantees strict O(1) stack space regardless of compiler optimization level (-O0 vs -O2)."},{id:23,level:"advanced",question:"In the algebraic proof for S = sum_{h=1}^{infinity} h / 2^h, what happens when we compute 2S - S?",options:["The coefficients (h + 1) - h cancel to 1, reducing the sum to the standard geometric series 1 + 1/2 + 1/4 + ... = 2","Every odd term cancels out leaving 1 / (N log N)","The series diverges to infinity","It yields N - 1 directly"],answer:"The coefficients (h + 1) - h cancel to 1, reducing the sum to the standard geometric series 1 + 1/2 + 1/4 + ... = 2",explanation:"Shifting S by multiplying by 2 aligns (h+1)/2^h with h/2^h, whose difference is 1/2^h—a convergent geometric series summing to 2."},{id:24,level:"advanced",question:"If you need to find the k largest elements from an unsorted array of N integers in RAM where k is small, how does Floyd's O(N) buildHeap help?",options:["Building a Max-Heap in O(N) and extracting k times gives O(N + k log N) time instead of O(N log N) sorting","buildHeap automatically puts the k largest elements in indices 0..k-1 in sorted order","It reduces extraction time to O(1) per element","It avoids having to inspect all N input elements"],answer:"Building a Max-Heap in O(N) and extracting k times gives O(N + k log N) time instead of O(N log N) sorting",explanation:"When k = O(N / log N), O(N + k log N) is linear O(N) overall, strictly beating O(N log N) full sorting or top-down heap insertion."},{id:25,level:"advanced",question:"In C, if `int left = 2 * i + 1;` is computed on a 32-bit signed `int` when `i` exceeds INT_MAX / 2, what bug occurs?",options:["Signed integer overflow (Undefined Behavior in C), which can wrap negative and cause out-of-bounds memory access","The CPU automatically promotes left to a 128-bit integer","siftDown silently skips the left child safely","The heap automatically switches from 0-based to 1-based"],answer:"Signed integer overflow (Undefined Behavior in C), which can wrap negative and cause out-of-bounds memory access",explanation:"Signed overflow is Undefined Behavior in ISO C. For massive arrays approaching INT_MAX / 2, use `size_t` for sizes/child indices (while keeping downward loop termination safe, e.g., `for (size_t i = n / 2; i-- > 0; )`)."}],J=`================================================================================\r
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
`,D=`#include <stdio.h>\r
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
`,L={worst15:{label:"Worst-Case Ascending (N = 15)",data:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]},small7:{label:"Classic Dry-Run (N = 7)",data:[1,2,3,4,5,6,7]},mixed11:{label:"Incomplete Tree (N = 11)",data:[14,29,7,42,18,53,9,61,33,25,70]}};function B(u,n){let i=0,N=u;for(;2*N+1<n;)N=2*N+1,i+=1;return i}function ee(u){const n=[...u];let i=0,N=0;for(let y=1;y<n.length;y++){let v=y;for(;v>0;){const x=Math.floor((v-1)/2);if(N+=1,n[v]>n[x]){const f=n[v];n[v]=n[x],n[x]=f,i+=1,v=x}else break}}return{swaps:i,comparisons:N}}function se(u){const n=u.length,i=[...u],N=Math.floor(n/2)-1,y=n>0?Math.floor(Math.log2(n)):0,v=()=>{const a={};for(let r=0;r<=y;r++)a[r]={nodes:0,swaps:0,comparisons:0,maxBudget:0};for(let r=0;r<n;r++){const l=B(r,n);a[l].nodes+=1,a[l].maxBudget+=l}return a},x=a=>{const r={};return Object.keys(a).forEach(l=>{r[l]={...a[l]}}),r},f=v(),m=new Set;for(let a=Math.floor(n/2);a<n;a++)m.add(a);let d=0,c=0;const g=[];g.push({array:[...i],phase:"skip-leaves",rootStart:null,activeIdx:null,compareIndices:[],swappedPair:null,settledIndices:Array.from(m),totalSwaps:d,totalComparisons:c,levelWork:x(f),message:n<=1?`Array size N = ${n}. Trivially a valid Max-Heap with 0 swaps.`:`Skipping ${n-Math.floor(n/2)} leaves at indices [${Math.floor(n/2)}..${n-1}] (height 0 → 0 swaps). Starting backward sweep at i = floor(${n}/2) - 1 = ${N}.`});for(let a=N;a>=0;a--){const r=B(a,n);let l=a;for(g.push({array:[...i],phase:"select-node",rootStart:a,activeIdx:l,compareIndices:[],swappedPair:null,settledIndices:Array.from(m),totalSwaps:d,totalComparisons:c,levelWork:x(f),message:`Backward loop selects i = ${a} (value ${i[a]}, height h = ${r}). Its left & right subtrees are already valid Max-Heaps.`});;){const S=2*l+1,o=2*l+2;let h=l;const b=[];if(S<n&&(b.push(S),c+=1,f[r].comparisons+=1,i[S]>i[h]&&(h=S)),o<n&&(b.push(o),c+=1,f[r].comparisons+=1,i[o]>i[h]&&(h=o)),h===l){m.add(a),g.push({array:[...i],phase:"settled",rootStart:a,activeIdx:l,compareIndices:b,swappedPair:null,settledIndices:Array.from(m),totalSwaps:d,totalComparisons:c,levelWork:x(f),message:b.length===0?`Index ${l} has no children; subtree at i = ${a} is a valid Max-Heap.`:`Node[${l}] = ${i[l]} is already ≥ its children (${b.map(H=>`idx ${H}:${i[H]}`).join(", ")}). Subtree rooted at ${a} is now heapified!`});break}const w=i[l],C=i[h];if(i[l]=C,i[h]=w,d+=1,f[r].swaps+=1,g.push({array:[...i],phase:"swap",rootStart:a,activeIdx:h,compareIndices:b,swappedPair:[l,h],settledIndices:Array.from(m),totalSwaps:d,totalComparisons:c,levelWork:x(f),message:`Swapped index ${l} (${w}) with larger child index ${h} (${C}). Element ${w} sifts down to index ${h}.`}),l=h,2*l+1>=n){m.add(a),g.push({array:[...i],phase:"settled",rootStart:a,activeIdx:l,compareIndices:[],swappedPair:null,settledIndices:Array.from(m),totalSwaps:d,totalComparisons:c,levelWork:x(f),message:`Element ${i[l]} reached leaf index ${l}. Subtree rooted at i = ${a} is now a valid Max-Heap!`});break}}}return g.push({array:[...i],phase:"complete",rootStart:null,activeIdx:0,compareIndices:[],swappedPair:null,settledIndices:Array.from({length:n},(a,r)=>r),totalSwaps:d,totalComparisons:c,levelWork:x(f),message:`Floyd's Build-Heap complete! Valid Max-Heap built in ${d} swaps (≤ N = ${n}) and ${c} comparisons (≤ 2N = ${2*n}).`}),g}function te(u){const N=u>0?Math.floor(Math.log2(u)):0,y=34,x=Math.max(270-y-32,1);return Array.from({length:u},(f,m)=>{const d=Math.floor(Math.log2(m+1)),c=Math.pow(2,d)-1,g=m-c,a=Math.pow(2,d),r=(g+.5)/a*720+20,l=N===0?270/2:y+d/N*x;return{x:r,y:l,level:d}})}function ce(){const u=j.useRef([]),[n,i]=j.useState(L.worst15.data),[N,y]=j.useState("worst15"),[v,x]=j.useState(""),[f,m]=j.useState(""),[d,c]=j.useState(0),[g,a]=j.useState(!1),r=j.useMemo(()=>se(n),[n]),l=j.useMemo(()=>ee(n),[n]),S=j.useMemo(()=>te(n.length),[n.length]),o=r[Math.min(d,r.length-1)],h=n.length,b=Math.floor(h/2);j.useEffect(()=>{const s=new IntersectionObserver(t=>{t.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.08});return u.current.forEach(t=>{t&&s.observe(t)}),()=>s.disconnect()},[]),j.useEffect(()=>{if(!g)return;if(d>=r.length-1){a(!1);return}const s=setTimeout(()=>{c(t=>Math.min(t+1,r.length-1))},850);return()=>clearTimeout(s)},[g,d,r.length]);const w=s=>{s&&!u.current.includes(s)&&u.current.push(s)},C=s=>{a(!1),y(s),i([...L[s].data]),c(0),m("")},H=()=>{a(!1),y("custom");const t=Array.from({length:15},()=>Math.floor(Math.random()*90)+10);i(t),c(0),m("")},E=()=>{const s=v.split(/[\s,]+/).map(p=>p.trim()).filter(Boolean);if(s.length===0){m("Enter 2 to 15 integers separated by commas or spaces.");return}if(s.length>15){m("Please enter at most 15 numbers so the tree stays clear on screen.");return}const t=s.map(p=>Number(p));if(t.some(p=>!Number.isInteger(p))){m("Only valid integers are allowed (for example: 4, 10, 3, 5, 1, 8, 12).");return}a(!1),y("custom"),i(t),c(0),m("")},U=()=>{a(!1),c(s=>Math.min(s+1,r.length-1))},P=()=>{a(!1),c(s=>Math.max(s-1,0))},F=()=>{a(!1);for(let s=d+1;s<r.length;s++)if(r[s].phase==="select-node"||r[s].phase==="complete"){c(s);return}c(r.length-1)},W=()=>{a(!1),c(0)},z=Object.keys(o.levelWork).map(Number).sort((s,t)=>t-s),R=h>0?(o.totalSwaps/h).toFixed(2):"0.00",q=h>0?(o.totalComparisons/h).toFixed(2):"0.00";return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 2"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Linear Time Build-Heap Algorithm: Mathematical summation proof of O(n) bottom-up heap construction"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why turning an unsorted array of ",e.jsx("span",{className:"font-mono text-cyan-300",children:"N"})," items into a Binary Heap takes strictly ",e.jsx("span",{className:"font-mono text-emerald-300",children:"Θ(N)"})," time with Floyd's bottom-up ",e.jsx("span",{className:"font-mono text-sky-300",children:"siftDown"})," instead of ",e.jsx("span",{className:"font-mono text-amber-300",children:"O(N log N)"}),"."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-202"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Why Bottom-Up Beats Top-Down"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/75 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🏢"})," Plain-English Analogy: Fixing an Office Hierarchy from the Bottom Up"]}),e.jsx("p",{children:"Imagine a 15-person software office where everyone has been seated at random desks, and you must promote the strongest performer to the top so every manager outperforms both direct reports."}),e.jsxs("p",{children:["If you build ",e.jsx("strong",{className:"text-amber-300",children:"Top-Down"})," (hiring one person at a time and letting them climb upward), the 8 junior interns hired last sit at the bottom floor. If the best engineers happen to arrive late, each of those 8 people may climb all the way up 3 flights of stairs to the CEO's chair!"]}),e.jsxs("p",{children:["If you build ",e.jsx("strong",{className:"text-cyan-300",children:"Bottom-Up"})," (Floyd's method), you ",e.jsx("strong",{className:"text-emerald-300",children:"skip all 8 interns completely"}),"—nobody reports to them, so they already satisfy the rule with zero work! Then 4 team leads look down at most 1 floor; 2 senior managers look down at most 2 floors; and only 1 director at the very top ever walks all 3 floors. The crowd at the bottom barely moves, and the few who can move far are rare!"]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, wait a second! In Floyd's loop we still call ",e.jsx("code",{className:"text-cyan-300",children:"siftDown"})," about N/2 times, and ",e.jsx("code",{className:"text-cyan-300",children:"siftDown"})," itself is O(log N). Why isn't N/2 × log N equal to O(N log N)?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Great question, Swadeep! Saying every call costs log N is an overly loose worst-case bound. Only the single root node sits at height log N. Half of all nodes are leaves at height 0, a quarter are at height 1, and an eighth are at height 2.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“Oh! So when we use ",e.jsx("code",{className:"text-emerald-300",children:"siftDown"}),", a node's maximum swaps depend on its ",e.jsx("strong",{children:"height"})," (edges below it), not its ",e.jsx("strong",{children:"depth"})," (edges above it)!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“And when we sum (N / 2^(h+1)) × h across all heights h = 1, 2, 3..., the infinite series ∑ h / 2^h converges to exactly 2, leaving total swaps bounded by N and comparisons bounded by 2N!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-400",children:"Debangshu:"})," ",e.jsxs("em",{children:["“So in C, we just run ",e.jsx("code",{className:"text-cyan-300",children:"for (int i = n / 2 - 1; i >= 0; i--)"}),". Wait—what if someone accidentally makes ",e.jsx("code",{className:"text-amber-300",children:"i"})," an unsigned ",e.jsx("code",{className:"text-amber-300",children:"size_t"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Then ",e.jsx("code",{className:"text-amber-300",children:"i--"})," at 0 wraps around to ",e.jsx("code",{className:"text-amber-300",children:"SIZE_MAX"})," and triggers an infinite loop! Always use a signed counter or guard ",e.jsx("code",{className:"text-emerald-300",children:"n <= 1"})," first.”"]})]})]})]})]})]})}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Bottom-Up Floyd Build-Heap Stepper (Max-Heap)"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Skips leaves i ≥ ⌊N/2⌋, sweeps backward from i = ⌊N/2⌋ - 1 → 0, and tracks work per height h"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["N = ",e.jsx("strong",{className:"text-white",children:h})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Leaves Skipped: ",e.jsx("strong",{className:"text-white",children:h-b})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Step: ",e.jsxs("strong",{className:"text-white",children:[d+1,"/",r.length]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[Object.entries(L).map(([s,t])=>e.jsx("button",{onClick:()=>C(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${N===s?"bg-cyan-500/20 border-cyan-400 text-cyan-200":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:t.label},s)),e.jsx("button",{onClick:H,className:"px-3 py-1.5 rounded-lg text-xs font-semibold border bg-slate-950 border-slate-800 text-amber-300 hover:border-amber-500/50 transition-all",children:"🎲 Random (N = 15)"}),e.jsxs("div",{className:"flex items-center gap-2 ml-auto",children:[e.jsx("input",{type:"text",value:v,onChange:s=>x(s.target.value),placeholder:"e.g. 3, 9, 2, 1, 4, 8, 7",className:"bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-cyan-200 focus:outline-none focus:border-cyan-500 font-mono w-48 sm:w-56"}),e.jsx("button",{onClick:E,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all",children:"Load Array"})]})]}),f&&e.jsxs("div",{className:"text-xs font-mono text-amber-300 bg-amber-950/40 border border-amber-500/30 rounded-lg px-3 py-2",children:["⚠️ ",f]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("button",{onClick:P,disabled:d===0,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition-all border border-slate-700",children:"⏮ Prev"}),e.jsx("button",{onClick:()=>a(s=>!s),className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md",children:g?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:U,disabled:d>=r.length-1,className:"px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"Micro-Step ⏭"}),e.jsx("button",{onClick:F,disabled:d>=r.length-1,className:"px-3.5 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"Next i (i--) ⤵"}),e.jsx("button",{onClick:()=>{a(!1),c(r.length-1)},disabled:d>=r.length-1,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-amber-300 font-semibold text-xs sm:text-sm transition-all border border-slate-700",children:"Finish All"}),e.jsx("button",{onClick:W,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"text-base leading-none mt-0.5",children:"ℹ️"}),e.jsx("span",{children:o.message})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono",children:[e.jsxs("span",{className:"text-slate-400 uppercase tracking-wider font-semibold",children:["Heap Tree View (Leaves at i ≥ ",b," skipped automatically)"]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1 text-cyan-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," Active Sift Node"]}),e.jsxs("span",{className:"flex items-center gap-1 text-amber-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," Swapped / Compared"]}),e.jsxs("span",{className:"flex items-center gap-1 text-emerald-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"})," Valid Subtree / Skipped Leaf"]})]})]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 760 270",className:"w-full min-w-[540px] h-auto select-none",role:"img","aria-label":"Floyd Bottom-Up Build-Heap Tree Visualization",children:[o.array.map((s,t)=>{if(t===0)return null;const p=Math.floor((t-1)/2),_=S[p],T=S[t],A=o.swappedPair&&(o.swappedPair[0]===p&&o.swappedPair[1]===t||o.swappedPair[1]===p&&o.swappedPair[0]===t);return e.jsx("line",{x1:_.x,y1:_.y,x2:T.x,y2:T.y,stroke:A?"#f59e0b":"#334155",strokeWidth:A?3:1.75},`edge-${p}-${t}`)}),o.array.map((s,t)=>{const{x:p,y:_}=S[t],T=t>=b,A=o.activeIdx===t,k=o.swappedPair&&(o.swappedPair[0]===t||o.swappedPair[1]===t),$=o.compareIndices.includes(t),X=o.settledIndices.includes(t),G=B(t,h);let O="#0f172a",I="#475569",M="#e2e8f0";return X&&(O="#064e3b",I="#10b981",M="#d1fae5"),$&&(O="#451a03",I="#f59e0b",M="#fef3c7"),k&&(O="#78350f",I="#fbbf24",M="#ffffff"),A&&(O="#164e63",I="#22d3ee",M="#ffffff"),e.jsxs("g",{children:[e.jsx("circle",{cx:p,cy:_,r:18,fill:O,stroke:I,strokeWidth:A||k?3:2}),e.jsx("text",{x:p,y:_+4,textAnchor:"middle",fill:M,fontSize:"12",fontWeight:"700",fontFamily:"monospace",children:s}),e.jsxs("text",{x:p,y:_+29,textAnchor:"middle",fill:T?"#34d399":"#94a3b8",fontSize:"9",fontFamily:"monospace",children:["[",t,"] h=",G]})]},`node-${t}`)})]})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono",children:[e.jsxs("span",{children:["1D Contiguous Array: ",e.jsxs("strong",{className:"text-sky-300",children:["[0 .. ",Math.max(b-1,0),"] Internal"]})," |"," ",e.jsxs("strong",{className:"text-emerald-400",children:["[",b," .. ",h-1,"] Skipped Leaves"]})]}),e.jsxs("span",{children:["Current sweep pointer:"," ",e.jsx("strong",{className:"text-cyan-300",children:o.rootStart!==null?`i = ${o.rootStart}`:o.phase==="complete"?"Done":"Pre-loop"})]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:o.array.map((s,t)=>{const p=t>=b,_=o.activeIdx===t,T=o.swappedPair&&(o.swappedPair[0]===t||o.swappedPair[1]===t),A=o.compareIndices.includes(t);let k="bg-slate-950 border-slate-800 text-slate-300";return p&&(k="bg-emerald-950/35 border-emerald-700/50 text-emerald-200"),A&&(k="bg-amber-950/50 border-amber-500 text-amber-200"),T&&(k="bg-amber-900/60 border-amber-400 text-white scale-105"),_&&(k="bg-cyan-950 border-cyan-400 text-white scale-105 shadow-md shadow-cyan-950"),e.jsxs("div",{className:`min-w-[52px] flex-1 rounded-lg border p-1.5 text-center transition-all duration-200 ${k}`,children:[e.jsxs("div",{className:"text-[9px] font-mono text-slate-400",children:["[",t,"] ",p?"L":"I"]}),e.jsx("div",{className:"text-sm font-bold font-mono",children:s})]},`arr-${t}`)})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"lg:col-span-2 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-sm font-bold text-sky-300 font-mono uppercase tracking-wider",children:"Live Work Per Tree Height h (Proof Table)"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"∑ (nodes at h) × h ≤ N"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-1.5 pr-3",children:"Height h"}),e.jsx("th",{className:"py-1.5 pr-3",children:"Nodes"}),e.jsx("th",{className:"py-1.5 pr-3",children:"Max Swaps (nodes × h)"}),e.jsx("th",{className:"py-1.5 pr-3",children:"Actual Swaps"}),e.jsx("th",{className:"py-1.5",children:"Actual Comps"})]})}),e.jsx("tbody",{children:z.map(s=>{const t=o.levelWork[s];return e.jsxs("tr",{className:"border-b border-slate-900 text-slate-200",children:[e.jsx("td",{className:"py-1.5 pr-3",children:e.jsxs("span",{className:s===0?"text-emerald-400 font-bold":"text-cyan-300 font-bold",children:["h = ",s," ",s===0?"(Leaves)":""]})}),e.jsx("td",{className:"py-1.5 pr-3",children:t.nodes}),e.jsxs("td",{className:"py-1.5 pr-3 text-slate-400",children:[t.nodes," × ",s," = ",e.jsx("span",{className:"text-sky-300",children:t.maxBudget})]}),e.jsx("td",{className:"py-1.5 pr-3 text-amber-300 font-bold",children:t.swaps}),e.jsx("td",{className:"py-1.5 text-cyan-300",children:t.comparisons})]},`lvl-${s}`)})})]})})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-300 font-mono uppercase tracking-wider",children:"O(N) Bound Meter"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Comparing Bottom-Up vs Top-Down on this exact array:"})]}),e.jsxs("div",{className:"space-y-2.5 text-xs font-mono",children:[e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-300",children:"Bottom-Up Swaps:"}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[o.totalSwaps," (",R,"×N ≤ 1.00×N)"]})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-300",children:"Bottom-Up Comps:"}),e.jsxs("span",{className:"text-cyan-300 font-bold",children:[o.totalComparisons," (",q,"×N ≤ 2.00×N)"]})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-amber-950/30 border border-amber-500/30 flex justify-between items-center",children:[e.jsx("span",{className:"text-amber-200",children:"Top-Down Swaps:"}),e.jsxs("span",{className:"text-amber-400 font-bold",children:[l.swaps," swaps (O(N log N))"]})]})]}),e.jsxs("p",{className:"text-[11px] text-slate-400 leading-relaxed",children:["Notice how ",e.jsx("strong",{className:"text-emerald-300",children:"Total Swaps"})," never exceeds ",e.jsx("strong",{className:"text-white",children:"N"})," (in fact ≤ N - popcount(N)), proving linear ",e.jsx("strong",{className:"text-cyan-300",children:"O(N)"})," work!"]})]})]})]})}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Step-by-Step Mathematical Summation Proof of O(N)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-cyan-400 uppercase font-bold",children:"Step 1 · Count Nodes at Height h"}),e.jsxs("p",{className:"leading-relaxed",children:["Define ",e.jsx("strong",{children:"height h"})," of a node as the longest downward path from that node to a leaf (so leaves have ",e.jsx("code",{className:"text-emerald-300",children:"h = 0"}),", and the root has ",e.jsx("code",{className:"text-cyan-300",children:"h = ⌊log₂ N⌋"}),"). In an N-element heap, the number of nodes at height ",e.jsx("code",{className:"text-cyan-300",children:"h"})," is at most:"]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-cyan-300 text-center",children:"count(h) ≤ ⌈ N / 2^(h + 1) ⌉"})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-sky-400 uppercase font-bold",children:"Step 2 · Bound Work per Node"}),e.jsxs("p",{className:"leading-relaxed",children:["When ",e.jsx("code",{className:"text-sky-300",children:"siftDown"})," starts at height ",e.jsx("code",{className:"text-cyan-300",children:"h"}),", it moves downward at most ",e.jsx("code",{className:"text-cyan-300",children:"h"})," edges. Each step performs at most 1 swap and 2 child comparisons:"]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-sky-300 text-center",children:"Swaps(node at h) ≤ h  |  Comparisons ≤ 2h"})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-emerald-400 uppercase font-bold",children:"Step 3 · Sum Across All Heights"}),e.jsxs("p",{className:"leading-relaxed",children:["Skipping leaves (",e.jsx("code",{className:"text-emerald-300",children:"h = 0"}),"), total swaps ",e.jsx("code",{className:"text-emerald-300",children:"S(N)"})," satisfy:"]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"S(N) ≤ ∑_(h=1 to ⌊log₂ N⌋) (N / 2^(h+1)) · h"}),e.jsx("div",{children:"     = (N / 2) · ∑_(h=1 to ⌊log₂ N⌋) (h / 2^h)"}),e.jsx("div",{children:"     < (N / 2) · ∑_(h=1 to ∞) (h / 2^h)"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-amber-400 uppercase font-bold",children:"Step 4 · Shifting Trick (No Calculus Needed!)"}),e.jsxs("p",{className:"leading-relaxed",children:["Let ",e.jsx("code",{className:"text-amber-300",children:"G = 1/2 + 2/4 + 3/8 + 4/16 + ..."}),". Double it and subtract:"]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"2G = 1 + 2/2 + 3/4 + 4/8 + ..."}),e.jsx("div",{children:"2G - G = 1 + 1/2 + 1/4 + 1/8 + ... = 2"}),e.jsx("div",{className:"text-emerald-300 font-bold",children:"⇒ S(N) ≤ (N / 2) × 2 = N swaps (≤ 2N comps) ⇒ Θ(N)!"})]})]})]})]})}),e.jsxs("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Corner Cases & Complexity Summary"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Leaf-Skipping Invariant"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["For 0-based indexing, any index ",e.jsx("code",{className:"text-cyan-300",children:"i ≥ ⌊N/2⌋"})," has left child ",e.jsx("code",{className:"text-cyan-300",children:"2i + 1 ≥ N"}),". With zero children, all leaves are already valid 1-node heaps."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["0-based last internal node: ",e.jsx("code",{className:"text-slate-200",children:"(N / 2) - 1"}),"."]}),e.jsxs("li",{children:["1-based last internal node: ",e.jsx("code",{className:"text-slate-200",children:"N / 2"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Why Backward Order Is Mandatory"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("code",{className:"text-sky-300",children:"siftDown(i)"})," assumes both child subtrees at ",e.jsx("code",{className:"text-sky-300",children:"2i + 1"})," and ",e.jsx("code",{className:"text-sky-300",children:"2i + 2"})," are already valid heaps. Running the loop forward from ",e.jsx("code",{className:"text-amber-300",children:"0"})," violates that precondition."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Small subtrees stabilize first near the bottom."}),e.jsx("li",{children:"Contiguous array layout keeps sibling reads in the same L1 cache line."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," C Corner Cases & Defensive Guards"]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Unsigned Loop Underflow:"})," Never write ",e.jsx("code",{className:"text-amber-200",children:"for (size_t i = n/2 - 1; i >= 0; i--)"}),"—when ",e.jsx("code",{className:"text-amber-200",children:"i == 0"}),", ",e.jsx("code",{className:"text-amber-200",children:"i--"})," wraps to ",e.jsx("code",{className:"text-amber-200",children:"SIZE_MAX"}),"!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Empty / Single Element:"})," Always guard ",e.jsx("code",{className:"text-cyan-300",children:"if (arr == NULL || n <= 1) return;"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Signed Overflow:"})," For huge arrays near ",e.jsx("code",{className:"text-slate-200",children:"INT_MAX / 2"}),", ",e.jsx("code",{className:"text-slate-200",children:"2 * i + 1"})," overflows signed ",e.jsx("code",{className:"text-slate-200",children:"int"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Complexity Comparison Summary"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-1.5 pr-2",children:"Algorithm"}),e.jsx("th",{className:"py-1.5 pr-2",children:"Worst Time"}),e.jsx("th",{className:"py-1.5",children:"Aux Space"})]})}),e.jsxs("tbody",{className:"text-slate-200",children:[e.jsxs("tr",{className:"border-b border-slate-800/60",children:[e.jsx("td",{className:"py-1.5 pr-2 text-amber-300",children:"Top-Down (N inserts)"}),e.jsx("td",{className:"py-1.5 pr-2",children:"Θ(N log N)"}),e.jsx("td",{className:"py-1.5",children:"O(1)"})]}),e.jsxs("tr",{className:"border-b border-slate-800/60",children:[e.jsx("td",{className:"py-1.5 pr-2 text-emerald-300 font-bold",children:"Floyd Bottom-Up"}),e.jsx("td",{className:"py-1.5 pr-2 text-emerald-300 font-bold",children:"Θ(N)"}),e.jsx("td",{className:"py-1.5 text-emerald-300",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-1.5 pr-2 text-sky-300",children:"Full Heapsort"}),e.jsx("td",{className:"py-1.5 pr-2",children:"Θ(N log N)"}),e.jsx("td",{className:"py-1.5",children:"O(1)"})]})]})]})}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Exact worst-case swaps for Floyd's algorithm: ",e.jsx("code",{className:"text-emerald-300",children:"N - popcount(N)"}),"."]})]})]})]}),e.jsxs("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Benchmark: Bottom-Up O(N) vs Top-Down O(N log N)"]}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Compiles cleanly with ",e.jsx("code",{className:"text-cyan-300",children:"gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror"}),". Measures actual swaps/N and comparisons/N on worst-case ascending arrays up to N = 16,383."]}),e.jsx(K,{code:D,initialCode:D,title:"build_heap_on_demo.c"})]}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(V,{title:"Topic 2 Mastery Check (25 Exam & Interview Questions)",subtitle:"Test your grasp of Floyd's O(N) Build-Heap summation proof, height vs depth, and C edge cases",questions:Q})}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:J,title:"DSA Topic 2 Note: Linear Time Build-Heap Algorithm (Floyd's O(n) Proof)"})}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Y,{topicName:"Linear Time Build-Heap Algorithm (Floyd's O(n) Proof)",note:"Whenever you see a loop of N/2 calls to an O(log N) helper, never assume O(N log N) blindly—check how much work happens at each tree height. In Floyd's Build-Heap, the leaves do zero work and the root is alone at the top, collapsing the sum to linear O(N)!"})})]})]})}export{ce as default};
