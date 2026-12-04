import{b as c,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as Q}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as J}from"./FAQTemplate-16IfroqC.js";import{P as _}from"./PlainTextPrint-C6NaUtnE.js";import{E as ee}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const te=[{id:1,question:"What is the exact mathematical formula for the Balance Factor (BF) of a node N in an AVL tree?",options:["BF(N) = height(N->left) - height(N->right)","BF(N) = height(N->left) + height(N->right)","BF(N) = count(N->left) - count(N->right)","BF(N) = N->key - N->left->key"],answer:"BF(N) = height(N->left) - height(N->right)",explanation:"The Balance Factor of a node is defined as the height of its left subtree minus the height of its right subtree. It measures whether the node is left-heavy (positive), right-heavy (negative), or equal in height (zero)."},{id:2,question:"Which set of Balance Factor values is permitted at every node in a valid AVL tree?",options:["{ -1, 0, +1 }","{ -2, -1, 0, +1, +2 }","{ 0, +1 }","Any integer as long as the inorder traversal is sorted"],answer:"{ -1, 0, +1 }",explanation:"An AVL tree enforces the strict height-balance invariant |BF(N)| <= 1 at every node. As soon as any node reaches BF = +2 or BF = -2, a rotation is required to restore balance."},{id:3,question:"If we use 1-based node height (where height(NULL) = 0 and height(leaf) = 1), what is the Balance Factor of a single-node leaf?",options:["0","1","-1","2"],answer:"0",explanation:"A leaf node has left = NULL (height 0) and right = NULL (height 0). Therefore BF = 0 - 0 = 0. Note that even under 0-based edge height (NULL = -1), BF = (-1) - (-1) = 0."},{id:4,question:"A node z has left subtree height 3 and right subtree height 1. What is BF(z) and what does it indicate?",options:["BF(z) = +2, indicating a critical left-heavy imbalance requiring LL or LR rotation","BF(z) = -2, indicating a critical right-heavy imbalance requiring RR or RL rotation","BF(z) = +1, indicating the node is still AVL balanced","BF(z) = +4, indicating the tree must be rebuilt from scratch"],answer:"BF(z) = +2, indicating a critical left-heavy imbalance requiring LL or LR rotation",explanation:"BF(z) = height(left) - height(right) = 3 - 1 = +2. Because |BF(z)| > 1 and the sign is positive, the left side is too tall by 2 levels, triggering either an LL or LR rotation."},{id:5,question:"Which imbalance case occurs when keys 30, 20, 10 are inserted in that order into an initially empty AVL tree?",options:["LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation","RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation","LR (Left-Right) imbalance at node 30, fixed by a Double Rotation","RL (Right-Left) imbalance at node 30, fixed by a Double Rotation"],answer:"LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation",explanation:"20 becomes left child of 30, and 10 becomes left child of 20. Node 30 gets BF = 2 - 0 = +2 with 10 inserted in the Left subtree of its Left child (LL). A single rotateRight(30) lifts 20 to the root."},{id:6,question:"Which imbalance case occurs when keys 10, 20, 30 are inserted sequentially into an empty AVL tree?",options:["RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation","LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation","RL (Right-Left) imbalance at node 10, fixed by a Double Rotation","No imbalance occurs because 3 nodes always form a valid AVL tree"],answer:"RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation",explanation:"20 goes to the right of 10, and 30 goes to the right of 20. Node 10 gets BF = 0 - 2 = -2 (Right-Right chain). Calling rotateLeft(10) promotes 20 as root with 10 on its left and 30 on its right."},{id:7,question:"In a Single Right Rotation rotateRight(z) where y = z->left, what happens to y->right (subtree T3)?",options:["T3 is reattached as z->left before y->right becomes z","T3 is deleted and freed from heap memory","T3 becomes the new root of the entire tree","T3 is moved to z->right"],answer:"T3 is reattached as z->left before y->right becomes z",explanation:"All keys in T3 are strictly greater than y and strictly less than z (y < T3 < z). When z moves down to become y->right, z->left becomes available and safely adopts T3, preserving the BST ordering invariant."},{id:8,question:"In a Single Left Rotation rotateLeft(z) where y = z->right, where is y->left (subtree T2) placed?",options:["z->right = T2, and then y->left = z","z->left = T2, and then y->right = z","T2 is attached as y->right","T2 is discarded during height recalculation"],answer:"z->right = T2, and then y->left = z",explanation:"Because T2 sits between z and y in sorted order (z < T2 < y), moving z down to y->left leaves z->right open to adopt T2 cleanly."},{id:9,question:"Why must updateHeight(z) be called BEFORE updateHeight(y) at the end of rotateRight(z)?",options:["Because z is now a child of y, so y's new height depends on z's updated height","Because C compilers forbid updating parent structs after child structs","Because z is freed immediately after updateHeight(z)","The order does not matter because heights never change during rotation"],answer:"Because z is now a child of y, so y's new height depends on z's updated height",explanation:"After rotation, y is the new subtree root and z is y's child. If you computed y's height first, it would read z's old pre-rotation height and store an incorrect height in y."},{id:10,question:"Which pair of single rotations correctly fixes an LR (Left-Right) imbalance at node z?",options:["First rotateLeft(z->left), then rotateRight(z)","First rotateRight(z->left), then rotateLeft(z)","First rotateRight(z), then rotateLeft(z->right)","A single rotateRight(z) alone fixes LR imbalance"],answer:"First rotateLeft(z->left), then rotateRight(z)",explanation:"In an LR zig-zag (z -> left y -> right x), rotating left on child y straightens the zig-zag into an LL shape at z. Then rotating right on z promotes x to the subtree root and balances both sides."},{id:11,question:"Which pair of single rotations correctly fixes an RL (Right-Left) imbalance at node z?",options:["First rotateRight(z->right), then rotateLeft(z)","First rotateLeft(z->right), then rotateRight(z)","First rotateLeft(z), then rotateRight(z->left)","Two consecutive rotateLeft(z) calls"],answer:"First rotateRight(z->right), then rotateLeft(z)",explanation:"In an RL zig-zag (z -> right y -> left x), rotating right on y transforms the shape into an RR chain at z. Rotating left on z then promotes x to become the balanced root."},{id:12,question:"Suppose keys 30, 10, 20 are inserted in order into an empty AVL tree. Which node becomes the final root after rebalancing?",options:["20","30","10","NULL"],answer:"20",explanation:"Inserting 30, 10, 20 creates an LR zig-zag at 30 (BF = +2, left child 10 has BF = -1). Step 1: rotateLeft(10) makes 20 the left child of 30. Step 2: rotateRight(30) promotes 20 as root with 10 on left and 30 on right."},{id:13,question:"Suppose keys 10, 30, 20 are inserted in order into an empty AVL tree. What imbalance case is triggered at node 10?",options:["RL (Right-Left) imbalance","LR (Left-Right) imbalance","RR (Right-Right) imbalance","LL (Left-Left) imbalance"],answer:"RL (Right-Left) imbalance",explanation:"30 is right of 10, and 20 is left of 30. Node 10 has BF = -2 and its right child 30 has BF = +1. That is an RL zig-zag fixed by rotateRight(30) followed by rotateLeft(10)."},{id:14,question:"Why does a single Right Rotation on z fail to balance an LR zig-zag (30 -> left 10 -> right 20)?",options:["It swings the heavy middle node 20 onto z's left, flipping z's imbalance to 10 (BF = -2) instead of balancing","It violates the BST property by putting 30 on the left of 10","It causes an infinite recursion loop in C","It deletes the middle node 20"],answer:"It swings the heavy middle node 20 onto z's left, flipping z's imbalance to 10 (BF = -2) instead of balancing",explanation:"If you directly rotateRight(30), 10 becomes root with 30 on its right and 20 hanging as 30->left. Now node 10 has left height 0 and right height 2 (BF = -2), merely trading an LR problem for an RL problem!"},{id:15,question:"Which statement is ALWAYS true about the Inorder Traversal before and after any AVL rotation (LL, RR, LR, or RL)?",options:["The Inorder Traversal sequence remains 100% identical before and after rotation","The Inorder Traversal reverses from ascending to descending","The root always becomes the first element of the Inorder Traversal","Subtrees T2 and T3 swap their sorted positions"],answer:"The Inorder Traversal sequence remains 100% identical before and after rotation",explanation:"AVL rotations only restructure vertical parent-child links while strictly preserving horizontal left-to-right order. Therefore, an AVL tree remains a valid BST at all times."},{id:16,question:"What is the time complexity of performing a single rotation (LL or RR) or a double rotation (LR or RL) once the imbalanced node z is identified?",options:["O(1) constant time","O(log N) logarithmic time","O(N) linear time","O(N log N) time"],answer:"O(1) constant time",explanation:"Each rotation only reassigns 2 to 4 local child pointers and updates 2 to 3 stored node heights. It never traverses subtrees, so the rotation itself is strictly O(1)."},{id:17,question:"During AVL insertion, if an ancestor becomes imbalanced (|BF| = 2), how many rotation operations (counting a double rotation as one logical fix) are needed at most to rebalance the ENTIRE tree?",options:["At most 1 rotation fix (either one single rotation or one double rotation) at the lowest imbalanced ancestor","Up to N rotations across every leaf node","Always log2(N) rotations walking up to the root","Exactly 4 rotations per insertion"],answer:"At most 1 rotation fix (either one single rotation or one double rotation) at the lowest imbalanced ancestor",explanation:"Rotating the lowest imbalanced ancestor restores its subtree height to what it was BEFORE the insertion occurred. Therefore, all higher ancestors automatically return to their original valid Balance Factors!"},{id:18,question:"How does AVL deletion differ from AVL insertion regarding the number of rotations required?",options:["Deletion may reduce a subtree's height, potentially triggering up to O(log N) rotations along the path back to the root","Deletion never causes imbalances in an AVL tree","Deletion always requires exactly 0 rotations","Deletion only ever uses RR rotations"],answer:"Deletion may reduce a subtree's height, potentially triggering up to O(log N) rotations along the path back to the root",explanation:"Unlike insertion, fixing an imbalance after deletion can reduce the rotated subtree's height by 1, which can cascade a new |BF| = 2 imbalance to its parent all the way up to the root."},{id:19,question:"When checking Balance Factors during AVL deletion (where you don't have an inserted key to compare), how do you distinguish LL from LR when BF(z) > 1?",options:["Check BF(z->left): if BF(z->left) >= 0 it is LL; if BF(z->left) < 0 it is LR","Check BF(z->right): if BF(z->right) > 0 it is LL","Always apply LR regardless of child balance factor","Compare z->key with 0"],answer:"Check BF(z->left): if BF(z->left) >= 0 it is LL; if BF(z->left) < 0 it is LR",explanation:"Using child Balance Factors works for BOTH insertion and deletion! Notice the >= 0 check: if z->left has BF == 0 (which can happen after deletion), a single Right Rotation (LL) cleanly balances z."},{id:20,question:"What is the asymptotic worst-case height h of an AVL tree containing N nodes?",options:["O(log N), strictly bounded above by approximately 1.44 * log2(N + 2)","O(N), same as a skewed plain BST","O(sqrt(N))","O(N log N)"],answer:"O(log N), strictly bounded above by approximately 1.44 * log2(N + 2)",explanation:"Using Fibonacci tree bounds (minimum nodes for height h is N(h) = F(h+3) - 1), the height of an AVL tree grows logarithmically with N, never exceeding ~1.44 * log2(N + 2)."},{id:21,question:"What happens if an AVL implementation forgets to check `if (node == NULL) return 0;` inside `getHeight(node)`?",options:["Dereferencing NULL->height triggers a Segmentation Fault (SIGSEGV) whenever inspecting a leaf's empty child pointers","The compiler automatically substitutes 0 for NULL->height","The tree converts itself into a Red-Black tree","Balance factors simply shift by +1 without crashing"],answer:"Dereferencing NULL->height triggers a Segmentation Fault (SIGSEGV) whenever inspecting a leaf's empty child pointers",explanation:"In C, every leaf node has left == NULL and right == NULL. Accessing node->height without checking for NULL dereferences address 0x0 and crashes immediately."},{id:22,question:"Why does `struct AVLNode` store an `int height` field instead of computing height recursively inside `getBalanceFactor` every time?",options:["Caching height in each node lets getBalanceFactor run in O(1) instead of O(N) per ancestor check","Because recursive height functions cannot return integers in C","Because C structs require at least two int fields to compile","Storing height eliminates the need for left and right pointers"],answer:"Caching height in each node lets getBalanceFactor run in O(1) instead of O(N) per ancestor check",explanation:"If height were recomputed recursively from scratch at each node during insertion, each insertion would degrade to O(N) instead of O(log N). Caching height keeps each BF check strictly O(1)."},{id:23,question:"Which of the four AVL rotation cases does NOT exist when inserting strictly ascending keys 1, 2, 3, 4, 5, 6, 7 into an empty AVL tree?",options:["LL, LR, and RL never occur — every imbalance triggered by strictly ascending inserts is an RR case","RR never occurs","LR and RL occur on every single insert","Every insert triggers an LL imbalance"],answer:"LL, LR, and RL never occur — every imbalance triggered by strictly ascending inserts is an RR case",explanation:"Each newly inserted key is larger than all existing keys, so it always lands at the rightmost leaf. Thus every resulting imbalance is strictly Right-Right (RR), resolved by Single Left Rotations."},{id:24,question:"When freeing an entire AVL tree in C, which traversal order must `freeAVLTree` use to avoid use-after-free bugs?",options:["Postorder traversal (free left, free right, then free(root))","Preorder traversal (free(root), then free left, then free right)","Level-order without storing child pointers","Only free(root) is needed because C automatically frees child structs"],answer:"Postorder traversal (free left, free right, then free(root))",explanation:"If you call free(root) before freeing root->left and root->right, reading root->left afterward accesses freed memory (undefined behavior). Postorder safely deallocates children before the parent."},{id:25,question:"In a double rotation (LR or RL), which node from the original `z -> y -> x` triple ends up as the new local root of that 3-node group?",options:["x (the grandchild node)","z (the original imbalanced ancestor)","y (the middle child node)","T1 (the leftmost leaf subtree)"],answer:"x (the grandchild node)",explanation:"In both LR and RL double rotations, the grandchild x sits strictly between y and z in sorted order (either y < x < z or z < x < y). Lifting x to the top puts y and z symmetrically as its left and right children."},{id:26,question:"In standard AVL Deletion, after rebalancing node z and performing a rotation, why must the algorithm continue walking UP to the root?",options:["Because shrinking a subtree's height by 1 at z can create new |BF| = 2 imbalances at higher ancestors all the way to the root","Because AVL deletion always converts the tree into a min-heap","Because `left` and `right` pointers are reversed at every odd level","Because C `free()` automatically resets ancestor heights to zero"],answer:"Because shrinking a subtree's height by 1 at z can create new |BF| = 2 imbalances at higher ancestors all the way to the root",explanation:"Insertion restores the pre-insert subtree height after a single fix, stopping propagation. Deletion can decrease a rebalanced subtree's height by 1, triggering cascading rotations up to O(log N) ancestors."},{id:27,question:"What is the MINIMUM number of nodes `N(h)` required to build an AVL tree of height `h` (using edge-based height where leaf has height 0, NULL = -1; or node-count height where leaf = 1, NULL = 0)?",options:["Given by the Fibonacci recurrence N(h) = 1 + N(h - 1) + N(h - 2)","Exact powers of 2: N(h) = 2^h","Strictly linear: N(h) = h + 1","Factorial growth: N(h) = h!"],answer:"Given by the Fibonacci recurrence N(h) = 1 + N(h - 1) + N(h - 2)",explanation:"To maximize height for as few nodes as possible while keeping |BF| <= 1 at every node, one child takes height h-1 and the other takes minimum height h-2, yielding sparse Fibonacci-AVL trees."},{id:28,question:"If you insert the 7 keys [50, 25, 75, 10, 30, 60, 80] in that order into an empty AVL tree, how many rotations are performed?",options:["0 rotations (the tree stays naturally balanced at every step)","1 LL rotation","2 LR rotations","4 rotations"],answer:"0 rotations (the tree stays naturally balanced at every step)",explanation:"This insertion sequence fills level by level as a complete 7-node binary tree where every node has BF in {-1, 0, +1}, so no rotation triggers."},{id:29,question:"After inserting keys [20, 10, 30, 5, 15, 2] into an initially empty AVL tree, which node becomes unbalanced (|BF| = 2) upon inserting 2, and which rotation fixes it?",options:["Node 20 becomes unbalanced (BF = +2) with left child 10 (BF = +1), triggering an LL Single Right Rotation at root 20","Node 10 becomes unbalanced (BF = +2), triggering an LR rotation","Node 5 becomes unbalanced (BF = +2), triggering an RR rotation","No node becomes unbalanced"],answer:"Node 20 becomes unbalanced (BF = +2) with left child 10 (BF = +1), triggering an LL Single Right Rotation at root 20",explanation:"Before inserting 2: height(10)=2 (left=5, right=15), height(30)=1 -> BF(20)=+1. Inserting 2 as 5->left raises height(5)=2 and height(10)=3, so BF(20)=3-1=+2 and 2 < 10 -> LL Single Right Rotation makes 10 the new root."},{id:30,question:"How do AVL Trees compare to Red-Black Trees in typical textbook/interview complexity trade-offs?",options:["AVL trees are more strictly balanced (faster lookups, height <= 1.44 log2 N), while Red-Black trees allow slightly taller trees (up to 2 log2 N) for fewer rotations during updates","Red-Black trees forbid rotations during deletion whereas AVL allows them","AVL trees have O(N) search time whereas Red-Black trees are O(1)","AVL trees cannot store integer keys"],answer:"AVL trees are more strictly balanced (faster lookups, height <= 1.44 log2 N), while Red-Black trees allow slightly taller trees (up to 2 log2 N) for fewer rotations during updates",explanation:"AVL's strict |BF| <= 1 keeps search paths shorter for read-heavy workloads, while Red-Black trees bound rotations per deletion to O(1) amortized/worst-case (at most 3 rotations), favoring write-heavy structures like OS kernel maps."}],ne=`================================================================================\r
CODER & ACCOTAX - ADVANCED TECHNICAL STUDY NOTE\r
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees\r
Topic 3: AVL Self-Balancing Trees: Balance Factor & Rotations (LL, RR, LR, RL)\r
Mentor: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. WHY AVL TREES EXIST (THE SKEWED BST PROBLEM)\r
--------------------------------------------------------------------------------\r
A plain Binary Search Tree (BST) preserves sorted order (Left < Root < Right),\r
but it does NOT guarantee balanced shape. If you insert keys in sorted order\r
(e.g., 10, 20, 30, 40, 50), a plain BST degenerates into a right-skewed chain\r
of height N. Search, insertion, and deletion collapse from O(log N) to O(N).\r
\r
Invented in 1962 by Adelson-Velsky and Landis, an AVL Tree is the first\r
self-balancing Binary Search Tree. After every insertion or deletion, it checks\r
whether any ancestor became lopsided and repairs the shape locally in O(1)\r
pointer rotations while preserving the BST inorder sequence.\r
\r
2. HEIGHT & BALANCE FACTOR (BF) FORMULA\r
--------------------------------------------------------------------------------\r
Convention used in our C implementation (1-based node height):\r
  • height(NULL) = 0\r
  • height(leaf) = 1\r
  • height(node) = 1 + max(height(node->left), height(node->right))\r
\r
Balance Factor (BF) of any node N:\r
  BF(N) = height(N->left) - height(N->right)\r
\r
(Note: Even if a textbook uses edge-based height where height(NULL) = -1 and\r
height(leaf) = 0, BF(N) = height(L) - height(R) evaluates to the EXACT SAME\r
integer at every single node!)\r
\r
AVL Balance Invariant:\r
  For EVERY node N in a valid AVL tree:\r
      BF(N) ∈ { -1, 0, +1 }   (equivalently, |BF(N)| <= 1)\r
\r
Interpreting the Sign of BF(N):\r
  • BF(N) =  0  -> Perfectly balanced left and right heights\r
  • BF(N) = +1  -> Left-heavy by 1 level (still valid)\r
  • BF(N) = -1  -> Right-heavy by 1 level (still valid)\r
  • BF(N) >= +2 -> CRITICAL LEFT IMBALANCE (needs LL or LR rotation)\r
  • BF(N) <= -2 -> CRITICAL RIGHT IMBALANCE (needs RR or RL rotation)\r
\r
3. THE 4 IMBALANCE CASES & ROTATION MECHANICS\r
--------------------------------------------------------------------------------\r
Always identify the LOWEST (deepest) ancestor \`z\` whose |BF(z)| becomes 2.\r
Look at the path of two edges going toward the taller side (\`z -> y -> x\`):\r
\r
[CASE 1: LL (Left-Left)] -> Single Right Rotation: rotateRight(z)\r
  Condition: BF(z) > +1 AND BF(z->left) >= 0  (insertion in left of left)\r
  ASCII Diagram:\r
           z (BF=+2)                   y (BF=0)\r
          / \\                         / \\\r
     y (+1)  T4    rotateRight(z)    x   z\r
      / \\          =============>   / \\ / \\\r
     x   T3                        T1 T2 T3 T4\r
    / \\\r
   T1  T2\r
  Pointer Steps:\r
    y = z->left;  T3 = y->right;\r
    y->right = z; z->left = T3;\r
    updateHeight(z); updateHeight(y);  /* ALWAYS update z before y! */\r
\r
[CASE 2: RR (Right-Right)] -> Single Left Rotation: rotateLeft(z)\r
  Condition: BF(z) < -1 AND BF(z->right) <= 0 (insertion in right of right)\r
  ASCII Diagram:\r
     z (BF=-2)                         y (BF=0)\r
    / \\                               / \\\r
   T1  y (-1)      rotateLeft(z)     z   x\r
      / \\          ============>    / \\ / \\\r
     T2  x                         T1 T2 T3 T4\r
        / \\\r
       T3  T4\r
  Pointer Steps:\r
    y = z->right; T2 = y->left;\r
    y->left = z;  z->right = T2;\r
    updateHeight(z); updateHeight(y);\r
\r
[CASE 3: LR (Left-Right)] -> Double Rotation: rotateLeft(y) then rotateRight(z)\r
  Condition: BF(z) > +1 AND BF(z->left) < 0   (zig-zag: left child, right grandchild)\r
  Why Single Rotation Fails: A single rotateRight(z) leaves x dangling and flips\r
  the imbalance to -2 instead of fixing it.\r
  ASCII Diagram:\r
       z (+2)                  z (+2)                   x (0)\r
      / \\       Step 1:       / \\       Step 2:        /   \\\r
    y(-1) T4  rotateLeft(y)  x   T4   rotateRight(z)  y     z\r
    / \\       ===========>  / \\       =============> / \\   / \\\r
   T1  x                   y   T3                   T1 T2 T3 T4\r
      / \\                 / \\\r
     T2  T3              T1  T2\r
\r
[CASE 4: RL (Right-Left)] -> Double Rotation: rotateRight(y) then rotateLeft(z)\r
  Condition: BF(z) < -1 AND BF(z->right) > 0  (zig-zag: right child, left grandchild)\r
  ASCII Diagram:\r
     z (-2)                  z (-2)                    x (0)\r
    / \\       Step 1:       / \\        Step 2:        /   \\\r
   T1  y(+1) rotateRight(y) T1 x     rotateLeft(z)   z     y\r
      / \\    ============>    / \\    =============> / \\   / \\\r
     x   T4                  T2  y                 T1 T2 T3 T4\r
    / \\                         / \\\r
   T2  T3                      T3  T4\r
\r
4. CRITICAL INVARIANTS & CORNER CASES\r
--------------------------------------------------------------------------------\r
[✓] BST Inorder Preservation:\r
    Notice in all 4 diagrams above, the inorder sequence of subtrees and nodes\r
    BEFORE rotation is: T1, y, T2, x, T3, z, T4 (or symmetric order).\r
    AFTER rotation, the inorder sequence is IDENTICAL!\r
[✓] Height Update Order Inside Rotation:\r
    After rotating, \`z\` becomes a child of \`y\` (or \`x\`). Therefore you MUST call\r
    \`updateHeight(z)\` BEFORE \`updateHeight(y)\`. Updating \`y\` first reads \`z\`'s\r
    stale height and corrupts Balance Factors above \`y\`!\r
[✓] Insertion vs Deletion Rotations:\r
    - Insertion triggers AT MOST ONE single or double rotation (fixing the lowest\r
      imbalanced ancestor restores the original subtree height).\r
    - Deletion may require O(log N) rotations walking all the way up to root.\r
    - During deletion, BF(z->left) == 0 can occur in LL (and BF(z->right) == 0\r
      in RR), which is why deletion checks \`>= 0\` and \`<= 0\` rather than \`key\`\r
      comparisons!\r
\r
5. COMPLEXITY & MEMORY SUMMARY\r
--------------------------------------------------------------------------------\r
Height Bound: h <= 1.44 * log2(N + 2) - 0.328 (Strictly O(log N))\r
Operation         Time Complexity    Pointer Reassignments\r
--------------------------------------------------------------------------------\r
Search            O(log N)           0\r
Insertion         O(log N)           At most 1 single (2 ptrs) or double (4 ptrs)\r
Deletion          O(log N)           Up to O(log N) rotations up to root\r
Single Rotation   O(1)               2 child pointers + 2 height updates\r
Double Rotation   O(1)               4 child pointers + 3 height updates\r
Node Memory       24 Bytes (64-bit)  key(4) + height(4) + left(8) + right(8)\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,U=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 3: AVL Self-Balancing Trees - Balance Factor, Single (LL, RR) & Double (LR, RL) Rotations\r
 * Module: Binary Trees, BST & AVL Self-Balancing Trees\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
/* Convention: height(NULL) = 0, leaf height = 1, BF = height(left) - height(right) */\r
typedef struct AVLNode {\r
    int key;\r
    int height;\r
    struct AVLNode* left;\r
    struct AVLNode* right;\r
} AVLNode;\r
\r
static int maxInt(int a, int b) {\r
    return (a > b) ? a : b;\r
}\r
\r
static int getHeight(const AVLNode* node) {\r
    return (node != NULL) ? node->height : 0;\r
}\r
\r
static int getBalanceFactor(const AVLNode* node) {\r
    if (node == NULL) {\r
        return 0;\r
    }\r
    return getHeight(node->left) - getHeight(node->right);\r
}\r
\r
static void updateHeight(AVLNode* node) {\r
    if (node != NULL) {\r
        node->height = 1 + maxInt(getHeight(node->left), getHeight(node->right));\r
    }\r
}\r
\r
static AVLNode* createAVLNode(int key) {\r
    AVLNode* node = (AVLNode*)malloc(sizeof(*node));\r
    if (node == NULL) {\r
        fprintf(stderr, "Error: Out of heap memory while allocating key %d\\n", key);\r
        exit(EXIT_FAILURE);\r
    }\r
    node->key = key;\r
    node->height = 1;\r
    node->left = NULL;\r
    node->right = NULL;\r
    return node;\r
}\r
\r
/**\r
 * Right Rotation (Fixes LL Imbalance at z)\r
 *        z                    y\r
 *       / \\                  / \\\r
 *      y   T4    ----->     x   z\r
 *     / \\                      / \\\r
 *    x   T3                   T3  T4\r
 */\r
static AVLNode* rotateRight(AVLNode* z) {\r
    AVLNode* y = z->left;\r
    AVLNode* T3 = y->right;\r
\r
    /* Perform pointer rotation */\r
    y->right = z;\r
    z->left = T3;\r
\r
    /* Update heights bottom-up: z first, then new subtree root y */\r
    updateHeight(z);\r
    updateHeight(y);\r
\r
    return y;\r
}\r
\r
/**\r
 * Left Rotation (Fixes RR Imbalance at z)\r
 *      z                      y\r
 *     / \\                    / \\\r
 *    T1  y      ----->      z   x\r
 *       / \\                / \\\r
 *      T2  x              T1  T2\r
 */\r
static AVLNode* rotateLeft(AVLNode* z) {\r
    AVLNode* y = z->right;\r
    AVLNode* T2 = y->left;\r
\r
    /* Perform pointer rotation */\r
    y->left = z;\r
    z->right = T2;\r
\r
    /* Update heights bottom-up: z first, then new subtree root y */\r
    updateHeight(z);\r
    updateHeight(y);\r
\r
    return y;\r
}\r
\r
/**\r
 * Double Rotation: LR (Left Rotate left child, then Right Rotate z)\r
 */\r
static AVLNode* rotateLeftRight(AVLNode* z) {\r
    z->left = rotateLeft(z->left);\r
    return rotateRight(z);\r
}\r
\r
/**\r
 * Double Rotation: RL (Right Rotate right child, then Left Rotate z)\r
 */\r
static AVLNode* rotateRightLeft(AVLNode* z) {\r
    z->right = rotateRight(z->right);\r
    return rotateLeft(z);\r
}\r
\r
static AVLNode* insertAVL(AVLNode* node, int key, bool verbose) {\r
    /* 1. Standard BST Insertion */\r
    if (node == NULL) {\r
        return createAVLNode(key);\r
    }\r
\r
    if (key < node->key) {\r
        node->left = insertAVL(node->left, key, verbose);\r
    } else if (key > node->key) {\r
        node->right = insertAVL(node->right, key, verbose);\r
    } else {\r
        /* Duplicate keys are not inserted in standard AVL */\r
        return node;\r
    }\r
\r
    /* 2. Update height of this ancestor node */\r
    updateHeight(node);\r
\r
    /* 3. Compute Balance Factor = height(left) - height(right) */\r
    int bf = getBalanceFactor(node);\r
\r
    /* 4. Check the 4 imbalance cases */\r
\r
    /* Case 1: Left-Left (LL) */\r
    if (bf > 1 && key < node->left->key) {\r
        if (verbose) {\r
            printf("  [LL Imbalance at %d (BF=%+d)] -> Applying Single Right Rotation\\n", node->key, bf);\r
        }\r
        return rotateRight(node);\r
    }\r
\r
    /* Case 2: Right-Right (RR) */\r
    if (bf < -1 && key > node->right->key) {\r
        if (verbose) {\r
            printf("  [RR Imbalance at %d (BF=%+d)] -> Applying Single Left Rotation\\n", node->key, bf);\r
        }\r
        return rotateLeft(node);\r
    }\r
\r
    /* Case 3: Left-Right (LR) */\r
    if (bf > 1 && key > node->left->key) {\r
        if (verbose) {\r
            printf("  [LR Imbalance at %d (BF=%+d)] -> Applying Double Rotation (Left on %d, then Right on %d)\\n",\r
                   node->key, bf, node->left->key, node->key);\r
        }\r
        return rotateLeftRight(node);\r
    }\r
\r
    /* Case 4: Right-Left (RL) */\r
    if (bf < -1 && key < node->right->key) {\r
        if (verbose) {\r
            printf("  [RL Imbalance at %d (BF=%+d)] -> Applying Double Rotation (Right on %d, then Left on %d)\\n",\r
                   node->key, bf, node->right->key, node->key);\r
        }\r
        return rotateRightLeft(node);\r
    }\r
\r
    return node;\r
}\r
\r
static void printPreorderWithBF(const AVLNode* root) {\r
    if (root == NULL) {\r
        return;\r
    }\r
    printf("%d(h=%d,BF=%+d) ", root->key, root->height, getBalanceFactor(root));\r
    printPreorderWithBF(root->left);\r
    printPreorderWithBF(root->right);\r
}\r
\r
static void printInorder(const AVLNode* root) {\r
    if (root == NULL) {\r
        return;\r
    }\r
    printInorder(root->left);\r
    printf("%d ", root->key);\r
    printInorder(root->right);\r
}\r
\r
static bool verifyAVLInvariant(const AVLNode* root) {\r
    if (root == NULL) {\r
        return true;\r
    }\r
    int bf = getBalanceFactor(root);\r
    if (bf < -1 || bf > 1) {\r
        return false;\r
    }\r
    if (root->left != NULL && root->left->key >= root->key) {\r
        return false;\r
    }\r
    if (root->right != NULL && root->right->key <= root->key) {\r
        return false;\r
    }\r
    return verifyAVLInvariant(root->left) && verifyAVLInvariant(root->right);\r
}\r
\r
static void freeAVLTree(AVLNode* root) {\r
    if (root == NULL) {\r
        return;\r
    }\r
    freeAVLTree(root->left);\r
    freeAVLTree(root->right);\r
    free(root);\r
}\r
\r
static void runCaseDemo(const char* label, const int keys[], int count) {\r
    AVLNode* root = NULL;\r
    printf("--- %s ---\\n", label);\r
    printf("Inserting sequence: ");\r
    for (int i = 0; i < count; i++) {\r
        printf("%d ", keys[i]);\r
    }\r
    printf("\\n");\r
\r
    for (int i = 0; i < count; i++) {\r
        root = insertAVL(root, keys[i], true);\r
    }\r
\r
    printf("Preorder (key, h, BF): ");\r
    printPreorderWithBF(root);\r
    printf("\\nInorder (sorted check): ");\r
    printInorder(root);\r
    printf("\\nAVL & BST Invariant Valid: %s\\n\\n", verifyAVLInvariant(root) ? "YES" : "NO");\r
\r
    freeAVLTree(root);\r
}\r
\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("   CODER & ACCOTAX - AVL SELF-BALANCING TREES & ROTATIONS IN C   \\n");\r
    printf("   Mentor: Sukanta Hui · Barrackpore Lab Demonstration           \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    /* 1. Demonstrate all 4 classic imbalance & rotation cases */\r
    const int llKeys[] = {30, 20, 10};\r
    runCaseDemo("Case 1: LL Imbalance (Single Right Rotation)", llKeys, 3);\r
\r
    const int rrKeys[] = {10, 20, 30};\r
    runCaseDemo("Case 2: RR Imbalance (Single Left Rotation)", rrKeys, 3);\r
\r
    const int lrKeys[] = {30, 10, 20};\r
    runCaseDemo("Case 3: LR Imbalance (Left + Right Double Rotation)", lrKeys, 3);\r
\r
    const int rlKeys[] = {10, 30, 20};\r
    runCaseDemo("Case 4: RL Imbalance (Right + Left Double Rotation)", rlKeys, 3);\r
\r
    /* 2. Stress test: Sorted ascending insert (would degenerate to O(N) in plain BST) */\r
    const int sortedKeys[] = {10, 20, 30, 40, 50, 25, 35, 5, 15};\r
    int n = (int)(sizeof(sortedKeys) / sizeof(sortedKeys[0]));\r
    AVLNode* balanced = NULL;\r
    printf("--- Multi-Rotation Build (Mixed + Sequential Keys) ---\\n");\r
    for (int i = 0; i < n; i++) {\r
        printf("Insert %d:\\n", sortedKeys[i]);\r
        balanced = insertAVL(balanced, sortedKeys[i], true);\r
    }\r
\r
    printf("Final Root: %d | Tree Height: %d\\n", balanced->key, getHeight(balanced));\r
    printf("Final Preorder (key, h, BF): ");\r
    printPreorderWithBF(balanced);\r
    printf("\\nFinal Inorder (sorted): ");\r
    printInorder(balanced);\r
    printf("\\nAVL Invariant Verified: %s\\n", verifyAVLInvariant(balanced) ? "PASS" : "FAIL");\r
\r
    freeAVLTree(balanced);\r
    return 0;\r
}\r
`,i=(t,a=null,r=null,s="")=>({value:t,left:a,right:r,tag:s,id:`node-${t}`}),F=t=>t?{value:t.value,left:F(t.left),right:F(t.right),tag:t.tag||"",id:t.id||`node-${t.value}`}:null,w=t=>t?1+Math.max(w(t.left),w(t.right)):0,D=t=>t?w(t.left)-w(t.right):0,B=(t,a=[])=>(t&&(B(t.left,a),a.push(t.value),B(t.right,a)),a),p=(t,a)=>{if(!t)return null;if(t.value===a&&t.left){const r=F(t),s=r.left,l=s.right;return s.right=r,r.left=l,s}return{...t,left:p(t.left,a),right:p(t.right,a)}},b=(t,a)=>{if(!t)return null;if(t.value===a&&t.right){const r=F(t),s=r.right,l=s.left;return s.left=r,r.right=l,s}return{...t,left:b(t.left,a),right:b(t.right,a)}},E=(t,a)=>t?a<t.value?{...t,left:E(t.left,a)}:a>t.value?{...t,right:E(t.right,a)}:t:i(a),V=t=>{if(!t)return null;const a=V(t.left);if(a)return a;const r=V(t.right);if(r)return r;const s=D(t);if(s>1||s<-1)if(s>1){const l=D(t.left);return{nodeKey:t.value,bf:s,caseType:l>=0?"LL":"LR",childKey:t.left?t.left.value:null}}else{const l=D(t.right);return{nodeKey:t.value,bf:s,caseType:l<=0?"RR":"RL",childKey:t.right?t.right.value:null}}return null},O=(t,a=0,r=50,s=750)=>{if(!t)return{nodes:[],edges:[]};const l=(r+s)/2,u=58+a*82,A=w(t),S=w(t.left),R=w(t.right),y=S-R;let j=[{id:t.id||`node-${t.value}`,value:t.value,tag:t.tag||"",x:l,y:u,depth:a,height:A,leftHeight:S,rightHeight:R,bf:y,isImbalanced:y>1||y<-1}],x=[];if(t.left){const m=O(t.left,a+1,r,l);j=j.concat(m.nodes),x.push({id:`edge-${t.value}-L-${t.left.value}`,fromX:l,fromY:u,toX:m.nodes[0].x,toY:m.nodes[0].y,branch:"L",fromValue:t.value,toValue:t.left.value}),x=x.concat(m.edges)}if(t.right){const m=O(t.right,a+1,l,s);j=j.concat(m.nodes),x.push({id:`edge-${t.value}-R-${t.right.value}`,fromX:l,fromY:u,toX:m.nodes[0].x,toY:m.nodes[0].y,branch:"R",fromValue:t.value,toValue:t.right.value}),x=x.concat(m.edges)}return{nodes:j,edges:x}},re=(t,a)=>{if(t==="LL")if(a){const r=i(40,i(20,i(10,i(5,null,null,"T1"),null,"x"),i(30,null,null,"T3"),"y"),i(50,null,null,"T4"),"z"),s=p(r,40);return{label:"LL (Left-Left) With Subtree T3",badge:"Single Right Rotation",accent:"cyan",zKey:40,yKey:20,xKey:10,transferredKey:30,summary:"Node 40 has BF = 3 - 1 = +2. Watch how inner subtree T3 (key 30) transfers from 20->right to 40->left!",steps:[{title:"Before Rotation (Imbalanced: BF(40) = +2)",tree:r,highlightKeys:[40,30],cCode:`/* z = 40, y = 20, T3 = 30 */
bf(40) = height(20) - height(50) = 3 - 1 = +2;
// Notice T3 (30) is currently y->right (20 < 30 < 40)`,note:"When 40 moves down to become 20->right, what happens to 20's old right child (30)? Since 20 < 30 < 40, 30 safely becomes 40->left!"},{title:"After rotateRight(40) — T3 Transferred & Balanced!",tree:s,highlightKeys:[20,40,30],cCode:`y->right = z;   // 20->right = 40
z->left = T3;   // 40->left = 30 (T3 adopted!)
updateHeight(40); updateHeight(20);`,note:"Subtree 30 transferred cleanly to 40->left! Notice BF(40) = 0, BF(20) = 0, and Inorder [5, 10, 20, 30, 40, 50] is unchanged."}]}}else{const r=i(30,i(20,i(10,null,null,"x"),null,"y"),null,"z"),s=p(r,30);return{label:"LL (Left-Left) Imbalance",badge:"Single Right Rotation",accent:"cyan",zKey:30,yKey:20,xKey:10,transferredKey:null,summary:"Inserted 30 → 20 → 10. Node 30 has BF = +2 and its left child 20 has BF = +1.",steps:[{title:"Before Rotation (Imbalanced: BF(30) = +2)",tree:r,highlightKeys:[30],cCode:`/* Imbalance detected at z = 30 */
bf = height(30->left) - height(30->right) = 2 - 0 = +2;
// Left child 20 has BF = +1 (>= 0) => LL Case`,note:"30 is top-heavy on its left-left path (30 → 20 → 10). Click 'Apply Rotation' to perform rotateRight(30)."},{title:"After rotateRight(30) — Balanced!",tree:s,highlightKeys:[20,10,30],cCode:`AVLNode* y = z->left;      // y = 20
AVLNode* T3 = y->right;  // NULL
y->right = z;            // 20->right = 30
z->left = T3;            // 30->left = NULL
updateHeight(z); updateHeight(y);`,note:"20 rises to become the new subtree root! Node 30 rotates clockwise down to 20->right. Every node now has BF = 0."}]}}if(t==="RR")if(a){const r=i(20,i(10,null,null,"T1"),i(40,i(30,null,null,"T2"),i(50,null,i(60,null,null,"T4"),"x"),"y"),"z"),s=b(r,20);return{label:"RR (Right-Right) With Subtree T2",badge:"Single Left Rotation",accent:"sky",zKey:20,yKey:40,xKey:50,transferredKey:30,summary:"Node 20 has BF = 1 - 3 = -2. Watch inner subtree T2 (key 30) transfer from 40->left to 20->right!",steps:[{title:"Before Rotation (Imbalanced: BF(20) = -2)",tree:r,highlightKeys:[20,30],cCode:`/* z = 20, y = 40, T2 = 30 */
bf(20) = height(10) - height(40) = 1 - 3 = -2;
// T2 (30) sits between 20 and 40 (20 < 30 < 40)`,note:"When 40 becomes root and 20 becomes 40->left, 30 (which was 40->left) must move to 20->right to keep BST order intact."},{title:"After rotateLeft(20) — T2 Transferred & Balanced!",tree:s,highlightKeys:[40,20,30],cCode:`y->left = z;    // 40->left = 20
z->right = T2;  // 20->right = 30 (T2 adopted!)
updateHeight(20); updateHeight(40);`,note:"Subtree 30 transferred to 20->right! Now BF(20) = 0, BF(40) = 0, and Inorder [10, 20, 30, 40, 50, 60] is preserved."}]}}else{const r=i(10,null,i(20,null,i(30,null,null,"x"),"y"),"z"),s=b(r,10);return{label:"RR (Right-Right) Imbalance",badge:"Single Left Rotation",accent:"sky",zKey:10,yKey:20,xKey:30,transferredKey:null,summary:"Inserted 10 → 20 → 30. Node 10 has BF = -2 and its right child 20 has BF = -1.",steps:[{title:"Before Rotation (Imbalanced: BF(10) = -2)",tree:r,highlightKeys:[10],cCode:`/* Imbalance detected at z = 10 */
bf = height(10->left) - height(10->right) = 0 - 2 = -2;
// Right child 20 has BF = -1 (<= 0) => RR Case`,note:"10 leans steeply right-right (10 → 20 → 30). Click 'Apply Rotation' to perform rotateLeft(10)."},{title:"After rotateLeft(10) — Balanced!",tree:s,highlightKeys:[20,10,30],cCode:`AVLNode* y = z->right;     // y = 20
AVLNode* T2 = y->left;   // NULL
y->left = z;             // 20->left = 10
z->right = T2;           // 10->right = NULL
updateHeight(z); updateHeight(y);`,note:"20 lifts counter-clockwise to become the root, pulling 10 down as 20->left. All Balance Factors become 0!"}]}}if(t==="LR")if(a){const r=i(50,i(20,i(10,null,null,"T1"),i(30,null,i(40,null,null,"T3"),"x"),"y"),i(60,null,null,"T4"),"z"),s={...r,left:b(r.left,20)},l=p(s,50);return{label:"LR (Left-Right) With Subtree T3",badge:"Double Rotation (Left + Right)",accent:"amber",zKey:50,yKey:20,xKey:30,transferredKey:40,summary:"BF(50) = +2 and BF(20) = -1. Grandchild 30 carries child 40 (T3), which transfers to 50->left in Step 2!",steps:[{title:"Before Rotation (LR Zig-Zag: BF(50) = +2, BF(20) = -1)",tree:r,highlightKeys:[50,20,30],cCode:`/* z = 50, y = 20, x = 30, T3 = 40 */
bf(50) = 3 - 1 = +2; bf(20) = 1 - 2 = -1;
// Step 1 will rotateLeft(20) to pull x=30 up.`,note:"Notice 30 has right child 40 (T3). Watch 30 rise in two steps while 40 safely lands on 50->left."},{title:"Step 1: rotateLeft(20) — Converted LR into LL",tree:s,highlightKeys:[30,20,40],cCode:`z->left = rotateLeft(20);
// 30 is now 50->left; 20 became 30->left; 40 stays 30->right`,note:"rotateLeft(20) puts 30 directly under 50. Now 50 (BF=+2) has left child 30 (BF=+1), a textbook LL shape!"},{title:"Step 2: rotateRight(50) — T3 (40) Transferred & Balanced!",tree:l,highlightKeys:[30,50,40],cCode:`return rotateRight(50);
// 30 becomes root; 40 (30->right) moves to 50->left!`,note:"rotateRight(50) promotes 30 to root and attaches 40 onto 50->left. All BFs are in {-1, 0, +1}!"}]}}else{const r=i(30,i(10,null,i(20,null,null,"x"),"y"),null,"z"),s={...r,left:b(r.left,10)},l=p(s,30);return{label:"LR (Left-Right) Zig-Zag Imbalance",badge:"Double Rotation (Left + Right)",accent:"amber",zKey:30,yKey:10,xKey:20,transferredKey:null,summary:"Inserted 30 → 10 → 20. Node 30 has BF = +2, while left child 10 has opposite sign BF = -1 (zig-zag!).",steps:[{title:"Before Rotation (LR Zig-Zag: BF(30) = +2, BF(10) = -1)",tree:r,highlightKeys:[30,10],cCode:`/* Imbalance at z = 30, left child y = 10 */
bf(30) = +2, bf(10) = -1 (opposite signs!)
// Single rotateRight(30) would fail! Straighten y first.`,note:"Because 30 → 10 → 20 bends left then right, a single Right Rotation on 30 would just flip the imbalance to -2. We need 2 steps!"},{title:"Step 1: rotateLeft(10) — Straightened into LL Shape!",tree:s,highlightKeys:[20,10],cCode:`/* Step 1 of Double Rotation: Left Rotate child y=10 */
z->left = rotateLeft(z->left);
// Tree is now 30 -> 20 -> 10 (a clean LL chain!)`,note:"rotateLeft(10) lifted 20 above 10. Notice 30 still has BF = +2, but the zig-zag is now straightened into a classic LL line!"},{title:"Step 2: rotateRight(30) — Fully Balanced!",tree:l,highlightKeys:[20,10,30],cCode:`/* Step 2 of Double Rotation: Right Rotate z=30 */
return rotateRight(z);
// Grandchild x=20 is now the balanced root!`,note:"rotateRight(30) lifts grandchild 20 to the root, placing 10 on the left and 30 on the right. Every node has BF = 0!"}]}}if(a){const r=i(20,i(10,null,null,"T1"),i(50,i(40,i(30,null,null,"T2"),null,"x"),i(60,null,null,"T4"),"y"),"z"),s={...r,right:p(r.right,50)},l=b(s,20);return{label:"RL (Right-Left) With Subtree T2",badge:"Double Rotation (Right + Left)",accent:"emerald",zKey:20,yKey:50,xKey:40,transferredKey:30,summary:"BF(20) = -2 and BF(50) = +1. Grandchild 40 carries child 30 (T2), which transfers to 20->right in Step 2!",steps:[{title:"Before Rotation (RL Zig-Zag: BF(20) = -2, BF(50) = +1)",tree:r,highlightKeys:[20,50,40],cCode:`/* z = 20, y = 50, x = 40, T2 = 30 */
bf(20) = 1 - 3 = -2; bf(50) = 2 - 1 = +1;
// Step 1 rotates right at y=50 to lift x=40.`,note:"Grandchild 40 has left child 30 (T2). Step 1 straightens the right branch; Step 2 lifts 40 and moves 30 to 20->right."},{title:"Step 1: rotateRight(50) — Converted RL into RR",tree:s,highlightKeys:[40,50,30],cCode:`z->right = rotateRight(50);
// 40 is now 20->right; 50 became 40->right; 30 stays 40->left`,note:"rotateRight(50) aligns 20 → 40 → 50 into a pure RR configuration!"},{title:"Step 2: rotateLeft(20) — T2 (30) Transferred & Balanced!",tree:l,highlightKeys:[40,20,30],cCode:`return rotateLeft(20);
// 40 becomes root; 30 (40->left) moves to 20->right!`,note:"rotateLeft(20) promotes 40 to root and attaches 30 to 20->right. Every node satisfies |BF| <= 1!"}]}}else{const r=i(10,null,i(30,i(20,null,null,"x"),null,"y"),"z"),s={...r,right:p(r.right,30)},l=b(s,10);return{label:"RL (Right-Left) Zig-Zag Imbalance",badge:"Double Rotation (Right + Left)",accent:"emerald",zKey:10,yKey:30,xKey:20,transferredKey:null,summary:"Inserted 10 → 30 → 20. Node 10 has BF = -2, while right child 30 has opposite sign BF = +1 (zig-zag!).",steps:[{title:"Before Rotation (RL Zig-Zag: BF(10) = -2, BF(30) = +1)",tree:r,highlightKeys:[10,30],cCode:`/* Imbalance at z = 10, right child y = 30 */
bf(10) = -2, bf(30) = +1 (opposite signs!)
// Straighten y=30 first with rotateRight(30).`,note:"10 → 30 → 20 bends right then left. A single Left Rotation on 10 cannot balance it; we first straighten 30 → 20."},{title:"Step 1: rotateRight(30) — Straightened into RR Shape!",tree:s,highlightKeys:[20,30],cCode:`/* Step 1 of Double Rotation: Right Rotate child y=30 */
z->right = rotateRight(z->right);
// Tree is now 10 -> 20 -> 30 (clean RR chain!)`,note:"rotateRight(30) pulls 20 up above 30. Now 10 (BF=-2) has a pure RR chain (10 → 20 → 30)."},{title:"Step 2: rotateLeft(10) — Fully Balanced!",tree:l,highlightKeys:[20,10,30],cCode:`/* Step 2 of Double Rotation: Left Rotate z=10 */
return rotateLeft(z);
// Grandchild x=20 is now the balanced root!`,note:"rotateLeft(10) lifts grandchild 20 to the root with 10 on the left and 30 on the right. Balanced with BF = 0 everywhere!"}]}}};function he(){const t=c.useRef([]),[a,r]=c.useState("cases"),[s,l]=c.useState("LL"),[u,A]=c.useState(!1),[S,R]=c.useState(0),[y,k]=c.useState(()=>i(30,i(20),null)),[j,x]=c.useState("10"),[m,L]=c.useState("Tree has 30 and 20. Try inserting 10 to trigger an LL imbalance, then click Apply Rotation!"),[v,W]=c.useState("LL");c.useEffect(()=>{const n=new IntersectionObserver(g=>{g.forEach(f=>{f.isIntersecting&&f.target.classList.add("is-visible")})},{threshold:.08});return t.current.forEach(g=>{g&&n.observe(g)}),()=>n.disconnect()},[]);const N=n=>{n&&!t.current.includes(n)&&t.current.push(n)},h=c.useMemo(()=>re(s,u),[s,u]),T=Math.min(S,h.steps.length-1),C=h.steps[T],d=c.useMemo(()=>V(y),[y]),z=a==="cases"?C.tree:y,K=c.useMemo(()=>O(z,0,50,750),[z]),H=c.useMemo(()=>B(z,[]),[z]),q=c.useMemo(()=>B(h.steps[0].tree,[]),[h]),M=n=>{r("cases"),l(n),R(0)},$=()=>{T<h.steps.length-1?R(n=>n+1):R(h.steps.length-1)},P=()=>{R(0)},Y=()=>{const n=parseInt(j,10);if(isNaN(n))return;if(d){L(`Imbalance (${d.caseType} at node ${d.nodeKey}) is active! Click 'Apply Rotation' first before inserting another key.`);return}if(B(y,[]).includes(n)){L(`Key ${n} already exists in the tree. AVL ignores duplicate keys.`);return}const f=E(y,n);k(f);const o=V(f);L(o?`Inserted ${n}! Node ${o.nodeKey} now has BF = ${o.bf>0?`+${o.bf}`:o.bf} (${o.caseType} Imbalance). Click 'Apply Rotation' to rebalance!`:`Inserted ${n}. All nodes still satisfy |BF| <= 1 (Tree remains balanced).`),x("")},G=()=>{if(!d){L("Every node already has BF in {-1, 0, +1}. No rotation needed!");return}const{nodeKey:n,caseType:g,childKey:f}=d;let o=F(y);g==="LL"?(o=p(o,n),L(`Applied Single Right Rotation at node ${n} (LL fixed!).`)):g==="RR"?(o=b(o,n),L(`Applied Single Left Rotation at node ${n} (RR fixed!).`)):g==="LR"?(o=b(o,f),o=p(o,n),L(`Applied Double Rotation (LR): rotateLeft(${f}) followed by rotateRight(${n})!`)):g==="RL"&&(o=p(o,f),o=b(o,n),L(`Applied Double Rotation (RL): rotateRight(${f}) followed by rotateLeft(${n})!`)),k(o)},X=()=>{k(i(30,i(20),null)),x("10"),L("Sandbox reset to [30, 20]. Insert 10 to trigger LL, or insert 25 to trigger LR!")},I=a==="cases"?T===h.steps.length-1:!d;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes imbalancePulse {
          0%, 100% {
            r: 25px;
            filter: drop-shadow(0 0 10px rgba(244, 63, 94, 0.85));
          }
          50% {
            r: 29px;
            filter: drop-shadow(0 0 22px rgba(251, 113, 133, 1));
          }
        }
        .imbalance-glow {
          animation: imbalancePulse 1.2s infinite ease-in-out;
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚖️"}),e.jsx("span",{children:"DSA Segment 2 · Topic 7"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"AVL Self-Balancing Trees: Balance Factor calculation and Single Rotations (LL, RR) & Double Rotations (LR, RL)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed",children:"Prevent a Binary Search Tree from collapsing into an O(N) skewed chain. Measure node heights, compute Balance Factors, and restore O(log N) balance locally with Single (LL, RR) and Double (LR, RL) pointer rotations."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-203"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Why Trees Tilt & How Rotations Fix Them"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Mental Model & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"⚖️"})," Plain-English Analogy: The Hanging Sculpture Mobile"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Imagine three numbered weights — ",e.jsx("strong",{children:"10, 20, 30"})," — hanging from a ceiling rod. In a plain Binary Search Tree, if you hang 10 at the top, then attach 20 to its right, and 30 to 20's right, the entire right side drops two levels deeper than the empty left side! Like an overloaded seesaw, searching down that long chain becomes slow."]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["An ",e.jsx("strong",{children:"AVL Rotation"})," acts like sliding the ceiling hook over to the middle weight (",e.jsx("strong",{children:"20"}),"). Weight 10 stays on the left, weight 30 stays on the right, and suddenly both sides hang at the exact same depth — ",e.jsx("em",{children:"without changing the left-to-right sorted order of a single weight!"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion: BF, Single & Double Rotations"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, in our last BST lab, inserting 10, 20, 30, 40, 50 in order made a straight line! How does an AVL tree know the exact moment a branch gets too tall?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Hui:"})," ",e.jsxs("em",{children:["“Every node keeps track of its height and computes a single number called the ",e.jsx("strong",{children:"Balance Factor"}),": ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"BF = height(Left) - height(Right)"}),". As long as every node stays within ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"-1, 0, +1"}),", the tree is healthy. The moment any node hits ",e.jsx("code",{className:"text-rose-400 font-mono",children:"+2"})," or ",e.jsx("code",{className:"text-rose-400 font-mono",children:"-2"}),", we trigger a local rotation.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsx("em",{children:"“Wait, Sir — if node 30 has a left child 20, and 20 already has a right child 25 (subtree T3), where does 25 go when we rotate 20 up to replace 30?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Hui:"})," ",e.jsxs("em",{children:["“Brilliant question, Tuhina! Because 25 is greater than 20 and smaller than 30, when 30 drops down to become 20's right child, 30's left slot opens up — and 25 snaps right into ",e.jsx("code",{className:"text-amber-300 font-mono",children:"30->left"}),"!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“Then why do we need Double Rotations like LR and RL? Can't one rotation always fix BF = +2?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“I tested 30 → 10 → 20 on paper! A single right rotation on 30 just swings the heavy middle node 20 onto 10's right side, giving 10 a BF of -2! You have to rotate left at 10 first to straighten the zig-zag into LL, and THEN rotate right at 30!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Hui:"})," ",e.jsx("em",{children:"“Spot on, Debangshu and Abhronila! Try all four cases — LL, RR, LR, and RL — in the Interactive AVL Balance Factor & Rotation Explorer below, with and without subtree transfers.”"})]})]})]})]})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive AVL Balance Factor & Rotation Explorer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Inspect node heights (h), Balance Factors (BF = h(L) - h(R)), and apply Single or Double Rotations"})]}),e.jsxs("div",{className:"flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>r("cases"),className:`px-3 py-1.5 rounded-lg transition-all ${a==="cases"?"bg-cyan-600 text-slate-950 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"4 Imbalance Cases (LL / RR / LR / RL)"}),e.jsx("button",{onClick:()=>r("sandbox"),className:`px-3 py-1.5 rounded-lg transition-all ${a==="sandbox"?"bg-emerald-600 text-slate-950 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"Custom Insert Sandbox"})]})]}),a==="cases"?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-950/75 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400 mr-1",children:"Imbalance Case:"}),[{id:"LL",label:"LL (Left-Left)",sub:"Right Rotate"},{id:"RR",label:"RR (Right-Right)",sub:"Left Rotate"},{id:"LR",label:"LR (Left-Right)",sub:"Left + Right"},{id:"RL",label:"RL (Right-Left)",sub:"Right + Left"}].map(n=>{const g=s===n.id;return e.jsxs("button",{onClick:()=>M(n.id),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${g?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold shadow-md":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:[e.jsx("span",{children:n.label}),e.jsxs("span",{className:"ml-1.5 text-[10px] opacity-75",children:["[",n.sub,"]"]})]},n.id)})]}),e.jsxs("div",{className:"flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-[11px] font-mono",children:[e.jsx("button",{onClick:()=>{A(!1),R(0)},className:`px-2.5 py-1 rounded-md transition-all ${u?"text-slate-400 hover:text-white":"bg-sky-600 text-slate-950 font-bold"}`,children:"3-Node Core"}),e.jsx("button",{onClick:()=>{A(!0),R(0)},className:`px-2.5 py-1 rounded-md transition-all ${u?"bg-amber-500 text-slate-950 font-bold":"text-slate-400 hover:text-white"}`,children:"6-Node (Subtree Transfer)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/30 rounded-xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cyan-950 border border-cyan-700 text-cyan-300",children:h.badge}),e.jsx("span",{className:"text-sm font-bold text-slate-100",children:C.title})]}),e.jsx("p",{className:"text-xs text-slate-400",children:h.summary})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:$,disabled:I,className:`px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 ${I?"bg-emerald-900/50 border border-emerald-700/60 text-emerald-300 cursor-default":"bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer"}`,children:[e.jsx("span",{children:I?"✅":"🔄"}),e.jsx("span",{children:I?"Tree Balanced!":h.steps.length===3&&T===0?"Apply Rotation (Step 1 of 2)":h.steps.length===3&&T===1?"Apply Rotation (Step 2 of 2)":"Apply Rotation"})]}),e.jsx("button",{onClick:P,disabled:T===0,className:"px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 text-xs font-mono border border-slate-700 transition-all",children:"↺ Reset Before"})]})]})]}):e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-950/80 border border-emerald-500/30 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:j,onChange:n=>x(n.target.value),placeholder:"Key (e.g. 10)",className:"w-32 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-cyan-300 font-mono focus:outline-none focus:border-cyan-400"}),e.jsx("button",{onClick:Y,className:"px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition-all",children:"+ Insert Key"}),e.jsxs("button",{onClick:G,disabled:!d,className:`px-4 py-2 rounded-lg font-bold text-xs transition-all ${d?"bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg":"bg-slate-800 text-slate-500 cursor-not-allowed"}`,children:["🔄 Apply Rotation ",d?`(${d.caseType})`:""]}),e.jsx("button",{onClick:X,className:"px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono",children:"↺ Reset"})]}),e.jsx("div",{className:"text-xs font-mono",children:d?e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-rose-950/80 border border-rose-500/50 text-rose-300",children:["⚠️ ",d.caseType," Imbalance at ",d.nodeKey," (BF ="," ",d.bf>0?`+${d.bf}`:d.bf,")"]}):e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-600/50 text-emerald-300",children:"✅ Valid AVL Tree (All |BF| <= 1)"})})]}),e.jsxs("div",{className:"relative w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center shadow-inner",children:[e.jsxs("div",{className:"w-full flex flex-wrap items-center justify-between gap-2 pb-2 mb-1 border-b border-slate-800/80 text-[11px] font-mono text-slate-400 px-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-900 border border-emerald-400 inline-block"}),e.jsx("span",{children:"Balanced (BF ∈ {-1, 0, +1})"})]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-rose-900 border border-rose-400 inline-block"}),e.jsx("span",{children:"Critical Imbalance (|BF| >= 2)"})]}),a==="cases"&&u&&h.transferredKey&&e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-amber-900 border border-amber-400 inline-block"}),e.jsxs("span",{children:["Transferred Subtree (",h.transferredKey,")"]})]})]}),e.jsx("span",{className:"text-cyan-400",children:"Formula: BF = height(L) - height(R), height(NULL) = 0"})]}),e.jsxs("svg",{viewBox:"0 0 800 365",className:"w-full h-auto max-h-[390px] select-none",children:[e.jsx("defs",{children:e.jsxs("filter",{id:"avlGlow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"blur",operator:"over"})]})}),K.edges.map(n=>e.jsxs("g",{children:[e.jsx("line",{x1:n.fromX,y1:n.fromY,x2:n.toX,y2:n.toY,stroke:"#334155",strokeWidth:"2.5",className:"transition-all duration-300"}),e.jsx("circle",{cx:(n.fromX+n.toX)/2,cy:(n.fromY+n.toY)/2,r:"9",fill:"#0f172a",stroke:"#475569",strokeWidth:"1"}),e.jsx("text",{x:(n.fromX+n.toX)/2,y:(n.fromY+n.toY)/2+3.5,fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",fill:n.branch==="L"?"#38bdf8":"#34d399",children:n.branch})]},n.id)),K.nodes.map(n=>{const g=a==="cases"&&u&&h.transferredKey===n.value;let f="#064e3b",o="#34d399";n.isImbalanced?(f="#881337",o="#fb7185"):g&&(f="#78350f",o="#fbbf24");const Z=n.bf>0?`+${n.bf}`:`${n.bf}`;return e.jsxs("g",{className:"transition-all duration-300",children:[e.jsx("circle",{cx:n.x,cy:n.y,r:"23",fill:f,stroke:o,strokeWidth:n.isImbalanced?"3.5":"2.5",className:n.isImbalanced?"imbalance-glow":"",filter:n.isImbalanced?"url(#avlGlow)":void 0}),n.tag&&e.jsx("text",{x:n.x,y:n.y-29,textAnchor:"middle",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",fill:n.isImbalanced?"#fda4af":"#94a3b8",children:n.tag}),e.jsx("text",{x:n.x,y:n.y+5,textAnchor:"middle",fontSize:"14",fontWeight:"bold",fontFamily:"monospace",fill:"#ffffff",children:n.value}),e.jsx("rect",{x:n.x-42,y:n.y+27,width:"84",height:"20",rx:"6",fill:n.isImbalanced?"#4c0519":"#0f172a",stroke:n.isImbalanced?"#f43f5e":"#334155",strokeWidth:"1"}),e.jsxs("text",{x:n.x,y:n.y+40,textAnchor:"middle",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",fill:n.isImbalanced?"#fda4af":"#cbd5e1",children:["h=",n.height," BF=",Z]})]},n.id)})]}),e.jsxs("div",{className:"w-full mt-2 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 px-2 text-xs font-mono",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"Inorder Check (Sorted):"}),e.jsxs("span",{className:"text-slate-100 bg-slate-900 px-2 py-0.5 rounded border border-slate-800",children:["[ ",H.join(", ")," ]"]}),a==="cases"&&e.jsx("span",{className:"text-emerald-400 text-[11px]",children:JSON.stringify(H)===JSON.stringify(q)?"✓ Identical to pre-rotation order":"Mismatch"})]}),e.jsxs("div",{className:"text-[11px] text-slate-400",children:["Root Height: ",e.jsx("strong",{className:"text-sky-300",children:w(z)})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400",children:"Step Diagnosis & Mental Check"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-200 leading-relaxed",children:a==="cases"?C.note:m})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400",children:"C Pointer & Height Update Trace"}),e.jsx("pre",{className:"text-[11px] font-mono text-emerald-300 whitespace-pre-wrap leading-snug",children:a==="cases"?C.cCode:d?`// Lowest imbalanced node: z = ${d.nodeKey} (BF = ${d.bf>0?`+${d.bf}`:d.bf})
// Case: ${d.caseType} => Click 'Apply Rotation'`:"// All nodes satisfy -1 <= getBalanceFactor(node) <= +1"})]})]})]})}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-sky-500/30 rounded-2xl p-6 md:p-8 space-y-5 shadow-xl",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Calculating Height & Balance Factor (BF)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold font-mono",children:"1. Node Height"}),e.jsxs("p",{className:"text-slate-300",children:["Using 1-based node height: ",e.jsx("code",{className:"text-cyan-300",children:"height(NULL) = 0"})," and"," ",e.jsx("code",{className:"text-cyan-300",children:"height(leaf) = 1"}),". For any node:"]}),e.jsx("div",{className:"bg-slate-900 p-2 rounded font-mono text-[11px] text-emerald-300",children:"h(N) = 1 + max(h(N->left), h(N->right))"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-amber-300 font-bold font-mono",children:"2. Balance Factor"}),e.jsx("p",{className:"text-slate-300",children:"Subtract right subtree height from left subtree height:"}),e.jsx("div",{className:"bg-slate-900 p-2 rounded font-mono text-[11px] text-amber-300",children:"BF(N) = h(N->left) - h(N->right)"}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Note: Even if a book defines ",e.jsx("code",{className:"text-slate-300",children:"h(NULL) = -1"}),","," ",e.jsx("code",{className:"text-slate-300",children:"BF(N)"})," gives the exact same value!"]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold font-mono",children:"3. Valid vs Critical"}),e.jsxs("ul",{className:"space-y-1 text-slate-300 font-mono text-[11px]",children:[e.jsxs("li",{children:[e.jsx("span",{className:"text-emerald-400",children:"BF ∈ {-1, 0, +1}"})," → Balanced"]}),e.jsxs("li",{children:[e.jsx("span",{className:"text-rose-400",children:"BF >= +2"})," → Left-heavy (LL or LR)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"text-rose-400",children:"BF <= -2"})," → Right-heavy (RR or RL)"]})]}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Always repair the ",e.jsx("strong",{children:"lowest"})," ancestor whose |BF| reaches 2."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"🔄 Mechanics of Single (LL, RR) & Double (LR, RL) Rotations"}),e.jsx("div",{className:"flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:["LL","RR","LR","RL"].map(n=>e.jsxs("button",{onClick:()=>W(n),className:`px-3 py-1.5 rounded-lg transition-all ${v===n?"bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:[n," Case"]},n))})]}),v==="LL"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Case 1: LL (Left-Left) → Single Right Rotation"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) > +1"})," and"," ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->left) >= 0"})," (insertion landed in Left subtree of Left child)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Action:"})," Pull ",e.jsx("code",{className:"text-cyan-300",children:"y = z->left"})," clockwise up to become the new root, make ",e.jsx("code",{className:"text-cyan-300",children:"z"})," the right child of ",e.jsx("code",{className:"text-cyan-300",children:"y"}),", and attach ",e.jsx("code",{className:"text-amber-300",children:"y->right (T3)"})," onto ",e.jsx("code",{className:"text-amber-300",children:"z->left"}),"."]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto",children:`AVLNode* rotateRight(AVLNode* z) {
    AVLNode* y  = z->left;
    AVLNode* T3 = y->right;

    y->right = z;
    z->left  = T3;

    updateHeight(z); // z is now child: update FIRST!
    updateHeight(y); // y is new root: update SECOND!
    return y;
}`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center",children:[e.jsx("div",{className:"text-cyan-400 font-bold mb-2",children:"Structural Transformation (LL)"}),e.jsx("pre",{className:"text-slate-200 leading-relaxed overflow-x-auto",children:`        z (BF=+2)                   y (BF=0)
       / \\                         / \\
   y(+1)  T4    rotateRight(z)    x   z
    / \\         =============>   / \\ / \\
   x   T3                       T1 T2 T3 T4
  / \\
 T1  T2`})]})]}),v==="RR"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-300",children:"Case 2: RR (Right-Right) → Single Left Rotation"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) < -1"})," and"," ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->right) <= 0"})," (insertion landed in Right subtree of Right child)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Action:"})," Pull ",e.jsx("code",{className:"text-sky-300",children:"y = z->right"})," counter-clockwise up to become the new root, make ",e.jsx("code",{className:"text-sky-300",children:"z"})," the left child of ",e.jsx("code",{className:"text-sky-300",children:"y"}),", and attach ",e.jsx("code",{className:"text-amber-300",children:"y->left (T2)"})," onto ",e.jsx("code",{className:"text-amber-300",children:"z->right"}),"."]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto",children:`AVLNode* rotateLeft(AVLNode* z) {
    AVLNode* y  = z->right;
    AVLNode* T2 = y->left;

    y->left  = z;
    z->right = T2;

    updateHeight(z); // z is now child: update FIRST!
    updateHeight(y); // y is new root: update SECOND!
    return y;
}`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center",children:[e.jsx("div",{className:"text-sky-400 font-bold mb-2",children:"Structural Transformation (RR)"}),e.jsx("pre",{className:"text-slate-200 leading-relaxed overflow-x-auto",children:`   z (BF=-2)                        y (BF=0)
  / \\                              / \\
 T1  y(-1)      rotateLeft(z)     z   x
    / \\         =============>   / \\ / \\
   T2  x                        T1 T2 T3 T4
      / \\
     T3  T4`})]})]}),v==="LR"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Case 3: LR (Left-Right) → Double Rotation (Left + Right)"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) > +1"})," and"," ",e.jsx("code",{className:"text-amber-300",children:"BF(z->left) < 0"})," (opposite signs = zig-zag bend)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Two-Step Fix:"})," First call ",e.jsx("code",{className:"text-amber-300",children:"z->left = rotateLeft(z->left)"})," to straighten the zig-zag into an LL chain. Then call ",e.jsx("code",{className:"text-cyan-300",children:"rotateRight(z)"})," to lift grandchild ",e.jsx("code",{className:"text-emerald-300",children:"x"})," to the top!"]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-amber-300 overflow-x-auto",children:`AVLNode* rotateLeftRight(AVLNode* z) {
    z->left = rotateLeft(z->left); // Step 1: LR -> LL
    return rotateRight(z);         // Step 2: Fix LL
}`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center",children:[e.jsx("div",{className:"text-amber-400 font-bold mb-2",children:"Two-Step Transformation (LR)"}),e.jsx("pre",{className:"text-slate-200 leading-relaxed overflow-x-auto",children:`    z(+2)               z(+2)                x(0)
   / \\    Left(y)      / \\    Right(z)      /   \\
 y(-1) T4 ======>    x(+1) T4 ========>    y     z
 / \\                 / \\                  / \\   / \\
T1  x               y   T3               T1 T2 T3 T4
   / \\             / \\
  T2  T3          T1  T2`})]})]}),v==="RL"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300",children:"Case 4: RL (Right-Left) → Double Rotation (Right + Left)"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) < -1"})," and"," ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->right) > 0"})," (opposite signs = zig-zag bend)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Two-Step Fix:"})," First call ",e.jsx("code",{className:"text-emerald-300",children:"z->right = rotateRight(z->right)"})," to straighten the zig-zag into an RR chain. Then call ",e.jsx("code",{className:"text-sky-300",children:"rotateLeft(z)"})," to lift grandchild ",e.jsx("code",{className:"text-emerald-300",children:"x"})," to the top!"]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto",children:`AVLNode* rotateRightLeft(AVLNode* z) {
    z->right = rotateRight(z->right); // Step 1: RL -> RR
    return rotateLeft(z);           // Step 2: Fix RR
}`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center",children:[e.jsx("div",{className:"text-emerald-400 font-bold mb-2",children:"Two-Step Transformation (RL)"}),e.jsx("pre",{className:"text-slate-200 leading-relaxed overflow-x-auto",children:`  z(-2)                z(-2)                  x(0)
 / \\     Right(y)     / \\     Left(z)        /   \\
T1  y(+1) ======>    T1  x(-1) =======>     z     y
   / \\                  / \\                / \\   / \\
  x   T4               T2  y              T1 T2 T3 T4
 / \\                      / \\
T2  T3                   T3  T4`})]})]})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Bugs & Edge Cases in C"]}),e.jsxs("ul",{className:"space-y-3 text-xs sm:text-sm text-slate-300",children:[e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-rose-400",children:"1. Updating Height in the Wrong Order:"})," ","Inside ",e.jsx("code",{className:"text-cyan-300",children:"rotateRight(z)"}),", ",e.jsx("code",{className:"text-cyan-300",children:"z"})," becomes a child of ",e.jsx("code",{className:"text-cyan-300",children:"y"}),". Always call ",e.jsx("code",{className:"text-emerald-300",children:"updateHeight(z)"})," ",e.jsx("em",{children:"before"})," ",e.jsx("code",{className:"text-emerald-300",children:"updateHeight(y)"}),", otherwise ",e.jsx("code",{className:"text-cyan-300",children:"y"})," reads ",e.jsx("code",{className:"text-cyan-300",children:"z"}),"'s stale height!"]}),e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-rose-400",children:"2. NULL Dereference in getHeight():"})," ","Every leaf has ",e.jsx("code",{className:"text-cyan-300",children:"NULL"})," children. Always guard with ",e.jsx("code",{className:"text-emerald-300",children:"node ? node->height : 0"})," before reading ",e.jsx("code",{className:"text-cyan-300",children:"node->height"}),"."]}),e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-amber-300",children:"3. Insertion vs Deletion Rotation Count:"})," ","Insertion needs ",e.jsx("strong",{children:"at most 1"})," single or double rotation (subtree height returns to original). Deletion can shrink a subtree and cascade up to ",e.jsx("strong",{children:"O(log N)"})," rotations back to the root."]}),e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-amber-300",children:"4. Use Child BF for Universal Checks:"})," ","Checking ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->left) >= 0"})," (for LL) and ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->right) <= 0"})," (for RR) handles both insertion and deletion (where child BF can equal 0!)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity & Memory Guarantee"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Because every node maintains ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"|BF| <= 1"}),", the height ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"h"})," of an AVL tree with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"N"})," nodes is strictly bounded by ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"h <= 1.44 * log2(N + 2)"}),"."]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Operation"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Worst Case"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Pointer Work"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-950/40",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Search"}),e.jsx("td",{className:"p-2.5 text-emerald-400",children:"O(log N)"}),e.jsx("td",{className:"p-2.5",children:"0 rotations"})]}),e.jsxs("tr",{className:"bg-slate-950/20",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Insertion"}),e.jsx("td",{className:"p-2.5 text-emerald-400",children:"O(log N)"}),e.jsx("td",{className:"p-2.5",children:"At most 1 single or double rotation"})]}),e.jsxs("tr",{className:"bg-slate-950/40",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Deletion"}),e.jsx("td",{className:"p-2.5 text-emerald-400",children:"O(log N)"}),e.jsx("td",{className:"p-2.5",children:"Up to O(log N) rotations to root"})]}),e.jsxs("tr",{className:"bg-slate-950/20",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Single Rotation (LL/RR)"}),e.jsx("td",{className:"p-2.5 text-cyan-400",children:"O(1)"}),e.jsx("td",{className:"p-2.5",children:"2 pointers + 2 height updates"})]}),e.jsxs("tr",{className:"bg-slate-950/40",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Double Rotation (LR/RL)"}),e.jsx("td",{className:"p-2.5 text-amber-300",children:"O(1)"}),e.jsx("td",{className:"p-2.5",children:"4 pointers + 3 height updates"})]}),e.jsxs("tr",{className:"bg-slate-950/20",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Struct Size (64-bit)"}),e.jsx("td",{className:"p-2.5 text-sky-300",children:"24 Bytes/node"}),e.jsx("td",{className:"p-2.5",children:"key(4) + height(4) + L(8) + R(8)"})]})]})]})})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Complete AVL C Implementation (LL, RR, LR, RL & Leak-Free)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Compiles cleanly with -Wall -Wextra -Werror"})]}),e.jsx(ee,{code:U,initialCode:U,title:"AvlSelfBalancingTreesBalanceFaDemo.c"})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(J,{title:"AVL Balance Factor & Rotations Mastery Quiz (30 Questions)",subtitle:"Test your grasp of BF calculation, LL/RR single rotations, LR/RL double rotations, and C pointer invariants",questions:te})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(_,{content:ne,title:"DSA Printable Note: AVL Balance Factor & Rotations (LL, RR, LR, RL)"})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(Q,{topicName:"AVL Balance Factor & Rotations (LL, RR, LR, RL)",note:"Whenever you trace an AVL rotation on paper, write the Inorder sequence first! A valid rotation never changes left-to-right sorted order — it only lifts the middle key to equalize left and right subtree heights."})})]})]})}export{he as default};
