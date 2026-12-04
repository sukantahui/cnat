import{b as v,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as A}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as B}from"./FAQTemplate-16IfroqC.js";import{P as U}from"./PlainTextPrint-C6NaUtnE.js";import{E as $}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const Q=[{id:1,question:"In what order are nodes visited during a Preorder traversal of a binary tree?",options:["Root -> Left Subtree -> Right Subtree","Left Subtree -> Root -> Right Subtree","Left Subtree -> Right Subtree -> Root","Level by level from top to bottom"],answer:"Root -> Left Subtree -> Right Subtree",explanation:"Preorder processes the current Root node first, then recursively traverses the entire Left subtree, and finally the Right subtree."},{id:2,question:"Which traversal produces keys in strictly non-decreasing (sorted) order when run on a valid Binary Search Tree (BST)?",options:["Inorder (Left -> Root -> Right)","Preorder (Root -> Left -> Right)","Postorder (Left -> Right -> Root)","Level-Order (Breadth-First Search)"],answer:"Inorder (Left -> Root -> Right)",explanation:"Because every key in the left subtree is smaller than the root and every key in the right subtree is larger, visiting Left, then Root, then Right emits BST values in sorted ascending order."},{id:3,question:"Given the 7-node perfect binary tree with root 50, left child 30 (children 20, 40), and right child 70 (children 60, 80), what is its Postorder traversal?",options:["20, 40, 30, 60, 80, 70, 50","50, 30, 20, 40, 70, 60, 80","20, 30, 40, 50, 60, 70, 80","50, 30, 70, 20, 40, 60, 80"],answer:"20, 40, 30, 60, 80, 70, 50",explanation:"Postorder visits Left, then Right, then Root: left subtree gives 20, 40, 30; right subtree gives 60, 80, 70; and root 50 is emitted last."},{id:4,question:"What is the Level-Order traversal of the tree with root 50, left child 30 (children 20, 40), and right child 70 (children 60, 80)?",options:["50, 30, 70, 20, 40, 60, 80","50, 30, 20, 40, 70, 60, 80","20, 30, 40, 50, 60, 70, 80","20, 40, 60, 80, 30, 70, 50"],answer:"50, 30, 70, 20, 40, 60, 80",explanation:"Level-Order (BFS) visits level 0 (50), then level 1 left-to-right (30, 70), then level 2 left-to-right (20, 40, 60, 80)."},{id:5,question:"Which auxiliary data structure is naturally required to implement a Breadth-First Level-Order traversal?",options:["A FIFO Queue","A LIFO Stack","A Min-Heap","A Hash Table"],answer:"A FIFO Queue",explanation:"A First-In First-Out (FIFO) queue ensures shallower nodes enqueued earlier are dequeued and expanded before deeper child nodes."},{id:6,question:"When implementing iterative Preorder traversal using an explicit stack, why must `curr->right` be pushed BEFORE `curr->left`?",options:["Because a stack is LIFO, pushing right first guarantees left sits on top and is popped first","Because C structs always store right pointers before left pointers","Because pushing left first causes an infinite loop","Because preorder visits the right subtree before the left subtree"],answer:"Because a stack is LIFO, pushing right first guarantees left sits on top and is popped first",explanation:"Since a stack pops the most recently pushed item (LIFO), pushing right then left ensures the left child is popped and processed immediately next."},{id:7,question:"Which tree traversal order is the ONLY safe recursive order for calling `free(node)` when deallocating an entire binary tree in C?",options:["Postorder (Left -> Right -> Root)","Preorder (Root -> Left -> Right)","Inorder (Left -> Root -> Right)","Level-Order without tracking children"],answer:"Postorder (Left -> Right -> Root)",explanation:"Freeing a parent before visiting its children creates a Use-After-Free bug when reading `root->left` or `root->right`. Postorder frees both subtrees first, then frees the parent safely."},{id:8,question:"In iterative Inorder traversal (`while (curr != NULL || !isEmpty(st))`), what happens immediately after popping a node `curr` from the stack and printing it?",options:["Set `curr = curr->right` to explore its right subtree","Set `curr = curr->left` to re-scan its left subtree","Push `curr` back onto the stack","Reset the stack and terminate the loop"],answer:"Set `curr = curr->right` to explore its right subtree",explanation:"When a node is popped in iterative Inorder, its entire left subtree has already been processed; printing it completes Left and Root, so control moves to `curr->right`."},{id:9,question:"In single-stack iterative Postorder traversal, what is the purpose of the `lastVisited` pointer?",options:["To distinguish whether a peeked parent's right subtree has already been traversed or still needs to be visited","To count how many leaf nodes exist in the tree","To link sibling nodes together into a circular list","To replace the stack completely with O(1) memory"],answer:"To distinguish whether a peeked parent's right subtree has already been traversed or still needs to be visited",explanation:"Without `lastVisited`, returning from a right child to a peeked parent would infinitely re-enter the right subtree instead of popping and printing the parent."},{id:10,question:"What is the time complexity of Preorder, Inorder, Postorder, and Level-Order traversals on a binary tree with N nodes?",options:["O(N) for all four traversals","O(N log N) for DFS and O(N) for BFS","O(log N) for balanced trees and O(N) for skewed trees","O(N^2) for recursive traversals and O(N) for iterative traversals"],answer:"O(N) for all four traversals",explanation:"Every traversal visits each of the N nodes a constant number of times and performs O(1) work per node (push/pop or enqueue/dequeue), yielding Theta(N) time."},{id:11,question:"What is the worst-case auxiliary space complexity of recursive DFS (Preorder/Inorder/Postorder) on a right-skewed binary tree of N nodes?",options:["O(N) due to N active stack frames on the call stack","O(log N) regardless of tree shape","O(1) because tail recursion eliminates all frames","O(N^2) due to storing pointers at each level"],answer:"O(N) due to N active stack frames on the call stack",explanation:"A skewed tree of N nodes has height N - 1, so recursion reaches depth N simultaneously on the call stack before unwinding."},{id:12,question:"What is the maximum number of nodes that can reside in the Level-Order BFS queue at the same time in a Perfect Binary Tree of N nodes?",options:["Approximately N/2 (specifically (N + 1) / 2 leaf nodes on the last level)","At most log2(N) nodes","At most 2 nodes","Always exactly 1 node"],answer:"Approximately N/2 (specifically (N + 1) / 2 leaf nodes on the last level)",explanation:"In a perfect binary tree, the bottom level contains (N + 1) / 2 leaves, and all of them occupy the BFS queue simultaneously before being dequeued."},{id:13,question:"What is the auxiliary space complexity of Level-Order BFS on a skewed (chain) binary tree of N nodes?",options:["O(1), because each level contains at most 1 node","O(N), because all ancestors remain in the queue","O(log N), matching the tree height","O(N log N), due to dynamic queue resizing"],answer:"O(1), because each level contains at most 1 node",explanation:"In a skewed tree, each node has at most one child, so dequeueing a node enqueues at most one child; the queue size never exceeds 1."},{id:14,question:"Why is a dynamic linked-list queue (or dynamically resizable circular queue) preferred over a fixed-size array queue for general Level-Order traversal in C?",options:["A fixed array queue can overflow on wide trees whose level width exceeds the hard-coded capacity","A fixed array queue cannot store pointers to TreeNode","A linked-list queue runs in O(1) total time for the entire tree instead of O(N)","A linked-list queue never requires calling free() in C"],answer:"A fixed array queue can overflow on wide trees whose level width exceeds the hard-coded capacity",explanation:"Because a tree's maximum level width can reach up to ~N/2 nodes, a fixed static buffer risks buffer overflow or truncation, whereas a dynamic queue adapts to any width."},{id:15,question:"In a dynamic linked-list queue in C, what subtle bug occurs in `dequeue()` if the final node is removed and `q->rear` is NOT reset to `NULL`?",options:["`q->rear` becomes a dangling pointer to freed memory, corrupting subsequent `enqueue()` calls","The tree nodes themselves are freed prematurely","The queue immediately switches from FIFO to LIFO order","`q->front` automatically points back to the root node"],answer:"`q->rear` becomes a dangling pointer to freed memory, corrupting subsequent `enqueue()` calls",explanation:"When `q->front` becomes NULL after freeing the last QueueNode, failing to set `q->rear = NULL` leaves `rear` pointing to freed heap memory, causing Undefined Behavior on the next `enqueue`."},{id:16,question:"How do you modify standard Level-Order BFS in C to print nodes grouped strictly level by level (each level on a new line)?",options:["Snapshot `int levelCount = q->size` at the start of each outer loop and dequeue exactly `levelCount` nodes in an inner loop","Sort the queue after every dequeue operation","Use two stacks instead of a queue","Restart traversal from the root for each level"],answer:"Snapshot `int levelCount = q->size` at the start of each outer loop and dequeue exactly `levelCount` nodes in an inner loop",explanation:"Taking `levelCount = q->size` before expanding the level freezes the exact count of nodes belonging to the current depth while children added inside the inner loop belong to the next depth."},{id:17,question:"Which pair of traversals is sufficient to uniquely reconstruct ANY binary tree with distinct node values?",options:["Inorder combined with either Preorder or Postorder","Preorder combined with Postorder only","Level-Order combined with Preorder only (without Inorder)","Any single traversal alone"],answer:"Inorder combined with either Preorder or Postorder",explanation:"Preorder or Postorder identifies the root, while Inorder partitions the remaining nodes into exact Left and Right subtrees. Preorder + Postorder alone is ambiguous when a node has a single child."},{id:18,question:"Why might an engineer replace recursive DFS with an explicit heap-allocated stack in production C systems?",options:["To prevent OS thread call-stack overflow (SIGSEGV) when processing deeply skewed trees with hundreds of thousands of nodes","Because C does not support recursive function calls on pointers","To reduce the asymptotic time complexity from O(N) to O(log N)","Because recursive functions cannot return void"],answer:"To prevent OS thread call-stack overflow (SIGSEGV) when processing deeply skewed trees with hundreds of thousands of nodes",explanation:"The OS call stack is fixed and small (often 1-8 MB). A deeply skewed tree can exhaust stack space, whereas an explicit heap stack grows up to available RAM."},{id:19,question:"Which traversal naturally corresponds to evaluating a postfix (Reverse Polish) mathematical expression tree?",options:["Postorder (Left -> Right -> Root)","Preorder (Root -> Left -> Right)","Inorder (Left -> Root -> Right)","Level-Order (BFS)"],answer:"Postorder (Left -> Right -> Root)",explanation:"To evaluate an operator at the Root, both Left and Right operand subtrees must be evaluated first—which is precisely Postorder."},{id:20,question:"If a binary tree has 1 node (only the root with value 99), how do Preorder, Inorder, Postorder, and Level-Order outputs compare?",options:["All four traversals emit the exact same single value: 99","Preorder emits 99 first, while Postorder emits nothing","Level-Order fails because there are no children to enqueue","Inorder emits NULL before 99"],answer:"All four traversals emit the exact same single value: 99",explanation:"With empty left and right subtrees, visiting Root before, between, or after NULL subtrees—or level 0 only—all produce the single element 99."},{id:21,question:"What happens if `enqueue(q, NULL)` is accidentally called for missing child pointers in Level-Order traversal without a NULL check?",options:["Dereferencing `curr->data` or `curr->left` after dequeuing NULL causes a segmentation fault unless explicitly guarded","The queue automatically ignores NULL pointers in C","The tree automatically balances itself","It converts BFS into Inorder traversal"],answer:"Dereferencing `curr->data` or `curr->left` after dequeuing NULL causes a segmentation fault unless explicitly guarded",explanation:"Pushing NULL pointers into the queue is unnecessary for standard traversal and crashes on `curr->data` unless `if (curr == NULL) continue;` is checked (a trick used only in completeness checks or serialization)."},{id:22,question:"When resizing an explicit dynamic array stack via `realloc(st->items, newCap * sizeof(TreeNode*))`, what is the safe C coding practice?",options:["Assign `realloc` result to a temporary pointer first and check for NULL before overwriting `st->items`","Pass `NULL` as the size argument to shrink the stack automatically","Call `free(st->items)` immediately before calling `realloc(st->items, ...)`","Never check the return value because `realloc` cannot fail"],answer:"Assign `realloc` result to a temporary pointer first and check for NULL before overwriting `st->items`",explanation:"If `realloc` fails and returns NULL, assigning directly to `st->items` loses the only pointer to the original buffer, causing a memory leak."},{id:23,question:"Which traversal order can serialize a general binary tree (when NULL markers are recorded) or clone a tree top-down in a single pass?",options:["Preorder (Root -> Left -> Right)","Inorder (Left -> Root -> Right)","Postorder only without recursion","Reverse Inorder only"],answer:"Preorder (Root -> Left -> Right)",explanation:"Preorder processes the Root before creating its Left and Right subtrees, making top-down cloning and serialization with NULL sentinels straightforward."},{id:24,question:"In the 7-node tree (root 50, left 30 [20, 40], right 70 [60, 80]), how many nodes are pushed onto the stack before the VERY FIRST node is printed in iterative Inorder traversal?",options:["3 nodes (50, 30, 20)","1 node (50)","2 nodes (50, 30)","7 nodes (the entire tree)"],answer:"3 nodes (50, 30, 20)",explanation:"Iterative Inorder drills down the left spine from 50 -> 30 -> 20, pushing all 3 nodes onto the stack before popping and printing 20 first."},{id:25,question:"For the same 7-node tree (root 50, left 30 [20, 40], right 70 [60, 80]), which node is printed FIRST in Preorder, Inorder, Postorder, and Level-Order respectively?",options:["Preorder: 50, Inorder: 20, Postorder: 20, Level-Order: 50","Preorder: 20, Inorder: 20, Postorder: 50, Level-Order: 50","Preorder: 50, Inorder: 30, Postorder: 20, Level-Order: 20","Preorder: 50, Inorder: 50, Postorder: 50, Level-Order: 50"],answer:"Preorder: 50, Inorder: 20, Postorder: 20, Level-Order: 50",explanation:"Preorder and Level-Order begin at root 50. Inorder and Postorder descend to the leftmost leaf 20 before printing any node."},{id:26,question:"How does Reverse Inorder traversal (Right → Root → Left) order keys when executed on a valid Binary Search Tree?",options:["Strictly descending order (largest to smallest)","Strictly ascending order (smallest to largest)","Level-by-level top to bottom","Leaves before internal nodes"],answer:"Strictly descending order (largest to smallest)",explanation:"Standard Inorder (Left → Root → Right) yields ascending sorted keys. Reversing the recursive calls to Right → Root → Left visits the maximum key first and descends to the minimum."},{id:27,question:"Which binary tree traversal technique achieves O(N) time and TRUE O(1) auxiliary space (no recursion stack and no explicit heap stack)?",options:["Morris Inorder Traversal using temporary threaded right pointers","Level-Order BFS using a linked-list queue","Two-stack iterative Postorder traversal","Standard recursive Preorder traversal"],answer:"Morris Inorder Traversal using temporary threaded right pointers",explanation:"Morris Traversal temporarily links each node's inorder predecessor's `right` pointer back to the current node, allowing upward return without storing an explicit or call stack, then restores the `NULL` pointer on the second visit."},{id:28,question:"Given Preorder = [A, B, D, E, C, F] and Inorder = [D, B, E, A, F, C], what is the Postorder traversal of this binary tree?",options:["[D, E, B, F, C, A]","[D, B, E, F, C, A]","[A, B, D, E, C, F]","[E, D, B, F, C, A]"],answer:"[D, E, B, F, C, A]",explanation:"Root is `A` (first in Preorder). Splitting Inorder around `A` gives left subtree [D, B, E] (root `B`, left `D`, right `E`) and right subtree [F, C] (root `C`, left `F`). Visiting Left → Right → Root yields D, E, B, F, C, A."},{id:29,question:"Can Preorder and Postorder traversals ALONE uniquely reconstruct an arbitrary binary tree when every node value is distinct?",options:["No — not unless every internal node is guaranteed to have either 0 or 2 children (a Full Binary Tree)","Yes — any two traversals always uniquely determine any binary tree","Only if the tree is right-skewed","Yes, provided Level-Order has odd height"],answer:"No — not unless every internal node is guaranteed to have either 0 or 2 children (a Full Binary Tree)",explanation:"If node `X` has a single child `Y`, both `X -> left(Y)` and `X -> right(Y)` produce identical Preorder `[X, Y]` and Postorder `[Y, X]`. Without Inorder (or the Full Binary Tree constraint), single-child direction is ambiguous."},{id:30,question:"In a Zig-Zag (Spiral) Level-Order traversal using two stacks `s1` (left-to-right levels) and `s2` (right-to-left levels), in which order should children be pushed onto `s2` when popping from `s1`?",options:["Push `curr->left` FIRST, then `curr->right`","Push `curr->right` FIRST, then `curr->left`","Push `curr->right` only if it is a leaf","Sorting the array before pushing"],answer:"Push `curr->left` FIRST, then `curr->right`",explanation:"Stacks reverse order (LIFO). Pushing `left` then `right` onto `s2` makes `s2` pop `right` before `left` on the next level, producing right-to-left spiral order."}],V=`================================================================================\r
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
`,q=`/**\r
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
`,O=[{val:50,x:320,y:54,left:30,right:70,level:0,role:"Root"},{val:30,x:180,y:144,left:20,right:40,level:1,role:"Internal"},{val:70,x:460,y:144,left:60,right:80,level:1,role:"Internal"},{val:20,x:110,y:234,left:null,right:null,level:2,role:"Leaf"},{val:40,x:250,y:234,left:null,right:null,level:2,role:"Leaf"},{val:60,x:390,y:234,left:null,right:null,level:2,role:"Leaf"},{val:80,x:530,y:234,left:null,right:null,level:2,role:"Leaf"}],f=Object.fromEntries(O.map(h=>[h.val,h])),M=[{from:50,to:30,dir:"L"},{from:50,to:70,dir:"R"},{from:30,to:20,dir:"L"},{from:30,to:40,dir:"R"},{from:70,to:60,dir:"L"},{from:70,to:80,dir:"R"}],T={inorder:{label:"Inorder (L-Root-R)",short:"L → Root → R",accent:"cyan",expected:[20,30,40,50,60,70,80],summary:"Visits Left subtree, then Root, then Right subtree. Yields sorted ascending order on any BST."},preorder:{label:"Preorder (Root-L-R)",short:"Root → L → R",accent:"sky",expected:[50,30,20,40,70,60,80],summary:"Visits Root first, then Left subtree, then Right subtree. Ideal for cloning or prefix serialization."},postorder:{label:"Postorder (L-R-Root)",short:"L → R → Root",accent:"emerald",expected:[20,40,30,60,80,70,50],summary:"Visits both Left and Right subtrees before Root. Mandatory order for safe heap deallocation freeTree()."},levelorder:{label:"Level-Order (BFS Queue)",short:"Depth 0 → 1 → 2",accent:"amber",expected:[50,30,70,20,40,60,80],summary:"Scans level-by-level from left to right using a FIFO Dynamic Linked-List Queue."}};function W(h,y){const l=[];if(h==="levelorder"){const t=[50],n=[];for(l.push({title:"Initialize Dynamic Queue",activeNode:50,auxType:"queue",auxItems:t.map(s=>({val:s,tag:"Root"})),output:[],message:"Allocate DynamicQueue on the heap and enqueue(root = 50). Front = 50, Rear = 50.",codeLine:"enqueue(q, root); // Queue: [50]",isDone:!1});t.length>0;){const s=t.shift(),o=f[s];n.push(s),l.push({title:`Dequeue & Visit ${s}`,activeNode:s,auxType:"queue",auxItems:t.map(g=>({val:g,tag:`L${f[g].level}`})),output:[...n],message:`Dequeue front QueueNode(${s}), free its QueueNode wrapper, and append ${s} to output.`,codeLine:`TreeNode *curr = dequeue(q); printf("%d ", ${s});`,isDone:!1});const a=[];o.left!==null&&(t.push(o.left),a.push(o.left)),o.right!==null&&(t.push(o.right),a.push(o.right)),a.length>0&&l.push({title:`Enqueue Children of ${s}`,activeNode:s,auxType:"queue",auxItems:t.map(g=>({val:g,tag:`L${f[g].level}`})),output:[...n],message:`Node ${s} has children [${a.join(", ")}]. Enqueue left then right at rear of DynamicQueue.`,codeLine:`if (curr->left) enqueue(q, ${o.left}); if (curr->right) enqueue(q, ${o.right});`,isDone:!1})}return l.push({title:"Level-Order BFS Complete",activeNode:null,auxType:"queue",auxItems:[],output:[...n],message:`DynamicQueue is empty (front == NULL, rear == NULL). Call freeQueue(&q). Final output: [${n.join(", ")}].`,codeLine:"freeQueue(&q); // Zero heap leaks!",isDone:!0}),l}if(y==="recursive"){const t=[],n=[],s=h==="preorder"?"preorderRec":h==="inorder"?"inorderRec":"postorderRec";l.push({title:`Ready: ${T[h].label} (Recursive)`,activeNode:null,auxType:"callstack",auxItems:[],output:[],message:`Click Step Forward to invoke ${s}(50) and observe CPU Call Stack frames push and unwind.`,codeLine:`${s}(root); // root = 50`,isDone:!1});const o=a=>{if(a===null)return;const g=f[a],m={val:a,tag:`${s}(${a})`,phase:"Entered"};t.push(m),l.push({title:`Push Frame: ${s}(${a})`,activeNode:a,auxType:"callstack",auxItems:t.map(c=>({val:c.val,tag:`${c.tag} · ${c.phase}`})),output:[...n],message:`Call stack pushes activation frame for node ${a}.`,codeLine:`void ${s}(TreeNode *root /* ${a} */)`,isDone:!1}),h==="preorder"&&(n.push(a),m.phase="Printed Root",l.push({title:`Visit Root ${a}`,activeNode:a,auxType:"callstack",auxItems:t.map(c=>({val:c.val,tag:`${c.tag} · ${c.phase}`})),output:[...n],message:`Preorder processes Root BEFORE children: emit ${a} to output.`,codeLine:`printf("%d ", root->data); // emits ${a}`,isDone:!1})),g.left!==null&&(m.phase="Wait Left",o(g.left)),h==="inorder"&&(n.push(a),m.phase="Printed Root",l.push({title:`Left Done → Visit Root ${a}`,activeNode:a,auxType:"callstack",auxItems:t.map(c=>({val:c.val,tag:`${c.tag} · ${c.phase}`})),output:[...n],message:`Left subtree of ${a} finished. Inorder now emits ${a} before entering right subtree.`,codeLine:`printf("%d ", root->data); // emits ${a}`,isDone:!1})),g.right!==null&&(m.phase="Wait Right",o(g.right)),h==="postorder"&&(n.push(a),m.phase="Printed Root",l.push({title:`L & R Done → Visit Root ${a}`,activeNode:a,auxType:"callstack",auxItems:t.map(c=>({val:c.val,tag:`${c.tag} · ${c.phase}`})),output:[...n],message:`Both subtrees of ${a} finished. Postorder now emits ${a} safely.`,codeLine:`printf("%d ", root->data); // emits ${a}`,isDone:!1})),t.pop()};return o(50),l.push({title:`Recursive ${h.toUpperCase()} Complete`,activeNode:null,auxType:"callstack",auxItems:[],output:[...n],message:`All Call Stack frames unwound. Final traversal output: [${n.join(", ")}].`,codeLine:`// Done: ${n.join(" ")}`,isDone:!0}),l}const d=[],x=[];if(h==="preorder")for(d.push(50),l.push({title:"Initialize Explicit Stack",activeNode:50,auxType:"stack",auxItems:d.map(t=>({val:t,tag:"Node*"})),output:[],message:"Push root node 50 onto explicit heap-allocated NodeStack.",codeLine:"pushStack(st, root); // Stack: [50]",isDone:!1});d.length>0;){const t=d.pop(),n=f[t];x.push(t),l.push({title:`Pop & Visit ${t}`,activeNode:t,auxType:"stack",auxItems:d.map(o=>({val:o,tag:"Node*"})),output:[...x],message:`Pop ${t} from top of explicit stack and emit ${t} to output.`,codeLine:`TreeNode *curr = popStack(st); printf("%d ", ${t});`,isDone:!1});const s=[];n.right!==null&&(d.push(n.right),s.push(`R:${n.right}`)),n.left!==null&&(d.push(n.left),s.push(`L:${n.left}`)),s.length>0&&l.push({title:`Push Children of ${t} (Right then Left)`,activeNode:t,auxType:"stack",auxItems:d.map(o=>({val:o,tag:"Node*"})),output:[...x],message:`Push right child (${n.right}) BEFORE left child (${n.left}) so LIFO pops ${n.left} next!`,codeLine:"pushStack(st, curr->right); pushStack(st, curr->left);",isDone:!1})}else if(h==="inorder"){let t=50;for(l.push({title:"Initialize Iterative Inorder",activeNode:50,auxType:"stack",auxItems:[],output:[],message:"Set curr = root (50) and allocate empty explicit NodeStack.",codeLine:"TreeNode *curr = root;",isDone:!1});t!==null||d.length>0;){for(;t!==null;)d.push(t),l.push({title:`Drill Left Spine: Push ${t}`,activeNode:t,auxType:"stack",auxItems:d.map(s=>({val:s,tag:"Wait Root"})),output:[...x],message:`Push ${t} onto stack and advance curr = curr->left (${f[t].left??"NULL"}).`,codeLine:`pushStack(st, ${t}); curr = curr->left;`,isDone:!1}),t=f[t].left;t=d.pop(),x.push(t);const n=f[t].right;l.push({title:`Pop & Emit ${t}, Pivot Right`,activeNode:t,auxType:"stack",auxItems:d.map(s=>({val:s,tag:"Wait Root"})),output:[...x],message:`Left spine hit NULL. Pop ${t}, emit ${t}, and set curr = curr->right (${n??"NULL"}).`,codeLine:`curr = popStack(st); printf("%d ", ${t}); curr = curr->right;`,isDone:!1}),t=n}}else if(h==="postorder"){let t=50,n=null;for(l.push({title:"Initialize Single-Stack Postorder",activeNode:50,auxType:"stack",auxItems:[],output:[],message:"Set curr = root (50) and lastVisited = NULL.",codeLine:"TreeNode *curr = root, *lastVisited = NULL;",isDone:!1});t!==null||d.length>0;)if(t!==null)d.push(t),l.push({title:`Drill Left: Push ${t}`,activeNode:t,auxType:"stack",auxItems:d.map(s=>({val:s,tag:"Pending"})),output:[...x],message:`Push ${t} onto stack and move curr = curr->left (${f[t].left??"NULL"}).`,codeLine:`pushStack(st, ${t}); curr = curr->left;`,isDone:!1}),t=f[t].left;else{const s=d[d.length-1],o=f[s];o.right!==null&&n!==o.right?(l.push({title:`Peek ${s}: Explore Right (${o.right})`,activeNode:s,auxType:"stack",auxItems:d.map(a=>({val:a,tag:a===s?"Peek Right":"Pending"})),output:[...x],message:`Top node ${s} has unvisited right child ${o.right} (lastVisited=${n??"NULL"}). Move curr = ${o.right}.`,codeLine:`curr = topNode->right; // visit ${o.right} before ${s}`,isDone:!1}),t=o.right):(d.pop(),x.push(s),n=s,l.push({title:`Pop & Emit ${s}`,activeNode:s,auxType:"stack",auxItems:d.map(a=>({val:a,tag:"Pending"})),output:[...x],message:`Top node ${s}'s right subtree is ${o.right===null?"NULL":`already visited (${n})`}. Pop & emit ${s}; lastVisited = ${s}.`,codeLine:`printf("%d ", ${s}); lastVisited = popStack(st);`,isDone:!1}))}}return l.push({title:`Iterative ${h.toUpperCase()} Complete`,activeNode:null,auxType:"stack",auxItems:[],output:[...x],message:`Explicit stack is empty. Call freeStack(&st). Final output: [${x.join(", ")}].`,codeLine:"freeStack(&st); // Zero heap leaks!",isDone:!0}),l}function K(){const h=v.useRef([]),[y,l]=v.useState("inorder"),[d,x]=v.useState("recursive"),[t,n]=v.useState(0),[s,o]=v.useState(!1),[a,g]=v.useState(950);v.useEffect(()=>{const r=new IntersectionObserver(i=>{i.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.08});return h.current.forEach(i=>{i&&r.observe(i)}),()=>r.disconnect()},[]);const m=r=>{r&&!h.current.includes(r)&&h.current.push(r)},c=v.useMemo(()=>W(y,d),[y,d]),N=Math.min(t,c.length-1),u=c[N]||c[0];v.useEffect(()=>{if(!s)return;if(N>=c.length-1){o(!1);return}const r=setTimeout(()=>{n(i=>Math.min(i+1,c.length-1))},a);return()=>clearTimeout(r)},[s,N,c.length,a]);const P=r=>{o(!1),l(r),n(0)},I=r=>{o(!1),x(r),n(0)},F=()=>{o(!1),n(r=>Math.min(r+1,c.length-1))},E=()=>{o(!1),n(r=>Math.max(r-1,0))},C=()=>{o(!1),n(0)},D=v.useMemo(()=>new Set(u.auxItems.map(r=>r.val)),[u]),j=v.useMemo(()=>{const r={};return u.output.forEach((i,p)=>{r[i]=p+1}),r},[u]),w=T[y];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🌲"}),e.jsx("span",{children:"DSA Segment 2 · Topic 1"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Recursive & Iterative Traversals: Inorder, Preorder, Postorder, and Level-Order (using dynamic queue)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed",children:"Master every way to walk a binary tree in C: trace recursive call-stack frames, replace recursion with explicit heap stacks to stop stack overflows, and sweep trees floor-by-floor with a dynamic linked-list queue."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-201"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Plain-English Analogy & Teacher's Desk"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor: Sukanta Hui · Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🏛️"})," The Two Ways to Inspect a Multi-Wing Museum"]}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed",children:["Imagine you are an inspector walking through a branching museum where every hall splits into a ",e.jsx("strong",{children:"Left Wing"})," and a ",e.jsx("strong",{children:"Right Wing"}),". You need to log every room exactly once without getting lost:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/25 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"1. Depth-First Walk (Stack of Breadcrumbs)"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["You follow one hallway all the way to the farthest dead end before backtracking. At each fork, you drop a breadcrumb on a ",e.jsx("strong",{children:"Stack"})," so you remember where to turn back:"]}),e.jsxs("ul",{className:"text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Preorder (Root-L-R):"})," Sign the room logbook the moment you walk in, then inspect Left, then Right."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Inorder (L-Root-R):"})," Inspect the entire Left wing first, sign this room's logbook on your way through, then inspect Right."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Postorder (L-R-Root):"})," Wait until BOTH wings are checked and cleared before signing and locking this room behind you."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/25 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300",children:"2. Level-Order Sweep (Waiting-Line Queue)"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Instead of diving deep into one wing, you carry a clipboard with a ",e.jsx("strong",{children:"FIFO Waiting Line (Dynamic Queue)"}),":"]}),e.jsxs("ul",{className:"text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Start at the Ground Lobby (Level 0) and write its two staircases at the back of your queue."}),e.jsx("li",{children:"Visit every room on Floor 1 from left to right, adding their staircases to the back of the queue."}),e.jsx("li",{children:"Only after Floor 1 is completely finished do you move down to Floor 2!"})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, recursive Inorder, Preorder, and Postorder are only four lines of C code! Why do we bother writing longer iterative versions with an explicit stack?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Great question, Swadeep! Every recursive call pushes an activation frame onto your thread's OS Call Stack, which is usually capped at 1 to 8 MB. If a tree is right-skewed with 500,000 nodes, recursion crashes with a stack overflow (SIGSEGV). An explicit stack allocated on the heap grows dynamically with RAM and never overflows the call stack.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And when I coded iterative Preorder yesterday, my output came out Root-Right-Left until I pushed ",e.jsx("code",{className:"text-sky-300 font-mono",children:"curr->right"})," BEFORE ",e.jsx("code",{className:"text-sky-300 font-mono",children:"curr->left"}),"! Because a stack is LIFO, the last pointer pushed is the first one popped.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Abhronila:"})," ",e.jsx("em",{children:"“What about iterative Postorder, Sir? In Inorder we pop the node immediately after the left spine, so why can't we do that in Postorder?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because in Postorder the parent must wait for its RIGHT subtree too, Abhronila! We ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"peek()"})," the stack top and check a ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"lastVisited"})," pointer: if the right child exists and wasn't just visited, we go right first; only otherwise do we pop and print—just like how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"freeTree()"})," must free children before freeing the parent.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-400",children:"Debangshu:"})," ",e.jsxs("em",{children:["“And for Level-Order BFS, if we build a dynamic linked-list queue in C, we must remember to reset ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->rear = NULL"})," when the last node is dequeued—otherwise ",e.jsx("code",{className:"text-rose-300 font-mono",children:"rear"})," becomes a dangling pointer!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Sharp catch, Debangshu! Let's step through all four traversals visually on our 7-node tree below and watch the Stack and Queue change in real time.”"})]})]})]})]})}),e.jsx("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," 7-Node Binary Tree Traversal Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Switch traversal modes, toggle Recursive Call Stack vs Iterative Heap Stack, and step through every pointer state."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300",children:["Order: ",e.jsx("strong",{className:"text-white",children:w.short})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300",children:["Visited: ",e.jsxs("strong",{className:"text-white",children:[u.output.length,"/7"]})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300",children:["Step: ",e.jsxs("strong",{className:"text-white",children:[N+1,"/",c.length]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:Object.entries(T).map(([r,i])=>{const p=y===r;return e.jsx("button",{onClick:()=>P(r),className:`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all border ${p?"bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/60":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:i.label},r)})}),y!=="levelorder"?e.jsxs("div",{className:"flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>I("recursive"),className:`px-3 py-1.5 rounded-lg transition-all ${d==="recursive"?"bg-sky-500/20 border border-sky-400/50 text-sky-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Recursive (Call Stack)"}),e.jsx("button",{onClick:()=>I("iterative"),className:`px-3 py-1.5 rounded-lg transition-all ${d==="iterative"?"bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Iterative (Explicit Stack)"})]}):e.jsx("div",{className:"px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold",children:"Iterative BFS · Dynamic Linked Queue"})]}),e.jsxs("div",{className:"text-xs text-slate-300 bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{children:w.summary}),e.jsxs("span",{className:"font-mono text-cyan-400",children:["Target: [",w.expected.join(", "),"]"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 border border-slate-800 rounded-xl p-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:E,disabled:N===0,className:"px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 text-xs font-mono border border-slate-700 transition-all",children:"⏮ Step Back"}),e.jsx("button",{onClick:F,disabled:N>=c.length-1,className:"px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-slate-950 font-bold text-xs font-mono transition-all shadow-md",children:"⏭ Step Forward"}),e.jsx("button",{onClick:()=>o(r=>!r),className:`px-3.5 py-2 rounded-lg text-xs font-mono font-bold border transition-all ${s?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25"}`,children:s?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:C,className:"px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:"↺ Reset"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"Speed:"}),[{label:"Slow",ms:1450},{label:"Normal",ms:950},{label:"Fast",ms:480}].map(r=>e.jsx("button",{onClick:()=>g(r.ms),className:`px-2.5 py-1 rounded border transition-all ${a===r.ms?"bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:r.label},r.label))]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono text-slate-400 px-1 mb-2",children:[e.jsx("span",{children:"7-Node Binary Tree Topology"}),e.jsx("span",{className:"text-cyan-400",children:u.title})]}),e.jsxs("svg",{viewBox:"0 0 640 285",className:"w-full h-auto max-h-[300px]",children:[M.map(r=>{const i=f[r.from],p=f[r.to],b=u.activeNode===p.val,R=j[i.val]&&j[p.val];return e.jsxs("g",{children:[e.jsx("line",{x1:i.x,y1:i.y,x2:p.x,y2:p.y,stroke:b?"#22d3ee":R?"#10b981":"#334155",strokeWidth:b?3:2,strokeDasharray:"none"}),e.jsx("text",{x:(i.x+p.x)/2+(r.dir==="L"?-12:12),y:(i.y+p.y)/2-2,textAnchor:"middle",fontSize:"10",fontFamily:"monospace",fill:"#64748b",children:r.dir})]},`${r.from}-${r.to}`)}),O.map(r=>{const i=u.activeNode===r.val,p=j[r.val],b=!!p,R=D.has(r.val);let L="#0f172a",k="#475569",S="#e2e8f0";return i?(L="#083344",k="#22d3ee",S="#cffafe"):b?(L="#064e3b",k="#34d399",S="#d1fae5"):R&&(L="#1e293b",k="#f59e0b",S="#fde68a"),e.jsxs("g",{children:[i&&e.jsx("circle",{cx:r.x,cy:r.y,r:"26",fill:"none",stroke:"#22d3ee",strokeWidth:"2",className:"active-ring"}),e.jsx("circle",{cx:r.x,cy:r.y,r:"22",fill:L,stroke:k,strokeWidth:i?3:2}),e.jsx("text",{x:r.x,y:r.y+5,textAnchor:"middle",fontSize:"14",fontWeight:"bold",fontFamily:"monospace",fill:S,children:r.val}),b&&e.jsxs("g",{children:[e.jsx("circle",{cx:r.x+19,cy:r.y-18,r:"10",fill:"#10b981",stroke:"#022c22",strokeWidth:"1.5"}),e.jsxs("text",{x:r.x+19,y:r.y-14.5,textAnchor:"middle",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",fill:"#022c22",children:["#",p]})]}),e.jsxs("text",{x:r.x,y:r.y+36,textAnchor:"middle",fontSize:"9",fontFamily:"monospace",fill:"#64748b",children:["L",r.level," · ",r.role]})]},r.val)})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-900 border border-cyan-400 inline-block"})," Active Node"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-slate-800 border border-amber-400 inline-block"})," In Stack / Queue"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-900 border border-emerald-400 inline-block"})," Emitted (#Order)"]})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-amber-300 uppercase tracking-wider",children:u.auxType==="queue"?"Dynamic Queue (FIFO · Front → Rear)":u.auxType==="callstack"?"CPU Call Stack (LIFO · Bottom → Top)":"Explicit Heap Stack (LIFO · Bottom → Top)"}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Size: ",u.auxItems.length]})]}),u.auxItems.length===0?e.jsx("div",{className:"min-h-[148px] flex items-center justify-center rounded-xl border border-dashed border-slate-800 text-xs font-mono text-slate-500",children:u.isDone?"Auxiliary container empty & freed":"Container is currently empty"}):u.auxType==="queue"?e.jsx("div",{className:"min-h-[148px] flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 content-start",children:u.auxItems.map((r,i)=>e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("div",{className:"px-3 py-2 rounded-lg bg-amber-950/40 border border-amber-500/40 text-center min-w-[64px]",children:[e.jsx("div",{className:"text-[9px] font-mono text-amber-400",children:i===0?"FRONT":i===u.auxItems.length-1?"REAR":r.tag}),e.jsx("div",{className:"text-sm font-bold font-mono text-amber-200",children:r.val})]}),i<u.auxItems.length-1&&e.jsx("span",{className:"text-slate-600 font-mono text-xs",children:"→"})]},`${r.val}-${i}`))}):e.jsx("div",{className:"min-h-[148px] flex flex-col-reverse gap-1.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80",children:u.auxItems.map((r,i)=>{const p=i===u.auxItems.length-1;return e.jsxs("div",{className:`px-3 py-2 rounded-lg border flex items-center justify-between text-xs font-mono ${p?"bg-sky-950/60 border-sky-400 text-sky-200 font-bold":"bg-slate-950 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{children:[p?"TOP → ":`#${i} `,"Node(",r.val,")"]}),e.jsx("span",{className:"text-[10px] text-slate-400",children:r.tag})]},`${r.val}-${i}`)})})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1",children:[e.jsx("div",{className:"text-[10px] font-mono uppercase tracking-wider text-slate-500",children:"Active C Operation"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block break-words",children:u.codeLine})]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-emerald-400 font-bold uppercase tracking-wider",children:"Traversal Output Array"}),e.jsxs("span",{className:"text-slate-400",children:[u.output.length," / 7 nodes emitted"]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[42px]",children:u.output.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"[ empty — step forward to begin emitting nodes ]"}):u.output.map((r,i)=>e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-emerald-950/50 border border-emerald-500/40 font-mono text-sm font-bold text-emerald-200",children:[e.jsxs("span",{className:"text-[10px] text-emerald-400 mr-1",children:["[",i,"]"]}),r]}),i<u.output.length-1&&e.jsx("span",{className:"text-emerald-600 font-mono text-xs",children:"→"})]},`${r}-${i}`))})]}),e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/25 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"text-base leading-none",children:"ℹ️"}),e.jsx("span",{className:"leading-relaxed",children:u.message})]})]})}),e.jsxs("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Internal Mechanics: Call Stack, Explicit Stack & Dynamic Queue"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Recursive DFS & Activation Frames"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Every recursive call allocates a stack frame holding the current ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TreeNode*"})," and return instruction pointer. Changing only where ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"printf()"})," appears relative to left and right calls switches between Preorder, Inorder, and Postorder."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Preorder:"})," Print before both calls (top-down tree cloning)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Inorder:"})," Print between left and right calls (sorted BST output)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Postorder:"})," Print after both calls (bottom-up height & ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"freeTree"}),")."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Iterative Preorder & Inorder (Explicit Stack)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Replacing the OS Call Stack with a heap-allocated ",e.jsx("code",{className:"text-sky-300 font-mono",children:"NodeStack"})," (backed by ",e.jsx("code",{className:"text-sky-300 font-mono",children:"realloc"}),") removes call-stack overflow limits on deep skewed trees."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Preorder:"})," Pop & print, then push ",e.jsx("code",{className:"text-sky-300 font-mono",children:"right"})," BEFORE ",e.jsx("code",{className:"text-sky-300 font-mono",children:"left"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Inorder:"})," Drill down the entire left spine pushing nodes; pop one, print, and pivot to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"curr->right"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Single-Stack Postorder (",e.jsx("code",{className:"font-mono",children:"lastVisited"}),")"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Because a parent must stay on the stack while BOTH its left and right subtrees finish, we use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"peekStack()"})," plus a ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"lastVisited"})," pointer instead of popping prematurely."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["If ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"top->right != NULL && lastVisited != top->right"}),", descend right first."]}),e.jsxs("li",{children:["Otherwise, both children are complete—pop, print, and record ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"lastVisited = top"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/25 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Level-Order BFS with Dynamic Linked Queue"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A dynamic linked-list queue (",e.jsx("code",{className:"text-amber-300 font-mono",children:"QueueNode *front, *rear"}),") grows on demand without hard-coded array limits. Snapshotting ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->size"})," at the start of each level prints levels cleanly row by row."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Each ",e.jsx("code",{className:"text-amber-300 font-mono",children:"dequeue()"})," immediately calls ",e.jsx("code",{className:"text-amber-300 font-mono",children:"free(temp)"})," on its wrapper node."]}),e.jsxs("li",{children:["When ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->front"})," becomes ",e.jsx("code",{className:"text-amber-300 font-mono",children:"NULL"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"q->rear"})," MUST also be reset to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"NULL"}),"."]})]})]})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Corner Cases & Memory Pitfalls in C"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-300 text-sm",children:"1. Empty & Single-Node Trees"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Always guard ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"if (root == NULL) return;"})," before pushing onto a stack or enqueueing into a BFS queue. Pushing ",e.jsx("code",{className:"font-mono",children:"NULL"})," leads to null-pointer dereferences."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300 text-sm",children:"2. Skewed Tree Stack Overflow"}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"A skewed tree of 500,000 nodes creates 500,000 recursive frames, overflowing the OS stack. Use iterative DFS with an explicit heap stack for untrusted tree shapes."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-emerald-300 text-sm",children:"3. Freeing in Non-Postorder"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"free(root)"})," before traversing children is a Use-After-Free bug. Only Postorder guarantees both children are freed before the parent."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-purple-300 text-sm",children:"4. Realloc Leak & Rear Dangling"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Always save ",e.jsx("code",{className:"font-mono",children:"realloc()"})," into a temporary pointer before reassigning ",e.jsx("code",{className:"font-mono",children:"st->items"}),", and set ",e.jsx("code",{className:"font-mono",children:"q->rear = NULL"})," when emptying a linked queue."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 md:p-8 space-y-4 shadow-xl",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity & Auxiliary Memory Summary"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Traversal Method"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Time"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Space (Balanced)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Space (Skewed)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Auxiliary Structure"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/50",children:[e.jsx("td",{className:"p-3 font-bold text-sky-300",children:"Preorder (Recursive / Iterative)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Call Stack / Explicit Stack"})]}),e.jsxs("tr",{className:"bg-slate-900/25",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:"Inorder (Recursive / Iterative)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Call Stack / Explicit Stack"})]}),e.jsxs("tr",{className:"bg-slate-900/50",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"Postorder (Recursive / 1-Stack)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Stack + lastVisited pointer"})]}),e.jsxs("tr",{className:"bg-slate-900/25",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"Level-Order (BFS)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N/2) = O(N)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Dynamic Linked-List Queue"})]})]})]})})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation (Zero Memory Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Recursive DFS, Explicit Stack DFS & Dynamic Queue BFS"})]}),e.jsx($,{code:q,initialCode:q,title:"tree_traversals_demo.c"})]}),e.jsx("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(B,{questions:Q})}),e.jsx("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(U,{content:V,filename:"topic1_tree_traversals_note.txt",title:"DSA Printable Note: Recursive & Iterative Tree Traversals & Dynamic Queue BFS"})}),e.jsx("section",{ref:m,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(A,{})})]})]})}export{K as default};
