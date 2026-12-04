import{b as v,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as Q}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as H}from"./FAQTemplate-16IfroqC.js";import{P as F}from"./PlainTextPrint-C6NaUtnE.js";import{E as V}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const _=[{id:1,question:"In a rooted binary tree, what is the formal definition of the Lowest Common Ancestor (LCA) of two nodes p and q?",options:["The deepest node v in the tree that has both p and q as descendants (where a node can be a descendant of itself)","The node closest to the root with the smallest numerical key","The midpoint node along an inorder traversal between p and q","The direct parent of whichever node has smaller depth"],answer:"The deepest node v in the tree that has both p and q as descendants (where a node can be a descendant of itself)",explanation:"LCA is the lowest (deepest / farthest from root) node that sits on the paths from the root to both p and q, allowing a node to count as its own ancestor."},{id:2,question:"What key property of a Binary Search Tree (BST) allows LCA to be computed in O(h) time instead of O(N)?",options:["Global key ordering: left subtree keys are smaller than root and right subtree keys are larger, so we know which branch holds p and q without exploring both","Every BST is guaranteed to be a complete binary tree","BST nodes store direct pointers to their ancestors by default","BSTs forbid nodes from having more than one child"],answer:"Global key ordering: left subtree keys are smaller than root and right subtree keys are larger, so we know which branch holds p and q without exploring both",explanation:"Because all left descendants are < root->data and all right descendants are > root->data, comparing p and q against root->data immediately eliminates an entire subtree."},{id:3,question:"During BST LCA traversal at node curr, when do we know curr is the split point (LCA)?",options:["When p and q do not both lie strictly to the left or strictly to the right of curr (assuming both exist in the BST)","Only when curr->left == p and curr->right == q directly","Whenever curr is a leaf node","Only when curr->data equals the arithmetic mean of p and q"],answer:"When p and q do not both lie strictly to the left or strictly to the right of curr (assuming both exist in the BST)",explanation:"If one target is <= curr->data and the other is >= curr->data, their search paths diverge at curr (or one equals curr), making curr the deepest common ancestor."},{id:4,question:"Why can the iterative BST LCA algorithm run in O(1) auxiliary space while the recursive General Binary Tree LCA needs O(h) space?",options:["BST LCA only follows one branch per step (tail-like single path), whereas General Binary Tree LCA must explore both left and right subtrees and remember pending branches on the call stack","C compilers automatically convert all general binary trees into arrays","Iterative BST LCA modifies node values in place to erase visited paths","General Binary Tree LCA requires sorting all nodes in a hash table first"],answer:"BST LCA only follows one branch per step (tail-like single path), whereas General Binary Tree LCA must explore both left and right subtrees and remember pending branches on the call stack",explanation:"In a BST, a single `curr` pointer walks down one root-to-LCA path in a `while` loop. In an unordered binary tree, recursion must backtrack after searching the left subtree to inspect the right subtree."},{id:5,question:"In a BST containing root 50, left child 30 (with children 20 and 40), and right child 70, what is LCA(20, 40) and how many nodes does iterative BST LCA inspect?",options:["LCA is 30; it inspects 2 nodes (50 -> 30)","LCA is 50; it inspects 1 node (50)","LCA is 30; it inspects all 5 nodes","LCA is 20; it inspects 3 nodes (50 -> 30 -> 20)"],answer:"LCA is 30; it inspects 2 nodes (50 -> 30)",explanation:"At 50, both 20 and 40 are < 50 so we move left to 30. At 30, 20 < 30 < 40 (split!), so we immediately return 30."},{id:6,question:"Suppose node 30 is the direct parent of node 45 in a BST (with root 50). What is LCA(30, 45)?",options:["30, because a node is considered a descendant/ancestor of itself","50, because the common ancestor must be strictly above both nodes","45, because 45 is deeper than 30","NULL, because an ancestor cannot be one of the query nodes"],answer:"30, because a node is considered a descendant/ancestor of itself",explanation:"By definition, every node is an ancestor of itself. At 30, p=30 matches curr->data while q=45 > 30, so the split condition triggers and returns 30."},{id:7,question:"What happens if you run the BST split comparison algorithm on a General Binary Tree whose keys are NOT ordered as a BST?",options:["It can step into the wrong subtree based on value comparison and return a completely wrong node or NULL","It still returns the exact LCA, just in O(N) time","It automatically rebalances the tree into a BST","It causes a compile-time error in C"],answer:"It can step into the wrong subtree based on value comparison and return a completely wrong node or NULL",explanation:"Without the BST invariant, `p < root->data` does NOT mean `p` is in `root->left`. Stepping left blindly misses nodes placed in the right subtree."},{id:8,question:"In the classic General Binary Tree recursive LCA, if the left recursive call returns non-NULL and the right recursive call ALSO returns non-NULL for a node `root`, what does that prove?",options:["One target lives in root->left and the other lives in root->right, so `root` is their Lowest Common Ancestor","Both p and q were found inside root->left","Neither p nor q exists in the tree","The tree contains duplicate keys"],answer:"One target lives in root->left and the other lives in root->right, so `root` is their Lowest Common Ancestor",explanation:"Because bottom-up recursion returns non-NULL only when at least one target exists in that subtree, both sides returning non-NULL proves `root` is the exact point where their paths split."},{id:9,question:"What bug occurs in the naive 6-line General Binary Tree LCA (`if (!root || root->data == p || root->data == q) return root;`) when `p` is in the tree but `q` is NOT in the tree?",options:["It falsely returns the node for `p` as the LCA even though `q` does not exist anywhere in the tree","It enters an infinite loop and crashes with stack overflow","It always returns NULL","It deletes `p` from the tree"],answer:"It falsely returns the node for `p` as the LCA even though `q` does not exist anywhere in the tree",explanation:"The short-circuit `if (root->data == p) return root` stops exploring `root`'s subtrees and assumes `q` exists elsewhere; if `q` is absent, `p` bubbles all the way up as a false positive."},{id:10,question:"How do you safely handle the missing-key corner case in General Binary Tree LCA?",options:["Use full post-order traversal (recurse both children BEFORE returning on match) and maintain `foundP` and `foundQ` boolean flags, returning NULL unless both are true","Assume `root` is the LCA whenever `leftRes == NULL && rightRes == NULL`","Replace `NULL` returns with `-1` integer literals","Skip checking `root->right` whenever `root->left` is non-empty"],answer:"Use full post-order traversal (recurse both children BEFORE returning on match) and maintain `foundP` and `foundQ` boolean flags, returning NULL unless both are true",explanation:"Visiting both subtrees even after hitting `p` guarantees we still discover `q` if `q` is a descendant of `p`, and checking `foundP && foundQ` at the top rejects missing keys."},{id:11,question:"How do you handle the missing-key corner case in the iterative BST LCA algorithm?",options:["Verify `containsBST(root, p) && containsBST(root, q)` in O(h) time before (or alongside) returning the split node","No extra check is needed; BST split always returns NULL if a key is missing","Sort the tree into an array first","Only check whether `p < q`"],answer:"Verify `containsBST(root, p) && containsBST(root, q)` in O(h) time before (or alongside) returning the split node",explanation:"If `p = 20` exists on the left of `50` and `q = 999` is absent, `50` sees `20 < 50 < 999` and would falsely claim `50` is the LCA unless existence is verified!"},{id:12,question:"What is the worst-case time complexity of BST LCA when nodes are inserted in strictly ascending order (creating a right-skewed tree of N nodes)?",options:["O(N), because the tree height h degrades to N - 1","O(log N), because BSTs are always balanced","O(1), because the root is always the LCA","O(N log N)"],answer:"O(N), because the tree height h degrades to N - 1",explanation:"BST LCA runs in O(h) time. In an unbalanced skewed BST, h = N - 1, so finding the split point can traverse up to N nodes. In an AVL tree, h = O(log N)."},{id:13,question:"Why is an iterative BST LCA preferred over a recursive BST LCA in production C systems when handling very deep unbalanced trees?",options:["Iterative LCA uses O(1) stack memory and cannot trigger a call-stack overflow even if height h approaches hundreds of thousands","Iterative LCA has asymptotically faster O(1) time complexity","Recursive BST LCA cannot handle negative integers","C99 forbids tail recursion on struct pointers"],answer:"Iterative LCA uses O(1) stack memory and cannot trigger a call-stack overflow even if height h approaches hundreds of thousands",explanation:"Each recursive call pushes a stack frame (~32-64 bytes). On a skewed tree of 500,000 nodes, recursion can overflow the OS thread stack, whereas an iterative loop uses zero stack growth."},{id:14,question:"In the Path Comparison method for General Binary Tree LCA, if path(p) = [10, 30, 20, 50] and path(q) = [10, 30, 40], what is LCA(p, q)?",options:["30, because it is the last common node before the paths diverge at index 2 (20 vs 40)","10, because it is the first node in both paths","20, because path(p) is longer","40, because it is the last element of path(q)"],answer:"30, because it is the last common node before the paths diverge at index 2 (20 vs 40)",explanation:"Comparing prefixes: index 0 matches (10), index 1 matches (30), index 2 differs (20 != 40). The last matching element (30) is the deepest common ancestor."},{id:15,question:"Given the depths of nodes p, q, and their LCA v, what is the exact formula for the shortest path distance (in edges) between p and q in a binary tree?",options:["depth(p) + depth(q) - 2 * depth(v)","depth(p) + depth(q) - depth(v)","|depth(p) - depth(q)|","depth(p) * depth(q) - depth(v)"],answer:"depth(p) + depth(q) - 2 * depth(v)",explanation:"Walking from p up to LCA(p, q) takes depth(p) - depth(v) edges, and walking from LCA down to q takes depth(q) - depth(v) edges; summing gives depth(p) + depth(q) - 2 * depth(v)."},{id:16,question:"If every node in a binary tree stores a `parent` pointer, how can you find LCA(p, q) in O(h) time and O(1) auxiliary space without knowing node keys?",options:["Use the two-pointer intersection trick (walk `a` and `b` upward; when one reaches NULL, redirect it to the other's start node) until `a == b`","Perform a level-order BFS using a dynamic queue","Convert the tree into an adjacency matrix","Use preorder traversal from the root"],answer:"Use the two-pointer intersection trick (walk `a` and `b` upward; when one reaches NULL, redirect it to the other's start node) until `a == b`",explanation:"Just like finding the intersection of two linked lists, redirecting each pointer upon hitting NULL equalizes their remaining path lengths so both meet at the LCA in at most 2h steps."},{id:17,question:"In an AVL self-balancing BST with N = 1,048,575 nodes, approximately how many comparisons does BST LCA perform in the worst case vs General Binary Tree LCA?",options:["BST LCA inspects ~20 nodes (O(log N)), whereas General Binary Tree LCA may inspect all ~1,048,575 nodes (O(N))","Both inspect ~20 nodes","Both inspect all ~1,048,575 nodes","BST LCA inspects ~1,048,575 nodes while General Binary Tree LCA inspects ~20"],answer:"BST LCA inspects ~20 nodes (O(log N)), whereas General Binary Tree LCA may inspect all ~1,048,575 nodes (O(N))",explanation:"log2(1,048,576) = 20. An AVL tree caps height at O(log N), making BST LCA roughly 50,000x fewer node visits than an O(N) unordered tree scan."},{id:18,question:"In the General Binary Tree post-order LCA, why must we check `root->data == p` AFTER recursing into `root->left` and `root->right` when tracking `foundP` and `foundQ`?",options:["So that if `p` is an ancestor of `q`, the recursion still visits `q` inside `p`'s subtree and sets `foundQ = true` before returning `p`","Because C forbids reading `root->data` before recursive calls","To reverse the order of nodes in the output","To convert post-order into level-order traversal"],answer:"So that if `p` is an ancestor of `q`, the recursion still visits `q` inside `p`'s subtree and sets `foundQ = true` before returning `p`",explanation:"If you return immediately on `root->data == p`, any descendant `q` hiding below `p` is never visited, leaving `foundQ == false` and causing a false NULL result!"},{id:19,question:"Which real-world developer tool directly relies on the Lowest Common Ancestor concept when merging two branches?",options:["Git (`git merge-base`), which finds the most recent common ancestor commit of two branch tips for a 3-way merge","The `chmod` file permission utility","A TCP checksum generator","A single-pass lexical scanner"],answer:"Git (`git merge-base`), which finds the most recent common ancestor commit of two branch tips for a 3-way merge",explanation:"Git finds the merge base (LCA in the commit history graph) between two branches so it can compare both branches against their shared starting snapshot."},{id:20,question:"Suppose `p == q` and `p` exists in the tree. What should `LCA(root, p, p)` return?",options:["The node containing `p` itself","The parent of `p`","The root of the entire tree","NULL"],answer:"The node containing `p` itself",explanation:"Since a node is an ancestor of itself, the deepest node that is an ancestor of both `p` and `p` is `p` itself."},{id:21,question:"In the C implementation of `lcaBSTIterative(const TreeNode *root, int p, int q)`, why is `const TreeNode *` used for the parameter and return type?",options:["It communicates read-only intent to the compiler and callers, guaranteeing LCA lookup never mutates tree pointers or node data","It moves the tree from heap RAM to CPU ROM","It doubles the size of each pointer on 64-bit systems","It prevents `curr = curr->left` from compiling"],answer:"It communicates read-only intent to the compiler and callers, guaranteeing LCA lookup never mutates tree pointers or node data",explanation:"`const TreeNode *` declares a mutable pointer to a constant `TreeNode`, allowing `curr` to traverse down the tree while preventing accidental writes to `curr->data` or child links."},{id:22,question:"What happens if a BST allows duplicate keys and `p` and `q` both equal a duplicated key located at different depths?",options:["Standard BST split logic stops at the upper copy and may miss a valid pair deeper down; general-tree or tie-breaking rules are needed","Standard BST split logic automatically returns the deeper copy","Duplicate keys cannot exist in C structs","The time complexity improves to O(1)"],answer:"Standard BST split logic stops at the upper copy and may miss a valid pair deeper down; general-tree or tie-breaking rules are needed",explanation:"Unique-key BST split assumes at most one node matches `p` or `q`. With duplicates, the upper matching node breaks early, so node-pointer identity (not just value) matters."},{id:23,question:"When comparing General Binary Tree LCA approaches, what is the advantage of Bottom-Up Post-Order Recursion over the Two-Path Array Comparison approach?",options:["Bottom-Up recursion makes a single traversal pass and avoids allocating extra path arrays (`pathP[]`, `pathQ[]`)","Bottom-Up recursion runs in O(log N) time on arbitrary unordered trees","Bottom-Up recursion uses O(1) space even on skewed trees","Path Comparison cannot find the LCA when one node is an ancestor of the other"],answer:"Bottom-Up recursion makes a single traversal pass and avoids allocating extra path arrays (`pathP[]`, `pathQ[]`)",explanation:"Path Comparison traverses the tree up to twice and needs two auxiliary O(h) buffers, whereas post-order recursion resolves the LCA in one pass using only the call stack."},{id:24,question:"When freeing both the BST and General Binary Tree at the end of a C program, which traversal order must `freeTree(TreeNode *root)` use?",options:["Post-order (free left subtree, free right subtree, then free root) so child pointers are not dereferenced after the parent is freed","Pre-order (free root first, then read root->left and root->right)","Level-order without a queue","Only free the root node; the OS frees children immediately on `free(root)`"],answer:"Post-order (free left subtree, free right subtree, then free root) so child pointers are not dereferenced after the parent is freed",explanation:"Freeing a parent before reading `root->left` and `root->right` causes a Use-After-Free bug. Post-order guarantees every child is deallocated before its parent."},{id:25,question:"What is the key architectural lesson Sukanta Sir emphasizes when comparing BST LCA vs General Binary Tree LCA?",options:["Data structure invariants (like BST ordering) directly determine algorithm efficiency: exploiting structural guarantees drops complexity from O(N) full-tree search to O(h) guided descent","General binary tree algorithms should always be preferred because they are shorter","BST LCA is always O(1) regardless of tree height","Recursion is always faster than iteration in C"],answer:"Data structure invariants (like BST ordering) directly determine algorithm efficiency: exploiting structural guarantees drops complexity from O(N) full-tree search to O(h) guided descent",explanation:"Understanding *why* BST allows pruning half the tree at every step while an unordered tree forces visiting both subtrees is the core lesson connecting structure invariants to asymptotic speed."},{id:26,question:"Suppose in a General Binary Tree, `LCA(root, p, q)` must support K = 1,000,000 queries on the SAME static tree of N = 100,000 nodes. Why do production algorithms replace repeated O(N) DFS with Binary Lifting (sparse table of 2^k ancestors) or Euler Tour + RMQ?",options:["Because preprocessing in O(N log N) drops EVERY subsequent LCA query from O(N) down to O(log N) (Binary Lifting) or O(1) (RMQ)","Because Binary Lifting automatically turns a General Tree into an AVL BST","Because standard DFS cannot run more than 100 times in C","Because Euler Tour deletes unused leaves after the first query"],answer:"Because preprocessing in O(N log N) drops EVERY subsequent LCA query from O(N) down to O(log N) (Binary Lifting) or O(1) (RMQ)",explanation:"Running O(N) per query on 10^6 queries costs 10^11 steps (~minutes). Binary Lifting stores `up[v][j]` (the 2^j-th ancestor) so each query jumps in O(log N), yielding < 20 steps per query."},{id:27,question:"In a Binary Tree with root 50 -> (30 -> (20, 40), 70 -> (60, 80)), what is the shortest edge distance between node 20 and node 60 computed via LCA?",options:["4 edges (path: 20 -> 30 -> 50 -> 70 -> 60)","2 edges","3 edges","5 edges"],answer:"4 edges (path: 20 -> 30 -> 50 -> 70 -> 60)",explanation:"LCA(20, 60) = 50 (depth 0). depth(20) = 2, depth(60) = 2. Distance = depth(20) + depth(60) - 2 * depth(50) = 2 + 2 - 0 = 4 edges."},{id:28,question:"If you are finding the LCA of THREE nodes `(p, q, r)` in a Binary Search Tree with distinct keys, how can you find it in ONE single O(h) top-down pass?",options:["Find `lo = min(p, q, r)` and `hi = max(p, q, r)` in O(1), then simply run standard BST LCA for the pair `(lo, hi)`!","You must visit all N nodes using level-order BFS","Take the median of p, q, r and always move right","Run AVL rotations until p, q, r share the same depth"],answer:"Find `lo = min(p, q, r)` and `hi = max(p, q, r)` in O(1), then simply run standard BST LCA for the pair `(lo, hi)`!",explanation:"In a BST, all keys between `lo` and `hi` lie below their split point, and the split point where `lo <= curr <= hi` separates `lo` and `hi` (and contains any intermediate key `mid` either on the root or in one branch, making `LCA(lo, hi)` equal to `LCA(p, q, r)`!)."},{id:29,question:"Using the parent-pointer two-pointer technique (without extra memory) to find LCA(p, q), why does resetting `a = (a == NULL) ? q : a->parent` and `b = (b == NULL) ? p : b->parent` guarantee meeting at the exact LCA?",options:["Both pointers travel the exact same total path length `depth(p) + depth(q)` before synchronizing step-for-step to the LCA","It sorts all ancestors alphabetically before comparing","Switching pointers flips left and right subtrees","It always stops at the root of the tree"],answer:"Both pointers travel the exact same total path length `depth(p) + depth(q)` before synchronizing step-for-step to the LCA",explanation:"If `p` is at distance `d1` from LCA and `q` is at `d2`, after traversing their own branch to root and switching to the other start node, both reach the LCA after `d1 + common + d2` steps — identical to the classic Y-shaped linked list intersection trick."},{id:30,question:"When running iterative BST LCA on keys `p = 15, q = 35` in a tree where `curr->data == 20`, what exact comparison guides the next iteration?",options:["Since `p < 20 < q`, `20` is ALREADY the split point (LCA), so return `curr` immediately!","Move `curr = curr->left` because `p < 20`","Move `curr = curr->right` because `q > 20`","Recurse into both `curr->left` and `curr->right`"],answer:"Since `p < 20 < q`, `20` is ALREADY the split point (LCA), so return `curr` immediately!",explanation:"Iterative BST LCA only steps left when BOTH `p < curr->data && q < curr->data`, and steps right when BOTH `p > curr->data && q > curr->data`. As soon as they diverge (or hit `p` or `q`), `curr` is the LCA (assuming both keys exist)."}],Y=`================================================================================\r
CODER & ACCOTAX - PRINTABLE TECHNICAL STUDY NOTE\r
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees\r
Topic 5: Example & Discussion: Lowest Common Ancestor (LCA)\r
         in BST vs General Binary Trees\r
Mentor: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. WHAT IS THE LOWEST COMMON ANCESTOR (LCA)?\r
--------------------------------------------------------------------------------\r
Given a rooted tree T and two nodes p and q, the Lowest Common Ancestor (LCA)\r
of p and q is the DEEPEST node v in T that has BOTH p and q as descendants\r
(where we allow a node to be a descendant of itself!).\r
\r
Visual Intuition:\r
  Imagine a family tree or corporate org-chart. If Swadeep and Tuhina both\r
  report up through various managers until their reporting chains meet at one\r
  manager, the FIRST (lowest / closest-to-them) manager where their paths\r
  converge is their LCA.\r
\r
  Example Tree:\r
              50  <-- Common ancestor of (10, 45) and (10, 60)\r
            /    \\\r
          30      70\r
         /  \\    /  \\\r
       20   40  60  80\r
      /    /  \\\r
    10   35   45\r
\r
  • LCA(10, 45) = 30  (30 is deeper than 50, and covers both 10 and 45)\r
  • LCA(10, 60) = 50  (paths diverge at the root 50)\r
  • LCA(30, 45) = 30  (a node can be its OWN ancestor! 30 is an ancestor of 45)\r
  • LCA(20, 20) = 20  (identical targets return the node itself)\r
\r
2. WHY BST AND GENERAL BINARY TREE USE TOTALLY DIFFERENT STRATEGIES\r
--------------------------------------------------------------------------------\r
In a BINARY SEARCH TREE (BST), every node enforces a global ordering invariant:\r
    All keys in left subtree  <  node->data  <  All keys in right subtree\r
\r
This ordering acts like a GPS compass! At any node \`curr\`, we know WITHOUT\r
searching the subtrees which direction \`p\` and \`q\` live:\r
  1. Both p < curr->data AND q < curr->data  ==>  Both live in LEFT subtree.\r
                                                  Step left: curr = curr->left.\r
  2. Both p > curr->data AND q > curr->data  ==>  Both live in RIGHT subtree.\r
                                                  Step right: curr = curr->right.\r
  3. Otherwise (Split or Direct Hit):\r
       (p <= curr->data <= q) OR (q <= curr->data <= p)\r
       This means one target is on the left (or IS curr), and the other is on\r
       the right (or IS curr). Their paths DIVERGE right here!\r
       Therefore, \`curr\` is GUARANTEED to be the LCA!\r
\r
In a GENERAL BINARY TREE, there is NO value ordering!\r
A small value like \`5\` might sit in the right subtree of \`90\`, and \`100\` might\r
sit in the left subtree of \`20\`. We CANNOT discard either subtree without\r
inspecting it. Instead, we use BOTTOM-UP POST-ORDER RECURSION:\r
  1. Base case: if root == NULL, return NULL.\r
  2. Recurse left  -> leftRes  = lca(root->left, p, q)\r
     Recurse right -> rightRes = lca(root->right, p, q)\r
  3. If root matches p or q:\r
       report \`root\` upward (and record foundP / foundQ flags).\r
  4. If BOTH leftRes != NULL AND rightRes != NULL:\r
       p was found in one side and q in the other -> \`root\` is the split/LCA!\r
  5. Otherwise:\r
       bubble up whichever side is non-NULL (leftRes ? leftRes : rightRes).\r
\r
3. STEP-BY-STEP C LOGIC COMPARISON\r
--------------------------------------------------------------------------------\r
[A] Iterative BST LCA (O(h) time, O(1) auxiliary space):\r
\`\`\`c\r
const TreeNode *lcaBSTIterative(const TreeNode *root, int p, int q) {\r
    const TreeNode *curr = root;\r
    while (curr != NULL) {\r
        if (p < curr->data && q < curr->data) {\r
            curr = curr->left;\r
        } else if (p > curr->data && q > curr->data) {\r
            curr = curr->right;\r
        } else {\r
            return curr; /* Split point or exact match (assuming p, q exist) */\r
        }\r
    }\r
    return NULL;\r
}\r
\`\`\`\r
Why O(1) space? Because BST navigation is tail-recursive (only one branch is\r
taken at every step), so a \`while\` loop replaces the call stack completely!\r
\r
[B] Bottom-Up General Binary Tree LCA (O(N) time, O(h) stack space):\r
\`\`\`c\r
const TreeNode *lcaBinaryTree(const TreeNode *root, int p, int q) {\r
    if (root == NULL || root->data == p || root->data == q) {\r
        return root;\r
    }\r
    const TreeNode *leftRes  = lcaBinaryTree(root->left, p, q);\r
    const TreeNode *rightRes = lcaBinaryTree(root->right, p, q);\r
\r
    if (leftRes != NULL && rightRes != NULL) {\r
        return root; /* p and q live in opposite subtrees -> split here! */\r
    }\r
    return (leftRes != NULL) ? leftRes : rightRes;\r
}\r
\`\`\`\r
CRITICAL CORNER CASE WARNING ON VERSION [B]:\r
Look closely at the short 6-line version above!\r
Suppose \`p = 30\` is in the tree, but \`q = 999\` is NOT in the tree at all.\r
When the short version hits \`30\`, it immediately returns \`30\` without checking\r
whether \`999\` exists in its subtrees or anywhere else! So it falsely returns \`30\`\r
as the LCA of \`(30, 999)\`.\r
FIX: Always track \`bool foundP\` and \`bool foundQ\` via full post-order traversal\r
(or run a \`contains()\` check) before accepting the returned node!\r
\r
4. ALTERNATIVE APPROACH: PATH STORAGE & COMPARISON\r
--------------------------------------------------------------------------------\r
Store the root-to-node path for \`p\` in \`pathP[]\` and for \`q\` in \`pathQ[]\`:\r
  Example: pathP = [50, 30, 20, 10], pathQ = [50, 30, 40, 45]\r
  Walk both arrays from index 0 while \`pathP[i] == pathQ[i]\`:\r
    i = 0: 50 == 50 (match)\r
    i = 1: 30 == 30 (match)\r
    i = 2: 20 != 40 (diverge!) -> last match is \`30\`.\r
  • Time : O(N) for general tree, O(h) for BST.\r
  • Space: O(h) extra array memory for the two paths.\r
  • Useful when you need to print the distance/path between p and q!\r
\r
5. CORNER CASES CHECKLIST\r
--------------------------------------------------------------------------------\r
[1] Empty tree (root == NULL): Must return NULL immediately without crashing.\r
[2] One node is an ancestor of the other (e.g., p=30, q=45):\r
    LCA is the ancestor itself (\`30\`). Both BST split and post-order handle this.\r
[3] Same node passed twice (p == q):\r
    If \`p\` exists in the tree, LCA(p, p) = p.\r
[4] Missing node(s) (p or q not present in tree):\r
    Naive BST split and naive 6-line BT recursion BOTH return a wrong node!\r
    Always verify existence (\`containsBST\` or \`foundP && foundQ\`) when existence\r
    is not guaranteed by the problem contract.\r
[5] Skewed / Degenerate BST (height h = N - 1):\r
    BST LCA degrades from O(log N) to O(N) time; recursive versions risk stack\r
    overflow for very deep trees (N > 10^5), making iterative BST LCA essential.\r
[6] Duplicate keys in a modified BST:\r
    Standard unique-key BST split logic assumes distinct values; duplicates\r
    require consistent tie-breaking or falling back to general-tree recursion.\r
\r
6. COMPLEXITY SUMMARY TABLE\r
--------------------------------------------------------------------------------\r
Algorithm                     Tree Type    Time Complexity      Auxiliary Space\r
--------------------------------------------------------------------------------\r
BST Iterative LCA             BST          O(h) [O(log N) AVL]  O(1)\r
BST Recursive LCA             BST          O(h) [O(N) skewed]   O(h) call stack\r
Bottom-Up Post-Order LCA      General BT   O(N)                 O(h) call stack\r
Path Array Comparison         General BT   O(N)                 O(h) path arrays\r
Parent Pointer (2-Pointer)    Any (w/ ptr) O(h)                 O(1)\r
\r
7. REAL-WORLD ENGINEERING APPLICATIONS\r
--------------------------------------------------------------------------------\r
• Git Merge Base: \`git merge-base A B\` computes the LCA of two commit DAG nodes\r
  to perform a 3-way merge.\r
• DOM & UI Event Bubbling: Finding the common container element of two DOM nodes.\r
• Network Routing / Phylogenetics: Computing the nearest common router or\r
  evolutionary ancestor between two species.\r
• Tree Distance Queries: Distance(p, q) = Depth(p) + Depth(q) - 2 * Depth(LCA).\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,U=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 5: Example & Discussion: Lowest Common Ancestor (LCA)\r
 *          in BST vs General Binary Trees\r
 * Module: Binary Trees, BST & AVL Self-Balancing Trees\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef struct TreeNode {\r
    int data;\r
    struct TreeNode *left;\r
    struct TreeNode *right;\r
} TreeNode;\r
\r
/* Allocate a single tree node on the heap with NULL safety check */\r
static TreeNode *createNode(int value) {\r
    TreeNode *node = (TreeNode *)malloc(sizeof(*node));\r
    if (node == NULL) {\r
        fprintf(stderr, "Memory allocation failed for value %d\\n", value);\r
        exit(EXIT_FAILURE);\r
    }\r
    node->data = value;\r
    node->left = NULL;\r
    node->right = NULL;\r
    return node;\r
}\r
\r
/* Standard BST insertion for constructing our BST example */\r
static TreeNode *insertBST(TreeNode *root, int value) {\r
    if (root == NULL) {\r
        return createNode(value);\r
    }\r
    if (value < root->data) {\r
        root->left = insertBST(root->left, value);\r
    } else if (value > root->data) {\r
        root->right = insertBST(root->right, value);\r
    }\r
    return root;\r
}\r
\r
/* Verify whether a key actually exists in a BST: O(h) time, O(1) space */\r
static bool containsBST(const TreeNode *root, int target) {\r
    const TreeNode *curr = root;\r
    while (curr != NULL) {\r
        if (target == curr->data) {\r
            return true;\r
        } else if (target < curr->data) {\r
            curr = curr->left;\r
        } else {\r
            curr = curr->right;\r
        }\r
    }\r
    return false;\r
}\r
\r
/*\r
 * Approach 1A: Iterative LCA in a Binary Search Tree (BST)\r
 * Time Complexity : O(h) where h is tree height (O(log N) balanced, O(N) skewed)\r
 * Auxiliary Space : O(1) — zero recursion stack!\r
 *\r
 * Key Insight (Split Point):\r
 *   - If both p and q < curr->data  -> LCA must be in left subtree.\r
 *   - If both p and q > curr->data  -> LCA must be in right subtree.\r
 *   - Otherwise (split or match)    -> curr IS the LCA!\r
 */\r
static const TreeNode *lcaBSTIterative(const TreeNode *root, int p, int q, int *stepsOut) {\r
    if (stepsOut != NULL) {\r
        *stepsOut = 0;\r
    }\r
\r
    /* Corner-case guard: ensure both keys actually exist in the BST */\r
    if (!containsBST(root, p) || !containsBST(root, q)) {\r
        return NULL;\r
    }\r
\r
    const TreeNode *curr = root;\r
    while (curr != NULL) {\r
        if (stepsOut != NULL) {\r
            (*stepsOut)++;\r
        }\r
\r
        if (p < curr->data && q < curr->data) {\r
            curr = curr->left;\r
        } else if (p > curr->data && q > curr->data) {\r
            curr = curr->right;\r
        } else {\r
            /* Split point: p <= curr->data <= q (or q <= curr->data <= p) */\r
            return curr;\r
        }\r
    }\r
    return NULL;\r
}\r
\r
/*\r
 * Approach 1B: Recursive LCA in a BST (for comparison)\r
 * Time Complexity : O(h)\r
 * Auxiliary Space : O(h) due to call stack frames\r
 */\r
static const TreeNode *lcaBSTRecursive(const TreeNode *root, int p, int q) {\r
    if (root == NULL) {\r
        return NULL;\r
    }\r
    if (p < root->data && q < root->data) {\r
        return lcaBSTRecursive(root->left, p, q);\r
    }\r
    if (p > root->data && q > root->data) {\r
        return lcaBSTRecursive(root->right, p, q);\r
    }\r
    return root;\r
}\r
\r
/*\r
 * Approach 2: Bottom-Up Post-Order LCA in a General Binary Tree (No BST order!)\r
 * Time Complexity : O(N) — must inspect both subtrees since values are unordered.\r
 * Auxiliary Space : O(h) — recursion call stack depth.\r
 *\r
 * Corner-case safety:\r
 *   We track \`foundP\` and \`foundQ\` across the full traversal so that if only ONE\r
 *   of {p, q} exists in the tree, we do NOT falsely report that node as the LCA.\r
 */\r
static const TreeNode *lcaBinaryTreeHelper(\r
    const TreeNode *root,\r
    int p,\r
    int q,\r
    bool *foundP,\r
    bool *foundQ,\r
    int *visitedOut\r
) {\r
    if (root == NULL) {\r
        return NULL;\r
    }\r
\r
    if (visitedOut != NULL) {\r
        (*visitedOut)++;\r
    }\r
\r
    const TreeNode *leftRes = lcaBinaryTreeHelper(root->left, p, q, foundP, foundQ, visitedOut);\r
    const TreeNode *rightRes = lcaBinaryTreeHelper(root->right, p, q, foundP, foundQ, visitedOut);\r
\r
    /*\r
     * Check current node AFTER visiting both subtrees (post-order) so that\r
     * foundP and foundQ remain accurate even when one target is an ancestor\r
     * of the other!\r
     */\r
    bool matchesCurrent = false;\r
    if (root->data == p) {\r
        *foundP = true;\r
        matchesCurrent = true;\r
    }\r
    if (root->data == q) {\r
        *foundQ = true;\r
        matchesCurrent = true;\r
    }\r
\r
    if (matchesCurrent) {\r
        return root;\r
    }\r
\r
    /* If both left and right subtrees returned non-NULL, current node is the LCA */\r
    if (leftRes != NULL && rightRes != NULL) {\r
        return root;\r
    }\r
\r
    return (leftRes != NULL) ? leftRes : rightRes;\r
}\r
\r
static const TreeNode *lcaGeneralBinaryTree(\r
    const TreeNode *root,\r
    int p,\r
    int q,\r
    int *visitedOut\r
) {\r
    bool foundP = false;\r
    bool foundQ = false;\r
    if (visitedOut != NULL) {\r
        *visitedOut = 0;\r
    }\r
\r
    const TreeNode *candidate = lcaBinaryTreeHelper(root, p, q, &foundP, &foundQ, visitedOut);\r
    if (foundP && foundQ) {\r
        return candidate;\r
    }\r
    return NULL;\r
}\r
\r
/* Helper: Collect root-to-node path to verify ancestors visually */\r
static bool recordPath(const TreeNode *root, int target, int path[], int *len, int maxLen) {\r
    if (root == NULL || *len >= maxLen) {\r
        return false;\r
    }\r
    path[*len] = root->data;\r
    (*len)++;\r
\r
    if (root->data == target) {\r
        return true;\r
    }\r
    if (recordPath(root->left, target, path, len, maxLen) ||\r
        recordPath(root->right, target, path, len, maxLen)) {\r
        return true;\r
    }\r
\r
    /* Backtrack if target not in this subtree */\r
    (*len)--;\r
    return false;\r
}\r
\r
static void printPath(const TreeNode *root, int target) {\r
    int path[64];\r
    int len = 0;\r
    if (recordPath(root, target, path, &len, 64)) {\r
        printf("  Path to %d: ", target);\r
        for (int i = 0; i < len; i++) {\r
            printf("%d%s", path[i], (i + 1 < len) ? " -> " : "");\r
        }\r
        printf("\\n");\r
    } else {\r
        printf("  Path to %d: [Not Found in Tree]\\n", target);\r
    }\r
}\r
\r
/* Post-order deallocation: children first, then parent */\r
static void freeTree(TreeNode *root) {\r
    if (root == NULL) {\r
        return;\r
    }\r
    freeTree(root->left);\r
    freeTree(root->right);\r
    root->left = NULL;\r
    root->right = NULL;\r
    free(root);\r
}\r
\r
static void runBSTTest(const TreeNode *bstRoot, int p, int q) {\r
    int steps = 0;\r
    const TreeNode *iterRes = lcaBSTIterative(bstRoot, p, q, &steps);\r
    const TreeNode *recRes = (iterRes != NULL) ? lcaBSTRecursive(bstRoot, p, q) : NULL;\r
\r
    printf("Query BST LCA(%d, %d):\\n", p, q);\r
    printPath(bstRoot, p);\r
    printPath(bstRoot, q);\r
    if (iterRes != NULL && recRes != NULL) {\r
        printf("  -> Iterative LCA = %d (checked %d node(s), O(1) space)\\n", iterRes->data, steps);\r
        printf("  -> Recursive LCA = %d (verified match)\\n\\n", recRes->data);\r
    } else {\r
        printf("  -> Result: NULL (at least one target key is missing from BST)\\n\\n");\r
    }\r
}\r
\r
static void runGeneralTest(const TreeNode *genRoot, int p, int q) {\r
    int visited = 0;\r
    const TreeNode *res = lcaGeneralBinaryTree(genRoot, p, q, &visited);\r
\r
    printf("Query General Binary Tree LCA(%d, %d):\\n", p, q);\r
    printPath(genRoot, p);\r
    printPath(genRoot, q);\r
    if (res != NULL) {\r
        printf("  -> Bottom-Up Post-Order LCA = %d (visited %d node(s), O(h) stack)\\n\\n", res->data, visited);\r
    } else {\r
        printf("  -> Result: NULL (visited %d node(s); missing target key)\\n\\n", visited);\r
    }\r
}\r
\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("  CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C            \\n");\r
    printf("  Topic 5: LCA in BST vs General Binary Trees                    \\n");\r
    printf("  Mentor: Sukanta Hui · Barrackpore Lab Demonstration            \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    /*\r
     * 1. Build a BST:\r
     *             50\r
     *           /    \\\r
     *         30      70\r
     *        /  \\    /  \\\r
     *      20   40  60  80\r
     *     / \\   / \\\r
     *   10  25 35 45\r
     */\r
    TreeNode *bstRoot = NULL;\r
    int bstKeys[] = {50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45};\r
    int bstCount = (int)(sizeof(bstKeys) / sizeof(bstKeys[0]));\r
    for (int i = 0; i < bstCount; i++) {\r
        bstRoot = insertBST(bstRoot, bstKeys[i]);\r
    }\r
\r
    printf("--- PART 1: BINARY SEARCH TREE (O(h) Split Comparison) ---\\n\\n");\r
    runBSTTest(bstRoot, 10, 45);   /* Splits at 30 */\r
    runBSTTest(bstRoot, 25, 60);   /* Splits at 50 */\r
    runBSTTest(bstRoot, 30, 45);   /* Ancestor case: 30 is ancestor of 45 */\r
    runBSTTest(bstRoot, 25, 25);   /* Same node case */\r
    runBSTTest(bstRoot, 20, 999);  /* Missing key corner case */\r
\r
    /*\r
     * 2. Build an UNORDERED General Binary Tree:\r
     *             10\r
     *           /    \\\r
     *         30      80\r
     *        /  \\    /  \\\r
     *      40   20  70  90\r
     *          /  \\\r
     *         50  60\r
     * (Notice 40 > 30 on left, 20 < 30 on right, 70 < 80, etc. — NOT a BST!)\r
     */\r
    TreeNode *genRoot = createNode(10);\r
    genRoot->left = createNode(30);\r
    genRoot->right = createNode(80);\r
    genRoot->left->left = createNode(40);\r
    genRoot->left->right = createNode(20);\r
    genRoot->left->right->left = createNode(50);\r
    genRoot->left->right->right = createNode(60);\r
    genRoot->right->left = createNode(70);\r
    genRoot->right->right = createNode(90);\r
\r
    printf("--- PART 2: GENERAL BINARY TREE (O(N) Bottom-Up Recursion) ---\\n\\n");\r
    runGeneralTest(genRoot, 50, 60);   /* Both under 20 */\r
    runGeneralTest(genRoot, 40, 90);   /* Splits at root 10 */\r
    runGeneralTest(genRoot, 30, 60);   /* Ancestor case: 30 is ancestor of 60 */\r
    runGeneralTest(genRoot, 50, 999);  /* Missing key corner case */\r
\r
    /* Deterministic post-order cleanup and pointer neutralization */\r
    freeTree(bstRoot);\r
    bstRoot = NULL;\r
    freeTree(genRoot);\r
    genRoot = NULL;\r
\r
    printf("All heap nodes freed cleanly with zero memory leaks.\\n");\r
    return 0;\r
}\r
`,I={value:50,left:{value:30,left:{value:20,left:{value:10,left:null,right:null},right:{value:25,left:null,right:null}},right:{value:40,left:{value:35,left:null,right:null},right:{value:45,left:null,right:null}}},right:{value:70,left:{value:60,left:null,right:null},right:{value:80,left:null,right:null}}},E={value:10,left:{value:30,left:{value:40,left:null,right:null},right:{value:20,left:{value:50,left:null,right:null},right:{value:60,left:null,right:null}}},right:{value:80,left:{value:70,left:null,right:null},right:{value:90,left:null,right:null}}},z=[50,30,70,20,40,60,80,10,25,35,45],$=[10,30,80,40,20,70,90,50,60];function q(a,n=0,o=30,c=670,x=null){if(!a)return{nodes:[],edges:[]};const d=(o+c)/2,r=42+n*66;let u=[{value:a.value,x:d,y:r,depth:n,parentVal:x}],i=[];if(a.left){const h=q(a.left,n+1,o,d,a.value);u=u.concat(h.nodes),i.push({id:`${a.value}-L-${a.left.value}`,from:a.value,to:a.left.value,x1:d,y1:r,x2:h.nodes[0].x,y2:h.nodes[0].y}),i=i.concat(h.edges)}if(a.right){const h=q(a.right,n+1,d,c,a.value);u=u.concat(h.nodes),i.push({id:`${a.value}-R-${a.right.value}`,from:a.value,to:a.right.value,x1:d,y1:r,x2:h.nodes[0].x,y2:h.nodes[0].y}),i=i.concat(h.edges)}return{nodes:u,edges:i}}function C(a,n=[]){return a&&(n.push(a.value),C(a.left,n),C(a.right,n)),n}function P(a,n){let o=a;for(;o;){if(n===o.value)return!0;o=n<o.value?o.left:o.right}return!1}function K(a,n,o){const c=[],x=P(a,n),d=P(a,o);if(!x||!d){const i=[x?null:n,d?null:o].filter(h=>h!==null);return c.push({curr:a?a.value:null,path:[],pruned:[],decision:"MISSING_GUARD",lca:null,comparisonText:`containsBST guard caught missing key(s): ${i.join(", ")}`,explanation:`Corner Case Caught! Key ${i.join(" and ")} does not exist in this BST. Without an existence check, a naive split check could return a false node. Safely returning NULL.`,callStack:[`containsBST(root, ${n}) = ${x}`,`containsBST(root, ${o}) = ${d}`]}),c}let r=a;const g=[],u=[];for(;r;)if(g.push(r.value),n<r.value&&o<r.value){const i=C(r.right,[]);[...u,...i],c.push({curr:r.value,path:[...g],pruned:[...u],decision:"GO_LEFT",lca:null,comparisonText:`${n} < ${r.value} AND ${o} < ${r.value}  ->  Go LEFT`,explanation:`Both targets (${n} and ${o}) are strictly smaller than ${r.value}. By the BST invariant, the entire right subtree is pruned and we step left to ${r.left?r.left.value:"NULL"}.`,callStack:[`curr = ${r.value} (iterative O(1) space)`]}),u.push(...i),r=r.left}else if(n>r.value&&o>r.value){const i=C(r.left,[]);c.push({curr:r.value,path:[...g],pruned:[...u],decision:"GO_RIGHT",lca:null,comparisonText:`${n} > ${r.value} AND ${o} > ${r.value}  ->  Go RIGHT`,explanation:`Both targets (${n} and ${o}) are strictly larger than ${r.value}. The entire left subtree is pruned in O(1) comparison and we step right to ${r.right?r.right.value:"NULL"}.`,callStack:[`curr = ${r.value} (iterative O(1) space)`]}),u.push(...i),r=r.right}else{const i=r.value===n||r.value===o;c.push({curr:r.value,path:[...g],pruned:[...u],decision:"SPLIT_LCA",lca:r.value,comparisonText:i?`curr == ${r.value} matches target -> Ancestor LCA Found!`:`Split at ${r.value}: ${Math.min(n,o)} <= ${r.value} <= ${Math.max(n,o)}`,explanation:i?`We landed directly on ${r.value}, which equals one of our targets while the other lies inside its subtree (or equals it). A node is an ancestor of itself, so LCA(${n}, ${o}) = ${r.value}!`:`Targets diverge at ${r.value} (${Math.min(n,o)} goes left, ${Math.max(n,o)} goes right). This split point is guaranteed to be the deepest common ancestor: LCA(${n}, ${o}) = ${r.value}!`,callStack:[`RETURN Node(${r.value}) after inspecting ${g.length} node(s)`]});break}return c}function X(a,n,o){const c=[],x=[],d={};let r=!1,g=!1;const u=[];function i(s){if(!s)return null;u.push(`lca(${s.value})`),x.push(s.value),c.push({curr:s.value,visited:[...x],returnedMap:{...d},decision:"ENTER",lca:null,comparisonText:`Visit ${s.value}: No BST order -> must explore left & right`,explanation:`Entering node ${s.value}. Because this is an unordered binary tree, we cannot skip either branch. Recursing into left and right subtrees first.`,callStack:[...u]});const p=i(s.left),y=i(s.right);let w=!1;s.value===n&&(r=!0,w=!0),s.value===o&&(g=!0,w=!0);let N=null,f="RETURN_NULL",l=`Node ${s.value}: left returned ${p??"NULL"}, right returned ${y??"NULL"}. Neither target found here -> return NULL.`,L=`Node ${s.value}: left=${p??"NULL"}, right=${y??"NULL"} -> return NULL`;return w?(N=s.value,f="MATCH_BUBBLE",L=`Node ${s.value} matches target! (left=${p??"NULL"}, right=${y??"NULL"}) -> return ${s.value}`,l=`Post-order check at ${s.value}: it matches target ${s.value}! Because we already traversed both children, foundP & foundQ stay accurate even if the other target lives below ${s.value}. Returning ${s.value} upward.`):p!==null&&y!==null?(N=s.value,f="BOTH_NON_NULL_LCA",L=`left=${p} AND right=${y} (both non-NULL!) -> LCA = ${s.value}`,l=`Split discovered bottom-up at ${s.value}! Left subtree reported ${p} and right subtree reported ${y}. Therefore ${s.value} is the Lowest Common Ancestor!`):(p!==null||y!==null)&&(N=p!==null?p:y,f="BUBBLE_UP",L=`left=${p??"NULL"}, right=${y??"NULL"} -> bubble up ${N}`,l=`Only one subtree of ${s.value} returned a non-NULL result (${N}). Passing ${N} upward to ${s.value}'s parent.`),d[s.value]=N,c.push({curr:s.value,visited:[...x],returnedMap:{...d},decision:f,lca:f==="BOTH_NON_NULL_LCA"?s.value:null,comparisonText:L,explanation:l,callStack:[...u]}),u.pop(),N}const h=i(a),b=r&&g?h:null;return c.push({curr:b,visited:[...x],returnedMap:{...d},decision:b!==null?"FINAL_FOUND":"FINAL_MISSING",lca:b,comparisonText:b!==null?`Result: LCA(${n}, ${o}) = ${b} (visited ${x.length} of ${$.length} nodes)`:`Result: NULL (foundP=${r}, foundQ=${g} -> missing target key!)`,explanation:b!==null?`Bottom-up recursion finished! Every node was inspected (${x.length} calls), and ${b} was verified with both foundP=true and foundQ=true.`:`Post-order guard caught a missing target (foundP=${r}, foundQ=${g}). Returning NULL instead of falsely reporting ${h??"NULL"}.`,callStack:[b!==null?`RETURN Node(${b}) [O(N) time, O(h) stack]`:"RETURN NULL [Missing key rejected safely]"]}),c}function ae(){const a=v.useRef([]),[n,o]=v.useState("bst"),[c,x]=v.useState(10),[d,r]=v.useState(45),[g,u]=v.useState("p"),[i,h]=v.useState(0),[b,s]=v.useState(!1);v.useEffect(()=>{const t=new IntersectionObserver(m=>{m.forEach(T=>{T.isIntersecting&&T.target.classList.add("is-visible")})},{threshold:.08});return a.current.forEach(m=>{m&&t.observe(m)}),()=>t.disconnect()},[]);const p=t=>{t&&!a.current.includes(t)&&a.current.push(t)},y=n==="bst"?I:E,w=n==="bst"?z:$,N=v.useMemo(()=>q(y),[y]),f=v.useMemo(()=>n==="bst"?K(I,c,d):X(E,c,d),[n,c,d]),l=f[Math.min(i,f.length-1)]||f[0];v.useEffect(()=>{if(!b)return;if(i>=f.length-1){s(!1);return}const t=setTimeout(()=>{h(m=>Math.min(m+1,f.length-1))},1050);return()=>clearTimeout(t)},[b,i,f.length]);const L=t=>{s(!1),o(t),h(0),t==="bst"?(x(10),r(45)):(x(50),r(60))},k=(t,m)=>{s(!1),x(t),r(m),h(0)},G=t=>{s(!1),h(0),g==="p"?(x(t),u("q")):(r(t),u("p"))},M=n==="bst"?[{label:"Split at 30 (10, 45)",p:10,q:45},{label:"Split at Root 50 (25, 60)",p:25,q:60},{label:"Ancestor Case (30, 45)",p:30,q:45},{label:"Same Node (25, 25)",p:25,q:25},{label:"Missing Key (20, 999)",p:20,q:999}]:[{label:"Subtree Split at 20 (50, 60)",p:50,q:60},{label:"Root Split at 10 (40, 90)",p:40,q:90},{label:"Ancestor Case (30, 60)",p:30,q:60},{label:"Missing Key (50, 999)",p:50,q:999}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🌿"}),e.jsx("span",{children:"DSA Segment 2 · Topic 9"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Lowest Common Ancestor (LCA) in BST vs General Binary Trees"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why a sorted Binary Search Tree finds the Lowest Common Ancestor in a single ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"O(h)"})," guided descent with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"})," space, while an unordered Binary Tree relies on ",e.jsx("code",{className:"text-amber-300 font-mono",children:"O(N)"})," bottom-up post-order recursion."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-205"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Real-World Intuition & Lab Discussion"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy · Sukanta Hui & Barrackpore Lab Batch"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🧭"})," Plain-English Analogy: Signed Highway vs. Unmarked Village Roads"]}),e.jsxs("p",{children:["Suppose two friends, ",e.jsx("strong",{className:"text-cyan-300",children:"p"})," and ",e.jsx("strong",{className:"text-emerald-300",children:"q"}),", live in houses inside a hierarchy. Their ",e.jsx("strong",{children:"Lowest Common Ancestor (LCA)"})," is the deepest junction (or manager in an org chart) from which you can still reach both of them—including the case where one friend lives directly at the junction!"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/90 border border-cyan-800/60 space-y-1.5",children:[e.jsx("div",{className:"text-cyan-300 font-bold",children:"1. BST = Numbered Signposts at Every Fork"}),e.jsxs("p",{className:"text-slate-400",children:["At junction 50, a signpost says: ",e.jsx("em",{children:'"Houses < 50 go LEFT, Houses > 50 go RIGHT."'})," If you are looking for houses 10 and 45, you know immediately both are smaller than 50, so you walk left without ever checking the right wing! The very first fork where one friend is on the left and the other is on the right (say 30) is your LCA!"]})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/90 border border-amber-800/60 space-y-1.5",children:[e.jsx("div",{className:"text-amber-300 font-bold",children:"2. General Binary Tree = Unmarked Roads"}),e.jsxs("p",{className:"text-slate-400",children:["There are no number signposts! House 50 might sit under house 20 on the left side, while house 40 sits under 30. You have to send scouts down ",e.jsx("strong",{children:"both"}),' left and right roads. Whenever a junction receives a "found one!" signal from ',e.jsx("em",{children:"both"})," its left scout and right scout, that junction knows it is the meeting point (LCA)!"]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:`"Sir, why can't we just use the short BST split comparison on every binary tree? It looks so fast and clean!"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Great question, Swadeep! In a BST, if both p and q are smaller than curr->data, the global BST invariant guarantees neither of them can possibly exist in curr->right. In a general binary tree, values have no ordering—house 5 could easily be hiding inside the right subtree of 90. Using BST comparison there will steer you down the wrong branch."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsx("em",{children:`"And what if one of the target nodes IS an ancestor of the other—like finding LCA(30, 45) when 45 is inside 30's subtree?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"By definition, every node is an ancestor of itself! In BST mode, as soon as curr hits 30, the condition (both < 30 OR both > 30) becomes false, so it stops right at 30. In general tree recursion, 30 returns itself upward."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsx("em",{children:`"Wait—what if p = 20 is in the tree, but q = 999 isn't in the tree at all? Doesn't the textbook 6-line general tree code return 20 by mistake?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Debangshu:"})," ",e.jsx("em",{children:'"Oh! Even in BST mode, at root 50, 20 < 50 < 999 looks like a split, so naive BST code would wrongly return 50!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Spot on, both of you! That is the #1 interview trap. Unless the problem guarantees both p and q exist in the tree, always verify existence—via containsBST() in a BST, or full post-order foundP && foundQ flags in a general binary tree."'})]})]})]})]})]})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Interactive LCA Finder: BST Split vs. General Tree Recursion"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Pick target nodes (p, q) or click nodes directly on the tree, then step through each algorithm"})]}),e.jsxs("div",{className:"inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800",children:[e.jsx("button",{type:"button",onClick:()=>L("bst"),className:`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${n==="bst"?"bg-cyan-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}`,children:"BST Mode · O(h) Split"}),e.jsx("button",{type:"button",onClick:()=>L("general"),className:`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${n==="general"?"bg-amber-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}`,children:"General Tree · O(N) Bottom-Up"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-950/70 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"lg:col-span-5 flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>u("p"),className:`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${g==="p"?"bg-sky-500/20 border-sky-400 text-sky-300":"bg-slate-900 border-slate-700 text-slate-400"}`,children:"Node p:"}),e.jsxs("select",{value:c,onChange:t=>k(Number(t.target.value),d),className:"bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-sky-300 focus:outline-none focus:border-sky-400",children:[w.map(t=>e.jsx("option",{value:t,children:t},`p-${t}`)),e.jsx("option",{value:999,children:"999 (Missing)"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>u("q"),className:`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${g==="q"?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-700 text-slate-400"}`,children:"Node q:"}),e.jsxs("select",{value:d,onChange:t=>k(c,Number(t.target.value)),className:"bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-400",children:[w.map(t=>e.jsx("option",{value:t,children:t},`q-${t}`)),e.jsx("option",{value:999,children:"999 (Missing)"})]})]}),e.jsxs("span",{className:"text-[11px] text-slate-400 font-mono",children:["Click tree node to set ",e.jsx("strong",{className:g==="p"?"text-sky-300":"text-emerald-300",children:g})]})]}),e.jsx("div",{className:"lg:col-span-7 flex flex-wrap items-center gap-2 lg:justify-end",children:M.map(t=>e.jsx("button",{type:"button",onClick:()=>k(t.p,t.q),className:`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition ${c===t.p&&d===t.q?"bg-cyan-950 border-cyan-500 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:t.label},t.label))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950/90 border border-slate-800 rounded-2xl p-3 overflow-x-auto",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-2 pb-2 text-[11px] font-mono text-slate-400",children:[e.jsx("span",{children:n==="bst"?"BST Invariant Active: Left &lt; Node &lt; Right":"Unordered Binary Tree: Note 40 &gt; 30 on left, 20 &lt; 30 on right!"}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-sky-500 inline-block"})," p (",c,")"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"})," q (",d,")"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," LCA"]})]})]}),e.jsxs("svg",{viewBox:"0 0 700 300",className:"w-full min-w-[520px] h-auto select-none",children:[N.edges.map(t=>{const m=n==="bst"&&l.path?.includes(t.from)&&l.path?.includes(t.to),T=n==="bst"&&(l.pruned?.includes(t.from)||l.pruned?.includes(t.to));return e.jsx("line",{x1:t.x1,y1:t.y1,x2:t.x2,y2:t.y2,stroke:m?"#22d3ee":T?"#1e293b":"#475569",strokeWidth:m?3:2,strokeDasharray:T?"4 4":void 0,className:"transition-all duration-300"},t.id)}),N.nodes.map(t=>{const m=t.value===c,T=t.value===d,O=t.value===l.curr,R=t.value===l.lca,D=n==="bst"&&l.pruned?.includes(t.value),W=n==="bst"?l.path?.includes(t.value):l.visited?.includes(t.value),S=n==="general"&&l.returnedMap?l.returnedMap[t.value]:void 0;let A="#0f172a",B="#475569",j="#e2e8f0";return D?(A="#020617",B="#1e293b",j="#475569"):R?(A="#78350f",B="#fbbf24",j="#fef3c7"):O?(A="#164e63",B="#22d3ee",j="#cffafe"):W&&(A="#1e293b",B="#38bdf8"),e.jsxs("g",{onClick:()=>G(t.value),className:"cursor-pointer",children:[O&&e.jsx("circle",{cx:t.x,cy:t.y,r:26,fill:"none",stroke:"#22d3ee",strokeWidth:2,strokeDasharray:"4 3"}),e.jsx("circle",{cx:t.x,cy:t.y,r:20,fill:A,stroke:B,strokeWidth:R||O?3:2,className:"transition-all duration-300"}),e.jsx("text",{x:t.x,y:t.y+5,textAnchor:"middle",fill:j,fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:t.value}),(m||T)&&e.jsxs("g",{children:[e.jsx("rect",{x:t.x-16,y:t.y-34,width:32,height:14,rx:4,fill:m&&T?"#a855f7":m?"#0284c7":"#059669"}),e.jsx("text",{x:t.x,y:t.y-24,textAnchor:"middle",fill:"#ffffff",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",children:m&&T?"p,q":m?"p":"q"})]}),S!==void 0&&e.jsxs("g",{children:[e.jsx("rect",{x:t.x+14,y:t.y+10,width:34,height:15,rx:4,fill:S!==null?"#065f46":"#1e293b",stroke:S!==null?"#34d399":"#475569",strokeWidth:1}),e.jsx("text",{x:t.x+31,y:t.y+21,textAnchor:"middle",fill:S!==null?"#a7f3d0":"#94a3b8",fontSize:"9",fontFamily:"monospace",children:S!==null?`ret:${S}`:"NULL"})]})]},t.value)})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsxs("span",{className:"text-cyan-400 font-bold",children:["Step ",Math.min(i+1,f.length)," / ",f.length]}),e.jsx("span",{className:`px-2 py-0.5 rounded font-bold ${l.lca!==null?"bg-amber-500/20 text-amber-300 border border-amber-500/40":l.decision==="MISSING_GUARD"||l.decision==="FINAL_MISSING"?"bg-rose-500/20 text-rose-300 border border-rose-500/40":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:l.lca!==null?`LCA = ${l.lca}`:l.decision})]}),e.jsx("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-cyan-300 break-words",children:l.comparisonText}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:l.explanation})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-xs font-bold text-sky-400 font-mono flex items-center justify-between",children:[e.jsx("span",{children:n==="bst"?"Iterative Pointer (O(1) Space)":"Recursion Call Stack (O(h) Space)"}),e.jsx("span",{className:"text-slate-400",children:n==="bst"?`Visited: ${l.path?.length||0}`:`Depth: ${l.callStack?.length||0}`})]}),e.jsx("div",{className:"space-y-1.5 max-h-36 overflow-y-auto font-mono text-xs",children:(l.callStack||[]).map((t,m)=>e.jsx("div",{className:"px-2.5 py-1.5 rounded bg-slate-900 border border-slate-800 text-emerald-300",children:t},m))})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-1",children:[e.jsx("button",{type:"button",onClick:()=>{s(!1),h(t=>Math.max(0,t-1))},disabled:i===0,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition border border-slate-700",children:"⏮ Step Back"}),e.jsx("button",{type:"button",onClick:()=>{i>=f.length-1&&h(0),s(t=>!t)},className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950",children:b?"⏸ Pause":i>=f.length-1?"🔁 Replay":"▶ Auto Play"}),e.jsx("button",{type:"button",onClick:()=>{s(!1),h(t=>Math.min(f.length-1,t+1))},disabled:i>=f.length-1,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition border border-slate-700",children:"Step Forward ⏭"}),e.jsx("button",{type:"button",onClick:()=>{s(!1),h(0)},className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition border border-slate-800",children:"Reset"})]})]})}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics: Four Ways to Solve LCA"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," BST Split Comparison (Iterative O(1) Space)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Start at ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"curr = root"}),". While ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"curr != NULL"}),": if both keys are smaller, go left; if both are larger, go right; otherwise ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"curr"})," is the split point (LCA)."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Prunes half the remaining search space at each step in balanced BSTs."}),e.jsxs("li",{children:["Uses a single ",e.jsx("code",{className:"font-mono",children:"while"})," loop—zero call-stack overflow risk!"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," General Tree Bottom-Up Post-Order Recursion"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Ask left subtree and right subtree for targets. If ",e.jsx("strong",{children:"both"})," return non-NULL, ",e.jsx("code",{className:"text-amber-300 font-mono",children:"root"})," is the split point! If only one side returns non-NULL, bubble that pointer upward."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Single O(N) traversal pass—no auxiliary path arrays needed."}),e.jsxs("li",{children:["Track ",e.jsx("code",{className:"font-mono",children:"foundP"})," and ",e.jsx("code",{className:"font-mono",children:"foundQ"})," in post-order to reject missing keys."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Root-to-Node Path Array Comparison"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Record the path from root to ",e.jsx("code",{className:"font-mono",children:"p"})," and from root to ",e.jsx("code",{className:"font-mono",children:"q"})," in two arrays, then scan both arrays from index 0 until they diverge; the last equal node is the LCA."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Great when you also need the exact path or distance between p and q."}),e.jsxs("li",{children:["Formula: ",e.jsx("code",{className:"text-sky-300 font-mono",children:"dist(p, q) = depth(p) + depth(q) - 2 * depth(LCA)"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Parent-Pointer Two-Pointer Trick"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When nodes store a ",e.jsx("code",{className:"font-mono",children:"parent"})," pointer, walk pointers ",e.jsx("code",{className:"font-mono",children:"a = p"})," and ",e.jsx("code",{className:"font-mono",children:"b = q"})," upward. Whenever one hits ",e.jsx("code",{className:"font-mono",children:"NULL"}),", redirect it to the other's start node—they meet at the LCA!"]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Runs in O(h) time and O(1) auxiliary space even on unordered trees."}),e.jsx("li",{children:"Identical to the linked-list intersection algorithm."})]})]})]})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Corner Cases"]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2.5",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"1. Missing Target Key:"})," If ",e.jsx("code",{className:"font-mono",children:"p"})," exists but ",e.jsx("code",{className:"font-mono",children:"q"})," is absent, naive BST split and short-circuit BT recursion BOTH return wrong answers! Guard with ",e.jsx("code",{className:"font-mono",children:"containsBST"})," or ",e.jsx("code",{className:"font-mono",children:"foundP && foundQ"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"2. Ancestor-of-Other:"})," If ",e.jsx("code",{className:"font-mono",children:"p"})," is an ancestor of ",e.jsx("code",{className:"font-mono",children:"q"}),", the LCA is ",e.jsx("code",{className:"font-mono",children:"p"})," itself. Never stop exploring ",e.jsx("code",{className:"font-mono",children:"p"}),"'s children before updating ",e.jsx("code",{className:"font-mono",children:"foundQ"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"3. Same Node (p == q):"})," Returns ",e.jsx("code",{className:"font-mono",children:"p"})," (provided ",e.jsx("code",{className:"font-mono",children:"p"})," exists in the tree)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"4. Skewed BST (h = N - 1):"})," Sorted insertions degrade BST LCA from ",e.jsx("code",{className:"font-mono",children:"O(log N)"})," to ",e.jsx("code",{className:"font-mono",children:"O(N)"}),"; prefer iterative BST LCA to avoid stack overflow."]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity Summary: BST vs. General Binary Tree"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 rounded-xl overflow-hidden font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Method"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Time (Avg / Worst)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Aux Space"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Tree Requirement"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:"BST Iterative Split"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(log N) / O(N)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Strict BST (unique keys)"})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-sky-300",children:"BST Recursive Split"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(log N) / O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(h) stack"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Strict BST (unique keys)"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"General BT Post-Order"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N) / O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(h) stack"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Any Binary Tree"})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Path Array Compare"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N) / O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(h) arrays"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Any Binary Tree"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"Parent 2-Pointer"}),e.jsx("td",{className:"p-3 text-sky-300",children:"O(h)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Nodes with parent ptr"})]})]})]})}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Notice how maintaining an ",e.jsx("strong",{className:"text-emerald-300",children:"AVL balanced BST"})," keeps ",e.jsx("code",{className:"font-mono text-cyan-300",children:"h = O(log N)"})," at all times—so on 1,000,000 nodes, BST LCA finishes in ~20 comparisons instead of ~1,000,000!"]})]})]})}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"BST Iterative/Recursive + General BT Missing-Key-Safe LCA"})]}),e.jsx(V,{code:U,initialCode:U,title:"ExampleDiscussionLowestCommonADemo.c"})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(H,{title:"Topic 9 Practice MCQs & Concept Check",subtitle:"30 carefully designed questions on BST vs General Binary Tree LCA, invariants, and corner cases",questions:_})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(F,{content:Y,title:"DSA Topic 9 Note: Lowest Common Ancestor (LCA) in BST vs General Binary Trees"})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Q,{topicName:"LCA in BST vs General Binary Trees",note:"Whenever you compare two algorithms on trees, ask first: what structural invariant does the tree guarantee? In a BST, key ordering lets you discard half the tree in O(1) work per level. In an unordered binary tree, bottom-up recursion is your sharpest tool—just never forget the missing-node guard!"})})]})]})}export{ae as default};
