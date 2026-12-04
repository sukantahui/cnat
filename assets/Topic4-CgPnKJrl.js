import{b as u,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as Q}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ee}from"./FAQTemplate-16IfroqC.js";import{P as te}from"./PlainTextPrint-C6NaUtnE.js";import{E as ne}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const re=[{id:1,question:"What fundamental property guarantees that Huffman codes can be decoded unambiguously without delimiter characters between symbols?",options:["The Prefix-Free Property: no symbol's codeword is a prefix of any other symbol's codeword","Every symbol is encoded using an identical fixed bit width","All codewords always begin with a 1-bit parity flag","Symbols are sorted alphabetically inside the compressed bitstream"],answer:"The Prefix-Free Property: no symbol's codeword is a prefix of any other symbol's codeword",explanation:"Because real symbols are placed exclusively at the leaves of the Huffman binary tree, no leaf can be an ancestor of another leaf, ensuring no codeword is a prefix of another."},{id:2,question:"Why does Huffman Coding place all input characters strictly at leaf nodes rather than internal nodes?",options:["An internal node represents an ancestor path prefix; placing a symbol there would make its code a prefix of its descendants' codes","Internal nodes cannot store char fields in C structs","Min-Heaps only allow leaf nodes to be extracted","It reduces the number of tree nodes from 2k to k"],answer:"An internal node represents an ancestor path prefix; placing a symbol there would make its code a prefix of its descendants' codes",explanation:"If an internal node held a character with code '10' and a descendant leaf had code '101', the decoder reading '101' would not know whether to stop at '10' or continue to '101'."},{id:3,question:"Given k >= 1 distinct characters with non-zero frequency, how many total nodes exist in the completed Huffman tree?",options:["2k - 1 nodes (k leaves and k - 1 internal nodes)","2k + 1 nodes","k * log2(k) nodes","k nodes total"],answer:"2k - 1 nodes (k leaves and k - 1 internal nodes)",explanation:"Every greedy merge combines 2 existing nodes under 1 new internal parent. To reduce k trees down to 1 root takes k - 1 merges, creating k - 1 internal nodes plus the k original leaves."},{id:4,question:"During Huffman tree construction using a Min-Heap of k initial symbols, how many times is `extractMin` called in total across the merge loop?",options:["2(k - 1) times","k times","k - 1 times","k * (k - 1) times"],answer:"2(k - 1) times",explanation:"Each of the k - 1 merge iterations extracts the two smallest nodes from the Min-Heap (2 extractMin calls) and inserts 1 combined parent node, giving 2(k - 1) extractions in the merge loop."},{id:5,question:"For the classic frequency set {a:5, b:9, c:12, d:13, e:16, f:45}, which two nodes are merged in the very first step?",options:["'a' (5) and 'b' (9) to form an internal node of weight 14","'e' (16) and 'f' (45) to form an internal node of weight 61","'c' (12) and 'd' (13) to form an internal node of weight 25","'a' (5) and 'f' (45) to form an internal node of weight 50"],answer:"'a' (5) and 'b' (9) to form an internal node of weight 14",explanation:"Huffman's greedy rule always extracts the two smallest-frequency nodes first. Among {5, 9, 12, 13, 16, 45}, the two minimums are 5 ('a') and 9 ('b')."},{id:6,question:"Using the frequency set {a:5, b:9, c:12, d:13, e:16, f:45} (100 total characters), what is the minimum total number of bits produced by Huffman coding?",options:["224 bits","300 bits","256 bits","180 bits"],answer:"224 bits",explanation:"Lengths are f:1 (45*1=45), c:3 (12*3=36), d:3 (13*3=39), e:3 (16*3=48), a:4 (5*4=20), b:4 (9*4=36). Sum = 45 + 36 + 39 + 48 + 20 + 36 = 224 bits, compared to 300 bits for 3-bit fixed encoding."},{id:7,question:"In the second merge step for {a:5, b:9, c:12, d:13, e:16, f:45} (after a:5 and b:9 merge into 14), which two nodes are extracted next?",options:["'c' (12) and 'd' (13) to form an internal node of weight 25","Internal node (14) and 'c' (12) to form weight 26","Internal node (14) and 'e' (16) to form weight 30","'d' (13) and 'e' (16) to form weight 29"],answer:"'c' (12) and 'd' (13) to form an internal node of weight 25",explanation:"After step 1, the Min-Heap holds {12, 13, 14, 16, 45}. The two smallest weights are 12 ('c') and 13 ('d'), which merge into weight 25."},{id:8,question:"Why is a binary Min-Heap preferred over re-sorting an array at every merge step?",options:["Min-Heap reduces the tree construction time from O(k^2 log k) to O(k log k)","Min-Heap guarantees the output string is always shorter than the header","Arrays cannot store pointers to tree structs in C","Min-Heap eliminates the need for DFS during code generation"],answer:"Min-Heap reduces the tree construction time from O(k^2 log k) to O(k log k)",explanation:"Extracting two minimums and inserting one merged node takes O(log k) per step in a Min-Heap across k - 1 steps -> O(k log k), whereas re-sorting at each step takes O(k^2 log k)."},{id:9,question:"What is the maximum capacity ever needed for the Min-Heap array when compressing an arbitrary ASCII/byte stream?",options:["k (at most 256 for 8-bit bytes), because every merge removes 2 nodes and adds 1, shrinking heap size by 1","2k - 1, because internal nodes are also inserted into the heap","N (the total length of the input string)","2^k, because tree height can grow exponentially"],answer:"k (at most 256 for 8-bit bytes), because every merge removes 2 nodes and adds 1, shrinking heap size by 1",explanation:"The heap starts with k leaves. Each iteration extracts 2 nodes and inserts 1 merged node, so heap size strictly decreases (k, k-1, ..., 1) and never exceeds k."},{id:10,question:"What critical bug occurs if a C program counts frequencies using `freq[str[i]]++` on a string containing bytes >= 128 without casting?",options:["On platforms with signed char, str[i] is negative (-128..-1), causing out-of-bounds negative array indexing","The compiler refuses to compile any array indexed by char","Frequency counts wrap around at 127","malloc automatically frees the array"],answer:"On platforms with signed char, str[i] is negative (-128..-1), causing out-of-bounds negative array indexing",explanation:"Always cast to `(unsigned char)str[i]` before indexing `freq[256]`, guaranteeing an index in the safe range [0, 255]."},{id:11,question:'What happens in a naive Huffman DFS `generateCodes` function if the input consists of only 1 unique character (e.g., "AAAAA")?',options:["The merge loop runs 0 times and the root is a leaf at depth 0, producing an empty 0-bit code unless explicitly handled as '0'","The Min-Heap crashes with a divide-by-zero error","The single character automatically receives the 8-bit code '00000000'","The while loop runs infinitely"],answer:"The merge loop runs 0 times and the root is a leaf at depth 0, producing an empty 0-bit code unless explicitly handled as '0'",explanation:"When k = 1, `while (heap->size > 1)` is immediately false. Depth at the root leaf is 0, so a guard `if (depth == 0)` must assign at least a 1-bit code like '0' so the decoder knows how many characters to emit."},{id:12,question:"When decoding a Huffman-compressed bitstream using the Huffman tree, what happens each time you follow a bit '0' or '1' and land on a leaf node?",options:["Emit the leaf's character and immediately reset the traversal cursor back to the root","Delete the leaf node from the tree and continue from its sibling","Skip the next bit as a stop delimiter","Push the character onto a Min-Heap"],answer:"Emit the leaf's character and immediately reset the traversal cursor back to the root",explanation:"Because Huffman codes are prefix-free, hitting a leaf unambiguously terminates the current symbol's code; the next bit in the stream immediately begins the next symbol from the root."},{id:13,question:"What is the worst-case maximum height (longest codeword length) of a Huffman tree with k distinct symbols?",options:["k - 1 bits, which occurs when frequencies grow like Fibonacci numbers (1, 1, 2, 3, 5, 8, ...)","Always ceil(log2(k)) bits","Always 8 bits","2k bits"],answer:"k - 1 bits, which occurs when frequencies grow like Fibonacci numbers (1, 1, 2, 3, 5, 8, ...)",explanation:"If symbol frequencies follow the Fibonacci sequence, every newly merged subtree is still smaller than or equal to the next symbol, creating a completely skewed tree of height k - 1."},{id:14,question:"If all k symbols in an input file appear with the exact same frequency (uniform distribution), what does the Huffman tree look like?",options:["A balanced (complete/nearly complete) tree where code lengths are either floor(log2 k) or ceil(log2 k), giving little or no savings over fixed-length encoding","A maximally skewed linear chain of height k - 1","Every symbol receives a 1-bit code","Huffman coding fails to terminate"],answer:"A balanced (complete/nearly complete) tree where code lengths are either floor(log2 k) or ceil(log2 k), giving little or no savings over fixed-length encoding",explanation:"Huffman coding exploits skewed frequency distributions. When all characters are equally likely, entropy is maximized and variable-length coding degenerates to balanced fixed-width lengths."},{id:15,question:"In the C `HuffmanNode` struct, why do we include an explicit `int isLeaf` flag instead of checking `ch != '*'`?",options:["Because the actual input text itself might contain the literal '*' character as a valid symbol","Because C forbids comparing char fields inside structs","Because checking `isLeaf` makes `malloc` allocate half as much memory","Because internal nodes do not have left and right pointers"],answer:"Because the actual input text itself might contain the literal '*' character as a valid symbol",explanation:"Using a sentinel character like '$' or '*' fails if the user compresses text containing '$' or '*'. Checking `isLeaf` (or `!node->left && !node->right`) works cleanly for all 256 byte values."},{id:16,question:"What is the time complexity of decoding a compressed bitstream of total length B bits using the Huffman tree?",options:["O(B), because each bit advances the tree cursor by exactly one edge","O(B log k), because each bit requires a heap extraction","O(B^2), because the tree must be rebuilt for every character","O(k^2), independent of bitstream length"],answer:"O(B), because each bit advances the tree cursor by exactly one edge",explanation:"Each bit in the encoded stream moves the pointer one step down (`left` or `right`) in O(1) time, so decoding the entire B-bit stream takes O(B) time."},{id:17,question:"What is the total time complexity of the entire Huffman compression pipeline on an input of length N with k distinct symbols?",options:["O(N + k log k), where O(N) scans/encodes the text and O(k log k) builds the tree","O(N^2 log N)","O(k^3)","O(N log N * k)"],answer:"O(N + k log k), where O(N) scans/encodes the text and O(k log k) builds the tree",explanation:"Frequency counting and encoding each scan N characters in O(N) time (using a direct codeTable lookup), while the Min-Heap merges k symbols in O(k log k)."},{id:18,question:"What is the time complexity of building the initial Min-Heap of k leaf nodes using bottom-up `minHeapify` (Floyd's algorithm) vs k repeated insertions?",options:["O(k) for bottom-up buildMinHeap vs O(k log k) for k repeated insertions","O(k log k) for bottom-up buildMinHeap vs O(k^2) for k insertions","O(1) for both","O(k^2) for bottom-up buildMinHeap"],answer:"O(k) for bottom-up buildMinHeap vs O(k log k) for k repeated insertions",explanation:"Bottom-up `buildMinHeap` starts at index `(k / 2) - 1` and sifts down, summing heights across levels to O(k). Subsequent k - 1 merges still take O(k log k)."},{id:19,question:"Which traversal order MUST be used in C to free all dynamically allocated nodes of a Huffman tree without Use-After-Free bugs?",options:["Post-order traversal: free left subtree, free right subtree, then free the current node","Pre-order traversal: free the current node first, then traverse left and right","Level-order traversal without storing child pointers","Free only the root node; the OS immediately reclaims children during execution"],answer:"Post-order traversal: free left subtree, free right subtree, then free the current node",explanation:"Freeing a parent before reading `node->left` and `node->right` is a Use-After-Free error. Post-order ensures both subtrees are freed before releasing the parent."},{id:20,question:"Can Huffman Coding produce multiple different valid codebooks for the exact same frequency table?",options:["Yes: ties in Min-Heap frequencies or swapping left/right (0/1) branches yield different codes with the exact same optimal total bit length","No: the Huffman tree is always mathematically unique down to every 0 and 1 bit","Only if the input length N is a prime number","Only when fixed-length codes are shorter than Huffman codes"],answer:"Yes: ties in Min-Heap frequencies or swapping left/right (0/1) branches yield different codes with the exact same optimal total bit length",explanation:"Swapping left/right children flips 0s and 1s without changing codeword lengths, and breaking frequency ties differently changes subtree shapes while preserving minimum weighted path length."},{id:21,question:"In the Kraft-McMillan inequality for a binary prefix-free code with codeword lengths l_1, l_2, ..., l_k, what condition holds for any completed Huffman tree (k >= 2)?",options:["Sum of 2^(-l_i) over all k symbols equals exactly 1","Sum of 2^(-l_i) is strictly greater than k","Sum of l_i equals 2^k","Product of l_i equals 1"],answer:"Sum of 2^(-l_i) over all k symbols equals exactly 1",explanation:"Because a Huffman tree for k >= 2 is a full binary tree (every internal node has 2 children), its leaves partition the entire probability space so sum(2^-l_i) = 1."},{id:22,question:"Why might Huffman compression make a very tiny 10-byte file LARGER instead of smaller on disk?",options:["The compressed file must also store the codebook or frequency header so the decoder can reconstruct the tree","Huffman trees always pad every character to 16 bits","Min-Heap nodes take 64 bytes inside the output bitstream","Huffman coding is lossy on files under 1 KB"],answer:"The compressed file must also store the codebook or frequency header so the decoder can reconstruct the tree",explanation:"Without storing the frequency table or canonical code lengths in the file header, a decoder cannot rebuild the Huffman tree; on tiny inputs, header overhead outweighs payload savings."},{id:23,question:"If symbol frequencies are already given in sorted non-decreasing order, can a Huffman tree be constructed faster than O(k log k)?",options:["Yes, in O(k) time using two FIFO queues (one for sorted leaves, one for newly merged internal nodes)","No, Omega(k log k) is an unbreakable lower bound even for sorted frequencies","Yes, in O(1) time without visiting all k symbols","Only by using a Max-Heap instead of a Min-Heap"],answer:"Yes, in O(k) time using two FIFO queues (one for sorted leaves, one for newly merged internal nodes)",explanation:"Since newly merged parent sums are monotonically non-decreasing, the two smallest nodes at every step always sit at the fronts of the two queues, allowing O(1) extraction per merge."},{id:24,question:"In `minHeapify(heap, idx)` for a 0-indexed array storing `HuffmanNode *`, what are the left and right child indices?",options:["left = 2 * idx + 1 and right = 2 * idx + 2","left = 2 * idx and right = 2 * idx + 1","left = idx / 2 and right = idx / 2 + 1","left = idx + 1 and right = idx + 2"],answer:"left = 2 * idx + 1 and right = 2 * idx + 2",explanation:"In a 0-indexed binary heap stored in a contiguous C array, node `idx` has children at `2*idx + 1` and `2*idx + 2`, and parent at `(idx - 1) / 2`."},{id:25,question:"Which statement accurately describes the optimality of Huffman Coding?",options:["Among all instantaneous (prefix-free) symbol-by-symbol codes, Huffman coding produces the minimum expected codeword length","Huffman coding always achieves a 90% compression ratio regardless of input entropy","Huffman coding is a lossy compression algorithm like JPEG","Huffman coding always outperforms LZ77 + Huffman (DEFLATE) on repeated substrings"],answer:"Among all instantaneous (prefix-free) symbol-by-symbol codes, Huffman coding produces the minimum expected codeword length",explanation:"Huffman's greedy algorithm is mathematically proven optimal for symbol-by-symbol prefix-free lossless coding, though multi-symbol dictionary methods like LZ77 (used alongside Huffman in ZIP/PNG) capture repeated phrases too."}],se=`================================================================================\r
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
`,_=`#include <stdio.h>\r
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
`,U=[{id:"clrs",label:"CLRS Classic (6 symbols)",sourceText:null,entries:[{ch:"a",freq:5},{ch:"b",freq:9},{ch:"c",freq:12},{ch:"d",freq:13},{ch:"e",freq:16},{ch:"f",freq:45}]},{id:"mississippi",label:'"MISSISSIPPI"',sourceText:"MISSISSIPPI",entries:null},{id:"abracadabra",label:'"ABRACADABRA"',sourceText:"ABRACADABRA",entries:null},{id:"single",label:'Corner Case: "AAAA"',sourceText:"AAAA",entries:null}];function W(n){const a=new Map;for(const s of n)a.set(s,(a.get(s)||0)+1);return Array.from(a.entries()).sort((s,r)=>s[1]-r[1]||s[0].localeCompare(r[0])).map(([s,r])=>({ch:s,freq:r}))}function I(n){return n===" "?"SPC":n===`
`?"\\n":n==="	"?"\\t":n}function B(n,a){return n.freq!==a.freq?n.freq-a.freq:n.order-a.order}function z(n,a){let s=a;const r=2*a+1,l=2*a+2;r<n.length&&B(n[r],n[s])<0&&(s=r),l<n.length&&B(n[l],n[s])<0&&(s=l),s!==a&&([n[a],n[s]]=[n[s],n[a]],z(n,s))}function ae(n){const a=[...n];for(let s=Math.floor(a.length/2)-1;s>=0;s--)z(a,s);return a}function P(n){if(n.length===0)return null;const a=n[0],s=n.pop();return n.length>0&&(n[0]=s,z(n,0)),a}function ie(n,a){n.push(a);let s=n.length-1;for(;s>0;){const r=Math.floor((s-1)/2);if(B(n[r],n[s])<=0)break;[n[r],n[s]]=[n[s],n[r]],s=r}}function $(n){if(n.length<2)return[];const a=[...n],s=P(a),r=P(a);return[s.id,r.id]}function oe(n){let a=1;const s=n.map((c,h)=>({id:a++,order:h,ch:c.ch,freq:c.freq,isLeaf:!0,left:null,right:null}));let r=ae(s);const l=[{step:0,heap:[...r],nextTwoIds:$(r),justMergedIds:[],justCreatedId:null,narration:r.length===1?`Single-symbol corner case: Min-Heap has 1 leaf ('${I(r[0].ch)}': ${r[0].freq}). No merges needed — assign 1-bit code "0".`:`Initialized Min-Heap with ${r.length} symbol leaves. Ready to extract the two smallest frequencies.`}];let m=1,b=s.length;for(;r.length>1;){const c=[...r],h=P(c),y=P(c),N={id:a++,order:b++,ch:"*",freq:h.freq+y.freq,isLeaf:!1,left:h,right:y};ie(c,N),r=c;const S=h.isLeaf?`'${I(h.ch)}':${h.freq}`:`(*:${h.freq})`,x=y.isLeaf?`'${I(y.ch)}':${y.freq}`:`(*:${y.freq})`;l.push({step:m,heap:[...r],nextTwoIds:$(r),justMergedIds:[h.id,y.id],justCreatedId:N.id,narration:`Merge #${m}: Extracted ${S} & ${x} → Created internal node (*:${N.freq}) → Re-inserted into Min-Heap (size = ${r.length}).`}),m++}return l}function le(n){if(!n)return[];const a=[];function s(r,l,m){if(!r)return;const b=[...m,r.id];if(r.isLeaf){const c=l.length===0?"0":l;a.push({id:r.id,ch:r.ch,freq:r.freq,code:c,nodePath:b});return}s(r.left,l+"0",b),s(r.right,l+"1",b)}return s(n,"",[]),a.sort((r,l)=>r.code.length-l.code.length||l.freq-r.freq)}function de(n){const a=[],s=[];let r=0,l=0;const m=66,b=76,c=36,h=44;function y(j,d,w){if(!j)return null;if(d>l&&(l=d),j.isLeaf){const E=h+r*m,C=c+d*b;r+=1;const T={...j,x:E,y:C,depth:d,treeIdx:w};return a.push(T),T}const H=y(j.left,d+1,w),p=y(j.right,d+1,w),f=(H.x+p.x)/2,o=c+d*b,M={...j,x:f,y:o,depth:d,treeIdx:w};return a.push(M),s.push({fromId:M.id,toId:H.id,x1:f,y1:o,x2:H.x,y2:H.y,bit:"0"}),s.push({fromId:M.id,toId:p.id,x1:f,y1:o,x2:p.x,y2:p.y,bit:"1"}),M}const N=[...n].sort((j,d)=>B(j,d));N.forEach((j,d)=>{y(j,0,d),d<N.length-1&&(r+=.45)});const S=Math.max(660,h*2+Math.max(0,r-1)*m),x=Math.max(210,c+l*b+52);return{nodes:a,edges:s,width:S,height:x}}function ge(){const n=u.useRef([]),[a,s]=u.useState("clrs"),[r,l]=u.useState("BARRACKPORE"),[m,b]=u.useState(U[0].entries),[c,h]=u.useState(null),[y,N]=u.useState(0),[S,x]=u.useState(null),[j,d]=u.useState("");u.useEffect(()=>{const t=new IntersectionObserver(i=>{i.forEach(v=>{v.isIntersecting&&v.target.classList.add("is-visible")})},{threshold:.08});return n.current.forEach(i=>{i&&t.observe(i)}),()=>t.disconnect()},[]);const w=t=>{t&&!n.current.includes(t)&&n.current.push(t)},H=u.useMemo(()=>oe(m),[m]),p=Math.min(y,H.length-1),f=H[p],o=f.heap.length===1,M=H.length-1,E=u.useMemo(()=>de(f.heap),[f]),C=u.useMemo(()=>o?le(f.heap[0]):[],[o,f]),T=u.useMemo(()=>{if(!S||!o)return new Set;const t=C.find(i=>i.id===S);return t?new Set(t.nodePath):new Set},[S,o,C]),g=u.useMemo(()=>{const t=m.reduce((R,O)=>R+O.freq,0),i=m.length,v=i<=1?1:Math.ceil(Math.log2(i)),k=t*v,q=t*8,A=o?C.reduce((R,O)=>R+O.freq*O.code.length,0):0,L=o&&t>0?(A/t).toFixed(2):"—",F=o&&k>0?((k-A)/k*100).toFixed(1):"0.0",J=o&&q>0?((q-A)/q*100).toFixed(1):"0.0";return{totalChars:t,uniqueCount:i,fixedBitWidth:v,fixedTotalBits:k,asciiTotalBits:q,huffmanTotalBits:A,avgBitsPerChar:L,savedVsFixed:F,savedVsAscii:J}},[m,o,C]),D=u.useMemo(()=>{const t=new Map;return C.forEach(i=>t.set(i.ch,i.code)),t},[C]),G=t=>{s(t.id),d(""),x(null),N(0),t.entries?(b(t.entries),h(null)):(b(W(t.sourceText)),h(t.sourceText))},Z=()=>{const t=r;if(!t||t.length===0){d("Please type at least 1 character to count frequencies.");return}if(t.length>64){d("Please keep custom text at 64 characters or fewer for clear tree layout.");return}d(""),s("custom"),h(t),b(W(t)),x(null),N(0)},V=()=>{p<H.length-1&&(N(p+1),x(null))},Y=()=>{p>0&&(N(p-1),x(null))},X=()=>{N(H.length-1),x(null)},K=()=>{N(0),x(null)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 002_002 · Topic 4"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Huffman Coding Tree Construction: Frequency Counting, Min-Heap Extraction & Prefix Code Generation"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Turn skewed character counts into optimal variable-length binary codes using a Min-Heap, guarantee unambiguous decoding with the Prefix-Free property, and measure real bit savings."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-204"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"📮"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Telegraph Operator's Envelope Trick"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Don't Pay 8 Bits for Everything"}),e.jsxs("p",{className:"leading-relaxed",children:["ASCII gives every letter an equal 8-bit box, whether it appears 45 times (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"'f'"}),") or 5 times (",e.jsx("code",{className:"text-amber-300 font-mono",children:"'a'"}),"). Just like Samuel Morse gave ",e.jsx("code",{className:"font-mono",children:"'E'"})," a single dot (",e.jsx("code",{className:"font-mono",children:"."}),") and ",e.jsx("code",{className:"font-mono",children:"'Q'"})," a long pattern, common letters deserve tiny 1-bit or 2-bit codes!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Pair the Least-Used Letters First"}),e.jsxs("p",{className:"leading-relaxed",children:["A ",e.jsx("strong",{children:"Min-Heap"})," acts like an automatic sorting tray that always hands you the two lightest weights. Merge those two lightest nodes under a joint sum, drop the new bundle back in, and repeat—pushing rare letters down to deeper branches!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Leaves-Only = Zero Delimiters"}),e.jsxs("p",{className:"leading-relaxed",children:["In Morse code, operators pause between letters so ",e.jsx("code",{className:"font-mono",children:".-"})," isn't confused with ",e.jsx("code",{className:"font-mono",children:"ET"}),". Huffman puts characters ",e.jsx("strong",{children:"only at tree leaves"}),": once a path reaches a leaf, the symbol ends—no spaces needed!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, if ',e.jsx("code",{className:"text-cyan-300 font-mono",children:"'f'"})," gets ",e.jsx("code",{className:"font-mono",children:"0"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'c'"})," gets ",e.jsx("code",{className:"font-mono",children:"100"}),", how does the computer split a mashed-up stream like ",e.jsx("code",{className:"text-amber-300 font-mono",children:"0100111"}),' without commas between bits?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Trace it from the root! Read ',e.jsx("code",{className:"font-mono",children:"0"})," → you immediately hit leaf ",e.jsx("code",{className:"font-mono",children:"'f'"}),", emit it, and jump back to the root. Next read ",e.jsx("code",{className:"font-mono",children:"1 → 0 → 0"})," → leaf ",e.jsx("code",{className:"font-mono",children:"'c'"}),'! Because no leaf is ever an ancestor of another leaf, no codeword can ever masquerade as the start of a longer one."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"And why do we keep extracting from a ',e.jsx("strong",{children:"Min-Heap"})," instead of just calling ",e.jsx("code",{className:"font-mono",children:"qsort()"}),' on an array at every step?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Re-sorting at every step costs O(k² log k). A Min-Heap extracts the two minimums and inserts their combined parent in O(log k) per merge, finishing all k − 1 merges in ',e.jsx("strong",{children:"O(k log k)"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Abhronila & Debangshu:"})," ",e.jsxs("em",{children:['"Wait—we spotted two C traps too! If we compress ',e.jsx("code",{className:"font-mono",children:'"AAAA"'})," (just 1 unique symbol), the merge loop runs 0 times so DFS depth is 0—we must give it code ",e.jsx("code",{className:"font-mono",children:'"0"'}),"! And when counting frequencies in ",e.jsx("code",{className:"font-mono",children:"freq[256]"}),", we must cast ",e.jsx("code",{className:"font-mono",children:"(unsigned char)"}),` so bytes ≥ 128 don't become negative indices!"`]})]})]})]})]})}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌲"})," Interactive Huffman Compression Stepper"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Count frequencies → Extract 2 smallest from Min-Heap → Build Prefix Tree & inspect bit savings"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Merge Step:"," ",e.jsxs("strong",{className:"text-white",children:[p," / ",M]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-400",children:["Heap Size: ",e.jsx("strong",{className:"text-white",children:f.heap.length})]}),e.jsx("div",{className:`px-3 py-1.5 rounded-lg border font-semibold ${o?"bg-emerald-950/60 border-emerald-500/50 text-emerald-300":"bg-amber-950/50 border-amber-500/40 text-amber-300"}`,children:o?"Tree Complete ✓":"Building Tree..."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1",children:"Datasets:"}),U.map(t=>e.jsx("button",{onClick:()=>G(t),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${a===t.id?"bg-cyan-600 text-slate-950 border-cyan-400 shadow":"bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-500/50"}`,children:t.label},t.id))]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[e.jsx("input",{type:"text",value:r,onChange:t=>l(t.target.value),placeholder:"Type custom text (e.g. DATA STRUCTURES)",className:"flex-1 min-w-[200px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm text-cyan-200 font-mono focus:outline-none focus:border-cyan-400"}),e.jsx("button",{onClick:Z,className:"px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"Count Frequencies & Load"})]}),j&&e.jsx("p",{className:"text-xs text-rose-400 font-mono",children:j})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("button",{onClick:V,disabled:o,className:`px-4 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-md ${o?"bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed":"bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-950/60"}`,children:[e.jsx("span",{children:"🔀"}),e.jsx("span",{children:"Merge Two Smallest"})]}),e.jsx("button",{onClick:Y,disabled:p===0,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 font-semibold text-sm border border-slate-700 transition-all",children:"⏮ Step Back"}),e.jsx("button",{onClick:X,disabled:o,className:"px-3.5 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 disabled:opacity-40 disabled:cursor-not-allowed text-cyan-300 font-semibold text-sm border border-cyan-700/60 transition-all",children:"⏭ Auto-Finish Tree"}),e.jsx("button",{onClick:K,className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-sm border border-slate-700 transition-all",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"text-base leading-none mt-0.5",children:"ℹ️"}),e.jsx("span",{children:f.narration})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4",children:[e.jsxs("div",{className:"lg:col-span-4 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:"Stage 1: Character Frequencies"}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["N = ",g.totalChars,", k = ",g.uniqueCount]})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:m.map(t=>e.jsxs("div",{className:"px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs flex items-center gap-1.5",children:[e.jsxs("span",{className:"text-emerald-300 font-bold",children:["'",I(t.ch),"'"]}),e.jsx("span",{className:"text-slate-500",children:":"}),e.jsx("span",{className:"text-cyan-300 font-semibold",children:t.freq})]},t.ch))})]}),e.jsxs("div",{className:"lg:col-span-8 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Stage 2: Live Min-Heap Array (0-Indexed)"}),e.jsxs("div",{className:"flex items-center gap-3 text-[11px] font-mono",children:[e.jsx("span",{className:"text-amber-300",children:"■ Next 2 to Extract"}),e.jsx("span",{className:"text-emerald-300",children:"■ Just Merged"})]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2.5",children:f.heap.map((t,i)=>{const v=f.nextTwoIds.includes(t.id),k=f.justCreatedId===t.id;return e.jsxs("div",{className:`px-3 py-2 rounded-xl border font-mono text-xs flex flex-col items-center min-w-[68px] transition-all ${v?"bg-amber-950/50 border-amber-400 text-amber-200 shadow-md shadow-amber-950/50":k?"bg-emerald-950/50 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-950/50":"bg-slate-900 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{className:"text-[10px] text-slate-400",children:["idx[",i,"]"]}),e.jsx("span",{className:"font-bold text-sm",children:t.isLeaf?`'${I(t.ch)}'`:"(*)"}),e.jsxs("span",{className:"text-[11px] text-cyan-300",children:["freq: ",t.freq]})]},t.id)})})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:o?"Completed Huffman Binary Tree (Hover/Click a leaf or code row to trace path)":"Min-Heap Forest (Each merge joins the 2 lightest trees under a new internal parent)"}),e.jsxs("div",{className:"flex items-center gap-4 text-[11px] font-mono",children:[e.jsx("span",{className:"text-cyan-400",children:"Left Edge = 0"}),e.jsx("span",{className:"text-amber-400",children:"Right Edge = 1"})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-lg bg-slate-950 border border-slate-900",children:e.jsxs("svg",{viewBox:`0 0 ${E.width} ${E.height}`,className:"w-full min-w-[540px] h-auto max-h-[420px]",role:"img","aria-label":"Huffman Coding Tree Visualization",children:[E.edges.map(t=>{const i=T.has(t.fromId)&&T.has(t.toId),v=(t.x1+t.x2)/2,k=(t.y1+t.y2)/2,q=i?"#34d399":t.bit==="0"?"#22d3ee":"#fbbf24";return e.jsxs("g",{children:[e.jsx("line",{x1:t.x1,y1:t.y1,x2:t.x2,y2:t.y2,stroke:q,strokeWidth:i?3.2:1.8,strokeOpacity:T.size>0&&!i?.25:.85}),e.jsx("circle",{cx:v,cy:k,r:10,fill:"#020617",stroke:q,strokeWidth:1.2,opacity:T.size>0&&!i?.35:1}),e.jsx("text",{x:v,y:k+3.5,textAnchor:"middle",fontSize:"11",fontWeight:"700",fontFamily:"monospace",fill:q,opacity:T.size>0&&!i?.35:1,children:t.bit})]},`${t.fromId}-${t.toId}`)}),E.nodes.map(t=>{const i=f.nextTwoIds.includes(t.id),v=f.justCreatedId===t.id,k=T.has(t.id),q=T.size>0&&!k;let A=t.isLeaf?"#064e3b":"#0f172a",L=t.isLeaf?"#34d399":"#38bdf8";return i?(A="#451a03",L="#fbbf24"):v&&(A="#065f46",L="#22d3ee"),k&&(A="#047857",L="#6ee7b7"),e.jsxs("g",{opacity:q?.3:1,onMouseEnter:()=>{t.isLeaf&&o&&x(t.id)},onMouseLeave:()=>{t.isLeaf&&o&&x(null)},onClick:()=>{t.isLeaf&&o&&x(F=>F===t.id?null:t.id)},style:{cursor:t.isLeaf&&o?"pointer":"default"},children:[e.jsx("circle",{cx:t.x,cy:t.y,r:t.isLeaf?22:19,fill:A,stroke:L,strokeWidth:k||i?2.8:2}),t.isLeaf?e.jsxs(e.Fragment,{children:[e.jsx("text",{x:t.x,y:t.y-2,textAnchor:"middle",fontSize:"12",fontWeight:"700",fontFamily:"monospace",fill:"#ecfeff",children:I(t.ch)}),e.jsx("text",{x:t.x,y:t.y+12,textAnchor:"middle",fontSize:"10",fontFamily:"monospace",fill:"#a7f3d0",children:t.freq})]}):e.jsx("text",{x:t.x,y:t.y+4,textAnchor:"middle",fontSize:"12",fontWeight:"700",fontFamily:"monospace",fill:"#bae6fd",children:t.freq})]},t.id)})]})})]}),o?e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/90 border border-emerald-500/30 rounded-xl p-4 overflow-x-auto space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Stage 3: Generated Prefix-Free Binary Codes"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Hover any row to trace tree path"})]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-3",children:"Symbol"}),e.jsx("th",{className:"py-2 pr-3",children:"Freq"}),e.jsx("th",{className:"py-2 pr-3",children:"Huffman Code"}),e.jsx("th",{className:"py-2 pr-3",children:"Len"}),e.jsx("th",{className:"py-2",children:"Subtotal Bits"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/70",children:C.map(t=>{const i=S===t.id;return e.jsxs("tr",{onMouseEnter:()=>x(t.id),onMouseLeave:()=>x(null),className:`transition-colors cursor-pointer ${i?"bg-emerald-950/50":"hover:bg-slate-900/70"}`,children:[e.jsxs("td",{className:"py-2 pr-3 font-bold text-emerald-300",children:["'",I(t.ch),"'"]}),e.jsx("td",{className:"py-2 pr-3 text-slate-300",children:t.freq}),e.jsx("td",{className:"py-2 pr-3",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700/60 text-cyan-300 font-bold",children:t.code})}),e.jsxs("td",{className:"py-2 pr-3 text-sky-300",children:[t.code.length," b"]}),e.jsxs("td",{className:"py-2 text-amber-300",children:[t.freq," × ",t.code.length," = ",t.freq*t.code.length]})]},t.id)})})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/90 border border-cyan-500/30 rounded-xl p-4 space-y-4",children:[e.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Compression & Bit Savings Summary"}),e.jsxs("div",{className:"space-y-3 text-xs font-mono",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"8-bit ASCII Fixed"}),e.jsxs("span",{children:[g.asciiTotalBits," bits"]})]}),e.jsx("div",{className:"h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:"h-full bg-rose-500/80 w-full rounded-full"})})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsxs("span",{children:[g.fixedBitWidth,"-bit Fixed (",g.uniqueCount," sym)"]}),e.jsxs("span",{children:[g.fixedTotalBits," bits"]})]}),e.jsx("div",{className:"h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:"h-full bg-amber-500/85 rounded-full transition-all duration-500",style:{width:`${Math.min(100,Math.round(g.fixedTotalBits/g.asciiTotalBits*100))}%`}})})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-emerald-300 font-bold",children:[e.jsx("span",{children:"Huffman Variable-Length"}),e.jsxs("span",{children:[g.huffmanTotalBits," bits"]})]}),e.jsx("div",{className:"h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:"h-full bg-emerald-400 rounded-full transition-all duration-500",style:{width:`${Math.min(100,Math.max(4,Math.round(g.huffmanTotalBits/g.asciiTotalBits*100)))}%`}})})]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Avg Bits / Char"}),e.jsx("div",{className:"text-base font-bold text-cyan-300",children:g.avgBitsPerChar})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30",children:[e.jsx("div",{className:"text-[10px] text-emerald-300/80",children:"Saved vs Fixed / ASCII"}),e.jsxs("div",{className:"text-sm font-bold text-emerald-300",children:[g.savedVsFixed,"% / ",g.savedVsAscii,"%"]})]})]}),c&&e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5",children:[e.jsxs("div",{className:"text-[10px] font-mono uppercase text-sky-400",children:['Encoded Bitstream for "',c,'":']}),e.jsx("div",{className:"flex flex-wrap gap-1 font-mono text-[11px] break-all",children:Array.from(c).map((t,i)=>e.jsx("span",{title:`'${I(t)}' → ${D.get(t)}`,className:"px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300",children:D.get(t)},i))})]})]})]}):e.jsx("div",{className:"bg-slate-950/70 border border-amber-500/30 rounded-xl p-4 text-xs sm:text-sm font-mono text-amber-300 flex items-center justify-between gap-4",children:e.jsxs("span",{children:["⏳ ",M-p," merge",M-p===1?"":"s"," remaining. Click ",e.jsx("strong",{children:"Merge Two Smallest"})," until heap size reaches 1 to generate prefix codes and bit savings."]})})]})}),e.jsxs("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Three-Stage Mechanics, Corner Cases & Complexity Bounds"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400",children:["1️⃣ Stage 1: Frequency Counting (",e.jsx("code",{className:"font-mono",children:"freq[256]"}),")"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A single linear pass counts occurrences of every byte in ",e.jsx("strong",{children:"O(N)"})," time. Using a flat 256-slot array gives O(1) increments with zero hash collisions."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300",children:"freq[(unsigned char)text[i]]++;"}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Only symbols with ",e.jsx("code",{className:"font-mono text-sky-300",children:"freq > 0"})," become leaf nodes in the Min-Heap."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Stage 2: Min-Heap Greedy Merges"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["With ",e.jsx("strong",{children:"k"})," distinct symbols, bottom-up ",e.jsx("code",{className:"font-mono text-sky-300",children:"buildMinHeap"})," runs in ",e.jsx("strong",{children:"O(k)"}),". The loop runs ",e.jsx("strong",{children:"k − 1"})," times:"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Extract 2 smallest nodes: ",e.jsx("code",{className:"font-mono",children:"left"})," & ",e.jsx("code",{className:"font-mono",children:"right"})," (2 × O(log k))."]}),e.jsxs("li",{children:["Create internal parent with weight ",e.jsx("code",{className:"font-mono",children:"left->freq + right->freq"}),"."]}),e.jsx("li",{children:"Re-insert parent (1 × O(log k)); heap size shrinks by 1 each step."}),e.jsxs("li",{children:["Final tree always contains exact ",e.jsx("strong",{children:"2k − 1"})," nodes (k leaves, k − 1 internal)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"3️⃣ Stage 3: Prefix Code Generation & Decoding"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A single ",e.jsx("strong",{children:"O(k)"})," DFS records ",e.jsx("code",{className:"font-mono text-cyan-300",children:"'0'"})," for left edges and ",e.jsx("code",{className:"font-mono text-amber-300",children:"'1'"})," for right edges."]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Instantaneous Decoding:"})," Walk from root bit-by-bit; when ",e.jsx("code",{className:"font-mono",children:"curr->isLeaf"})," is true, emit symbol and reset to ",e.jsx("code",{className:"font-mono",children:"root"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Kraft-McMillan Equality:"})," For k ≥ 2, ",e.jsx("code",{className:"font-mono",children:"Σ 2^(-len_i) = 1"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Non-Uniqueness:"})," Swapping 0/1 branches or tie-breaking yields equally optimal bit totals."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Critical Corner Cases & C Traps"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Single Unique Character (",e.jsx("code",{className:"font-mono text-amber-300",children:'"AAAA"'}),"):"]})," Merge loop runs 0 times! Guard ",e.jsx("code",{className:"font-mono",children:"if (depth == 0)"})," to emit ",e.jsx("code",{className:"font-mono",children:'"0"'})," instead of an empty 0-bit code."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Signed ",e.jsx("code",{className:"font-mono",children:"char"})," UB:"]})," Always cast ",e.jsx("code",{className:"font-mono",children:"(unsigned char)"})," before indexing ",e.jsx("code",{className:"font-mono",children:"freq[256]"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Sentinel Character Clash:"})," Use an explicit ",e.jsx("code",{className:"font-mono",children:"isLeaf"})," flag instead of ",e.jsx("code",{className:"font-mono",children:"ch != '*'"})," so ",e.jsx("code",{className:"font-mono",children:"'*'"})," or ",e.jsx("code",{className:"font-mono",children:"'$'"})," can be compressed safely."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Post-Order Cleanup:"})," Free children before parent in ",e.jsx("code",{className:"font-mono",children:"freeHuffmanTree()"})," to prevent Use-After-Free bugs."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-base font-bold text-cyan-300 mb-3",children:"Asymptotic Complexity & Structural Summary (N = Input Length, k = Unique Symbols ≤ 256)"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Pipeline Phase"}),e.jsx("th",{className:"py-2 pr-4",children:"Time Complexity"}),e.jsx("th",{className:"py-2 pr-4",children:"Auxiliary Space"}),e.jsx("th",{className:"py-2",children:"Key Invariant"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"Frequency Counting"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(256) = O(1)"}),e.jsx("td",{className:"py-2.5",children:"Direct lookup via (unsigned char) index"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"Build Initial Min-Heap"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"O(k)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(k) pointers"}),e.jsx("td",{className:"py-2.5",children:"Heap capacity never exceeds k"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"k − 1 Greedy Merges"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(k log k)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(2k − 1) nodes"}),e.jsx("td",{className:"py-2.5",children:"2 extractMin + 1 insertMin per merge"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"DFS Prefix Code Gen"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(k)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(h), h ≤ k − 1"}),e.jsx("td",{className:"py-2.5",children:"Worst-case height k − 1 on Fibonacci weights"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"Encode / Decode"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N) / O(B bits)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(B) bitstream"}),e.jsx("td",{className:"py-2.5",children:"Lossless prefix-free tree walk"})]})]})]})]})]}),e.jsxs("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(ne,{code:_,initialCode:_,title:"huffman_coding_demo.c"})]}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{questions:re})}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(te,{content:se,filename:"huffman_coding_note.txt",title:"DSA Topic Note: Huffman Coding Tree Construction & Prefix Code Generation"})}),e.jsx("section",{ref:w,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Q,{})})]})]})}export{ge as default};
