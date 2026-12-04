import{b as j,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as F}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as Y}from"./FAQTemplate-16IfroqC.js";import{P as _}from"./PlainTextPrint-C6NaUtnE.js";import{E as G}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const V=[{id:1,question:"Why can you NOT simply dump raw C TreeNode structs containing `left` and `right` pointers directly to disk with `fwrite` and reload them with `fread` later?",options:["Raw pointer addresses are valid only within a single process execution; across runs or machines, those heap addresses become meaningless dangling pointers","The `fwrite` function refuses to write structs that contain pointer fields in C","Pointers automatically convert to integer zero whenever written to binary files","TreeNode structs cannot be allocated on the heap in standard C"],answer:"Raw pointer addresses are valid only within a single process execution; across runs or machines, those heap addresses become meaningless dangling pointers",explanation:"Because of Address Space Layout Randomization (ASLR) and dynamic heap allocation, memory addresses from one run will not point to valid TreeNodes in another run or on another computer."},{id:2,question:"Why is a standard Preorder traversal without null markers (e.g., `10, 20, 30`) insufficient to reconstruct an arbitrary binary tree?",options:["Multiple structurally distinct binary trees can produce the exact same Preorder sequence","Preorder traversal skips leaf nodes during recursion","Preorder traversal takes O(N^2) time on balanced trees","Preorder traversal only works on Binary Search Trees"],answer:"Multiple structurally distinct binary trees can produce the exact same Preorder sequence",explanation:"Without null markers (`#`), you cannot tell whether `30` is the left child of `20`, the right child of `20`, or the right child of `10`."},{id:3,question:"In any binary tree containing N non-null nodes, how many `#` null sentinel markers are emitted by Preorder + `#` serialization?",options:["Exactly N + 1 null markers","Exactly N - 1 null markers","Exactly 2N null markers","It depends on whether the tree is left-skewed or balanced"],answer:"Exactly N + 1 null markers",explanation:"N nodes possess 2N total child pointer slots. Exactly N - 1 slots hold edges to non-null children (all nodes except root), leaving 2N - (N - 1) = N + 1 NULL pointers."},{id:4,question:"For a binary tree with N = 6 nodes, what is the exact total number of tokens (node values + `#` markers) in its Preorder + `#` serialized stream?",options:["13 tokens (6 values and 7 `#` markers)","12 tokens (6 values and 6 `#` markers)","11 tokens (6 values and 5 `#` markers)","15 tokens (6 values and 9 `#` markers)"],answer:"13 tokens (6 values and 7 `#` markers)",explanation:"Total tokens = N + (N + 1) = 2N + 1. For N = 6, there are 6 node values and 7 `#` sentinels, giving 13 tokens."},{id:5,question:"What is the exact Preorder + `#` serialized stream for a binary tree where Root = 10, Left = 5, Right = 20, and node 5 has a single Right child = 8?",options:["10,5,#,8,#,#,20,#,#","10,5,8,#,#,#,20,#,#","10,5,20,#,8,#,#,#,#","#,5,#,8,#,10,#,20,#"],answer:"10,5,#,8,#,#,20,#,#",explanation:"Visiting Root -> Left -> Right: emit 10, go left to 5, go left (`#`), go right to 8 (leaves `#,#`), then return to 10's right child 20 (leaves `#,#`)."},{id:6,question:"Why can Inorder + `#` serialization STILL NOT uniquely reconstruct an arbitrary binary tree?",options:["Two different trees can share the exact same Inorder + `#` sequence because the root position is unknown upfront","Inorder traversal never visits NULL pointers","Inorder traversal requires O(N^2) space to store `#` markers","Inorder + `#` loses all leaf node values"],answer:"Two different trees can share the exact same Inorder + `#` sequence because the root position is unknown upfront",explanation:"For example, `1` with right child `2` and `2` with left child `1` both produce the identical Inorder + `#` stream `#,1,#,2,#`."},{id:7,question:"Why does Preorder + `#` allow clean top-down recursive deserialization in a single pass?",options:["The first unread token is always the root of the current subtree, followed immediately by its complete left subtree and then its complete right subtree","The `#` markers always appear grouped together at the end of the stream","It sorts all node values in ascending order before creating pointers","It requires only one recursive call per level instead of two"],answer:"The first unread token is always the root of the current subtree, followed immediately by its complete left subtree and then its complete right subtree",explanation:"Because Root precedes Left which precedes Right, `deserialize` allocates the current root immediately, lets the left recursive call consume all left tokens until its matching `#` boundaries finish, and then builds the right child from the next token."},{id:8,question:"In C, why must `deserializePreorder` pass the stream cursor as `const char **cursor` (or `int *index`) rather than `int index` by value?",options:["Recursive left-subtree calls must permanently advance the shared stream position so the right-subtree call reads the next unconsumed token","Passing an `int` by value causes a segmentation fault in C99","C functions cannot return pointers if any parameter is passed by value","Passing a double pointer halves the number of heap allocations"],answer:"Recursive left-subtree calls must permanently advance the shared stream position so the right-subtree call reads the next unconsumed token",explanation:"If `index` were passed by value, advancing `index` inside `node->left = deserialize(...)` would be lost when returning to build `node->right`, causing `node->right` to re-read the left subtree's tokens."},{id:9,question:"What does an empty binary tree (`root == NULL`) serialize to in Preorder + `#` format?",options:["A single sentinel token `#`","Two sentinel tokens `#,#`","An empty zero-length array with no tokens","The string `0,#,#`"],answer:"A single sentinel token `#`",explanation:"By the N + 1 formula with N = 0, there are 0 + 1 = 1 `#` markers. When `deserialize` reads `#`, it immediately returns `NULL`."},{id:10,question:"What is the Preorder + `#` serialized output for a single-node binary tree whose root has value 42?",options:["42,#,#","42,#","#,42,#","42"],answer:"42,#,#",explanation:"Root 42 is emitted first, followed by its NULL left child (`#`) and its NULL right child (`#`), matching 2N + 1 = 3 tokens."},{id:11,question:"Why is choosing `-1` as the null sentinel dangerous for general integer binary trees?",options:["If `-1` is a valid node value stored in the tree, the deserializer will falsely treat that real node as a NULL subtree","The `strtol` function in C cannot parse negative numbers","Using `-1` doubles the height of the reconstructed tree","Negative numbers cannot be stored in a 32-bit `int` field"],answer:"If `-1` is a valid node value stored in the tree, the deserializer will falsely treat that real node as a NULL subtree",explanation:"Sentinels must lie completely outside the domain of valid node values. A non-numeric symbol like `#` or `N` never collides with negative or zero integer keys."},{id:12,question:"Why is a delimiter (such as `,` or space) mandatory between tokens in a text serialization stream?",options:["Without a delimiter, adjacent multi-digit numbers like `12` and `3` merge into `123`, making token boundaries ambiguous","Delimiters are required so that `malloc` knows how many bytes each `TreeNode` needs","Without commas, C strings are not null-terminated","Delimiters reduce the asymptotic time complexity from O(N log N) to O(N)"],answer:"Without a delimiter, adjacent multi-digit numbers like `12` and `3` merge into `123`, making token boundaries ambiguous",explanation:"Both `(1, 23)` and `(12, 3)` would concatenate to `123` without a separator. A delimiter cleanly isolates each number and `#` marker."},{id:13,question:"What is the time complexity of Preorder + `#` serialization and deserialization for a binary tree with N nodes?",options:["O(N) for serialization and O(N) for deserialization","O(N log N) for serialization and O(N) for deserialization","O(N) for serialization and O(N^2) for deserialization","O(log N) for both operations on all binary trees"],answer:"O(N) for serialization and O(N) for deserialization",explanation:"Every one of the 2N + 1 tokens (N nodes and N + 1 null sentinels) is visited and processed in O(1) amortized work exactly once, yielding O(N) time."},{id:14,question:"What is the auxiliary call-stack space complexity of recursive Preorder + `#` serialization/deserialization on a tree of height H and N nodes?",options:["O(H), which is O(log N) for balanced trees and O(N) in the worst case for skewed trees","Strictly O(1) regardless of tree height","Always O(N^2) due to string concatenation","Always O(2^H) even for skewed trees"],answer:"O(H), which is O(log N) for balanced trees and O(N) in the worst case for skewed trees",explanation:"Recursion depth follows the longest root-to-leaf path (H + 1 frames). Balanced trees keep H = O(log N), while a skewed chain reaches O(N) stack frames."},{id:15,question:"What advantage does Preorder + `#` encoding have over saving a pair of `(Preorder + Inorder)` traversals?",options:["Preorder + `#` works accurately even when the tree contains duplicate node values, whereas Preorder + Inorder fails on duplicates","Preorder + `#` runs in O(1) time instead of O(N)","Preorder + Inorder cannot reconstruct balanced trees","Preorder + `#` uses zero `#` or null markers"],answer:"Preorder + `#` works accurately even when the tree contains duplicate node values, whereas Preorder + Inorder fails on duplicates",explanation:"Reconstructing from Preorder + Inorder relies on locating the root's unique value inside the Inorder array to split left and right subtrees—which becomes ambiguous when duplicate values exist."},{id:16,question:"Why is heap-index array encoding (`left = 2i + 1`, `right = 2i + 2`) poorly suited for serializing a right-skewed binary tree of N = 30 nodes?",options:["It requires O(2^N) array slots (over a billion empty cells) for only 30 nodes, whereas Preorder + `#` needs only 2N + 1 = 61 tokens","Heap-index encoding cannot represent right children","Heap-index encoding only works for trees with negative values","Heap-index encoding takes O(N^3) time to serialize"],answer:"It requires O(2^N) array slots (over a billion empty cells) for only 30 nodes, whereas Preorder + `#` needs only 2N + 1 = 61 tokens",explanation:"A right-skewed chain of 30 nodes reaches index 2^30 - 2 in an implicit complete-tree array, wasting exponential space. Preorder + `#` stays strictly linear at 2N + 1 tokens."},{id:17,question:"In Level-Order (BFS) serialization with `#` markers, which auxiliary data structure is used during BOTH serialization and deserialization?",options:["A FIFO Queue holding TreeNode pointers","A Min-Heap priority queue sorted by node depth","A Hash Table mapping values to parent pointers","A Doubly Linked List sorted in descending order"],answer:"A FIFO Queue holding TreeNode pointers",explanation:"During BFS serialization, dequeued non-null nodes enqueue their `left` and `right` pointers (including NULLs). During BFS deserialization, each dequeued parent reads the next two tokens to attach its `left` and `right` children."},{id:18,question:"When serializing a Binary Search Tree (BST) with strictly DISTINCT keys, how can you omit `#` null markers and still reconstruct the exact same BST?",options:["Use Preorder traversal alone during serialization, and reconstruct using recursive `(min, max)` value range bounds","Use Inorder traversal alone during serialization and rebuild from the middle element","Use Postorder traversal without bounds by placing every key on the left","A BST can never be reconstructed without `#` markers"],answer:"Use Preorder traversal alone during serialization, and reconstruct using recursive `(min, max)` value range bounds",explanation:"Because every key in a BST's left subtree is `< root` and right subtree is `> root`, the deserializer simply stops a subtree whenever the next token falls outside `(min, max)`."},{id:19,question:"How would you reconstruct a binary tree if you were given a Postorder + `#` stream (e.g. `#,#,10,#,#,30,20`) instead of Preorder + `#`?",options:["Read tokens from RIGHT to LEFT, building the root first, then its RIGHT subtree before its LEFT subtree","Read tokens from left to right and attach every node as a left child","Postorder + `#` cannot reconstruct a binary tree","Sort the tokens before reading them"],answer:"Read tokens from RIGHT to LEFT, building the root first, then its RIGHT subtree before its LEFT subtree",explanation:"Postorder visits `Left -> Right -> Root`. Reversing the stream yields `Root -> Right -> Left`, so consuming from the back builds `node`, then `node->right`, then `node->left`."},{id:20,question:"In C, if `deserializePreorder` detects a truncated/malformed stream (such as `10,20,#`) after already allocating nodes `10` and `20`, what must it do before returning `NULL`?",options:["Recursively free all partially allocated nodes (`freeTree`) so zero heap memory is leaked","Return the partially constructed tree silently without freeing anything","Call `free` only on the root node `10` and leave `20` on the heap","Overwrite the remaining buffer with zeros and continue"],answer:"Recursively free all partially allocated nodes (`freeTree`) so zero heap memory is leaked",explanation:"Error-path leaks are common in C recursive parsers. Checking an `ok` flag after each subtree call and calling `freeTree(&node)` guarantees zero leaks on malformed input."},{id:21,question:"What happens if a serialized Preorder + `#` stream has extra leftover tokens at the end (e.g., `10,#,#,99`) and the deserializer does not check `*cursor == '\\0'`?",options:["The parser would silently ignore the trailing corrupted data instead of flagging an invalid stream","The compiler refuses to compile `strtol`","Node 99 is automatically attached as the parent of node 10","All `#` markers are deleted from the string"],answer:"The parser would silently ignore the trailing corrupted data instead of flagging an invalid stream",explanation:"A valid Preorder + `#` stream is consumed completely when the root call returns. Checking `*cursor == '\\0'` catches trailing garbage or concatenated streams."},{id:22,question:"Reconstruct the tree from the Preorder + `#` stream `1,#,2,#,3,#,#`. What is the shape of the resulting tree?",options:["A right-skewed chain: 1 -> right(2) -> right(3)","A left-skewed chain: 1 -> left(2) -> left(3)","A balanced tree with root 1, left 2, and right 3","A tree with root 2, left 1, and right 3"],answer:"A right-skewed chain: 1 -> right(2) -> right(3)",explanation:"Root 1 reads `#` for its left child (`NULL`), then reads `2` for its right child; node 2 reads `#` for left (`NULL`), then `3` for right; node 3 reads `#,#` for both leaves."},{id:23,question:"Why does `sbEnsure` in our dynamic C string buffer double capacity (`newCap *= 2`) instead of calling `realloc` by 1 byte on every token?",options:["Exponential growth keeps total string append cost amortized O(N), whereas 1-byte `realloc` per token degrades serialization to O(N^2)","Doubling capacity prevents the C compiler from inserting struct padding","The `realloc` function fails if asked to grow by fewer than 64 bytes","Doubling capacity eliminates the need for a null terminator `'\\0'`"],answer:"Exponential growth keeps total string append cost amortized O(N), whereas 1-byte `realloc` per token degrades serialization to O(N^2)",explanation:"Growing by a constant amount copies the whole string on nearly every token (1 + 2 + ... + N = O(N^2)). Geometric doubling ensures O(N) total byte copies."},{id:24,question:"What is the safest order to free a deserialized binary tree in C when cleaning up heap memory?",options:["Post-order (`freeTree(left)`, `freeTree(right)`, `free(node)`, `*nodeRef = NULL`) so child pointers are never read after freeing their parent","Pre-order (`free(node)` first, then `freeTree(node->left)`) to save stack frames","Free only the root pointer, which automatically frees all child allocations in C","Inorder (`freeTree(left)`, `free(node)`, `freeTree(right)`)"],answer:"Post-order (`freeTree(left)`, `freeTree(right)`, `free(node)`, `*nodeRef = NULL`) so child pointers are never read after freeing their parent",explanation:"Freeing a parent before reading `node->right` (as in naive Preorder or Inorder) causes a Use-After-Free undefined behavior bug. Post-order frees children first and sets the pointer to `NULL`."},{id:25,question:"Which real-world engineering task directly relies on tree serialization and deserialization?",options:["Saving compiled Abstract Syntax Trees (ASTs) or DOM/JSON hierarchies to disk and transmitting them across network APIs","Sorting a primitive integer array in place with QuickSort","Swapping two CPU registers using XOR instructions","Computing the bitwise AND of two 32-bit integers"],answer:"Saving compiled Abstract Syntax Trees (ASTs) or DOM/JSON hierarchies to disk and transmitting them across network APIs",explanation:"Compilers, RPC frameworks, distributed databases, and UI snapshot tools serialize pointer-based trees into linear byte/text streams for storage or network transport and deserialize them back into memory."},{id:26,question:"If a binary tree with N = 50 nodes is serialized via Preorder + `#` where each `#` marker is followed by `,` (2 bytes per null token), how many bytes do ONLY the `#` null tokens occupy?",options:["2 * (N + 1) = 102 bytes (since there are always N + 1 null pointers in an N-node binary tree)","2 * N = 100 bytes","2 * log2(N) bytes","Only 2 bytes for the root"],answer:"2 * (N + 1) = 102 bytes (since there are always N + 1 null pointers in an N-node binary tree)",explanation:"An N-node binary tree has 2N child fields in total, of which N - 1 point to non-root nodes, leaving 2N - (N - 1) = N + 1 null child links — 51 `#` markers for N = 50."},{id:27,question:"When deserializing a binary tree from a `char *` comma-separated string in C using `strtol()`, how can you advance the cursor safely past each integer token and handle negative numbers like `-42`?",options:["Pass `char *endPtr` to `strtol(*cursor, &endPtr, 10)`, verify `endPtr != *cursor`, then skip an optional trailing comma before storing `endPtr` back into `*cursor`","Use `atoi()` directly and always add 2 to `*cursor`","Reject any token starting with `'-'` because tree keys cannot be negative","Scan backwards from `'\\0'` using `strlen()` on every recursive call"],answer:"Pass `char *endPtr` to `strtol(*cursor, &endPtr, 10)`, verify `endPtr != *cursor`, then skip an optional trailing comma before storing `endPtr` back into `*cursor`",explanation:"`strtol` natively handles multi-digit numbers, leading `-` signs, and reports the exact stopping byte via `&endPtr` in O(digits) time without modifying the input string (unlike `strtok`)."},{id:28,question:"Why is `strtok()` generally discouraged inside modular library functions that deserialize strings?",options:["It mutates the input buffer in place by writing `'\\0'` and relies on hidden static global state, making it non-reentrant and unsafe for nested or concurrent parsing","It can only parse floating-point numbers","It allocates a brand-new linked list for every character","It fails whenever strings exceed 16 characters"],answer:"It mutates the input buffer in place by writing `'\\0'` and relies on hidden static global state, making it non-reentrant and unsafe for nested or concurrent parsing",explanation:"Using `strtok_r` (POSIX) or an explicit `const char **cursor` parameter keeps parsing pure, thread-safe, and compatible with read-only string literals."},{id:29,question:'If you serialize a binary tree into JSON format (`{"val":10,"left":null,"right":...}`), why is that format noticeably larger on disk than compact Preorder + `#` (`10,#,...`), and when is JSON still preferred?',options:["JSON repeats structural key names and braces per node, but is human-readable, self-describing, and natively parsed by web/API ecosystems","JSON cannot represent null pointers","Compact Preorder + `#` takes O(N^2) space per node","JSON requires fixed-width 64-byte keys"],answer:"JSON repeats structural key names and braces per node, but is human-readable, self-describing, and natively parsed by web/API ecosystems",explanation:"Compact token streams minimize bandwidth and memory for IPC/checkpoints, whereas JSON trades extra bytes for schema readability and universal language tooling."},{id:30,question:"To verify round-trip correctness in unit tests after writing `serialize()` and `deserialize()`, what invariant should pass for EVERY valid test tree `T`?",options:["`strcmp(serialize(T), serialize(deserialize(serialize(T)))) == 0` along with structural equality `isSameTree(T, T2)`","`deserialize(serialize(T))` only has the same root value as `T`","`T` and `T2` share the exact same heap memory addresses (`T == T2`)","The node count differs by 1 because `#` adds a dummy node"],answer:"`strcmp(serialize(T), serialize(deserialize(serialize(T)))) == 0` along with structural equality `isSameTree(T, T2)`",explanation:"Reconstructed nodes sit at fresh `malloc` addresses so pointer equality `T == T2` is false, while value + topology (`isSameTree`) and re-serialized byte streams must match identically."}],K=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees\r
Topic 4: Tree Serialization & Deserialization: Encoding binary trees to text\r
         streams and reconstructing pointer hierarchies\r
Mentor: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. WHY SERIALIZE A BINARY TREE?\r
--------------------------------------------------------------------------------\r
In C, a binary tree lives on the heap as scattered \`TreeNode\` structs connected\r
by 64-bit virtual memory pointers (\`left\` and \`right\` addresses like 0x55a8f0).\r
Those raw addresses are ONLY valid inside the currently running process:\r
  • Writing \`fwrite(node, sizeof(TreeNode), 1, fp)\` saves dead memory pointers.\r
  • Sending a tree over TCP/HTTP, saving a compiler AST, or persisting an index\r
    to disk requires converting the 2D pointer hierarchy into a flat 1D stream\r
    of text or bytes (Serialization), and later allocating fresh heap nodes and\r
    re-linking pointers from that stream (Deserialization).\r
\r
2. WHY PREORDER ALONE IS AMBIGUOUS (THE MISSING-BRANCH PROBLEM)\r
--------------------------------------------------------------------------------\r
Consider two completely different trees that produce the EXACT same Preorder:\r
\r
    Tree A:      10              Tree B:      10\r
                /                            /\r
              20                           20\r
             /                               \\\r
           30                                 30\r
\r
  Preorder(Tree A) = 10, 20, 30\r
  Preorder(Tree B) = 10, 20, 30   <-- IDENTICAL! Structure is lost!\r
\r
Adding explicit NULL sentinel markers (\`#\`) removes 100% of ambiguity:\r
  Preorder+#(Tree A) = 10, 20, 30, #, #, #, #\r
  Preorder+#(Tree B) = 10, 20, #, 30, #, #, #\r
\r
3. WHY INORDER + '#' IS STILL AMBIGUOUS!\r
--------------------------------------------------------------------------------\r
Even with \`#\` sentinels, Inorder (Left -> Root -> Right) CANNOT uniquely rebuild\r
an arbitrary binary tree because you cannot tell which node is the root:\r
\r
    Tree X:    1                 Tree Y:      2\r
                \\                            /\r
                 2                          1\r
\r
  Inorder+#(Tree X) = #, 1, #, 2, #\r
  Inorder+#(Tree Y) = #, 1, #, 2, #   <-- IDENTICAL!\r
\r
Preorder + \`#\` succeeds because the VERY FIRST token is ALWAYS the root of the\r
current subtree, followed immediately by the entire left subtree, then the right.\r
\r
4. THE N + 1 NULL SENTINEL INVARIANT\r
--------------------------------------------------------------------------------\r
In ANY binary tree with N non-null nodes:\r
  • Total child pointer slots across all nodes = 2N\r
  • Non-null child pointers (tree edges)       = N - 1 (every node except root)\r
  • NULL pointers (\`#\` sentinels emitted)      = 2N - (N - 1) = N + 1\r
  • Total tokens in Preorder + \`#\` stream      = N + (N + 1) = 2N + 1\r
\r
Example (N = 6 nodes -> 7 \`#\` markers -> 13 total tokens):\r
           40\r
         /    \\\r
       20      60\r
      /  \\       \\\r
    10    30      70\r
\r
  Preorder + \`#\` Stream:\r
  40, 20, 10, #, #, 30, #, #, 60, #, 70, #, #\r
\r
5. STEP-BY-STEP MECHANICS IN C\r
--------------------------------------------------------------------------------\r
[A] Serialization (Tree -> Text Stream):\r
  void serialize(TreeNode *root, StrBuf *sb):\r
    1. If root == NULL -> append "#" and return.\r
    2. Append root->data (and delimiter \`,\`).\r
    3. Recurse serialize(root->left, sb).\r
    4. Recurse serialize(root->right, sb).\r
\r
[B] Deserialization (Text Stream -> Heap Tree):\r
  TreeNode* deserialize(const char **cursor):\r
    1. Read next token at *cursor and advance *cursor past the token/comma.\r
    2. If token is "#" -> return NULL (base case!).\r
    3. Parse integer \`val\`, allocate \`node = createNode(val)\`.\r
    4. node->left  = deserialize(cursor);\r
    5. node->right = deserialize(cursor);\r
    6. Return node.\r
\r
  CRITICAL C RULE:\r
  Pass the stream position by POINTER (\`const char **cursor\` or \`int *idx\`),\r
  NEVER by value (\`int idx\`). If passed by value, the left subtree's recursive\r
  calls will NOT advance \`idx\` for the right subtree!\r
\r
6. ALTERNATIVE ENCODINGS & WHEN TO USE EACH\r
--------------------------------------------------------------------------------\r
Method                    Time    Aux Space   Output Tokens   Duplicates?\r
--------------------------------------------------------------------------------\r
Preorder + \`#\`            O(N)    O(H) stack  2N + 1          Yes\r
Level-Order (BFS) + \`#\`   O(N)    O(W) queue  2N + 1          Yes\r
Preorder + Inorder pair   O(N)    O(N) map    2N              NO (ambiguous!)\r
BST Preorder (min, max)   O(N)    O(H) stack  N               NO (needs strict <)\r
Heap Array (2i+1, 2i+2)   O(2^H)  O(2^H)      Up to 2^N - 1   Yes (wastes RAM!)\r
\r
  Note: \`H\` = tree height (log N balanced, N skewed); \`W\` = max level width.\r
\r
7. CORNER CASES & DEFENSIVE PROGRAMMING CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Empty Tree (\`NULL\`): Serializes to \`"#"\`, deserializes back to \`NULL\`.\r
[✓] Single Node (\`42\`): Serializes to \`"42,#,#"\` (1 node + 2 \`#\` markers).\r
[✓] Negative & Multi-Digit Keys: NEVER use \`-1\` as a null marker if node values\r
    can be negative! Use \`"#"\` and separate tokens with \`,\` so \`12,3\` != \`1,23\`.\r
[✓] Skewed Tree Stack Depth: A 100,000-node skewed chain can overflow the C\r
    call stack in recursive Preorder; convert to an explicit heap stack or BFS\r
    for ultra-deep trees.\r
[✓] Malformed / Truncated Stream: If the stream ends unexpectedly mid-tree or\r
    leaves trailing unconsumed tokens, call \`freeTree(&node)\` before returning\r
    \`NULL\` so partial allocations never leak!\r
[✓] Zero-Leak Teardown: Always free both the heap-allocated stream buffer AND\r
    the reconstructed tree via post-order \`freeTree(&root)\` setting \`root = NULL\`.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,O=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic: Tree Serialization & Deserialization: Encoding binary trees to text\r
 *        streams and reconstructing pointer hierarchies\r
 * Module: Binary Trees, BST & AVL Self-Balancing Trees\r
 * ============================================================================\r
 */\r
\r
#include <limits.h>\r
#include <stdbool.h>\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
typedef struct TreeNode {\r
    int data;\r
    struct TreeNode *left;\r
    struct TreeNode *right;\r
} TreeNode;\r
\r
/* Dynamic string buffer for zero-truncation serialization */\r
typedef struct {\r
    char *data;\r
    size_t len;\r
    size_t cap;\r
} StrBuf;\r
\r
static void sbInit(StrBuf *sb) {\r
    sb->cap = 64;\r
    sb->len = 0;\r
    sb->data = (char *)malloc(sb->cap);\r
    if (!sb->data) {\r
        fprintf(stderr, "Fatal: Out of memory in sbInit\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    sb->data[0] = '\\0';\r
}\r
\r
static void sbEnsure(StrBuf *sb, size_t extra) {\r
    if (sb->len + extra + 1 <= sb->cap) {\r
        return;\r
    }\r
    size_t newCap = sb->cap;\r
    while (sb->len + extra + 1 > newCap) {\r
        newCap *= 2;\r
    }\r
    char *resized = (char *)realloc(sb->data, newCap);\r
    if (!resized) {\r
        free(sb->data);\r
        fprintf(stderr, "Fatal: Out of memory in sbEnsure\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    sb->data = resized;\r
    sb->cap = newCap;\r
}\r
\r
static void sbAppendStr(StrBuf *sb, const char *s) {\r
    size_t slen = strlen(s);\r
    sbEnsure(sb, slen);\r
    memcpy(sb->data + sb->len, s, slen + 1);\r
    sb->len += slen;\r
}\r
\r
static void sbAppendInt(StrBuf *sb, int val) {\r
    char numBuf[32];\r
    snprintf(numBuf, sizeof(numBuf), "%d", val);\r
    sbAppendStr(sb, numBuf);\r
}\r
\r
static TreeNode *createNode(int data) {\r
    TreeNode *node = (TreeNode *)malloc(sizeof(*node));\r
    if (!node) {\r
        fprintf(stderr, "Fatal: Out of memory in createNode\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    node->data = data;\r
    node->left = NULL;\r
    node->right = NULL;\r
    return node;\r
}\r
\r
/* Post-order cleanup: children freed before parent; root set to NULL */\r
static void freeTree(TreeNode **rootRef) {\r
    if (!rootRef || !*rootRef) {\r
        return;\r
    }\r
    freeTree(&((*rootRef)->left));\r
    freeTree(&((*rootRef)->right));\r
    free(*rootRef);\r
    *rootRef = NULL;\r
}\r
\r
/* --------------------------------------------------------------------------\r
 * 1. PREORDER + '#' NULL-MARKER SERIALIZATION (O(N) Time, O(H) Stack)\r
 * -------------------------------------------------------------------------- */\r
static void serializePreorderHelper(const TreeNode *root, StrBuf *sb) {\r
    if (sb->len > 0) {\r
        sbAppendStr(sb, ",");\r
    }\r
    if (!root) {\r
        sbAppendStr(sb, "#");\r
        return;\r
    }\r
    sbAppendInt(sb, root->data);\r
    serializePreorderHelper(root->left, sb);\r
    serializePreorderHelper(root->right, sb);\r
}\r
\r
static char *serializePreorder(const TreeNode *root) {\r
    StrBuf sb;\r
    sbInit(&sb);\r
    serializePreorderHelper(root, &sb);\r
    return sb.data; /* Caller owns heap string and must free() */\r
}\r
\r
/* --------------------------------------------------------------------------\r
 * 2. PREORDER + '#' NULL-MARKER DESERIALIZATION (O(N) Time, O(H) Stack)\r
 *    Notice cursor is passed as \`const char **\` so recursive calls advance\r
 *    the single shared stream position across left and right subtrees.\r
 * -------------------------------------------------------------------------- */\r
static TreeNode *deserializePreorderHelper(const char **cursor, bool *ok) {\r
    if (!cursor || !*cursor || **cursor == '\\0') {\r
        *ok = false;\r
        return NULL;\r
    }\r
\r
    if (**cursor == '#') {\r
        const char next = *(*cursor + 1);\r
        if (next != ',' && next != '\\0') {\r
            *ok = false;\r
            return NULL;\r
        }\r
        *cursor += (next == ',') ? 2 : 1;\r
        return NULL;\r
    }\r
\r
    char *endPtr = NULL;\r
    long parsed = strtol(*cursor, &endPtr, 10);\r
    if (endPtr == *cursor || (*endPtr != ',' && *endPtr != '\\0') ||\r
        parsed < INT_MIN || parsed > INT_MAX) {\r
        *ok = false;\r
        return NULL;\r
    }\r
\r
    *cursor = (*endPtr == ',') ? (endPtr + 1) : endPtr;\r
\r
    TreeNode *node = createNode((int)parsed);\r
    node->left = deserializePreorderHelper(cursor, ok);\r
    if (!*ok) {\r
        freeTree(&node);\r
        return NULL;\r
    }\r
    node->right = deserializePreorderHelper(cursor, ok);\r
    if (!*ok) {\r
        freeTree(&node);\r
        return NULL;\r
    }\r
    return node;\r
}\r
\r
static TreeNode *deserializePreorder(const char *stream, bool *validOut) {\r
    if (!stream || *stream == '\\0') {\r
        if (validOut) *validOut = false;\r
        return NULL;\r
    }\r
    bool ok = true;\r
    const char *cursor = stream;\r
    TreeNode *root = deserializePreorderHelper(&cursor, &ok);\r
\r
    /* Reject streams with leftover unconsumed tokens */\r
    if (!ok || *cursor != '\\0') {\r
        freeTree(&root);\r
        if (validOut) *validOut = false;\r
        return NULL;\r
    }\r
    if (validOut) *validOut = true;\r
    return root;\r
}\r
\r
/* --------------------------------------------------------------------------\r
 * 3. BONUS COMPARISON: LEVEL-ORDER (BFS) SERIALIZATION WITH '#' MARKERS\r
 * -------------------------------------------------------------------------- */\r
static char *serializeLevelOrder(const TreeNode *root) {\r
    StrBuf sb;\r
    sbInit(&sb);\r
\r
    size_t qCap = 16;\r
    size_t head = 0, tail = 0;\r
    const TreeNode **queue = (const TreeNode **)malloc(qCap * sizeof(*queue));\r
    if (!queue) {\r
        free(sb.data);\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    queue[tail++] = root;\r
    while (head < tail) {\r
        const TreeNode *curr = queue[head++];\r
        if (sb.len > 0) {\r
            sbAppendStr(&sb, ",");\r
        }\r
        if (!curr) {\r
            sbAppendStr(&sb, "#");\r
            continue;\r
        }\r
        sbAppendInt(&sb, curr->data);\r
\r
        if (tail + 2 > qCap) {\r
            qCap *= 2;\r
            const TreeNode **resized =\r
                (const TreeNode **)realloc(queue, qCap * sizeof(*queue));\r
            if (!resized) {\r
                free(queue);\r
                free(sb.data);\r
                exit(EXIT_FAILURE);\r
            }\r
            queue = resized;\r
        }\r
        queue[tail++] = curr->left;\r
        queue[tail++] = curr->right;\r
    }\r
\r
    free(queue);\r
    return sb.data;\r
}\r
\r
/* --------------------------------------------------------------------------\r
 * 4. STRUCTURAL & DATA VERIFICATION HELPERS\r
 * -------------------------------------------------------------------------- */\r
static bool areTreesIdentical(const TreeNode *a, const TreeNode *b) {\r
    if (!a && !b) return true;\r
    if (!a || !b) return false;\r
    return (a->data == b->data) &&\r
           areTreesIdentical(a->left, b->left) &&\r
           areTreesIdentical(a->right, b->right);\r
}\r
\r
static void printInorder(const TreeNode *root) {\r
    if (!root) return;\r
    printInorder(root->left);\r
    printf("%d ", root->data);\r
    printInorder(root->right);\r
}\r
\r
static void runRoundTripTest(const char *label, const TreeNode *original) {\r
    char *preorderStream = serializePreorder(original);\r
    char *bfsStream = serializeLevelOrder(original);\r
\r
    bool ok = false;\r
    TreeNode *rebuilt = deserializePreorder(preorderStream, &ok);\r
    bool match = ok && areTreesIdentical(original, rebuilt);\r
\r
    printf("[%s]\\n", label);\r
    printf("  Preorder + '#' stream : %s\\n", preorderStream);\r
    printf("  LevelOrder + '#'      : %s\\n", bfsStream);\r
    printf("  Rebuilt Inorder       : ");\r
    if (!rebuilt) {\r
        printf("(empty)\\n");\r
    } else {\r
        printInorder(rebuilt);\r
        printf("\\n");\r
    }\r
    printf("  Exact Structure Match : %s\\n\\n", match ? "PASS (100% identical)" : "FAIL");\r
\r
    free(preorderStream);\r
    free(bfsStream);\r
    freeTree(&rebuilt);\r
}\r
\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("     CODER & ACCOTAX - TREE SERIALIZATION & DESERIALIZATION      \\n");\r
    printf("     Mentor: Sukanta Hui · Barrackpore Lab Demonstration         \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    /* Case 1: Asymmetric Binary Tree:\r
     *          40\r
     *        /    \\\r
     *      20      60\r
     *     /  \\       \\\r
     *   10    30      70\r
     */\r
    TreeNode *t1 = createNode(40);\r
    t1->left = createNode(20);\r
    t1->right = createNode(60);\r
    t1->left->left = createNode(10);\r
    t1->left->right = createNode(30);\r
    t1->right->right = createNode(70);\r
    runRoundTripTest("Case 1: Asymmetric Binary Tree (6 nodes -> 7 '#' markers)", t1);\r
    freeTree(&t1);\r
\r
    /* Case 2: Negative Keys & Duplicate Values */\r
    TreeNode *t2 = createNode(-15);\r
    t2->left = createNode(25);\r
    t2->left->right = createNode(25);\r
    t2->right = createNode(-15);\r
    runRoundTripTest("Case 2: Negative Keys & Duplicate Values", t2);\r
    freeTree(&t2);\r
\r
    /* Case 3: Right-Skewed Chain */\r
    TreeNode *t3 = createNode(1);\r
    t3->right = createNode(2);\r
    t3->right->right = createNode(3);\r
    runRoundTripTest("Case 3: Right-Skewed Chain (1 -> 2 -> 3)", t3);\r
    freeTree(&t3);\r
\r
    /* Case 4: Empty Tree (NULL) */\r
    runRoundTripTest("Case 4: Empty Tree (NULL)", NULL);\r
\r
    /* Case 5: Malformed Stream Safety Check */\r
    const char *badStream = "10,20,#";\r
    bool ok = true;\r
    TreeNode *badTree = deserializePreorder(badStream, &ok);\r
    printf("[Case 5: Malformed Stream Guard]\\n");\r
    printf("  Input stream : \\"%s\\"\\n", badStream);\r
    printf("  Result       : %s (partial heap nodes cleanly freed)\\n\\n",\r
           (!ok && badTree == NULL) ? "SAFELY REJECTED" : "ERROR");\r
\r
    return 0;\r
}\r
`,N=(n,l,d=null,t=null)=>({id:n,val:l,left:d,right:t}),A={balanced_asym:{label:"Asymmetric Tree (6 nodes)",badge:"Balanced + Gap",build:()=>N("n40",40,N("n20",20,N("n10",10),N("n30",30)),N("n60",60,null,N("n70",70)))},zigzag:{label:"Single-Child Zig-Zag",badge:"Ambiguity Killer",build:()=>N("n10",10,N("n20",20,null,N("n30",30,N("n40",40),null)),null)},neg_dup:{label:"Negative & Duplicate Keys",badge:"Sentinel Safety",build:()=>N("r1",-15,N("l1",25,null,N("lr1",25)),N("r2",-15))},skewed:{label:"Right-Skewed Chain",badge:"O(N) Linear",build:()=>N("s1",1,null,N("s2",2,null,N("s3",3,null,N("s4",4))))},single:{label:"Single Root Node",badge:"Base Case",build:()=>N("only",42)},empty:{label:"Empty Tree (NULL)",badge:"0 Nodes",build:()=>null}},z=n=>n?1+z(n.left)+z(n.right):0,I=(n,l="full",d="root",t="root",c=0)=>{if(!n)return{id:`${d}-${t}-null`,isNull:!0,label:"#",depth:c,side:t,left:null,right:null};const p=l==="full"||n.leftDone,i=l==="full"||n.rightDone,o=n.left?I(n.left,l,n.id,"L",c+1):p?{id:`${n.id}-L-null`,isNull:!0,label:"#",depth:c+1,side:"L",left:null,right:null}:{id:`${n.id}-L-pending`,isPending:!0,label:"?",depth:c+1,side:"L",left:null,right:null},y=n.right?I(n.right,l,n.id,"R",c+1):i?{id:`${n.id}-R-null`,isNull:!0,label:"#",depth:c+1,side:"R",left:null,right:null}:{id:`${n.id}-R-pending`,isPending:!0,label:"?",depth:c+1,side:"R",left:null,right:null};return{id:n.id,isNull:!1,isPending:!1,val:n.val,memAddr:n.memAddr||`0x${(9216+Math.abs(n.val)*16).toString(16)}`,depth:c,side:t,left:o,right:y}},X=(n,l=840,d=370)=>{if(!n)return{nodes:[],edges:[],maxDepth:0};const t=[];let c=0;const p=s=>{s&&(p(s.left),t.push(s),s.depth>c&&(c=s.depth),p(s.right))};p(n);const i=44,o=l-i*2,y=t.length,k=o/Math.max(y,1),w=42,u=c===0?0:Math.min(72,(d-w-42)/c),h=new Map;t.forEach((s,m)=>{const x=y===1?l/2:i+(m+.5)*k,L=w+s.depth*u;h.set(s.id,{...s,x,y:L})});const f=[],b=s=>{if(!s)return;const m=h.get(s.id);if(s.left){const x=h.get(s.left.id);f.push({id:`${s.id}->${s.left.id}`,fromId:s.id,toId:s.left.id,x1:m.x,y1:m.y,x2:x.x,y2:x.y,isNullEdge:!!s.left.isNull,isPendingEdge:!!s.left.isPending,branch:"L"}),b(s.left)}if(s.right){const x=h.get(s.right.id);f.push({id:`${s.id}->${s.right.id}`,fromId:s.id,toId:s.right.id,x1:m.x,y1:m.y,x2:x.x,y2:x.y,isNullEdge:!!s.right.isNull,isPendingEdge:!!s.right.isPending,branch:"R"}),b(s.right)}};return b(n),{nodes:Array.from(h.values()),edges:f,maxDepth:c}},D=n=>{const l=I(n,"full"),d=[{activeId:null,visitedIds:[],emittedTokens:[],lastToken:null,lastKind:null,callStack:["serializePreorder(root, &stream)"],codeLine:"char *stream = serializePreorder(root);",message:"Initialized empty output stream. Click 'Serialize Step' to visit Root → Left → Right.",isComplete:!1}],t=[],c=[],p=(i,o,y)=>{if(i.isNull){const f=[...t,"#"];t.push("#");const b=[...c,i.id];c.push(i.id),d.push({activeId:i.id,visitedIds:b,emittedTokens:f,lastToken:"#",lastKind:"null",callStack:[...o,'serialize(NULL) → emit "#"'],codeLine:'if (root == NULL) { sbAppendStr(sb, "#"); return; }',message:`${y} is NULL. Emitted '#' sentinel marker to lock the missing branch.`,isComplete:!1});return}const k=String(i.val),w=[...t,k];t.push(k);const g=[...c,i.id];c.push(i.id);const u=`serialize(${i.val})`,h=[...o,u];d.push({activeId:i.id,visitedIds:g,emittedTokens:w,lastToken:k,lastKind:"node",callStack:h,codeLine:`sbAppendInt(sb, ${i.val}); // then left, then right`,message:`Visited node ${i.val} (${i.memAddr}). Appended "${k}" to stream; descending LEFT next.`,isComplete:!1}),p(i.left,h,`Left child of ${i.val}`),p(i.right,h,`Right child of ${i.val}`)};if(p(l,[],"Root pointer"),d.length>1){const i=d[d.length-1];d[d.length-1]={...i,isComplete:!0,message:`${i.message} Stream complete (${t.length} tokens emitted)!`}}return{displayRoot:l,steps:d,finalTokens:t}},P=n=>n?{id:n.id,val:n.val,memAddr:n.memAddr,leftDone:n.leftDone,rightDone:n.rightDone,left:P(n.left),right:P(n.right)}:null,J=n=>{const l=n.split(",").map(o=>o.trim()).filter(o=>o.length>0);if(l.length===0)return{tokens:[],steps:[{cursorIdx:-1,tree:null,activeId:null,activeNullId:null,callStack:[],codeLine:"// Empty input string",message:"Enter a comma-separated Preorder + '#' stream (e.g., 40,20,10,#,#,30,#,#,60,#,70,#,#).",isError:!0,isComplete:!1}]};const d=[{cursorIdx:-1,tree:null,activeId:null,activeNullId:null,callStack:["deserializePreorder(&cursor)"],codeLine:"const char *cursor = stream; TreeNode *root = deserialize(&cursor);",message:`Stream loaded (${l.length} tokens). Click 'Deserialize Step' to read token [0] ("${l[0]}").`,isError:!1,isComplete:!1}];let t=0,c=null,p=!1;const i=(o,y,k,w)=>{if(p)return null;if(t>=l.length)return p=!0,d.push({cursorIdx:l.length-1,tree:null,activeId:null,activeNullId:null,callStack:[...k,"ERROR: unexpected EOF"],codeLine:"if (**cursor == '\\0') { *ok = false; freeTree(&node); return NULL; }",message:`Stream ended unexpectedly while expecting ${w}! Partial heap nodes freed cleanly.`,isError:!0,isComplete:!1}),null;const g=t++,u=l[g];if(u==="#"){o&&(y==="left"?o.leftDone=!0:o.rightDone=!0);const m=o?`${o.id}-${y==="left"?"L":"R"}-null`:"root-root-null";return d.push({cursorIdx:g,tree:P(c),activeId:null,activeNullId:m,callStack:[...k,'read "#" → return NULL'],codeLine:"if (**cursor == '#') { advance(cursor); return NULL; }",message:`Token [${g}] = "#". Returned NULL for ${w}; backtracking to parent.`,isError:!1,isComplete:!1}),null}if(!/^-?\d+$/.test(u))return p=!0,d.push({cursorIdx:g,tree:null,activeId:null,activeNullId:null,callStack:[...k,`ERROR: invalid token "${u}"`],codeLine:`// Invalid token "${u}" rejected by strtol guard`,message:`Invalid token "${u}" at index [${g}]. Expected integer or '#'. Partial tree freed.`,isError:!0,isComplete:!1}),null;const h=parseInt(u,10),f={id:`rb-${g}`,val:h,memAddr:`0x${(16640+g*24).toString(16)}`,leftDone:!1,rightDone:!1,left:null,right:null};o?y==="left"?(o.left=f,o.leftDone=!0):(o.right=f,o.rightDone=!0):c=f;const b=`build(${h})`,s=[...k,b];return d.push({cursorIdx:g,tree:P(c),activeId:f.id,activeNullId:null,callStack:s,codeLine:`TreeNode *n = createNode(${h}); // ${f.memAddr}`,message:`Token [${g}] = "${u}". Allocated TreeNode(${h}) at ${f.memAddr}, linked to ${w}. Building LEFT child next.`,isError:!1,isComplete:!1}),f.left=i(f,"left",s,`left child of ${h}`),p||(f.leftDone=!0,f.right=i(f,"right",s,`right child of ${h}`),p||(f.rightDone=!0)),f};if(i(null,"root",[],"root pointer"),!p&&t<l.length)d.push({cursorIdx:t,tree:null,activeId:null,activeNullId:null,callStack:[`ERROR: trailing token "${l[t]}"`],codeLine:"if (*cursor != '\\0') { freeTree(&root); return NULL; }",message:`Malformed stream: root finished at index [${t-1}], leaving unconsumed token "${l[t]}". Freed partial tree.`,isError:!0,isComplete:!1});else if(!p){const o=d[d.length-1];d[d.length-1]={...o,isComplete:!0,message:`${o.message} Deserialization complete! All ${z(c)} nodes reconstructed cleanly.`}}return{tokens:l,steps:d}};function ae(){const n=j.useRef([]),[l,d]=j.useState("balanced_asym"),[t,c]=j.useState("serialize"),[p,i]=j.useState(0),[o,y]=j.useState(0),[k,w]=j.useState("40,20,10,#,#,30,#,#,60,#,70,#,#"),[g,u]=j.useState(!1);j.useEffect(()=>{const r=new IntersectionObserver(a=>{a.forEach(v=>{v.isIntersecting&&v.target.classList.add("is-visible")})},{threshold:.08});return n.current.forEach(a=>{a&&r.observe(a)}),()=>r.disconnect()},[]);const h=r=>{r&&!n.current.includes(r)&&n.current.push(r)},f=j.useMemo(()=>A[l].build(),[l]),b=j.useMemo(()=>D(f),[f]),s=b.steps[Math.min(p,b.steps.length-1)],m=j.useMemo(()=>J(k),[k]),x=m.steps[Math.min(o,m.steps.length-1)],L=j.useMemo(()=>t==="serialize"?b.displayRoot:x.tree?I(x.tree,"partial"):x.cursorIdx>=0&&m.tokens[0]==="#"&&!x.isError?I(null,"full"):null,[t,b.displayRoot,x,m.tokens]),R=j.useMemo(()=>X(L),[L]);j.useEffect(()=>{if(!g)return;const r=t==="serialize"?b.steps.length:m.steps.length;if((t==="serialize"?p:o)>=r-1){u(!1);return}const v=setTimeout(()=>{t==="serialize"?i(S=>Math.min(S+1,b.steps.length-1)):y(S=>Math.min(S+1,m.steps.length-1))},850);return()=>clearTimeout(v)},[g,t,p,o,b.steps.length,m.steps.length]);const U=r=>{u(!1),d(r),i(0);const a=A[r].build(),v=D(a);w(v.finalTokens.join(",")),y(0)},E=r=>{u(!1),c(r)},B=()=>{u(!1),i(r=>Math.min(r+1,b.steps.length-1))},q=()=>{u(!1),y(r=>Math.min(r+1,m.steps.length-1))},$=()=>{u(!1),w(b.finalTokens.join(",")),y(0),c("deserialize")},C=z(f),T=t==="serialize"?s:x,H=t==="serialize"?b.steps.length:m.steps.length,M=t==="serialize"?p:o;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes pulseRing {
          0%, 100% { stroke-opacity: 1; }
          50% { stroke-opacity: 0.45; }
        }
        .active-pulse {
          animation: pulseRing 1.3s ease-in-out infinite;
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 8"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Tree Serialization & Deserialization: Encoding binary trees to text streams and reconstructing pointer hierarchies"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Learn how to flatten scattered heap-allocated C ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TreeNode"})," pointers into an unambiguous linear stream using ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"})," NULL sentinels—and rebuild the exact same tree topology on any machine."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-204"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Flat-Packing a 3D Tree Into a 1D Wire"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"📦"})," Plain-English Analogy: Shipping a Custom LEGO Sculpture Across Cities"]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Suppose you built an intricate branching LEGO sculpture on your desk in Barrackpore and want to send an exact replica to a friend in Delhi. You cannot mail the empty air between bricks, and in C, a tree's ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"left"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"right"})," links are just temporary desk coordinates (RAM addresses like ",e.jsx("code",{className:"text-sky-300 font-mono",children:"0x55a8f0"}),") that make zero sense on your friend's desk!"]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Instead, you write a strict ",e.jsx("strong",{className:"text-cyan-300",children:"Preorder packing list"}),": starting at the top brick, record its number, pack everything on its left peg, then pack everything on its right peg—and whenever a peg is empty, drop in a ",e.jsx("strong",{className:"text-amber-300 font-mono",children:"#"})," foam spacer meaning “nothing goes on this peg!” Your friend in Delhi reads that single line of instructions from left to right and re-bolts fresh bricks back into the ",e.jsx("em",{children:"exact"})," same 3D shape."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Classroom Discussion: Swadeep, Tuhina, Abhronila & Debangshu"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, why can't we just save the Preorder numbers like ",e.jsx("code",{className:"text-cyan-300",children:"10, 20, 30"})," without cluttering the file with ",e.jsx("code",{className:"text-amber-300",children:"#"})," symbols?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Great question, Swadeep! Draw two trees on the board: Tree A has ",e.jsx("code",{className:"text-slate-200",children:"10 → left(20) → left(30)"}),", while Tree B has ",e.jsx("code",{className:"text-slate-200",children:"10 → left(20) → right(30)"}),". Both print ",e.jsx("code",{className:"text-cyan-300",children:"10, 20, 30"}),"! Without ",e.jsx("code",{className:"text-amber-300",children:"#"})," markers telling us where each child is NULL, the structural blueprint is lost forever.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Tuhina:"})," ",e.jsxs("em",{children:["“Wait—I just counted the ",e.jsx("code",{className:"text-amber-300",children:"#"})," markers on three different trees, and a 6-node tree always gave 7 markers, while a 4-node tree gave 5! Is it ALWAYS ",e.jsx("code",{className:"text-emerald-300",children:"N + 1"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Spot on, Tuhina! Every node owns 2 pointer slots (",e.jsx("code",{className:"text-slate-200",children:"2N"})," total). Every node except the root has 1 incoming parent edge (",e.jsx("code",{className:"text-slate-200",children:"N - 1"})," non-null pointers). Subtracting gives ",e.jsx("code",{className:"text-emerald-300",children:"2N - (N - 1) = N + 1"})," NULL pointers—so every serialized stream contains exactly ",e.jsx("code",{className:"text-emerald-300",children:"2N + 1"})," tokens.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Then does Inorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," also work to rebuild any binary tree?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Careful trap! Try ",e.jsx("code",{className:"text-slate-200",children:"1 → right(2)"})," and ",e.jsx("code",{className:"text-slate-200",children:"2 → left(1)"}),". Both give the exact same Inorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," stream: ",e.jsx("code",{className:"text-rose-300",children:"#, 1, #, 2, #"}),"! Preorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," works because the very first token is always the root of the current subtree.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“And when writing ",e.jsx("code",{className:"text-cyan-300",children:"deserialize"})," in C, why did you pass ",e.jsx("code",{className:"text-cyan-300",children:"const char **cursor"})," instead of a normal ",e.jsx("code",{className:"text-slate-200",children:"int index"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because if you pass ",e.jsx("code",{className:"text-slate-200",children:"index"})," by value, the left subtree's recursive calls advance their local copies and throw the new position away on return—so ",e.jsx("code",{className:"text-slate-200",children:"node->right"})," would re-read the left subtree's tokens! Passing a pointer lets left and right subtrees share one forward-moving stream cursor.”"]})]})]})]})]})]})}),e.jsx("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Preorder + '#' Null-Marker Serialization & Deserialization Stepper"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Observe every pointer slot (including NULL '#' sentinels) encode into a text stream and reconstruct back into heap nodes"})]}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>E("serialize"),className:`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${t==="serialize"?"bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"1. Serialize (Tree → Stream)"}),e.jsx("button",{onClick:()=>E("deserialize"),className:`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${t==="deserialize"?"bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"2. Deserialize (Stream → Tree)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Tree Preset:"}),Object.entries(A).map(([r,a])=>e.jsx("button",{onClick:()=>U(r),className:`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${l===r?"bg-cyan-600/25 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:a.label},r))]}),t==="serialize"?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-950/90 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:B,disabled:p>=b.steps.length-1,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm transition-all shadow cursor-pointer",children:"⏭️ Serialize Step"}),e.jsx("button",{onClick:()=>u(r=>!r),className:`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${g?"bg-amber-500 text-slate-950":"bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-700/60"}`,children:g?"⏸️ Pause":"▶️ Auto Play"}),e.jsx("button",{onClick:()=>{u(!1),i(b.steps.length-1)},className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer",children:"⏭ Serialize All"}),e.jsx("button",{onClick:()=>{u(!1),i(0)},className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs border border-slate-800 cursor-pointer",children:"Reset"})]}),s.isComplete&&e.jsx("button",{onClick:$,className:"px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/60 text-emerald-300 text-xs font-mono font-bold transition-all cursor-pointer",children:"Rebuild This Stream in Deserializer →"})]}):e.jsxs("div",{className:"space-y-3 p-3.5 bg-slate-950/90 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-400",children:"Token Stream:"}),e.jsx("input",{type:"text",value:k,onChange:r=>{u(!1),w(r.target.value),y(0)},placeholder:"e.g. 40,20,10,#,#,30,#,#,60,#,70,#,#",className:"flex-1 min-w-[220px] bg-slate-900 border border-slate-700 focus:border-emerald-400 focus:outline-none rounded-lg px-3 py-1.5 text-xs font-mono text-emerald-300"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:q,disabled:o>=m.steps.length-1,className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm transition-all shadow cursor-pointer",children:"🔨 Deserialize Step"}),e.jsx("button",{onClick:()=>u(r=>!r),className:`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${g?"bg-amber-500 text-slate-950":"bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-700/60"}`,children:g?"⏸️ Pause":"▶️ Auto Play"}),e.jsx("button",{onClick:()=>{u(!1),y(m.steps.length-1)},className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer",children:"⚡ Rebuild All"}),e.jsx("button",{onClick:()=>{u(!1),y(0)},className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs border border-slate-800 cursor-pointer",children:"Reset Rebuild"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Step Progress"}),e.jsxs("strong",{className:"text-cyan-300 text-sm",children:[M," / ",H-1]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Invariant (N → N+1)"}),e.jsx("strong",{className:"text-emerald-300 text-sm",children:t==="serialize"?`${C} nodes → ${C+1} '#'`:`${m.tokens.filter(r=>r!=="#").length} vals, ${m.tokens.filter(r=>r==="#").length} '#'`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:t==="serialize"?"Tokens Emitted":"Stream Cursor"}),e.jsx("strong",{className:"text-amber-300 text-sm",children:t==="serialize"?`${s.emittedTokens.length} / ${b.finalTokens.length}`:x.cursorIdx<0?"Start (-1)":`idx [${x.cursorIdx}] = "${m.tokens[x.cursorIdx]??""}"`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Active C Stack Depth"}),e.jsxs("strong",{className:"text-sky-300 text-sm",children:[T.callStack.length," frames"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-5",children:[e.jsxs("div",{className:"lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between min-h-[370px] shadow-inner",children:[R.nodes.length===0?e.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center text-center p-8 space-y-2",children:[e.jsx("div",{className:"w-14 h-14 rounded-2xl bg-slate-900 border border-dashed border-emerald-500/40 flex items-center justify-center text-2xl",children:"🌱"}),e.jsx("p",{className:"text-sm font-mono text-slate-400",children:x.isError?"Stream aborted — heap nodes freed (root == NULL).":"Heap is currently empty (root == NULL). Click 'Deserialize Step' to allocate nodes!"})]}):e.jsxs("svg",{viewBox:"0 0 840 370",className:"w-full h-auto max-h-[380px] select-none",children:[R.edges.map(r=>{const a=t==="serialize"?s.activeId===r.toId:x.activeId===r.toId||x.activeNullId===r.toId;return e.jsx("g",{children:e.jsx("line",{x1:r.x1,y1:r.y1,x2:r.x2,y2:r.y2,stroke:a?"#22d3ee":r.isNullEdge?"#475569":r.isPendingEdge?"#334155":"#38bdf8",strokeWidth:a?"2.8":r.isNullEdge||r.isPendingEdge?"1.5":"2.2",strokeDasharray:r.isNullEdge?"5 4":r.isPendingEdge?"2 4":void 0,opacity:r.isPendingEdge?.55:.9})},r.id)}),R.nodes.map(r=>{const a=t==="serialize"?s.activeId===r.id:x.activeId===r.id||x.activeNullId===r.id,v=t==="serialize"&&s.visitedIds.includes(r.id);return r.isNull?e.jsxs("g",{children:[e.jsx("rect",{x:r.x-13,y:r.y-12,width:"26",height:"24",rx:"6",fill:a?"#78350f":v?"#1e293b":"#0f172a",stroke:a?"#fbbf24":v?"#f59e0b":"#475569",strokeWidth:a?"2.6":"1.5",className:a?"active-pulse":""}),e.jsx("text",{x:r.x,y:r.y+4,textAnchor:"middle",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",fill:a?"#fde68a":v?"#fbbf24":"#94a3b8",children:"#"})]},r.id):r.isPending?e.jsxs("g",{opacity:"0.65",children:[e.jsx("circle",{cx:r.x,cy:r.y,r:"12",fill:"#0f172a",stroke:"#475569",strokeDasharray:"3 3",strokeWidth:"1.4"}),e.jsx("text",{x:r.x,y:r.y+4,textAnchor:"middle",fontSize:"11",fontFamily:"monospace",fill:"#64748b",children:"?"})]},r.id):e.jsxs("g",{children:[e.jsx("circle",{cx:r.x,cy:r.y,r:"20",fill:a?"#164e63":v?"#064e3b":t==="deserialize"?"#0c4a6e":"#0f172a",stroke:a?"#22d3ee":v?"#34d399":"#38bdf8",strokeWidth:a?"3.4":"2.2",className:a?"active-pulse":""}),e.jsx("text",{x:r.x,y:r.y+5,textAnchor:"middle",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",fill:"#f8fafc",children:r.val}),e.jsx("text",{x:r.x,y:r.y+32,textAnchor:"middle",fontSize:"8.5",fontFamily:"monospace",fill:"#64748b",children:r.memAddr})]},r.id)})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 px-2",children:e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," Active Node"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"})," Encoded / Rebuilt"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"px-1.5 py-0.2 rounded bg-slate-900 border border-amber-500/60 text-amber-300 text-[10px]",children:"#"})," NULL Sentinel"]}),t==="deserialize"&&e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"px-1.5 py-0.2 rounded-full bg-slate-900 border border-dashed border-slate-500 text-slate-400 text-[10px]",children:"?"})," Pending Child"]})]})})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"text-xs font-mono font-bold text-sky-400 uppercase tracking-wider flex items-center justify-between",children:[e.jsx("span",{children:"📚 C Recursion Call Stack"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Top = Active"})]}),e.jsx("div",{className:"space-y-1.5 max-h-[210px] overflow-y-auto pr-1",children:T.callStack.length===0?e.jsx("div",{className:"text-xs font-mono text-slate-500 p-2 bg-slate-900 rounded-lg border border-slate-800",children:"(Call stack empty)"}):[...T.callStack].reverse().map((r,a)=>e.jsxs("div",{className:`px-3 py-2 rounded-lg font-mono text-xs border ${a===0?"bg-cyan-950/60 border-cyan-500/60 text-cyan-200 font-bold":"bg-slate-900 border-slate-800 text-slate-400"}`,children:[a===0?"▶ ":"  ",r]},`${r}-${a}`))})]}),e.jsxs("div",{className:"space-y-2 border-t border-slate-800 pt-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Executing C Line:"}),e.jsx("pre",{className:"bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-[11px] font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap",children:T.codeLine})]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-300 font-bold",children:t==="serialize"?"📤 Serialized Output Token Stream:":"📥 Input Token Stream (Cursor Trace):"}),e.jsx("span",{className:"text-slate-400",children:t==="serialize"?s.emittedTokens.join(",")||"(waiting for first step)":m.tokens.join(",")})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[42px]",children:t==="serialize"?s.emittedTokens.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500 italic",children:"No tokens emitted yet. Click 'Serialize Step' to append the root token."}):s.emittedTokens.map((r,a)=>{const v=a===s.emittedTokens.length-1,S=r==="#";return e.jsxs("div",{className:`px-2.5 py-1 rounded-lg font-mono text-xs border transition-all ${v?"bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold scale-105 shadow":S?"bg-amber-950/40 border-amber-700/50 text-amber-300":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[e.jsxs("span",{className:"text-[9px] text-slate-500 mr-1",children:["[",a,"]"]}),r]},`${r}-${a}`)}):m.tokens.map((r,a)=>{const v=a===x.cursorIdx,S=a<x.cursorIdx,W=r==="#";return e.jsxs("div",{className:`px-2.5 py-1 rounded-lg font-mono text-xs border transition-all ${v?"bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold scale-105 shadow":S?"bg-slate-900/60 border-slate-800 text-slate-500 line-through":W?"bg-amber-950/30 border-amber-800/40 text-amber-300":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[e.jsxs("span",{className:"text-[9px] text-slate-500 mr-1",children:["[",a,"]"]}),r]},`${r}-${a}`)})})]}),e.jsxs("div",{className:`rounded-xl p-3.5 font-mono text-xs flex items-center gap-2.5 border ${T.isError?"bg-rose-950/50 border-rose-500/50 text-rose-300":T.isComplete?"bg-emerald-950/40 border-emerald-500/50 text-emerald-300":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{className:"text-base",children:T.isError?"⚠️":T.isComplete?"✅":"ℹ️"}),e.jsx("span",{children:T.message})]})]})}),e.jsxs("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Serialization & Deserialization Mechanics"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Why Preorder + '#' Is Unambiguous"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Preorder visits ",e.jsx("strong",{className:"text-cyan-300",children:"Root → Left → Right"}),". Because the very first token is always the root of the current subtree, the deserializer immediately knows which node to allocate, then delegates the next contiguous chunk of tokens to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"node->left"})," until all its ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"})," boundaries close, before ",e.jsx("code",{className:"text-sky-300 font-mono",children:"node->right"})," consumes the rest."]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-300",children:["Stream: ",e.jsx("span",{className:"text-cyan-300",children:"40"}),", ",e.jsx("span",{className:"text-emerald-300",children:"[20, 10, #, #, 30, #, #]"}),", ",e.jsx("span",{className:"text-amber-300",children:"[60, #, 70, #, #]"})]})]}),e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," The N + 1 Null Sentinel Theorem"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A binary tree with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"N"})," real nodes contains ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2N"})," total child pointer slots. Every node except the root has exactly one incoming parent edge (",e.jsx("code",{className:"text-slate-200 font-mono",children:"N - 1"})," non-null links), leaving exactly ",e.jsx("code",{className:"text-amber-300 font-mono",children:"2N - (N - 1) = N + 1"})," NULL pointers marked as ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside font-mono",children:[e.jsx("li",{children:"Empty tree (N=0): 1 '#' token → total 1 token"}),e.jsx("li",{children:"Single node (N=1): 1 value + 2 '#' → total 3 tokens"}),e.jsx("li",{children:"General tree (N): N values + (N+1) '#' → 2N + 1 tokens"})]})]}),e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Shared Stream Cursor in C (const char **)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["During recursive deserialization in C, passing a stream cursor by pointer (",e.jsx("code",{className:"text-sky-300 font-mono",children:"const char **cursor"})," or ",e.jsx("code",{className:"text-sky-300 font-mono",children:"int *idx"}),") ensures every token consumed by the left subtree permanently advances the shared cursor before the right subtree begins reading."]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 overflow-x-auto",children:`node->left  = deserializePreorderHelper(cursor, ok);
node->right = deserializePreorderHelper(cursor, ok);`})]}),e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Alternative Encodings: BFS & Range-Bounded BST"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-sky-300",children:"Level-Order (BFS) + '#'"})," uses a FIFO queue to encode level-by-level, avoiding deep C recursion stack frames on skewed trees. Meanwhile, a ",e.jsx("strong",{className:"text-emerald-300",children:"BST with distinct keys"})," can omit ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"})," markers altogether in Preorder and reconstruct using recursive ",e.jsx("code",{className:"text-slate-200 font-mono",children:"(min, max)"})," bounds!"]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Postorder + '#': reconstruct by reading right-to-left (Root → Right → Left)."}),e.jsx("li",{children:"Inorder + '#': STILL ambiguous even with distinct keys!"})]})]})]})]}),e.jsxs("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-5",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Critical Corner Cases & Production Pitfalls"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-rose-300 font-mono",children:"1. Using -1 Instead of '#'"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Never use ",e.jsx("code",{className:"text-rose-300",children:"-1"})," as a sentinel for general integer trees. If a node holds ",e.jsx("code",{className:"text-slate-200",children:"-1"}),", deserialization truncates the subtree early. Use a non-numeric token like ",e.jsx("code",{className:"text-amber-300",children:"#"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-rose-300 font-mono",children:"2. Missing Delimiter Between Keys"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-slate-200",children:"12"})," and ",e.jsx("code",{className:"text-slate-200",children:"3"})," without a comma merges them into ",e.jsx("code",{className:"text-rose-300",children:"123"}),", making it indistinguishable from ",e.jsx("code",{className:"text-slate-200",children:"1"})," followed by ",e.jsx("code",{className:"text-slate-200",children:"23"}),". Always emit delimiters (",e.jsx("code",{className:"text-cyan-300",children:","}),")."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300 font-mono",children:"3. Duplicate Keys Break Pre+Inorder"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Reconstructing from ",e.jsx("code",{className:"text-slate-200",children:"(Preorder + Inorder)"})," fails when duplicate keys exist because you cannot tell which copy in Inorder is the root. Preorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," handles duplicates cleanly."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300 font-mono",children:"4. Partial Tree Leaks on Bad Input"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["If a stream is truncated mid-way (e.g., ",e.jsx("code",{className:"text-rose-300",children:"10,20,#"}),") or has trailing garbage, always call ",e.jsx("code",{className:"text-emerald-300",children:"freeTree(&node)"})," on the unwind path before returning ",e.jsx("code",{className:"text-slate-200",children:"NULL"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-300 font-mono",children:"5. Empty Tree vs Single Node"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["An empty tree (",e.jsx("code",{className:"text-slate-200",children:"NULL"}),") encodes as ",e.jsx("code",{className:"text-amber-300",children:'"#"'}),", whereas a single leaf ",e.jsx("code",{className:"text-slate-200",children:"42"})," encodes as ",e.jsx("code",{className:"text-emerald-300",children:'"42,#,#"'}),". Test both boundary cases first."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-300 font-mono",children:"6. Heap-Array Blowup on Skewed Trees"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Storing a 30-node skewed tree using ",e.jsx("code",{className:"text-slate-200",children:"2i+1 / 2i+2"})," heap indices needs ",e.jsx("code",{className:"text-rose-300",children:"O(2^30)"})," slots! Preorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," stays strictly linear at ",e.jsx("code",{className:"text-emerald-300",children:"61"})," tokens."]})]})]})]}),e.jsxs("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity & Encoding Comparison Summary"]}),e.jsx("div",{className:"overflow-x-auto bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl",children:e.jsxs("table",{className:"w-full text-xs sm:text-sm text-left border-collapse font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Encoding Strategy"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Time"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Aux Space"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Stream Size"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Duplicate Keys?"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Any Binary Tree?"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-cyan-950/15",children:[e.jsx("td",{className:"p-3.5 font-bold text-cyan-300",children:"Preorder + '#' Sentinel"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-sky-300",children:"O(H) stack"}),e.jsx("td",{className:"p-3.5",children:"2N + 1 tokens"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-sky-300",children:"Level-Order (BFS) + '#'"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-sky-300",children:"O(W) queue"}),e.jsx("td",{className:"p-3.5",children:"2N + 1 tokens"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-amber-300",children:"Preorder + Inorder Pair"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"O(N) lookup"}),e.jsx("td",{className:"p-3.5",children:"2N tokens"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"No (ambiguous)"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"Distinct only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-emerald-300",children:"BST Preorder (min/max)"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-sky-300",children:"O(H) stack"}),e.jsx("td",{className:"p-3.5",children:"N tokens"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"No (needs <)"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"BST only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-rose-300",children:"Heap-Index Array (2i+1)"}),e.jsx("td",{className:"p-3.5 text-rose-300",children:"O(2^H)"}),e.jsx("td",{className:"p-3.5 text-rose-300",children:"O(2^H)"}),e.jsx("td",{className:"p-3.5",children:"Up to 2^N - 1"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"Blows up if skewed"})]})]})]})}),e.jsx("p",{className:"text-xs font-mono text-slate-400",children:"Note: H = tree height (O(log N) balanced, O(N) skewed); W = maximum width across any level."})]}),e.jsxs("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation (Zero Memory Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Dynamic StrBuf · Preorder + '#' · BFS Comparison · Malformed Stream Cleanup"})]}),e.jsx(G,{code:O,initialCode:O,title:"TreeSerializationDeserializatiDemo.c"})]}),e.jsx("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(Y,{questions:V})}),e.jsx("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(_,{content:K,title:"DSA Printable Note: Tree Serialization & Deserialization (Preorder + '#' Sentinels)"})}),e.jsx("section",{ref:h,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(F,{})})]})]})}export{ae as default};
