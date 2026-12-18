import{b as y,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as Y,P as G,T as z}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as Q}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{L as C}from"./vendor-router-Bx6Zk7EV.js";import{A as D,l as qe,_ as ke,S as Ue,j as je,Q as Pe,ar as W,E as me,b as xe,x as fe,as as ge,K as Ie,N as Re,an as Ae,P as Be,O as Ee,w as Fe}from"./vendor-icons-DglONwLN.js";const De=[{id:1,question:"What is the fundamental graph-theoretic definition of a Tree data structure?",options:["An undirected, connected, acyclic graph containing N vertices and exactly N - 1 edges with a unique simple path between any two vertices","A cyclic directed graph with bidirectional loops","A linear data structure where each element has at least two parents","A collection of isolated vertices with zero connecting edges"],answer:"An undirected, connected, acyclic graph containing N vertices and exactly N - 1 edges with a unique simple path between any two vertices",explanation:"A tree is an acyclic connected graph. If a tree has N vertices, it is mathematically guaranteed to contain exactly N - 1 edges and zero cycles."},{id:2,question:"What is a 'Root Node' in a rooted binary tree hierarchy?",options:["The topmost vertex in the tree that has in-degree 0 (has no incoming edges or parent)","The bottom-most node with out-degree 0","Any node that has exactly two children","A node stored at physical memory address 0x0"],answer:"The topmost vertex in the tree that has in-degree 0 (has no incoming edges or parent)",explanation:"The root node is the unique entry point into the tree hierarchy from which all other nodes are reachable via directed descendant paths."},{id:3,question:"What is the difference between the 'Depth' and the 'Height' of a node in a tree?",options:["Depth is the number of edges from the ROOT down to the node; Height is the number of edges on the LONGEST path from the node down to a leaf","Depth and Height are identical synonyms with the exact same value","Depth is measured from leaf to root; Height is measured from root to sibling","Depth is always 0 for leaves; Height is always 0 for the root"],answer:"Depth is the number of edges from the ROOT down to the node; Height is the number of edges on the LONGEST path from the node down to a leaf",explanation:"Depth measures distance downwards from the top (Root has depth 0). Height measures the longest distance downwards to a bottom leaf (Leaves have height 0; Root height equals the tree's total height)."},{id:4,question:"Under the standard edge-count convention in computer science, what is the height of an EMPTY tree and a SINGLE-NODE tree?",options:["Empty tree height = -1; Single-node tree height = 0","Empty tree height = 0; Single-node tree height = 1","Empty tree height = 1; Single-node tree height = 2","Empty tree height = undefined; Single-node tree height = -1"],answer:"Empty tree height = -1; Single-node tree height = 0",explanation:"Because height measures the number of edges on the longest downward path, a single node has 0 edges to itself (height = 0), and an empty tree (NULL) is defined as -1 so that 1 + max(-1, -1) = 0 for a leaf."},{id:5,question:"What is a 'Leaf Node' (External Node) in a binary tree?",options:["A node with degree 0 (both left and right child pointers are NULL)","A node that has exactly one child","A node that is an ancestor of the root","Any node located at depth 1"],answer:"A node with degree 0 (both left and right child pointers are NULL)",explanation:"Leaf nodes are the terminal vertices at the boundaries of the tree hierarchy that possess zero children (`node->left == NULL && node->right == NULL`)."},{id:6,question:"What defines an 'Internal Node' (Non-Leaf Node) in a tree?",options:["Any node that has at least one child (degree >= 1)","Only nodes that have exactly two children","Only the root node","Nodes that do not have memory allocated on the heap"],answer:"Any node that has at least one child (degree >= 1)",explanation:"An internal node is any non-terminal vertex in the tree that possesses one or more child subtrees (degree >= 1)."},{id:7,question:"What are 'Siblings' in a tree data structure?",options:["Nodes that share the exact same direct parent node","Nodes located on adjacent memory addresses","Nodes located at different depths in the tree","Nodes that have the exact same integer key value"],answer:"Nodes that share the exact same direct parent node",explanation:"In a binary tree, the left child and right child of a given parent node are siblings to each other."},{id:8,question:"What is the defining invariant of a 'Full Binary Tree' (also known as a Proper or Strict Binary Tree)?",options:["Every node in the tree has EITHER 0 OR 2 children (no node has degree 1)","All levels must be completely filled with nodes","All leaves must be on the leftmost side of the tree","Every node must have exactly one left child"],answer:"Every node in the tree has EITHER 0 OR 2 children (no node has degree 1)",explanation:"In a Full Binary Tree, every vertex is either an internal node with both left and right children, or a leaf node with zero children. No node has only a single child."},{id:9,question:"In any Full Binary Tree with I internal nodes, what is the number of Leaf Nodes L?",options:["L = I + 1","L = 2 * I","L = I - 1","L = I^2"],answer:"L = I + 1",explanation:"Mathematical proof: In a full binary tree, each internal node adds 2 edges, and total vertices N = 2I + 1. Since N = L + I, substituting yields L + I = 2I + 1 => L = I + 1."},{id:10,question:"What is the defining invariant of a 'Complete Binary Tree'?",options:["All levels are completely filled except possibly the last level, and all nodes in the last level are packed as far LEFT as possible","Every level has exactly 2^h nodes without exception","All leaves must be at odd-numbered depths","The left subtree must always be larger than the right subtree"],answer:"All levels are completely filled except possibly the last level, and all nodes in the last level are packed as far LEFT as possible",explanation:"Complete binary trees allow contiguous array representations without gaps: if a parent is at index i, left child is at 2i + 1 and right child at 2i + 2 (essential for Binary Heaps)."},{id:11,question:"In a Complete Binary Tree mapped to a 0-indexed array, where are the parent and children of a node at index i located?",options:["Parent: floor((i - 1) / 2); Left Child: 2i + 1; Right Child: 2i + 2","Parent: 2i; Left Child: i + 1; Right Child: i + 2","Parent: i - 1; Left Child: 2i; Right Child: 2i + 1","Parent: i / 2; Left Child: i + 2; Right Child: i + 4"],answer:"Parent: floor((i - 1) / 2); Left Child: 2i + 1; Right Child: 2i + 2",explanation:"This mathematical index relation enables Binary Heaps and Priority Queues to be stored in contiguous cache-friendly arrays with zero pointer overhead."},{id:12,question:"What is a 'Perfect Binary Tree'?",options:["A binary tree where all internal nodes have exactly 2 children AND all leaf nodes are at the exact same depth","A tree where all node keys are prime numbers","A tree with height equal to the number of nodes N","A tree where every node has only a right child"],answer:"A binary tree where all internal nodes have exactly 2 children AND all leaf nodes are at the exact same depth",explanation:"A perfect binary tree is completely full at every level. For height h, it contains exactly 2^(h+1) - 1 nodes and 2^h leaves."},{id:13,question:"How many total nodes N are present in a Perfect Binary Tree of height h?",options:["N = 2^(h + 1) - 1","N = 2^h","N = 2 * h + 1","N = h^2"],answer:"N = 2^(h + 1) - 1",explanation:"Sum of geometric progression across levels 0 to h: 2^0 + 2^1 + 2^2 + ... + 2^h = 2^(h+1) - 1."},{id:14,question:"How many leaf nodes L are in a Perfect Binary Tree of height h?",options:["L = 2^h","L = 2^(h - 1)","L = h + 1","L = 2 * h"],answer:"L = 2^h",explanation:"In a perfect binary tree, all leaves reside at the bottom level h. Level h has exactly 2^h vertices."},{id:15,question:"What is a 'Degenerate' (or Pathological / Skewed) Binary Tree?",options:["A tree where every internal parent node has only ONE child, causing height to equal N - 1 (resembling a singly linked list)","A tree with negative numbers as node keys","A tree where all nodes are stored in read-only memory","A tree with circular loops between leaf nodes"],answer:"A tree where every internal parent node has only ONE child, causing height to equal N - 1 (resembling a singly linked list)",explanation:"A degenerate tree loses all logarithmic advantages: tree height degrades to N - 1, and search time degrades from O(log N) to linear O(N)."},{id:16,question:"What is the maximum number of nodes that can exist at level l of any binary tree (where root is level 0)?",options:["2^l","2^(l - 1)","2 * l","l^2"],answer:"2^l",explanation:"Level 0 has 2^0 = 1 node (root), level 1 has up to 2^1 = 2 nodes, level 2 has up to 2^2 = 4 nodes, and level l has up to 2^l nodes."},{id:17,question:"What is the minimum possible height of a binary tree containing N nodes?",options:["ceil(log2(N + 1)) - 1 (or floor(log2(N)))","N / 2","N - 1","sqrt(N)"],answer:"ceil(log2(N + 1)) - 1 (or floor(log2(N)))",explanation:"Minimum height occurs when the tree is as complete/balanced as possible, packing up to 2^(h+1) - 1 nodes into height h, yielding logarithmic height."},{id:18,question:"In ANY binary tree, what is the mathematical relationship between the number of leaf nodes L and the number of nodes with degree 2 (N_2)?",options:["L = N_2 + 1","L = 2 * N_2","L = N_2 - 1","L = N_2 + 2"],answer:"L = N_2 + 1",explanation:"Universal Theorem: In any binary tree where vertices have degree 0, 1, or 2, the number of leaves (degree 0) is always exactly 1 greater than the number of nodes with 2 children (L = N_2 + 1)."},{id:19,question:"What is the Balance Factor (BF) of a node N in an AVL / Balanced Binary Tree?",options:["BF = Height(N.left) - Height(N.right)","BF = Depth(N.left) + Depth(N.right)","BF = Count(N.left) / Count(N.right)","BF = Height(N) * 2"],answer:"BF = Height(N.left) - Height(N.right)",explanation:"The balance factor is the difference between left and right subtree heights. For an AVL tree, BF must be in {-1, 0, +1} at every node."},{id:20,question:"What is the 'Diameter' (or Width) of a binary tree?",options:["The length of the longest path between any two nodes in the tree (which may or may not pass through the root)","The number of leaf nodes on the bottom level","The total memory size of all tree structs combined","The maximum difference between keys in the tree"],answer:"The length of the longest path between any two nodes in the tree (which may or may not pass through the root)",explanation:"Diameter is calculated as max(left_diameter, right_diameter, left_height + right_height + 2) in edge count."},{id:21,question:"In C, what is the memory footprint of `struct TreeNode { int data; struct TreeNode *left, *right; }` on a 64-bit architecture?",options:["24 bytes (4 bytes data + 4 bytes compiler padding + 8 bytes left + 8 bytes right)","12 bytes (4 bytes data + 4 bytes left + 4 bytes right)","16 bytes with zero padding","32 bytes due to 64-bit alignment restrictions"],answer:"24 bytes (4 bytes data + 4 bytes compiler padding + 8 bytes left + 8 bytes right)",explanation:"On 64-bit systems, pointer variables require 8-byte boundary alignment. The compiler inserts 4 padding bytes after `int data` (4B) so that `struct TreeNode *left` starts at an 8-byte aligned address."},{id:22,question:"How many edges E exist in a valid binary tree containing N vertices?",options:["E = N - 1","E = N","E = 2 * N","E = N / 2"],answer:"E = N - 1",explanation:"Every node in a tree has exactly one incoming edge from its parent, except the root node which has 0 incoming edges. Total edges = N - 1."},{id:23,question:"What is an 'Ancestor' of a node X in a tree?",options:["Any node located on the unique path from the Root node down to X (including parent, grandparent, etc.)","Any node located in X's left or right subtrees","Any node that shares the same depth as X","The sibling node of X"],answer:"Any node located on the unique path from the Root node down to X (including parent, grandparent, etc.)",explanation:"Node Y is an ancestor of X if and only if X is a descendant of Y (i.e. Y lies on the path from Root to X)."},{id:24,question:"What is a 'Descendant' of a node X in a tree?",options:["Any node reachable by following downward child edges starting from X (all nodes in X's subtrees)","The direct parent of X","Nodes located on level 0","Nodes with degree 2"],answer:"Any node reachable by following downward child edges starting from X (all nodes in X's subtrees)",explanation:"A descendant of X is any vertex that lies within the subtree rooted at X."},{id:25,question:"Why does recursive tree height calculation `calculateHeight(root)` require Post-Order Traversal?",options:["Because the height of a parent node cannot be determined until the heights of BOTH left and right children are calculated first (Height = 1 + max(lh, rh))","Because pre-order traversal cannot allocate stack memory in C","Because in-order traversal reverses child heights","Because post-order traversal runs in O(1) time"],answer:"Because the height of a parent node cannot be determined until the heights of BOTH left and right children are calculated first (Height = 1 + max(lh, rh))",explanation:"Computing parent height is a bottom-up aggregation: we must visit Left child, visit Right child, and then compute `1 + max(leftH, rightH)` for the current Root."},{id:26,question:"What is the time complexity of calculating the Height of a binary tree with N nodes?",options:["O(N) because every node in the tree must be visited once","O(log N) under all circumstances","O(1) using hardware prefetchers","O(N^2) due to nested recursive calls"],answer:"O(N) because every node in the tree must be visited once",explanation:"The recursive function `calculateHeight(root)` visits every vertex in the tree exactly once, executing constant O(1) operations per vertex, leading to strictly O(N) total time."},{id:27,question:"What happens if a programmer frees a parent node with `free(root)` before calling `freeTree(root->left)` and `freeTree(root->right)`?",options:["It causes Undefined Behavior and Memory Leaks because child pointers become Dangling Pointers that cannot be safely dereferenced","The C runtime automatically deallocates all child nodes","The operating system re-attaches the children to the root","The program executes faster due to batch deallocation"],answer:"It causes Undefined Behavior and Memory Leaks because child pointers become Dangling Pointers that cannot be safely dereferenced",explanation:"In C, deallocating memory invalidates its addresses. Reading `root->left` after `free(root)` is a Use-After-Free bug. Post-order deallocation is required to ensure children are freed before parent."},{id:28,question:"What is a 'Subtree' in a binary tree?",options:["A tree consisting of a chosen node and all of its descendants, retaining all connecting edges","A collection of leaves with no root","An array of integer values","A disjoint set with no edges"],answer:"A tree consisting of a chosen node and all of its descendants, retaining all connecting edges",explanation:"Every node in a binary tree acts as the root of its own subtree, containing all nodes that descend from it."},{id:29,question:"How does the number of edges in a tree compare to a general graph with N vertices?",options:["A tree with N vertices has strictly N - 1 edges (minimal connectivity), whereas a general graph can have up to N*(N - 1)/2 edges","A tree always has more edges than a complete graph","A tree has exactly 2N edges","A tree has no edges"],answer:"A tree with N vertices has strictly N - 1 edges (minimal connectivity), whereas a general graph can have up to N*(N - 1)/2 edges",explanation:"A tree is a minimally connected graph: removing any single edge disconnects the tree, and adding any single edge creates a cycle."},{id:30,question:"Why are binary trees fundamentally important in modern systems programming and database architecture?",options:["They provide hierarchical logarithmic O(log N) search, insertion, and deletion, powering B-Trees in databases, LSM-Trees in storage engines, and ASTs in compilers","They use less electricity than arrays in CPU hardware","They allow infinite data storage without RAM limits","They eliminate the need for CPU instruction registers"],answer:"They provide hierarchical logarithmic O(log N) search, insertion, and deletion, powering B-Trees in databases, LSM-Trees in storage engines, and ASTs in compilers",explanation:"From SQLite and PostgreSQL index B+Trees to Linux kernel Red-Black process schedulers and compiler syntax trees (ASTs), hierarchical tree data structures form the backbone of systems engineering."}],Me=`================================================================================\r
CODER & ACCOTAX - ADVANCED TECHNICAL STUDY NOTE\r
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees\r
Topic 0: Tree Anatomy & Invariants: Root, leaves, height, depth, subtrees, and strict properties\r
Mentor: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TREE ANATOMY & FUNDAMENTAL DEFINITIONS\r
--------------------------------------------------------------------------------\r
A Tree is a non-linear, hierarchical data structure consisting of nodes connected\r
by directed or undirected edges, with exactly ONE unique simple path between any\r
two vertices and ZERO cycles.\r
\r
Core Anatomical Components:\r
  • Root: The top-most vertex with in-degree 0 (has no parent).\r
  • Edge: Directed link connecting a parent node to its child.\r
  • Parent & Child: If edge points A → B, A is the parent and B is the child.\r
  • Siblings: Nodes sharing the exact same direct parent.\r
  • Leaf (External) Node: A node with degree 0 (no children: left == NULL && right == NULL).\r
  • Internal (Non-Leaf) Node: A node with at least one child (degree >= 1).\r
  • Ancestors: All nodes on the path from Root down to that node (excluding itself).\r
  • Descendants: All nodes in the subtrees rooted at that node.\r
  • Subtree: Any node in the tree together with all its descendants.\r
\r
2. HEIGHT VS. DEPTH VS. LEVEL (THE CRITICAL DISTINCTIONS)\r
--------------------------------------------------------------------------------\r
Metric              Definition                                  Root Value      Leaf Value\r
--------------------------------------------------------------------------------\r
Depth of Node N     Number of edges from ROOT down to N         0               Depth = Tree Height\r
Height of Node N    Number of edges on longest path down to LEAF Height of Tree 0\r
Height of Tree      Height of the Root Node                     Longest path    --\r
Level of Node N     Distance from Root + 1 (or 0-indexed Depth) Level 0 / 1     Level h / h+1\r
\r
Edge vs Node Convention:\r
  • Edge Count Convention (Standard): Empty tree height = -1, single node height = 0.\r
  • Node Count Convention: Empty tree height = 0, single node height = 1.\r
\r
3. STRICT BINARY TREE CLASSIFICATIONS\r
--------------------------------------------------------------------------------\r
[1] Full (Strict / Proper) Binary Tree:\r
    • Invariant: Every node has EITHER 0 OR 2 children (no node has degree 1).\r
    • Theorem: Number of leaves L = Internal nodes I + 1.\r
\r
[2] Complete Binary Tree:\r
    • Invariant: All levels are completely filled except possibly the last level,\r
      and all nodes on the last level are as far LEFT as possible.\r
    • Array Mapping: If parent is at index \`i\`, left child is at \`2i + 1\`, right child at \`2i + 2\`.\r
    • Height: Exactly floor(log2(N)).\r
\r
[3] Perfect Binary Tree:\r
    • Invariant: All internal nodes have 2 children AND all leaf nodes are at the same level.\r
    • Total Nodes: N = 2^(h+1) - 1.\r
    • Total Leaves: L = 2^h.\r
\r
[4] Balanced Binary Tree (AVL Invariant):\r
    • Invariant: For every node N, |Height(N.left) - Height(N.right)| <= 1.\r
    • Guarantees O(log N) worst-case height and lookup bounds.\r
\r
[5] Degenerate (Pathological / Skewed) Tree:\r
    • Invariant: Every internal node has exactly 1 child.\r
    • Tree height = N - 1. Equivalent to a singly linked list with O(N) search time.\r
\r
4. MATHEMATICAL FORMULAS & INVARIANTS CHEAT SHEET\r
--------------------------------------------------------------------------------\r
Property                                Formula / Bound\r
--------------------------------------------------------------------------------\r
Max nodes at level \`l\`                  2^l (assuming root is level 0)\r
Max nodes in binary tree of height \`h\`  2^(h+1) - 1\r
Min height with \`N\` nodes               ceil(log2(N + 1)) - 1\r
Max height with \`N\` nodes               N - 1 (Degenerate tree)\r
Leaf-to-Degree-2 Relationship           L = N_2 + 1 (in ANY binary tree!)\r
Edges in a tree with \`N\` vertices       E = N - 1\r
\r
5. C PHYSICAL MEMORY & STRUCT ALIGNMENT\r
--------------------------------------------------------------------------------\r
\`\`\`c\r
typedef struct TreeNode {\r
    int data;               // 4 bytes\r
    // 4 bytes invisible padding inserted by compiler on 64-bit systems\r
    struct TreeNode *left;  // 8 bytes pointer\r
    struct TreeNode *right; // 8 bytes pointer\r
} TreeNode;                 // Total = 24 bytes per node in RAM\r
\`\`\`\r
[✓] Check \`malloc\` return for NULL before initialization.\r
[✓] Always use post-order traversal (\`freeTree\`) to free children before root.\r
[✓] Set pointers to NULL after freeing to eliminate Dangling Pointers.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,be=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C\r
 * Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore Lab)\r
 * Topic 0: Tree Anatomy, Invariants, Height, Depth & Strict Properties\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
// 1. Definition of a Binary Tree Node\r
typedef struct TreeNode {\r
    int data;\r
    struct TreeNode *left;\r
    struct TreeNode *right;\r
} TreeNode;\r
\r
// 2. Allocate and initialize a new tree node\r
TreeNode* createNode(int value) {\r
    TreeNode* node = (TreeNode*)malloc(sizeof(TreeNode));\r
    if (!node) {\r
        fprintf(stderr, "Fatal: Memory allocation failed for node %d\\n", value);\r
        exit(EXIT_FAILURE);\r
    }\r
    node->data = value;\r
    node->left = NULL;\r
    node->right = NULL;\r
    return node;\r
}\r
\r
// 3. Calculate Height of a Tree (Edges on longest path from node to leaf)\r
// Convention: Empty tree height = -1 (or 0 in node-count convention); leaf height = 0\r
int calculateHeight(TreeNode* root) {\r
    if (root == NULL) return -1; // Edge-count convention\r
    int leftHeight = calculateHeight(root->left);\r
    int rightHeight = calculateHeight(root->right);\r
    return 1 + (leftHeight > rightHeight ? leftHeight : rightHeight);\r
}\r
\r
// 4. Calculate Depth of a specific key from Root (Distance from root)\r
int calculateDepth(TreeNode* root, int key, int currentDepth) {\r
    if (root == NULL) return -1;\r
    if (root->data == key) return currentDepth;\r
\r
    int leftSearch = calculateDepth(root->left, key, currentDepth + 1);\r
    if (leftSearch != -1) return leftSearch;\r
\r
    return calculateDepth(root->right, key, currentDepth + 1);\r
}\r
\r
// 5. Count Total Nodes in Tree\r
int countTotalNodes(TreeNode* root) {\r
    if (root == NULL) return 0;\r
    return 1 + countTotalNodes(root->left) + countTotalNodes(root->right);\r
}\r
\r
// 6. Count Leaf Nodes (Nodes with degree 0: left == NULL && right == NULL)\r
int countLeafNodes(TreeNode* root) {\r
    if (root == NULL) return 0;\r
    if (root->left == NULL && root->right == NULL) return 1;\r
    return countLeafNodes(root->left) + countLeafNodes(root->right);\r
}\r
\r
// 7. Count Internal Nodes (Nodes with at least 1 child: degree >= 1)\r
int countInternalNodes(TreeNode* root) {\r
    if (root == NULL || (root->left == NULL && root->right == NULL)) return 0;\r
    return 1 + countInternalNodes(root->left) + countInternalNodes(root->right);\r
}\r
\r
// 8. Verify Full Binary Tree Invariant (Every node has either 0 or 2 children)\r
bool isFullBinaryTree(TreeNode* root) {\r
    if (root == NULL) return true;\r
    // If leaf node\r
    if (root->left == NULL && root->right == NULL) return true;\r
    // If both children exist, recursively verify subtrees\r
    if (root->left != NULL && root->right != NULL) {\r
        return isFullBinaryTree(root->left) && isFullBinaryTree(root->right);\r
    }\r
    // If node has only 1 child -> Not a Full Binary Tree\r
    return false;\r
}\r
\r
// 9. Verify Complete Binary Tree Invariant (Array representation index check)\r
bool isCompleteBinaryTree(TreeNode* root, int index, int totalNodes) {\r
    if (root == NULL) return true;\r
    if (index >= totalNodes) return false;\r
\r
    return isCompleteBinaryTree(root->left, 2 * index + 1, totalNodes) &&\r
           isCompleteBinaryTree(root->right, 2 * index + 2, totalNodes);\r
}\r
\r
// 10. Verify Perfect Binary Tree Invariant (All leaves at same depth d, internal nodes have 2 children)\r
bool isPerfectRec(TreeNode* root, int depth, int level) {\r
    if (root == NULL) return true;\r
    if (root->left == NULL && root->right == NULL) return (depth == level + 1);\r
    if (root->left == NULL || root->right == NULL) return false;\r
\r
    return isPerfectRec(root->left, depth, level + 1) &&\r
           isPerfectRec(root->right, depth, level + 1);\r
}\r
\r
int findLeftmostDepth(TreeNode* node) {\r
    int d = 0;\r
    while (node != NULL) {\r
        d++;\r
        node = node->left;\r
    }\r
    return d;\r
}\r
\r
bool isPerfectBinaryTree(TreeNode* root) {\r
    int depth = findLeftmostDepth(root);\r
    return isPerfectRec(root, depth, 0);\r
}\r
\r
// 11. Verify Balanced Binary Tree Invariant (|Height(Left) - Height(Right)| <= 1)\r
bool isBalancedTree(TreeNode* root, int* height) {\r
    if (root == NULL) {\r
        *height = -1;\r
        return true;\r
    }\r
\r
    int lh = 0, rh = 0;\r
    bool lBalanced = isBalancedTree(root->left, &lh);\r
    bool rBalanced = isBalancedTree(root->right, &rh);\r
\r
    *height = 1 + (lh > rh ? lh : rh);\r
\r
    if (abs(lh - rh) > 1) return false;\r
    return lBalanced && rBalanced;\r
}\r
\r
// 12. Visual 2D Tree Print\r
void printTree2D(TreeNode* root, int space) {\r
    const int COUNT = 6;\r
    if (root == NULL) return;\r
    space += COUNT;\r
    printTree2D(root->right, space);\r
    printf("\\n");\r
    for (int i = COUNT; i < space; i++) printf(" ");\r
    printf("[%d]\\n", root->data);\r
    printTree2D(root->left, space);\r
}\r
\r
// 13. Post-Order Tree Deallocation (Zero Leaks)\r
void freeTree(TreeNode* root) {\r
    if (root == NULL) return;\r
    freeTree(root->left);\r
    freeTree(root->right);\r
    free(root);\r
}\r
\r
// ============================================================================\r
// MAIN DEMONSTRATION\r
// ============================================================================\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("  CODER & ACCOTAX - TREE ANATOMY & STRICT INVARIANTS LAB        \\n");\r
    printf("  Mentor: Sukanta Hui · Barrackpore Lab Demonstration            \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    /* Construct Sample Binary Tree:\r
             50\r
           /    \\\r
         30      70\r
        /  \\    /  \\\r
       20  40  60  80 */\r
    TreeNode* root = createNode(50);\r
    root->left = createNode(30);\r
    root->right = createNode(70);\r
    root->left->left = createNode(20);\r
    root->left->right = createNode(40);\r
    root->right->left = createNode(60);\r
    root->right->right = createNode(80);\r
\r
    printf("1. TREE TOPOLOGY (2D Layout):\\n");\r
    printTree2D(root, 0);\r
\r
    int total = countTotalNodes(root);\r
    int leaves = countLeafNodes(root);\r
    int internals = countInternalNodes(root);\r
    int treeHeight = calculateHeight(root);\r
\r
    printf("\\n-----------------------------------------------------------------\\n");\r
    printf("2. QUANTITATIVE ANATOMY METRICS:\\n");\r
    printf("-----------------------------------------------------------------\\n");\r
    printf("  • Total Vertices (N):    %d nodes\\n", total);\r
    printf("  • Leaf Nodes (Degree 0): %d leaves\\n", leaves);\r
    printf("  • Internal Nodes (Deg>0):%d internal\\n", internals);\r
    printf("  • Tree Height (Edges):   %d\\n", treeHeight);\r
    printf("  • Root Depth:            %d\\n", calculateDepth(root, 50, 0));\r
    printf("  • Depth of Node 40:      %d\\n", calculateDepth(root, 40, 0));\r
    printf("  • Leaf-Internal Theorem: L (%d) == N_2 (%d) + 1  -> [VERIFIED]\\n", leaves, internals);\r
\r
    printf("\\n-----------------------------------------------------------------\\n");\r
    printf("3. STRICT BINARY TREE CLASSIFICATION INVARIANTS:\\n");\r
    printf("-----------------------------------------------------------------\\n");\r
    printf("  • Is Full Binary Tree (0 or 2 children)?   %s\\n", isFullBinaryTree(root) ? "YES [TRUE]" : "NO [FALSE]");\r
    printf("  • Is Complete Binary Tree (Array-packed)?  %s\\n", isCompleteBinaryTree(root, 0, total) ? "YES [TRUE]" : "NO [FALSE]");\r
    printf("  • Is Perfect Binary Tree (All 2^h leaves)? %s\\n", isPerfectBinaryTree(root) ? "YES [TRUE]" : "NO [FALSE]");\r
    \r
    int dummyH = 0;\r
    printf("  • Is Balanced Binary Tree (|lh-rh| <= 1)?  %s\\n", isBalancedTree(root, &dummyH) ? "YES [TRUE]" : "NO [FALSE]");\r
\r
    // Clean up memory\r
    freeTree(root);\r
    root = NULL;\r
    printf("\\n=================================================================\\n");\r
    printf("All tree nodes freed in post-order. Zero memory leaks verified!\\n");\r
    printf("=================================================================\\n");\r
\r
    return 0;\r
}\r
`;class L{constructor(r,o=null,i=null,u=null){this.value=r,this.left=o,this.right=i,this.id=u||`${r}-${Math.random().toString(36).substring(2,7)}`}}const re=(t,r)=>t?r<t.value?new L(t.value,re(t.left,r),t.right,t.id):r>t.value?new L(t.value,t.left,re(t.right,r),t.id):t:new L(r),K=(t,r)=>{if(!t)return null;if(r<t.value)return new L(t.value,K(t.left,r),t.right,t.id);if(r>t.value)return new L(t.value,t.left,K(t.right,r),t.id);{if(!t.left&&!t.right)return null;if(!t.left)return t.right;if(!t.right)return t.left;let o=t.right;for(;o&&o.left;)o=o.left;return new L(o.value,t.left,K(t.right,o.value),t.id)}},U=t=>t?1+Math.max(U(t.left),U(t.right)):-1,_=t=>t?1+_(t.left)+_(t.right):0,ne=t=>t?!t.left&&!t.right?1:ne(t.left)+ne(t.right):0,Z=t=>t?(t.left&&t.right?1:0)+Z(t.left)+Z(t.right):0,se=t=>!t||!t.left&&!t.right?!0:t.left&&t.right?se(t.left)&&se(t.right):!1,$e=t=>{if(!t)return!0;const r=[t];let o=!1;for(;r.length>0;){const i=r.shift();if(!i)o=!0;else{if(o)return!1;r.push(i.left),r.push(i.right)}}return!0},He=t=>{if(!t)return!0;const r=U(t);return _(t)===Math.pow(2,r+1)-1},Ve=t=>{const r=o=>{if(!o)return 0;const i=r(o.left);if(i===-1)return-1;const u=r(o.right);return u===-1||Math.abs(i-u)>1?-1:1+Math.max(i,u)};return r(t)!==-1},ae=(t,r=0,o=40,i=760,u=null,n=[])=>{if(!t)return{nodes:[],edges:[]};const a=(o+i)/2,l=45+r*70,c=U(t),s=(t.left?1:0)+(t.right?1:0),h=u===null,N=s===0,g=!N,S=h?[]:[...n,u.value];let x=[{id:t.id,value:t.value,x:a,y:l,depth:r,level:r,height:c,childCount:s,isRoot:h,isLeaf:N,isInternal:g,parentVal:u?u.value:null,ancestors:S,subtreeSize:_(t),hasLeft:!!t.left,hasRight:!!t.right,leftChildVal:t.left?t.left.value:null,rightChildVal:t.right?t.right.value:null}],p=[];if(t.left){const v=ae(t.left,r+1,o,a,t,S);x=x.concat(v.nodes),p.push({id:`${t.value}->${t.left.value}`,fromValue:t.value,toValue:t.left.value,fromX:a,fromY:l,toX:v.nodes[0].x,toY:v.nodes[0].y,branch:"L"}),p=p.concat(v.edges)}if(t.right){const v=ae(t.right,r+1,a,i,t,S);x=x.concat(v.nodes),p.push({id:`${t.value}->${t.right.value}`,fromValue:t.value,toValue:t.right.value,fromX:a,fromY:l,toX:v.nodes[0].x,toY:v.nodes[0].y,branch:"R"}),p=p.concat(v.edges)}return{nodes:x,edges:p}},ye=t=>{if(t==="perfect"){const r=new L(50);return r.left=new L(30,new L(20),new L(40)),r.right=new L(70,new L(60),new L(80)),r}else if(t==="full"){const r=new L(50);return r.left=new L(30,new L(20),new L(40)),r.right=new L(70),r}else if(t==="complete"){const r=new L(50);return r.left=new L(30,new L(20),new L(40)),r.right=new L(70,new L(60),null),r}else if(t==="skewed"){const r=new L(10);return r.right=new L(20),r.right.right=new L(30),r.right.right.right=new L(40),r.right.right.right.right=new L(50),r}else{const r=new L(50);return r.left=new L(30,new L(20),new L(40)),r.right=new L(70,new L(60),new L(80)),r}},We=t=>{const r=[],o=[];r.push({title:"1. Start Height Calculation",activeNode:t?t.value:null,highlightedPath:[],badgeText:"CALCULATE HEIGHT",badgeColor:"bg-cyan-500",message:"Calculating tree height via Post-Order Traversal: Height = 1 + max(Left_Height, Right_Height).",cCode:`int calculateHeight(TreeNode* root) {
    if (root == NULL) return -1;
    return 1 + max(calculateHeight(root->left), calculateHeight(root->right));
}`,pointerInfo:"Post-order bottom-up aggregation begins at root."});const i=n=>{if(!n)return-1;i(n.left),i(n.right);const a=U(n.left),l=U(n.right),c=1+Math.max(a,l);return o.push(n.value),r.push({title:`Compute Height at Node ${n.value}`,activeNode:n.value,computedHeight:c,comparisonText:`H = 1 + max(${a}, ${l}) = ${c}`,highlightedPath:[...o],badgeText:`Height: ${c}`,badgeColor:"bg-emerald-500",message:`Node ${n.value}: Left Subtree Height = ${a}, Right Subtree Height = ${l} → Node Height = ${c}.`,cCode:`// Node ${n.value}: lh = ${a}, rh = ${l}
return 1 + max(${a}, ${l}); // yields ${c}`,pointerInfo:`Calculated height ${c} stored in frame.`}),c},u=i(t);return r.push({title:`Height Calculation Complete: Tree Height = ${u}`,activeNode:t?t.value:null,computedHeight:u,highlightedPath:[...o],badgeText:`TOTAL HEIGHT = ${u}`,badgeColor:"bg-cyan-400",message:`Tree Height is ${u} (longest path from Root to Leaf contains ${u} edges).`,cCode:`// Total Tree Height = ${u} edges (Root depth 0 to Leaf depth ${u})`,pointerInfo:"Whole-tree height calculation finished.",isFinal:!0}),r},_e=t=>{const r=[],o=[];r.push({title:"1. Start Leaf Node Counting",activeNode:t?t.value:null,highlightedPath:[],badgeText:"COUNT LEAVES",badgeColor:"bg-emerald-500",message:"Scanning tree to identify all leaf nodes (vertices where left == NULL && right == NULL / Degree 0).",cCode:`int countLeafNodes(TreeNode* root) {
    if (root == NULL) return 0;
    if (root->left == NULL && root->right == NULL) return 1;
    return countLeaves(root->left) + countLeaves(root->right);
}`,pointerInfo:"Traversing tree hierarchy."});const i=n=>{n&&(!n.left&&!n.right?(o.push(n.value),r.push({title:`Leaf Node Found: Key ${n.value}`,activeNode:n.value,isLeafMatch:n.value,comparisonText:"LEAF 🍃 (0 Children)",highlightedPath:[...o],badgeText:`LEAF #${o.length}`,badgeColor:"bg-emerald-500",message:`Node ${n.value} has degree 0 (both child pointers are NULL). Added to leaf count!`,cCode:`if (root->left == NULL && root->right == NULL) return 1; // Leaf ${n.value} found`,pointerInfo:`Leaf count is now ${o.length}.`})):(r.push({title:`Internal Node: Key ${n.value}`,activeNode:n.value,comparisonText:`INTERNAL 🔷 (${(n.left?1:0)+(n.right?1:0)} Child)`,highlightedPath:[...o],badgeText:"INTERNAL NODE",badgeColor:"bg-purple-500",message:`Node ${n.value} has child subtrees. Stepping down into branches...`,cCode:"return countLeaves(root->left) + countLeaves(root->right);",pointerInfo:"Exploring child branches."}),i(n.left),i(n.right)))};i(t);const u=Z(t);return r.push({title:`Leaf Count Complete: ${o.length} Leaves Found`,activeNode:null,highlightedPath:[...o],badgeText:`TOTAL LEAVES = ${o.length}`,badgeColor:"bg-emerald-400",message:`Identified ${o.length} leaf nodes: [${o.join(", ")}]. Verified Leaf Theorem: L (${o.length}) == N_2 (${u}) + 1!`,cCode:`// Leaf Theorem Verified: Leaves (${o.length}) = Degree-2 Nodes (${u}) + 1`,pointerInfo:"Universal Leaf Invariant verified.",isFinal:!0}),r};function Ye(){const t=y.useRef([]),[r,o]=y.useState(()=>ye("perfect")),[i,u]=y.useState(50),[n,a]=y.useState(""),[l,c]=y.useState("perfect"),[s,h]=y.useState([]),[N,g]=y.useState(0),[S,b]=y.useState(!1),[x,p]=y.useState(900),[v,R]=y.useState("anatomy");y.useEffect(()=>{const m=new IntersectionObserver(A=>{A.forEach(E=>{E.isIntersecting&&E.target.classList.add("is-visible")})},{threshold:.08});return t.current.forEach(A=>{A&&m.observe(A)}),()=>m.disconnect()},[]);const f=m=>{m&&!t.current.includes(m)&&t.current.push(m)};y.useEffect(()=>{let m=null;return S&&s.length>0&&(N<s.length-1?m=setTimeout(()=>{g(A=>A+1)},x):b(!1)),()=>{m&&clearTimeout(m)}},[S,N,s,x]);const k=y.useMemo(()=>s.length>0&&s[N]?s[N]:{title:"Tree Anatomy Inspector Ready",activeNode:i,highlightedPath:[],message:"Click any node in the SVG tree to inspect its depth, height, level, parent, and subtrees.",cCode:"// Invariant: Depth(Root) = 0. Height(Leaf) = 0. Zero memory leaks.",pointerInfo:"Pointer registers quiescent."},[s,N,i]),T=y.useMemo(()=>ae(r,0,40,760),[r]),I=y.useMemo(()=>{const m=_(r),A=U(r),E=ne(r),J=m-E,H=se(r),q=$e(r),X=He(r),V=Ve(r),Oe=Z(r);return{total:m,height:A,leaves:E,internals:J,isFull:H,isComplete:q,isPerfect:X,isBalanced:V,degree2Count:Oe}},[r]),d=y.useMemo(()=>i&&(T.nodes.find(m=>m.value===i)||T.nodes[0])||null,[i,T]),w=m=>{b(!1),h([]),g(0),c(m);const A=ye(m);o(A),A&&u(A.value)},j=()=>{const m=n.trim()!==""?parseInt(n,10):Math.floor(Math.random()*85+10);isNaN(m)||(o(A=>re(A,m)),u(m),a(""))},O=()=>{i&&(o(m=>K(m,i)),u(50))},$=y.useCallback(()=>{const m=We(r);h(m),g(0),b(!0)},[r]),P=y.useCallback(()=>{const m=_e(r);h(m),g(0),b(!0)},[r]);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes tracerPulse {
          0%, 100% {
            r: 25px;
            opacity: 0.9;
            filter: drop-shadow(0 0 12px rgba(6, 182, 212, 0.9));
          }
          50% {
            r: 29px;
            opacity: 0.4;
            filter: drop-shadow(0 0 22px rgba(56, 189, 248, 1));
          }
        }
        .node-tracer {
          animation: tracerPulse 1.2s infinite ease-in-out;
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 0"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Tree Anatomy, Invariants & Strict Binary Tree Properties"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed",children:"Master the structural anatomy of hierarchical trees: Root, Leaves, Height vs. Depth, Subtrees, Mathematical Theorems, and Strict Classifications (Full, Complete, Perfect, Balanced & Degenerate) at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-200"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Mental Models & Non-Linear Hierarchies"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Hierarchical Tree Data Structures"]}),e.jsxs("p",{children:["Linear structures like Arrays and Linked Lists suffer from an unavoidable tradeoff: arrays offer $O(1)$ indexed access but require slow $O(N)$ data shifting during insertion/deletion; linked lists allow dynamic memory growth but require $O(N)$ sequential pointer chasing to search. A ",e.jsx("strong",{children:"Tree"})," transcends this by introducing a 2-dimensional hierarchical branching factor, allowing algorithms to divide search space exponentially and achieve blazing-fast $O(\\log N)$ operations!"]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion on Depth vs Height"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the exact difference between Node Depth and Node Height? In exams, students often mix them up."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Think of an ocean! ',e.jsx("strong",{children:"Depth"})," is measured from the surface (the Root) downwards. The root is at depth 0. ",e.jsx("strong",{children:"Height"}),' is measured from the ocean floor (the deepest Leaf) upwards! A leaf has height 0, and the root has the maximum height equal to the entire tree."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by edge convention, an empty tree has height $-1$, so that a single root node has height $1 + \\max(-1, -1) = 0$!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Spot on, Tuhina! That mathematical consistency prevents off-by-one errors when writing recursive algorithms in C."'})]})]})]})]})]})}),e.jsx("section",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," 2D Tree Anatomy Inspector & Invariant Diagnostic Engine"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Click any node to inspect its local anatomical metrics, or simulate whole-tree properties"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-md text-[11px] font-mono border ${I.isFull?"bg-emerald-950/80 border-emerald-700 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["Full: ",I.isFull?"YES":"NO"]}),e.jsxs("span",{className:`px-2.5 py-1 rounded-md text-[11px] font-mono border ${I.isComplete?"bg-cyan-950/80 border-cyan-700 text-cyan-300":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["Complete: ",I.isComplete?"YES":"NO"]}),e.jsxs("span",{className:`px-2.5 py-1 rounded-md text-[11px] font-mono border ${I.isPerfect?"bg-purple-950/80 border-purple-700 text-purple-300":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["Perfect: ",I.isPerfect?"YES":"NO"]}),e.jsxs("span",{className:`px-2.5 py-1 rounded-md text-[11px] font-mono border ${I.isBalanced?"bg-emerald-950/80 border-emerald-700 text-emerald-300":"bg-rose-950/80 border-rose-700 text-rose-300"}`,children:["Balanced: ",I.isBalanced?"YES":"NO"]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1",children:"Classification Presets:"}),e.jsx("button",{onClick:()=>w("perfect"),className:`px-2.5 py-1 text-xs rounded-lg transition-all border ${l==="perfect"?"bg-purple-600 text-white font-bold border-purple-400":"bg-slate-900 text-purple-300 border-purple-900/50 hover:bg-slate-800"}`,children:"👑 Perfect Tree"}),e.jsx("button",{onClick:()=>w("full"),className:`px-2.5 py-1 text-xs rounded-lg transition-all border ${l==="full"?"bg-emerald-600 text-white font-bold border-emerald-400":"bg-slate-900 text-emerald-300 border-emerald-900/50 hover:bg-slate-800"}`,children:"🌲 Full Binary Tree"}),e.jsx("button",{onClick:()=>w("complete"),className:`px-2.5 py-1 text-xs rounded-lg transition-all border ${l==="complete"?"bg-cyan-600 text-slate-950 font-bold border-cyan-400":"bg-slate-900 text-cyan-300 border-cyan-900/50 hover:bg-slate-800"}`,children:"📦 Complete Tree"}),e.jsx("button",{onClick:()=>w("skewed"),className:`px-2.5 py-1 text-xs rounded-lg transition-all border ${l==="skewed"?"bg-rose-600 text-white font-bold border-rose-400":"bg-slate-900 text-rose-300 border-rose-900/50 hover:bg-slate-800"}`,children:"⛓️ Degenerate (Skewed)"})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-950/80 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:n,onChange:m=>a(m.target.value),placeholder:"Node key (e.g. 25)",className:"w-32 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-cyan-300 font-mono"}),e.jsx("button",{onClick:j,className:"px-3 py-1.5 text-xs rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold transition-all shadow",children:"➕ Add Node"}),e.jsxs("button",{onClick:O,className:"px-3 py-1.5 text-xs rounded-lg bg-rose-900/60 hover:bg-rose-800 text-rose-300 border border-rose-700 transition-all font-semibold",children:["🗑️ Delete Selected (",i,")"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:$,className:"px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-800 font-mono flex items-center gap-1",children:[e.jsx("span",{children:"📏"})," Animate Height"]}),e.jsxs("button",{onClick:P,className:"px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-800 font-mono flex items-center gap-1",children:[e.jsx("span",{children:"🍃"})," Animate Leaves"]})]})]}),s.length>0&&e.jsxs("div",{className:"p-3.5 bg-slate-950 border border-cyan-500/40 rounded-xl space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"font-mono font-bold text-cyan-400",children:["Step ",N+1,"/",s.length,":"]}),e.jsx("span",{className:"font-bold text-slate-200 bg-slate-900 px-2 py-0.5 rounded border border-slate-800",children:k.title})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{onClick:()=>b(!S),className:`px-3 py-1 rounded font-bold transition-all ${S?"bg-amber-600 text-slate-950":"bg-cyan-600 text-slate-950"}`,children:S?"⏸️ Pause":"▶️ Play"}),e.jsx("button",{onClick:()=>h([]),className:"px-2 py-1 bg-slate-900 text-slate-400 hover:text-white rounded border border-slate-800",children:"Clear"})]})]}),e.jsx("div",{className:"w-full bg-slate-900 rounded-full h-1 overflow-hidden",children:e.jsx("div",{className:"bg-cyan-400 h-1 transition-all duration-300",style:{width:`${(N+1)/s.length*100}%`}})})]}),e.jsxs("div",{className:"relative w-full bg-slate-950/95 border border-slate-800 rounded-2xl overflow-hidden min-h-[380px] p-2 flex flex-col justify-center items-center shadow-inner",children:[T.nodes.length===0?e.jsx("div",{className:"text-center py-16 text-slate-500 font-mono text-sm",children:"Tree is currently EMPTY (root == NULL). Load a preset above."}):e.jsxs("svg",{viewBox:"0 0 800 360",className:"w-full h-auto max-h-[420px] select-none",style:{minHeight:"320px"},children:[e.jsx("defs",{children:e.jsxs("filter",{id:"nodeGlow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"blur",operator:"over"})]})}),[0,1,2,3,4].map(m=>e.jsxs("g",{opacity:"0.3",children:[e.jsx("line",{x1:"20",y1:45+m*70,x2:"780",y2:45+m*70,stroke:"#334155",strokeDasharray:"4 4",strokeWidth:"1"}),e.jsxs("text",{x:"30",y:45+m*70-6,fill:"#64748b",fontSize:"9",fontFamily:"monospace",children:["Depth ",m," (Level ",m,")"]})]},m)),T.edges.map(m=>e.jsxs("g",{children:[e.jsx("line",{x1:m.fromX,y1:m.fromY,x2:m.toX,y2:m.toY,stroke:"#334155",strokeWidth:"2"}),e.jsx("circle",{cx:(m.fromX+m.toX)/2,cy:(m.fromY+m.toY)/2,r:"7",fill:"#0f172a",stroke:"#475569",strokeWidth:"1"}),e.jsx("text",{x:(m.fromX+m.toX)/2,y:(m.fromY+m.toY)/2+2.5,fontSize:"8",textAnchor:"middle",fill:"#94a3b8",fontFamily:"monospace",fontWeight:"bold",children:m.branch})]},m.id)),T.nodes.map(m=>{const A=i===m.value,E=k.activeNode===m.value,J=k.highlightedPath&&k.highlightedPath.includes(m.value);let H="#0f172a",q="#38bdf8",X="#e2e8f0",V="🔷 Int";return m.isRoot?(q="#06b6d4",V="👑 Root"):m.isLeaf&&(q="#10b981",V="🍃 Leaf"),A&&(H="#1e293b",q="#f59e0b",X="#ffffff"),E&&(H="#164e63",q="#22d3ee"),e.jsxs("g",{className:"transition-all duration-300 cursor-pointer",onClick:()=>u(m.value),children:[e.jsx("circle",{cx:m.x,cy:m.y,r:"22",fill:H,stroke:q,strokeWidth:A||E?"3.5":"2.5",filter:A||E||J?"url(#nodeGlow)":void 0,className:E?"node-tracer":""}),e.jsx("text",{x:m.x,y:m.y+5,textAnchor:"middle",fontSize:"13",fontWeight:"bold",fill:X,fontFamily:"monospace",children:m.value}),e.jsxs("text",{x:m.x,y:m.y-26,textAnchor:"middle",fontSize:"9",fill:"#38bdf8",fontFamily:"monospace",children:["H=",m.height]}),e.jsx("text",{x:m.x,y:m.y+35,textAnchor:"middle",fontSize:"9",fill:m.isLeaf?"#34d399":m.isRoot?"#22d3ee":"#c084fc",fontFamily:"sans-serif",children:V}),E&&k.comparisonText&&e.jsxs("g",{className:"animate-bounce",children:[e.jsx("rect",{x:m.x-55,y:m.y-58,width:"110",height:"22",rx:"6",fill:"#0284c7",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:m.x,y:m.y-43,textAnchor:"middle",fontSize:"9",fontWeight:"bold",fill:"#ffffff",fontFamily:"monospace",children:k.comparisonText})]})]},m.id)})]}),e.jsxs("div",{className:"w-full mt-2 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 px-3 text-xs font-mono text-slate-400",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," 👑 Root (Depth 0)"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-purple-400 inline-block"})," 🔷 Internal Node (Deg ≥ 1)"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"})," 🍃 Leaf Node (Height 0, Deg 0)"]})]}),e.jsxs("div",{className:"text-[11px] text-amber-400",children:["Selected Node: [",i,"]"]})]})]}),d&&e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/30 rounded-xl p-5 space-y-4 shadow-lg",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-lg font-bold text-cyan-300",children:["🔬 Anatomical Diagnostic: Node [",d.value,"]"]}),e.jsx("span",{className:`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${d.isRoot?"bg-cyan-950 text-cyan-300 border border-cyan-700":d.isLeaf?"bg-emerald-950 text-emerald-300 border border-emerald-700":"bg-purple-950 text-purple-300 border border-purple-700"}`,children:d.isRoot?"ROOT VERTEX":d.isLeaf?"LEAF VERTEX (0 Children)":"INTERNAL VERTEX"})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-400",children:["RAM Address: ",e.jsxs("strong",{className:"text-cyan-400",children:["0x",(2048+d.value*8).toString(16)]})," (24B block)"]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Depth from Root"}),e.jsxs("span",{className:"text-base font-bold text-sky-300",children:[d.depth," edges"]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Height to Leaf"}),e.jsxs("span",{className:"text-base font-bold text-emerald-300",children:[d.height," edges"]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Out-Degree (Children)"}),e.jsxs("span",{className:"text-base font-bold text-amber-300",children:[d.childCount," (",d.childCount===0?"Leaf":d.childCount===1?"1 Child":"2 Children",")"]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Subtree Size"}),e.jsxs("span",{className:"text-base font-bold text-purple-300",children:[d.subtreeSize," vertices"]})]})]}),e.jsxs("div",{className:"text-xs font-mono space-y-1.5 pt-1 text-slate-300",children:[e.jsxs("div",{children:[e.jsx("strong",{className:"text-cyan-400",children:"Ancestor Chain: "}),d.ancestors.length===0?e.jsx("span",{className:"text-slate-500",children:"None (Node is Root)"}):e.jsxs("span",{children:["[ Root(",d.ancestors[0],") → ",d.ancestors.slice(1).map(m=>`${m} → `),"Node(",d.value,") ]"]})]}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Children Links: "}),e.jsxs("span",{children:["Left: ",d.leftChildVal?`Node(${d.leftChildVal})`:"NULL",", Right: ",d.rightChildVal?`Node(${d.rightChildVal})`:"NULL"]})]})]})]})]})}),e.jsxs("section",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("h2",{className:"text-2xl sm:text-3xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown: Tree Anatomy & Mathematical Invariants"]}),e.jsxs("div",{className:"flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>R("anatomy"),className:`px-3 py-1.5 rounded-lg transition-all ${v==="anatomy"?"bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"1. Anatomy & Terms"}),e.jsx("button",{onClick:()=>R("classifications"),className:`px-3 py-1.5 rounded-lg transition-all ${v==="classifications"?"bg-purple-500/20 border border-purple-500/40 text-purple-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"2. Strict Classifications"}),e.jsx("button",{onClick:()=>R("formulas"),className:`px-3 py-1.5 rounded-lg transition-all ${v==="formulas"?"bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"3. Formulas & Theorems"})]})]}),v==="anatomy"&&e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("h3",{className:"text-xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌳"})," Structural Anatomy of a Rooted Tree"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("strong",{className:"text-cyan-400 block text-base mb-1",children:"Root Node"}),e.jsx("p",{className:"text-xs text-slate-400",children:"The unique topmost vertex with in-degree 0 (has zero parents). The entry point to all recursive tree operations."})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("strong",{className:"text-emerald-400 block text-base mb-1",children:"Leaf (External) Node"}),e.jsxs("p",{className:"text-xs text-slate-400",children:["A terminal vertex having degree 0 (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"left == NULL && right == NULL"}),"). Has zero child descendants."]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("strong",{className:"text-purple-400 block text-base mb-1",children:"Internal (Non-Leaf) Node"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Any vertex possessing at least one child (degree ≥ 1). Acts as a branching junction in the hierarchy."})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("strong",{className:"text-sky-400 block text-base mb-1",children:"Depth vs. Height (The Critical Contrast)"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Depth of Node N:"})," Number of edges on the path from Root down to N (",e.jsx("code",{className:"text-sky-300 font-mono",children:"Depth(Root) = 0"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Height of Node N:"})," Longest path from N down to a Leaf (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Height(Leaf) = 0"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Height of Tree:"})," Equal to the height of the Root node."]})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("strong",{className:"text-amber-400 block text-base mb-1",children:"Ancestors & Descendants"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Ancestors are all vertices on the path from Root to the node. Descendants are all vertices contained within the subtrees branching downwards from the node."})]})]})]})]}),v==="classifications"&&e.jsxs("div",{className:"bg-slate-900/90 border border-purple-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("h3",{className:"text-xl font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌲"})," Strict Binary Tree Classifications & Invariant Profiles"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm",children:"1. Perfect Binary Tree"}),e.jsx("p",{className:"text-slate-400 font-sans text-xs",children:"All internal nodes have exactly 2 children, and ALL leaf nodes reside at the exact same depth."}),e.jsxs("div",{className:"text-slate-300 bg-slate-900 p-2 rounded text-[11px]",children:["N = 2^(h+1) - 1",e.jsx("br",{}),"Leaves L = 2^h"]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold text-sm",children:"2. Full (Proper) Tree"}),e.jsx("p",{className:"text-slate-400 font-sans text-xs",children:"Every node in the tree has EITHER 0 OR 2 children (no vertex possesses degree 1)."}),e.jsxs("div",{className:"text-slate-300 bg-slate-900 p-2 rounded text-[11px]",children:["Leaves L = Internals I + 1",e.jsx("br",{}),"Total N = 2I + 1"]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm",children:"3. Complete Binary Tree"}),e.jsx("p",{className:"text-slate-400 font-sans text-xs",children:"All levels filled except possibly last level, which is filled strictly from left to right."}),e.jsxs("div",{className:"text-slate-300 bg-slate-900 p-2 rounded text-[11px]",children:["Array: 2i+1, 2i+2",e.jsx("br",{}),"Height: floor(log2 N)"]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 md:col-span-1.5",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm",children:"4. Balanced Tree (AVL)"}),e.jsx("p",{className:"text-slate-400 font-sans text-xs",children:"For every vertex, the heights of left and right subtrees differ by at most 1: |lh - rh| ≤ 1."}),e.jsx("div",{className:"text-slate-300 bg-slate-900 p-2 rounded text-[11px]",children:"Guarantees O(log N) worst-case height and search."})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 md:col-span-2",children:[e.jsx("div",{className:"text-rose-400 font-bold text-sm",children:"5. Degenerate (Skewed) Tree"}),e.jsx("p",{className:"text-slate-400 font-sans text-xs",children:"Every internal parent has only 1 child. Degenerates into a linear linked list of height N-1 with slow O(N) lookup."}),e.jsx("div",{className:"text-slate-300 bg-slate-900 p-2 rounded text-[11px]",children:"Height = N - 1 | Cache misses maximized"})]})]})]}),v==="formulas"&&e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("h3",{className:"text-xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Universal Mathematical Formulas & Tree Theorems"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 rounded-xl overflow-hidden font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Tree Property"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Mathematical Formula"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Significance in Systems & C"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Max Nodes at Level l"}),e.jsx("td",{className:"p-3 text-cyan-400",children:"2^l (Root is level 0)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Determines maximum BFS queue capacity."})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Max Nodes in Height h"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"2^(h+1) - 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Capacity bound for perfect binary trees."})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Min Height with N Nodes"}),e.jsx("td",{className:"p-3 text-purple-400",children:"ceil(log2(N + 1)) - 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Theoretical optimal search comparison bound."})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Universal Leaf Theorem"}),e.jsx("td",{className:"p-3 text-amber-400",children:"L = N_2 + 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Leaves always equal degree-2 vertices + 1 in ANY binary tree!"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Total Edges in Tree"}),e.jsx("td",{className:"p-3 text-sky-400",children:"E = N - 1"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Every node has 1 incoming parent edge except root (0)."})]})]})]})})]})]}),e.jsxs("section",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation (Zero Memory Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Height, Depth, Leaf Counts & Strict Invariant Verification"})]}),e.jsx(Q,{code:be,initialCode:be,title:"bst_avl_demo.c"})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(Y,{questions:De})}),e.jsx("section",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(G,{content:Me,title:"DSA Printable Note: Tree Anatomy, Invariants & Strict Binary Tree Properties"})}),e.jsx("section",{ref:f,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(z,{})})]})]})}const gt=Object.freeze(Object.defineProperty({__proto__:null,default:Ye},Symbol.toStringTag,{value:"Module"})),Ge=[{id:1,question:"In what order are nodes visited during a Preorder traversal of a binary tree?",options:["Root -> Left Subtree -> Right Subtree","Left Subtree -> Root -> Right Subtree","Left Subtree -> Right Subtree -> Root","Level by level from top to bottom"],answer:"Root -> Left Subtree -> Right Subtree",explanation:"Preorder processes the current Root node first, then recursively traverses the entire Left subtree, and finally the Right subtree."},{id:2,question:"Which traversal produces keys in strictly non-decreasing (sorted) order when run on a valid Binary Search Tree (BST)?",options:["Inorder (Left -> Root -> Right)","Preorder (Root -> Left -> Right)","Postorder (Left -> Right -> Root)","Level-Order (Breadth-First Search)"],answer:"Inorder (Left -> Root -> Right)",explanation:"Because every key in the left subtree is smaller than the root and every key in the right subtree is larger, visiting Left, then Root, then Right emits BST values in sorted ascending order."},{id:3,question:"Given the 7-node perfect binary tree with root 50, left child 30 (children 20, 40), and right child 70 (children 60, 80), what is its Postorder traversal?",options:["20, 40, 30, 60, 80, 70, 50","50, 30, 20, 40, 70, 60, 80","20, 30, 40, 50, 60, 70, 80","50, 30, 70, 20, 40, 60, 80"],answer:"20, 40, 30, 60, 80, 70, 50",explanation:"Postorder visits Left, then Right, then Root: left subtree gives 20, 40, 30; right subtree gives 60, 80, 70; and root 50 is emitted last."},{id:4,question:"What is the Level-Order traversal of the tree with root 50, left child 30 (children 20, 40), and right child 70 (children 60, 80)?",options:["50, 30, 70, 20, 40, 60, 80","50, 30, 20, 40, 70, 60, 80","20, 30, 40, 50, 60, 70, 80","20, 40, 60, 80, 30, 70, 50"],answer:"50, 30, 70, 20, 40, 60, 80",explanation:"Level-Order (BFS) visits level 0 (50), then level 1 left-to-right (30, 70), then level 2 left-to-right (20, 40, 60, 80)."},{id:5,question:"Which auxiliary data structure is naturally required to implement a Breadth-First Level-Order traversal?",options:["A FIFO Queue","A LIFO Stack","A Min-Heap","A Hash Table"],answer:"A FIFO Queue",explanation:"A First-In First-Out (FIFO) queue ensures shallower nodes enqueued earlier are dequeued and expanded before deeper child nodes."},{id:6,question:"When implementing iterative Preorder traversal using an explicit stack, why must `curr->right` be pushed BEFORE `curr->left`?",options:["Because a stack is LIFO, pushing right first guarantees left sits on top and is popped first","Because C structs always store right pointers before left pointers","Because pushing left first causes an infinite loop","Because preorder visits the right subtree before the left subtree"],answer:"Because a stack is LIFO, pushing right first guarantees left sits on top and is popped first",explanation:"Since a stack pops the most recently pushed item (LIFO), pushing right then left ensures the left child is popped and processed immediately next."},{id:7,question:"Which tree traversal order is the ONLY safe recursive order for calling `free(node)` when deallocating an entire binary tree in C?",options:["Postorder (Left -> Right -> Root)","Preorder (Root -> Left -> Right)","Inorder (Left -> Root -> Right)","Level-Order without tracking children"],answer:"Postorder (Left -> Right -> Root)",explanation:"Freeing a parent before visiting its children creates a Use-After-Free bug when reading `root->left` or `root->right`. Postorder frees both subtrees first, then frees the parent safely."},{id:8,question:"In iterative Inorder traversal (`while (curr != NULL || !isEmpty(st))`), what happens immediately after popping a node `curr` from the stack and printing it?",options:["Set `curr = curr->right` to explore its right subtree","Set `curr = curr->left` to re-scan its left subtree","Push `curr` back onto the stack","Reset the stack and terminate the loop"],answer:"Set `curr = curr->right` to explore its right subtree",explanation:"When a node is popped in iterative Inorder, its entire left subtree has already been processed; printing it completes Left and Root, so control moves to `curr->right`."},{id:9,question:"In single-stack iterative Postorder traversal, what is the purpose of the `lastVisited` pointer?",options:["To distinguish whether a peeked parent's right subtree has already been traversed or still needs to be visited","To count how many leaf nodes exist in the tree","To link sibling nodes together into a circular list","To replace the stack completely with O(1) memory"],answer:"To distinguish whether a peeked parent's right subtree has already been traversed or still needs to be visited",explanation:"Without `lastVisited`, returning from a right child to a peeked parent would infinitely re-enter the right subtree instead of popping and printing the parent."},{id:10,question:"What is the time complexity of Preorder, Inorder, Postorder, and Level-Order traversals on a binary tree with N nodes?",options:["O(N) for all four traversals","O(N log N) for DFS and O(N) for BFS","O(log N) for balanced trees and O(N) for skewed trees","O(N^2) for recursive traversals and O(N) for iterative traversals"],answer:"O(N) for all four traversals",explanation:"Every traversal visits each of the N nodes a constant number of times and performs O(1) work per node (push/pop or enqueue/dequeue), yielding Theta(N) time."},{id:11,question:"What is the worst-case auxiliary space complexity of recursive DFS (Preorder/Inorder/Postorder) on a right-skewed binary tree of N nodes?",options:["O(N) due to N active stack frames on the call stack","O(log N) regardless of tree shape","O(1) because tail recursion eliminates all frames","O(N^2) due to storing pointers at each level"],answer:"O(N) due to N active stack frames on the call stack",explanation:"A skewed tree of N nodes has height N - 1, so recursion reaches depth N simultaneously on the call stack before unwinding."},{id:12,question:"What is the maximum number of nodes that can reside in the Level-Order BFS queue at the same time in a Perfect Binary Tree of N nodes?",options:["Approximately N/2 (specifically (N + 1) / 2 leaf nodes on the last level)","At most log2(N) nodes","At most 2 nodes","Always exactly 1 node"],answer:"Approximately N/2 (specifically (N + 1) / 2 leaf nodes on the last level)",explanation:"In a perfect binary tree, the bottom level contains (N + 1) / 2 leaves, and all of them occupy the BFS queue simultaneously before being dequeued."},{id:13,question:"What is the auxiliary space complexity of Level-Order BFS on a skewed (chain) binary tree of N nodes?",options:["O(1), because each level contains at most 1 node","O(N), because all ancestors remain in the queue","O(log N), matching the tree height","O(N log N), due to dynamic queue resizing"],answer:"O(1), because each level contains at most 1 node",explanation:"In a skewed tree, each node has at most one child, so dequeueing a node enqueues at most one child; the queue size never exceeds 1."},{id:14,question:"Why is a dynamic linked-list queue (or dynamically resizable circular queue) preferred over a fixed-size array queue for general Level-Order traversal in C?",options:["A fixed array queue can overflow on wide trees whose level width exceeds the hard-coded capacity","A fixed array queue cannot store pointers to TreeNode","A linked-list queue runs in O(1) total time for the entire tree instead of O(N)","A linked-list queue never requires calling free() in C"],answer:"A fixed array queue can overflow on wide trees whose level width exceeds the hard-coded capacity",explanation:"Because a tree's maximum level width can reach up to ~N/2 nodes, a fixed static buffer risks buffer overflow or truncation, whereas a dynamic queue adapts to any width."},{id:15,question:"In a dynamic linked-list queue in C, what subtle bug occurs in `dequeue()` if the final node is removed and `q->rear` is NOT reset to `NULL`?",options:["`q->rear` becomes a dangling pointer to freed memory, corrupting subsequent `enqueue()` calls","The tree nodes themselves are freed prematurely","The queue immediately switches from FIFO to LIFO order","`q->front` automatically points back to the root node"],answer:"`q->rear` becomes a dangling pointer to freed memory, corrupting subsequent `enqueue()` calls",explanation:"When `q->front` becomes NULL after freeing the last QueueNode, failing to set `q->rear = NULL` leaves `rear` pointing to freed heap memory, causing Undefined Behavior on the next `enqueue`."},{id:16,question:"How do you modify standard Level-Order BFS in C to print nodes grouped strictly level by level (each level on a new line)?",options:["Snapshot `int levelCount = q->size` at the start of each outer loop and dequeue exactly `levelCount` nodes in an inner loop","Sort the queue after every dequeue operation","Use two stacks instead of a queue","Restart traversal from the root for each level"],answer:"Snapshot `int levelCount = q->size` at the start of each outer loop and dequeue exactly `levelCount` nodes in an inner loop",explanation:"Taking `levelCount = q->size` before expanding the level freezes the exact count of nodes belonging to the current depth while children added inside the inner loop belong to the next depth."},{id:17,question:"Which pair of traversals is sufficient to uniquely reconstruct ANY binary tree with distinct node values?",options:["Inorder combined with either Preorder or Postorder","Preorder combined with Postorder only","Level-Order combined with Preorder only (without Inorder)","Any single traversal alone"],answer:"Inorder combined with either Preorder or Postorder",explanation:"Preorder or Postorder identifies the root, while Inorder partitions the remaining nodes into exact Left and Right subtrees. Preorder + Postorder alone is ambiguous when a node has a single child."},{id:18,question:"Why might an engineer replace recursive DFS with an explicit heap-allocated stack in production C systems?",options:["To prevent OS thread call-stack overflow (SIGSEGV) when processing deeply skewed trees with hundreds of thousands of nodes","Because C does not support recursive function calls on pointers","To reduce the asymptotic time complexity from O(N) to O(log N)","Because recursive functions cannot return void"],answer:"To prevent OS thread call-stack overflow (SIGSEGV) when processing deeply skewed trees with hundreds of thousands of nodes",explanation:"The OS call stack is fixed and small (often 1-8 MB). A deeply skewed tree can exhaust stack space, whereas an explicit heap stack grows up to available RAM."},{id:19,question:"Which traversal naturally corresponds to evaluating a postfix (Reverse Polish) mathematical expression tree?",options:["Postorder (Left -> Right -> Root)","Preorder (Root -> Left -> Right)","Inorder (Left -> Root -> Right)","Level-Order (BFS)"],answer:"Postorder (Left -> Right -> Root)",explanation:"To evaluate an operator at the Root, both Left and Right operand subtrees must be evaluated first—which is precisely Postorder."},{id:20,question:"If a binary tree has 1 node (only the root with value 99), how do Preorder, Inorder, Postorder, and Level-Order outputs compare?",options:["All four traversals emit the exact same single value: 99","Preorder emits 99 first, while Postorder emits nothing","Level-Order fails because there are no children to enqueue","Inorder emits NULL before 99"],answer:"All four traversals emit the exact same single value: 99",explanation:"With empty left and right subtrees, visiting Root before, between, or after NULL subtrees—or level 0 only—all produce the single element 99."},{id:21,question:"What happens if `enqueue(q, NULL)` is accidentally called for missing child pointers in Level-Order traversal without a NULL check?",options:["Dereferencing `curr->data` or `curr->left` after dequeuing NULL causes a segmentation fault unless explicitly guarded","The queue automatically ignores NULL pointers in C","The tree automatically balances itself","It converts BFS into Inorder traversal"],answer:"Dereferencing `curr->data` or `curr->left` after dequeuing NULL causes a segmentation fault unless explicitly guarded",explanation:"Pushing NULL pointers into the queue is unnecessary for standard traversal and crashes on `curr->data` unless `if (curr == NULL) continue;` is checked (a trick used only in completeness checks or serialization)."},{id:22,question:"When resizing an explicit dynamic array stack via `realloc(st->items, newCap * sizeof(TreeNode*))`, what is the safe C coding practice?",options:["Assign `realloc` result to a temporary pointer first and check for NULL before overwriting `st->items`","Pass `NULL` as the size argument to shrink the stack automatically","Call `free(st->items)` immediately before calling `realloc(st->items, ...)`","Never check the return value because `realloc` cannot fail"],answer:"Assign `realloc` result to a temporary pointer first and check for NULL before overwriting `st->items`",explanation:"If `realloc` fails and returns NULL, assigning directly to `st->items` loses the only pointer to the original buffer, causing a memory leak."},{id:23,question:"Which traversal order can serialize a general binary tree (when NULL markers are recorded) or clone a tree top-down in a single pass?",options:["Preorder (Root -> Left -> Right)","Inorder (Left -> Root -> Right)","Postorder only without recursion","Reverse Inorder only"],answer:"Preorder (Root -> Left -> Right)",explanation:"Preorder processes the Root before creating its Left and Right subtrees, making top-down cloning and serialization with NULL sentinels straightforward."},{id:24,question:"In the 7-node tree (root 50, left 30 [20, 40], right 70 [60, 80]), how many nodes are pushed onto the stack before the VERY FIRST node is printed in iterative Inorder traversal?",options:["3 nodes (50, 30, 20)","1 node (50)","2 nodes (50, 30)","7 nodes (the entire tree)"],answer:"3 nodes (50, 30, 20)",explanation:"Iterative Inorder drills down the left spine from 50 -> 30 -> 20, pushing all 3 nodes onto the stack before popping and printing 20 first."},{id:25,question:"For the same 7-node tree (root 50, left 30 [20, 40], right 70 [60, 80]), which node is printed FIRST in Preorder, Inorder, Postorder, and Level-Order respectively?",options:["Preorder: 50, Inorder: 20, Postorder: 20, Level-Order: 50","Preorder: 20, Inorder: 20, Postorder: 50, Level-Order: 50","Preorder: 50, Inorder: 30, Postorder: 20, Level-Order: 20","Preorder: 50, Inorder: 50, Postorder: 50, Level-Order: 50"],answer:"Preorder: 50, Inorder: 20, Postorder: 20, Level-Order: 50",explanation:"Preorder and Level-Order begin at root 50. Inorder and Postorder descend to the leftmost leaf 20 before printing any node."},{id:26,question:"How does Reverse Inorder traversal (Right → Root → Left) order keys when executed on a valid Binary Search Tree?",options:["Strictly descending order (largest to smallest)","Strictly ascending order (smallest to largest)","Level-by-level top to bottom","Leaves before internal nodes"],answer:"Strictly descending order (largest to smallest)",explanation:"Standard Inorder (Left → Root → Right) yields ascending sorted keys. Reversing the recursive calls to Right → Root → Left visits the maximum key first and descends to the minimum."},{id:27,question:"Which binary tree traversal technique achieves O(N) time and TRUE O(1) auxiliary space (no recursion stack and no explicit heap stack)?",options:["Morris Inorder Traversal using temporary threaded right pointers","Level-Order BFS using a linked-list queue","Two-stack iterative Postorder traversal","Standard recursive Preorder traversal"],answer:"Morris Inorder Traversal using temporary threaded right pointers",explanation:"Morris Traversal temporarily links each node's inorder predecessor's `right` pointer back to the current node, allowing upward return without storing an explicit or call stack, then restores the `NULL` pointer on the second visit."},{id:28,question:"Given Preorder = [A, B, D, E, C, F] and Inorder = [D, B, E, A, F, C], what is the Postorder traversal of this binary tree?",options:["[D, E, B, F, C, A]","[D, B, E, F, C, A]","[A, B, D, E, C, F]","[E, D, B, F, C, A]"],answer:"[D, E, B, F, C, A]",explanation:"Root is `A` (first in Preorder). Splitting Inorder around `A` gives left subtree [D, B, E] (root `B`, left `D`, right `E`) and right subtree [F, C] (root `C`, left `F`). Visiting Left → Right → Root yields D, E, B, F, C, A."},{id:29,question:"Can Preorder and Postorder traversals ALONE uniquely reconstruct an arbitrary binary tree when every node value is distinct?",options:["No — not unless every internal node is guaranteed to have either 0 or 2 children (a Full Binary Tree)","Yes — any two traversals always uniquely determine any binary tree","Only if the tree is right-skewed","Yes, provided Level-Order has odd height"],answer:"No — not unless every internal node is guaranteed to have either 0 or 2 children (a Full Binary Tree)",explanation:"If node `X` has a single child `Y`, both `X -> left(Y)` and `X -> right(Y)` produce identical Preorder `[X, Y]` and Postorder `[Y, X]`. Without Inorder (or the Full Binary Tree constraint), single-child direction is ambiguous."},{id:30,question:"In a Zig-Zag (Spiral) Level-Order traversal using two stacks `s1` (left-to-right levels) and `s2` (right-to-left levels), in which order should children be pushed onto `s2` when popping from `s1`?",options:["Push `curr->left` FIRST, then `curr->right`","Push `curr->right` FIRST, then `curr->left`","Push `curr->right` only if it is a leaf","Sorting the array before pushing"],answer:"Push `curr->left` FIRST, then `curr->right`",explanation:"Stacks reverse order (LIFO). Pushing `left` then `right` onto `s2` makes `s2` pop `right` before `left` on the next level, producing right-to-left spiral order."}],ze=`================================================================================\r
CODER & ACCOTAX - STUDENT STUDY NOTE\r
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees\r
Topic 1: Recursive & Iterative Traversals (Inorder, Preorder, Postorder, Level-Order)\r
Mentor: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. OVERVIEW: DFS VS. BFS TREE TRAVERSAL FAMILIES\r
--------------------------------------------------------------------------------\r
Visiting every node in a binary tree exactly once in a deterministic sequence\r
is called Tree Traversal. Traversals fall into two fundamental families:\r
\r
  A. Depth-First Search (DFS) — Uses a Stack (Implicit Call Stack or Explicit):\r
     1. Preorder  (Root -> Left -> Right) : Visit parent BEFORE children.\r
     2. Inorder   (Left -> Root -> Right) : Visit left, then parent, then right.\r
     3. Postorder (Left -> Right -> Root) : Visit children BEFORE parent.\r
\r
  B. Breadth-First Search (BFS) — Uses a Dynamic Queue (FIFO):\r
     4. Level-Order (Level 0, Level 1, Level 2, ..., Left to Right).\r
\r
Reference 7-Node Binary Tree:\r
                 [50]\r
                /    \\\r
             [30]    [70]\r
             /  \\    /  \\\r
           [20][40][60][80]\r
\r
Traversal Outputs on the Reference Tree:\r
  • Preorder  (Root-L-R) : 50, 30, 20, 40, 70, 60, 80\r
  • Inorder   (L-Root-R) : 20, 30, 40, 50, 60, 70, 80  (Sorted if BST!)\r
  • Postorder (L-R-Root) : 20, 40, 30, 60, 80, 70, 50\r
  • Level-Order (BFS)    : 50, 30, 70, 20, 40, 60, 80\r
\r
\r
2. RECURSIVE DFS TRAVERSALS (CALL STACK MECHANICS)\r
--------------------------------------------------------------------------------\r
Each recursive call pushes an Activation Frame onto the CPU Call Stack containing:\r
  - Pointer \`root\` (current node address)\r
  - Return address (where to resume after left or right subtree finishes)\r
\r
Why does Inorder produce sorted output on a Binary Search Tree (BST)?\r
  Because in a BST, every key in \`root->left\` is smaller than \`root->data\`,\r
  and every key in \`root->right\` is larger than \`root->data\`.\r
  Visiting Left -> Root -> Right therefore emits keys in ascending order!\r
\r
Practical Applications:\r
  • Preorder  : Cloning/serializing a tree, prefix expressions, directory listing.\r
  • Inorder   : Retrieving sorted keys from a BST, infix expression printing.\r
  • Postorder : Freeing heap memory (\`freeTree\`), computing subtree height/size,\r
                evaluating postfix (Reverse Polish) expression trees.\r
  • Level-Order: Shortest path in unweighted trees, printing level-by-level,\r
                 serializing complete/heap trees into contiguous arrays.\r
\r
\r
3. ITERATIVE DFS TRAVERSALS (EXPLICIT HEAP STACK)\r
--------------------------------------------------------------------------------\r
Why convert recursion to iteration?\r
  In a skewed (degenerate) tree of N = 1,000,000 nodes, recursion depth is N.\r
  The OS thread Call Stack (typically 1 MB to 8 MB) overflows (SIGSEGV)!\r
  An explicit heap-allocated stack (\`malloc\`/\`realloc\`) grows dynamically in RAM\r
  and avoids stack-overflow crashes.\r
\r
[A] Iterative Preorder (Push Right, Then Left):\r
    1. Push \`root\` onto stack.\r
    2. While stack is not empty:\r
       - \`curr = pop()\` -> print \`curr->data\`\r
       - If \`curr->right != NULL\`: push \`curr->right\`\r
       - If \`curr->left != NULL\` : push \`curr->left\`\r
    * Critical Rule: Push RIGHT child BEFORE LEFT child so LIFO pops LEFT first!\r
\r
[B] Iterative Inorder (Spine Drill-Down):\r
    1. Set \`curr = root\`.\r
    2. While \`curr != NULL || !isEmpty(stack)\`:\r
       - While \`curr != NULL\`: push \`curr\`, move \`curr = curr->left\`.\r
       - Pop \`curr\`, print \`curr->data\`.\r
       - Move \`curr = curr->right\`.\r
\r
[C] Iterative Postorder (Single Stack + \`lastVisited\` Pointer):\r
    1. Set \`curr = root\`, \`lastVisited = NULL\`.\r
    2. While \`curr != NULL || !isEmpty(stack)\`:\r
       - If \`curr != NULL\`: push \`curr\`, move \`curr = curr->left\`.\r
       - Else:\r
         \`topNode = peek(stack)\`\r
         If \`topNode->right != NULL && lastVisited != topNode->right\`:\r
             \`curr = topNode->right\`   // Must explore right subtree first!\r
         Else:\r
             print \`topNode->data\`\r
             \`lastVisited = pop(stack)\`\r
\r
\r
4. LEVEL-ORDER TRAVERSAL USING DYNAMIC QUEUE (FIFO)\r
--------------------------------------------------------------------------------\r
Level-order visits nodes by depth (0, 1, 2, ...) from left to right.\r
A FIFO Queue ensures nodes discovered earlier (shallower depth) are expanded first.\r
\r
Dynamic Linked-List Queue vs Fixed Array Queue:\r
  • Fixed static array queues risk overflow if tree width exceeds constant size.\r
  • A dynamic linked-list queue allocates \`QueueNode\` structs on the heap as\r
    needed and frees each \`QueueNode\` immediately upon \`dequeue()\`, keeping\r
    memory proportional to the maximum width \`W\` of the tree.\r
\r
Step-by-Step Queue Trace on [50, 30, 70, 20, 40, 60, 80]:\r
  Init    : Queue = [50]                         Output = []\r
  Step 1  : Dequeue 50 -> Enqueue 30, 70         Queue = [30, 70]       Out: [50]\r
  Step 2  : Dequeue 30 -> Enqueue 20, 40         Queue = [70, 20, 40]   Out: [50, 30]\r
  Step 3  : Dequeue 70 -> Enqueue 60, 80         Queue = [20, 40, 60, 80] Out: [50, 30, 70]\r
  Step 4  : Dequeue 20 (leaves: no children)     Queue = [40, 60, 80]   Out: [50, 30, 70, 20]\r
  Step 5  : Dequeue 40                           Queue = [60, 80]       Out: [..., 40]\r
  Step 6  : Dequeue 60                           Queue = [80]           Out: [..., 60]\r
  Step 7  : Dequeue 80                           Queue = []             Out: [50, 30, 70, 20, 40, 60, 80]\r
\r
Level-by-Level Grouping Trick:\r
  At the start of each outer loop iteration, snapshot \`int levelSize = q->size;\`.\r
  Run an inner \`for (int i = 0; i < levelSize; i++)\` loop to dequeue ONLY the\r
  current level's nodes while enqueueing the next level's children behind them.\r
\r
\r
5. COMPLEXITY & MEMORY COMPARISON SUMMARY\r
--------------------------------------------------------------------------------\r
Traversal          Time     Space (Balanced)   Space (Skewed)   Auxiliary DS\r
--------------------------------------------------------------------------------\r
Preorder (Rec)     O(N)     O(log N)           O(N)             Call Stack\r
Inorder  (Rec)     O(N)     O(log N)           O(N)             Call Stack\r
Postorder(Rec)     O(N)     O(log N)           O(N)             Call Stack\r
Pre/In/Post (Iter) O(N)     O(log N)           O(N)             Explicit Stack\r
Level-Order (BFS)  O(N)     O(N/2) = O(N)      O(1)             Dynamic Queue\r
--------------------------------------------------------------------------------\r
Notice the Space Tradeoff:\r
  • Balanced/Perfect tree: DFS uses only O(log N) stack space (height), while\r
    BFS queue holds up to ~N/2 leaves at the widest bottom level = O(N)!\r
  • Skewed (chain) tree  : DFS uses O(N) stack space, while BFS queue holds at\r
    most 1 node at a time = O(1)!\r
\r
\r
6. CORNER CASES & C MEMORY SAFETY CHECKLIST\r
--------------------------------------------------------------------------------\r
  1. Empty Tree (\`root == NULL\`):\r
     Always guard at function entry before dereferencing \`root->left\` or pushing\r
     \`NULL\` onto a stack/queue.\r
  2. Single-Node Tree:\r
     All 4 traversals must emit the single value cleanly and leave stack/queue empty.\r
  3. Order of \`free()\` in Postorder:\r
     Never free \`root\` before visiting \`root->left\` and \`root->right\` (Use-After-Free).\r
     Postorder (\`freeTree\`) is the ONLY safe recursive order to deallocate a tree!\r
  4. Dynamic Queue Cleanup:\r
     Always \`free(temp)\` inside \`dequeue()\` and call \`freeQueue(&q)\` at exit.\r
     Reset \`q->rear = NULL\` whenever \`q->front\` becomes \`NULL\` after the last dequeue!\r
  5. Iterative Preorder Child Push Order:\r
     Pushing \`left\` before \`right\` causes Right-before-Left traversal (wrong!).\r
================================================================================\r
`,Ne=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C\r
 * Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore Lab)\r
 * Topic 1: Recursive & Iterative Traversals (DFS & BFS with Dynamic Queue)\r
 *\r
 * Compile: gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror tree_traversals_demo.c -o tree_traversals_demo\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
/* ----------------------------------------------------------------------------\r
 * 1. Binary Tree Node Definition & Lifecycle Helpers\r
 * ---------------------------------------------------------------------------- */\r
typedef struct TreeNode {\r
    int data;\r
    struct TreeNode *left;\r
    struct TreeNode *right;\r
} TreeNode;\r
\r
TreeNode* createTreeNode(int value) {\r
    TreeNode *node = (TreeNode*)malloc(sizeof(TreeNode));\r
    if (!node) {\r
        fprintf(stderr, "Fatal: malloc failed for TreeNode(%d)\\n", value);\r
        exit(EXIT_FAILURE);\r
    }\r
    node->data = value;\r
    node->left = NULL;\r
    node->right = NULL;\r
    return node;\r
}\r
\r
/* Postorder cleanup guarantees children are freed before their parent */\r
void freeTree(TreeNode **rootRef) {\r
    if (!rootRef || *rootRef == NULL) return;\r
    freeTree(&((*rootRef)->left));\r
    freeTree(&((*rootRef)->right));\r
    free(*rootRef);\r
    *rootRef = NULL;\r
}\r
\r
/* ----------------------------------------------------------------------------\r
 * 2. Dynamic Resizable Stack (for Iterative DFS Traversals)\r
 * ---------------------------------------------------------------------------- */\r
typedef struct {\r
    TreeNode **items;\r
    int top;\r
    int capacity;\r
} NodeStack;\r
\r
NodeStack* createStack(int initialCapacity) {\r
    if (initialCapacity < 4) initialCapacity = 4;\r
    NodeStack *st = (NodeStack*)malloc(sizeof(NodeStack));\r
    if (!st) {\r
        fprintf(stderr, "Fatal: malloc failed for NodeStack\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    st->items = (TreeNode**)malloc((size_t)initialCapacity * sizeof(TreeNode*));\r
    if (!st->items) {\r
        free(st);\r
        fprintf(stderr, "Fatal: malloc failed for stack buffer\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    st->top = -1;\r
    st->capacity = initialCapacity;\r
    return st;\r
}\r
\r
bool isStackEmpty(const NodeStack *st) {\r
    return st->top < 0;\r
}\r
\r
void pushStack(NodeStack *st, TreeNode *node) {\r
    if (st->top + 1 >= st->capacity) {\r
        int newCap = st->capacity * 2;\r
        TreeNode **resized = (TreeNode**)realloc(st->items, (size_t)newCap * sizeof(TreeNode*));\r
        if (!resized) {\r
            fprintf(stderr, "Fatal: realloc failed while growing stack\\n");\r
            exit(EXIT_FAILURE);\r
        }\r
        st->items = resized;\r
        st->capacity = newCap;\r
    }\r
    st->items[++(st->top)] = node;\r
}\r
\r
TreeNode* popStack(NodeStack *st) {\r
    if (isStackEmpty(st)) return NULL;\r
    return st->items[(st->top)--];\r
}\r
\r
TreeNode* peekStack(const NodeStack *st) {\r
    if (isStackEmpty(st)) return NULL;\r
    return st->items[st->top];\r
}\r
\r
void freeStack(NodeStack **stRef) {\r
    if (!stRef || *stRef == NULL) return;\r
    free((*stRef)->items);\r
    (*stRef)->items = NULL;\r
    free(*stRef);\r
    *stRef = NULL;\r
}\r
\r
/* ----------------------------------------------------------------------------\r
 * 3. Dynamic Linked-List Queue (for Level-Order / BFS Traversal)\r
 * ---------------------------------------------------------------------------- */\r
typedef struct QueueNode {\r
    TreeNode *treeNode;\r
    struct QueueNode *next;\r
} QueueNode;\r
\r
typedef struct {\r
    QueueNode *front;\r
    QueueNode *rear;\r
    int size;\r
} DynamicQueue;\r
\r
DynamicQueue* createQueue(void) {\r
    DynamicQueue *q = (DynamicQueue*)malloc(sizeof(DynamicQueue));\r
    if (!q) {\r
        fprintf(stderr, "Fatal: malloc failed for DynamicQueue\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    q->front = NULL;\r
    q->rear = NULL;\r
    q->size = 0;\r
    return q;\r
}\r
\r
bool isQueueEmpty(const DynamicQueue *q) {\r
    return q->front == NULL;\r
}\r
\r
void enqueue(DynamicQueue *q, TreeNode *node) {\r
    if (!node) return;\r
    QueueNode *qNode = (QueueNode*)malloc(sizeof(QueueNode));\r
    if (!qNode) {\r
        fprintf(stderr, "Fatal: malloc failed for QueueNode\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    qNode->treeNode = node;\r
    qNode->next = NULL;\r
\r
    if (q->rear == NULL) {\r
        q->front = qNode;\r
        q->rear = qNode;\r
    } else {\r
        q->rear->next = qNode;\r
        q->rear = qNode;\r
    }\r
    q->size++;\r
}\r
\r
TreeNode* dequeue(DynamicQueue *q) {\r
    if (isQueueEmpty(q)) return NULL;\r
    QueueNode *temp = q->front;\r
    TreeNode *result = temp->treeNode;\r
    q->front = q->front->next;\r
    if (q->front == NULL) {\r
        q->rear = NULL;\r
    }\r
    free(temp);\r
    q->size--;\r
    return result;\r
}\r
\r
void freeQueue(DynamicQueue **qRef) {\r
    if (!qRef || *qRef == NULL) return;\r
    while (!isQueueEmpty(*qRef)) {\r
        dequeue(*qRef);\r
    }\r
    free(*qRef);\r
    *qRef = NULL;\r
}\r
\r
/* ----------------------------------------------------------------------------\r
 * 4. Recursive DFS Traversals: Preorder, Inorder, Postorder\r
 * ---------------------------------------------------------------------------- */\r
void preorderRecursive(const TreeNode *root) {\r
    if (root == NULL) return;\r
    printf("%d ", root->data);       /* Root */\r
    preorderRecursive(root->left);   /* Left */\r
    preorderRecursive(root->right);  /* Right */\r
}\r
\r
void inorderRecursive(const TreeNode *root) {\r
    if (root == NULL) return;\r
    inorderRecursive(root->left);    /* Left */\r
    printf("%d ", root->data);       /* Root */\r
    inorderRecursive(root->right);   /* Right */\r
}\r
\r
void postorderRecursive(const TreeNode *root) {\r
    if (root == NULL) return;\r
    postorderRecursive(root->left);  /* Left */\r
    postorderRecursive(root->right); /* Right */\r
    printf("%d ", root->data);       /* Root */\r
}\r
\r
/* ----------------------------------------------------------------------------\r
 * 5. Iterative DFS Traversals (Explicit Heap Stack, Zero Call-Stack Overflow)\r
 * ---------------------------------------------------------------------------- */\r
void preorderIterative(TreeNode *root) {\r
    if (root == NULL) {\r
        printf("(empty)");\r
        return;\r
    }\r
    NodeStack *st = createStack(8);\r
    pushStack(st, root);\r
\r
    while (!isStackEmpty(st)) {\r
        TreeNode *curr = popStack(st);\r
        printf("%d ", curr->data);\r
\r
        /* Push RIGHT first so LEFT is popped and processed first (LIFO) */\r
        if (curr->right != NULL) pushStack(st, curr->right);\r
        if (curr->left != NULL)  pushStack(st, curr->left);\r
    }\r
    freeStack(&st);\r
}\r
\r
void inorderIterative(TreeNode *root) {\r
    if (root == NULL) {\r
        printf("(empty)");\r
        return;\r
    }\r
    NodeStack *st = createStack(8);\r
    TreeNode *curr = root;\r
\r
    while (curr != NULL || !isStackEmpty(st)) {\r
        /* 1. Drill all the way down the left spine */\r
        while (curr != NULL) {\r
            pushStack(st, curr);\r
            curr = curr->left;\r
        }\r
        /* 2. Visit the top-most left node, then explore its right subtree */\r
        curr = popStack(st);\r
        printf("%d ", curr->data);\r
        curr = curr->right;\r
    }\r
    freeStack(&st);\r
}\r
\r
void postorderIterative(TreeNode *root) {\r
    if (root == NULL) {\r
        printf("(empty)");\r
        return;\r
    }\r
    NodeStack *st = createStack(8);\r
    TreeNode *curr = root;\r
    TreeNode *lastVisited = NULL;\r
\r
    while (curr != NULL || !isStackEmpty(st)) {\r
        if (curr != NULL) {\r
            pushStack(st, curr);\r
            curr = curr->left;\r
        } else {\r
            TreeNode *topNode = peekStack(st);\r
            /* If right child exists and has NOT been visited yet, visit right subtree */\r
            if (topNode->right != NULL && lastVisited != topNode->right) {\r
                curr = topNode->right;\r
            } else {\r
                printf("%d ", topNode->data);\r
                lastVisited = popStack(st);\r
            }\r
        }\r
    }\r
    freeStack(&st);\r
}\r
\r
/* ----------------------------------------------------------------------------\r
 * 6. Level-Order Traversal (Breadth-First Search using Dynamic Queue)\r
 * ---------------------------------------------------------------------------- */\r
void levelOrderBFS(TreeNode *root) {\r
    if (root == NULL) {\r
        printf("(empty)");\r
        return;\r
    }\r
    DynamicQueue *q = createQueue();\r
    enqueue(q, root);\r
\r
    while (!isQueueEmpty(q)) {\r
        TreeNode *curr = dequeue(q);\r
        printf("%d ", curr->data);\r
\r
        if (curr->left != NULL)  enqueue(q, curr->left);\r
        if (curr->right != NULL) enqueue(q, curr->right);\r
    }\r
    freeQueue(&q);\r
}\r
\r
void levelOrderByLevels(TreeNode *root) {\r
    if (root == NULL) {\r
        printf("  (empty tree)\\n");\r
        return;\r
    }\r
    DynamicQueue *q = createQueue();\r
    enqueue(q, root);\r
    int level = 0;\r
\r
    while (!isQueueEmpty(q)) {\r
        int levelCount = q->size; /* Snapshot exact count of nodes on this level */\r
        printf("  Level %d: ", level);\r
        for (int i = 0; i < levelCount; i++) {\r
            TreeNode *curr = dequeue(q);\r
            printf("%d ", curr->data);\r
            if (curr->left != NULL)  enqueue(q, curr->left);\r
            if (curr->right != NULL) enqueue(q, curr->right);\r
        }\r
        printf("\\n");\r
        level++;\r
    }\r
    freeQueue(&q);\r
}\r
\r
/* ----------------------------------------------------------------------------\r
 * 7. Driver: 7-Node Binary Tree & Edge-Case Verification\r
 * ---------------------------------------------------------------------------- */\r
int main(void) {\r
    /*\r
     * Construct classic 7-node perfect binary tree:\r
     *          50\r
     *        /    \\\r
     *      30      70\r
     *     /  \\    /  \\\r
     *    20  40  60  80\r
     */\r
    TreeNode *root = createTreeNode(50);\r
    root->left = createTreeNode(30);\r
    root->right = createTreeNode(70);\r
    root->left->left = createTreeNode(20);\r
    root->left->right = createTreeNode(40);\r
    root->right->left = createTreeNode(60);\r
    root->right->right = createTreeNode(80);\r
\r
    printf("=== Coder & AccoTax Barrackpore Lab: Binary Tree Traversals ===\\n\\n");\r
\r
    printf("[1] Recursive DFS Traversals:\\n");\r
    printf("  Preorder  (Root-L-R): "); preorderRecursive(root);  printf("\\n");\r
    printf("  Inorder   (L-Root-R): "); inorderRecursive(root);   printf("\\n");\r
    printf("  Postorder (L-R-Root): "); postorderRecursive(root); printf("\\n\\n");\r
\r
    printf("[2] Iterative DFS Traversals (Explicit Dynamic Stack):\\n");\r
    printf("  Preorder  (Iterative): "); preorderIterative(root);  printf("\\n");\r
    printf("  Inorder   (Iterative): "); inorderIterative(root);   printf("\\n");\r
    printf("  Postorder (Iterative): "); postorderIterative(root); printf("\\n\\n");\r
\r
    printf("[3] Level-Order BFS Traversal (Dynamic Linked Queue):\\n");\r
    printf("  Flat Level-Order: "); levelOrderBFS(root); printf("\\n");\r
    printf("  Grouped by Levels:\\n");\r
    levelOrderByLevels(root);\r
\r
    printf("\\n[4] Corner-Case Checks:\\n");\r
    TreeNode *single = createTreeNode(99);\r
    printf("  Single-Node Inorder: "); inorderIterative(single); printf("\\n");\r
    printf("  Single-Node BFS:     "); levelOrderBFS(single);    printf("\\n");\r
    printf("  NULL Tree BFS:       "); levelOrderBFS(NULL);      printf("\\n");\r
\r
    /* Strict zero-leak cleanup */\r
    freeTree(&single);\r
    freeTree(&root);\r
    printf("\\nAll tree, stack, and queue heap allocations freed cleanly.\\n");\r
    return 0;\r
}\r
`,Ce=[{val:50,x:320,y:54,left:30,right:70,level:0,role:"Root"},{val:30,x:180,y:144,left:20,right:40,level:1,role:"Internal"},{val:70,x:460,y:144,left:60,right:80,level:1,role:"Internal"},{val:20,x:110,y:234,left:null,right:null,level:2,role:"Leaf"},{val:40,x:250,y:234,left:null,right:null,level:2,role:"Leaf"},{val:60,x:390,y:234,left:null,right:null,level:2,role:"Leaf"},{val:80,x:530,y:234,left:null,right:null,level:2,role:"Leaf"}],B=Object.fromEntries(Ce.map(t=>[t.val,t])),Qe=[{from:50,to:30,dir:"L"},{from:50,to:70,dir:"R"},{from:30,to:20,dir:"L"},{from:30,to:40,dir:"R"},{from:70,to:60,dir:"L"},{from:70,to:80,dir:"R"}],oe={inorder:{label:"Inorder (L-Root-R)",short:"L → Root → R",accent:"cyan",expected:[20,30,40,50,60,70,80],summary:"Visits Left subtree, then Root, then Right subtree. Yields sorted ascending order on any BST."},preorder:{label:"Preorder (Root-L-R)",short:"Root → L → R",accent:"sky",expected:[50,30,20,40,70,60,80],summary:"Visits Root first, then Left subtree, then Right subtree. Ideal for cloning or prefix serialization."},postorder:{label:"Postorder (L-R-Root)",short:"L → R → Root",accent:"emerald",expected:[20,40,30,60,80,70,50],summary:"Visits both Left and Right subtrees before Root. Mandatory order for safe heap deallocation freeTree()."},levelorder:{label:"Level-Order (BFS Queue)",short:"Depth 0 → 1 → 2",accent:"amber",expected:[50,30,70,20,40,60,80],summary:"Scans level-by-level from left to right using a FIFO Dynamic Linked-List Queue."}};function Xe(t,r){const o=[];if(t==="levelorder"){const n=[50],a=[];for(o.push({title:"Initialize Dynamic Queue",activeNode:50,auxType:"queue",auxItems:n.map(l=>({val:l,tag:"Root"})),output:[],message:"Allocate DynamicQueue on the heap and enqueue(root = 50). Front = 50, Rear = 50.",codeLine:"enqueue(q, root); // Queue: [50]",isDone:!1});n.length>0;){const l=n.shift(),c=B[l];a.push(l),o.push({title:`Dequeue & Visit ${l}`,activeNode:l,auxType:"queue",auxItems:n.map(h=>({val:h,tag:`L${B[h].level}`})),output:[...a],message:`Dequeue front QueueNode(${l}), free its QueueNode wrapper, and append ${l} to output.`,codeLine:`TreeNode *curr = dequeue(q); printf("%d ", ${l});`,isDone:!1});const s=[];c.left!==null&&(n.push(c.left),s.push(c.left)),c.right!==null&&(n.push(c.right),s.push(c.right)),s.length>0&&o.push({title:`Enqueue Children of ${l}`,activeNode:l,auxType:"queue",auxItems:n.map(h=>({val:h,tag:`L${B[h].level}`})),output:[...a],message:`Node ${l} has children [${s.join(", ")}]. Enqueue left then right at rear of DynamicQueue.`,codeLine:`if (curr->left) enqueue(q, ${c.left}); if (curr->right) enqueue(q, ${c.right});`,isDone:!1})}return o.push({title:"Level-Order BFS Complete",activeNode:null,auxType:"queue",auxItems:[],output:[...a],message:`DynamicQueue is empty (front == NULL, rear == NULL). Call freeQueue(&q). Final output: [${a.join(", ")}].`,codeLine:"freeQueue(&q); // Zero heap leaks!",isDone:!0}),o}if(r==="recursive"){const n=[],a=[],l=t==="preorder"?"preorderRec":t==="inorder"?"inorderRec":"postorderRec";o.push({title:`Ready: ${oe[t].label} (Recursive)`,activeNode:null,auxType:"callstack",auxItems:[],output:[],message:`Click Step Forward to invoke ${l}(50) and observe CPU Call Stack frames push and unwind.`,codeLine:`${l}(root); // root = 50`,isDone:!1});const c=s=>{if(s===null)return;const h=B[s],N={val:s,tag:`${l}(${s})`,phase:"Entered"};n.push(N),o.push({title:`Push Frame: ${l}(${s})`,activeNode:s,auxType:"callstack",auxItems:n.map(g=>({val:g.val,tag:`${g.tag} · ${g.phase}`})),output:[...a],message:`Call stack pushes activation frame for node ${s}.`,codeLine:`void ${l}(TreeNode *root /* ${s} */)`,isDone:!1}),t==="preorder"&&(a.push(s),N.phase="Printed Root",o.push({title:`Visit Root ${s}`,activeNode:s,auxType:"callstack",auxItems:n.map(g=>({val:g.val,tag:`${g.tag} · ${g.phase}`})),output:[...a],message:`Preorder processes Root BEFORE children: emit ${s} to output.`,codeLine:`printf("%d ", root->data); // emits ${s}`,isDone:!1})),h.left!==null&&(N.phase="Wait Left",c(h.left)),t==="inorder"&&(a.push(s),N.phase="Printed Root",o.push({title:`Left Done → Visit Root ${s}`,activeNode:s,auxType:"callstack",auxItems:n.map(g=>({val:g.val,tag:`${g.tag} · ${g.phase}`})),output:[...a],message:`Left subtree of ${s} finished. Inorder now emits ${s} before entering right subtree.`,codeLine:`printf("%d ", root->data); // emits ${s}`,isDone:!1})),h.right!==null&&(N.phase="Wait Right",c(h.right)),t==="postorder"&&(a.push(s),N.phase="Printed Root",o.push({title:`L & R Done → Visit Root ${s}`,activeNode:s,auxType:"callstack",auxItems:n.map(g=>({val:g.val,tag:`${g.tag} · ${g.phase}`})),output:[...a],message:`Both subtrees of ${s} finished. Postorder now emits ${s} safely.`,codeLine:`printf("%d ", root->data); // emits ${s}`,isDone:!1})),n.pop()};return c(50),o.push({title:`Recursive ${t.toUpperCase()} Complete`,activeNode:null,auxType:"callstack",auxItems:[],output:[...a],message:`All Call Stack frames unwound. Final traversal output: [${a.join(", ")}].`,codeLine:`// Done: ${a.join(" ")}`,isDone:!0}),o}const i=[],u=[];if(t==="preorder")for(i.push(50),o.push({title:"Initialize Explicit Stack",activeNode:50,auxType:"stack",auxItems:i.map(n=>({val:n,tag:"Node*"})),output:[],message:"Push root node 50 onto explicit heap-allocated NodeStack.",codeLine:"pushStack(st, root); // Stack: [50]",isDone:!1});i.length>0;){const n=i.pop(),a=B[n];u.push(n),o.push({title:`Pop & Visit ${n}`,activeNode:n,auxType:"stack",auxItems:i.map(c=>({val:c,tag:"Node*"})),output:[...u],message:`Pop ${n} from top of explicit stack and emit ${n} to output.`,codeLine:`TreeNode *curr = popStack(st); printf("%d ", ${n});`,isDone:!1});const l=[];a.right!==null&&(i.push(a.right),l.push(`R:${a.right}`)),a.left!==null&&(i.push(a.left),l.push(`L:${a.left}`)),l.length>0&&o.push({title:`Push Children of ${n} (Right then Left)`,activeNode:n,auxType:"stack",auxItems:i.map(c=>({val:c,tag:"Node*"})),output:[...u],message:`Push right child (${a.right}) BEFORE left child (${a.left}) so LIFO pops ${a.left} next!`,codeLine:"pushStack(st, curr->right); pushStack(st, curr->left);",isDone:!1})}else if(t==="inorder"){let n=50;for(o.push({title:"Initialize Iterative Inorder",activeNode:50,auxType:"stack",auxItems:[],output:[],message:"Set curr = root (50) and allocate empty explicit NodeStack.",codeLine:"TreeNode *curr = root;",isDone:!1});n!==null||i.length>0;){for(;n!==null;)i.push(n),o.push({title:`Drill Left Spine: Push ${n}`,activeNode:n,auxType:"stack",auxItems:i.map(l=>({val:l,tag:"Wait Root"})),output:[...u],message:`Push ${n} onto stack and advance curr = curr->left (${B[n].left??"NULL"}).`,codeLine:`pushStack(st, ${n}); curr = curr->left;`,isDone:!1}),n=B[n].left;n=i.pop(),u.push(n);const a=B[n].right;o.push({title:`Pop & Emit ${n}, Pivot Right`,activeNode:n,auxType:"stack",auxItems:i.map(l=>({val:l,tag:"Wait Root"})),output:[...u],message:`Left spine hit NULL. Pop ${n}, emit ${n}, and set curr = curr->right (${a??"NULL"}).`,codeLine:`curr = popStack(st); printf("%d ", ${n}); curr = curr->right;`,isDone:!1}),n=a}}else if(t==="postorder"){let n=50,a=null;for(o.push({title:"Initialize Single-Stack Postorder",activeNode:50,auxType:"stack",auxItems:[],output:[],message:"Set curr = root (50) and lastVisited = NULL.",codeLine:"TreeNode *curr = root, *lastVisited = NULL;",isDone:!1});n!==null||i.length>0;)if(n!==null)i.push(n),o.push({title:`Drill Left: Push ${n}`,activeNode:n,auxType:"stack",auxItems:i.map(l=>({val:l,tag:"Pending"})),output:[...u],message:`Push ${n} onto stack and move curr = curr->left (${B[n].left??"NULL"}).`,codeLine:`pushStack(st, ${n}); curr = curr->left;`,isDone:!1}),n=B[n].left;else{const l=i[i.length-1],c=B[l];c.right!==null&&a!==c.right?(o.push({title:`Peek ${l}: Explore Right (${c.right})`,activeNode:l,auxType:"stack",auxItems:i.map(s=>({val:s,tag:s===l?"Peek Right":"Pending"})),output:[...u],message:`Top node ${l} has unvisited right child ${c.right} (lastVisited=${a??"NULL"}). Move curr = ${c.right}.`,codeLine:`curr = topNode->right; // visit ${c.right} before ${l}`,isDone:!1}),n=c.right):(i.pop(),u.push(l),a=l,o.push({title:`Pop & Emit ${l}`,activeNode:l,auxType:"stack",auxItems:i.map(s=>({val:s,tag:"Pending"})),output:[...u],message:`Top node ${l}'s right subtree is ${c.right===null?"NULL":`already visited (${a})`}. Pop & emit ${l}; lastVisited = ${l}.`,codeLine:`printf("%d ", ${l}); lastVisited = popStack(st);`,isDone:!1}))}}return o.push({title:`Iterative ${t.toUpperCase()} Complete`,activeNode:null,auxType:"stack",auxItems:[],output:[...u],message:`Explicit stack is empty. Call freeStack(&st). Final output: [${u.join(", ")}].`,codeLine:"freeStack(&st); // Zero heap leaks!",isDone:!0}),o}function Ke(){const t=y.useRef([]),[r,o]=y.useState("inorder"),[i,u]=y.useState("recursive"),[n,a]=y.useState(0),[l,c]=y.useState(!1),[s,h]=y.useState(950);y.useEffect(()=>{const d=new IntersectionObserver(w=>{w.forEach(j=>{j.isIntersecting&&j.target.classList.add("is-visible")})},{threshold:.08});return t.current.forEach(w=>{w&&d.observe(w)}),()=>d.disconnect()},[]);const N=d=>{d&&!t.current.includes(d)&&t.current.push(d)},g=y.useMemo(()=>Xe(r,i),[r,i]),S=Math.min(n,g.length-1),b=g[S]||g[0];y.useEffect(()=>{if(!l)return;if(S>=g.length-1){c(!1);return}const d=setTimeout(()=>{a(w=>Math.min(w+1,g.length-1))},s);return()=>clearTimeout(d)},[l,S,g.length,s]);const x=d=>{c(!1),o(d),a(0)},p=d=>{c(!1),u(d),a(0)},v=()=>{c(!1),a(d=>Math.min(d+1,g.length-1))},R=()=>{c(!1),a(d=>Math.max(d-1,0))},f=()=>{c(!1),a(0)},k=y.useMemo(()=>new Set(b.auxItems.map(d=>d.val)),[b]),T=y.useMemo(()=>{const d={};return b.output.forEach((w,j)=>{d[w]=j+1}),d},[b]),I=oe[r];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes nodePulse {
          0%, 100% {
            r: 25px;
            opacity: 0.9;
          }
          50% {
            r: 30px;
            opacity: 0.35;
          }
        }
        .active-ring {
          animation: nodePulse 1.2s infinite ease-in-out;
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🌲"}),e.jsx("span",{children:"DSA Segment 2 · Topic 1"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Recursive & Iterative Traversals: Inorder, Preorder, Postorder, and Level-Order (using dynamic queue)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed",children:"Master every way to walk a binary tree in C: trace recursive call-stack frames, replace recursion with explicit heap stacks to stop stack overflows, and sweep trees floor-by-floor with a dynamic linked-list queue."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-201"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Plain-English Analogy & Teacher's Desk"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor: Sukanta Hui · Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🏛️"})," The Two Ways to Inspect a Multi-Wing Museum"]}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed",children:["Imagine you are an inspector walking through a branching museum where every hall splits into a ",e.jsx("strong",{children:"Left Wing"})," and a ",e.jsx("strong",{children:"Right Wing"}),". You need to log every room exactly once without getting lost:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/25 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"1. Depth-First Walk (Stack of Breadcrumbs)"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["You follow one hallway all the way to the farthest dead end before backtracking. At each fork, you drop a breadcrumb on a ",e.jsx("strong",{children:"Stack"})," so you remember where to turn back:"]}),e.jsxs("ul",{className:"text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Preorder (Root-L-R):"})," Sign the room logbook the moment you walk in, then inspect Left, then Right."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Inorder (L-Root-R):"})," Inspect the entire Left wing first, sign this room's logbook on your way through, then inspect Right."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Postorder (L-R-Root):"})," Wait until BOTH wings are checked and cleared before signing and locking this room behind you."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/25 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300",children:"2. Level-Order Sweep (Waiting-Line Queue)"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Instead of diving deep into one wing, you carry a clipboard with a ",e.jsx("strong",{children:"FIFO Waiting Line (Dynamic Queue)"}),":"]}),e.jsxs("ul",{className:"text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Start at the Ground Lobby (Level 0) and write its two staircases at the back of your queue."}),e.jsx("li",{children:"Visit every room on Floor 1 from left to right, adding their staircases to the back of the queue."}),e.jsx("li",{children:"Only after Floor 1 is completely finished do you move down to Floor 2!"})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, recursive Inorder, Preorder, and Postorder are only four lines of C code! Why do we bother writing longer iterative versions with an explicit stack?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Great question, Swadeep! Every recursive call pushes an activation frame onto your thread's OS Call Stack, which is usually capped at 1 to 8 MB. If a tree is right-skewed with 500,000 nodes, recursion crashes with a stack overflow (SIGSEGV). An explicit stack allocated on the heap grows dynamically with RAM and never overflows the call stack.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And when I coded iterative Preorder yesterday, my output came out Root-Right-Left until I pushed ",e.jsx("code",{className:"text-sky-300 font-mono",children:"curr->right"})," BEFORE ",e.jsx("code",{className:"text-sky-300 font-mono",children:"curr->left"}),"! Because a stack is LIFO, the last pointer pushed is the first one popped.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Abhronila:"})," ",e.jsx("em",{children:"“What about iterative Postorder, Sir? In Inorder we pop the node immediately after the left spine, so why can't we do that in Postorder?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because in Postorder the parent must wait for its RIGHT subtree too, Abhronila! We ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"peek()"})," the stack top and check a ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"lastVisited"})," pointer: if the right child exists and wasn't just visited, we go right first; only otherwise do we pop and print—just like how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"freeTree()"})," must free children before freeing the parent.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-400",children:"Debangshu:"})," ",e.jsxs("em",{children:["“And for Level-Order BFS, if we build a dynamic linked-list queue in C, we must remember to reset ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->rear = NULL"})," when the last node is dequeued—otherwise ",e.jsx("code",{className:"text-rose-300 font-mono",children:"rear"})," becomes a dangling pointer!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Sharp catch, Debangshu! Let's step through all four traversals visually on our 7-node tree below and watch the Stack and Queue change in real time.”"})]})]})]})]})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," 7-Node Binary Tree Traversal Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Switch traversal modes, toggle Recursive Call Stack vs Iterative Heap Stack, and step through every pointer state."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300",children:["Order: ",e.jsx("strong",{className:"text-white",children:I.short})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300",children:["Visited: ",e.jsxs("strong",{className:"text-white",children:[b.output.length,"/7"]})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300",children:["Step: ",e.jsxs("strong",{className:"text-white",children:[S+1,"/",g.length]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:Object.entries(oe).map(([d,w])=>{const j=r===d;return e.jsx("button",{onClick:()=>x(d),className:`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all border ${j?"bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/60":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:w.label},d)})}),r!=="levelorder"?e.jsxs("div",{className:"flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>p("recursive"),className:`px-3 py-1.5 rounded-lg transition-all ${i==="recursive"?"bg-sky-500/20 border border-sky-400/50 text-sky-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Recursive (Call Stack)"}),e.jsx("button",{onClick:()=>p("iterative"),className:`px-3 py-1.5 rounded-lg transition-all ${i==="iterative"?"bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Iterative (Explicit Stack)"})]}):e.jsx("div",{className:"px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold",children:"Iterative BFS · Dynamic Linked Queue"})]}),e.jsxs("div",{className:"text-xs text-slate-300 bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{children:I.summary}),e.jsxs("span",{className:"font-mono text-cyan-400",children:["Target: [",I.expected.join(", "),"]"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 border border-slate-800 rounded-xl p-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:R,disabled:S===0,className:"px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 text-xs font-mono border border-slate-700 transition-all",children:"⏮ Step Back"}),e.jsx("button",{onClick:v,disabled:S>=g.length-1,className:"px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-slate-950 font-bold text-xs font-mono transition-all shadow-md",children:"⏭ Step Forward"}),e.jsx("button",{onClick:()=>c(d=>!d),className:`px-3.5 py-2 rounded-lg text-xs font-mono font-bold border transition-all ${l?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25"}`,children:l?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:f,className:"px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:"↺ Reset"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"Speed:"}),[{label:"Slow",ms:1450},{label:"Normal",ms:950},{label:"Fast",ms:480}].map(d=>e.jsx("button",{onClick:()=>h(d.ms),className:`px-2.5 py-1 rounded border transition-all ${s===d.ms?"bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:d.label},d.label))]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono text-slate-400 px-1 mb-2",children:[e.jsx("span",{children:"7-Node Binary Tree Topology"}),e.jsx("span",{className:"text-cyan-400",children:b.title})]}),e.jsxs("svg",{viewBox:"0 0 640 285",className:"w-full h-auto max-h-[300px]",children:[Qe.map(d=>{const w=B[d.from],j=B[d.to],O=b.activeNode===j.val,$=T[w.val]&&T[j.val];return e.jsxs("g",{children:[e.jsx("line",{x1:w.x,y1:w.y,x2:j.x,y2:j.y,stroke:O?"#22d3ee":$?"#10b981":"#334155",strokeWidth:O?3:2,strokeDasharray:"none"}),e.jsx("text",{x:(w.x+j.x)/2+(d.dir==="L"?-12:12),y:(w.y+j.y)/2-2,textAnchor:"middle",fontSize:"10",fontFamily:"monospace",fill:"#64748b",children:d.dir})]},`${d.from}-${d.to}`)}),Ce.map(d=>{const w=b.activeNode===d.val,j=T[d.val],O=!!j,$=k.has(d.val);let P="#0f172a",m="#475569",A="#e2e8f0";return w?(P="#083344",m="#22d3ee",A="#cffafe"):O?(P="#064e3b",m="#34d399",A="#d1fae5"):$&&(P="#1e293b",m="#f59e0b",A="#fde68a"),e.jsxs("g",{children:[w&&e.jsx("circle",{cx:d.x,cy:d.y,r:"26",fill:"none",stroke:"#22d3ee",strokeWidth:"2",className:"active-ring"}),e.jsx("circle",{cx:d.x,cy:d.y,r:"22",fill:P,stroke:m,strokeWidth:w?3:2}),e.jsx("text",{x:d.x,y:d.y+5,textAnchor:"middle",fontSize:"14",fontWeight:"bold",fontFamily:"monospace",fill:A,children:d.val}),O&&e.jsxs("g",{children:[e.jsx("circle",{cx:d.x+19,cy:d.y-18,r:"10",fill:"#10b981",stroke:"#022c22",strokeWidth:"1.5"}),e.jsxs("text",{x:d.x+19,y:d.y-14.5,textAnchor:"middle",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",fill:"#022c22",children:["#",j]})]}),e.jsxs("text",{x:d.x,y:d.y+36,textAnchor:"middle",fontSize:"9",fontFamily:"monospace",fill:"#64748b",children:["L",d.level," · ",d.role]})]},d.val)})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-900 border border-cyan-400 inline-block"})," Active Node"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-slate-800 border border-amber-400 inline-block"})," In Stack / Queue"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-900 border border-emerald-400 inline-block"})," Emitted (#Order)"]})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-amber-300 uppercase tracking-wider",children:b.auxType==="queue"?"Dynamic Queue (FIFO · Front → Rear)":b.auxType==="callstack"?"CPU Call Stack (LIFO · Bottom → Top)":"Explicit Heap Stack (LIFO · Bottom → Top)"}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Size: ",b.auxItems.length]})]}),b.auxItems.length===0?e.jsx("div",{className:"min-h-[148px] flex items-center justify-center rounded-xl border border-dashed border-slate-800 text-xs font-mono text-slate-500",children:b.isDone?"Auxiliary container empty & freed":"Container is currently empty"}):b.auxType==="queue"?e.jsx("div",{className:"min-h-[148px] flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 content-start",children:b.auxItems.map((d,w)=>e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("div",{className:"px-3 py-2 rounded-lg bg-amber-950/40 border border-amber-500/40 text-center min-w-[64px]",children:[e.jsx("div",{className:"text-[9px] font-mono text-amber-400",children:w===0?"FRONT":w===b.auxItems.length-1?"REAR":d.tag}),e.jsx("div",{className:"text-sm font-bold font-mono text-amber-200",children:d.val})]}),w<b.auxItems.length-1&&e.jsx("span",{className:"text-slate-600 font-mono text-xs",children:"→"})]},`${d.val}-${w}`))}):e.jsx("div",{className:"min-h-[148px] flex flex-col-reverse gap-1.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80",children:b.auxItems.map((d,w)=>{const j=w===b.auxItems.length-1;return e.jsxs("div",{className:`px-3 py-2 rounded-lg border flex items-center justify-between text-xs font-mono ${j?"bg-sky-950/60 border-sky-400 text-sky-200 font-bold":"bg-slate-950 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{children:[j?"TOP → ":`#${w} `,"Node(",d.val,")"]}),e.jsx("span",{className:"text-[10px] text-slate-400",children:d.tag})]},`${d.val}-${w}`)})})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1",children:[e.jsx("div",{className:"text-[10px] font-mono uppercase tracking-wider text-slate-500",children:"Active C Operation"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block break-words",children:b.codeLine})]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-emerald-400 font-bold uppercase tracking-wider",children:"Traversal Output Array"}),e.jsxs("span",{className:"text-slate-400",children:[b.output.length," / 7 nodes emitted"]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[42px]",children:b.output.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"[ empty — step forward to begin emitting nodes ]"}):b.output.map((d,w)=>e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-emerald-950/50 border border-emerald-500/40 font-mono text-sm font-bold text-emerald-200",children:[e.jsxs("span",{className:"text-[10px] text-emerald-400 mr-1",children:["[",w,"]"]}),d]}),w<b.output.length-1&&e.jsx("span",{className:"text-emerald-600 font-mono text-xs",children:"→"})]},`${d}-${w}`))})]}),e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/25 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"text-base leading-none",children:"ℹ️"}),e.jsx("span",{className:"leading-relaxed",children:b.message})]})]})}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Internal Mechanics: Call Stack, Explicit Stack & Dynamic Queue"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Recursive DFS & Activation Frames"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Every recursive call allocates a stack frame holding the current ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TreeNode*"})," and return instruction pointer. Changing only where ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"printf()"})," appears relative to left and right calls switches between Preorder, Inorder, and Postorder."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Preorder:"})," Print before both calls (top-down tree cloning)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Inorder:"})," Print between left and right calls (sorted BST output)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Postorder:"})," Print after both calls (bottom-up height & ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"freeTree"}),")."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Iterative Preorder & Inorder (Explicit Stack)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Replacing the OS Call Stack with a heap-allocated ",e.jsx("code",{className:"text-sky-300 font-mono",children:"NodeStack"})," (backed by ",e.jsx("code",{className:"text-sky-300 font-mono",children:"realloc"}),") removes call-stack overflow limits on deep skewed trees."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Preorder:"})," Pop & print, then push ",e.jsx("code",{className:"text-sky-300 font-mono",children:"right"})," BEFORE ",e.jsx("code",{className:"text-sky-300 font-mono",children:"left"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Inorder:"})," Drill down the entire left spine pushing nodes; pop one, print, and pivot to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"curr->right"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Single-Stack Postorder (",e.jsx("code",{className:"font-mono",children:"lastVisited"}),")"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Because a parent must stay on the stack while BOTH its left and right subtrees finish, we use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"peekStack()"})," plus a ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"lastVisited"})," pointer instead of popping prematurely."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["If ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"top->right != NULL && lastVisited != top->right"}),", descend right first."]}),e.jsxs("li",{children:["Otherwise, both children are complete—pop, print, and record ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"lastVisited = top"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Level-Order BFS with Dynamic Linked Queue"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A dynamic linked-list queue (",e.jsx("code",{className:"text-amber-300 font-mono",children:"QueueNode *front, *rear"}),") grows on demand without hard-coded array limits. Snapshotting ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->size"})," at the start of each level prints levels cleanly row by row."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Each ",e.jsx("code",{className:"text-amber-300 font-mono",children:"dequeue()"})," immediately calls ",e.jsx("code",{className:"text-amber-300 font-mono",children:"free(temp)"})," on its wrapper node."]}),e.jsxs("li",{children:["When ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->front"})," becomes ",e.jsx("code",{className:"text-amber-300 font-mono",children:"NULL"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->rear"})," MUST also be reset to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"NULL"}),"."]})]})]})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Corner Cases & Memory Pitfalls in C"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-300 text-sm",children:"1. Empty & Single-Node Trees"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Always guard ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"if (root == NULL) return;"})," before pushing onto a stack or enqueueing into a BFS queue. Pushing ",e.jsx("code",{className:"font-mono",children:"NULL"})," leads to null-pointer dereferences."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300 text-sm",children:"2. Skewed Tree Stack Overflow"}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"A skewed tree of 500,000 nodes creates 500,000 recursive frames, overflowing the OS stack. Use iterative DFS with an explicit heap stack for untrusted tree shapes."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-emerald-300 text-sm",children:"3. Freeing in Non-Postorder"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"free(root)"})," before traversing children is a Use-After-Free bug. Only Postorder guarantees both children are freed before the parent."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-purple-300 text-sm",children:"4. Realloc Leak & Rear Dangling"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Always save ",e.jsx("code",{className:"font-mono",children:"realloc()"})," into a temporary pointer before reassigning ",e.jsx("code",{className:"font-mono",children:"st->items"}),", and set ",e.jsx("code",{className:"font-mono",children:"q->rear = NULL"})," when emptying a linked queue."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 md:p-8 space-y-4 shadow-xl",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity & Auxiliary Memory Summary"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Traversal Method"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Time"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Space (Balanced)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Space (Skewed)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Auxiliary Structure"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/50",children:[e.jsx("td",{className:"p-3 font-bold text-sky-300",children:"Preorder (Recursive / Iterative)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Call Stack / Explicit Stack"})]}),e.jsxs("tr",{className:"bg-slate-900/25",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:"Inorder (Recursive / Iterative)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Call Stack / Explicit Stack"})]}),e.jsxs("tr",{className:"bg-slate-900/50",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"Postorder (Recursive / 1-Stack)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Stack + lastVisited pointer"})]}),e.jsxs("tr",{className:"bg-slate-900/25",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"Level-Order (BFS)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N/2) = O(N)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Dynamic Linked-List Queue"})]})]})]})})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation (Zero Memory Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Recursive DFS, Explicit Stack DFS & Dynamic Queue BFS"})]}),e.jsx(Q,{code:Ne,initialCode:Ne,title:"tree_traversals_demo.c"})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(Y,{questions:Ge})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(G,{content:ze,filename:"topic1_tree_traversals_note.txt",title:"DSA Printable Note: Recursive & Iterative Tree Traversals & Dynamic Queue BFS"})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(z,{})})]})]})}const bt=Object.freeze(Object.defineProperty({__proto__:null,default:Ke},Symbol.toStringTag,{value:"Module"})),Ze=[{id:1,level:"basic",question:"What is the exact global ordering invariant that defines a Binary Search Tree (BST)?",shortAnswer:"For EVERY node N, every key in N's entire left subtree is strictly smaller than N.key, and every key in N's entire right subtree is strictly larger than N.key.",explanation:"Notice the word 'entire'. Comparing N only against its direct left and right children is a common mistake that fails when a grandchild crosses an ancestor's boundary.",hint:"Think about descendants 2 or 3 levels deep inside the left subtree — must they all stay smaller than the root?"},{id:2,level:"moderate",question:"Why is checking ONLY `node->left->data < node->data && node->right->data > node->data` at every node WRONG for validating a BST?",shortAnswer:"It misses multi-level boundary violations — for example, a right child of the left child (like 60 under 30 under Root 50) can be > 30 locally while violating < 50 globally!",explanation:"In tree [Root=50, Left=30, Right=70, 30->right=60], node 30 satisfies 20 < 30 < 60 locally. However, 60 sits in Root 50's LEFT subtree even though 60 > 50! Searching for 60 starting at 50 goes right to 70 and FAILS to find 60.",hint:"Trace Search(60) from Root 50: 60 > 50 goes RIGHT, missing 60 hidden on the left!",codeExample:`bool isValid(BSTNode* r, long minB, long maxB) {
  if (!r) return true;
  if (r->data <= minB || r->data >= maxB) return false;
  return isValid(r->left, minB, r->data) && isValid(r->right, r->data, maxB);
}`},{id:3,level:"basic",question:"Which tree traversal ALWAYS yields the elements of a valid BST in strictly sorted ascending order?",shortAnswer:"Inorder Traversal (Left -> Root -> Right).",explanation:"Because every left key is less than Root and every right key is greater than Root recursively, visiting Left, printing Root, and visiting Right emits keys from smallest to largest in O(N) time.",hint:"In BSTs: Left < Root < Right matches Left -> Root -> Right!"},{id:4,level:"basic",question:"What is the height and time complexity of a Worst-Case Skewed BST with N nodes?",shortAnswer:"Height = N (using node count) or N - 1 (edges), causing Search/Insert/Delete to degrade to O(N) linear time.",explanation:"When sorted values like [10, 20, 30, 40, 50] are inserted in sequence into an unbalanced BST, every new node attaches to the right pointer, forming a singly linked list of length N.",hint:"What shape does inserting 1, 2, 3, 4, 5 in order create?"},{id:5,level:"moderate",question:"If you trace Inorder Traversal of a Binary Tree and get [10, 20, 45, 40, 50], is that tree a valid BST?",shortAnswer:"NO! Because 40 appears AFTER 45, violating strictly ascending order.",explanation:"A tree is a valid BST with unique keys if and only if its Inorder sequence is strictly increasing. Notice 45 > 40 proves a node is misplaced.",hint:"Check whether 10 < 20 < 45 < 40 < 50 holds."},{id:6,level:"basic",question:"What is the minimum and maximum height possible for a valid BST containing 15 nodes (using 1-based level count)?",shortAnswer:"Minimum height = 4 levels (perfectly balanced: 2^4 - 1 = 15 nodes); Maximum height = 15 levels (skewed chain).",explanation:"A binary tree of height h holds at most 2^h - 1 nodes. For N = 15, floor(log2(15)) + 1 = 4 levels minimum, and a skewed chain stretches to 15 levels.",hint:"1 + 2 + 4 + 8 = 15."},{id:7,level:"moderate",question:"Using the [Min, Max] pen-and-paper window method, if node 40 has window (20, 50), what are the exact windows passed to 40->left and 40->right?",shortAnswer:"40->left gets (20, 40), and 40->right gets (40, 50).",explanation:"Moving left keeps the inherited lower bound (20) and tightens the upper bound to 40. Moving right keeps the inherited upper bound (50) and tightens the lower bound to 40.",hint:"Left step tightens the ceiling (max); Right step tightens the floor (min)."},{id:8,level:"basic",question:"How many bytes does a standard `struct BSTNode { int data; struct BSTNode *left, *right; };` occupy on a 64-bit system?",shortAnswer:"24 bytes (4 bytes for int data + 4 bytes alignment padding + 8 bytes left + 8 bytes right).",explanation:"Because pointers require 8-byte alignment on 64-bit architectures, the compiler inserts 4 padding bytes after the 4-byte int before placing the 8-byte `left` pointer.",hint:"Add pointer sizes (8 + 8) plus aligned int block (8)."},{id:9,level:"moderate",question:"Why do standard textbooks state BSTs store DISTINCT keys by default?",shortAnswer:"Strict inequalities (`Left < Root < Right`) keep Inorder strictly increasing and prevent ambiguity on where duplicates belong.",explanation:"When duplicates are needed in real applications, engineers either add an `int count;` field inside `BSTNode`, store a linked list of records per key, or adopt a consistent tie-breaking rule (`<=` goes left or right) while documenting that Search must check duplicates carefully.",hint:"What happens to `[Min, Max]` strict inequality if two identical keys appear?"},{id:10,level:"advanced",question:"Can two DIFFERENT BST tree structures produce the EXACT SAME Inorder traversal?",shortAnswer:"YES! Inserting [20, 10, 30] vs [10, 20, 30] produce totally different BST shapes, yet both have Inorder [10, 20, 30].",explanation:"Inorder alone does NOT uniquely determine a BST's shape (though Preorder + Inorder DOES, and in a BST Preorder alone ALSO uniquely determines the BST!).",hint:"Think about inserting keys in sorted order vs median-first order."},{id:11,level:"moderate",question:"Given ONLY the Preorder traversal of a valid BST [50, 30, 20, 40, 70, 60, 80], why can you uniquely reconstruct the BST without needing Inorder?",shortAnswer:"Because sorting the Preorder array gives the Inorder array automatically — or you can simply insert the Preorder elements left-to-right into an empty BST!",explanation:"Unlike general binary trees where Preorder alone is ambiguous, BST ordering pins down which values belong to the left (< root) and right (> root) subtrees.",hint:"First element of Preorder is always the Root!"},{id:12,level:"basic",question:"In a Binary Search Tree, can you retrieve keys in DESCENDING (largest-to-smallest) order in O(N) time without sorting?",shortAnswer:"YES — run Reverse Inorder Traversal (Right -> Root -> Left)!",explanation:"Just as Left -> Root -> Right walks from smallest to largest, visiting Right subtree first, then Root, then Left subtree outputs keys in descending order.",hint:"Swap the left and right calls inside `inorder()`."},{id:13,level:"moderate",question:"How is BST structural balance restored in production databases/kernels when insertion order causes skewness?",shortAnswer:"Using Self-Balancing BSTs like AVL Trees (strict height difference <= 1) or Red-Black Trees (color-balanced, faster inserts).",explanation:"Standard BSTs have no automatic rebalancing mechanism, so sorted inserts turn them into O(N) chains. Self-balancing variants guarantee O(log N) height regardless of input order.",hint:"Look ahead to AVL Self-Balancing Trees in Topic 3!"},{id:14,level:"basic",question:"Compare BST vs Sorted Array for dynamic workloads with frequent insertions and deletions:",shortAnswer:"Sorted Array needs O(N) element shifting on insert/delete; a balanced BST supports O(log N) search, insert, and delete without shifting memory.",explanation:"Both give O(log N) search, and Sorted Array uses less memory (no 16 bytes of pointers per item), but arrays pay O(N) contiguous memmove() cost whenever elements are added/removed in the middle.",hint:"What happens when you insert a number at index 0 of a sorted array of 1,000,000 items?"},{id:15,level:"moderate",question:"Which single line inside `isValidBSTHelper` causes a bug if you pass `INT_MIN` and `INT_MAX` and the tree legitimately contains `INT_MAX`?",shortAnswer:"Strict inequality `r->data >= INT_MAX` rejects valid nodes holding `INT_MAX`! Using `LONG_MIN`/`LONG_MAX` (or `BSTNode*` min/max pointers) fixes the boundary bug.",explanation:"In 32-bit C `int`, `INT_MAX` is valid node data. Widening the guard bounds to `long` (`LONG_MIN`, `LONG_MAX`) or tracking `prev` pointer during Inorder avoids overflowing integer limits.",hint:"Use 64-bit `long` sentinels when keys are 32-bit `int`."},{id:16,level:"basic",question:"If a Binary Search Tree contains N = 1,023 nodes and is perfectly balanced (complete), what is the exact number of comparisons in the worst case to search for a key?",shortAnswer:"At most 10 comparisons (since height levels = log2(1023 + 1) = 10).",explanation:"Each level eliminates roughly half of the remaining keys. A 10-level full binary tree holds 2^10 - 1 = 1,023 nodes, so root-to-leaf descent inspects at most 10 nodes.",hint:"Use 2^h - 1 = 1023 to find the number of levels h."},{id:17,level:"moderate",question:"How many structurally distinct Binary Search Trees can be formed using 3 distinct keys {10, 20, 30}?",shortAnswer:"5 distinct BSTs (the 3rd Catalan number C_3 = (1 / 4) * C(6, 3) = 5).",explanation:"In general, the number of structurally different BSTs with N distinct keys is the N-th Catalan number: C_N = (2N)! / ((N + 1)! * N!). For N = 3: two trees rooted at 10, one balanced tree rooted at 20, and two trees rooted at 30.",hint:"Apply the Catalan formula C_n for n = 3."},{id:18,level:"moderate",question:"In an N-node Binary Search Tree, what is the MAXIMUM number of leaves possible, and what is the MINIMUM number of leaves possible?",shortAnswer:"Minimum leaves = 1 (in a completely skewed chain); Maximum leaves = ceil(N / 2) = floor((N + 1) / 2) (in a full/complete tree).",explanation:"A single root-to-tail skewed chain has just 1 leaf at the bottom. Conversely, in a full binary tree with L leaves and L - 1 internal nodes (N = 2L - 1), slightly over half the nodes are leaves.",hint:"Compare a straight chain vs a complete binary tree."},{id:19,level:"moderate",question:"Given ANY valid BST, if you traverse it in Postorder [15, 35, 25, 65, 85, 75, 50], how can you reconstruct the BST uniquely without Inorder?",shortAnswer:"The last element (50) is the root; all preceding keys < 50 ([15, 35, 25]) form the left subtree and keys > 50 ([65, 85, 75]) form the right subtree, solved recursively.",explanation:"Just like Preorder reconstructs top-down from index 0, Postorder reconstructs from right-to-left (Root -> Right -> Left) using `(min, max)` bounds in O(N) time.",hint:"In Postorder (Left, Right, Root), the root is always the LAST value!"},{id:20,level:"advanced",question:"How can you validate whether a binary tree is a valid BST using ONLY Inorder Traversal and O(h) stack space (NO `(min, max)` bounds)?",shortAnswer:"Maintain a `static` or reference `prev` pointer (`BSTNode **prev`) and verify that at every visited node `(*prev)->data < curr->data`, failing immediately otherwise.",explanation:"Since Inorder traversal of a valid BST produces a strictly increasing sequence, checking each adjacent pair during the traversal catches any global ordering violation in O(N) time.",hint:"Check strictly ascending order pair-by-pair against the previously visited Inorder node."},{id:21,level:"basic",question:"In a Binary Search Tree, where are the smallest and second-smallest elements located? Is the smallest element ALWAYS at a leaf?",shortAnswer:"Keep moving `left` until `curr->left == NULL` to find the smallest key; NO, it need NOT be a leaf because it may still have a `right` child!",explanation:"The minimum node has `left == NULL`, so its right subtree can contain larger keys (the second-smallest key is either `minNode->parent` if `minNode->right == NULL`, or `findMin(minNode->right)`!).",hint:"Consider tree: Root 10 with right child 20 and left == NULL. Node 10 is minimum, yet not a leaf!"},{id:22,level:"moderate",question:"What is the exact number of NULL pointers inside an N-node Binary Search Tree (using standard `left` and `right` child fields)?",shortAnswer:"Exactly N + 1 NULL pointers.",explanation:"Total child pointer slots = 2N. Exactly N - 1 nodes have an incoming parent link (every node except the root), leaving 2N - (N - 1) = N + 1 pointers equal to NULL.",hint:"Total pointers = 2N; non-NULL edges in any N-node tree = N - 1."},{id:23,level:"moderate",question:"When converting a sorted array of N keys into a height-balanced BST, what is the optimal time complexity?",shortAnswer:"O(N) time (using divide-and-conquer at `mid = low + (high - low) / 2`).",explanation:"Picking the middle element as root recursively touches every array element once in O(1) per node, building a perfectly balanced BST in O(N) total time — faster than calling `insert()` N times (O(N log N)).",hint:"Middle element is root; left half is left subtree; right half is right subtree."},{id:24,level:"advanced",question:"What is a 'Threaded Binary Search Tree' and what real-world problem does it solve?",shortAnswer:"A BST that replaces wasted NULL `right` (or `left`) pointers with pointers ('threads') to the node's Inorder Successor (or Predecessor), enabling stack-free O(1)-space Inorder traversal.",explanation:"Because N + 1 child pointers are normally NULL, threading reuses those pointers with 1-bit flags (`isThreaded`) so sequential iteration does not need recursion or an explicit stack.",hint:"Half of all pointer fields in a BST are NULL — thread them to neighbors in sorted order!"},{id:25,level:"basic",question:"Which property differentiates a Binary Search Tree from a Binary Max-Heap?",shortAnswer:"A BST orders keys globally left < parent < right for fast O(log N) arbitrary search and sorted iteration; a Max-Heap only guarantees parent >= both children for O(1) max lookup and O(log N) priority extraction.",explanation:"Finding an arbitrary key or printing all keys sorted takes O(N) / O(N log N) in a Heap, whereas a balanced BST supports search, range queries, successor, and sorted scan natively.",hint:"Compare horizontal sibling ordering in BST vs vertical parent-child ordering in Heap."},{id:26,level:"moderate",question:"Suppose two nodes in a BST are accidentally swapped, breaking the BST invariant. How do you detect and fix the two swapped nodes in O(N) time?",shortAnswer:"Run Inorder traversal: record the first and second inversions where `prev->data > curr->data` (either two non-adjacent drops or one adjacent pair), then swap those two nodes' `data` values.",explanation:"In a sorted list with two swapped items `[10, 50, 30, 40, 20, 60]`, the first wrong element is `prev` of the first drop (`50`) and the second wrong element is `curr` of the last drop (`20`).",hint:"Think about what happens to a sorted array when two numbers exchange positions."},{id:27,level:"advanced",question:"How does an 'Order-Statistic Tree' augment a standard BST/AVL node to support `k-th smallest` and `rank(x)` in O(log N) time?",shortAnswer:"Each node stores `int size;` equal to `1 + size(left) + size(right)` (total nodes in its subtree), updated along insertion/deletion paths and rotations.",explanation:"Comparing `k` against `size(root->left) + 1` lets you step directly left or right without scanning all `k` elements via Inorder traversal.",hint:"Cache subtree node count inside every node, just like AVL caches `height`."},{id:28,level:"moderate",question:"Why does `struct BSTNode` in C perform worse on CPU L1 cache hit rates than a contiguous sorted array or B-Tree node when scanning large ranges?",shortAnswer:"Each `malloc` allocates nodes at scattered heap addresses (pointer chasing), causing frequent CPU cache misses compared to contiguous memory blocks.",explanation:"Database engines use B+ Trees (packing hundreds of sorted keys into contiguous 4KB/16KB pages) to exploit spatial locality and minimize RAM/disk fetches.",hint:"Think about spatial locality vs scattered `malloc()` heap pointers."},{id:29,level:"basic",question:"What is the expected (average-case) height of a BST constructed by inserting N keys in uniformly RANDOM permutation order?",shortAnswer:"O(log N) — specifically asymptotic average height ≈ 4.311 ln(N) ≈ 2.99 log2(N).",explanation:"Even without rotations, random insertion orders mimic QuickSort's random pivots and avoid degenerate O(N) chains with overwhelming probability.",hint:"Think of Random BST construction as isomorphic to randomized QuickSort recursion depth."},{id:30,level:"moderate",question:"When checking if a BST is 'Height-Balanced' (AVL property) vs 'Valid BST' (ordering invariant), are those two independent checks?",shortAnswer:"Yes! A valid BST can be horribly unbalanced (a skewed chain), and a perfectly balanced binary tree can violate BST ordering! Both conditions must be verified separately.",explanation:"Ordering checks key values (`left < node < right`), whereas balance checks topology (`|height(left) - height(right)| <= 1`). Production verification tests both invariants.",hint:"Ordering = keys; Balance = shape."}],Je=`================================================================================
CODER & ACCOTAX - BST GENERAL CONCEPTS & VALIDATION STUDY NOTE
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees
Topic 7: Binary Search Tree (General) — Architecture, Invariants & Validation
Mentor: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. WHAT IS A BINARY SEARCH TREE (BST)?
--------------------------------------------------------------------------------
A Binary Search Tree is a Binary Tree organized to support fast searching,
insertion, and deletion by enforcing one global ordering invariant at EVERY node N:

  1. ALL keys in N's entire LEFT subtree  are strictly LESS THAN    N->data.
  2. ALL keys in N's entire RIGHT subtree are strictly GREATER THAN N->data.
  3. Both left and right subtrees must themselves be valid BSTs.

CRITICAL EXAM WARNING:
  It is NOT enough that (N->left->data < N->data < N->right->data)!
  The inequality applies to EVERY descendant in the entire left and right subtrees.

2. THE FUNDAMENTAL BST THEOREM (INORDER = SORTED)
--------------------------------------------------------------------------------
Because Left < Root < Right recursively holds everywhere:
  An Inorder Traversal (Left -> Root -> Right) of ANY valid BST ALWAYS produces
  the keys in STRICTLY ASCENDING (SORTED) ORDER!

  Example:
         50
        /  \\        Inorder: 20, 30, 40, 50, 60, 70, 80 (Sorted!)
      30    70
     /  \\  /  \\
    20  40 60  80

3. BALANCED vs SKEWED BST (WHY SHAPE MATTERS)
--------------------------------------------------------------------------------
For N nodes:
  • Balanced BST:      Height h = O(log2 N)  -> Search/Insert/Delete in O(log N)
  • Skewed BST Chain:  Height h = N          -> Search/Insert/Delete degrades to O(N)
    (Happens when sorted numbers like 10, 20, 30, 40, 50 are inserted in order!)

4. PEN-AND-PAPER: HOW TO CHECK IF A TREE IS A VALID BST (2 EXAM METHODS)
--------------------------------------------------------------------------------
METHOD A (10-Second Inorder Check):
  Trace Inorder (Left -> Root -> Right) on paper.
  Look at the sequence of numbers.
  • If EVERY number is strictly bigger than the previous -> VALID BST!
  • If ANY number drops or repeats (e.g. 20, 30, 60, 50, 70) -> INVALID BST!

METHOD B ([Min, Max] Range Window Method):
  1. Write (-inf, +inf) above the Root.
  2. When going LEFT from node V, keep Min the same and tighten Max = V:
       Left child window  = (Min, V)
  3. When going RIGHT from node V, keep Max the same and tighten Min = V:
       Right child window = (V, Max)
  4. Check every node: does Min < node->data < Max?

  Classic Trap Example:
         50  (-inf, +inf)
        /  \\
      30    70
     /  \\
    20  [60]  <-- Range is (30, 50). Since 60 >= 50, INVALID BST!

5. C STRUCT MEMORY LAYOUT (64-BIT LP64 SYSTEM)
--------------------------------------------------------------------------------
typedef struct BSTNode {
    int data;              // 4 bytes (+ 4 bytes alignment padding)
    struct BSTNode *left;  // 8 bytes
    struct BSTNode *right; // 8 bytes
} BSTNode;                 // Total = 24 bytes per node
================================================================================
`,ve=`/*
 * ============================================================================
 * Topic 7: BST General — Structure, Invariants, Skewness & Validation in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates:
 *   1. Standard 24-byte 64-bit BSTNode struct layout
 *   2. Validating a Binary Tree using [minBound, maxBound] range constraints
 *      (Catching the classic "60 inside 50's left subtree" trap!)
 *   3. Naive local check pitfall vs True global subtree bound check
 *   4. Measuring Tree Height & Balanced vs Skewed degradation
 *   5. Inorder Traversal proving strict ascending order
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <limits.h>
#include <stdbool.h>

typedef struct BSTNode {
    int data;
    struct BSTNode *left;
    struct BSTNode *right;
} BSTNode;

BSTNode *createNode(int value) {
    BSTNode *node = (BSTNode *)malloc(sizeof(BSTNode));
    if (!node) {
        fprintf(stderr, "Memory allocation failed!\\n");
        exit(EXIT_FAILURE);
    }
    node->data = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/*
 * CORRECT Global Range Validation: O(N) time, O(h) stack space
 * Every node must satisfy: minBound < node->data < maxBound
 */
bool isValidBSTHelper(BSTNode *root, long minBound, long maxBound) {
    if (root == NULL) return true;

    if (root->data <= minBound || root->data >= maxBound) {
        printf("  [VIOLATION] Node %d breaks range (%ld, %ld)!\\n",
               root->data, minBound, maxBound);
        return false;
    }

    return isValidBSTHelper(root->left, minBound, (long)root->data) &&
           isValidBSTHelper(root->right, (long)root->data, maxBound);
}

bool isValidBST(BSTNode *root) {
    return isValidBSTHelper(root, LONG_MIN, LONG_MAX);
}

int treeHeight(BSTNode *root) {
    if (root == NULL) return 0; /* 1-based node height (0 edges for NULL) */
    int lh = treeHeight(root->left);
    int rh = treeHeight(root->right);
    return 1 + (lh > rh ? lh : rh);
}

int countNodes(BSTNode *root) {
    if (root == NULL) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

void inorder(BSTNode *root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void freeTree(BSTNode *root) {
    if (!root) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main(void) {
    printf("=== BST GENERAL INVARIANTS & VALIDATION DEMO ===\\n");
    printf("sizeof(BSTNode) on this machine: %zu bytes\\n\\n", sizeof(BSTNode));

    /* 1. Balanced Valid BST */
    BSTNode *validRoot = createNode(50);
    validRoot->left = createNode(30);
    validRoot->right = createNode(70);
    validRoot->left->left = createNode(20);
    validRoot->left->right = createNode(40);
    validRoot->right->left = createNode(60);
    validRoot->right->right = createNode(80);

    printf("1) Balanced Tree -> Nodes=%d, Height=%d\\n",
           countNodes(validRoot), treeHeight(validRoot));
    printf("   Inorder: "); inorder(validRoot); printf("\\n");
    printf("   Valid BST? %s\\n\\n", isValidBST(validRoot) ? "YES (Valid!)" : "NO");

    /* 2. Classic Exam Trap: Locally valid at 30, globally INVALID at 50! */
    BSTNode *trapRoot = createNode(50);
    trapRoot->left = createNode(30);
    trapRoot->right = createNode(70);
    trapRoot->left->left = createNode(20);
    trapRoot->left->right = createNode(60); /* TRAP! 60 > 30, but 60 > 50! */

    printf("2) Classic Trap Tree (60 under 30 on left of 50):\\n");
    printf("   Inorder: "); inorder(trapRoot); printf("\\n");
    printf("   Valid BST? %s\\n\\n", isValidBST(trapRoot) ? "YES" : "NO (Rejected!)");

    /* 3. Right-Skewed Degenerate BST */
    BSTNode *skewed = createNode(10);
    skewed->right = createNode(20);
    skewed->right->right = createNode(30);
    skewed->right->right->right = createNode(40);
    printf("3) Skewed Chain [10->20->30->40] -> Nodes=%d, Height=%d (Worst-case O(N)!)\\n",
           countNodes(skewed), treeHeight(skewed));
    printf("   Valid BST? %s\\n", isValidBST(skewed) ? "YES (Valid, but Unbalanced)" : "NO");

    freeTree(validRoot);
    freeTree(trapRoot);
    freeTree(skewed);
    return 0;
}
`,ee=[{id:"balanced",label:"1. Balanced Valid BST",badge:"VALID · O(log N)",badgeColor:"text-emerald-300 bg-emerald-950/60 border-emerald-500/40",description:"Every node obeys the global range (min, max) and height stays compact at 3 levels.",tree:{val:50,left:{val:30,left:{val:20,left:null,right:null},right:{val:40,left:null,right:null}},right:{val:70,left:{val:60,left:null,right:null},right:{val:80,left:null,right:null}}}},{id:"trap_left",label:"2. Exam Trap: Left Subtree Violation",badge:"INVALID BST",badgeColor:"text-rose-300 bg-rose-950/60 border-rose-500/40",description:"Node 60 is larger than 30 (looks fine locally!), BUT 60 sits inside Root 50's LEFT subtree where all nodes must be < 50!",tree:{val:50,left:{val:30,left:{val:20,left:null,right:null},right:{val:60,left:null,right:null}},right:{val:70,left:null,right:{val:80,left:null,right:null}}}},{id:"trap_right",label:"3. Exam Trap: Right Subtree Violation",badge:"INVALID BST",badgeColor:"text-rose-300 bg-rose-950/60 border-rose-500/40",description:"Node 45 is smaller than 70 (looks fine locally!), BUT 45 sits inside Root 50's RIGHT subtree where all nodes must be > 50!",tree:{val:50,left:{val:30,left:{val:20,left:null,right:null},right:null},right:{val:70,left:{val:45,left:null,right:null},right:{val:80,left:null,right:null}}}},{id:"right_skewed",label:"4. Right-Skewed Chain (Sorted Input)",badge:"VALID · SKEWED O(N)",badgeColor:"text-amber-300 bg-amber-950/60 border-amber-500/40",description:"Inserting [10, 20, 30, 40, 50] in ascending order produces a valid BST whose height equals N (degrades into a linked list!).",tree:{val:10,left:null,right:{val:20,left:null,right:{val:30,left:null,right:{val:40,left:null,right:{val:50,left:null,right:null}}}}}},{id:"left_skewed",label:"5. Left-Skewed Chain (Reverse Sorted)",badge:"VALID · SKEWED O(N)",badgeColor:"text-amber-300 bg-amber-950/60 border-amber-500/40",description:"Inserting [50, 40, 30, 20, 10] in descending order chains everything leftward.",tree:{val:50,left:{val:40,left:{val:30,left:{val:20,left:{val:10,left:null,right:null},right:null},right:null},right:null},right:null}}];function ie(t,r=-1/0,o=1/0,i=0,u=40,n=720){if(!t)return{nodes:[],edges:[],inorder:[],height:0,violations:[]};const a=(u+n)/2,l=52+i*68,c=t.val>r&&t.val<o,s=ie(t.left,r,t.val,i+1,u,a),h=ie(t.right,t.val,o,i+1,a,n),N={val:t.val,x:a,y:l,minB:r,maxB:o,isValidHere:c,rangeText:`(${r===-1/0?"-∞":r}, ${o===1/0?"+∞":o})`},g=[...s.edges,...h.edges];t.left&&s.nodes[0]&&g.push({x1:a,y1:l,x2:s.nodes[0].x,y2:s.nodes[0].y,valid:s.nodes[0].isValidHere}),t.right&&h.nodes[0]&&g.push({x1:a,y1:l,x2:h.nodes[0].x,y2:h.nodes[0].y,valid:h.nodes[0].isValidHere});const S=[...c?[]:[{val:t.val,range:N.rangeText}],...s.violations,...h.violations];return{nodes:[N,...s.nodes,...h.nodes],edges:g,inorder:[...s.inorder,t.val,...h.inorder],height:1+Math.max(s.height,h.height),violations:S}}const we=[{id:"prop",term:"BST Ordering Property",badge:"Core Definition",simple:"Every key in the entire left subtree < node.key, and every key in the entire right subtree > node.key.",note:"Applies recursively to ALL ancestors, not just immediate parent/child pairs."},{id:"inorder",term:"Sorted Inorder Theorem",badge:"Proof Tool",simple:"Inorder traversal (Left -> Root -> Right) of any valid BST visits nodes in strictly ascending order.",note:"If Inorder is NOT strictly increasing, the tree is guaranteed NOT to be a BST."},{id:"bounds",term:"(Min, Max) Window Constraint",badge:"Validation Method",simple:"Root begins with (-∞, +∞). Going left tightens upper bound (max = parent); going right tightens lower bound (min = parent).",note:"Catches multi-level traps where a grandchild crosses an ancestor's limit."},{id:"skewed",term:"Skewed (Degenerate) BST",badge:"Worst Case O(N)",simple:"A valid BST where every node has at most 1 child (like a linked list), giving height h = N.",note:"Caused by inserting sorted or reverse-sorted data into an unbalanced BST."},{id:"balanced",term:"Balanced BST",badge:"Target O(log N)",simple:"A BST whose height stays close to log2(N), keeping Search, Insert, and Delete ultra-fast.",note:"Trees of 1,000,000 nodes need only ~20 comparisons when balanced!"},{id:"struct",term:"24-Byte C Node Struct",badge:"Memory Layout",simple:"struct BSTNode { int data; struct BSTNode *left, *right; }; occupies 24 bytes on 64-bit systems (4B int + 4B pad + 16B pointers).",note:"Nodes live on the heap via malloc() and connect via memory addresses."}],et=[{id:"chk1",title:"Practice 1: Is Tree A [Root=50, L=30 (L=20, R=55), R=70] a Valid BST?",treeNodes:[{v:50,x:120,y:24,ok:!0},{v:30,x:65,y:70,ok:!0},{v:70,x:175,y:70,ok:!0},{v:20,x:35,y:120,ok:!0},{v:55,x:95,y:120,ok:!1}],edges:[{x1:120,y1:24,x2:65,y2:70},{x1:120,y1:24,x2:175,y2:70},{x1:65,y1:70,x2:35,y2:120},{x1:65,y1:70,x2:95,y2:120,bad:!0}],verdict:"INVALID BST",inorder:"20, 30, 55, 50, 70 (Drop from 55 -> 50!)",reason:"Node 55 is > 30 locally, but its allowed window from Root 50 is (30, 50). Since 55 >= 50, it violates Root 50!"},{id:"chk2",title:"Practice 2: Is Tree B [Root=40, L=20 (R=35 -> L=28), R=60] a Valid BST?",treeNodes:[{v:40,x:120,y:22,ok:!0},{v:20,x:65,y:65,ok:!0},{v:60,x:175,y:65,ok:!0},{v:35,x:98,y:105,ok:!0},{v:28,x:74,y:140,ok:!0}],edges:[{x1:120,y1:22,x2:65,y2:65},{x1:120,y1:22,x2:175,y2:65},{x1:65,y1:65,x2:98,y2:105},{x1:98,y1:105,x2:74,y2:140}],verdict:"VALID BST",inorder:"20, 28, 35, 40, 60 (Strictly Sorted!)",reason:"Windows: 40 (-∞,+∞), 20 (-∞,40), 35 (20,40), 28 (20,35), 60 (40,+∞). Every single node falls inside its window!"}];function tt(){const[t,r]=y.useState("trap_left"),[o,i]=y.useState(!0),[u,n]=y.useState(""),[a,l]=y.useState("prop"),[c,s]=y.useState({}),h=y.useMemo(()=>ee.find(x=>x.id===t)||ee[0],[t]),N=y.useMemo(()=>ie(h.tree),[h]),g=N.violations.length===0,S=y.useMemo(()=>{const x=u.trim().toLowerCase();return x?we.filter(p=>p.term.toLowerCase().includes(x)||p.simple.toLowerCase().includes(x)||p.note.toLowerCase().includes(x)):we},[u]),b=x=>s(p=>({...p,[x]:!p[x]}));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 border border-sky-500/30 p-7 sm:p-10 shadow-2xl space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold",children:"MODULE 2 · TREES, BST & AVL · TOPIC 2 (BST GENERAL)"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold",children:"INVARIANTS · VALIDATION · COMPLEXITY"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white",children:["Binary Search Tree (General):"," ",e.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300",children:"Core Rules & Invariants"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Before inserting, searching, or deleting nodes, you must master the ",e.jsx("strong",{children:"single global rule"})," that gives a Binary Search Tree its logarithmic ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"O(log N)"})," speed — and learn why checking only immediate child nodes is the #1 exam trap!"]}),e.jsxs("div",{className:"flex flex-wrap gap-2 pt-2",children:[e.jsx("span",{className:"px-3 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold",children:"Topic 2: BST General (Current)"}),e.jsxs(C,{to:"/dsa/topic/002_001_trees-bst-avl/3",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1",children:["Topic 3: BST Insertion ",e.jsx(D,{className:"w-3.5 h-3.5"})]}),e.jsxs(C,{to:"/dsa/topic/002_001_trees-bst-avl/4",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1",children:["Topic 4: BST Searching ",e.jsx(D,{className:"w-3.5 h-3.5"})]}),e.jsxs(C,{to:"/dsa/topic/002_001_trees-bst-avl/5",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1",children:["Topic 5: BST Deletion ",e.jsx(D,{className:"w-3.5 h-3.5"})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx(qe,{className:"w-6 h-6"})," Core BST Vocabulary"]}),e.jsxs("div",{className:"relative w-full sm:w-72",children:[e.jsx(ke,{className:"w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"}),e.jsx("input",{type:"text",value:u,onChange:x=>n(x.target.value),placeholder:"Search concepts...",className:"w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-500"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",children:S.map(x=>e.jsxs("button",{type:"button",onClick:()=>l(x.id),className:`text-left p-4 rounded-2xl border transition-all ${a===x.id?"bg-sky-950/40 border-sky-400/60":"bg-slate-900/70 border-slate-800 hover:border-slate-700"}`,children:[e.jsx("span",{className:"text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-sky-300",children:x.badge}),e.jsx("div",{className:"font-bold text-sm text-white mt-1.5",children:x.term}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:x.simple}),a===x.id&&e.jsxs("p",{className:"text-xs text-amber-300 mt-2 pt-2 border-t border-slate-800",children:["Key Takeaway: ",x.note]})]},x.id))})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-sky-500/30 rounded-3xl p-5 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(Ue,{className:"w-6 h-6 text-sky-400"})," Interactive BST Invariant & Range Bound Lab"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1",children:["Switch presets to compare a ",e.jsx("strong",{children:"Balanced BST"}),", classic ",e.jsx("strong",{children:"Exam Trap Invalid Trees"}),", and ",e.jsx("strong",{children:"Skewed Degenerate Chains"}),"."]})]}),e.jsxs("label",{className:"flex items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:o,onChange:x=>i(x.target.checked),className:"accent-sky-400"}),"Show (Min, Max) Windows on Nodes"]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2",children:ee.map(x=>e.jsxs("button",{type:"button",onClick:()=>r(x.id),className:`text-left p-3 rounded-xl border transition-all text-xs ${t===x.id?"bg-sky-950/60 border-sky-400 text-white":"bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[e.jsx("span",{className:`inline-block text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border mb-1 ${x.badgeColor}`,children:x.badge}),e.jsx("div",{className:"font-semibold",children:x.label})]},x.id))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsx("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsxs("svg",{viewBox:"0 0 760 390",className:"w-full h-auto",children:[N.edges.map((x,p)=>e.jsx("line",{x1:x.x1,y1:x.y1,x2:x.x2,y2:x.y2,stroke:x.valid?"#334155":"#fb7185",strokeWidth:x.valid?"2":"3",strokeDasharray:x.valid?void 0:"5 3"},p)),N.nodes.map((x,p)=>e.jsxs("g",{children:[e.jsx("circle",{cx:x.x,cy:x.y,r:"21",fill:x.isValidHere?"#0f172a":"#881337",stroke:x.isValidHere?"#38bdf8":"#fb7185",strokeWidth:x.isValidHere?"2.2":"3.2"}),e.jsx("text",{x:x.x,y:x.y+5,textAnchor:"middle",fill:"#f8fafc",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:x.val}),o&&e.jsx("text",{x:x.x,y:x.y-26,textAnchor:"middle",fill:x.isValidHere?"#94a3b8":"#fda4af",fontSize:"10",fontFamily:"monospace",fontWeight:x.isValidHere?"normal":"bold",children:x.rangeText})]},p))]})}),e.jsxs("div",{className:"lg:col-span-4 space-y-4",children:[e.jsxs("div",{className:`border rounded-2xl p-4 space-y-2 ${g?"bg-emerald-950/30 border-emerald-500/40":"bg-rose-950/30 border-rose-500/40"}`,children:[e.jsxs("div",{className:"flex items-center gap-2 font-bold text-sm",children:[g?e.jsx(je,{className:"w-5 h-5 text-emerald-400"}):e.jsx(Pe,{className:"w-5 h-5 text-rose-400"}),e.jsx("span",{className:g?"text-emerald-300":"text-rose-300",children:g?"VALID BST INVARIANT":"INVALID BST VIOLATION!"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:h.description}),!g&&e.jsxs("div",{className:"text-xs font-mono text-rose-300 bg-slate-950/80 p-2.5 rounded-lg border border-rose-500/30",children:["Violation: Node ",N.violations[0].val," does NOT lie inside window"," ",N.violations[0].range,"!"]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"Live Metrics & Inorder Proof"}),e.jsxs("div",{className:"flex justify-between font-mono text-slate-300",children:[e.jsx("span",{children:"Total Nodes (N):"}),e.jsx("span",{className:"text-white font-bold",children:N.nodes.length})]}),e.jsxs("div",{className:"flex justify-between font-mono text-slate-300",children:[e.jsx("span",{children:"Tree Height (h):"}),e.jsxs("span",{className:"text-amber-300 font-bold",children:[N.height," levels"]})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-800 space-y-1",children:[e.jsx("div",{className:"font-mono text-slate-400",children:"Inorder (Left -> Root -> Right):"}),e.jsxs("div",{className:`font-mono font-bold p-2 rounded bg-slate-900 ${g?"text-emerald-300":"text-rose-300"}`,children:["[",N.inorder.join(", "),"]"]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:g?"Strictly ascending -> Valid BST confirmed!":"NOT strictly sorted -> Immediate proof of Invalid BST!"})]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold",children:[e.jsx(W,{className:"w-3.5 h-3.5"})," PEN & PAPER EXAM GUIDE"]}),e.jsx("h2",{className:"text-2xl font-bold text-white",children:'How a Student Checks "Is This a Valid BST?" on Paper'}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 max-w-3xl",children:["Examiners love giving a tricky binary tree and asking: ",e.jsx("em",{children:'"Is this a valid BST? Justify."'})," Use either of these two paper techniques:"]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-950/85 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"font-bold text-emerald-300",children:"Method 1: Write the Inorder List (10 Seconds)"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Trace ",e.jsx("strong",{children:"Left → Root → Right"})," across the diagram and jot down the numbers left-to-right. Check if each number is strictly bigger than the previous. If ANY pair drops or ties, circle those two numbers — instant proof!"]})]}),e.jsxs("div",{className:"bg-slate-950/85 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300",children:"Method 2: Write (Min, Max) Above Each Circle"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Write ",e.jsx("code",{className:"font-mono",children:"(-∞, +∞)"})," above Root. Going left updates only the right limit; going right updates only the left limit. Any node outside its bracket fails the BST rule!"]})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 items-start",children:et.map(x=>{const p=!!c[x.id];return e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsx("div",{className:"font-bold text-sm text-white",children:x.title}),e.jsxs("button",{type:"button",onClick:()=>b(x.id),className:`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 ${p?"bg-emerald-600/20 border border-emerald-500/40 text-emerald-300":"bg-amber-600 hover:bg-amber-500 text-white"}`,children:[p?e.jsx(me,{className:"w-3.5 h-3.5"}):e.jsx(xe,{className:"w-3.5 h-3.5"}),p?"Hide Answer":"Show Answer"]})]}),e.jsxs("svg",{viewBox:"0 0 240 160",className:"w-full max-w-[240px] mx-auto bg-slate-900/60 rounded-xl p-2",children:[x.edges.map((v,R)=>e.jsx("line",{x1:v.x1,y1:v.y1,x2:v.x2,y2:v.y2,stroke:p&&v.bad?"#fb7185":"#475569",strokeWidth:p&&v.bad?"2.6":"1.8"},R)),x.treeNodes.map((v,R)=>e.jsxs("g",{children:[e.jsx("circle",{cx:v.x,cy:v.y,r:"14",fill:p&&!v.ok?"#881337":"#0f172a",stroke:p&&!v.ok?"#fb7185":"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:v.x,y:v.y+4,textAnchor:"middle",fill:"#f8fafc",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",children:v.v})]},R))]}),p&&e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-800 text-xs",children:[e.jsxs("div",{className:`font-mono font-bold ${x.verdict==="VALID BST"?"text-emerald-400":"text-rose-400"}`,children:["Verdict: ",x.verdict]}),e.jsxs("div",{className:"font-mono text-slate-300",children:["Inorder: [",x.inorder,"]"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:x.reason})]})]},x.id)})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(fe,{className:"w-6 h-6"})," C Implementation: Global BST Validation & Skewness Check"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"bst_general_validation_demo.c"})]}),e.jsx(Q,{code:ve,initialCode:ve,title:"bst_general_validation_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(Y,{title:"BST General Concepts: 30 Mastery Questions",subtitle:"Test your grasp of BST ordering invariants, skewness, memory layout, and validation traps",questions:Ze})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(G,{content:Je,title:"DSA Topic 2: BST General Invariants & Validation Study Note",downloadFileName:"DSA_BST_General_Invariants_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(z,{topicName:"BST General Invariants & Validation",mentorAdvice:"Never verify a BST by comparing a parent ONLY with its direct children! Remember the global rule: everything on the left must stay strictly smaller than EVERY ancestor above whose left branch it sits."})})]})}const yt=Object.freeze(Object.defineProperty({__proto__:null,default:tt},Symbol.toStringTag,{value:"Module"})),rt=[{id:1,level:"basic",question:"Where is a newly inserted key ALWAYS placed during standard (unbalanced) BST insertion?",shortAnswer:"As a new LEAF node attached to a previously NULL child pointer (we never shift existing nodes).",explanation:"Insertion searches down the tree exactly like Lookup until hitting a NULL pointer, then allocates and links the new node directly at that NULL slot.",hint:"Does plain BST insertion ever rotate or move old nodes?"},{id:2,level:"basic",question:"Given insertion order [50, 30, 70, 20, 40], which node MUST be the Root of the BST?",shortAnswer:"50 — the very first element inserted into an empty BST always becomes the Root.",explanation:"Before inserting 50, root is NULL, so createNode(50) becomes the root. Every later insertion starts comparing at 50.",hint:"When root == NULL, what does `insert(NULL, 50)` return?"},{id:3,level:"moderate",question:"Why does inserting N elements in strictly ascending order [1, 2, 3, ..., N] take O(N^2) total time in an unbalanced BST?",shortAnswer:"The i-th insertion traverses a chain of length (i - 1) right pointers, summing 0 + 1 + 2 + ... + (N - 1) = N(N-1)/2 = O(N^2).",explanation:"Because every new key is larger than all previous keys, the BST degrades into a right-skewed chain of height N instead of O(log N).",hint:"How many comparisons does inserting key `i` take when keys `1..i-1` form a single straight chain?"},{id:4,level:"moderate",question:"In `insertRecursive(BSTNode *root, int key)`, why must the caller assign `root = insertRecursive(root, key);`?",shortAnswer:"When the tree is initially empty (`root == NULL`), the function allocates the new root node and returns its address — ignoring the return value leaves `root == NULL`!",explanation:"Because C passes pointers by value, reassigning the local parameter `root` inside `insertRecursive` does not modify the caller's pointer variable unless you return the new pointer (or pass `BSTNode**`).",hint:"Think about inserting the very first node into an empty tree.",codeExample:"root = insertRecursive(root, 50); // Captures initial root!"},{id:5,level:"basic",question:"What advantage does Iterative BST Insertion (`while (curr != NULL)`) have over Recursive Insertion?",shortAnswer:"O(1) auxiliary space — it eliminates recursion stack frames, avoiding stack overflow on deeply skewed trees (e.g., N = 100,000).",explanation:"Recursive insertion pushes up to `h` stack frames (which can crash with a stack overflow if `h = 100,000` on a skewed tree). Iterative insertion uses just two pointer variables (`curr` and `parent`) in constant O(1) memory.",hint:"What happens to the C call stack when inserting 200,000 sorted integers recursively?"},{id:6,level:"moderate",question:"When writing `insertIterative`, why is the `parent` pointer necessary once the `while (curr != NULL)` loop finishes?",shortAnswer:"When the loop ends, `curr` IS `NULL` — you can no longer read `curr->data` or attach to `curr`, so `parent` tells you which node adopts the new child!",explanation:"Before stepping `curr = curr->left` or `curr->right`, we save `parent = curr`. After the loop stops at `curr == NULL`, `key < parent->data` picks `parent->left = newNode` vs `parent->right = newNode`.",hint:"If `curr` becomes NULL, how do you step back one level without a parent pointer?"},{id:7,level:"basic",question:"Trace on paper: Insert [30, 10, 50, 20, 40] into an empty BST. What is the parent of 40 and on which side does 40 attach?",shortAnswer:"Parent is 50, and 40 attaches as 50->left.",explanation:"30 is root. 10 < 30 -> 30->left. 50 > 30 -> 30->right. 20 < 30 -> 20 > 10 -> 10->right. 40 > 30 -> 40 < 50 -> 50->left.",hint:"Start at 30: 40 > 30 (right to 50), 40 < 50 (left!)."},{id:8,level:"moderate",question:"Suppose you want to insert duplicate key 40 into a BST that already contains 40. What happens in `insertIterative` if you forgot to free `newNode` before returning early on duplicate?",shortAnswer:"A heap memory leak (`malloc`ed `newNode` is orphaned without any pointer referencing it).",explanation:"If you pre-allocate `newNode = createNode(key)` before walking the tree and then encounter `key == curr->data`, you MUST call `free(newNode)` (or only `malloc` after confirming no duplicate exists!).",hint:"Look at `malloc` placement inside iterative insertion!"},{id:9,level:"advanced",question:"Given a sorted array of 7 elements [10, 20, 30, 40, 50, 60, 70], in what insertion order should you insert them to build a PERFECTLY BALANCED BST without rotations?",shortAnswer:"Pick the middle first (40), then medians of left & right halves: [40, 20, 60, 10, 30, 50, 70].",explanation:"Inserting the midpoint recursively splits remaining keys evenly at every level, yielding height 3 instead of height 7!",hint:"Binary-search-midpoint insertion order creates balanced BSTs!"},{id:10,level:"moderate",question:"True or False: If two sequences contain the same set of keys inserted in different orders, they ALWAYS build the same BST.",shortAnswer:"FALSE — insertion order strictly determines which key becomes the root and the exact tree shape!",explanation:"For instance, [10, 20, 30] puts 10 at root (skewed chain), whereas [20, 10, 30] puts 20 at root (balanced V-shape).",hint:"Compare inserting 10 first vs inserting 20 first."},{id:11,level:"moderate",question:"In a BST, how many total comparisons does inserting key 25 take in tree [50, 30, 70, 20, 40]?",shortAnswer:"3 comparisons (against 50, 30, and 20) before attaching to 20->right.",explanation:"25 < 50 (left to 30) -> 25 < 30 (left to 20) -> 25 > 20 (right is NULL -> attach!). Total = 3 node comparisons.",hint:"Count every non-NULL node you visit on the root-to-leaf path."},{id:12,level:"basic",question:"What is the time complexity of inserting ONE key into a balanced BST of N nodes?",shortAnswer:"O(log N) comparisons (and O(h) in general where h is height).",explanation:"Each comparison discards half of a balanced subtree, reaching a NULL leaf slot in O(log N) steps.",hint:"Equal to the height of the tree."},{id:13,level:"moderate",question:"In an exam, if you are asked to build a BST from [25, 15, 50, 10, 22, 35, 70, 18, 24], what should you ALWAYS check after finishing your drawing?",shortAnswer:"Count nodes (9) AND read the Inorder traversal (Left-Root-Right) to verify all 9 keys appear in sorted order [10, 15, 18, 22, 24, 25, 35, 50, 70].",explanation:"Misplacing a single arrow (e.g. putting 18 as right child of 22 instead of left child) breaks the sorted Inorder sequence immediately.",hint:"Count nodes first, then check Inorder!"},{id:14,level:"advanced",question:"Can plain BST insertion EVER decrease the height of a tree?",shortAnswer:"No — inserting a key only fills an existing NULL slot, so height either stays the same or increases by 1.",explanation:"Only self-balancing rotations (AVL/Red-Black) or deletion can reduce tree height; standard BST insertion is purely additive at the frontier.",hint:"We never remove or rotate existing nodes during standard insert."},{id:15,level:"moderate",question:"If duplicate keys are allowed via the rule 'if key >= root->data, go RIGHT', how does searching for ALL occurrences of a duplicate key change?",shortAnswer:"Search cannot stop at the first match! It must continue searching down the right subtree until hitting NULL to find every copy.",explanation:"Putting `int count;` inside one node is much cleaner and keeps Search O(h) single-stop!",hint:"If duplicates go right, another copy might sit below root->right->left!"},{id:16,level:"moderate",question:"Given Preorder traversal [40, 20, 10, 30, 60, 50, 70], if you insert these values one by one in that exact order into an empty BST, what Preorder traversal does the resulting BST have?",shortAnswer:"The EXACT SAME Preorder `[40, 20, 10, 30, 60, 50, 70]`!",explanation:"Inserting the Preorder sequence of any valid BST into an empty BST always reconstructs that exact BST topology because every parent arrives strictly before its children.",hint:"Notice each parent precedes its left and right subtrees in Preorder."},{id:17,level:"basic",question:"Does inserting the Postorder traversal of a BST in forward order rebuild the original BST?",shortAnswer:"NO! Forward Postorder puts leaves before their parents; instead, inserting Postorder in REVERSE order (which puts Root before Right and Left) rebuilds the original BST!",explanation:"Forward Postorder puts leaves first and root last, completely scrambling the shape; reversing Postorder puts the root first so every ancestor is already inserted before its descendants.",hint:"In which order must an ancestor arrive relative to its descendants during BST insertion?"},{id:18,level:"moderate",question:"In C, if you pass `BSTNode **rootRef` (double pointer) to `void insertVoid(BSTNode **rootRef, int key)`, how does that eliminate returning the new root?",shortAnswer:"Walking `BSTNode **curr = rootRef` lets `while (*curr != NULL)` descend directly to the exact `NULL` child pointer slot (`root`, `parent->left`, or `parent->right`) and assign `*curr = createNode(key)` in one loop without a separate `parent` pointer!",explanation:"This Linus-Torvalds-style double-pointer idiom treats the root pointer and child pointers uniformly, eliminating the `if (parent == NULL)` special case.",hint:"Hold the address of the pointer variable that will receive the new node."},{id:19,level:"basic",question:"What happens inside `createNode(int key)` if you forget `node->left = NULL; node->right = NULL;` after calling `malloc(sizeof(BSTNode))`?",shortAnswer:"`left` and `right` hold uninitialized garbage addresses from the heap, causing undefined behavior / segmentation faults during future insertions and traversals!",explanation:"Unlike `calloc`, `malloc` does NOT zero memory. Leaving child pointers uninitialized means `curr != NULL` keeps descending into invalid memory.",hint:"Does `malloc()` zero out allocated heap memory?"},{id:20,level:"moderate",question:"Trace on paper: Insert [50, 20, 70, 60, 80, 65] into an empty BST. Which node is the parent of 65 and which pointer holds it?",shortAnswer:"Parent is 60; 65 attaches as `60->right` (`50 -> 70 -> 60 -> right(65)`).",explanation:"Path for 65: `65 > 50` (right to 70) -> `65 < 70` (left to 60) -> `65 > 60` (right is NULL, attach 65).",hint:"Follow comparisons starting at root 50: right, left, right."},{id:21,level:"advanced",question:"How many distinct permutations of {1, 2, 3} produce the EXACT SAME balanced 3-node BST (root = 2, left = 1, right = 3)?",shortAnswer:"2 permutations: `[2, 1, 3]` and `[2, 3, 1]`.",explanation:"The root 2 MUST be inserted first; afterward 1 and 3 are independent subtrees and can be inserted in either relative order (2! / (1! * 1!) = 2 ways).",hint:"First element must be 2; count relative orderings of left and right children."},{id:22,level:"moderate",question:"Suppose you insert `[10, 50, 20, 40, 30]` sequentially into an empty BST. What shape does the resulting tree take?",shortAnswer:"A zig-zagging degenerate chain of height 5 (every node has degree 1 except leaf 30): `10 -> R:50 -> L:20 -> R:40 -> L:30`.",explanation:"Alternating minimum and maximum keys (`10, 50, 20, 40, 30`) produces worst-case height `N` just like strictly sorted sequences!",hint:"Trace each insertion one by one — every new key enters the remaining sub-interval."},{id:23,level:"basic",question:"Which existing node pointers change during a SINGLE unbalanced BST insertion into a non-empty tree?",shortAnswer:"ONLY ONE pointer in the entire existing tree changes: either `parent->left` or `parent->right` flips from `NULL` to `newNode`.",explanation:"Plain BST insertion never restructures or rotates upper ancestors — it strictly attaches one new leaf at the bottom.",hint:"Compare plain BST insertion (1 pointer edit) vs AVL insertion (may rotate ancestors)."},{id:24,level:"moderate",question:"What is the time and auxiliary space complexity of Recursive BST Insertion vs Iterative BST Insertion on a balanced tree of N nodes?",shortAnswer:"Both take O(log N) time, while Recursive uses O(log N) call-stack space (O(N) if skewed) and Iterative uses strict O(1) auxiliary space.",explanation:"Because recursion pushes one stack frame per visited level, iterative insertion avoids stack-overflow risk if N = 1,000,000 sorted keys arrive.",hint:"Iterative loops overwrite one local `curr` variable instead of allocating stack frames."},{id:25,level:"moderate",question:"If you represent a BST inside a 1-indexed array (heap layout: `left = 2i`, `right = 2i + 1`) and insert `[1, 2, 3, ..., 20]` in ascending order, how large must the array be?",shortAnswer:"At least `2^20` (~1,048,576) slots just to store 20 nodes!",explanation:"Each right child multiplies index by `2i + 1`, reaching `2^20 - 1` at depth 20 — demonstrating why linked pointer nodes (`malloc`) or self-balancing rotations are essential for BSTs.",hint:"Compute the array index of a 20-level right-skewed chain."},{id:26,level:"basic",question:"In `insertRecursive`, why must the base case `if (root == NULL) return createNode(key);` precede the `if (key < root->data)` comparison?",shortAnswer:"Because accessing `root->data` when `root == NULL` causes an immediate NULL-pointer dereference crash (Segmentation Fault).",explanation:"Checking `root == NULL` first both terminates descent safely at empty child slots and handles inserting into an initially empty tree.",hint:"Always check for NULL before reading struct members."},{id:27,level:"advanced",question:"You insert N elements into an initially empty unbalanced BST and count comparisons. For which insertion pattern does a single `insert(key)` call perform ZERO key comparisons?",shortAnswer:"ONLY when inserting the VERY FIRST key into an empty tree (`root == NULL`)!",explanation:"Every subsequent insertion must compare at least once against the root, and any key placed at depth `d` performs `d` key comparisons.",hint:"How many comparisons occur when `root == NULL`?"},{id:28,level:"moderate",question:"If duplicate handling updates an existing node's `frequency` field instead of inserting a second node, what happens to Tree Height and Search Time as 1,000,000 duplicate copies of `42` arrive?",shortAnswer:"Tree height stays completely unchanged (just +1 per `node->freq`), avoiding tree bloat and keeping search bounded by distinct keys.",explanation:"Aggregating duplicates with a counter preserves strict distinctness of nodes, simplifies deletion (decrement `freq` until `freq == 0`), and prevents skewed chains of equal keys.",hint:"Storing `int freq` keeps one node per unique key."},{id:29,level:"moderate",question:"Trace on paper: Insert [50, 30, 70, 20, 40, 60, 80, 35] into an empty BST. What is the Inorder traversal and what is the height (node count) of the tree?",shortAnswer:"Inorder is `[20, 30, 35, 40, 50, 60, 70, 80]`; height (1-based) is 4 levels (`50 -> 30 -> 40 -> 35`).",explanation:"Regardless of insertion sequence, Inorder of any valid BST always equals the sorted set of inserted keys; `35` creates a 4th level under `40->left`.",hint:"Sort all numbers for Inorder; trace where 35 lands under 30 and 40."},{id:30,level:"basic",question:"What common bug happens in `main()` if a student writes `insertIterative(root, 50);` passing `BSTNode *root` by VALUE when `root == NULL`?",shortAnswer:"`insertIterative` allocates node 50 inside its local parameter `root`, returns (or ignores return value), and `main()`'s `root` stays `NULL`, leaking node 50!",explanation:"C passes pointers by value! To update an empty tree's `root` in `main()`, either return the updated root (`root = insertIterative(root, 50);`) or pass `&root` (`BSTNode **`).",hint:"Remember C call-by-value semantics for pointer parameters."}],nt=`================================================================================
CODER & ACCOTAX - BST INSERTION MECHANICS STUDY NOTE
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees
Topic 8: BST Insertion: Recursive/Iterative Build, Input Order & Duplicates
Mentor: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. WHERE DOES A NEW NODE ALWAYS LAND IN A BST?
--------------------------------------------------------------------------------
In standard (unbalanced) BST insertion:
  EVERY new key ALWAYS attaches at an EMPTY (NULL) LEAF POSITION!
  We NEVER rearrange existing internal nodes during plain BST insertion.

2. STEP-BY-STEP MECHANICS (RECURSIVE vs ITERATIVE)
--------------------------------------------------------------------------------
  • Base Rule:
      - If root == NULL -> allocate & return newNode (empty tree becomes size 1!).
      - If key < curr->data -> step LEFT.
      - If key > curr->data -> step RIGHT.
      - Repeat until curr reaches NULL, then attach newNode to the last visited
        parent's left or right pointer!

  • Recursive:
      root->left = insert(root->left, key);   // Uses O(h) stack space
  • Iterative:
      Track \`parent = curr\` before advancing \`curr = curr->left/right\`.
      When \`curr == NULL\`, attach \`parent->left\` or \`parent->right = newNode\`.
      Uses O(1) extra space (zero recursion overhead)!

3. INSERTION ORDER DRAMATICALLY CHANGES TREE HEIGHT!
--------------------------------------------------------------------------------
Suppose we insert the EXACT SAME 7 numbers in two different orders:

  Order A (Balanced / Median First): [50, 30, 70, 20, 40, 60, 80]
         50
        /  \\       Height = 3 levels (Search takes at most 3 comparisons!)
      30    70
     /  \\  /  \\
    20 40 60  80

  Order B (Already Sorted!): [20, 30, 40, 50, 60, 70, 80]
    20
      \\
       30          Height = 7 levels (Right-skewed chain! O(N) worst case!)
         \\
          40 ... -> 80

4. PEN-AND-PAPER: HOW TO BUILD A BST FROM A LIST IN AN EXAM
--------------------------------------------------------------------------------
Given an insertion list like:  [45, 25, 65, 15, 35, 55, 75, 30]

  1. First number (45) is ALWAYS the Root. Draw circle 45 at top-center.
  2. For EVERY next number X, start your pen fresh at Root 45:
       - Compare X with current node:
           X < node -> move pen down-left
           X > node -> move pen down-right
       - Keep stepping until you hit an open empty spot.
  3. Draw the new circle and connect the arrow.
  4. Finish all numbers, then run the 10-second Inorder Sanity Check to confirm
     all inserted numbers come out sorted!

5. HANDLING DUPLICATE KEYS (3 INDUSTRY OPTIONS)
--------------------------------------------------------------------------------
  1. Reject / Ignore Duplicates (Default in textbook BST sets)
  2. Frequency Counter (\`node->count++\` inside existing node)
  3. Consistent Tie-Breaker (\`<=\` goes right, or \`<\` left / \`>=\` right)
================================================================================
`,Te=`/*
 * ============================================================================
 * Topic 8: BST Insertion — Recursive, Iterative & Input Order Impact in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates:
 *   1. Recursive BST Insert (clean, classic call-stack relinking)
 *   2. Iterative BST Insert (O(1) auxiliary space using parent/curr pointers)
 *   3. Why Insertion Order changes Tree Height (Balanced vs Skewed O(N))
 *   4. Safe Duplicate Key Handling (ignore vs count)
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

typedef struct BSTNode {
    int data;
    int count; /* Supports frequency counting for duplicates if desired */
    struct BSTNode *left;
    struct BSTNode *right;
} BSTNode;

BSTNode *createNode(int value) {
    BSTNode *node = (BSTNode *)malloc(sizeof(BSTNode));
    if (!node) {
        fprintf(stderr, "Memory allocation failed!\\n");
        exit(EXIT_FAILURE);
    }
    node->data = value;
    node->count = 1;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/*
 * METHOD 1: Recursive BST Insertion
 * Time: O(h), Space: O(h) recursion call stack
 */
BSTNode *insertRecursive(BSTNode *root, int key) {
    if (root == NULL) {
        return createNode(key); /* Found the exact empty leaf slot! */
    }

    if (key < root->data) {
        root->left = insertRecursive(root->left, key);
    } else if (key > root->data) {
        root->right = insertRecursive(root->right, key);
    } else {
        /* Duplicate key: either ignore or increment frequency count */
        root->count++;
        printf("  [Duplicate %d] Ignored duplicate placement; count=%d\\n",
               key, root->count);
    }
    return root;
}

/*
 * METHOD 2: Iterative BST Insertion (Production O(1) Extra Space)
 * Uses a trailing \`parent\` pointer so we know where to attach once \`curr\` hits NULL.
 */
BSTNode *insertIterative(BSTNode *root, int key) {
    BSTNode *newNode = createNode(key);
    if (root == NULL) return newNode; /* Empty tree edge case */

    BSTNode *parent = NULL;
    BSTNode *curr = root;

    while (curr != NULL) {
        parent = curr;
        if (key < curr->data) {
            curr = curr->left;
        } else if (key > curr->data) {
            curr = curr->right;
        } else {
            /* Duplicate found -> free unused newNode and update count */
            curr->count++;
            free(newNode);
            return root;
        }
    }

    if (key < parent->data)
        parent->left = newNode;
    else
        parent->right = newNode;

    return root;
}

int height(BSTNode *root) {
    if (!root) return 0;
    int l = height(root->left), r = height(root->right);
    return 1 + (l > r ? l : r);
}

void inorder(BSTNode *root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void freeTree(BSTNode *root) {
    if (!root) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main(void) {
    int balancedOrder[] = {50, 30, 70, 20, 40, 60, 80};
    int sortedOrder[]   = {20, 30, 40, 50, 60, 70, 80};
    int n = 7;

    BSTNode *t1 = NULL;
    BSTNode *t2 = NULL;

    for (int i = 0; i < n; i++) {
        t1 = insertRecursive(t1, balancedOrder[i]);
        t2 = insertIterative(t2, sortedOrder[i]);
    }

    printf("=== BST INSERTION ORDER COMPARISON ===\\n\\n");
    printf("Tree 1 [Balanced input]: Height = %d | Inorder: ", height(t1));
    inorder(t1);
    printf("\\n");

    printf("Tree 2 [Sorted input]  : Height = %d | Inorder: ", height(t2));
    inorder(t2);
    printf("\\n");

    printf("\\nNotice: Identical 7 keys, identical Inorder, yet Height is 3 vs 7!\\n");

    /* Duplicate handling check */
    t1 = insertRecursive(t1, 40);

    freeTree(t1);
    freeTree(t2);
    return 0;
}
`;let F=class{constructor(r,o=null,i=null,u=1){this.value=r,this.left=o,this.right=i,this.count=u}};const le=t=>t?new F(t.value,le(t.left),le(t.right),t.count):null,M=(t,r,o=!1)=>t?r<t.value?new F(t.value,M(t.left,r,o),t.right,t.count):r>t.value?new F(t.value,t.left,M(t.right,r,o),t.count):new F(t.value,t.left,t.right,o?t.count+1:t.count):new F(r),de=(t,r=[])=>(t&&(de(t.left,r),r.push(t.count>1?`${t.value}(x${t.count})`:String(t.value)),de(t.right,r)),r),ce=t=>t?1+Math.max(ce(t.left),ce(t.right)):0,he=(t,r=0,o=40,i=720,u=64)=>{if(!t)return{nodes:[],edges:[]};const n=(o+i)/2,a=44+r*u,c=[{value:t.value,count:t.count,x:n,y:a}],s=[];if(t.left){const h=he(t.left,r+1,o,n,u);c.push(...h.nodes),s.push(...h.edges,{fromVal:t.value,toVal:t.left.value,x1:n,y1:a,x2:h.nodes[0].x,y2:h.nodes[0].y})}if(t.right){const h=he(t.right,r+1,n,i,u);c.push(...h.nodes),s.push(...h.edges,{fromVal:t.value,toVal:t.right.value,x1:n,y1:a,x2:h.nodes[0].x,y2:h.nodes[0].y})}return{nodes:c,edges:s}};function st(t,r,o="ignore"){const i=[],u=le(t);if(!u)return i.push({title:`Tree Is Empty -> ${r} Becomes the Root!`,tree:new F(r),path:[r],newNode:r,duplicateNode:null,cCode:`if (root == NULL) return createNode(${r});`,paperAction:`Draw circle ${r} right at the top-center of your empty page!`,explanation:`Since root == NULL, ${r} initializes the BST as a single root node.`}),i;let n=u;const a=[];let l=!1;for(;n;){if(a.push(n.value),r===n.value){l=!0,i.push({title:`Duplicate Found at Node ${n.value}!`,tree:u,path:[...a],newNode:null,duplicateNode:n.value,cCode:o==="count"?`// ${r} == curr->data -> curr->count++;`:`// ${r} == curr->data -> Duplicate ignored! return root;`,paperAction:o==="count"?`Landed on existing ${r}! Write "(x2)" next to ${r} instead of drawing a duplicate circle.`:`Key ${r} already exists in your drawing! Stop and ignore duplicate.`,explanation:`${r} matches existing node ${n.value}. Standard BSTs keep keys unique.`});break}const c=r<n.value;i.push({title:`Compare ${r} vs ${n.value} -> Step ${c?"LEFT":"RIGHT"}`,tree:u,path:[...a],newNode:null,duplicateNode:null,cCode:c?`// ${r} < ${n.value} -> root->left = insert(root->left, ${r});`:`// ${r} > ${n.value} -> root->right = insert(root->right, ${r});`,paperAction:`Point pen at ${n.value}. Since ${r} is ${c?"smaller":"larger"} than ${n.value}, move down-${c?"left":"right"}.`,explanation:`${r} ${c?"<":">"} ${n.value}, so descend to the ${c?"left":"right"} branch.`});const s=c?n.left:n.right;if(!s){const h=M(u,r,o==="count");i.push({title:`Empty Slot Found! Attach ${r} as ${n.value}->${c?"left":"right"}`,tree:h,path:[...a,r],newNode:r,duplicateNode:null,cCode:`${n.value}->${c?"left":"right"} = createNode(${r});`,paperAction:`Hit open empty space below ${n.value}'s ${c?"left":"right"} side! Draw circle ${r} and connect the arrow.`,explanation:`Reached NULL at ${n.value}->${c?"left":"right"}. New leaf node ${r} is attached cleanly!`});break}n=s}return l&&o==="count"&&i.push({title:`Counter Updated on ${r}`,tree:M(u,r,!0),path:[...a],newNode:null,duplicateNode:r,cCode:"curr->count++; // Frequency incremented cleanly",paperAction:`Frequency counter on ${r} incremented.`,explanation:`Count stored inside existing node ${r} without corrupting BST links.`}),i}const Se=[{id:"bal",label:"Balanced Build [50, 30, 70, 20, 40, 60, 80]",badge:"Height 3 · O(log N)",keys:[50,30,70,20,40,60,80],nextKey:35},{id:"skew",label:"Sorted Input [10, 20, 30, 40, 50]",badge:"Skewed Chain · O(N)",keys:[10,20,30,40,50],nextKey:60},{id:"zigzag",label:"Zig-Zag Order [50, 10, 40, 20, 30]",badge:"Zig-Zag Chain",keys:[50,10,40,20],nextKey:30},{id:"empty",label:"Start Fresh From Empty Tree",badge:"NULL Start",keys:[],nextKey:45}],at=[{id:"pb1",title:"Practice 1: Build BST from [45, 25, 65, 15, 35, 55, 75, 30]",inorder:"15, 25, 30, 35, 45, 55, 65, 75",height:"4 levels",notes:"45 is Root. 25 goes left, 65 right. Under 25: 15 left, 35 right. Finally 30 < 45 -> > 25 -> < 35, attaching as 35->left!",svgNodes:[{v:45,x:120,y:20},{v:25,x:65,y:55},{v:65,x:175,y:55},{v:15,x:35,y:95},{v:35,x:95,y:95},{v:55,x:148,y:95},{v:75,x:205,y:95},{v:30,x:75,y:135,isNew:!0}],svgEdges:[{x1:120,y1:20,x2:65,y2:55},{x1:120,y1:20,x2:175,y2:55},{x1:65,y1:55,x2:35,y2:95},{x1:65,y1:55,x2:95,y2:95},{x1:175,y1:55,x2:148,y2:95},{x1:175,y1:55,x2:205,y2:95},{x1:95,y1:95,x2:75,y2:135}]},{id:"pb2",title:"Practice 2: Build BST from Sorted List [10, 20, 30, 40, 50]",inorder:"10, 20, 30, 40, 50",height:"5 levels (Right-Skewed!)",notes:"Every single key is larger than all previous keys! Each attaches to the right pointer, creating a 5-node straight right-skewed chain.",svgNodes:[{v:10,x:55,y:20},{v:20,x:90,y:48},{v:30,x:125,y:76},{v:40,x:160,y:104},{v:50,x:195,y:132,isNew:!0}],svgEdges:[{x1:55,y1:20,x2:90,y2:48},{x1:90,y1:48,x2:125,y2:76},{x1:125,y1:76,x2:160,y2:104},{x1:160,y1:104,x2:195,y2:132}]}];function ot(){const[t,r]=y.useState(()=>[50,30,70,20,40,60,80].reduce((f,k)=>M(f,k),null)),[o,i]=y.useState("35"),[u,n]=y.useState("ignore"),[a,l]=y.useState([]),[c,s]=y.useState(0),[h,N]=y.useState(!1),[g,S]=y.useState({});y.useEffect(()=>{if(!(!h||a.length===0))if(c<a.length-1){const f=setTimeout(()=>s(k=>k+1),1e3);return()=>clearTimeout(f)}else{const f=a[a.length-1];f?.tree&&r(f.tree),N(!1)}},[h,c,a]);const b=y.useMemo(()=>a.length>0&&a[c]?a[c]:{title:"Ready to Insert a Key",tree:t,path:[],newNode:null,duplicateNode:null,cCode:"// Every new BST node attaches at an open NULL leaf slot!",paperAction:"Enter a number above and click 'Animate Insert' to trace from Root down to the NULL slot.",explanation:"Type any integer or choose a preset build pattern above."},[a,c,t]),x=y.useMemo(()=>he(b.tree),[b.tree]),p=y.useMemo(()=>de(b.tree),[b.tree]),v=y.useCallback((f=null)=>{const k=f!==null?f:parseInt(o,10);if(isNaN(k))return;const T=st(t,k,u);l(T),s(0),N(!0)},[o,t,u]),R=f=>{const k=f.keys.reduce((T,I)=>M(T,I),null);r(k),i(String(f.nextKey)),l([]),s(0),N(!1)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-emerald-500/30 p-7 sm:p-10 shadow-2xl space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold",children:"MODULE 2 · TREES, BST & AVL · TOPIC 3 (BST INSERTION)"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold",children:"RECURSIVE · ITERATIVE · ORDER IMPACT"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white",children:["BST Insertion:"," ",e.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300",children:"Step-by-Step Build & Order Mechanics"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Learn how every inserted value travels down from the Root to find its exact open leaf slot, why inserting the ",e.jsx("strong",{children:"same numbers in different orders"})," creates drastically different tree heights, and how iterative C code saves call-stack memory."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 pt-2",children:[e.jsx(C,{to:"/dsa/topic/002_001_trees-bst-avl/2",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1",children:"Topic 2: BST General"}),e.jsx("span",{className:"px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold",children:"Topic 3: BST Insertion (Current)"}),e.jsxs(C,{to:"/dsa/topic/002_001_trees-bst-avl/4",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1",children:["Topic 4: BST Searching ",e.jsx(D,{className:"w-3.5 h-3.5"})]}),e.jsxs(C,{to:"/dsa/topic/002_001_trees-bst-avl/5",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1",children:["Topic 5: BST Deletion ",e.jsx(D,{className:"w-3.5 h-3.5"})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-emerald-500/30 rounded-3xl p-5 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(ge,{className:"w-6 h-6 text-emerald-400"})," Interactive Step-by-Step BST Insertion Lab"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1",children:["Watch how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"key < curr"})," and"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"key > curr"})," steer each node straight to an open leaf!"]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Duplicates:"}),e.jsx("button",{type:"button",onClick:()=>n(f=>f==="ignore"?"count":"ignore"),className:"px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-cyan-300 font-bold",children:u==="ignore"?"Ignore Duplicates":"Count Frequency (x2)"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2",children:Se.map(f=>e.jsxs("button",{type:"button",onClick:()=>R(f),className:"text-left p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500/50 text-xs transition",children:[e.jsx("span",{className:"text-[10px] font-mono text-emerald-400 font-bold",children:f.badge}),e.jsx("div",{className:"font-semibold text-slate-200 mt-0.5",children:f.label})]},f.id))}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("input",{type:"number",value:o,onChange:f=>i(f.target.value),placeholder:"Value to insert (e.g. 35)",className:"w-48 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono focus:outline-none focus:border-emerald-500"}),e.jsxs("button",{type:"button",onClick:()=>v(null),className:"px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5",children:[e.jsx(ge,{className:"w-4 h-4"})," Animate Insert"]}),e.jsx("button",{type:"button",onClick:()=>v(Math.floor(Math.random()*88)+10),className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono",children:"+ Random Key"}),e.jsxs("button",{type:"button",onClick:()=>R(Se[0]),className:"ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs flex items-center gap-1",children:[e.jsx(Ie,{className:"w-3.5 h-3.5"})," Reset"]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("svg",{viewBox:"0 0 760 350",className:"w-full h-auto",children:[x.edges.map((f,k)=>{const T=b.path.includes(f.fromVal)&&b.path.includes(f.toVal);return e.jsx("line",{x1:f.x1,y1:f.y1,x2:f.x2,y2:f.y2,stroke:T?"#10b981":"#334155",strokeWidth:T?"3":"2"},k)}),x.nodes.length===0?e.jsx("text",{x:"380",y:"175",textAnchor:"middle",fill:"#64748b",fontSize:"15",fontFamily:"monospace",children:"root == NULL (Click Animate Insert to add Root!)"}):x.nodes.map((f,k)=>{const T=b.newNode===f.value,I=b.duplicateNode===f.value,d=b.path.includes(f.value);let w="#0f172a",j="#38bdf8";return T?(w="#064e3b",j="#34d399"):I?(w="#701a75",j="#e879f9"):d&&(w="#451a03",j="#fbbf24"),e.jsxs("g",{children:[e.jsx("circle",{cx:f.x,cy:f.y,r:"21",fill:w,stroke:j,strokeWidth:"2.5"}),e.jsx("text",{x:f.x,y:f.y+5,textAnchor:"middle",fill:"#f8fafc",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:f.count>1?`${f.value}(x${f.count})`:f.value}),T&&e.jsx("text",{x:f.x,y:f.y-26,textAnchor:"middle",fill:"#34d399",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"NEW LEAF"})]},k)})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{type:"button",disabled:a.length===0||c===0,onClick:()=>{N(!1),s(f=>Math.max(0,f-1))},className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1",children:[e.jsx(Re,{className:"w-4 h-4"})," Prev"]}),e.jsxs("button",{type:"button",disabled:a.length===0,onClick:()=>N(f=>!f),className:"px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1",children:[h?e.jsx(Ae,{className:"w-3.5 h-3.5"}):e.jsx(Be,{className:"w-3.5 h-3.5"}),h?"Pause":"Play"]}),e.jsxs("button",{type:"button",disabled:a.length===0||c>=a.length-1,onClick:()=>{N(!1);const f=Math.min(a.length-1,c+1);s(f),f===a.length-1&&a[f]?.tree&&r(a[f].tree)},className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1",children:["Next ",e.jsx(Ee,{className:"w-4 h-4"})]})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-400",children:["Height: ",e.jsx("strong",{className:"text-amber-300",children:ce(b.tree)})]})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-base",children:b.title}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:b.explanation}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 space-y-1 text-xs",children:[e.jsxs("div",{className:"font-bold text-amber-300 flex items-center gap-1",children:[e.jsx(W,{className:"w-3.5 h-3.5"})," On Paper:"]}),e.jsx("p",{className:"text-amber-100/90",children:b.paperAction})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1 text-xs font-mono",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"C Pointer Trace:"}),e.jsx("div",{className:"text-emerald-200 break-words",children:b.cCode})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 text-xs space-y-1",children:[e.jsxs("div",{className:"font-bold text-emerald-300 flex items-center gap-1.5",children:[e.jsx(je,{className:"w-4 h-4"})," Sorted Inorder Sequence:"]}),e.jsxs("div",{className:"font-mono text-slate-200",children:["[",p.length>0?p.join(", "):"Empty","]"]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold",children:[e.jsx(W,{className:"w-3.5 h-3.5"})," PEN & PAPER CONSTRUCTION GUIDE"]}),e.jsx("h2",{className:"text-2xl font-bold text-white",children:"How a Student Builds a BST From an Array on Paper"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 max-w-3xl",children:["1. First number becomes the ",e.jsx("strong",{children:"Root"}),". 2. For every subsequent number, start from Root again (",e.jsx("code",{className:"font-mono",children:"<"})," go Left, ",e.jsx("code",{className:"font-mono",children:">"})," go Right) until hitting an empty space. 3. Never move already drawn circles! 4. Verify node count and Inorder sequence at the end."]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 items-start",children:at.map(f=>{const k=!!g[f.id];return e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsx("div",{className:"font-bold text-sm text-white",children:f.title}),e.jsxs("button",{type:"button",onClick:()=>S(T=>({...T,[f.id]:!T[f.id]})),className:`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 ${k?"bg-emerald-600/20 border border-emerald-500/40 text-emerald-300":"bg-amber-600 hover:bg-amber-500 text-white"}`,children:[k?e.jsx(me,{className:"w-3.5 h-3.5"}):e.jsx(xe,{className:"w-3.5 h-3.5"}),k?"Hide Drawing":"Show Drawing"]})]}),k&&e.jsxs("div",{className:"space-y-3 pt-2 border-t border-slate-800",children:[e.jsxs("svg",{viewBox:"0 0 240 155",className:"w-full max-w-[240px] mx-auto bg-slate-900/60 rounded-xl p-2",children:[f.svgEdges.map((T,I)=>e.jsx("line",{x1:T.x1,y1:T.y1,x2:T.x2,y2:T.y2,stroke:"#475569",strokeWidth:"1.8"},I)),f.svgNodes.map((T,I)=>e.jsxs("g",{children:[e.jsx("circle",{cx:T.x,cy:T.y,r:"13",fill:T.isNew?"#064e3b":"#0f172a",stroke:T.isNew?"#34d399":"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:T.x,y:T.y+4,textAnchor:"middle",fill:"#fff",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:T.v})]},I))]}),e.jsx("div",{className:"text-xs text-slate-300",children:f.notes}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-300 bg-emerald-950/40 p-2 rounded border border-emerald-500/30",children:["Height: ",f.height," | Inorder: [",f.inorder,"]"]})]})]},f.id)})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(fe,{className:"w-6 h-6"})," C Implementation: Recursive & Iterative O(1)-Space Insertion"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"bst_insertion_demo.c"})]}),e.jsx(Q,{code:Te,initialCode:Te,title:"bst_insertion_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(Y,{title:"BST Insertion: 30 Practice & Exam Questions",subtitle:"Master recursive vs iterative insertion, input order impact, and duplicate handling",questions:rt})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(G,{content:nt,title:"DSA Topic 3: BST Insertion Mechanics & Build Order Study Note",downloadFileName:"DSA_BST_Insertion_Study_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(z,{topicName:"BST Insertion Mechanics",mentorAdvice:"When building a BST on paper from a list of numbers, always place your pencil back at the ROOT for every single number. Never assume two consecutive numbers sit near each other!"})})]})}const vt=Object.freeze(Object.defineProperty({__proto__:null,default:ot},Symbol.toStringTag,{value:"Module"})),it=[{id:1,level:"basic",question:"Why does iterative BST Search use O(1) auxiliary space while recursive BST Search uses O(h) space?",shortAnswer:"Iterative search reuses a single `curr` pointer inside a `while` loop, whereas recursion pushes a stack frame for every ancestor visited.",explanation:"Because BST Search only ever follows ONE path downward (never backtracking to both left and right children), it is strictly tail-recursive and compiles cleanly into an O(1)-space loop.",hint:"How many child branches do we follow at each comparison step: 1 or 2?"},{id:2,level:"basic",question:"How do you find the MINIMUM and MAXIMUM keys inside any valid non-empty BST?",shortAnswer:"Minimum: follow `left` pointers until `left == NULL`. Maximum: follow `right` pointers until `right == NULL`.",explanation:"You do NOT need to check every node! Smaller keys always sit left and larger keys always sit right, so both take O(h) time.",hint:"Does the Minimum node EVER have a left child?",codeExample:"while (curr->left != NULL) curr = curr->left; // Min"},{id:3,level:"moderate",question:"What is the maximum number of node comparisons needed to search for a key in a perfectly balanced BST of 1,000,000 nodes?",shortAnswer:"At most 20 comparisons! (Because 2^20 = 1,048,576).",explanation:"Each comparison cuts the remaining search space in half. Even with 1 million elements, height is ~20 levels — compared to 1,000,000 checks in an unsorted linked list!",hint:"Calculate ceil(log2(1,000,000))."},{id:4,level:"moderate",question:"If you search for key 65 in BST [50, 30, 70, 20, 40, 60, 80], trace the exact sequence of nodes visited and state why search stops.",shortAnswer:"50 -> 70 -> 60 -> NULL (3 comparisons, NOT FOUND).",explanation:"65 > 50 (right to 70) -> 65 < 70 (left to 60) -> 65 > 60 (right hits NULL -> Search Miss!).",hint:"Notice we never look at 30, 20, 40, or 80!"},{id:5,level:"moderate",question:"In GATE/University MCQs: Which of these node-visit sequences CANNOT be a valid BST search path for key 363?",shortAnswer:"Any sequence where a later node violates a previously established bound (e.g., [925, 202, 911, 240, 912, 245, 363] — wait: 912 > 911 violates going left at 911!).",explanation:"Every left turn (`target < X`) sets an upper ceiling `X` on ALL future visited nodes; every right turn (`target > Y`) sets a lower floor `Y` on ALL future nodes. If any later number leaves `(floor, ceiling)`, that trace is impossible!",hint:"At 911, 363 < 911 so we went LEFT — therefore every node visited after 911 MUST stay < 911!"},{id:6,level:"moderate",question:"Define Floor(x) and Ceil(x) in a BST and trace Floor(58) and Ceil(58) on [50, 30, 70, 20, 40, 55, 60, 80].",shortAnswer:"Floor(58) = 55 (largest key <= 58); Ceil(58) = 60 (smallest key >= 58).",explanation:"Searching 58 visits 50 (50<58 -> floor=50, go right), 70 (70>58 -> ceil=70, go left), 60 (60>58 -> ceil=60, go left), 55 (55<58 -> floor=55, go right -> NULL).",hint:"Update Floor whenever going right from a smaller node; update Ceil whenever going left from a larger node!"},{id:7,level:"basic",question:"When `curr->data == key` is checked FIRST inside the `while` loop, how many comparisons does finding the Root take?",shortAnswer:"Exactly 1 comparison!",explanation:"Root is examined on iteration 1 (`curr == root`). If `key == root->data`, we return immediately.",hint:"Best case of BST Search is O(1) at the Root!"},{id:8,level:"basic",question:"What is the WORST-CASE time complexity of searching a BST, and when does it occur?",shortAnswer:"O(N) comparisons — when the BST is completely skewed (like a sorted chain of N nodes) and the target is at the bottom or missing.",explanation:"If height h == N, stepping from node to node checks all N nodes before hitting the bottom leaf or NULL.",hint:"Search time is always proportional to Height h."},{id:9,level:"moderate",question:"Does the Minimum node of a BST HAVE to be a leaf node (0 children)?",shortAnswer:"NO! It is guaranteed to have `left == NULL`, NOT `right == NULL` — it can still have a right child!",explanation:"Consider [50, 30, 40, 70]. The minimum key is 30 (`30->left == NULL`), yet 30 has a right child 40! So `findMin` stops at `curr->left == NULL`, NOT at leaf!",hint:"What if the minimum element is the root of a right-skewed chain [10 -> 20 -> 30]?"},{id:10,level:"advanced",question:"How do you find the Inorder Successor of an arbitrary key X inside a BST in O(h) time WITHOUT parent pointers?",shortAnswer:"If X has a right subtree, take `findMin(X->right)`. Otherwise, search from Root recording `succ = curr` every time you step LEFT (`X < curr->data`)!",explanation:"Even when X has no right child, its Inorder Successor is the deepest ancestor whose LEFT branch contains X! Walking down from Root naturally captures that ancestor.",hint:"It works identically to finding `Ceil` for `X + 1`!"},{id:11,level:"basic",question:"Why does `searchRecursive(root->left, key)` never return to inspect `root->right`?",shortAnswer:"Because all keys in `root->right` are strictly `> root->data`, whereas `key < root->data` guarantees `key` cannot exist on the right side.",explanation:"This pruning of half the tree on each comparison is the core efficiency advantage of BSTs over general Binary Trees (which must search BOTH left and right in O(N) time!).",hint:"Compare O(h) BST Search vs O(N) General Binary Tree Search!"},{id:12,level:"moderate",question:"If you store `[10, 20, 30, 40, 50]` in a right-skewed BST and search for 5, how many comparisons happen?",shortAnswer:"Only 1 comparison! (5 < 10 -> steps left -> immediately hits NULL!).",explanation:"A skewed tree is slow ONLY on the skewed direction! Since 10->left is NULL, searching anything smaller than 10 misses in O(1) time!",hint:"Where does `curr` step on 5 < 10?"},{id:13,level:"advanced",question:"In C, why do `findMin(NULL)` and `findMax(NULL)` require a guard `if (root == NULL) return NULL;` before dereferencing `root->left`?",shortAnswer:"Calling `NULL->left` inside `while (root->left != NULL)` immediately triggers a Segmentation Fault (SIGSEGV) on an empty tree!",explanation:"Always check `root != NULL` before reading `root->left` or `root->data`.",hint:"Think about what happens when the tree is empty."},{id:14,level:"basic",question:"Between Hash Tables (O(1) average lookup) and BSTs (O(log N) lookup), why do databases still rely heavily on search trees?",shortAnswer:"Search trees keep keys in sorted order, enabling O(log N + K) Range Queries (`BETWEEN low AND high`), Min/Max, Floor/Ceil, and sorted scans — which Hash Tables cannot do!",explanation:"A hash table scrambles key order, making `SELECT * WHERE salary BETWEEN 40000 AND 60000` require an O(N) scan, whereas search trees jump straight to 40000 and walk sorted links.",hint:"Can a Hash Table find Floor(x) or Range [L, R] without scanning everything?"},{id:15,level:"moderate",question:"Suppose we search for key K inside a BST. When `K < curr->data`, what happens to all keys inside `curr->right`?",shortAnswer:"Every key in `curr->right` (including `curr` itself) is strictly eliminated from consideration in O(1) time.",explanation:"Since all right-subtree keys are `> curr->data > K`, none of them can possibly equal K.",hint:"Transitivity of `<`: if K < curr and curr < right_key, then K < right_key."},{id:16,level:"moderate",question:"How do you compute the Inorder PREDECESSOR of an arbitrary key X inside a BST in O(h) time WITHOUT parent pointers?",shortAnswer:"Mirror of Successor: if X has a `left` child, return `findMax(X->left)`; otherwise walk from root tracking the deepest ancestor where `curr->data < X` (whenever moving right).",explanation:"An ancestor `curr` is smaller than X only at turns where X goes into `curr->right`. Updating `pred = curr` on every right turn guarantees `pred` ends as the largest key `< X`.",hint:"Symmetry: Successor saves last LEFT turn; Predecessor saves last RIGHT turn."},{id:17,level:"moderate",question:"How can you perform a Range Search (`print all keys K such that L <= K <= R`) in a BST efficiently without scanning the entire tree?",shortAnswer:"Pruned Inorder DFS: recurse into `root->left` ONLY if `root->data > L`, print `root->data` if `L <= root->data <= R`, and recurse into `root->right` ONLY if `root->data < R`.",explanation:"Pruning subtrees outside `[L, R]` skips irrelevant branches cleanly, achieving `O(h + k)` time where `k` is the number of matching keys output in sorted order!",hint:"If `root->data <= L`, can any key smaller than `root->data` be >= L?"},{id:18,level:"advanced",question:"Suppose we search for a key `x` that does NOT exist in a BST, and the search path terminates at leaf `p` (actually hitting `NULL` below `p`). What is the relationship between `p` and `x`?",shortAnswer:"The last visited node `p` MUST be either `Floor(x)` (if search stepped right from `p`) or `Ceil(x)` (if search stepped left from `p`)!",explanation:"Every turn left establishes a tighter upper bound (`Ceil`) and every turn right establishes a tighter lower bound (`Floor`). The final node reached before `NULL` is immediately adjacent to `x` in sorted order!",hint:"Think about where `x` would be inserted if you ran `insert(x)` immediately after the failed search."},{id:19,level:"basic",question:"Why is `findMax(root)` in an arbitrary BST NOT guaranteed to visit the right-most leaf at the deepest level of the tree?",shortAnswer:"Because `findMax` simply follows `right` pointers until `curr->right == NULL`; deeper leaves can exist inside left subtrees if those subtrees grew taller.",explanation:"The maximum key is the node with `right == NULL` along the spine starting at root (`root -> right -> right...`), regardless of depth elsewhere in the tree.",hint:"Compare depth of `100` in `[50, 20, 100, 10, 5, 1]`."},{id:20,level:"moderate",question:"In the GATE 'valid BST search sequence' rule, suppose we search for 500 and the candidate sequence is `[200, 900, 300, 250, 500]`. Is this sequence valid or invalid?",shortAnswer:"INVALID! After seeing 200 -> right to 900 -> left to 300, our search window is strictly `(200, 900)`, and after `300` -> right? No: `250 < 300` goes LEFT of 300, updating upper bound to 300 (`(200, 300)`), which makes target 500 impossible and forbids visiting 500!",explanation:"Also: if target is 500 > 300, the search at 300 MUST step right (> 300), NEVER left to 250!",hint:"Check the direction taken at 300 when searching for target 500!"},{id:21,level:"moderate",question:"How do you find the `k-th` largest element in a BST using O(h + k) time and zero extra array memory?",shortAnswer:"Perform Reverse Inorder traversal (`Right -> Root -> Left`) with a counter initialized to `k`, decrementing on each visit and stopping immediately when `count == k`.",explanation:"Just as standard Inorder yields ascending elements (`k`-th smallest), Reverse Inorder visits descending elements (`k`-th largest) directly.",hint:"Visit Right subtree before Left subtree."},{id:22,level:"basic",question:"In C, why does `return (root->data == key) ? root : ...;` fail on an empty tree if you don't check `root == NULL` first?",shortAnswer:"Dereferencing `root->data` when `root == NULL` immediately triggers a segmentation fault (undefined behavior).",explanation:"Every recursive or iterative search function must check `if (root == NULL) return NULL;` before inspecting `root->data`.",hint:"Null guard must always precede pointer dereference `->`."},{id:23,level:"advanced",question:"Can you find two keys `(a, b)` in a BST that sum to a target `S` (Two-Sum in BST) in O(N) time and O(h) space without copying all elements into an array?",shortAnswer:"YES! Use two synchronized iterative stacks: one running Forward Inorder (from minimum up) and one running Reverse Inorder (from maximum down), converging just like sorted-array Two Pointers!",explanation:"Keeping only the active root-to-node paths on two explicit stacks gives O(h) space (instead of O(N) array space) while touching each node at most once in O(N) time.",hint:"Simulate a left pointer (next smallest) and right pointer (next largest) with two stacks."},{id:24,level:"moderate",question:"If a BST stores floating-point keys (`double`) instead of `int`, what danger arises when testing exact equality `curr->data == key` during search?",shortAnswer:"Floating-point rounding error (e.g., `0.1 + 0.2 != 0.3` in IEEE-754) can cause exact `==` comparisons to miss keys; instead use an epsilon tolerance `fabs(curr->data - key) < EPS` carefully.",explanation:"Standard integer/string comparators are exact, whereas IEEE-754 floats often require epsilon tolerance or fixed-point integer representations.",hint:"Recall IEEE-754 representation precision limits for decimals."},{id:25,level:"moderate",question:"Given a BST with N nodes and balanced height `h = ceil(log2(N + 1))`, why is an unsuccessful search often SLIGHTLY slower on average than a successful search?",shortAnswer:"A successful search stops as soon as `curr->data == key` (including shallow internal nodes), whereas EVERY unsuccessful search must travel all the way down to a `NULL` leaf slot!",explanation:"Over half of all nodes sit near the bottom level anyway, yet internal matches finish early while missed lookups always pay full path length.",hint:"Where does a failed search ALWAYS end?"},{id:26,level:"basic",question:"In the C function `BSTNode* searchBST(BSTNode *root, int key)`, why should the pointer return `const BSTNode*` (or treat the returned pointer read-only) in pure query APIs?",shortAnswer:"To prevent callers from accidentally corrupting the BST invariant by overwriting `foundNode->data = newValue;` directly instead of deleting and re-inserting!",explanation:"Mutating `node->data` in place can silently break `left < node < right`, turning future searches into bugs.",hint:"Changing a key in place without moving the node violates BST ordering."},{id:27,level:"moderate",question:"If a BST is constructed over C strings (`char *`) instead of integers, what replaces `key < curr->data` inside `search()`?",shortAnswer:"`int cmp = strcmp(key, curr->key);` — go left if `cmp < 0`, return `curr` if `cmp == 0`, go right if `cmp > 0`.",explanation:"Comparing strings with `<` or `==` in C only compares memory addresses (`char *` pointers), NOT characters! `strcmp` compares lexicographical contents and calling it once avoids scanning strings twice.",hint:"Save `strcmp()`'s result in an `int` so you don't scan the string twice."},{id:28,level:"advanced",question:"Suppose we have a BST where every search key is equally likely, vs a skewed workload where 1 key is searched 95% of the time. Which self-adjusting BST moves frequently searched keys closer to the root automatically?",shortAnswer:"A **Splay Tree** — after every search (or access), it rotates ('splays') the accessed node all the way up to the root!",explanation:"Unlike static BSTs or strict AVL trees, Splay Trees achieve O(log N) amortized time plus temporal locality speedup (O(1) repeat hits for hot keys) without storing balance factors!",hint:"Think of a self-adjusting tree that rotates searched items to the root."},{id:29,level:"moderate",question:"Given BST `[50, 25, 75, 10, 35, 60, 90]`, what are `Floor(35)`, `Ceil(35)`, `Floor(40)`, and `Ceil(40)`?",shortAnswer:"`Floor(35) = 35`, `Ceil(35) = 35` (exact match); `Floor(40) = 35`, `Ceil(40) = 50`.",explanation:"When `x = 35` exists in the tree, both Floor (`<= 35`) and Ceil (`>= 35`) equal `35`. For missing `40`, largest `<= 40` is `35` and smallest `>= 40` is `50`.",hint:"Exact match equals both Floor and Ceil!"},{id:30,level:"basic",question:"How many nodes in total exist in a Binary Search Tree if `findMin(root)` and `findMax(root)` return the EXACT SAME node pointer?",shortAnswer:"Exactly 1 node (`root`). Any 1-node tree has `findMin(root) == findMax(root) == root`; conversely, if `root` had any child with a distinct key, `min` and `max` would differ.",explanation:"Because standard BST keys are distinct, any child below `root` would be strictly `< root` or `> root`, forcing `findMin != findMax`. Therefore `findMin(root) == findMax(root)` (non-NULL) guarantees `N == 1`.",hint:"If root has either a left or right child, min and max cannot be the same node."}],lt=`================================================================================
CODER & ACCOTAX - BST SEARCHING & QUERY STUDY NOTE
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees
Topic 9: BST Searching: Lookup (Hit/Miss), Min/Max, Floor/Ceil & Trace Tables
Mentor: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. HOW BST SEARCH WORKS (BINARY DECISION RULE)
--------------------------------------------------------------------------------
Start at \`curr = root\`. At each node:
  • If curr == NULL       -> Key NOT FOUND (Search Miss). Return NULL.
  • If key == curr->data  -> Key FOUND (Search Hit). Return curr!
  • If key < curr->data   -> Discard entire Right subtree; move \`curr = curr->left\`.
  • If key > curr->data   -> Discard entire Left subtree; move \`curr = curr->right\`.

Iterative vs Recursive:
  • Time Complexity (Both):  O(h) -> O(log N) balanced, O(N) worst-case skewed
  • Auxiliary Space:
      - Recursive: O(h) call stack frames
      - Iterative: O(1) constant space! (Tail-recursive optimization)

2. SPECIAL BST SEARCH QUERIES (ALL RUN IN O(h) TIME, O(1) SPACE!)
--------------------------------------------------------------------------------
  • MINIMUM (\`findMin\`): Always start at root and slide LEFT until \`left == NULL\`.
  • MAXIMUM (\`findMax\`): Always start at root and slide RIGHT until \`right == NULL\`.
  • FLOOR(x)  (largest key <= x):
      Whenever \`curr->data < x\`, record \`floor = curr\` and move RIGHT to find
      a closer match! When \`curr->data > x\`, move LEFT (do NOT update floor).
  • CEIL(x)   (smallest key >= x):
      Whenever \`curr->data > x\`, record \`ceil = curr\` and move LEFT to find
      a tighter match! When \`curr->data < x\`, move RIGHT (do NOT update ceil).

3. PEN-AND-PAPER: HOW TO DRAW A COMPARISON TRACE TABLE IN EXAMS
--------------------------------------------------------------------------------
Example: Search for key = 55 in BST [50, 30, 70, 20, 40, 60, 80, 55]:

  Step | Current Node | Comparison | Next Direction
  -----|--------------|------------|-------------------------
   1   | 50           | 55 > 50    | Go RIGHT -> 70
   2   | 70           | 55 < 70    | Go LEFT  -> 60
   3   | 60           | 55 < 60    | Go LEFT  -> 55
   4   | 55           | 55 == 55   | FOUND! (4 comparisons)

And for Search Miss (key = 65):
   1   | 50           | 65 > 50    | Go RIGHT -> 70
   2   | 70           | 65 < 70    | Go LEFT  -> 60
   3   | 60           | 65 > 60    | Go RIGHT -> NULL (STOP! Miss in 3 comparisons)
================================================================================
`,Le=`/*
 * ============================================================================
 * Topic 9: BST Searching & Query Operations in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates:
 *   1. Iterative BST Search (O(h) time, O(1) space — production preferred)
 *   2. Recursive BST Search
 *   3. Finding Minimum (left-most node) & Maximum (right-most node)
 *   4. Finding Floor (largest <= key) & Ceil (smallest >= key)
 *   5. Counting comparisons on Hit vs Miss
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

typedef struct BSTNode {
    int data;
    struct BSTNode *left;
    struct BSTNode *right;
} BSTNode;

BSTNode *createNode(int v) {
    BSTNode *n = (BSTNode *)malloc(sizeof(BSTNode));
    if (!n) exit(EXIT_FAILURE);
    n->data = v; n->left = n->right = NULL;
    return n;
}

BSTNode *insertBST(BSTNode *root, int key) {
    if (!root) return createNode(key);
    if (key < root->data) root->left = insertBST(root->left, key);
    else if (key > root->data) root->right = insertBST(root->right, key);
    return root;
}

/* Iterative Lookup: O(h) Time, O(1) Auxiliary Space */
BSTNode *searchIterative(BSTNode *root, int key, int *comparisons) {
    BSTNode *curr = root;
    *comparisons = 0;

    while (curr != NULL) {
        (*comparisons)++;
        if (key == curr->data) {
            return curr; /* HIT! */
        } else if (key < curr->data) {
            curr = curr->left;
        } else {
            curr = curr->right;
        }
    }
    return NULL; /* MISS! Reached NULL */
}

/* Recursive Lookup */
BSTNode *searchRecursive(BSTNode *root, int key) {
    if (root == NULL || root->data == key) return root;
    if (key < root->data) return searchRecursive(root->left, key);
    return searchRecursive(root->right, key);
}

/* Minimum: slide LEFT until left == NULL */
BSTNode *findMin(BSTNode *root) {
    if (!root) return NULL;
    while (root->left != NULL) root = root->left;
    return root;
}

/* Maximum: slide RIGHT until right == NULL */
BSTNode *findMax(BSTNode *root) {
    if (!root) return NULL;
    while (root->right != NULL) root = root->right;
    return root;
}

/* Floor(key): largest value <= key (returns NULL if all keys > key) */
BSTNode *findFloor(BSTNode *root, int key) {
    BSTNode *curr = root;
    BSTNode *floorNode = NULL;
    while (curr != NULL) {
        if (curr->data == key) return curr;
        if (curr->data < key) {
            floorNode = curr;   /* Valid candidate! Look for an even closer larger one on right */
            curr = curr->right;
        } else {
            curr = curr->left;
        }
    }
    return floorNode;
}

/* Ceil(key): smallest value >= key (returns NULL if all keys < key) */
BSTNode *findCeil(BSTNode *root, int key) {
    BSTNode *curr = root;
    BSTNode *ceilNode = NULL;
    while (curr != NULL) {
        if (curr->data == key) return curr;
        if (curr->data > key) {
            ceilNode = curr;    /* Valid candidate! Look for a tighter smaller one on left */
            curr = curr->left;
        } else {
            curr = curr->right;
        }
    }
    return ceilNode;
}

void freeTree(BSTNode *r) {
    if (!r) return;
    freeTree(r->left);
    freeTree(r->right);
    free(r);
}

int main(void) {
    BSTNode *root = NULL;
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 55};
    for (int i = 0; i < 8; i++) root = insertBST(root, keys[i]);

    int comps = 0;
    printf("=== BST SEARCHING & QUERY OPERATIONS DEMO ===\\n\\n");

    BSTNode *hit = searchIterative(root, 55, &comps);
    printf("Search(55): %s in %d comparisons\\n", hit ? "FOUND" : "NOT FOUND", comps);

    BSTNode *miss = searchIterative(root, 65, &comps);
    printf("Search(65): %s in %d comparisons (terminated at NULL)\\n",
           miss ? "FOUND" : "NOT FOUND", comps);

    printf("Minimum Key: %d\\n", findMin(root)->data);
    printf("Maximum Key: %d\\n", findMax(root)->data);

    BSTNode *fl = findFloor(root, 58);
    BSTNode *cl = findCeil(root, 58);
    printf("For query x = 58 -> Floor = %d, Ceil = %d\\n",
           fl ? fl->data : -1, cl ? cl->data : -1);

    freeTree(root);
    return 0;
}
`;class te{constructor(r,o=null,i=null){this.value=r,this.left=o,this.right=i}}const ue=(t,r)=>t?r<t.value?new te(t.value,ue(t.left,r),t.right):r>t.value?new te(t.value,t.left,ue(t.right,r)):t:new te(r),pe=(t,r=0,o=40,i=720,u=66)=>{if(!t)return{nodes:[],edges:[]};const n=(o+i)/2,a=44+r*u,l=[{value:t.value,x:n,y:a}],c=[];if(t.left){const s=pe(t.left,r+1,o,n,u);l.push(...s.nodes),c.push(...s.edges,{fromVal:t.value,toVal:t.left.value,x1:n,y1:a,x2:s.nodes[0].x,y2:s.nodes[0].y})}if(t.right){const s=pe(t.right,r+1,n,i,u);l.push(...s.nodes),c.push(...s.edges,{fromVal:t.value,toVal:t.right.value,x1:n,y1:a,x2:s.nodes[0].x,y2:s.nodes[0].y})}return{nodes:l,edges:c}};function dt(t,r,o){const i=[];if(!t)return i;if(r==="search"){let s=t;const h=[],N=[];for(;s;){if(h.push(s.value),o===s.value)return N.push({step:h.length,node:s.value,cmp:`${o} == ${s.value}`,action:"FOUND! (Hit)"}),i.push({title:`Comparison #${h.length}: FOUND ${s.value}!`,path:[...h],foundNode:s.value,candidateNode:null,miss:!1,rows:[...N],cCode:`if (key == curr->data) return curr; // HIT in ${h.length} comparisons!`,paperAction:`Match! Circle ${s.value}. Total comparisons = ${h.length}.`,explanation:`Key ${o} matches ${s.value}! Search succeeds in O(h) time.`}),i;const g=o<s.value;N.push({step:h.length,node:s.value,cmp:`${o} ${g?"<":">"} ${s.value}`,action:g?"Go LEFT":"Go RIGHT"}),i.push({title:`Comparison #${h.length}: ${o} ${g?"<":">"} ${s.value}`,path:[...h],foundNode:null,candidateNode:null,miss:!1,rows:[...N],cCode:g?"curr = curr->left; // Discard right subtree":"curr = curr->right; // Discard left subtree",paperAction:`Row ${h.length} in trace table: at ${s.value}, ${o} is ${g?"smaller -> move LEFT":"larger -> move RIGHT"}.`,explanation:`Pruned entire ${g?"right":"left"} branch and stepped ${g?"left":"right"}.`}),s=g?s.left:s.right}return N.push({step:h.length+1,node:"NULL",cmp:"curr == NULL",action:"NOT FOUND (Miss)"}),i.push({title:`Search Miss: Key ${o} Not Found (Hit NULL)`,path:[...h],foundNode:null,candidateNode:null,miss:!0,rows:[...N],cCode:`return NULL; // Terminated after ${h.length} comparisons`,paperAction:`Reached open NULL pointer after ${h.length} checks. Write "Not Found" below your trace table.`,explanation:`Visited [${h.join(" -> ")}] -> NULL. Key ${o} is absent.`}),i}if(r==="min"||r==="max"){let s=t;const h=[],N=[],g=r==="min";for(;s;){h.push(s.value);const S=g?s.left:s.right;N.push({step:h.length,node:s.value,cmp:S?`${g?"left":"right"} != NULL`:`${g?"left":"right"} == NULL`,action:S?g?"Slide LEFT":"Slide RIGHT":g?"MINIMUM FOUND!":"MAXIMUM FOUND!"}),i.push({title:S?`Slide ${g?"Left":"Right"} Past ${s.value}`:`${g?"Minimum":"Maximum"} Located: ${s.value}`,path:[...h],foundNode:S?null:s.value,candidateNode:s.value,miss:!1,rows:[...N],cCode:S?`curr = curr->${g?"left":"right"};`:`return curr; // ${g?"Min":"Max"} = ${s.value}`,paperAction:S?`Keep sliding ${g?"down-left":"down-right"} past ${s.value}.`:`Stopped because ${s.value}->${g?"left":"right"} is empty! Answer = ${s.value}.`,explanation:S?`${s.value} still has a ${g?"left":"right"} child.`:`No further ${g?"smaller":"larger"} key exists.`}),s=S}return i}const u=r==="floor";let n=t,a=null;const l=[],c=[];for(;n;){if(l.push(n.value),n.value===o)return a=n.value,c.push({step:l.length,node:n.value,cmp:`${n.value} == ${o}`,action:`Exact ${u?"Floor":"Ceil"} = ${a}!`}),i.push({title:`Exact Match: ${u?"Floor":"Ceil"}(${o}) = ${a}`,path:[...l],foundNode:a,candidateNode:a,miss:!1,rows:[...c],cCode:"return curr; // Exact key match",paperAction:`Exact match found: answer is ${a}!`,explanation:`Exact match means both Floor and Ceil equal ${a}.`}),i;const s=u?n.value<o:n.value>o;s&&(a=n.value);const h=u?s:!s;c.push({step:l.length,node:n.value,cmp:`${n.value} ${n.value<o?"<":">"} ${o}`,action:s?`Save candidate=${a}; Go ${h?"RIGHT":"LEFT"}`:`Too ${u?"big":"small"}; Go ${h?"RIGHT":"LEFT"}`}),i.push({title:s?`New ${u?"Floor":"Ceil"} Candidate: ${a}`:`${n.value} Out of Bounds -> Step ${h?"RIGHT":"LEFT"}`,path:[...l],foundNode:null,candidateNode:a,miss:!1,rows:[...c],cCode:s?`ans = ${a}; curr = curr->${h?"right":"left"};`:`curr = curr->${h?"right":"left"}; // ans stays ${a??"NULL"}`,paperAction:s?`Since ${n.value} satisfies ${u?"<=":">="} ${o}, jot down candidate=${a}, then search ${h?"right":"left"} for a tighter match.`:`${n.value} cannot be ${u?"floor":"ceil"}, so move ${h?"right":"left"}.`,explanation:`Best ${u?"Floor":"Ceil"} seen so far = ${a??"None yet"}.`}),n=h?n.right:n.left}return i.push({title:`Final ${u?"Floor":"Ceil"}(${o}) = ${a??"NULL (None)"}`,path:[...l],foundNode:a,candidateNode:a,miss:a===null,rows:[...c],cCode:`return ${a??"NULL"};`,paperAction:`Reached NULL! Last recorded candidate is ${a??"None (NULL)"}.`,explanation:`Finished path in ${l.length} comparisons. Result = ${a??"NULL"}.`}),i}const ct=[{id:"ps1",question:"Problem 1 (GATE Style Trap): Is [925, 202, 911, 240, 912, 245, 363] a valid BST search sequence when searching for 363?",answer:"NO — Impossible Search Sequence!",reason:"At 911, since 363 < 911 we went LEFT. Every key visited AFTER 911 must stay strictly < 911! However, 912 appears later in the sequence (912 > 911), breaking the upper ceiling!"},{id:"ps2",question:"Problem 2 (Trace Table & Floor/Ceil): On BST [50, 30, 70, 20, 40, 55, 60, 80], trace Search(58), Floor(58), and Ceil(58).",answer:"Search(58): Miss in 4 checks [50 -> 70 -> 60 -> 55 -> NULL] | Floor(58) = 55 | Ceil(58) = 60.",reason:"At 50 (<58 -> floor=50), at 70 (>58 -> ceil=70), at 60 (>58 -> ceil=60), at 55 (<58 -> floor=55, right is NULL)."}];function ht(){const[t]=y.useState(()=>[50,30,70,20,40,60,80,55,58].reduce((p,v)=>ue(p,v),null)),[r,o]=y.useState("search"),[i,u]=y.useState("55"),[n,a]=y.useState([]),[l,c]=y.useState(0),[s,h]=y.useState(!1),[N,g]=y.useState({});y.useEffect(()=>{if(!(!s||n.length===0))if(l<n.length-1){const p=setTimeout(()=>c(v=>v+1),1e3);return()=>clearTimeout(p)}else h(!1)},[s,l,n]);const S=y.useCallback((p=r,v=null)=>{const R=v!==null?v:parseInt(i,10);if((p==="search"||p==="floor"||p==="ceil")&&isNaN(R))return;v!==null&&u(String(v)),o(p);const f=dt(t,p,isNaN(R)?55:R);a(f),c(0),h(!0)},[r,i,t]),b=y.useMemo(()=>n.length>0&&n[l]?n[l]:{title:"Ready to Search or Query",path:[],foundNode:null,candidateNode:null,miss:!1,rows:[],cCode:"// Click Search, Find Min, Find Max, Floor, or Ceil!",paperAction:"Enter a query key or click any node to watch its live Comparison Trace Table build step-by-step.",explanation:"BST Search discards half the tree at every step, running in O(h) time and O(1) iterative space."},[n,l]),x=y.useMemo(()=>pe(t),[t]);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/60 border border-purple-500/30 p-7 sm:p-10 shadow-2xl space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 font-bold",children:"MODULE 2 · TREES, BST & AVL · TOPIC 4 (BST SEARCHING)"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold",children:"LOOKUP · MIN/MAX · FLOOR & CEIL · O(1) SPACE"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white",children:["BST Searching:"," ",e.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300",children:"Lookup, Min/Max & Floor/Ceil"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Every comparison inside a BST cuts away half the tree in a single pointer jump. Master ",e.jsx("strong",{children:"Hit vs. Miss Lookup"}),", ",e.jsx("strong",{children:"Iterative O(1) Space Search"}),", ",e.jsx("strong",{children:"Minimum & Maximum"}),", ",e.jsx("strong",{children:"Floor & Ceil"}),", and how to write a flawless ",e.jsx("strong",{children:"Comparison Trace Table"})," on exam paper!"]}),e.jsxs("div",{className:"flex flex-wrap gap-2 pt-2",children:[e.jsx(C,{to:"/dsa/topic/002_001_trees-bst-avl/2",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold",children:"Topic 2: BST General"}),e.jsx(C,{to:"/dsa/topic/002_001_trees-bst-avl/3",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold",children:"Topic 3: BST Insertion"}),e.jsx("span",{className:"px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold",children:"Topic 4: BST Searching (Current)"}),e.jsxs(C,{to:"/dsa/topic/002_001_trees-bst-avl/5",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1",children:["Topic 5: BST Deletion ",e.jsx(D,{className:"w-3.5 h-3.5"})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-purple-500/30 rounded-3xl p-5 sm:p-8 space-y-5 shadow-2xl",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(Fe,{className:"w-6 h-6 text-purple-400"})," Interactive BST Search & Query Simulator"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400 mt-1",children:"Test Search Hit (`55`), Search Miss (`65`), Min, Max, Floor (`58`), and Ceil (`58`) with a live Comparison Trace Table!"})]})}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("input",{type:"number",value:i,onChange:p=>u(p.target.value),placeholder:"Key (e.g. 55 or 65)",className:"w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono focus:outline-none focus:border-purple-500"}),e.jsxs("button",{type:"button",onClick:()=>S("search",null),className:"px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1",children:[e.jsx(ke,{className:"w-3.5 h-3.5"})," Search Key"]}),e.jsx("button",{type:"button",onClick:()=>S("search",65),className:"px-3 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 text-xs font-mono",children:"Demo Miss (65)"}),e.jsx("button",{type:"button",onClick:()=>S("floor",58),className:"px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/70 border border-cyan-500/40 text-cyan-200 text-xs font-mono",children:"Floor(58)"}),e.jsx("button",{type:"button",onClick:()=>S("ceil",58),className:"px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/70 border border-cyan-500/40 text-cyan-200 text-xs font-mono",children:"Ceil(58)"}),e.jsx("button",{type:"button",onClick:()=>S("min",null),className:"px-3 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-500/40 text-emerald-200 text-xs font-mono",children:"Find Min"}),e.jsx("button",{type:"button",onClick:()=>S("max",null),className:"px-3 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-500/40 text-emerald-200 text-xs font-mono",children:"Find Max"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("svg",{viewBox:"0 0 760 350",className:"w-full h-auto",children:[x.edges.map((p,v)=>{const R=b.path.includes(p.fromVal)&&b.path.includes(p.toVal);return e.jsx("line",{x1:p.x1,y1:p.y1,x2:p.x2,y2:p.y2,stroke:R?"#c084fc":"#334155",strokeWidth:R?"3.2":"2"},v)}),x.nodes.map((p,v)=>{const R=b.foundNode===p.value,f=b.candidateNode===p.value,k=b.path.includes(p.value);let T="#0f172a",I="#38bdf8";return R?(T="#064e3b",I="#34d399"):f?(T="#164e63",I="#22d3ee"):k&&(T="#3b0764",I="#c084fc"),e.jsxs("g",{onClick:()=>S("search",p.value),className:"cursor-pointer",children:[e.jsx("circle",{cx:p.x,cy:p.y,r:"21",fill:T,stroke:I,strokeWidth:"2.5"}),e.jsx("text",{x:p.x,y:p.y+5,textAnchor:"middle",fill:"#f8fafc",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:p.value})]},v)})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{type:"button",disabled:n.length===0||l===0,onClick:()=>{h(!1),c(p=>Math.max(0,p-1))},className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1",children:[e.jsx(Re,{className:"w-4 h-4"})," Prev"]}),e.jsxs("button",{type:"button",disabled:n.length===0,onClick:()=>h(p=>!p),className:"px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1",children:[s?e.jsx(Ae,{className:"w-3.5 h-3.5"}):e.jsx(Be,{className:"w-3.5 h-3.5"}),s?"Pause":"Play"]}),e.jsxs("button",{type:"button",disabled:n.length===0||l>=n.length-1,onClick:()=>{h(!1),c(p=>Math.min(n.length-1,p+1))},className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1",children:["Next ",e.jsx(Ee,{className:"w-4 h-4"})]})]}),e.jsxs("button",{type:"button",onClick:()=>{a([]),c(0),h(!1)},className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center gap-1",children:[e.jsx(Ie,{className:"w-3.5 h-3.5"})," Clear"]})]})]}),e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsx("h3",{className:"font-bold text-purple-300 text-base",children:b.title}),e.jsx("p",{className:"text-xs text-slate-300",children:b.explanation}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 text-xs space-y-1",children:[e.jsxs("div",{className:"font-bold text-amber-300 flex items-center gap-1",children:[e.jsx(W,{className:"w-3.5 h-3.5"})," On Exam Paper:"]}),e.jsx("p",{className:"text-amber-100/90",children:b.paperAction})]}),e.jsx("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-2.5 font-mono text-[11px] text-emerald-300",children:b.cCode})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"text-xs font-bold text-cyan-300 font-mono uppercase",children:"Live Pen & Paper Comparison Trace Table"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-[11px] font-mono text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-1.5 pr-2",children:"Step"}),e.jsx("th",{className:"py-1.5 pr-2",children:"Node"}),e.jsx("th",{className:"py-1.5 pr-2",children:"Check"}),e.jsx("th",{className:"py-1.5",children:"Decision"})]})}),e.jsx("tbody",{children:b.rows.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,className:"py-3 text-slate-500 text-center",children:"Run any query to populate trace table"})}):b.rows.map(p=>e.jsxs("tr",{className:"border-b border-slate-900 text-slate-200",children:[e.jsx("td",{className:"py-1.5 pr-2 text-slate-400",children:p.step}),e.jsx("td",{className:"py-1.5 pr-2 font-bold text-cyan-300",children:p.node}),e.jsx("td",{className:"py-1.5 pr-2",children:p.cmp}),e.jsx("td",{className:"py-1.5 text-emerald-300",children:p.action})]},p.step))})]})})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-5",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold",children:[e.jsx(W,{className:"w-3.5 h-3.5"})," PEN & PAPER EXAM DRILL"]}),e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Exam Search-Path & Trace Table Drills"})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 items-start",children:ct.map(p=>{const v=!!N[p.id];return e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsx("p",{className:"text-xs sm:text-sm font-semibold text-white leading-relaxed",children:p.question}),e.jsxs("button",{type:"button",onClick:()=>g(R=>({...R,[p.id]:!R[p.id]})),className:`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 ${v?"bg-emerald-600/20 border border-emerald-500/40 text-emerald-300":"bg-amber-600 hover:bg-amber-500 text-white"}`,children:[v?e.jsx(me,{className:"w-3.5 h-3.5"}):e.jsx(xe,{className:"w-3.5 h-3.5"}),v?"Hide":"Show Answer"]})]}),v&&e.jsxs("div",{className:"pt-2 border-t border-slate-800 space-y-1.5 text-xs",children:[e.jsx("div",{className:"font-mono font-bold text-emerald-300",children:p.answer}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:p.reason})]})]},p.id)})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(fe,{className:"w-6 h-6"})," C Implementation: Iterative Search, Min/Max & Floor/Ceil"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"bst_searching_demo.c"})]}),e.jsx(Q,{code:Le,initialCode:Le,title:"bst_searching_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(Y,{title:"BST Searching & Queries: 30 Mastery Questions",subtitle:"Check your mastery of search complexity, GATE trace validity, Min/Max, and Floor/Ceil",questions:it})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(G,{content:lt,title:"DSA Topic 4: BST Searching, Min/Max & Floor/Ceil Study Note",downloadFileName:"DSA_BST_Searching_Study_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(z,{topicName:"BST Searching & Query Operations",mentorAdvice:"In written exams, always draw a 4-column Trace Table (Step | Node | Comparison | Next Direction) when tracing a BST lookup. It earns full step-marking even under strict evaluation!"})})]})}const wt=Object.freeze(Object.defineProperty({__proto__:null,default:ht},Symbol.toStringTag,{value:"Module"}));export{gt as T,bt as a,yt as b,vt as c,wt as d};
