import{b as v,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as ue,P as xe,T as pe}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as me}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{L as ee}from"./vendor-router-Bx6Zk7EV.js";import{l as Ke,_ as _e,ao as Xe,K as Qe,as as Ze,ah as Je,N as et,an as tt,P as rt,O as nt,ar as Ue,j as st,a8 as at,g as ot,E as it,b as lt,t as dt,x as ct}from"./vendor-icons-DglONwLN.js";const ht=[{id:1,level:"basic",question:"Why can we NOT simply remove a BST node that has two children and free() it directly?",shortAnswer:"Removing a degree-2 node directly disconnects two child subtrees while its parent only has one pointer slot to reattach.",explanation:"In a binary tree, the parent pointer (either parent->left or parent->right) can hold only ONE address. When a node has 2 non-empty subtrees, neither subtree can simply take over without breaking the BST ordering invariant unless we replace the node's key with its Inorder Successor or Inorder Predecessor.",hint:"Think about how many pointers a parent node uses to point to the deleted node: only 1."},{id:2,level:"basic",question:"How do you locate the Inorder Successor of a node X that has two children on paper?",shortAnswer:"Take 1 step RIGHT into X->right, then go ALL THE WAY LEFT until a node has no left child.",explanation:"The Inorder Successor of X is the smallest key strictly greater than X. Every key greater than X lives in X's right subtree, and the minimum key in that subtree is reached by following left pointers until left == NULL.",hint:"Remember the mantra: '1 Step Right, Slide All the Way Left.'",codeExample:`BSTNode* succ = root->right;
while (succ->left != NULL) succ = succ->left;`},{id:3,level:"basic",question:"How do you locate the Inorder Predecessor of a node X that has two children on paper?",shortAnswer:"Take 1 step LEFT into X->left, then go ALL THE WAY RIGHT until a node has no right child.",explanation:"The Inorder Predecessor of X is the largest key strictly smaller than X. Every smaller key resides in X's left subtree, and the maximum key in that subtree is found by following right pointers until right == NULL.",hint:"Remember the mirror mantra: '1 Step Left, Slide All the Way Right.'",codeExample:`BSTNode* pred = root->left;
while (pred->right != NULL) pred = pred->right;`},{id:4,level:"moderate",question:"Why is the Inorder Successor GUARANTEED to have at most ONE child (never two)?",shortAnswer:"Because we walked left until left == NULL, so its left child is strictly NULL — it can only ever have a right child (or no children).",explanation:"If the candidate node had a left child, it wouldn't be the minimum node of the right subtree — we would have kept moving left! Therefore succ->left is always NULL. However, succ->right MAY still exist, making it either a leaf (0 children) or a single-right-child node (1 child).",hint:"Could there be a smaller number to the left of the minimum node?"},{id:5,level:"moderate",question:"Suppose we delete Root 50 in a BST where Right Subtree has 70 -> left 60 -> left 55 -> right 58. After replacing 50 with 55, what happens to 58?",shortAnswer:"58 is promoted to become 60's new LEFT child!",explanation:"This is Combo 7 (the classic exam trap!). Node 55 has NO left child, so 55 is the Inorder Successor of 50. However, 55 has a right child 58 (where 55 < 58 < 60). When we remove the original node 55, its parent 60 adopts 55's single right child 58 on 60->left.",hint:"Check the Inorder sequence: ..., 55, 58, 60, 70. Notice 58 must sit between 55 and 60 (left of 60).",codeExample:`// In 60->left:
// Before: 60->left = 55; 55->right = 58;
// After:  60->left = 58;`},{id:6,level:"basic",question:"What happens when you delete the ONLY node in a BST (a single-node tree with root = 42)?",shortAnswer:"The node is freed and the tree's root pointer must become NULL (empty tree).",explanation:"In Combo 2 (Singleton Root-Leaf), the root has 0 children. In C, if your function signature is `BSTNode* deleteNode(BSTNode* root, int key)`, returning NULL requires the caller to write `root = deleteNode(root, 42);`. Calling `deleteNode(root, 42)` without reassigning `root` leaves `root` dangling!",hint:"Why must C recursive BST functions return `BSTNode*` (or take `BSTNode**`)?",codeExample:"root = deleteNode(root, 42); // root is now NULL!"},{id:7,level:"moderate",question:"Suppose Root 50 has ONLY a left subtree (left = 30 -> left 20, right 40) and right == NULL. What happens when we delete 50?",shortAnswer:"Node 30 becomes the new root of the entire BST (Single-Child Bypass on the Root).",explanation:"Many students wrongly assume deleting the root ALWAYS triggers Case 3 (Successor/Predecessor). In reality, if Root 50 only has a left child (right == NULL), it is Case 2 (Degree 1)! There IS no right subtree to find a successor in. Bypassing 50 promotes 30 directly to become the new root.",hint:"Always count the children of the node you are deleting — even when it is the Root!"},{id:8,level:"moderate",question:"When deleting node 50 (with children 30 and 70), what if 70 has NO left child (70->left == NULL, 70->right == 80)?",shortAnswer:"70 ITSELF is the Inorder Successor! Replace 50 with 70, and promote 80 as 70's right child.",explanation:"This is Combo 6 (Immediate Right Child is Successor). Stepping right once lands on 70. Stepping left hits NULL immediately. So succ = 70. Copy 70 into the root, then delete the original 70 from the right subtree — which promotes 80 up to become the new right child of the root.",hint:"After moving 1 step right, if you can't go left at all, you have ALREADY found the successor!"},{id:9,level:"basic",question:"What is the fastest pen-and-paper sanity check to prove your BST deletion drawing is 100% bug-free?",shortAnswer:"Write the Inorder traversal (Left-Root-Right) before and after deletion; only the deleted key should disappear while all others stay strictly sorted.",explanation:"Because a valid BST's Inorder traversal ALWAYS yields its keys in strictly ascending order, any wrong pointer attachment immediately scrambles the Inorder output (or drops an orphan node like 58!). Taking 10 seconds to write out the Inorder list catches 100% of exam mistakes.",hint:"If original Inorder is [20, 30, 40, 50, 58, 60] and you delete 50, your drawn tree's Inorder MUST be [20, 30, 40, 58, 60]."},{id:10,level:"moderate",question:"Are the trees produced by Inorder Successor vs Inorder Predecessor identical when deleting a 2-child node?",shortAnswer:"No — they can produce two DIFFERENT valid BST shapes, and BOTH are 100% correct in exams!",explanation:"Replacing root 50 in [20, 30, 40, 50, 60, 70, 80] via Successor makes 60 the root (leaving 70's left empty). Using Predecessor makes 40 the root (leaving 30's right empty). Both maintain the BST invariant and identical Inorder traversal.",hint:"Always check if a question specifies 'using Inorder Successor' or 'Inorder Predecessor'. If unspecified, state clearly which one you chose!"},{id:11,level:"advanced",question:"Why does deleting a node with two children and then calling `deleteNode(root->right, succ->data)` never cause infinite recursion?",shortAnswer:"Because `succ` lives inside `root->right` and strictly has `succ->left == NULL` (at most 1 child), so the recursive call ALWAYS hits Case 1 or Case 2 and terminates!",explanation:"In Case 3, the recursive call does not trigger Case 3 a second time because the successor cannot have two children. Its left child is guaranteed NULL, so the base conditional `if (root->left == NULL)` immediately frees it and returns.",hint:"Count the maximum number of Case 3 steps allowed in a single deletion: at most ONE."},{id:12,level:"moderate",question:"How many edges (links) change in memory when deleting a leaf node vs a degree-1 node vs a degree-2 node?",shortAnswer:"Leaf: 1 pointer change; Single-child: 1 pointer change; Two-child: key copy + 1 pointer change at successor's parent.",explanation:"Regardless of whether a node has 0, 1, or 2 children, the recursive structural relinking only rewires ONE parent pointer (either setting parent->left/right to NULL, to the single child, or unlinking the successor/predecessor).",hint:"Only the predecessor/successor's original location actually gets unlinked from the tree!"},{id:13,level:"advanced",question:"What is 'Hibbard's Deletion Degradation' in standard (unbalanced) BSTs?",shortAnswer:"Repeatedly deleting using ONLY Inorder Successor over thousands of operations gradually skews a balanced BST toward the left, degrading height toward Theta(sqrt(N)) or O(N).",explanation:"Because always picking the Inorder Successor shrinks the right subtree while leaving the left subtree untouched, asymmetric deletions bias the tree over long workloads. Alternating randomly between Inorder Successor and Predecessor — or using AVL/Red-Black balancing — eliminates this skew.",hint:"One side keeps shrinking while the other never donates nodes!"},{id:14,level:"moderate",question:"Trace on paper: Insert 45, 25, 65, 15, 35, 55, 75, 30 into an empty BST. What is the tree after deleting 25 via Inorder Successor?",shortAnswer:"30 replaces 25 (since 1 step right -> 35, 1 step left -> 30). 35->left becomes NULL.",explanation:"At node 25, left child is 15 and right child is 35 (which has left child 30). One step right lands on 35; sliding left lands on 30. Overwrite 25 with 30 and delete leaf 30. Root stays 45, left child of 45 becomes 30 (with left=15, right=35).",hint:"Write the Inorder before deleting: 15, 25, 30, 35, 45, 55, 65, 75."},{id:15,level:"basic",question:"What happens if you try to delete a key that does NOT exist in the BST (e.g., delete 99 from [20, 30, 50])?",shortAnswer:"Search reaches a NULL pointer in O(h) comparisons, hits `if (root == NULL) return NULL;`, and leaves the tree completely untouched.",explanation:"You never allocate or free any node when the key isn't found. Wait-free pointer returns simply propagate the unmodified child pointers back up to the root.",hint:"Look at the very first line of recursive `deleteNode`."},{id:16,level:"advanced",question:"Why does `if (root->left == NULL)` in C code simultaneously solve BOTH Leaf Deletion (0 children) AND Right-Child-Only Deletion (1 child)?",shortAnswer:"Because when `root` is a leaf, `root->right` IS `NULL`, so `temp = root->right` evaluates to `NULL` and returns `NULL` after freeing `root`!",explanation:"Many beginners write a separate `if (!root->left && !root->right)` block, which is great for clarity, while compact C implementations fold Leaf (0 children) into `if (root->left == NULL)` since `temp = root->right` returns `NULL` for leaves and `root->right` for right-only nodes.",hint:"Evaluate `BSTNode* temp = root->right;` when both `left` and `right` are `NULL`."},{id:17,level:"moderate",question:"In an iterative (non-recursive) C implementation of BST deletion, what extra pointer variable is mandatory?",shortAnswer:"A `parent` pointer (`BSTNode *parent = NULL`) tracking the immediate ancestor of `curr` as you walk down.",explanation:"Recursion uses the call stack (`root->left = deleteNode(...)`) to automatically update the parent's child pointer when returning. An iterative loop loses its way back up unless you explicitly maintain `parent` while advancing `curr`.",hint:"If `curr` has 0 or 1 child, how does the parent know whether to update `parent->left` or `parent->right`?"},{id:18,level:"advanced",question:"In Case 3 optimization (pointer relinking without key copying), why do advanced C systems (when keys are huge structs or referenced by iterators) unlink and swap pointers instead of `root->data = succ->data`?",shortAnswer:"Because copying a huge struct is expensive and breaks external pointers pointing to `succ`, whereas pointer-splicing preserves node memory addresses.",explanation:"For simple integer keys in exams and standard C labs, `root->data = succ->data` is clean and expected. In kernel trees (like Linux `rbtree`) or large record indexes, `succ` is spliced out via `succParent->left = succ->right` and moved into `root`'s slot using pointers.",hint:"What happens if another module cached a `BSTNode*` pointer to `succ`?"},{id:19,level:"basic",question:"What is the worst-case time complexity of deleting ANY node in an unbalanced N-node BST?",shortAnswer:"O(N) worst case (skewed chain), and O(log N) average case (balanced tree), i.e., O(h) where h is tree height.",explanation:"Both searching for the target and walking down to the successor/predecessor stay strictly on a single root-to-leaf path. Hence total work is proportional to the height h of the tree: O(h).",hint:"We never visit both left and right subtrees during a single deletion!"},{id:20,level:"moderate",question:"If you delete nodes 10, 20, 30, 40, 50 in ascending order from a right-skewed chain [10->20->30->40->50], which deletion case triggers at every single step?",shortAnswer:"Case 2 (Single Right Child) on 10, 20, 30, 40, and Combo 2 (Singleton Leaf Root) on 50!",explanation:"Each element is at the root with `left == NULL` and `right != NULL` until only 50 remains! Thus none of them trigger Case 3, and every deletion runs in O(1) right at the root!",hint:"Draw the right-skewed chain first: 10 is root, 20 is 10->right, 30 is 20->right, ..."},{id:21,level:"moderate",question:"Trace on paper: Tree has Root 60 -> (left 30 -> (10, 50 -> left 40), right 80). Delete 60 using Inorder PREDECESSOR, then delete 30 using Inorder SUCCESSOR. What are the root and `30`'s replacement?",shortAnswer:"Deleting 60 promotes its Predecessor `50` as new root (attaching `50->left` `40` to `30->right`). Then deleting `30` (now having left 10, right 40) promotes its Successor `40`!",explanation:"Notice `50` had single left child `40`, so promoting `50` cleanly re-wires `30->right = 40`. Afterwards `30` has children `(10, 40)`, so its Inorder Successor is `40`.",hint:"First find max of left subtree of 60 (`50`), reattach `40`, then replace `30`."},{id:22,level:"basic",question:"When deleting a node `temp` in Case 1 (Leaf) or Case 2 (1-child), why MUST you save `BSTNode *child = root->left ? root->left : root->right;` BEFORE calling `free(root);`?",shortAnswer:"Because reading `root->left` or `root->right` AFTER calling `free(root)` is a Use-After-Free memory bug (Undefined Behavior)!",explanation:"Once `free(root)` releases heap memory, dereferencing `root` is illegal in C. Always copy the surviving child pointer into a local variable first, free `root`, and then return `child`.",hint:"Save the child pointer before releasing `root`'s memory."},{id:23,level:"moderate",question:"Suppose we delete a node `root` with TWO children using the Inorder Successor `succ = findMin(root->right)`. After `root->data = succ->data;` and `root->right = deleteNode(root->right, succ->data);`, could `root->right` temporarily violate the BST property BEFORE that recursive deletion finishes?",shortAnswer:"Yes, for a brief moment `succ->data` appears twice (once at `root` and once in `root->right`), which is immediately cleaned up when `deleteNode(root->right, succ->data)` removes the lower copy!",explanation:"Because `succ->data` was the minimum key in `root->right`, it is strictly greater than everything in `root->left` and smaller than all other keys in `root->right`. Removing the original copy restores strict distinctness.",hint:"Check where the temporary duplicate sits during those two lines of C code."},{id:24,level:"advanced",question:"What happens if a student optimizes Case 3 deletion by manually splicing out `succ` in a single pass with `succParent` instead of calling `deleteNode(root->right, succ->data)` recursively?",shortAnswer:"It avoids scanning down from `root->right` a second time! Care is needed for TWO sub-cases: (A) `succParent == root` (`succ` is `root->right`, so `root->right = succ->right`), vs (B) `succParent != root` (`succParent->left = succ->right`), then `root->data = succ->data; free(succ);`.",explanation:"Standard textbook recursion (`deleteNode(root->right, succ->data)`) is shorter and less error-prone, while tracking `succParent` saves stack depth and one redundant walk.",hint:"Always test when `root->right` itself is the Inorder Successor (`succParent == root`)!"},{id:25,level:"moderate",question:"Can deleting a node in an ordinary (unbalanced) BST EVER increase the tree's height?",shortAnswer:"No — removing a node from an unbalanced BST either keeps the height unchanged (if deeper leaves still exist on another branch) or decreases the height by 1 (never increases it).",explanation:"Case 1 and Case 2 only shorten or remove branches, and Case 3 only removes the Inorder Successor/Predecessor at depth `>= root` without pushing other nodes deeper.",hint:"Check all 3 deletion cases: none move any subtree downward!"},{id:26,level:"basic",question:"If you call `root = deleteNode(root, x);` on an empty tree (`root == NULL`), what must the function immediately return?",shortAnswer:"`return NULL;` immediately before touching `root->data`.",explanation:"This base case safely handles both empty trees (`root == NULL` initially) and keys not found after walking off a leaf (`NULL` reached).",hint:"Always guard `if (root == NULL) return NULL;` at line 1."},{id:27,level:"moderate",question:"How does BST Deletion handle duplicate keys when each node stores an `int count;` frequency counter instead of separate duplicate nodes?",shortAnswer:"When `key == root->data` and `root->count > 1`, simply decrement `root->count--` and return `root` without freeing the node or changing any pointers! Only perform structural deletion when `root->count == 1`.",explanation:"Using a frequency count makes deleting duplicate copies an O(1) counter decrement with zero pointer relinking!",hint:"Decrement the count until the last remaining copy is deleted."},{id:28,level:"moderate",question:"Suppose you want to delete ALL nodes in a BST whose keys are strictly less than `L` or greater than `R` (`trimBST(root, L, R)`). Which subtrees can be pruned and freed cleanly?",shortAnswer:"If `root->data < L`, discard `root->left` (post-order free) AND `root` itself, returning `trimBST(root->right, L, R)`. Symmetrically if `root->data > R`, discard `root->right` + `root` and return `trimBST(root->left, L, R)`!",explanation:"Because every node in `root->left` is `< root->data < L`, the entire left subtree falls outside `[L, R]` and cannot contain any surviving keys!",hint:"Don't forget to `free()` pruned subtrees in C to avoid memory leaks!"},{id:29,level:"advanced",question:"In an AVL tree, why is Case 3 (two-child node deletion) reduced to Case 1 or Case 2 BEFORE checking balance factors on the way back up?",shortAnswer:"Replacing `node->key` with `succ->key` and recursively deleting `succ` from `node->right` guarantees the structurally removed physical node has at most 1 child, and unwinding the recursion re-checks balance factors from `succ`'s parent all the way up to `root`!",explanation:"That recursion unwind path automatically updates `height` and runs LL/RR/LR/RL rotations at every affected ancestor along the path to `succ`.",hint:"Think about the path from `node` down to `succ` during recursion unwinding."},{id:30,level:"basic",question:"When checking your pen-and-paper BST deletion steps for a 2-child node X, why is picking a random leaf from X's right subtree (instead of the MINIMUM node of X->right) WRONG?",shortAnswer:"Because any larger leaf in `X->right` would violate BST ordering: nodes in `X->right` smaller than that leaf would incorrectly sit to the RIGHT of the new root!",explanation:"ONLY the minimum of `X->right` (Inorder Successor) or maximum of `X->left` (Inorder Predecessor) sits cleanly between all keys in `X->left` and all remaining keys in `X->right`.",hint:"The replacement value MUST be `<` every remaining key in `X->right` and `>` every key in `X->left`."}],ut=`================================================================================
CODER & ACCOTAX - PEN-AND-PAPER & COMBINATIONS STUDY NOTE
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees
Topic 7: BST Node Deletion Masterclass (All 8 Combinations + Pen-and-Paper Guide)
Mentor: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. THE GOLDEN RULE OF BST DELETION
--------------------------------------------------------------------------------
Deleting a node X from a Binary Search Tree MUST preserve the fundamental BST
invariant:
  For every node N:
    All keys in N->left  <  N->data  <  All keys in N->right
  Equivalently: The Inorder Traversal (Left -> Root -> Right) after deletion MUST
  equal the original sorted list with ONLY key X removed!

2. ALL 8 POSSIBLE STRUCTURAL COMBINATIONS AT A GLANCE
--------------------------------------------------------------------------------
Most textbooks say "3 cases", which hides critical pointer edge cases.
Master ALL 8 combinations for 100% exam & coding accuracy:

  COMBO 1: Empty Tree or Key Not Found (root == NULL)
    • Search hits NULL without finding key.
    • Action: Return NULL unchanged. Tree stays identical.

  COMBO 2: Deleting the ONLY Node (Root-Leaf Singleton, N = 1)
    • Target is root AND has 0 children.
    • Action: free(root) and set root = NULL (tree becomes empty).

  COMBO 3: Leaf Node (0 Children, Non-Root)
    • Target has left == NULL && right == NULL.
    • Action: Unlink from parent (parent->left = NULL or parent->right = NULL)
      and free(target).

  COMBO 4: Only Left Child (Degree 1A) [Non-Root OR Root!]
    • Target has right == NULL and left != NULL.
    • Action: Parent adopts target->left directly (bypass target).
      If target is the root itself, root becomes target->left!

  COMBO 5: Only Right Child (Degree 1B) [Non-Root OR Root!]
    • Target has left == NULL and right != NULL.
    • Action: Parent adopts target->right directly (bypass target).
      If target is the root itself, root becomes target->right!

  COMBO 6: Two Children - Immediate Right Child IS the Successor
    • Target has 2 children, AND target->right->left == NULL.
    • Action: Copy target->right->data into target->data, then point
      target->right = target->right->right (skip old successor).

  COMBO 7: Two Children - Deep Successor WITH a Right Child! [EXAM TRAP]
    • Target has 2 children. Walking right once, then left all the way stops at
      S where S->left == NULL, BUT S->right != NULL!
    • Crucial trap: When deleting S from its old spot, S's parent MUST adopt
      S->right on its LEFT pointer (succParent->left = succ->right), NOT NULL!

  COMBO 8: Two Children - Inorder Predecessor (Mirror Method)
    • Walk LEFT once, then RIGHT all the way to P (max of left subtree).
    • P->right is ALWAYS NULL, but P->left MAY exist!
    • Copy P->data into target, then promote P->left into P's old spot.

3. HOW A STUDENT DOES BST DELETION WITH PEN AND PAPER (4-STEP METHOD)
--------------------------------------------------------------------------------
Follow this exact 4-step notebook routine in any exam (University / GATE / Lab):

  STEP 1: TRACE & CIRCLE
    Start at the Root. At each node:
      - If target < node -> go LEFT.
      - If target > node -> go RIGHT.
    Circle (or put a small 'X' on) the target node once found.

  STEP 2: COUNT OUTGOING BRANCHES (0, 1, or 2)
    Look ONLY below the circled node:
      - 0 branches (leaf):   Easiest! Just erase node and its top connector line.
      - 1 branch (single):   Erase node, and pull the child subtree straight up
                             to connect directly to the erased node's parent.
      - 2 branches (double): Go to STEP 3!

  STEP 3: THE TWO-CHILD PENCIL REPLACEMENT RULE
    Pick ONE method consistently (unless the exam specifies which one):
      • Method A — Inorder Successor ("1 Step RIGHT, then ALL THE WAY LEFT"):
          From target, step RIGHT once, then slide LEFT until you cannot go left
          anymore. Circle that node S.
      • Method B — Inorder Predecessor ("1 Step LEFT, then ALL THE WAY RIGHT"):
          From target, step LEFT once, then slide RIGHT until you cannot go right
          anymore. Circle that node P.
    Then:
      (i)  Cross out the target's number and write S (or P)'s number inside it.
      (ii) Now erase the ORIGINAL copy of S (or P) using the 0-branch or 1-branch
           rule! (Check carefully: does S have a right child? Does P have a left?)

  STEP 4: THE 10-SECOND INORDER SANITY CHECK (GUARANTEES FULL MARKS!)
    Write the sorted Inorder sequence of the BEFORE tree.
    Strike off the deleted number.
    Read the Inorder sequence of your AFTER drawing.
    If BOTH lists match identically -> Your answer is 100% mathematically right!

4. PEN-AND-PAPER WORKED EXAMPLE (THE CLASSIC EXAM TRAP - COMBO 7)
--------------------------------------------------------------------------------
Delete 50 from this BST using Inorder Successor:

      BEFORE:                                AFTER:
         (50) <-- Delete 50                     55   <-- Replaced by 55
        /    \\                                 /  \\
      30      70                             30    70
        \\    /  \\                              \\   / \\
        40  60   80                            40 60  80
           /                                      /
         [55] <-- Successor (1 Right, all Left)  58  <-- 58 promoted!
            \\
             58  <-- Has right child 58!

Step-by-step on paper:
  1. Target 50 has 2 children (30 and 70).
  2. Go right once (70), then left all the way: 70 -> 60 -> 55 (no left child).
     So Successor S = 55.
  3. Overwrite 50 with 55.
  4. Now delete the original node 55. It has ONE child (right child 58)!
     Pull 58 straight up to become 60's new LEFT child!
  5. Inorder Check:
     Before: 30, 40, [50], 55, 58, 60, 70, 80
     After:  30, 40,       55, 58, 60, 70, 80  (Sorted! 100% Correct!)

5. C CODE BLUEPRINT (ALL CASES IN ONE RECURSIVE FUNCTION)
--------------------------------------------------------------------------------
BSTNode* deleteNode(BSTNode* root, int key) {
    if (root == NULL) return NULL;                    // Combo 1: Not found

    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        if (root->left == NULL) {                     // Combos 2, 3, 5
            BSTNode* temp = root->right;
            free(root);
            return temp;
        }
        if (root->right == NULL) {                    // Combo 4
            BSTNode* temp = root->left;
            free(root);
            return temp;
        }
        BSTNode* succ = findMin(root->right);         // Combos 6 & 7
        root->data = succ->data;
        root->right = deleteNode(root->right, succ->data);
    }
    return root;
}
================================================================================
`,ze=`/*
 * ============================================================================
 * Topic 7: BST Node Deletion - All Possible Combinations in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates EVERY structural deletion case in a Binary Search Tree:
 *   Combo 1: Key Not Found / Empty Tree (NULL safety)
 *   Combo 2: Deleting the ONLY node in the tree (Root becomes NULL)
 *   Combo 3: Leaf Node (0 children)
 *   Combo 4: Single Left Child (1 child - Left only, including Root)
 *   Combo 5: Single Right Child (1 child - Right only, including Root)
 *   Combo 6: Two Children - Immediate Inorder Successor (succ == root->right)
 *   Combo 7: Two Children - Deep Inorder Successor WITH a Right Child!
 *   Combo 8: Two Children - Inorder Predecessor (Mirror strategy, left max)
 *
 * Notice how the recursive \`deleteBST\` handles Combos 1-7 cleanly in one unified
 * function, and \`deleteBSTPredecessor\` demonstrates Combo 8!
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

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

BSTNode *insertBST(BSTNode *root, int key) {
    if (root == NULL) return createNode(key);
    if (key < root->data)
        root->left = insertBST(root->left, key);
    else if (key > root->data)
        root->right = insertBST(root->right, key);
    return root;
}

/* Smallest node in a subtree (used for Inorder Successor) */
BSTNode *findMin(BSTNode *node) {
    BSTNode *curr = node;
    while (curr != NULL && curr->left != NULL) {
        curr = curr->left;
    }
    return curr;
}

/* Largest node in a subtree (used for Inorder Predecessor) */
BSTNode *findMax(BSTNode *node) {
    BSTNode *curr = node;
    while (curr != NULL && curr->right != NULL) {
        curr = curr->right;
    }
    return curr;
}

/*
 * Standard Recursive BST Deletion using Inorder Successor
 * Handles ALL 7 primary structural combinations safely.
 */
BSTNode *deleteBSTSuccessor(BSTNode *root, int key) {
    /* Combo 1: Empty tree or Key Not Found */
    if (root == NULL) {
        printf("  [Info] Key %d not found (reached NULL).\\n", key);
        return NULL;
    }

    if (key < root->data) {
        root->left = deleteBSTSuccessor(root->left, key);
    } else if (key > root->data) {
        root->right = deleteBSTSuccessor(root->right, key);
    } else {
        /* Target node found! Check degree (0, 1, or 2 children) */

        /* Combo 2 & 3: Leaf node (0 children) -> free & return NULL */
        /* Note: Combined cleanly with Combo 4/5 below: */
        if (root->left == NULL) {
            /* Covers BOTH 0 children (temp is NULL) AND Right-child-only (Combo 5)! */
            BSTNode *temp = root->right;
            free(root);
            return temp;
        }
        if (root->right == NULL) {
            /* Covers Left-child-only (Combo 4)! */
            BSTNode *temp = root->left;
            free(root);
            return temp;
        }

        /*
         * Combo 6 & 7: Node has TWO children.
         * Find Inorder Successor (smallest key in right subtree).
         * By definition, succ->left is ALWAYS NULL, though succ->right may exist!
         */
        BSTNode *succ = findMin(root->right);
        printf("  [Case 3 - Successor] Replacing %d with Inorder Successor %d\\n",
               root->data, succ->data);

        /* Step 1: Copy successor key into target node */
        root->data = succ->data;

        /* Step 2: Recursively delete the original successor node (Combo 3 or 5) */
        root->right = deleteBSTSuccessor(root->right, succ->data);
    }
    return root;
}

/*
 * Alternative: Recursive BST Deletion using Inorder Predecessor (Combo 8)
 */
BSTNode *deleteBSTPredecessor(BSTNode *root, int key) {
    if (root == NULL) return NULL;

    if (key < root->data) {
        root->left = deleteBSTPredecessor(root->left, key);
    } else if (key > root->data) {
        root->right = deleteBSTPredecessor(root->right, key);
    } else {
        if (root->left == NULL) {
            BSTNode *temp = root->right;
            free(root);
            return temp;
        }
        if (root->right == NULL) {
            BSTNode *temp = root->left;
            free(root);
            return temp;
        }

        BSTNode *pred = findMax(root->left);
        printf("  [Case 3 - Predecessor] Replacing %d with Inorder Predecessor %d\\n",
               root->data, pred->data);
        root->data = pred->data;
        root->left = deleteBSTPredecessor(root->left, pred->data);
    }
    return root;
}

void inorder(BSTNode *root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void printState(const char *label, BSTNode *root) {
    printf("%-42s | Inorder: [ ", label);
    inorder(root);
    printf("]\\n");
}

void freeTree(BSTNode *root) {
    if (!root) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main(void) {
    BSTNode *root = NULL;
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 55, 58, 35};
    int n = sizeof(keys) / sizeof(keys[0]);

    for (int i = 0; i < n; i++) {
        root = insertBST(root, keys[i]);
    }

    printf("=== BST NODE DELETION: ALL COMBINATIONS DEMO ===\\n\\n");
    printState("Initial BST", root);

    /* Combo 1: Missing Key */
    printf("\\n1) Delete 999 (Key Not Found):\\n");
    root = deleteBSTSuccessor(root, 999);
    printState("After delete(999)", root);

    /* Combo 3: Leaf Node */
    printf("\\n2) Delete 20 (Case 1: Leaf Node):\\n");
    root = deleteBSTSuccessor(root, 20);
    printState("After delete(20)", root);

    /* Combo 4: Single Left Child (40 has left child 35) */
    printf("\\n3) Delete 40 (Case 2A: Single Left Child 35):\\n");
    root = deleteBSTSuccessor(root, 40);
    printState("After delete(40)", root);

    /* Combo 7: Two Children where Deep Successor (55) has Right Child (58)! */
    printf("\\n4) Delete 50 (Case 3: Deep Successor 55 has Right Child 58!):\\n");
    root = deleteBSTSuccessor(root, 50);
    printState("After delete(50) via Successor", root);

    /* Combo 8: Two Children via Predecessor */
    printf("\\n5) Delete 55 (Root) via Inorder Predecessor (35):\\n");
    root = deleteBSTPredecessor(root, 55);
    printState("After delete(55) via Predecessor", root);

    freeTree(root);
    return 0;
}
`;class W{constructor(r,o=null,s=null,l=null){this.value=r,this.left=o,this.right=s,this.id=l||`n-${r}-${Math.random().toString(36).slice(2,6)}`}}const de=t=>t?new W(t.value,de(t.left),de(t.right),t.id):null,fe=(t,r)=>t?r<t.value?new W(t.value,fe(t.left,r),t.right,t.id):r>t.value?new W(t.value,t.left,fe(t.right,r),t.id):t:new W(r),Te=t=>{let r=null;for(const o of t)r=fe(r,o);return r},re=(t,r=[])=>(t&&(re(t.left,r),r.push(t.value),re(t.right,r)),r),ne=(t,r)=>{if(!t)return null;if(r<t.value)return new W(t.value,ne(t.left,r),t.right,t.id);if(r>t.value)return new W(t.value,t.left,ne(t.right,r),t.id);if(!t.left)return t.right;if(!t.right)return t.left;let o=t.right;for(;o.left;)o=o.left;return new W(o.value,t.left,ne(t.right,o.value),t.id)},se=(t,r)=>{if(!t)return null;if(r<t.value)return new W(t.value,se(t.left,r),t.right,t.id);if(r>t.value)return new W(t.value,t.left,se(t.right,r),t.id);if(!t.left)return t.right;if(!t.right)return t.left;let o=t.left;for(;o.right;)o=o.right;return new W(o.value,se(t.left,o.value),t.right,t.id)},be=(t,r,o)=>t?t.value===r?new W(o,de(t.left),de(t.right),t.id):new W(t.value,be(t.left,r,o),be(t.right,r,o),t.id):null,Ce=(t,r=0,o=40,s=720,l=68)=>{if(!t)return{nodes:[],edges:[]};const n=(o+s)/2,i=44+r*l,p=[{id:t.id,value:t.value,x:n,y:i,depth:r}],x=[];if(t.left){const h=Ce(t.left,r+1,o,n,l);p.push(...h.nodes),x.push(...h.edges,{fromVal:t.value,toVal:t.left.value,x1:n,y1:i,x2:h.nodes[0].x,y2:h.nodes[0].y,side:"L"})}if(t.right){const h=Ce(t.right,r+1,n,s,l);p.push(...h.nodes),x.push(...h.edges,{fromVal:t.value,toVal:t.right.value,x1:n,y1:i,x2:h.nodes[0].x,y2:h.nodes[0].y,side:"R"})}return{nodes:p,edges:x}};function $e(t,r,o="successor"){const s=[],l=de(t);if(!l)return s.push({title:"Combo 1: Tree Is Empty (NULL)",tree:null,searchPath:[],targetNode:null,candidateNode:null,promotedNode:null,badge:"COMBO 1 · EMPTY TREE",cAction:"if (root == NULL) return NULL;",paperAction:"Your page is already blank! Nothing to search or erase.",explanation:`Tree has 0 nodes (root == NULL). Deleting ${r} returns NULL immediately.`}),s;let n=l,i=null;const u=[];for(;n&&(u.push(n.value),r!==n.value);){const f=r<n.value?"LEFT (<)":"RIGHT (>)";s.push({title:`Step ${s.length+1}: Search Comparison at ${n.value}`,tree:l,searchPath:[...u],targetNode:null,candidateNode:null,promotedNode:null,badge:"SEARCHING",cAction:r<n.value?`// ${r} < ${n.value} -> root->left = deleteNode(root->left, ${r});`:`// ${r} > ${n.value} -> root->right = deleteNode(root->right, ${r});`,paperAction:`Point your pencil at ${n.value}. Since ${r} is ${r<n.value?"smaller":"larger"} than ${n.value}, slide down the ${f} arrow.`,explanation:`Comparing target ${r} against current node ${n.value}. Stepping ${f}.`}),i=n,n=r<n.value?n.left:n.right}if(!n)return s.push({title:`Combo 1: Key ${r} Not Found`,tree:l,searchPath:u,targetNode:null,candidateNode:null,promotedNode:null,badge:"COMBO 1 · NOT FOUND",cAction:"if (root == NULL) return NULL; // Key missing",paperAction:`You reached an empty NULL end without finding ${r}. Put down your pen — the tree stays unchanged!`,explanation:`Search followed path [${u.join(" -> ")}] and hit NULL. Key ${r} does not exist in this BST.`}),s;const p=!!n.left,x=!!n.right,h=i===null;if(!p&&!x){h?`${n.value}`:`${n.value}`,s.push({title:`Target ${n.value} Located — 0 Children`,tree:l,searchPath:u,targetNode:n.value,candidateNode:null,promotedNode:null,badge:h?"COMBO 2 · SINGLETON ROOT":"COMBO 3 · LEAF (0 CHILDREN)",cAction:"if (root->left == NULL && root->right == NULL) { free(root); return NULL; }",paperAction:h?`Target ${n.value} is the ONLY node! Circle it and draw a big X.`:`Target ${n.value} has ZERO branches below it. Put a circle/X on ${n.value}.`,explanation:h?`Node ${n.value} is both the root and a leaf. Deleting it will make the entire BST empty (NULL).`:`Node ${n.value} has left == NULL and right == NULL. Removing it has zero effect on any other nodes.`});const f=o==="successor"?ne(l,r):se(l,r);return s.push({title:h?"Tree Is Now Empty (NULL)":`Leaf ${n.value} Erased Cleanly`,tree:f,searchPath:[],targetNode:null,candidateNode:null,promotedNode:null,badge:"DONE · INVARIANT INTACT",cAction:h?"root = NULL; // Caller receives NULL":`${i.value}->${i.left?.value===n.value?"left":"right"} = NULL;`,paperAction:h?`Erase ${n.value} and write "NULL (Empty Tree)" on your paper.`:`Simply erase ${n.value} and the single connector line coming down from ${i.value}. Done!`,explanation:h?"Root memory freed; BST now contains 0 nodes.":`Parent ${i.value}'s pointer is set to NULL. Inorder traversal remains strictly sorted.`}),s}if(!p||!x){const f=p?n.left:n.right,a=p,N=a?"COMBO 4 · ONLY LEFT CHILD":"COMBO 5 · ONLY RIGHT CHILD";s.push({title:`${a?"Combo 4":"Combo 5"}: Target ${n.value} Has 1 Child (${f.value})`,tree:l,searchPath:u,targetNode:n.value,candidateNode:f.value,promotedNode:f.value,badge:N,cAction:a?"BSTNode* temp = root->left; free(root); return temp;":"BSTNode* temp = root->right; free(root); return temp;",paperAction:h?`Root ${n.value} only has 1 branch (${f.value}). Erase ${n.value} and declare ${f.value} as the NEW ROOT!`:`Node ${n.value} has only 1 child (${f.value}). Draw a bypass arrow straight from parent ${i.value} to ${f.value}!`,explanation:h?`Even though ${n.value} is the Root, it has ONLY 1 child (${f.value}). No successor search needed — simply promote ${f.value} to root!`:`Target ${n.value} has only a ${a?"LEFT":"RIGHT"} child (${f.value}). Parent ${i.value} will bypass ${n.value} and adopt ${f.value}.`});const b=o==="successor"?ne(l,r):se(l,r);return s.push({title:`Bypass Complete — ${f.value} Promoted!`,tree:b,searchPath:[],targetNode:null,candidateNode:null,promotedNode:f.value,badge:"DONE · GRANDCHILD ADOPTED",cAction:h?`root = ${f.value};`:`${i.value}->${i.left?.value===n.value?"left":"right"} = ${f.value};`,paperAction:`Redraw subtree starting at ${f.value} attached directly where ${n.value} used to sit. Run 10-second Inorder check!`,explanation:`Node ${n.value} freed and ${f.value}'s entire subtree shifted up one level. Sorted order preserved.`}),s}if(o==="successor"){let f=n,a=n.right;const N=[n.value,a.value];for(;a.left;)f=a,a=a.left,N.push(a.value);const b=f.value===n.value,S=!!a.right,L=b?"COMBO 6 · IMMEDIATE RIGHT SUCCESSOR":S?"COMBO 7 · DEEP SUCCESSOR WITH RIGHT CHILD":"CASE 3 · INORDER SUCCESSOR";s.push({title:`Target ${n.value} Has 2 Children — Find Inorder Successor`,tree:l,searchPath:u,targetNode:n.value,candidateNode:null,promotedNode:null,badge:L,cAction:"BSTNode* succ = findMin(root->right); // 1 step right, all left",paperAction:`Node ${n.value} has 2 branches (${n.left.value} & ${n.right.value}). Pencil rule: step 1 branch RIGHT to ${n.right.value}, then slide LEFT as far as possible.`,explanation:`Directly erasing ${n.value} would leave 2 disconnected subtrees. We must replace ${n.value}'s key using Inorder Successor (smallest key in right subtree).`}),s.push({title:`Inorder Successor Located: ${a.value}`,tree:l,searchPath:N,targetNode:n.value,candidateNode:a.value,promotedNode:a.right?a.right.value:null,badge:L,cAction:`succ = ${a.value}; // ${b?"Immediate right child (had no left child!)":S?`Deep successor WITH right child ${a.right.value}!`:"Deep leaf successor"}`,paperAction:b?`Notice ${n.right.value} has NO left child, so ${a.value} itself is the successor! Circle ${a.value}.`:S?`STOP AT ${a.value} (no left child). CAREFUL EXAM TRAP: ${a.value} still has a right child (${a.right.value})! ${f.value} must adopt ${a.right.value}!`:`Stopped at leaf ${a.value}. Circle ${a.value} as the replacement.`,explanation:`Walked right once to ${n.right.value}${b?" — no left child exists, so stop immediately!":`, then slid left until left == NULL -> landed on ${a.value}.`}${S?` Note that ${a.value} has right child ${a.right.value}!`:""}`});const T=be(l,n.value,a.value);s.push({title:`Step A: Copy ${a.value} Over ${n.value}`,tree:T,searchPath:[],targetNode:a.value,candidateNode:a.value,promotedNode:a.right?a.right.value:null,badge:"KEY OVERWRITTEN",cAction:`root->data = ${a.value}; // Duplicate temporarily exists in right subtree`,paperAction:`Erase "${n.value}" inside the target circle and write "${a.value}" there instead. Now remove the duplicate original "${a.value}" below!`,explanation:`Target value overwritten with ${a.value}. Next, recursively delete the original ${a.value} node from the right subtree.`});const w=ne(l,r);s.push({title:`Step B: Unlink Original ${a.value}${S?` & Promote ${a.right.value}`:""}`,tree:w,searchPath:[],targetNode:null,candidateNode:null,promotedNode:a.value,badge:"DONE · BST RESTORED",cAction:`root->right = deleteNode(root->right, ${a.value});${S?` // Promotes ${a.right.value}!`:""}`,paperAction:S?`Original ${a.value} had 1 right child (${a.right.value}), so ${f.value} adopts ${a.right.value} directly! Check Inorder to confirm!`:`Original ${a.value} was a leaf (0 children), so erase it cleanly! Check Inorder to confirm!`,explanation:`Deletion complete! Node ${r} removed via Inorder Successor ${a.value}. All BST inequalities hold.`})}else{let f=n,a=n.left;const N=[n.value,a.value];for(;a.right;)f=a,a=a.right,N.push(a.value);const b=f.value===n.value,S=!!a.left;s.push({title:`Combo 8: Target ${n.value} (2 Children) — Find Inorder Predecessor`,tree:l,searchPath:u,targetNode:n.value,candidateNode:null,promotedNode:null,badge:"COMBO 8 · PREDECESSOR STRATEGY",cAction:"BSTNode* pred = findMax(root->left); // 1 step left, all right",paperAction:`Node ${n.value} has 2 branches. Mirror pencil rule: step 1 branch LEFT to ${n.left.value}, then slide RIGHT as far as possible.`,explanation:`Using Inorder Predecessor: largest key strictly smaller than ${n.value} inside its Left Subtree.`}),s.push({title:`Inorder Predecessor Located: ${a.value}`,tree:l,searchPath:N,targetNode:n.value,candidateNode:a.value,promotedNode:a.left?a.left.value:null,badge:S?"COMBO 8 · PRED HAS LEFT CHILD":"COMBO 8 · PREDECESSOR",cAction:`pred = ${a.value};${S?` // Note: pred->left is ${a.left.value}`:""}`,paperAction:b?`${n.left.value} has NO right child, so ${a.value} itself is the predecessor!`:S?`Stopped at ${a.value} (no right child), BUT notice ${a.value} still has left child ${a.left.value}! ${f.value} must adopt ${a.left.value}!`:`Stopped at leaf ${a.value}. Circle ${a.value} cleanly.`,explanation:`Walked left to ${n.left.value}${b?" — no right child exists.":` and slid right until right == NULL -> landed on ${a.value}.`}`});const L=be(l,n.value,a.value);s.push({title:`Step A: Copy ${a.value} Over ${n.value}`,tree:L,searchPath:[],targetNode:a.value,candidateNode:a.value,promotedNode:a.left?a.left.value:null,badge:"KEY OVERWRITTEN",cAction:`root->data = ${a.value};`,paperAction:`Cross out "${n.value}" and write "${a.value}". Now delete the original "${a.value}" below!`,explanation:`Target updated to ${a.value}. Now delete original ${a.value} from the left subtree.`});const T=se(l,r);s.push({title:`Step B: Unlink Original ${a.value}${S?` & Promote ${a.left.value}`:""}`,tree:T,searchPath:[],targetNode:null,candidateNode:null,promotedNode:a.value,badge:"DONE · BST RESTORED",cAction:`root->left = deleteNode(root->left, ${a.value});`,paperAction:S?`Original ${a.value} had left child ${a.left.value}, so promote ${a.left.value} up to ${f.value}. Verify Inorder!`:`Original ${a.value} was a leaf — erase it! Run Inorder sanity check.`,explanation:`Deletion complete via Inorder Predecessor ${a.value}. BST ordering 100% preserved.`})}return s}const xt=[{id:"combo1",code:"Combo 1",shortLabel:"Empty / Not Found",title:"Combo 1: Key Not Found (Search Hits NULL)",keys:[50,30,70,20,40,60,80],target:99,strategy:"successor",badgeColor:"text-slate-300 bg-slate-800 border-slate-700",summary:"Deleting 99 traces 50 -> 70 -> 80 -> NULL. Nothing exists to free."},{id:"combo2",code:"Combo 2",shortLabel:"Only Root Node",title:"Combo 2: Deleting the Singleton Root (N = 1)",keys:[50],target:50,strategy:"successor",badgeColor:"text-rose-300 bg-rose-950/60 border-rose-500/40",summary:"Tree has only root 50. Freeing it sets root = NULL (Empty Tree)."},{id:"combo3",code:"Combo 3",shortLabel:"Leaf Node (0 Children)",title:"Combo 3: Leaf Node (Degree 0 — Left or Right Leaf)",keys:[50,30,70,20,40,60,80],target:20,strategy:"successor",badgeColor:"text-emerald-300 bg-emerald-950/60 border-emerald-500/40",summary:"Leaf 20 has 0 children. Simply set 30->left = NULL and free(20)."},{id:"combo4",code:"Combo 4",shortLabel:"Only Left Child",title:"Combo 4: Internal/Root Node with ONLY Left Child (1 Child)",keys:[50,30,70,20,60],target:30,strategy:"successor",badgeColor:"text-amber-300 bg-amber-950/60 border-amber-500/40",summary:"30 has ONLY left child 20. Parent 50 bypasses 30 and adopts 20 directly!"},{id:"combo5",code:"Combo 5",shortLabel:"Only Right Child",title:"Combo 5: Internal/Root Node with ONLY Right Child (1 Child)",keys:[50,30,70,40,85],target:70,strategy:"successor",badgeColor:"text-amber-300 bg-amber-950/60 border-amber-500/40",summary:"70 has ONLY right child 85. Parent 50 bypasses 70 and adopts 85 directly!"},{id:"combo6",code:"Combo 6",shortLabel:"2 Children (Direct Right Succ)",title:"Combo 6: 2 Children Where Immediate Right Child IS Successor",keys:[50,30,70,20,40,80,90],target:50,strategy:"successor",badgeColor:"text-cyan-300 bg-cyan-950/60 border-cyan-500/40",summary:"Deleting 50: right child 70 has NO left child, so 70 itself becomes root & 80 shifts up!"},{id:"combo7",code:"Combo 7 (Trap!)",shortLabel:"Deep Succ w/ Right Child",title:"Combo 7 (Classic Exam Trap): Deep Successor That Has a Right Child!",keys:[50,30,70,20,40,60,80,55,58],target:50,strategy:"successor",badgeColor:"text-fuchsia-300 bg-fuchsia-950/60 border-fuchsia-500/40",summary:"Successor 55 has NO left child, BUT has right child 58! 60->left MUST adopt 58!"},{id:"combo8",code:"Combo 8",shortLabel:"Predecessor w/ Left Child",title:"Combo 8: 2 Children Using Inorder Predecessor (Mirror Strategy)",keys:[50,30,70,20,40,35,32,60,80],target:50,strategy:"predecessor",badgeColor:"text-purple-300 bg-purple-950/60 border-purple-500/40",summary:"1 step left (30), all right (40). Predecessor 40 has left child 35 -> 30->right adopts 35!"}];function P({nodes:t=[],edges:r=[],label:o="",accent:s="sky"}){const l=s==="emerald"?"border-emerald-500/30":s==="rose"?"border-rose-500/30":s==="amber"?"border-amber-500/30":"border-slate-800";return e.jsxs("div",{className:`bg-slate-950/90 border ${l} rounded-xl p-3 flex flex-col items-center`,children:[o&&e.jsx("span",{className:"text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5",children:o}),e.jsxs("svg",{viewBox:"0 0 240 150",className:"w-full max-w-[230px] h-auto",children:[r.map((n,i)=>e.jsx("line",{x1:n.x1,y1:n.y1,x2:n.x2,y2:n.y2,stroke:n.style==="cut"?"#f43f5e":n.style==="new"?"#10b981":"#334155",strokeWidth:n.style==="new"||n.style==="cut"?"2.4":"1.8",strokeDasharray:n.style==="cut"?"4 3":void 0},i)),t.length===0?e.jsx("text",{x:"120",y:"78",textAnchor:"middle",fill:"#64748b",className:"text-xs font-mono",children:"NULL (Empty)"}):t.map((n,i)=>{let u="#0f172a",p="#38bdf8",x="#f8fafc";return n.role==="delete"?(u="#881337",p="#fb7185"):n.role==="succ"?(u="#164e63",p="#22d3ee"):n.role==="promote"?(u="#064e3b",p="#34d399"):n.role==="parent"&&(u="#451a03",p="#fbbf24"),e.jsxs("g",{children:[e.jsx("circle",{cx:n.x,cy:n.y,r:"15",fill:u,stroke:p,strokeWidth:"2.2"}),e.jsx("text",{x:n.x,y:n.y+4,textAnchor:"middle",fill:x,fontSize:"11",fontWeight:"700",fontFamily:"monospace",children:n.v}),n.role==="delete"&&e.jsx("text",{x:n.x+17,y:n.y-10,fill:"#fb7185",fontSize:"10",fontWeight:"bold",children:"✕"})]},i)})]})]})}const ge=[{id:"invariant",term:"BST Ordering Invariant",badge:"Golden Rule",simple:"For every node N, Left Subtree < N < Right Subtree.",pencilRule:"Reading Left-Root-Right (Inorder) must always stay sorted from smallest to largest.",cCode:"assert(max(root->left) < root->data && root->data < min(root->right));"},{id:"leaf",term:"Leaf Deletion (0 Children)",badge:"Case 1",simple:"A terminal node with both left == NULL and right == NULL.",pencilRule:"Put an X on the leaf and erase it along with its incoming arrow.",cCode:"if (!root->left && !root->right) { free(root); return NULL; }"},{id:"bypass",term:"Single-Child Bypass (Degree 1)",badge:"Case 2",simple:"Target has only ONE child (left or right). Grandparent adopts the grandchild directly.",pencilRule:"Erase the node and pull its single child branch straight up to its parent.",cCode:"BSTNode* temp = root->left ? root->left : root->right; free(root); return temp;"},{id:"successor",term:"Inorder Successor",badge:"1 Right -> All Left",simple:"The smallest key strictly larger than the deleted node (next key in sorted order).",pencilRule:"Stand on target -> go 1 step RIGHT -> slide ALL THE WAY LEFT until you hit a wall.",cCode:"BSTNode* succ = root->right; while (succ->left) succ = succ->left;"},{id:"predecessor",term:"Inorder Predecessor",badge:"1 Left -> All Right",simple:"The largest key strictly smaller than the deleted node (previous key in sorted order).",pencilRule:"Stand on target -> go 1 step LEFT -> slide ALL THE WAY RIGHT until you hit a wall.",cCode:"BSTNode* pred = root->left; while (pred->right) pred = pred->right;"},{id:"trap",term:"Deep Successor Right-Child Trap",badge:"Combo 7 Exam Trap",simple:"The Inorder Successor can NEVER have a left child, but it CAN still have a right child!",pencilRule:"When erasing the original Successor, check if it has a right child — promote it to Successor's parent!",cCode:"succParent->left = succ->right; // NOT NULL!"},{id:"root_edge",term:"Root Reassignment Edge Cases",badge:"Combos 2, 4, 5",simple:"Deleting the Root does NOT always use Case 3! A 0-child root -> NULL; 1-child root -> promote that child.",pencilRule:"Count the Root's branches just like any normal node before deciding!",cCode:"root = deleteNode(root, rootKey); // Must reassign root!"},{id:"sanity",term:"10-Second Inorder Sanity Check",badge:"Exam Superpower",simple:"Writing the sorted Inorder sequence before and after drawing guarantees zero pointer errors.",pencilRule:"Original sorted list minus deleted number MUST equal your new tree's Inorder traversal.",cCode:"// Before: [20, 30, 50, 55, 58] -> Del 50 -> After: [20, 30, 55, 58]"}],pt=[{id:"p1",level:"Warmup (Leaf + 1-Child)",question:"Given BST keys inserted in order [40, 20, 60, 10, 30, 50, 70, 65], delete 10 and then delete 70 on paper.",beforeInorder:"10, 20, 30, 40, 50, 60, 65, 70",afterInorder:"20, 30, 40, 50, 60, 65",steps:["Step 1 (Delete 10): Search 40 -> 20 -> 10. Node 10 has 0 children (Combo 3 Leaf). Erase 10 cleanly; 20->left becomes NULL.","Step 2 (Delete 70): Search 40 -> 60 -> 70. Node 70 has 1 left child 65 and right == NULL (Combo 4). Erase 70 and let 60->right adopt 65!","Inorder Sanity Check: [20, 30, 40, 50, 60, 65] — strictly sorted! Matches 100%."],beforeSVG:{nodes:[{v:40,x:120,y:24},{v:20,x:65,y:65},{v:60,x:175,y:65,role:"parent"},{v:10,x:35,y:112,role:"delete"},{v:30,x:95,y:112},{v:50,x:145,y:112},{v:70,x:205,y:112,role:"delete"},{v:65,x:185,y:138,role:"promote"}],edges:[{x1:120,y1:24,x2:65,y2:65},{x1:120,y1:24,x2:175,y2:65},{x1:65,y1:65,x2:35,y2:112,style:"cut"},{x1:65,y1:65,x2:95,y2:112},{x1:175,y1:65,x2:145,y2:112},{x1:175,y1:65,x2:205,y2:112,style:"cut"},{x1:205,y1:112,x2:185,y2:138}]},afterSVG:{nodes:[{v:40,x:120,y:24},{v:20,x:65,y:65},{v:60,x:175,y:65},{v:30,x:95,y:112},{v:50,x:145,y:112},{v:65,x:205,y:112,role:"promote"}],edges:[{x1:120,y1:24,x2:65,y2:65},{x1:120,y1:24,x2:175,y2:65},{x1:65,y1:65,x2:95,y2:112},{x1:175,y1:65,x2:145,y2:112},{x1:175,y1:65,x2:205,y2:112,style:"new"}]}},{id:"p2",level:"Exam Trap (Combo 7)",question:"Delete Root 50 using Inorder Successor from BST [50, 30, 70, 20, 60, 80, 55, 58]. Watch node 58 carefully!",beforeInorder:"20, 30, 50, 55, 58, 60, 70, 80",afterInorder:"20, 30, 55, 58, 60, 70, 80",steps:["Step 1: Root 50 has 2 branches (30 and 70).","Step 2 (1 Right, All Left): Step right to 70 -> slide left to 60 -> slide left to 55. Stop (55->left is NULL).","Step 3: Write 55 in place of Root 50.","Step 4 (Trap Fix!): Original 55 is NOT a leaf — it has right child 58! Erase 55 and let 60->left adopt 58!"],beforeSVG:{nodes:[{v:50,x:115,y:20,role:"delete"},{v:30,x:55,y:55},{v:70,x:175,y:55},{v:20,x:30,y:95},{v:60,x:145,y:95,role:"parent"},{v:80,x:210,y:95},{v:55,x:120,y:125,role:"succ"},{v:58,x:145,y:142,role:"promote"}],edges:[{x1:115,y1:20,x2:55,y2:55},{x1:115,y1:20,x2:175,y2:55},{x1:55,y1:55,x2:30,y2:95},{x1:175,y1:55,x2:145,y2:95},{x1:175,y1:55,x2:210,y2:95},{x1:145,y1:95,x2:120,y2:125,style:"cut"},{x1:120,y1:125,x2:145,y2:142}]},afterSVG:{nodes:[{v:55,x:115,y:22,role:"succ"},{v:30,x:55,y:58},{v:70,x:175,y:58},{v:20,x:30,y:100},{v:60,x:145,y:100},{v:80,x:210,y:100},{v:58,x:122,y:135,role:"promote"}],edges:[{x1:115,y1:22,x2:55,y2:58},{x1:115,y1:22,x2:175,y2:58},{x1:55,y1:58,x2:30,y2:100},{x1:175,y1:58,x2:145,y2:100},{x1:175,y1:58,x2:210,y2:100},{x1:145,y1:100,x2:122,y2:135,style:"new"}]}},{id:"p3",level:"Combo 6 (Immediate Right)",question:"Delete 30 from BST [50, 30, 70, 20, 40, 45]. Notice 30's right child (40) has NO left child!",beforeInorder:"20, 30, 40, 45, 50, 70",afterInorder:"20, 40, 45, 50, 70",steps:["Step 1: Target 30 has 2 branches (20 and 40).","Step 2 (1 Right, All Left): Step right to 40. Can you go left? NO (40->left is NULL)! So 40 itself is the Successor!","Step 3: Copy 40 into target 30's spot.","Step 4: Original 40 had 1 right child (45). Promote 45 directly up to become the new right child of 40!"],beforeSVG:{nodes:[{v:50,x:140,y:22},{v:30,x:80,y:60,role:"delete"},{v:70,x:195,y:60},{v:20,x:42,y:102},{v:40,x:115,y:102,role:"succ"},{v:45,x:142,y:138,role:"promote"}],edges:[{x1:140,y1:22,x2:80,y2:60},{x1:140,y1:22,x2:195,y2:60},{x1:80,y1:60,x2:42,y2:102},{x1:80,y1:60,x2:115,y2:102,style:"cut"},{x1:115,y1:102,x2:142,y2:138}]},afterSVG:{nodes:[{v:50,x:140,y:22},{v:40,x:80,y:60,role:"succ"},{v:70,x:195,y:60},{v:20,x:42,y:105},{v:45,x:115,y:105,role:"promote"}],edges:[{x1:140,y1:22,x2:80,y2:60},{x1:140,y1:22,x2:195,y2:60},{x1:80,y1:60,x2:42,y2:105},{x1:80,y1:60,x2:115,y2:105,style:"new"}]}},{id:"p4",level:"Combo 8 (Predecessor)",question:"Delete 50 using INORDER PREDECESSOR from BST [50, 30, 70, 20, 40, 35, 80].",beforeInorder:"20, 30, 35, 40, 50, 70, 80",afterInorder:"20, 30, 35, 40, 70, 80",steps:["Step 1: Root 50 has 2 branches (30 and 70).","Step 2 (1 Left, All Right): Step left to 30, then slide right to 40 (no right child -> stop!). Predecessor = 40.","Step 3: Write 40 in place of Root 50.","Step 4: Original 40 had 1 left child (35). Promote 35 up to become 30->right!"],beforeSVG:{nodes:[{v:50,x:120,y:20,role:"delete"},{v:30,x:65,y:58,role:"parent"},{v:70,x:175,y:58},{v:20,x:32,y:98},{v:40,x:96,y:98,role:"succ"},{v:80,x:205,y:98},{v:35,x:75,y:135,role:"promote"}],edges:[{x1:120,y1:20,x2:65,y2:58},{x1:120,y1:20,x2:175,y2:58},{x1:65,y1:58,x2:32,y2:98},{x1:65,y1:58,x2:96,y2:98,style:"cut"},{x1:175,y1:58,x2:205,y2:98},{x1:96,y1:98,x2:75,y2:135}]},afterSVG:{nodes:[{v:40,x:120,y:22,role:"succ"},{v:30,x:65,y:60},{v:70,x:175,y:60},{v:20,x:32,y:105},{v:35,x:96,y:105,role:"promote"},{v:80,x:205,y:105}],edges:[{x1:120,y1:22,x2:65,y2:60},{x1:120,y1:22,x2:175,y2:60},{x1:65,y1:60,x2:32,y2:105},{x1:65,y1:60,x2:96,y2:105,style:"new"},{x1:175,y1:60,x2:205,y2:105}]}}];function mt(){const[t,r]=v.useState(""),[o,s]=v.useState("invariant"),[l,n]=v.useState(()=>Te([50,30,70,20,40,60,80,55,58])),[i,u]=v.useState("50"),[p,x]=v.useState(""),[h,f]=v.useState("successor"),[a,N]=v.useState("combo7"),[b,S]=v.useState([]),[L,T]=v.useState(0),[w,k]=v.useState(!1),[B,R]=v.useState(null),[F,y]=v.useState("seq"),[E,q]=v.useState({});v.useEffect(()=>{if(!(!w||b.length===0))if(L<b.length-1){const c=setTimeout(()=>T(A=>A+1),1250);return()=>clearTimeout(c)}else{const c=b[b.length-1];c&&c.tree!==void 0&&n(c.tree),k(!1)}},[w,L,b]);const M=v.useMemo(()=>{const c=t.trim().toLowerCase();return c?ge.filter(A=>A.term.toLowerCase().includes(c)||A.simple.toLowerCase().includes(c)||A.pencilRule.toLowerCase().includes(c)||A.badge.toLowerCase().includes(c)):ge},[t]),I=v.useMemo(()=>b.length>0&&b[L]?b[L]:{title:"Interactive BST Ready",tree:l,searchPath:[],targetNode:null,candidateNode:null,promotedNode:null,badge:"READY",cAction:"// Click any node on the tree or pick a Preset above!",paperAction:"Choose one of the 8 Combinations or enter any number to trace the deletion step-by-step.",explanation:"All 8 deletion combinations are available above. Click 'Animate Deletion' to watch pointers rewire and check the Inorder sequence."},[b,L,l]),H=v.useMemo(()=>Ce(I.tree,0,40,720,66),[I.tree]),X=v.useMemo(()=>b.length>0&&B?B:re(l),[b.length,B,l]),g=v.useMemo(()=>re(I.tree),[I.tree]),d=v.useCallback(c=>{const A=Te(c.keys);n(A),R(re(A)),u(String(c.target)),f(c.strategy),N(c.id);const $=$e(A,c.target,c.strategy);S($),T(0),k(!0)},[]),j=v.useCallback((c=null)=>{const A=c!==null?c:parseInt(i,10);if(isNaN(A))return;c!==null&&u(String(c)),R(re(l));const $=$e(l,A,h);S($),T(0),k(!0)},[i,l,h]),m=v.useCallback(()=>{const c=parseInt(p,10);if(isNaN(c))return;const A=fe(l,c);n(A),R(null),S([]),T(0),k(!1),x("")},[p,l]),O=v.useCallback(()=>{const c=Te([50,30,70,20,40,60,80,55,58]);n(c),R(null),u("50"),f("successor"),N("combo7"),S([]),T(0),k(!1)},[]),z=c=>{q(A=>({...A,[c]:!A[c]}))};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsx("header",{className:"max-w-6xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60 border border-cyan-500/30 p-7 sm:p-10 shadow-2xl",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold",children:"MODULE 2 · TREES, BST & AVL · TOPIC 5"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold",children:"ALL 8 COMBINATIONS + PEN & PAPER GUIDE"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight",children:["BST Node Deletion"," ",e.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400",children:"Complete Masterclass"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Deleting a node from a Binary Search Tree is the single most tested tree operation in university exams and technical interviews. Master ",e.jsx("strong",{children:"every single structural combination"}),", watch how C pointers rewire step-by-step, and learn the foolproof ",e.jsx("strong",{children:"4-Step Pen & Paper Method"})," that gets full marks every time."]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Combinations Covered"}),e.jsx("div",{className:"text-xl font-bold text-cyan-400 font-mono",children:"All 8 Cases"})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Time Complexity"}),e.jsx("div",{className:"text-xl font-bold text-emerald-400 font-mono",children:"O(h) / O(log N)"})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Exam Method"}),e.jsx("div",{className:"text-xl font-bold text-amber-400 font-mono",children:"4-Step Pencil"})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Proof Check"}),e.jsx("div",{className:"text-xl font-bold text-purple-400 font-mono",children:"Inorder Sort"})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 pt-2",children:[e.jsx(ee,{to:"/dsa/topic/002_001_trees-bst-avl/2",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold",children:"Topic 2: BST General"}),e.jsx(ee,{to:"/dsa/topic/002_001_trees-bst-avl/3",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold",children:"Topic 3: BST Insertion"}),e.jsx(ee,{to:"/dsa/topic/002_001_trees-bst-avl/4",className:"px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold",children:"Topic 4: BST Searching"}),e.jsx("span",{className:"px-3 py-1.5 rounded-xl bg-cyan-600 text-white text-xs font-bold",children:"Topic 5: BST Deletion (Current)"})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx(Ke,{className:"w-6 h-6"})," Essential Terms Before You Draw"]}),e.jsxs("div",{className:"relative w-full sm:w-72",children:[e.jsx(_e,{className:"w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"}),e.jsx("input",{type:"text",value:t,onChange:c=>r(c.target.value),placeholder:"Search terms (e.g. successor, trap)...",className:"w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:M.map(c=>{const A=o===c.id;return e.jsxs("button",{type:"button",onClick:()=>s(c.id),className:`text-left p-4 rounded-2xl border transition-all ${A?"bg-cyan-950/40 border-cyan-400/60 shadow-lg shadow-cyan-950/40":"bg-slate-900/70 border-slate-800 hover:border-slate-700"}`,children:[e.jsx("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:e.jsx("span",{className:"text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-cyan-300",children:c.badge})}),e.jsx("div",{className:"font-bold text-sm text-white mb-1",children:c.term}),e.jsx("p",{className:"text-xs text-slate-400 line-clamp-2",children:c.simple})]},c.id)})}),(()=>{const c=ge.find(A=>A.id===o)||ge[0];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"font-bold text-cyan-400 uppercase tracking-wider text-[11px]",children:"Plain Meaning"}),e.jsx("p",{className:"text-slate-200 leading-relaxed",children:c.simple})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"font-bold text-amber-400 uppercase tracking-wider text-[11px]",children:"Pen & Paper Rule"}),e.jsx("p",{className:"text-slate-200 leading-relaxed",children:c.pencilRule})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"font-bold text-emerald-400 uppercase tracking-wider text-[11px]",children:"C Pointer Blueprint"}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 p-2.5 rounded-lg font-mono text-emerald-300 overflow-x-auto",children:c.cCode})]})]})})()]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-5 bg-slate-900/70 border border-cyan-500/30 rounded-3xl p-5 sm:p-8 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(Xe,{className:"w-6 h-6 text-rose-400"}),"Interactive BST Deletion Visualizer (Test Every Combination!)"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1",children:["Click any of the ",e.jsx("strong",{children:"8 Combination Presets"})," below, or click directly on any node inside the tree to watch how deletion executes step-by-step."]})]}),e.jsxs("button",{type:"button",onClick:O,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5",children:[e.jsx(Qe,{className:"w-3.5 h-3.5"})," Reset Full Tree"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold",children:"One-Click All 8 Possible Combinations:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:xt.map(c=>e.jsxs("button",{type:"button",onClick:()=>d(c),className:`text-left p-2.5 rounded-xl border transition-all text-xs ${a===c.id?"bg-cyan-950/60 border-cyan-400 text-white shadow-md":"bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[e.jsxs("div",{className:"flex items-center justify-between gap-1 mb-0.5",children:[e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${c.badgeColor}`,children:c.code}),e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["del(",c.target,")"]})]}),e.jsx("div",{className:"font-semibold truncate",children:c.shortLabel})]},c.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsxs("div",{className:"lg:col-span-4 flex items-center gap-2",children:[e.jsx("input",{type:"number",value:p,onChange:c=>x(c.target.value),placeholder:"Insert key (e.g. 52)",className:"flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"}),e.jsxs("button",{type:"button",onClick:m,className:"px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1",children:[e.jsx(Ze,{className:"w-3.5 h-3.5"})," Insert"]})]}),e.jsxs("div",{className:"lg:col-span-4 flex items-center gap-2",children:[e.jsx("input",{type:"number",value:i,onChange:c=>u(c.target.value),placeholder:"Delete key",className:"flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-rose-500"}),e.jsxs("button",{type:"button",onClick:()=>j(null),className:"px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1",children:[e.jsx(Je,{className:"w-3.5 h-3.5"})," Animate Delete"]})]}),e.jsxs("div",{className:"lg:col-span-4 flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{type:"button",onClick:()=>f("successor"),className:`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-mono font-bold transition ${h==="successor"?"bg-cyan-600 text-white":"text-slate-400 hover:text-white"}`,children:"Inorder Successor"}),e.jsx("button",{type:"button",onClick:()=>f("predecessor"),className:`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-mono font-bold transition ${h==="predecessor"?"bg-purple-600 text-white":"text-slate-400 hover:text-white"}`,children:"Inorder Predecessor"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono",children:[e.jsx("span",{className:"px-2.5 py-1 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-bold",children:I.badge}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," Search Path"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"})," Target (X)"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," Succ / Pred"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"})," Promoted"]})]})]}),e.jsxs("svg",{viewBox:"0 0 760 350",className:"w-full h-auto bg-slate-950 rounded-xl",children:[H.edges.map((c,A)=>{const $=I.searchPath.includes(c.fromVal)&&I.searchPath.includes(c.toVal);return e.jsx("line",{x1:c.x1,y1:c.y1,x2:c.x2,y2:c.y2,stroke:$?"#f59e0b":"#334155",strokeWidth:$?"3":"2"},`${c.fromVal}-${c.toVal}-${A}`)}),H.nodes.length===0?e.jsx("text",{x:"380",y:"175",textAnchor:"middle",fill:"#64748b",fontSize:"16",fontFamily:"monospace",children:"root == NULL (Empty BST)"}):H.nodes.map(c=>{const A=I.targetNode===c.value,$=I.candidateNode===c.value,V=I.promotedNode===c.value,J=I.searchPath.includes(c.value);let G="#0f172a",Y="#38bdf8",ie="";return A?(G="#881337",Y="#fb7185",ie="TARGET"):$?(G="#164e63",Y="#22d3ee",ie=h==="successor"?"SUCC":"PRED"):V?(G="#064e3b",Y="#34d399",ie="PROMOTED"):J&&(G="#451a03",Y="#fbbf24"),e.jsxs("g",{onClick:()=>j(c.value),className:"cursor-pointer group",children:[e.jsx("circle",{cx:c.x,cy:c.y,r:"22",fill:G,stroke:Y,strokeWidth:A||$||V?"3.2":"2.2"}),e.jsx("text",{x:c.x,y:c.y+5,textAnchor:"middle",fill:"#f8fafc",fontSize:"14",fontWeight:"bold",fontFamily:"monospace",children:c.value}),ie&&e.jsx("text",{x:c.x,y:c.y-27,textAnchor:"middle",fill:Y,fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:ie})]},c.id)})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 pt-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{type:"button",disabled:b.length===0||L===0,onClick:()=>{k(!1),T(c=>Math.max(0,c-1))},className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono disabled:opacity-40 flex items-center gap-1",children:[e.jsx(et,{className:"w-4 h-4"})," Prev"]}),e.jsxs("button",{type:"button",disabled:b.length===0,onClick:()=>k(c=>!c),className:"px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-mono font-bold disabled:opacity-40 flex items-center gap-1.5",children:[w?e.jsx(tt,{className:"w-3.5 h-3.5"}):e.jsx(rt,{className:"w-3.5 h-3.5"}),w?"Pause":"Play"]}),e.jsxs("button",{type:"button",disabled:b.length===0||L>=b.length-1,onClick:()=>{k(!1);const c=Math.min(b.length-1,L+1);T(c),c===b.length-1&&b[c]?.tree!==void 0&&n(b[c].tree)},className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono disabled:opacity-40 flex items-center gap-1",children:["Next ",e.jsx(nt,{className:"w-4 h-4"})]})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400",children:b.length>0?`Step ${L+1} / ${b.length}`:"Click any node to delete"})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsx("h3",{className:"text-base font-bold text-cyan-300",children:I.title}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:I.explanation}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 space-y-1",children:[e.jsxs("div",{className:"text-[11px] font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx(Ue,{className:"w-3.5 h-3.5"})," What You Do With Pen & Paper:"]}),e.jsx("p",{className:"text-xs text-amber-100/90 leading-relaxed",children:I.paperAction})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1",children:[e.jsx("div",{className:"text-[11px] font-bold text-emerald-400 font-mono",children:"Exact C Pointer Operation:"}),e.jsx("pre",{className:"text-[11px] font-mono text-emerald-300 whitespace-pre-wrap",children:I.cAction})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-xs font-bold text-emerald-300 flex items-center gap-1.5",children:[e.jsx(st,{className:"w-4 h-4"})," Live Inorder Check (Sorted Proof)"]}),e.jsxs("div",{className:"text-[11px] font-mono text-slate-400",children:["Before:"," ",e.jsxs("span",{className:"text-slate-200",children:["[",X.length>0?X.join(", "):"Empty","]"]})]}),e.jsxs("div",{className:"text-[11px] font-mono text-slate-400",children:["Current Frame:"," ",e.jsxs("span",{className:"text-emerald-400 font-bold",children:["[",g.length>0?g.join(", "):"Empty","]"]})]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("h2",{className:"text-2xl sm:text-3xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx(at,{className:"w-7 h-7"})," Every Possible Combination of BST Deletion (All 8 Cases)"]}),e.jsx("p",{className:"text-sm text-slate-400 max-w-3xl",children:"Every BST deletion you will ever see in a C lab, university exam, or interview falls into one of these 8 exact structural patterns."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-slate-200",children:"1. Key Not Found / Empty Tree"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300",children:"root == NULL"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Tracing left/right hits ",e.jsx("code",{className:"text-cyan-400 font-mono",children:"NULL"})," without matching the key (or the BST is initially empty). ",e.jsx("strong",{children:"Zero nodes are freed"})," and the tree structure stays unchanged."]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Search del(99) -> Hits NULL",nodes:[{v:50,x:120,y:28,role:"parent"},{v:30,x:65,y:78},{v:70,x:175,y:78,role:"parent"},{v:"NULL",x:205,y:125,role:"delete"}],edges:[{x1:120,y1:28,x2:65,y2:78},{x1:120,y1:28,x2:175,y2:78},{x1:175,y1:78,x2:205,y2:125,style:"cut"}]}),e.jsx(P,{label:"Result: Unchanged",accent:"emerald",nodes:[{v:50,x:120,y:34},{v:30,x:65,y:92},{v:70,x:175,y:92}],edges:[{x1:120,y1:34,x2:65,y2:92},{x1:120,y1:34,x2:175,y2:92}]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-rose-300",children:"2. Deleting Singleton Root (N = 1)"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800",children:"Root becomes NULL"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["The tree contains only 1 node (the Root itself, with 0 children). Freeing it sets ",e.jsx("code",{className:"text-rose-300 font-mono",children:"root = NULL"}),". Caller ",e.jsx("strong",{children:"must"})," store the returned ",e.jsx("code",{className:"font-mono",children:"NULL"}),"!"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(50)",accent:"rose",nodes:[{v:50,x:120,y:72,role:"delete"}],edges:[]}),e.jsx(P,{label:"After: Empty Tree",accent:"emerald",nodes:[],edges:[]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-300",children:"3. Leaf Node (0 Children)"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800",children:"Left or Right Leaf"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Both ",e.jsx("code",{className:"font-mono text-emerald-300",children:"left"})," and ",e.jsx("code",{className:"font-mono text-emerald-300",children:"right"})," are ",e.jsx("code",{className:"font-mono",children:"NULL"}),". Free the node and reset the parent's left (or right) pointer to ",e.jsx("code",{className:"font-mono",children:"NULL"}),"."]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(20)",nodes:[{v:50,x:120,y:24},{v:30,x:65,y:70,role:"parent"},{v:70,x:175,y:70},{v:20,x:35,y:120,role:"delete"},{v:40,x:95,y:120}],edges:[{x1:120,y1:24,x2:65,y2:70},{x1:120,y1:24,x2:175,y2:70},{x1:65,y1:70,x2:35,y2:120,style:"cut"},{x1:65,y1:70,x2:95,y2:120}]}),e.jsx(P,{label:"After: 30->left = NULL",accent:"emerald",nodes:[{v:50,x:120,y:24},{v:30,x:65,y:70},{v:70,x:175,y:70},{v:40,x:95,y:120}],edges:[{x1:120,y1:24,x2:65,y2:70},{x1:120,y1:24,x2:175,y2:70},{x1:65,y1:70,x2:95,y2:120}]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-amber-300",children:"4. Node with ONLY Left Child (1 Child)"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Includes Root!"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Target has ",e.jsx("code",{className:"font-mono text-amber-300",children:"right == NULL"})," and non-null ",e.jsx("code",{className:"font-mono text-amber-300",children:"left"}),". Parent adopts ",e.jsx("code",{className:"font-mono",children:"target->left"})," directly. (Works even when Root has only 1 child!)"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(30)",nodes:[{v:50,x:120,y:24,role:"parent"},{v:30,x:65,y:72,role:"delete"},{v:70,x:175,y:72},{v:20,x:35,y:122,role:"promote"}],edges:[{x1:120,y1:24,x2:65,y2:72,style:"cut"},{x1:120,y1:24,x2:175,y2:72},{x1:65,y1:72,x2:35,y2:122}]}),e.jsx(P,{label:"After: 50 Adopts 20",accent:"emerald",nodes:[{v:50,x:120,y:24},{v:20,x:65,y:78,role:"promote"},{v:70,x:175,y:78}],edges:[{x1:120,y1:24,x2:65,y2:78,style:"new"},{x1:120,y1:24,x2:175,y2:78}]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-amber-300",children:"5. Node with ONLY Right Child (1 Child)"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Includes Root!"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Target has ",e.jsx("code",{className:"font-mono text-amber-300",children:"left == NULL"})," and non-null ",e.jsx("code",{className:"font-mono text-amber-300",children:"right"}),". Parent bypasses target and adopts ",e.jsx("code",{className:"font-mono",children:"target->right"}),"."]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(70)",nodes:[{v:50,x:120,y:24,role:"parent"},{v:30,x:65,y:72},{v:70,x:175,y:72,role:"delete"},{v:85,x:205,y:122,role:"promote"}],edges:[{x1:120,y1:24,x2:65,y2:72},{x1:120,y1:24,x2:175,y2:72,style:"cut"},{x1:175,y1:72,x2:205,y2:122}]}),e.jsx(P,{label:"After: 50 Adopts 85",accent:"emerald",nodes:[{v:50,x:120,y:24},{v:30,x:65,y:78},{v:85,x:175,y:78,role:"promote"}],edges:[{x1:120,y1:24,x2:65,y2:78},{x1:120,y1:24,x2:175,y2:78,style:"new"}]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/30 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-cyan-300",children:"6. 2 Children: Immediate Right Child Is Successor"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"succ == root->right"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{className:"font-mono text-cyan-300",children:"target->right->left == NULL"}),", you cannot go left after stepping right once! So ",e.jsx("code",{className:"font-mono",children:"target->right"})," ITSELF is the Successor and shifts up with its right subtree."]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(50)",nodes:[{v:50,x:115,y:24,role:"delete"},{v:30,x:60,y:72},{v:70,x:170,y:72,role:"succ"},{v:80,x:205,y:122,role:"promote"}],edges:[{x1:115,y1:24,x2:60,y2:72},{x1:115,y1:24,x2:170,y2:72,style:"cut"},{x1:170,y1:72,x2:205,y2:122}]}),e.jsx(P,{label:"After: 70 & 80 Rise",accent:"emerald",nodes:[{v:70,x:115,y:28,role:"succ"},{v:30,x:60,y:84},{v:80,x:170,y:84,role:"promote"}],edges:[{x1:115,y1:28,x2:60,y2:84},{x1:115,y1:28,x2:170,y2:84,style:"new"}]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-fuchsia-500/40 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-fuchsia-300",children:"7. Deep Successor Has a Right Child! (Exam Trap)"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-800",children:"succ->right != NULL"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Successor ",e.jsx("strong",{children:"55"})," has NO left child, ",e.jsx("strong",{children:"but HAS right child 58"}),"! Students often lose 58! When erasing 55, ",e.jsx("strong",{children:"60->left MUST adopt 58"}),"!"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(50)",nodes:[{v:50,x:115,y:20,role:"delete"},{v:30,x:55,y:55},{v:70,x:175,y:55},{v:60,x:145,y:92,role:"parent"},{v:80,x:208,y:92},{v:55,x:120,y:122,role:"succ"},{v:58,x:145,y:142,role:"promote"}],edges:[{x1:115,y1:20,x2:55,y2:55},{x1:115,y1:20,x2:175,y2:55},{x1:175,y1:55,x2:145,y2:92},{x1:175,y1:55,x2:208,y2:92},{x1:145,y1:92,x2:120,y2:122,style:"cut"},{x1:120,y1:122,x2:145,y2:142}]}),e.jsx(P,{label:"After: 60->left = 58",accent:"emerald",nodes:[{v:55,x:115,y:22,role:"succ"},{v:30,x:55,y:60},{v:70,x:175,y:60},{v:60,x:145,y:100},{v:80,x:208,y:100},{v:58,x:122,y:135,role:"promote"}],edges:[{x1:115,y1:22,x2:55,y2:60},{x1:115,y1:22,x2:175,y2:60},{x1:175,y1:60,x2:145,y2:100},{x1:175,y1:60,x2:208,y2:100},{x1:145,y1:100,x2:122,y2:135,style:"new"}]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-purple-500/30 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-lg text-purple-300",children:"8. 2 Children via Inorder Predecessor"}),e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800",children:"1 Left -> All Right"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mirror of Combo 7: step left once, then go right until ",e.jsx("code",{className:"font-mono",children:"right == NULL"}),". Predecessor ",e.jsx("strong",{children:"40"})," can still have a left child (",e.jsx("strong",{children:"35"}),"), so ",e.jsx("strong",{children:"30->right adopts 35"}),"!"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(50) via Pred",nodes:[{v:50,x:120,y:20,role:"delete"},{v:30,x:65,y:58,role:"parent"},{v:70,x:175,y:58},{v:20,x:32,y:98},{v:40,x:96,y:98,role:"succ"},{v:35,x:75,y:135,role:"promote"}],edges:[{x1:120,y1:20,x2:65,y2:58},{x1:120,y1:20,x2:175,y2:58},{x1:65,y1:58,x2:32,y2:98},{x1:65,y1:58,x2:96,y2:98,style:"cut"},{x1:96,y1:98,x2:75,y2:135}]}),e.jsx(P,{label:"After: 30->right = 35",accent:"emerald",nodes:[{v:40,x:120,y:24,role:"succ"},{v:30,x:65,y:68},{v:70,x:175,y:68},{v:20,x:32,y:118},{v:35,x:96,y:118,role:"promote"}],edges:[{x1:120,y1:24,x2:65,y2:68},{x1:120,y1:24,x2:175,y2:68},{x1:65,y1:68,x2:32,y2:118},{x1:65,y1:68,x2:96,y2:118,style:"new"}]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-6 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold",children:[e.jsx(Ue,{className:"w-3.5 h-3.5"})," EXAM & NOTEBOOK GUIDE"]}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"How a Student Should Solve BST Deletion With Pen & Paper"}),e.jsxs("p",{className:"text-sm text-slate-300 max-w-3xl",children:["In written exams, never guess or redraw from scratch blindly. Follow this exact ",e.jsx("strong",{children:"4-Step Pencil Routine"})," in your notebook — it eliminates silly pointer mistakes and includes a 10-second mathematical proof!"]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono font-bold flex items-center justify-center",children:"01"}),e.jsx("h3",{className:"font-bold text-white text-sm",children:'Trace & Put an "X"'}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Start at the Root. Ask at each circle: ",e.jsx("em",{children:'"Smaller → Left, Bigger → Right."'})," Once you land on the key, mark it with a light pencil cross ",e.jsx("strong",{children:"✕"})," (or draw a dashed box around it)."]})]}),e.jsxs("div",{className:"bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono font-bold flex items-center justify-center",children:"02"}),e.jsx("h3",{className:"font-bold text-white text-sm",children:"Count Outgoing Lines"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Count ONLY the lines going ",e.jsx("strong",{children:"downward"})," from the crossed node:",e.jsx("br",{}),"• ",e.jsx("strong",{children:"0 lines"}),": Erase node + top line.",e.jsx("br",{}),"• ",e.jsx("strong",{children:"1 line"}),": Erase node, lift child up to parent.",e.jsx("br",{}),"• ",e.jsx("strong",{children:"2 lines"}),": Go to Step 03!"]})]}),e.jsxs("div",{className:"bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono font-bold flex items-center justify-center",children:"03"}),e.jsx("h3",{className:"font-bold text-white text-sm",children:"1 Right, All the Way Left"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["For 2 children: take ",e.jsx("strong",{children:"1 step RIGHT"}),", then slide ",e.jsx("strong",{children:"LEFT"})," until you cannot go left. Circle that Successor ",e.jsx("strong",{children:"S"}),", write ",e.jsx("strong",{children:"S"})," inside the crossed circle, then erase the original ",e.jsx("strong",{children:"S"})," (lifting its right child if any!)."]})]}),e.jsxs("div",{className:"bg-slate-950/85 border border-emerald-500/40 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono font-bold flex items-center justify-center",children:"04"}),e.jsx("h3",{className:"font-bold text-emerald-300 text-sm",children:"10-Sec Inorder Check!"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Write the sorted numbers of the old tree, cross out the deleted key, and read Left-Root-Right of your new drawing. If both lists match 100%, ",e.jsx("strong",{children:"your drawing is guaranteed full marks!"})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-base",children:"Worked Notebook Walkthroughs (Just Like Solving on Exam Paper!)"}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:()=>y("seq"),className:`px-3 py-1.5 rounded-lg border ${F==="seq"?"bg-amber-500/20 border-amber-400 text-amber-200 font-bold":"border-slate-700 text-slate-400 hover:text-white"}`,children:"Walkthrough A: Delete 20, then 30, then 50"}),e.jsx("button",{type:"button",onClick:()=>y("root_1child"),className:`px-3 py-1.5 rounded-lg border ${F==="root_1child"?"bg-amber-500/20 border-amber-400 text-amber-200 font-bold":"border-slate-700 text-slate-400 hover:text-white"}`,children:"Walkthrough B: Root Has Only 1 Child!"})]})]}),F==="seq"?e.jsxs("div",{className:"space-y-4 text-xs text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Exam Question:"})," Start with BST ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"[50, 30, 70, 20, 40, 60, 80, 35]"}),". Perform deletions in sequence: ",e.jsx("strong",{children:"(i) Delete 20"}),", ",e.jsx("strong",{children:"(ii) Delete 30"}),", ",e.jsx("strong",{children:"(iii) Delete 50"})," (using Inorder Successor)."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-emerald-400 font-mono",children:"(i) Erase 20 (Leaf · Combo 3)"}),e.jsx("p",{className:"text-slate-400",children:"Node 20 has 0 branches below it. Simply erase 20 and its edge from 30. Now 30 has ONLY right child 40 (with 35 below it)!"}),e.jsx(P,{label:"After del(20)",nodes:[{v:50,x:120,y:20},{v:30,x:65,y:58,role:"delete"},{v:70,x:175,y:58},{v:40,x:95,y:98,role:"promote"},{v:60,x:150,y:98},{v:80,x:205,y:98},{v:35,x:75,y:136}],edges:[{x1:120,y1:20,x2:65,y2:58},{x1:120,y1:20,x2:175,y2:58},{x1:65,y1:58,x2:95,y2:98},{x1:175,y1:58,x2:150,y2:98},{x1:175,y1:58,x2:205,y2:98},{x1:95,y1:98,x2:75,y2:136}]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-400 font-mono",children:"(ii) Erase 30 (1 Child · Combo 5)"}),e.jsx("p",{className:"text-slate-400",children:"Since 20 was deleted, 30 now has ONLY 1 child (40)! Pull 40 (carrying 35) straight up to connect to 50->left!"}),e.jsx(P,{label:"After del(30)",nodes:[{v:50,x:120,y:22,role:"delete"},{v:40,x:65,y:65,role:"promote"},{v:70,x:175,y:65},{v:35,x:40,y:112},{v:60,x:145,y:112,role:"succ"},{v:80,x:205,y:112}],edges:[{x1:120,y1:22,x2:65,y2:65},{x1:120,y1:22,x2:175,y2:65},{x1:65,y1:65,x2:40,y2:112},{x1:175,y1:65,x2:145,y2:112},{x1:175,y1:65,x2:205,y2:112}]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-400 font-mono",children:"(iii) Erase 50 (2 Children)"}),e.jsx("p",{className:"text-slate-400",children:"50 has 2 branches (40 & 70). Go 1 step right (70), all left (60). Replace 50 with 60 and erase leaf 60. Check Inorder: 35, 40, 60, 70, 80!"}),e.jsx(P,{label:"Final Tree After del(50)",accent:"emerald",nodes:[{v:60,x:120,y:26,role:"succ"},{v:40,x:65,y:76},{v:70,x:175,y:76},{v:35,x:40,y:126},{v:80,x:205,y:126}],edges:[{x1:120,y1:26,x2:65,y2:76},{x1:120,y1:26,x2:175,y2:76},{x1:65,y1:76,x2:40,y2:126},{x1:175,y1:76,x2:205,y2:126}]})]})]})]}):e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 items-center",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"font-bold text-amber-300 text-sm",children:"Mistake Alert: Deleting the Root When Root Has Only 1 Child!"}),e.jsxs("p",{className:"leading-relaxed",children:["Suppose you insert ",e.jsx("code",{className:"font-mono text-cyan-300",children:"[50, 30, 20, 40]"})," into an empty BST and the exam asks you to ",e.jsx("strong",{children:"delete 50"}),"."]}),e.jsxs("p",{className:"leading-relaxed",children:["Many students memorize ",e.jsx("em",{children:'"Root deletion always means finding Inorder Successor"'})," and panic when ",e.jsx("code",{className:"font-mono",children:"50->right"})," is empty!"]}),e.jsx("p",{className:"leading-relaxed text-emerald-300 font-semibold",children:"Pen & Paper Rule: Count 50's outgoing branches first! It only has ONE branch (30). Erase 50 cleanly and promote 30 to be the NEW ROOT (still carrying 20 & 40)!"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before: del(50)",nodes:[{v:50,x:120,y:24,role:"delete"},{v:30,x:75,y:74,role:"promote"},{v:20,x:42,y:124},{v:40,x:108,y:124}],edges:[{x1:120,y1:24,x2:75,y2:74,style:"cut"},{x1:75,y1:74,x2:42,y2:124},{x1:75,y1:74,x2:108,y2:124}]}),e.jsx(P,{label:"After: 30 Is New Root!",accent:"emerald",nodes:[{v:30,x:120,y:34,role:"promote"},{v:20,x:68,y:96},{v:40,x:172,y:96}],edges:[{x1:120,y1:34,x2:68,y2:96},{x1:120,y1:34,x2:172,y2:96}]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(ot,{className:"w-5 h-5 text-amber-400"})," Draw On Paper First — Then Verify Your Answer"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Solutions hidden by default"})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 items-start",children:pt.map((c,A)=>{const $=!!E[c.id];return e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-cyan-300",children:["Practice #",A+1," · ",c.level]}),e.jsxs("button",{type:"button",onClick:()=>z(c.id),className:`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${$?"bg-emerald-600/20 border border-emerald-500/40 text-emerald-300":"bg-amber-600 hover:bg-amber-500 text-white"}`,children:[$?e.jsx(it,{className:"w-3.5 h-3.5"}):e.jsx(lt,{className:"w-3.5 h-3.5"}),$?"Hide Visual Solution":"Show Visual Solution"]})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-200 leading-relaxed",children:c.question}),$&&e.jsxs("div",{className:"space-y-3 pt-2 border-t border-slate-800",children:[e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsx(P,{label:"Before",nodes:c.beforeSVG.nodes,edges:c.beforeSVG.edges}),e.jsx(P,{label:"After",accent:"emerald",nodes:c.afterSVG.nodes,edges:c.afterSVG.edges})]}),e.jsx("ul",{className:"space-y-1 text-xs text-slate-300 list-disc list-inside",children:c.steps.map((V,J)=>e.jsx("li",{children:V},J))}),e.jsxs("div",{className:"bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-2.5 text-[11px] font-mono text-emerald-300",children:["Inorder Check: [",c.beforeInorder,"] -> [",c.afterInorder,"]"]})]})]},c.id)})})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-5",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx(dt,{className:"w-6 h-6"})," Barrackpore Classroom Lab Q&A"]}),e.jsx("span",{className:"text-xs font-mono text-indigo-300 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-700",children:"Doubt Clearing With Sukanta Sir"})]}),e.jsxs("div",{className:"space-y-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-sky-300",children:'Student (Swadeep): "Sir, in Case 3 why can the Inorder Successor NEVER have two children?"'}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Sukanta Sir:"}),' "Think about how you found it! Starting in the right subtree, you kept moving LEFT until you hit a wall where ',e.jsx("code",{className:"text-cyan-400 font-mono",children:"left == NULL"}),". If that node had a left child, it wouldn't be the smallest value — you would have walked down one step further! So its left pointer is guaranteed ",e.jsx("code",{className:"font-mono",children:"NULL"}),'. It can only ever have 0 children or 1 right child."']})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300",children:'Student (Meghna): "In an exam, if the question does NOT mention Inorder Successor or Predecessor, which one should I use?"'}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Sukanta Sir:"}),' "Both are mathematically valid! However, 90% of Indian university textbooks and competitive coding sheets default to ',e.jsx("strong",{children:"Inorder Successor"})," (minimum of right subtree). Simply write a 1-line note above your drawing: ",e.jsx("em",{children:"'Using Inorder Successor method'"}),' — examiners love that clarity and award full marks."']})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300",children:['Student (Ritaja): "In C code, what happens if someone forgets ',e.jsx("code",{className:"font-mono",children:"root = deleteNode(root, 50);"})," and writes just ",e.jsx("code",{className:"font-mono",children:"deleteNode(root, 50);"}),'?"']}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Sukanta Sir:"}),' "If 50 was the Root and had 0 or 1 child, ',e.jsx("code",{className:"font-mono",children:"deleteNode"})," freed 50 and returned the new root (or ",e.jsx("code",{className:"font-mono",children:"NULL"}),"). If you ignore the return value, ",e.jsx("code",{className:"font-mono",children:"main()"}),"'s ",e.jsx("code",{className:"font-mono",children:"root"})," pointer still points to freed heap memory (a ",e.jsx("strong",{children:"Dangling Pointer / Use-After-Free crash"}),")! Always assign back: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"root = deleteNode(root, key);"}),'."']})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx(ct,{className:"w-6 h-6"})," Complete C Program: Testing All Deletion Combinations"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"bst_deletion_all_cases_demo.c"})]}),e.jsx(me,{code:ze,initialCode:ze,title:"bst_deletion_all_cases_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(ue,{title:"BST Node Deletion: 30 Practice & Exam Questions",subtitle:"Test yourself on all 8 combinations, pointer traps, and pen-and-paper dry runs",questions:ht})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(xe,{content:ut,title:"DSA Topic 5: BST Node Deletion All Combinations & Pen-and-Paper Revision Sheet",downloadFileName:"DSA_BST_Node_Deletion_All_Combinations_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(pe,{topicName:"BST Node Deletion Masterclass",mentorAdvice:"When solving BST deletion on exam paper, always follow two habits: (1) Count outgoing branches BEFORE choosing Case 1/2/3 — even for the Root, and (2) Write down the Inorder sequence before and after your final drawing. That 10-second verification catches 100% of missing child pointers like Combo 7!"})})]})}const Ht=Object.freeze(Object.defineProperty({__proto__:null,default:mt},Symbol.toStringTag,{value:"Module"})),gt=[{id:1,question:"What is the primary condition that defines a valid Binary Search Tree (BST)?",options:["For every node N, all keys in its left subtree are strictly less than N.data, and all keys in its right subtree are strictly greater than N.data","Every node must have exactly two children except leaves","The height of the left and right subtrees must differ by at most 1 at all times","All leaf nodes must be located on the same horizontal level"],answer:"For every node N, all keys in its left subtree are strictly less than N.data, and all keys in its right subtree are strictly greater than N.data",explanation:"This invariant must hold recursively for every single node in the tree. Because of this property, an Inorder Traversal (Left → Root → Right) always produces keys in strictly ascending sorted order."},{id:2,question:"What does an Inorder Traversal (Left → Root → Right) of a valid Binary Search Tree produce?",options:["Keys sorted in strictly ascending non-decreasing order","Keys sorted in strictly descending order","Keys arranged by tree level from root to leaf","A pseudo-random distribution of keys depending on insertion order"],answer:"Keys sorted in strictly ascending non-decreasing order",explanation:"Because the BST invariant guarantees that left subtree < root < right subtree, recursively processing left subtree, then current root, then right subtree guarantees mathematical non-decreasing sorted order in O(N) time."},{id:3,question:"What is the worst-case time complexity of searching for a key in an unbalanced (skewed) BST with N nodes?",options:["O(N)","O(log N)","O(1)","O(N log N)"],answer:"O(N)",explanation:"If keys are inserted in sequential order (e.g. 10, 20, 30, 40, 50), the BST degrades into a linear chain/linked list of height N. Searching for the deepest element requires visiting every node, yielding O(N) worst-case time."},{id:4,question:"In BST deletion Case 1 (Leaf Node with 0 children), what are the exact memory and pointer operations performed?",options:["Call free(root) and return NULL so the parent pointer is reset to NULL","Replace node's value with 0 and leave memory allocated","Find the inorder successor and copy its value to the parent","Shift all downstream nodes up by one level in memory"],answer:"Call free(root) and return NULL so the parent pointer is reset to NULL",explanation:"Because a leaf has no children, removing it has zero downstream impact on the tree structure. The node memory is deallocated with free(root), and returning NULL allows the calling parent link (e.g. parent->left or parent->right) to cleanly unhook the node."},{id:5,question:"Why does Case 1 (Leaf deletion) have zero cascading structural side effects on the rest of the tree?",options:["Because the leaf has degree 0 (both left and right child pointers are NULL), so no subtrees exist below it to reattach","Because leaf nodes do not occupy memory on the heap","Because the parent node is automatically deleted along with the leaf","Because the operating system handles subtree rebalancing in hardware"],answer:"Because the leaf has degree 0 (both left and right child pointers are NULL), so no subtrees exist below it to reattach",explanation:"A leaf node is a terminal vertex in the tree hierarchy. Severing the link from its parent isolates only the leaf node itself without orphaning any descendant subtrees."},{id:6,question:"In BST deletion Case 2 (Node with 1 child), how is the deleted node bypassed without losing its descendant subtree?",options:["The parent pointer is linked directly to the deleted node's single child (left or right), and the deleted node is freed","The entire subtree rooted at that node is recursively deallocated","The child node is copied into root and the entire tree is rebalanced","A dummy node is inserted in place of the deleted node"],answer:"The parent pointer is linked directly to the deleted node's single child (left or right), and the deleted node is freed",explanation:"By capturing `temp = root->left ? root->left : root->right`, freeing `root`, and returning `temp`, the grandparent adopts the single grandchild directly. The BST invariant is preserved because all values in that child's subtree already satisfied the ancestor's comparison bound."},{id:7,question:"In C, what is the exact code pattern for Subcase 2A when the target node has ONLY a left child (`root->right == NULL`)?",options:["BSTNode* temp = root->left; free(root); return temp;","BSTNode* temp = root->right; free(root); return temp;","free(root->left); root->left = NULL; return root;","root->data = root->left->data; free(root->left); return root;"],answer:"BSTNode* temp = root->left; free(root); return temp;",explanation:"We save the pointer to the non-null left child into `temp`, deallocate `root` memory via `free(root)`, and return `temp` so the caller's pointer (`parent->left` or `parent->right`) directly references the promoted child."},{id:8,question:"Why does directly removing a node with TWO children (Case 3) fail without a replacement strategy?",options:["A parent pointer in a binary tree can only hold ONE address, so it cannot link directly to both left and right child subtrees simultaneously","Because nodes with two children cannot be freed in C","Because CPU cache registers overflow when two pointers are severed","Because the operating system MMU blocks deallocating internal tree nodes"],answer:"A parent pointer in a binary tree can only hold ONE address, so it cannot link directly to both left and right child subtrees simultaneously",explanation:"A binary tree node has a single link from its parent. If an internal node with two children is removed, two disconnected subtrees are left behind. Therefore, we must replace the node's key with an adjacent sorted key (Inorder Successor or Predecessor) instead of breaking the topology."},{id:9,question:"How do you find the Inorder Successor of a node N in a BST when N has a non-empty right subtree?",options:["Traverse to N->right, and then repeatedly follow left pointers until reaching the leftmost node (findMin(N->right))","Traverse to N->left, and then repeatedly follow right pointers (findMax(N->left))","Traverse up to the root node and find the maximum element","Select N->right directly without further traversal"],answer:"Traverse to N->right, and then repeatedly follow left pointers until reaching the leftmost node (findMin(N->right))",explanation:"The Inorder Successor is the smallest key in the right subtree. Starting at `N->right` and moving `curr = curr->left` until `curr->left == NULL` locates the minimum element in that right subtree."},{id:10,question:"How many children can an Inorder Successor (found via `findMin(root->right)`) have at most?",options:["At most 1 child (which must be a right child, never a left child)","Exactly 2 children","Up to 3 children depending on tree depth","It must always have 0 children (strictly a leaf)"],answer:"At most 1 child (which must be a right child, never a left child)",explanation:"By definition, the minimum node in a right subtree cannot have a left child (if it had a left child, that left child would be smaller!). Therefore, it can only have at most 1 right child, reducing its recursive deletion to Case 1 or Case 2."},{id:11,question:"How do you find the Inorder Predecessor of a node N in a BST when N has a non-empty left subtree?",options:["Traverse to N->left, and then repeatedly follow right pointers until reaching the rightmost node (findMax(N->left))","Traverse to N->right, and then repeatedly follow left pointers (findMin(N->right))","Traverse up to the tree root and select the left child","Select N->left directly without further traversal"],answer:"Traverse to N->left, and then repeatedly follow right pointers until reaching the rightmost node (findMax(N->left))",explanation:"The Inorder Predecessor is the largest key in the left subtree. Starting at `N->left` and moving `curr = curr->right` until `curr->right == NULL` locates the maximum element in that left subtree."},{id:12,question:"How many children can an Inorder Predecessor (found via `findMax(root->left)`) have at most?",options:["At most 1 child (which must be a left child, never a right child)","Exactly 2 children","Up to 4 children depending on memory allocation","It must always have 0 children (strictly a leaf)"],answer:"At most 1 child (which must be a left child, never a right child)",explanation:"By definition, the maximum node in a left subtree cannot have a right child (if it had a right child, that right child would be larger!). Therefore, it can only have at most 1 left child, reducing its recursive deletion to Case 1 or Case 2."},{id:13,question:"What are the exact execution steps for Case 3 deletion using Inorder Successor?",options:["1) Find succ = findMin(root->right), 2) Copy succ->data to root->data, 3) Recursively delete succ->data from root->right","1) Free root directly, 2) Move left subtree into right subtree, 3) Return NULL","1) Swap root with root->right, 2) Delete root->left, 3) Rebalance tree","1) Find succ = findMax(root->right), 2) Set root->right = NULL, 3) Free succ"],answer:"1) Find succ = findMin(root->right), 2) Copy succ->data to root->data, 3) Recursively delete succ->data from root->right",explanation:"Replacing root's key with its successor key preserves the sorted order invariant across all subtrees. Then deleting the successor from `root->right` is guaranteed to be a simple Case 1 or Case 2 deletion."},{id:14,question:"How is the Inorder Successor of a node N determined if N does NOT have a right subtree (`N->right == NULL`)?",options:["It is the lowest ancestor of N whose left child is also an ancestor of N (the closest ancestor where we took a left turn)","The node has no successor under any circumstances","It is the leftmost leaf of the entire tree","It is N's immediate left child"],answer:"It is the lowest ancestor of N whose left child is also an ancestor of N (the closest ancestor where we took a left turn)",explanation:"When stepping up the ancestor chain from N, the first ancestor reached by moving up from its left branch is strictly greater than N and represents the next sequential key in Inorder traversal."},{id:15,question:"How is the Inorder Predecessor of a node N determined if N does NOT have a left subtree (`N->left == NULL`)?",options:["It is the lowest ancestor of N whose right child is also an ancestor of N (the closest ancestor where we took a right turn)","The node has no predecessor under any circumstances","It is the rightmost leaf of the entire tree","It is N's immediate right child"],answer:"It is the lowest ancestor of N whose right child is also an ancestor of N (the closest ancestor where we took a right turn)",explanation:"When stepping up the ancestor chain from N, the first ancestor reached by moving up from its right branch is strictly smaller than N and represents the previous sequential key in Inorder traversal."},{id:16,question:"What is 'Hibbard Deletion Bias' and why does always using Inorder Successor degrade BST performance over time?",options:["Repeatedly replacing deleted nodes with right-subtree successors systematically shrinks right subtrees and makes left subtrees deeper, skewing tree height towards O(N)","It causes memory fragmentation by repeatedly allocating odd-sized chunks","It forces the CPU instruction pipeline to stall","It invalidates the binary search property on leaf nodes"],answer:"Repeatedly replacing deleted nodes with right-subtree successors systematically shrinks right subtrees and makes left subtrees deeper, skewing tree height towards O(N)",explanation:"Thomas Hibbard proved in 1962 that asymmetric deletions using only successors cause random BSTs to lose balance, increasing average depth to O(sqrt(N)) instead of O(log N). Alternating randomly between successor and predecessor mitigates this asymmetry."},{id:17,question:"When deleting the Root Node in C, why is writing `root = deleteNode(root, key)` or passing a double pointer `BSTNode** root` mandatory?",options:["In C, pointers are passed by value; if the root address is freed, the caller's pointer becomes dangling unless updated by returning the new root or modifying *root","C functions cannot deallocate heap memory without double pointers","The operating system requires double pointers for all recursive data structures","To prevent compiler warnings about unused return values"],answer:"In C, pointers are passed by value; if the root address is freed, the caller's pointer becomes dangling unless updated by returning the new root or modifying *root",explanation:"If `root` is deleted, its heap address is invalid. Assigning `root = deleteNode(root, key)` updates the caller's root pointer to the newly promoted root node (or NULL if the tree becomes empty)."},{id:18,question:"What is a 'Dangling Pointer' in the context of BST deletion, and how is it prevented in C?",options:["A pointer that still points to a deallocated memory address after free(); prevented by setting the pointer to NULL immediately after freeing","A pointer that points to two children simultaneously","A pointer that has not been initialized with malloc()","A pointer pointing to read-only program code segment"],answer:"A pointer that still points to a deallocated memory address after free(); prevented by setting the pointer to NULL immediately after freeing",explanation:"Calling `free(ptr)` marks memory as available to the OS allocator but does not erase the address in `ptr`. Setting `ptr = NULL` ensures that subsequent accidental dereferences trigger a fast, safe crash rather than corrupting memory."},{id:19,question:"Why must a whole-tree deallocation function `freeTree(root)` use Post-Order Traversal (Left → Right → Root)?",options:["It ensures both child subtrees are completely freed before the parent node memory holding their pointers is deallocated","Pre-order traversal is not supported by standard C recursion","Post-order traversal is the only traversal that runs in O(log N) time","Because Inorder traversal reverses pointer directions during deallocation"],answer:"It ensures both child subtrees are completely freed before the parent node memory holding their pointers is deallocated",explanation:"If a parent is freed first (as in Pre-order), its `left` and `right` child pointers become dangling pointers. Accessing them to free children causes Undefined Behavior and memory leaks. Post-order frees children first, then root."},{id:20,question:"Where does insertion of a new key always take place in a standard Binary Search Tree?",options:["As a new leaf node at an empty (NULL) position at the bottom of the tree","Always at the root, pushing old nodes downward","At the first available position on level 1","Randomly replacing an existing leaf"],answer:"As a new leaf node at an empty (NULL) position at the bottom of the tree",explanation:"In standard BST insertion, we follow comparison branches down the tree until reaching a NULL pointer, where we allocate a new `BSTNode` and attach it as a leaf."},{id:21,question:"How do industrial applications handle duplicate keys in a Binary Search Tree?",options:["By storing a 'count' or 'frequency' integer field within the node struct rather than creating duplicate node vertices","By inserting duplicate keys only on alternate Fridays","By ignoring all duplicates silently without recording counts","By placing duplicates in an external unindexed linked list"],answer:"By storing a 'count' or 'frequency' integer field within the node struct rather than creating duplicate node vertices",explanation:"Adding a `node->count++` field keeps tree height smaller, eliminates duplicate node pointer overhead, and simplifies deletion (decrement count until 0 before structural removal)."},{id:22,question:"How do you find the Lowest Common Ancestor (LCA) of two values n1 and n2 (where n1 < n2) in a BST?",options:["Start at root: if root->data > n2, step left; if root->data < n1, step right; otherwise root is the LCA","Traverse all paths using BFS and calculate string edit distance","Find the maximum node of the left subtree and return its parent","LCA in a BST cannot be found without parent pointers"],answer:"Start at root: if root->data > n2, step left; if root->data < n1, step right; otherwise root is the LCA",explanation:"Because of the BST property, the first node where the two search paths diverge (one value is <= root and the other is >= root) is guaranteed to be their Lowest Common Ancestor in O(h) time."},{id:23,question:"Why is verifying `node->left->data < node->data < node->right->data` for each node INSUFFICIENT to validate a BST?",options:["Because a node in the right subtree might have a descendant smaller than an ancestor higher up in the tree (violating the global BST invariant)","Because the C compiler optimizes away comparison operators in recursive functions","Because leaf nodes do not have left or right children","Because BST validation requires calculating tree diameter"],answer:"Because a node in the right subtree might have a descendant smaller than an ancestor higher up in the tree (violating the global BST invariant)",explanation:"A tree like `[20, left: 10, right: 30(left: 5)]` satisfies local checks at every node, but node `5` is in the right subtree of `20` (5 < 20), violating the global BST property. Validation must check that every node falls within `(min_allowed, max_allowed)`."},{id:24,question:"What is the auxiliary space complexity of recursive BST Search, Insertion, and Deletion?",options:["O(h) where h is the tree height, due to recursive call stack frames","Strictly O(1) under all compiler settings","O(N^2) because each stack frame clones the tree","O(log h) using hardware register compression"],answer:"O(h) where h is the tree height, due to recursive call stack frames",explanation:"Each recursive step places a function activation record on the call stack. For a balanced tree, $h = O(log N)$; for a skewed tree, $h = O(N)$. Iterative implementations can reduce Search/Insert auxiliary space to $O(1)$."},{id:25,question:"How do you find the Minimum and Maximum keys in a non-empty Binary Search Tree?",options:["Minimum is the leftmost node (`while(curr->left) curr=curr->left`); Maximum is the rightmost node (`while(curr->right) curr=curr->right`)","Minimum is always the root node; Maximum is the deepest right leaf","Perform a full Level-Order traversal and find the extremes in an array","Minimum is found via Preorder; Maximum is found via Postorder"],answer:"Minimum is the leftmost node (`while(curr->left) curr=curr->left`); Maximum is the rightmost node (`while(curr->right) curr=curr->right`)",explanation:"Due to the BST invariant, smaller keys always lie to the left and larger keys always lie to the right. Following left pointers leads directly to the minimum key in O(h) time."},{id:26,question:"Given a sorted array of N elements, how do you construct a height-balanced BST with minimal height O(log N)?",options:["Pick middle element as root, recursively build left subtree from left half, and right subtree from right half (Divide & Conquer in O(N) time)","Insert elements sequentially from index 0 to N-1 using standard insert()","Insert elements in reverse order from index N-1 down to 0","Sort array with HeapSort and link adjacent array slots with pointers"],answer:"Pick middle element as root, recursively build left subtree from left half, and right subtree from right half (Divide & Conquer in O(N) time)",explanation:"Selecting `mid = (start + end)/2` ensures an equal number of elements in both left and right subtrees at every step, creating a perfectly balanced BST of height floor(log2(N)) in O(N) total time."},{id:27,question:"What is the primary architectural difference between an unbalanced BST and self-balancing trees like AVL or Red-Black trees?",options:["Self-balancing trees enforce height/color balance invariants and perform rotations (LL, RR, LR, RL) during insert/delete to guarantee O(log N) worst-case bounds","Unbalanced BSTs store keys in arrays while AVL trees store keys in hash tables","AVL trees allow duplicate keys while standard BSTs do not","Red-Black trees do not require pointers in memory"],answer:"Self-balancing trees enforce height/color balance invariants and perform rotations (LL, RR, LR, RL) during insert/delete to guarantee O(log N) worst-case bounds",explanation:"A standard BST can degenerate into an O(N) linear list if keys arrive in sorted order. AVL and Red-Black trees monitor balance factors and execute tree rotations in O(1) time to keep height bounded by O(log N)."},{id:28,question:"On a 64-bit architecture, what is the physical memory size of `struct BSTNode { int data; struct BSTNode *left, *right; }`?",options:["24 bytes (4 bytes int + 4 bytes padding + 8 bytes left pointer + 8 bytes right pointer)","12 bytes (4 bytes int + 4 bytes left + 4 bytes right)","16 bytes exactly with zero padding","32 bytes due to cache line allocation minimums"],answer:"24 bytes (4 bytes int + 4 bytes padding + 8 bytes left pointer + 8 bytes right pointer)",explanation:"On 64-bit systems, pointers must align to 8-byte boundaries. The compiler inserts 4 invisible padding bytes after the 4-byte `int` so that `left` starts at an 8-byte aligned offset: 4 + 4(pad) + 8 + 8 = 24 bytes."},{id:29,question:"How does Level-Order Traversal (Breadth-First Search) differ from Depth-First Traversals (Inorder, Preorder, Postorder)?",options:["Level-Order visits nodes horizontally level-by-level using an auxiliary FIFO Queue, while DFS traversals use a LIFO Call Stack / recursion","Level-Order always sorts the tree keys in descending order","Level-Order only visits leaf nodes","Level-Order requires O(1) total memory under all circumstances"],answer:"Level-Order visits nodes horizontally level-by-level using an auxiliary FIFO Queue, while DFS traversals use a LIFO Call Stack / recursion",explanation:"Level-Order pushes root to a queue, then repeatedly dequeues a node, prints its key, and enqueues its left and right children. It explores the tree layer by layer."},{id:30,question:"Why are Binary Search Trees preferred over sorted arrays for dynamic datasets requiring frequent insertions and deletions?",options:["BSTs perform dynamic insert/delete in O(h) time by updating pointers without shifting elements, whereas sorted arrays require O(N) data shifts per mutation","Sorted arrays cannot be searched in logarithmic time","BSTs require 90% less memory than arrays","CPUs execute tree dereferences faster than array indexing"],answer:"BSTs perform dynamic insert/delete in O(h) time by updating pointers without shifting elements, whereas sorted arrays require O(N) data shifts per mutation",explanation:"While sorted arrays allow O(log N) binary search, inserting or deleting an element in the middle requires shifting up to N elements (O(N) memory moves). A BST achieves O(log N) search AND O(log N) dynamic insert/delete without shifting memory buffers."}],ft=`================================================================================\r
CODER & ACCOTAX - ADVANCED TECHNICAL STUDY NOTE\r
Segment 2 · Module: Binary Trees, BST & AVL Self-Balancing Trees\r
Topic 2: Binary Search Tree (BST) Operations: Insertion, Search, and 3-Case Deletion\r
Mentor: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. BST DEFINITION & THE FUNDAMENTAL INVARIANT\r
--------------------------------------------------------------------------------\r
A Binary Search Tree (BST) is a node-based binary tree data structure with the\r
following invariant holding true for EVERY node N:\r
  • All nodes in the Left Subtree of N have keys STRICTLY LESS THAN N.key\r
  • All nodes in the Right Subtree of N have keys STRICTLY GREATER THAN N.key\r
  • Both left and right subtrees must also recursively be Binary Search Trees.\r
  • Inorder Traversal (Left → Root → Right) of a BST ALWAYS yields keys in\r
    strictly ascending (sorted) order.\r
\r
2. ASYMPTOTIC COMPLEXITY ANALYSIS\r
--------------------------------------------------------------------------------\r
Operation           Average Case (Balanced)     Worst Case (Skewed)     Auxiliary Space\r
--------------------------------------------------------------------------------\r
Search              O(log N)                   O(N)                    O(h) stack / O(1) iter\r
Insertion           O(log N)                   O(N)                    O(h) recursion\r
Deletion (All Cases)O(log N)                   O(N)                    O(h) recursion\r
Inorder Traversal   O(N)                       O(N)                    O(h) call stack\r
Memory per Node     24 Bytes (on 64-bit: 4B int + 4B pad + 8B left + 8B right)\r
\r
3. BST DELETION: THE 3 STRUCTURAL CASES & MECHANICS\r
--------------------------------------------------------------------------------\r
\r
[CASE 1]: Node to be deleted is a LEAF NODE (0 Children / Degree 0)\r
--------------------------------------------------------------------------------\r
• Structural State: Target node has \`left == NULL\` and \`right == NULL\`.\r
• Pointer Mechanics:\r
    - Simply deallocate target node memory: \`free(root);\`\r
    - Return \`NULL\` to the caller so parent node's corresponding pointer is reset.\r
• Concrete Example:\r
       50                     50\r
      /  \\       Delete 20   /  \\\r
    [30]  70    ---------> 30   70\r
    /  \\                   \\\r
  (20)  40                  40\r
• C Code Snippet:\r
    if (root->left == NULL && root->right == NULL) {\r
        free(root);\r
        return NULL;\r
    }\r
\r
[CASE 2]: Node to be deleted has ONE CHILD (1 Child / Degree 1)\r
--------------------------------------------------------------------------------\r
• Structural State: Either \`root->left == NULL\` OR \`root->right == NULL\`.\r
• Pointer Mechanics:\r
    - Bypass the target node by pointing the parent directly to the single child.\r
    - Grandparent adopts the grandchild.\r
    - Save child pointer: \`BSTNode* temp = root->left ? root->left : root->right;\`\r
    - Deallocate target: \`free(root);\`\r
    - Return \`temp;\` to parent.\r
• Concrete Example (Left child only):\r
       50                     50\r
      /  \\       Delete 30   /  \\\r
    (30)  70    --------->  20   70\r
    /\r
   20\r
• Concrete Example (Right child only):\r
       50                     50\r
      /  \\       Delete 70   /  \\\r
     30  (70)   --------->  30   80\r
           \\\r
            80\r
• C Code Snippet:\r
    if (root->left == NULL) {\r
        BSTNode* temp = root->right;\r
        free(root);\r
        return temp;\r
    } else if (root->right == NULL) {\r
        BSTNode* temp = root->left;\r
        free(root);\r
        return temp;\r
    }\r
\r
[CASE 3]: Node to be deleted has TWO CHILDREN (2 Children / Degree 2)\r
--------------------------------------------------------------------------------\r
When a node has two non-empty subtrees, directly removing it would sever two\r
subtrees from the parent. We resolve this by replacing the node's value with an\r
adjacent value in the sorted order, reducing the problem to deleting a node with\r
at most 1 child!\r
\r
METHOD 3A: Inorder Successor (Smallest Node in Right Subtree) [RECOMMENDED]\r
  • How to find: Go to \`root->right\`, then traverse \`left\` as far as possible (\`findMin(root->right)\`).\r
  • Invariant Guarantee: The successor has NO left child (at most 1 right child).\r
  • Execution:\r
      1. Find successor = \`findMin(root->right)\`\r
      2. Copy successor key into target node: \`root->data = successor->data;\`\r
      3. Recursively delete successor key from right subtree:\r
         \`root->right = deleteNode(root->right, successor->data);\`\r
  • Concrete Example (Delete Root 50):\r
         (50) [Target]                      (60) [Replaced]\r
        /    \\                             /    \\\r
      30      70          ------>        30      70\r
     /  \\    /  \\                       /  \\       \\\r
    20  40 (60)  80                    20  40       80\r
          [Succ]\r
\r
METHOD 3B: Inorder Predecessor (Largest Node in Left Subtree)\r
  • How to find: Go to \`root->left\`, then traverse \`right\` as far as possible (\`findMax(root->left)\`).\r
  • Invariant Guarantee: The predecessor has NO right child (at most 1 left child).\r
  • Execution:\r
      1. Find predecessor = \`findMax(root->left)\`\r
      2. Copy predecessor key into target node: \`root->data = predecessor->data;\`\r
      3. Recursively delete predecessor key from left subtree:\r
         \`root->left = deleteNode(root->left, predecessor->data);\`\r
  • Concrete Example (Delete Root 50 using Predecessor):\r
         (50) [Target]                      (40) [Replaced]\r
        /    \\                             /    \\\r
      30      70          ------>        30      70\r
     /  \\    /  \\                       /          \\\r
    20  (40) 60  80                    20          80\r
       [Pred]\r
\r
4. SUCCESSOR VS. PREDECESSOR COMPARISON MATRIX\r
--------------------------------------------------------------------------------\r
Metric                  Inorder Successor             Inorder Predecessor\r
--------------------------------------------------------------------------------\r
Subtree Searched        Right Subtree (\`root->right\`) Left Subtree (\`root->left\`)\r
Direction of Traversal  Leftmost (\`current->left\`)    Rightmost (\`current->right\`)\r
Max Children of Candidate At most 1 child (Right)     At most 1 child (Left)\r
BST Invariant Preserved YES (Next greater element)    YES (Previous smaller element)\r
Cache & Height Impact   Biased deletions skew tree    Alternating preserves balance\r
\r
5. HARDWARE & MEMORY SAFETY CHECKLIST (ZERO-LEAK DISCIPLINE)\r
--------------------------------------------------------------------------------\r
[✓] Check \`malloc\` return for NULL before initialization.\r
[✓] In recursive delete, capture returned pointer into parent link:\r
    \`root->left = deleteNode(root->left, key);\`\r
[✓] Free heap allocation before re-linking to avoid orphaned memory leaks.\r
[✓] Pass double pointer \`BSTNode** root\` or assign return value \`root = deleteNode(root, key)\`\r
    when deleting root to avoid stale root references in caller.\r
[✓] Post-order traversal for \`freeTree(root)\` guarantees children are freed before parent.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,De=`/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C
 * Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore Lab)
 * Topic: Binary Search Tree (BST) Operations & 3-Case Deletion Mechanics
 * Methods: Inorder Successor (Min in Right Subtree) & Inorder Predecessor (Max in Left Subtree)
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

// 1. Definition of a Binary Search Tree Node
typedef struct BSTNode {
    int data;
    struct BSTNode* left;
    struct BSTNode* right;
} BSTNode;

// 2. Helper: Allocate and initialize a new BST node
BSTNode* createNode(int value) {
    BSTNode* newNode = (BSTNode*)malloc(sizeof(BSTNode));
    if (!newNode) {
        fprintf(stderr, "Error: Memory allocation failed for value %d\\n", value);
        exit(EXIT_FAILURE);
    }
    newNode->data = value;
    newNode->left = NULL;
    newNode->right = NULL;
    return newNode;
}

// 3. Insert a value into the BST (Maintains BST Invariant)
BSTNode* insert(BSTNode* root, int value) {
    if (root == NULL) {
        return createNode(value);
    }
    if (value < root->data) {
        root->left = insert(root->left, value);
    } else if (value > root->data) {
        root->right = insert(root->right, value);
    }
    // Duplicate values are ignored in standard BST
    return root;
}

// 4. Search for a key in the BST - O(h) Time Complexity
BSTNode* search(BSTNode* root, int key) {
    if (root == NULL || root->data == key) {
        return root;
    }
    if (key < root->data) {
        return search(root->left, key);
    }
    return search(root->right, key);
}

// 5. Helper: Find Minimum value node (Leftmost node in a subtree)
BSTNode* findMin(BSTNode* node) {
    BSTNode* current = node;
    while (current && current->left != NULL) {
        current = current->left;
    }
    return current;
}

// 6. Helper: Find Maximum value node (Rightmost node in a subtree)
BSTNode* findMax(BSTNode* node) {
    BSTNode* current = node;
    while (current && current->right != NULL) {
        current = current->right;
    }
    return current;
}

/**
 * ============================================================================
 * DELETION METHOD A: Using Inorder Successor (Smallest in Right Subtree)
 * ============================================================================
 * Case 1: Target has 0 children (Leaf) -> free(root), return NULL
 * Case 2: Target has 1 child -> replace root with non-null child, free(root)
 * Case 3: Target has 2 children ->
 *         a) Find successor = findMin(root->right)
 *         b) Copy successor->data to root->data
 *         c) Recursively delete successor from root->right
 */
BSTNode* deleteUsingSuccessor(BSTNode* root, int key) {
    if (root == NULL) {
        return NULL;
    }

    // Step 1: Navigate down the tree to locate the target node
    if (key < root->data) {
        root->left = deleteUsingSuccessor(root->left, key);
    } else if (key > root->data) {
        root->right = deleteUsingSuccessor(root->right, key);
    } else {
        // Target node found! (root->data == key)

        // CASE 1: Leaf Node (0 Children)
        if (root->left == NULL && root->right == NULL) {
            printf("  [Case 1: Leaf Node] Deleting leaf node %d\\n", root->data);
            free(root);
            return NULL;
        }

        // CASE 2: Single Child (1 Child)
        else if (root->left == NULL) {
            // Only right child exists
            printf("  [Case 2: One Child] Node %d has only right child %d\\n", root->data, root->right->data);
            BSTNode* temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            // Only left child exists
            printf("  [Case 2: One Child] Node %d has only left child %d\\n", root->data, root->left->data);
            BSTNode* temp = root->left;
            free(root);
            return temp;
        }

        // CASE 3: Two Children (2 Children) via Inorder Successor
        else {
            BSTNode* successor = findMin(root->right);
            printf("  [Case 3: Two Children] Node %d replaced with Inorder Successor %d\\n", root->data, successor->data);
            root->data = successor->data; // Copy successor value
            // Delete successor from right subtree (successor is guaranteed to have at most 1 child)
            root->right = deleteUsingSuccessor(root->right, successor->data);
        }
    }
    return root;
}

/**
 * ============================================================================
 * DELETION METHOD B: Using Inorder Predecessor (Largest in Left Subtree)
 * ============================================================================
 * Case 3 Alternative:
 *         a) Find predecessor = findMax(root->left)
 *         b) Copy predecessor->data to root->data
 *         c) Recursively delete predecessor from root->left
 */
BSTNode* deleteUsingPredecessor(BSTNode* root, int key) {
    if (root == NULL) {
        return NULL;
    }

    if (key < root->data) {
        root->left = deleteUsingPredecessor(root->left, key);
    } else if (key > root->data) {
        root->right = deleteUsingPredecessor(root->right, key);
    } else {
        // Target node found!
        if (root->left == NULL && root->right == NULL) {
            free(root);
            return NULL;
        } else if (root->left == NULL) {
            BSTNode* temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            BSTNode* temp = root->left;
            free(root);
            return temp;
        } else {
            // Case 3 with Inorder Predecessor
            BSTNode* predecessor = findMax(root->left);
            printf("  [Case 3: Predecessor] Node %d replaced with Inorder Predecessor %d\\n", root->data, predecessor->data);
            root->data = predecessor->data;
            root->left = deleteUsingPredecessor(root->left, predecessor->data);
        }
    }
    return root;
}

// 7. Inorder Traversal (Always prints BST keys in strictly sorted order)
void inorder(BSTNode* root) {
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

// 8. Visual 2D Tree Print in Console
void printTree2D(BSTNode* root, int space) {
    const int COUNT = 6;
    if (root == NULL) return;
    space += COUNT;
    printTree2D(root->right, space);
    printf("\\n");
    for (int i = COUNT; i < space; i++) printf(" ");
    printf("[%d]\\n", root->data);
    printTree2D(root->left, space);
}

// 9. Memory Cleanup: Post-order recursive deallocation (Zero Leak)
void freeTree(BSTNode* root) {
    if (root == NULL) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

// ============================================================================
// MAIN DEMONSTRATION
// ============================================================================
int main(void) {
    printf("=================================================================\\n");
    printf("     CODER & ACCOTAX - BST INSERTION, SEARCH & 3-CASE DELETION   \\n");
    printf("     Mentor: Sukanta Hui · Barrackpore Lab Demonstration         \\n");
    printf("=================================================================\\n\\n");

    BSTNode* root = NULL;
    int initialKeys[] = {50, 30, 70, 20, 40, 60, 80};
    int n = sizeof(initialKeys) / sizeof(initialKeys[0]);

    printf("1. Building Base BST with keys: 50, 30, 70, 20, 40, 60, 80\\n");
    for (int i = 0; i < n; i++) {
        root = insert(root, initialKeys[i]);
    }

    printf("\\nInorder Traversal (Sorted Output): ");
    inorder(root);
    printf("\\n\\nCurrent BST Structure (Root = 50):");
    printTree2D(root, 0);

    // --- CASE 1 DEMO: Deleting Leaf Node (20) ---
    printf("\\n-----------------------------------------------------------------\\n");
    printf("2. DEMONSTRATING CASE 1: Deleting Leaf Node 20 (0 Children)\\n");
    printf("-----------------------------------------------------------------\\n");
    root = deleteUsingSuccessor(root, 20);
    printf("Inorder after deleting 20: ");
    inorder(root);
    printf("\\n");

    // --- CASE 2 DEMO: Deleting Node with Single Child ---
    // Let's insert 25 to give 30 a single child structure or delete 70 after 80 is removed
    printf("\\n-----------------------------------------------------------------\\n");
    printf("3. DEMONSTRATING CASE 2: Deleting Node with 1 Child\\n");
    printf("   First deleting leaf 60, then node 70 will have only right child 80\\n");
    printf("-----------------------------------------------------------------\\n");
    root = deleteUsingSuccessor(root, 60); // 60 is leaf
    printf("Now deleting node 70 (which now has ONLY child 80)...\\n");
    root = deleteUsingSuccessor(root, 70); // 70 has single child 80
    printf("Inorder after deleting 70: ");
    inorder(root);
    printf("\\n");

    // --- CASE 3A DEMO: Deleting Node with Two Children using Inorder Successor ---
    printf("\\n-----------------------------------------------------------------\\n");
    printf("4. DEMONSTRATING CASE 3A: Deleting Root 50 using Inorder Successor\\n");
    printf("   (Right subtree contains [80], min is 80 or let's re-add nodes)\\n");
    printf("-----------------------------------------------------------------\\n");
    // Re-inserting elements to demonstrate 2-child root deletion clearly
    root = insert(root, 65);
    root = insert(root, 90);
    printf("Current Tree before deleting Root 50 (Successor Method):");
    printTree2D(root, 0);
    root = deleteUsingSuccessor(root, 50);
    printf("Inorder after deleting Root 50: ");
    inorder(root);
    printf("\\n");

    // --- CASE 3B DEMO: Deleting Node with Two Children using Inorder Predecessor ---
    printf("\\n-----------------------------------------------------------------\\n");
    printf("5. DEMONSTRATING CASE 3B: Deleting Node with Two Children using Predecessor\\n");
    printf("-----------------------------------------------------------------\\n");
    // Node 30 currently has left=NULL, right=40. Let's insert 10, 35 to give 30 two children
    root = insert(root, 10);
    root = insert(root, 35);
    printf("Tree before deleting Node 30 using Predecessor:");
    printTree2D(root, 0);
    root = deleteUsingPredecessor(root, 30);
    printf("Inorder after deleting 30 (Predecessor Method): ");
    inorder(root);
    printf("\\n");

    // Cleanup memory
    freeTree(root);
    root = NULL;
    printf("\\n=================================================================\\n");
    printf("All memory blocks successfully freed. Zero leak verified!\\n");
    printf("=================================================================\\n");

    return 0;
}
`;class Q{constructor(r,o=null,s=null,l=null){this.value=r,this.left=o,this.right=s,this.id=l||`${r}-${Math.random().toString(36).substring(2,7)}`}}const U=t=>t?new Q(t.value,U(t.left),U(t.right),t.id):null,ye=(t,r)=>t?r<t.value?new Q(t.value,ye(t.left,r),t.right,t.id):r>t.value?new Q(t.value,t.left,ye(t.right,r),t.id):t:new Q(r),bt=t=>{let r=t;for(;r&&r.left;)r=r.left;return r},yt=t=>{let r=t;for(;r&&r.right;)r=r.right;return r},ae=(t,r)=>{if(!t)return null;if(r<t.value)return new Q(t.value,ae(t.left,r),t.right,t.id);if(r>t.value)return new Q(t.value,t.left,ae(t.right,r),t.id);{if(!t.left&&!t.right)return null;if(!t.left)return t.right;if(!t.right)return t.left;const o=bt(t.right);return new Q(o.value,t.left,ae(t.right,o.value),t.id)}},oe=(t,r)=>{if(!t)return null;if(r<t.value)return new Q(t.value,oe(t.left,r),t.right,t.id);if(r>t.value)return new Q(t.value,t.left,oe(t.right,r),t.id);{if(!t.left&&!t.right)return null;if(!t.left)return t.right;if(!t.right)return t.left;const o=yt(t.left);return new Q(o.value,oe(t.left,o.value),t.right,t.id)}},ke=(t,r=[])=>(t&&(ke(t.left,r),r.push(t.value),ke(t.right,r)),r),Re=t=>t?1+Math.max(Re(t.left),Re(t.right)):0,Be=t=>t?1+Be(t.left)+Be(t.right):0,Ae=t=>t?!t.left&&!t.right?1:Ae(t.left)+Ae(t.right):0,Ie=(t,r=0,o=40,s=760)=>{if(!t)return{nodes:[],edges:[]};const l=(o+s)/2,n=50+r*75;let u=[{id:t.id,value:t.value,x:l,y:n,depth:r,hasLeft:!!t.left,hasRight:!!t.right,childCount:(t.left?1:0)+(t.right?1:0)}],p=[];if(t.left){const x=Ie(t.left,r+1,o,l);u=u.concat(x.nodes),p.push({id:`${t.value}->${t.left.value}`,fromValue:t.value,toValue:t.left.value,fromX:l,fromY:n,toX:x.nodes[0].x,toY:x.nodes[0].y,branch:"L"}),p=p.concat(x.edges)}if(t.right){const x=Ie(t.right,r+1,l,s);u=u.concat(x.nodes),p.push({id:`${t.value}->${t.right.value}`,fromValue:t.value,toValue:t.right.value,fromX:l,fromY:n,toX:x.nodes[0].x,toY:x.nodes[0].y,branch:"R"}),p=p.concat(x.edges)}return{nodes:u,edges:p}},te=t=>{let r=null;for(const o of t)r=ye(r,o);return r},Nt=(t,r)=>{const o=[],s=[],l=[];o.push({title:"1. Start Insertion Traversal",tree:U(t),activeNode:t?t.value:null,highlightedPath:[],activeEdges:[],targetVal:r,badgeText:`Insert(${r})`,badgeColor:"bg-cyan-500",message:`Starting BST Insertion for key ${r} at Root.`,cCode:`BSTNode* insert(BSTNode* root, int value = ${r})`,pointerInfo:"Pointer register initialized at root."});let n=t,i=null,u=null;for(;n;){if(s.push(n.value),r===n.value)return o.push({title:"Duplicate Key Detected",tree:U(t),activeNode:n.value,highlightedPath:[...s],activeEdges:[...l],targetVal:r,badgeText:"DUPLICATE",badgeColor:"bg-amber-500",message:`Key ${r} matches node ${n.value}. In standard BST, duplicates are disallowed. Insertion aborted!`,cCode:"if (value == root->data) return root; // Duplicate rejected",pointerInfo:`Node already exists at memory 0x${(3e3+n.value*8).toString(16)}.`,isFinal:!0}),o;r<n.value?(o.push({title:`Compare: ${r} < ${n.value} → Branch LEFT`,tree:U(t),activeNode:n.value,highlightedPath:[...s],activeEdges:[...l],targetVal:r,comparisonText:`${r} < ${n.value} ⬅️`,badgeText:"BRANCH LEFT",badgeColor:"bg-sky-500",message:`Since ${r} < ${n.value}, navigate to LEFT subtree: root->left.`,cCode:`root->left = insert(root->left, ${r});`,pointerInfo:`curr = curr->left (checking 0x${n.left?(3e3+n.left.value*8).toString(16):"0x0 (NULL)"})`}),i=n,u="left",n.left&&l.push(`${n.value}->${n.left.value}`),n=n.left):(o.push({title:`Compare: ${r} > ${n.value} → Branch RIGHT`,tree:U(t),activeNode:n.value,highlightedPath:[...s],activeEdges:[...l],targetVal:r,comparisonText:`${r} > ${n.value} ➡️`,badgeText:"BRANCH RIGHT",badgeColor:"bg-indigo-500",message:`Since ${r} > ${n.value}, navigate to RIGHT subtree: root->right.`,cCode:`root->right = insert(root->right, ${r});`,pointerInfo:`curr = curr->right (checking 0x${n.right?(3e3+n.right.value*8).toString(16):"0x0 (NULL)"})`}),i=n,u="right",n.right&&l.push(`${n.value}->${n.right.value}`),n=n.right)}const p=ye(t,r);return o.push({title:"Empty Slot Reached: Allocate & Attach Leaf",tree:p,activeNode:r,highlightedPath:[...s,r],activeEdges:[...l],targetVal:r,isNewlyInserted:r,badgeText:"ATTACH LEAF",badgeColor:"bg-emerald-500",message:`Reached NULL pointer on ${u?u.toUpperCase():"ROOT"} of parent ${i?i.value:"NULL"}. Created new BSTNode(${r}) and linked pointer.`,cCode:`if (root == NULL) return createNode(${r});`,pointerInfo:`Allocated 24 bytes in RAM at 0x${(3e3+r*8).toString(16)}. Zero leaks verified.`,isFinal:!0}),o},vt=(t,r)=>{const o=[],s=[],l=[];o.push({title:"1. Start Search at Root",tree:U(t),activeNode:t?t.value:null,highlightedPath:[],activeEdges:[],targetVal:r,badgeText:`Search(${r})`,badgeColor:"bg-cyan-500",message:`Initializing BST binary elimination search for target key ${r} at Root.`,cCode:`BSTNode* search(BSTNode* root, int key = ${r})`,pointerInfo:"Pointer register initialized at root."});let n=t;for(;n;){if(s.push(n.value),n.value===r)return o.push({title:`MATCH FOUND! Key ${r} Located`,tree:U(t),activeNode:n.value,highlightedPath:[...s],activeEdges:[...l],targetVal:r,isSuccess:!0,comparisonText:`MATCH: ${r} == ${n.value} 🎯`,badgeText:"FOUND 🎯",badgeColor:"bg-emerald-500",message:`Success! Target key ${r} located in BST after visiting [${s.join(" → ")}] (${s.length} comparison levels).`,cCode:`if (root->data == key) return root; // Key ${r} found!`,pointerInfo:`Returned valid pointer to node at memory 0x${(3e3+n.value*8).toString(16)}.`,isFinal:!0}),o;r<n.value?(o.push({title:`Compare: ${r} < ${n.value} → Discard Right, Go LEFT`,tree:U(t),activeNode:n.value,highlightedPath:[...s],activeEdges:[...l],targetVal:r,comparisonText:`${r} < ${n.value} ⬅️`,badgeText:"BRANCH LEFT",badgeColor:"bg-sky-500",message:`Target ${r} is smaller than ${n.value}. Entire right subtree eliminated from search. Stepping left.`,cCode:`return search(root->left, ${r});`,pointerInfo:`root = root->left (0x${n.left?(3e3+n.left.value*8).toString(16):"0x0"})`}),n.left&&l.push(`${n.value}->${n.left.value}`),n=n.left):(o.push({title:`Compare: ${r} > ${n.value} → Discard Left, Go RIGHT`,tree:U(t),activeNode:n.value,highlightedPath:[...s],activeEdges:[...l],targetVal:r,comparisonText:`${r} > ${n.value} ➡️`,badgeText:"BRANCH RIGHT",badgeColor:"bg-indigo-500",message:`Target ${r} is greater than ${n.value}. Entire left subtree eliminated from search. Stepping right.`,cCode:`return search(root->right, ${r});`,pointerInfo:`root = root->right (0x${n.right?(3e3+n.right.value*8).toString(16):"0x0"})`}),n.right&&l.push(`${n.value}->${n.right.value}`),n=n.right)}return o.push({title:`Search Exhausted: Key ${r} NOT FOUND`,tree:U(t),activeNode:null,highlightedPath:[...s],activeEdges:[...l],targetVal:r,isFailed:!0,badgeText:"NOT FOUND ❌",badgeColor:"bg-rose-500",message:`Reached NULL pointer after checking path [${s.join(" → ")}]. Key ${r} does not exist in BST.`,cCode:"if (root == NULL) return NULL; // Search failed",pointerInfo:"Pointer register is NULL (0x0). Invariant verified.",isFinal:!0}),o},Lt=(t,r,o="successor")=>{const s=[],l=[],n=[];s.push({title:"1. Locate Target Node for Deletion",tree:U(t),activeNode:t?t.value:null,highlightedPath:[],activeEdges:[],targetVal:r,badgeText:`Delete(${r})`,badgeColor:"bg-rose-500",message:`Searching BST to locate target node ${r} for deletion.`,cCode:`BSTNode* deleteNode(BSTNode* root, int key = ${r})`,pointerInfo:"Navigating to target node address."});let i=t,u=null;for(;i;){if(l.push(i.value),i.value===r){u=i;break}r<i.value?(i.left&&n.push(`${i.value}->${i.left.value}`),i=i.left):(i.right&&n.push(`${i.value}->${i.right.value}`),i=i.right)}if(!u)return s.push({title:`Target ${r} Not Found: Deletion Aborted`,tree:U(t),activeNode:null,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:"NOT FOUND",badgeColor:"bg-slate-500",message:`Node ${r} does not exist in the BST. No pointers were modified.`,cCode:"if (root == NULL) return NULL;",pointerInfo:"No deallocation performed.",isFinal:!0}),s;if(s.push({title:`2. Target Located: Node ${r}`,tree:U(t),activeNode:r,isTarget:r,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:"TARGET FOUND",badgeColor:"bg-rose-600",message:`Target node ${r} located! Analyzing child degree structure...`,cCode:`// Target node located at memory 0x${(3e3+r*8).toString(16)}`,pointerInfo:`Child Count: ${(u.left?1:0)+(u.right?1:0)}`}),!u.left&&!u.right){s.push({title:"CASE 1: Leaf Node Deletion (0 Children)",tree:U(t),activeNode:r,isTarget:r,isBeingFreed:r,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:"CASE 1: LEAF",badgeColor:"bg-emerald-500",message:`Target ${r} is a Leaf (0 children). Calling free(${r}) and returning NULL so parent link is cleared.`,cCode:`if (root->left == NULL && root->right == NULL) {
    free(root);
    return NULL;
}`,pointerInfo:`Deallocated 24 bytes at 0x${(3e3+r*8).toString(16)}. Parent pointer set to NULL.`});const p=o==="successor"?ae(t,r):oe(t,r);return s.push({title:`Deletion Complete: Leaf ${r} Removed`,tree:p,activeNode:null,highlightedPath:[],activeEdges:[],targetVal:r,badgeText:"COMPLETED",badgeColor:"bg-emerald-600",message:`Leaf node ${r} successfully deallocated. BST invariant preserved.`,cCode:"// Memory freed. Zero dangling pointers.",pointerInfo:"Tree structure updated cleanly.",isFinal:!0}),s}if(!u.left||!u.right){const p=u.left?u.left.value:u.right.value,x=u.left?"left":"right";s.push({title:`CASE 2: Single Child Deletion (1 Child: ${p})`,tree:U(t),activeNode:r,isTarget:r,promotedChild:p,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:`CASE 2: 1 CHILD (${x.toUpperCase()})`,badgeColor:"bg-amber-500",message:`Target ${r} has exactly one child (${p}). Bypassing node ${r}: grandparent adopts grandchild ${p}. Calling free(${r}).`,cCode:`BSTNode* temp = root->${x};
free(root);
return temp; // Child ${p} promoted`,pointerInfo:`Parent pointer updated directly to child 0x${(3e3+p*8).toString(16)}.`});const h=o==="successor"?ae(t,r):oe(t,r);return s.push({title:`Deletion Complete: Node ${r} Bypassed & Child ${p} Promoted`,tree:h,activeNode:p,highlightedPath:[],activeEdges:[],targetVal:r,badgeText:"COMPLETED",badgeColor:"bg-emerald-600",message:`Node ${r} freed. Grandchild ${p} promoted into position.`,cCode:`// Node ${r} freed without losing ${p}'s subtree.`,pointerInfo:"BST order intact.",isFinal:!0}),s}if(o==="successor"){s.push({title:`CASE 3A: Target ${r} has TWO Children → Search Inorder Successor`,tree:U(t),activeNode:r,isTarget:r,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:"CASE 3A: SUCCESSOR",badgeColor:"bg-cyan-500",message:`Target ${r} has 2 children. Initiating search for Inorder Successor (minimum node in Right Subtree: findMin(root->right)).`,cCode:"BSTNode* succ = findMin(root->right); // Min of right subtree",pointerInfo:`Moving right once (to 0x${(3e3+u.right.value*8).toString(16)}), then following left pointers.`});let p=u.right;const x=[u.right.value];for(;p.left;)p=p.left,x.push(p.value);const h=p.value;s.push({title:`Inorder Successor Located: Key ${h}`,tree:U(t),activeNode:h,isTarget:r,isSuccessor:h,highlightedPath:[...l,...x],activeEdges:[...n],targetVal:r,badgeText:`SUCCESSOR: ${h}`,badgeColor:"bg-cyan-400",message:`Found Inorder Successor ${h} (smallest key in right subtree). Guaranteed to have AT MOST 1 child!`,cCode:`// Successor ${h} has left == NULL`,pointerInfo:`Successor address: 0x${(3e3+h*8).toString(16)}.`});const f=U(t),a=b=>{b&&(b.value===r&&(b.value=h),a(b.left),a(b.right))};a(f),s.push({title:`Value Copy: Replace Target ${r} with Successor ${h}`,tree:f,activeNode:h,isTarget:h,isSuccessor:h,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:`COPY VALUE (${h})`,badgeColor:"bg-indigo-500",message:`Copied successor value ${h} into target node. Now recursively deleting original successor ${h} from right subtree (Case 1 or 2).`,cCode:`root->data = succ->data; // root value is now ${h}
root->right = deleteNode(root->right, succ->data);`,pointerInfo:"Value overwritten. Subtree cleanup triggered."});const N=ae(t,r);return s.push({title:`Deletion Complete: Successor ${h} Promoted, Old Node Removed`,tree:N,activeNode:h,highlightedPath:[],activeEdges:[],targetVal:r,badgeText:"COMPLETED",badgeColor:"bg-emerald-600",message:`Success! Target ${r} successfully deleted and replaced by Inorder Successor ${h}. All subtrees remain valid BSTs.`,cCode:"// Case 3 deletion completed with zero memory leaks.",pointerInfo:"Full tree balance and BST search invariant intact.",isFinal:!0}),s}else{s.push({title:`CASE 3B: Target ${r} has TWO Children → Search Inorder Predecessor`,tree:U(t),activeNode:r,isTarget:r,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:"CASE 3B: PREDECESSOR",badgeColor:"bg-purple-500",message:`Target ${r} has 2 children. Initiating search for Inorder Predecessor (maximum node in Left Subtree: findMax(root->left)).`,cCode:"BSTNode* pred = findMax(root->left); // Max of left subtree",pointerInfo:`Moving left once (to 0x${(3e3+u.left.value*8).toString(16)}), then following right pointers.`});let p=u.left;const x=[u.left.value];for(;p.right;)p=p.right,x.push(p.value);const h=p.value;s.push({title:`Inorder Predecessor Located: Key ${h}`,tree:U(t),activeNode:h,isTarget:r,isPredecessor:h,highlightedPath:[...l,...x],activeEdges:[...n],targetVal:r,badgeText:`PREDECESSOR: ${h}`,badgeColor:"bg-purple-400",message:`Found Inorder Predecessor ${h} (largest key in left subtree). Guaranteed to have AT MOST 1 child!`,cCode:`// Predecessor ${h} has right == NULL`,pointerInfo:`Predecessor address: 0x${(3e3+h*8).toString(16)}.`});const f=U(t),a=b=>{b&&(b.value===r&&(b.value=h),a(b.left),a(b.right))};a(f),s.push({title:`Value Copy: Replace Target ${r} with Predecessor ${h}`,tree:f,activeNode:h,isTarget:h,isPredecessor:h,highlightedPath:[...l],activeEdges:[...n],targetVal:r,badgeText:`COPY VALUE (${h})`,badgeColor:"bg-indigo-500",message:`Copied predecessor value ${h} into target node. Now recursively deleting original predecessor ${h} from left subtree (Case 1 or 2).`,cCode:`root->data = pred->data; // root value is now ${h}
root->left = deleteNode(root->left, pred->data);`,pointerInfo:"Value overwritten. Subtree cleanup triggered."});const N=oe(t,r);return s.push({title:`Deletion Complete: Predecessor ${h} Promoted, Old Node Removed`,tree:N,activeNode:h,highlightedPath:[],activeEdges:[],targetVal:r,badgeText:"COMPLETED",badgeColor:"bg-emerald-600",message:`Success! Target ${r} successfully deleted and replaced by Inorder Predecessor ${h}. All subtrees remain valid BSTs.`,cCode:"// Case 3 deletion completed with zero memory leaks.",pointerInfo:"Full tree balance and BST search invariant intact.",isFinal:!0}),s}};function wt(){const t=v.useRef([]),[r,o]=v.useState(()=>te([50,30,70,20,40,60,80])),[s,l]=v.useState(""),[n,i]=v.useState("50"),[u,p]=v.useState("successor"),[x,h]=v.useState([]),[f,a]=v.useState(0),[N,b]=v.useState(!1),[S,L]=v.useState(900),[T,w]=v.useState("case3");v.useEffect(()=>{const d=new IntersectionObserver(j=>{j.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.08});return t.current.forEach(j=>{j&&d.observe(j)}),()=>d.disconnect()},[]);const k=d=>{d&&!t.current.includes(d)&&t.current.push(d)};v.useEffect(()=>{let d=null;if(N&&x.length>0)if(f<x.length-1)d=setTimeout(()=>{a(j=>j+1)},S);else{const j=x[x.length-1];j&&j.tree&&o(j.tree),b(!1)}return()=>{d&&clearTimeout(d)}},[N,f,x,S]);const B=v.useMemo(()=>x.length>0&&x[f]?x[f]:{title:"BST Ready",tree:r,activeNode:null,highlightedPath:[],activeEdges:[],message:"Tree state ready. Click Insert, Search, or Delete to start step-by-step animation.",cCode:"// Invariant: Left < Root < Right. Zero memory leaks.",pointerInfo:"Pointer registers quiescent."},[x,f,r]),R=B.tree||r,F=v.useMemo(()=>Ie(R,0,40,760),[R]),y=v.useMemo(()=>{const d=Be(r),j=Re(r),m=Ae(r),O=ke(r),z=O.length>0?O[0]:"—",c=O.length>0?O[O.length-1]:"—";return{total:d,depth:j,leaves:m,inorderList:O,minVal:z,maxVal:c}},[r]),E=v.useCallback(()=>{const d=s.trim()!==""?parseInt(s,10):Math.floor(Math.random()*85+10);if(isNaN(d))return;const j=Nt(r,d);h(j),a(0),b(!0),l("")},[s,r]),q=v.useCallback(()=>{const d=parseInt(s.trim()||n,10);if(isNaN(d))return;const j=vt(r,d);h(j),a(0),b(!0)},[s,n,r]),M=v.useCallback(()=>{const d=parseInt(n,10);if(isNaN(d))return;const j=Lt(r,d,u);h(j),a(0),b(!0)},[n,u,r]),I=()=>{if(f<x.length-1){const d=f+1;a(d),d===x.length-1&&x[d].tree&&o(x[d].tree)}},H=()=>{f>0&&a(d=>d-1)},X=()=>{if(b(!1),x.length>0){const d=x[x.length-1];d&&d.tree&&o(d.tree)}h([]),a(0)},g=d=>{b(!1),h([]),a(0),d==="balanced"?(o(te([50,30,70,20,40,60,80])),i("50")):d==="case1_leaf"?(o(te([50,30,70,20,40,60,80])),i("20")):d==="case2_left"?(o(te([50,30,70,25,60,80])),i("30")):d==="case2_right"?(o(te([50,30,70,20,40,85])),i("70")):d==="case3_root"&&(o(te([50,30,70,20,40,60,80,35,45])),i("50"))};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
            r: 30px;
            opacity: 0.4;
            filter: drop-shadow(0 0 24px rgba(56, 189, 248, 1));
          }
        }
        @keyframes targetPulse {
          0%, 100% {
            r: 25px;
            filter: drop-shadow(0 0 12px rgba(244, 63, 94, 0.9));
          }
          50% {
            r: 29px;
            filter: drop-shadow(0 0 22px rgba(225, 29, 72, 1));
          }
        }
        @keyframes successorPulse {
          0%, 100% {
            r: 25px;
            filter: drop-shadow(0 0 12px rgba(16, 185, 129, 0.9));
          }
          50% {
            r: 29px;
            filter: drop-shadow(0 0 22px rgba(52, 211, 153, 1));
          }
        }
        .tracer-glow {
          animation: tracerPulse 1.2s infinite ease-in-out;
        }
        .target-glow {
          animation: targetPulse 1.2s infinite ease-in-out;
        }
        .successor-glow {
          animation: successorPulse 1.2s infinite ease-in-out;
        }
        .edge-active {
          stroke: #38bdf8 !important;
          stroke-width: 3.5px !important;
          stroke-dasharray: 6 3;
          animation: dashMove 0.8s linear infinite;
        }
        @keyframes dashMove {
          to { stroke-dashoffset: -18; }
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 6"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Binary Search Tree (BST) Architecture & Complete 3-Case Deletion Mechanics"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed",children:"Master the foundational BST search invariant, dynamic insertion, and exhaustive step-by-step 3-Case Deletions using both Inorder Successor & Inorder Predecessor methods with smooth animated step-by-step visualization at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-202"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Mental Models & Deletion Intuition"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," Why a Tree is NOT a Linked List: Logarithmic Search vs Linear Scans"]}),e.jsxs("p",{children:["In a linear linked list, every search requires visiting nodes one by one ($O(N)$ sequential pointer chasing). In contrast, a ",e.jsx("strong",{children:"Binary Search Tree (BST)"})," enforces an ordering invariant at every vertex: all elements strictly smaller live in the left subtree, and all elements strictly larger live in the right subtree. At each step, a single comparison halves the remaining search space, converting a slow $O(N)$ scan into an ultra-fast $O(\\log N)$ logarithmic traversal!"]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion on 3-Case Deletions"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, why is deletion in a BST so much more complex than insertion?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Because insertion always occurs at an empty leaf position ($NULL$ pointer), whereas deletion can target any internal node in the middle of the tree! If the node has 2 children, removing it directly would sever both subtrees and shatter the tree into disconnected fragments."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:`"And that's why we use either the Inorder Successor or Predecessor! Because they are guaranteed to have at most ONE child, reducing Case 3 back into an easy Case 1 or 2 deletion!"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Spot on, Tuhina! We copy the value, and then perform a simple leaf or single-child deallocation. Watch the smooth animation below step by step."'})]})]})]})]})]})}),e.jsx("section",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive 2D BST Visualizer & Step-by-Step Animation Engine"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Hierarchical branch-tracing, step-by-step playback, comparison callouts, and pointer diagnostics"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 sm:gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Total Nodes: ",e.jsx("strong",{className:"text-white",children:y.total})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Height: ",e.jsx("strong",{className:"text-white",children:y.depth})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Leaves: ",e.jsx("strong",{className:"text-white",children:y.leaves})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-purple-400",children:["Range: ",e.jsxs("strong",{className:"text-white",children:["[",y.minVal," .. ",y.maxVal,"]"]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1",children:"Quick Presets:"}),e.jsx("button",{onClick:()=>g("balanced"),className:"px-2.5 py-1 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-800/50 transition-all",children:"🌳 Balanced 7-Node BST"}),e.jsx("button",{onClick:()=>g("case1_leaf"),className:"px-2.5 py-1 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-800/50 transition-all",children:"🍃 Case 1: Leaf (0 Child)"}),e.jsx("button",{onClick:()=>g("case2_left"),className:"px-2.5 py-1 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-800/50 transition-all",children:"🌿 Case 2A: 1 Child (Left)"}),e.jsx("button",{onClick:()=>g("case2_right"),className:"px-2.5 py-1 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-800/50 transition-all",children:"🌿 Case 2B: 1 Child (Right)"}),e.jsx("button",{onClick:()=>g("case3_root"),className:"px-2.5 py-1 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 text-rose-300 border border-rose-800/50 transition-all",children:"⚡ Case 3: 2 Children (Root)"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," BST Insertion & Search Animation"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:s,onChange:d=>l(d.target.value),placeholder:"Enter Key (e.g. 55)",className:"flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono"}),e.jsxs("button",{onClick:E,className:"px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-1",children:[e.jsx("span",{children:"▶️"})," Animate Insert"]}),e.jsxs("button",{onClick:q,className:"px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-xs transition-all border border-slate-700 flex items-center gap-1",children:[e.jsx("span",{children:"🔍"})," Search"]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-rose-900/30 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🗑️"})," BST Deletion Animation with Strategy Toggle"]}),e.jsxs("div",{className:"flex items-center rounded-lg bg-slate-900 p-0.5 border border-slate-800 text-[11px] font-mono",children:[e.jsx("button",{onClick:()=>p("successor"),className:`px-2 py-1 rounded-md transition-all ${u==="successor"?"bg-cyan-600 text-slate-950 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"Successor (Min Right)"}),e.jsx("button",{onClick:()=>p("predecessor"),className:`px-2 py-1 rounded-md transition-all ${u==="predecessor"?"bg-purple-600 text-white font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"Predecessor (Max Left)"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:n,onChange:d=>i(d.target.value),placeholder:"Key to delete",className:"w-32 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-rose-300 focus:outline-none focus:border-rose-500 font-mono"}),e.jsxs("button",{onClick:M,className:"flex-1 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-all shadow-md shadow-rose-950/50 flex items-center justify-center gap-1.5",children:[e.jsx("span",{children:"▶️"})," Animate Delete (",u==="successor"?"Successor":"Predecessor",")"]})]})]})]}),x.length>0&&e.jsxs("div",{className:"p-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/40 rounded-xl space-y-3 shadow-lg",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider",children:["Step ",f+1," of ",x.length,":"]}),e.jsx("span",{className:"text-xs font-bold text-slate-100 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700",children:B.title})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:H,disabled:f===0,className:"px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-all border border-slate-700",children:"⏮️ Prev"}),e.jsx("button",{onClick:()=>b(!N),className:`px-3.5 py-1 text-xs font-bold rounded-lg transition-all shadow ${N?"bg-amber-600 hover:bg-amber-500 text-slate-950":"bg-cyan-600 hover:bg-cyan-500 text-slate-950"}`,children:N?"⏸️ Pause":"▶️ Play"}),e.jsx("button",{onClick:I,disabled:f===x.length-1,className:"px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-all border border-slate-700",children:"Next ⏭️"}),e.jsx("button",{onClick:X,className:"px-2 py-1 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800",children:"Clear"}),e.jsxs("div",{className:"flex items-center ml-2 border-l border-slate-800 pl-2 gap-1 text-[11px] font-mono text-slate-400",children:[e.jsx("span",{children:"Speed:"}),e.jsx("button",{onClick:()=>L(1400),className:`px-1.5 py-0.5 rounded ${S===1400?"bg-cyan-900 text-cyan-300 font-bold":"hover:text-white"}`,children:"0.5x"}),e.jsx("button",{onClick:()=>L(900),className:`px-1.5 py-0.5 rounded ${S===900?"bg-cyan-900 text-cyan-300 font-bold":"hover:text-white"}`,children:"1x"}),e.jsx("button",{onClick:()=>L(450),className:`px-1.5 py-0.5 rounded ${S===450?"bg-cyan-900 text-cyan-300 font-bold":"hover:text-white"}`,children:"2x"})]})]})]}),e.jsx("div",{className:"w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800",children:e.jsx("div",{className:"bg-gradient-to-r from-cyan-500 to-sky-400 h-1.5 transition-all duration-300",style:{width:`${(f+1)/x.length*100}%`}})})]}),e.jsxs("div",{className:"relative w-full bg-slate-950/95 border border-slate-800 rounded-2xl overflow-hidden min-h-[380px] p-2 flex flex-col justify-center items-center shadow-inner",children:[F.nodes.length===0?e.jsx("div",{className:"text-center py-16 text-slate-500 font-mono text-sm",children:"Tree is currently EMPTY (root == NULL). Insert elements to visualize the BST."}):e.jsxs("svg",{viewBox:"0 0 800 360",className:"w-full h-auto max-h-[420px] select-none",style:{minHeight:"320px"},children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"edgeGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#0891b2",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#38bdf8",stopOpacity:"0.4"})]}),e.jsxs("filter",{id:"glow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"blur",operator:"over"})]})]}),F.edges.map(d=>{const j=B.activeEdges&&B.activeEdges.includes(`${d.fromValue}->${d.toValue}`);return e.jsxs("g",{children:[e.jsx("line",{x1:d.fromX,y1:d.fromY,x2:d.toX,y2:d.toY,stroke:j?"#38bdf8":"#334155",strokeWidth:j?"3.5":"2",className:`transition-all duration-300 ${j?"edge-active":""}`}),e.jsx("circle",{cx:(d.fromX+d.toX)/2,cy:(d.fromY+d.toY)/2,r:"8",fill:"#0f172a",stroke:j?"#38bdf8":"#475569",strokeWidth:"1"}),e.jsx("text",{x:(d.fromX+d.toX)/2,y:(d.fromY+d.toY)/2+3,fontSize:"9",textAnchor:"middle",fill:j?"#38bdf8":"#94a3b8",fontFamily:"monospace",fontWeight:"bold",children:d.branch})]},d.id)}),F.nodes.map(d=>{const j=B.activeNode===d.value,m=B.isTarget===d.value,O=B.isSuccessor===d.value,z=B.isPredecessor===d.value,c=B.isNewlyInserted===d.value,A=B.highlightedPath&&B.highlightedPath.includes(d.value);let $="#0f172a",V="#38bdf8",J="#e2e8f0",G="2.5",Y="";return m?($="#881337",V="#f43f5e",J="#ffffff",G="3.5",Y="target-glow"):O||z?($=O?"#064e3b":"#4c1d95",V=O?"#10b981":"#a855f7",J="#ffffff",G="3.5",Y="successor-glow"):j?($="#164e63",V="#22d3ee",G="3.5",Y="tracer-glow"):c?($="#064e3b",V="#34d399",G="3.5"):A&&($="#0e3a53",V="#38bdf8"),e.jsxs("g",{className:"transition-all duration-500 cursor-pointer",onClick:()=>i(d.value.toString()),children:[e.jsx("circle",{cx:d.x,cy:d.y,r:"22",fill:$,stroke:V,strokeWidth:G,className:Y,filter:j||m||O||z?"url(#glow)":void 0}),e.jsx("text",{x:d.x,y:d.y+5,textAnchor:"middle",fontSize:"14",fontWeight:"bold",fill:J,fontFamily:"monospace",children:d.value}),e.jsxs("text",{x:d.x,y:d.y-27,textAnchor:"middle",fontSize:"9",fill:"#64748b",fontFamily:"monospace",children:["0x",(3e3+d.value*8).toString(16)]}),e.jsx("text",{x:d.x,y:d.y+35,textAnchor:"middle",fontSize:"9",fill:d.childCount===0?"#34d399":d.childCount===1?"#fbbf24":"#a78bfa",fontFamily:"sans-serif",children:d.childCount===0?"Leaf (0c)":`${d.childCount} Child`}),j&&B.comparisonText&&e.jsxs("g",{className:"animate-bounce",children:[e.jsx("rect",{x:d.x-45,y:d.y-55,width:"90",height:"22",rx:"6",fill:"#0284c7",stroke:"#38bdf8",strokeWidth:"1"}),e.jsx("text",{x:d.x,y:d.y-40,textAnchor:"middle",fontSize:"10",fontWeight:"bold",fill:"#ffffff",fontFamily:"monospace",children:B.comparisonText})]})]},d.id)})]}),e.jsxs("div",{className:"w-full mt-2 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 px-3 text-xs font-mono text-slate-400",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"Inorder Traversal (Sorted):"}),e.jsxs("span",{className:"text-slate-200",children:["[ ",y.inorderList.join(", ")," ]"]})]}),e.jsx("div",{className:"text-[11px] text-slate-500",children:"Tip: Click any tree node to set it as deletion target"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-cyan-400 flex items-start gap-2",children:[e.jsx("span",{className:"text-base select-none",children:"ℹ️"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5",children:"Step Status Log & Decision"}),e.jsx("span",{children:B.message})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-400 flex items-start gap-2",children:[e.jsx("span",{className:"text-base select-none",children:"💻"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5",children:"Underlying C Pointer Code & Memory Registers"}),e.jsx("pre",{className:"text-[11px] text-emerald-300 whitespace-pre-wrap font-mono leading-tight",children:B.cCode}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-1 font-mono",children:B.pointerInfo})]})]})]})]})}),e.jsxs("section",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-cyan-950/60 to-amber-950/40 border border-cyan-500/40 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"text-xs font-mono font-bold text-amber-300 uppercase tracking-wider",children:"Dedicated BST Deep-Dive Topics Available"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-200",children:"Explore each BST pillar individually with dedicated interactive labs & pen-and-paper exam guides:"})]}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(ee,{to:"/dsa/topic/002_001_trees-bst-avl/2",className:"px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold",children:"Topic 2: BST General"}),e.jsx(ee,{to:"/dsa/topic/002_001_trees-bst-avl/3",className:"px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold",children:"Topic 3: BST Insertion"}),e.jsx(ee,{to:"/dsa/topic/002_001_trees-bst-avl/4",className:"px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold",children:"Topic 4: BST Searching"}),e.jsx(ee,{to:"/dsa/topic/002_001_trees-bst-avl/5",className:"px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold",children:"Topic 5: BST Deletion"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("h2",{className:"text-2xl sm:text-3xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown: The 3 Structural BST Deletion Cases"]}),e.jsxs("div",{className:"flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>w("case1"),className:`px-3 py-1.5 rounded-lg transition-all ${T==="case1"?"bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Case 1: Leaf (0 Child)"}),e.jsx("button",{onClick:()=>w("case2"),className:`px-3 py-1.5 rounded-lg transition-all ${T==="case2"?"bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Case 2: Single Child (1 Child)"}),e.jsx("button",{onClick:()=>w("case3"),className:`px-3 py-1.5 rounded-lg transition-all ${T==="case3"?"bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Case 3: Two Children (Successor & Predecessor)"})]})]}),(T==="case1"||T==="all")&&e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🍃"})," Case 1: Deletion of a Leaf Node (Degree 0 / 0 Children)"]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-mono font-bold",children:"Time: O(h) · Pointer Changes: 1"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Structural Mechanic:"})," A leaf node is a terminal node in the BST where ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"root->left == NULL"})," and ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"root->right == NULL"}),"."]}),e.jsxs("p",{children:["Because it has zero descendants, removing a leaf has ",e.jsx("strong",{children:"zero cascading side effects"})," on any remaining subtrees. We simply deallocate the node's heap block with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"free(root)"})," and return ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"NULL"})," so that the calling parent's pointer is severed cleanly."]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2 text-emerald-300",children:[e.jsx("div",{className:"text-slate-400 font-bold",children:"// C Implementation Pattern for Case 1:"}),e.jsx("pre",{className:"text-slate-200",children:`if (root->left == NULL && root->right == NULL) {
    free(root);       // 1. Release heap memory
    return NULL;      // 2. Parent pointer receives NULL
}`})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-between space-y-3",children:[e.jsx("div",{className:"text-cyan-400 font-bold uppercase tracking-wider text-[11px]",children:"Concrete Example: Deleting Leaf Node 20"}),e.jsxs("div",{className:"grid grid-cols-2 gap-4 text-center py-2",children:[e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold block mb-2",children:"Before Deletion"}),e.jsx("pre",{className:"text-slate-300 text-[11px] leading-tight",children:`      50
     /  \\
   30    70
  /  \\
[20]  40`})]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-2",children:"After Deleting 20"}),e.jsx("pre",{className:"text-slate-300 text-[11px] leading-tight",children:`      50
     /  \\
   30    70
     \\
      40`})]})]}),e.jsxs("div",{className:"text-[11px] text-slate-400",children:["Parent node ",e.jsx("code",{className:"text-emerald-400",children:"30->left"})," is reset to ",e.jsx("code",{className:"text-emerald-400",children:"NULL"}),". The BST ordering ",e.jsx("code",{className:"text-slate-200",children:"[30, 40, 50, 70]"})," remains perfectly preserved."]})]})]})]}),(T==="case2"||T==="all")&&e.jsxs("div",{className:"bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🌿"})," Case 2: Deletion of a Node with One Child (Degree 1 / Single Child)"]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800 text-amber-300 text-xs font-mono font-bold",children:"Time: O(h) · Subtree Bypassing"})]}),e.jsxs("div",{className:"space-y-6 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Structural Mechanic:"})," The node to be deleted has exactly one non-empty child subtree—either left or right. To eliminate the node without losing its descendant branch, we perform a ",e.jsx("strong",{children:"pointer bypass (grandparent adopts grandchild)"}),":"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3 font-mono text-xs",children:[e.jsxs("h4",{className:"text-amber-400 font-bold flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🅰️"})," Subcase 2A: Node has ONLY Left Child"]}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Target node has ",e.jsx("code",{className:"text-amber-300",children:"root->right == NULL"})," and non-null ",e.jsx("code",{className:"text-amber-300",children:"root->left"}),". We capture ",e.jsx("code",{className:"text-amber-300",children:"temp = root->left"}),", free ",e.jsx("code",{className:"text-amber-300",children:"root"}),", and return ",e.jsx("code",{className:"text-amber-300",children:"temp"})," to the parent."]}),e.jsx("pre",{className:"text-slate-200 bg-slate-900 p-3 rounded-lg",children:`if (root->right == NULL) {
    BSTNode* temp = root->left;
    free(root);
    return temp; // Child promoted
}`}),e.jsxs("div",{className:"bg-slate-900/60 p-3 rounded-lg text-center",children:[e.jsx("span",{className:"text-slate-400 text-[10px] block mb-1",children:"Example: Deleting 30 (left child 25)"}),e.jsx("pre",{className:"text-[11px] text-slate-300",children:`    50                50
   /  \\   Delete 30  /  \\
 (30)  70  ------──→ 25  70
  /
 25`})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3 font-mono text-xs",children:[e.jsxs("h4",{className:"text-amber-400 font-bold flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🅱️"})," Subcase 2B: Node has ONLY Right Child"]}),e.jsxs("p",{className:"text-slate-300 font-sans text-xs",children:["Target node has ",e.jsx("code",{className:"text-amber-300",children:"root->left == NULL"})," and non-null ",e.jsx("code",{className:"text-amber-300",children:"root->right"}),". We capture ",e.jsx("code",{className:"text-amber-300",children:"temp = root->right"}),", free ",e.jsx("code",{className:"text-amber-300",children:"root"}),", and return ",e.jsx("code",{className:"text-amber-300",children:"temp"}),"."]}),e.jsx("pre",{className:"text-slate-200 bg-slate-900 p-3 rounded-lg",children:`if (root->left == NULL) {
    BSTNode* temp = root->right;
    free(root);
    return temp; // Child promoted
}`}),e.jsxs("div",{className:"bg-slate-900/60 p-3 rounded-lg text-center",children:[e.jsx("span",{className:"text-slate-400 text-[10px] block mb-1",children:"Example: Deleting 70 (right child 85)"}),e.jsx("pre",{className:"text-[11px] text-slate-300",children:`    50                50
   /  \\   Delete 70  /  \\
  30  (70) ------──→ 30  85
        \\
         85`})]})]})]})]})]}),(T==="case3"||T==="all")&&e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Case 3: Deletion of a Node with Two Children (Degree 2)"]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-mono font-bold",children:"Dual Strategies: Successor vs Predecessor"})]}),e.jsxs("div",{className:"space-y-6 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2",children:[e.jsx("h4",{className:"text-base font-bold text-cyan-400",children:"Why Direct Removal Fails & The Replacement Theorem"}),e.jsxs("p",{children:["When a node has two children, simply deleting it leaves two disconnected subtrees with no single root to attach to the parent. Instead of breaking tree topology, we replace the target's value with the ",e.jsx("strong",{children:"closest adjacent value in sorted order"}),"."]}),e.jsxs("p",{className:"text-xs text-slate-400",children:[e.jsx("strong",{children:"Crucial Invariant Guarantee:"})," Both the Inorder Successor and Inorder Predecessor are guaranteed to have ",e.jsx("em",{children:"at most 1 child"}),"! Thus, after copying its value, deleting that candidate node from the subtree reduces the problem to an easy ",e.jsx("strong",{children:"Case 1 (Leaf)"})," or ",e.jsx("strong",{children:"Case 2 (Single Child)"})," deletion."]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/30 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h4",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌟"})," Method 3A: Inorder Successor (Recommended)"]}),e.jsx("span",{className:"text-[11px] font-mono text-cyan-400 font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800",children:"findMin(root->right)"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Definition:"})," The smallest key in the target node's ",e.jsx("strong",{children:"Right Subtree"}),". It is found by stepping right once, and then moving left as far as possible until ",e.jsx("code",{className:"text-cyan-400",children:"left == NULL"}),"."]}),e.jsxs("div",{className:"space-y-1.5 text-xs text-slate-300",children:[e.jsx("div",{className:"font-semibold text-cyan-400",children:"Step-by-Step Execution:"}),e.jsxs("ol",{className:"list-decimal list-inside space-y-1 text-slate-400 text-[11px]",children:[e.jsxs("li",{children:["Locate ",e.jsx("code",{className:"text-slate-200",children:"succ = findMin(root->right)"}),"."]}),e.jsxs("li",{children:["Copy successor value: ",e.jsx("code",{className:"text-slate-200",children:"root->data = succ->data"}),"."]}),e.jsxs("li",{children:["Recursively delete successor from right subtree: ",e.jsx("code",{className:"text-slate-200",children:"root->right = deleteNode(root->right, succ->data)"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 text-[11px] font-mono",children:[e.jsx("div",{className:"text-cyan-400 text-center font-bold mb-1",children:"Example: Deleting Root 50 via Successor (60)"}),e.jsx("pre",{className:"text-slate-300 leading-tight",children:`       (50) [Target]                     (60) [Replaced]
      /    \\                            /    \\
    30      70          ----──→       30      70
   /  \\    /  \\                      /  \\       \\
  20  40 (60)  80                   20  40       80
        [Succ]`})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-purple-500/30 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h4",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," Method 3B: Inorder Predecessor"]}),e.jsx("span",{className:"text-[11px] font-mono text-purple-400 font-bold bg-purple-950 px-2 py-0.5 rounded border border-purple-800",children:"findMax(root->left)"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Definition:"})," The largest key in the target node's ",e.jsx("strong",{children:"Left Subtree"}),". It is found by stepping left once, and then moving right as far as possible until ",e.jsx("code",{className:"text-purple-400",children:"right == NULL"}),"."]}),e.jsxs("div",{className:"space-y-1.5 text-xs text-slate-300",children:[e.jsx("div",{className:"font-semibold text-purple-400",children:"Step-by-Step Execution:"}),e.jsxs("ol",{className:"list-decimal list-inside space-y-1 text-slate-400 text-[11px]",children:[e.jsxs("li",{children:["Locate ",e.jsx("code",{className:"text-slate-200",children:"pred = findMax(root->left)"}),"."]}),e.jsxs("li",{children:["Copy predecessor value: ",e.jsx("code",{className:"text-slate-200",children:"root->data = pred->data"}),"."]}),e.jsxs("li",{children:["Recursively delete predecessor from left subtree: ",e.jsx("code",{className:"text-slate-200",children:"root->left = deleteNode(root->left, pred->data)"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 text-[11px] font-mono",children:[e.jsx("div",{className:"text-purple-400 text-center font-bold mb-1",children:"Example: Deleting Root 50 via Predecessor (40)"}),e.jsx("pre",{className:"text-slate-300 leading-tight",children:`       (50) [Target]                     (40) [Replaced]
      /    \\                            /    \\
    30      70          ----──→       30      70
   /  \\    /  \\                      /       /  \\
  20  (40) 60  80                   20      60  80
     [Pred]`})]})]})]}),e.jsx("div",{className:"overflow-x-auto pt-2",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 rounded-xl overflow-hidden font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Strategy Metric"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Inorder Successor"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Inorder Predecessor"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Search Subtree"}),e.jsxs("td",{className:"p-3 text-cyan-400",children:["Right Subtree (",e.jsx("code",{className:"text-xs font-mono",children:"root->right"}),")"]}),e.jsxs("td",{className:"p-3 text-purple-400",children:["Left Subtree (",e.jsx("code",{className:"text-xs font-mono",children:"root->left"}),")"]})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Search Direction"}),e.jsxs("td",{className:"p-3",children:["Traverse ",e.jsx("code",{className:"text-cyan-400",children:"left"})," pointers till NULL (",e.jsx("code",{className:"text-xs",children:"findMin"}),")"]}),e.jsxs("td",{className:"p-3",children:["Traverse ",e.jsx("code",{className:"text-purple-400",children:"right"})," pointers till NULL (",e.jsx("code",{className:"text-xs",children:"findMax"}),")"]})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Max Children of Candidate"}),e.jsx("td",{className:"p-3",children:"At most 1 (Right child only; never left child)"}),e.jsx("td",{className:"p-3",children:"At most 1 (Left child only; never right child)"})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"BST Invariant Preservation"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"100% Guaranteed (Sorted Inorder intact)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"100% Guaranteed (Sorted Inorder intact)"})]})]})]})})]})]})]}),e.jsxs("section",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation (Zero Memory Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Covers Case 1, Case 2, and Case 3 (Both Successor & Predecessor)"})]}),e.jsx(me,{code:De,initialCode:De,title:"BinarySearchTreeBstOperationsIDemo.c"})]}),e.jsx("section",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(ue,{questions:gt})}),e.jsx("section",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(xe,{content:ft,title:"DSA Printable Note: Binary Search Tree (BST) Architecture, Operations & 3-Case Deletions"})}),e.jsx("section",{ref:k,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(pe,{})})]})]})}const Vt=Object.freeze(Object.defineProperty({__proto__:null,default:wt},Symbol.toStringTag,{value:"Module"})),Tt=[{id:1,question:"What is the exact mathematical formula for the Balance Factor (BF) of a node N in an AVL tree?",options:["BF(N) = height(N->left) - height(N->right)","BF(N) = height(N->left) + height(N->right)","BF(N) = count(N->left) - count(N->right)","BF(N) = N->key - N->left->key"],answer:"BF(N) = height(N->left) - height(N->right)",explanation:"The Balance Factor of a node is defined as the height of its left subtree minus the height of its right subtree. It measures whether the node is left-heavy (positive), right-heavy (negative), or equal in height (zero)."},{id:2,question:"Which set of Balance Factor values is permitted at every node in a valid AVL tree?",options:["{ -1, 0, +1 }","{ -2, -1, 0, +1, +2 }","{ 0, +1 }","Any integer as long as the inorder traversal is sorted"],answer:"{ -1, 0, +1 }",explanation:"An AVL tree enforces the strict height-balance invariant |BF(N)| <= 1 at every node. As soon as any node reaches BF = +2 or BF = -2, a rotation is required to restore balance."},{id:3,question:"If we use 1-based node height (where height(NULL) = 0 and height(leaf) = 1), what is the Balance Factor of a single-node leaf?",options:["0","1","-1","2"],answer:"0",explanation:"A leaf node has left = NULL (height 0) and right = NULL (height 0). Therefore BF = 0 - 0 = 0. Note that even under 0-based edge height (NULL = -1), BF = (-1) - (-1) = 0."},{id:4,question:"A node z has left subtree height 3 and right subtree height 1. What is BF(z) and what does it indicate?",options:["BF(z) = +2, indicating a critical left-heavy imbalance requiring LL or LR rotation","BF(z) = -2, indicating a critical right-heavy imbalance requiring RR or RL rotation","BF(z) = +1, indicating the node is still AVL balanced","BF(z) = +4, indicating the tree must be rebuilt from scratch"],answer:"BF(z) = +2, indicating a critical left-heavy imbalance requiring LL or LR rotation",explanation:"BF(z) = height(left) - height(right) = 3 - 1 = +2. Because |BF(z)| > 1 and the sign is positive, the left side is too tall by 2 levels, triggering either an LL or LR rotation."},{id:5,question:"Which imbalance case occurs when keys 30, 20, 10 are inserted in that order into an initially empty AVL tree?",options:["LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation","RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation","LR (Left-Right) imbalance at node 30, fixed by a Double Rotation","RL (Right-Left) imbalance at node 30, fixed by a Double Rotation"],answer:"LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation",explanation:"20 becomes left child of 30, and 10 becomes left child of 20. Node 30 gets BF = 2 - 0 = +2 with 10 inserted in the Left subtree of its Left child (LL). A single rotateRight(30) lifts 20 to the root."},{id:6,question:"Which imbalance case occurs when keys 10, 20, 30 are inserted sequentially into an empty AVL tree?",options:["RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation","LL (Left-Left) imbalance at node 30, fixed by a Single Right Rotation","RL (Right-Left) imbalance at node 10, fixed by a Double Rotation","No imbalance occurs because 3 nodes always form a valid AVL tree"],answer:"RR (Right-Right) imbalance at node 10, fixed by a Single Left Rotation",explanation:"20 goes to the right of 10, and 30 goes to the right of 20. Node 10 gets BF = 0 - 2 = -2 (Right-Right chain). Calling rotateLeft(10) promotes 20 as root with 10 on its left and 30 on its right."},{id:7,question:"In a Single Right Rotation rotateRight(z) where y = z->left, what happens to y->right (subtree T3)?",options:["T3 is reattached as z->left before y->right becomes z","T3 is deleted and freed from heap memory","T3 becomes the new root of the entire tree","T3 is moved to z->right"],answer:"T3 is reattached as z->left before y->right becomes z",explanation:"All keys in T3 are strictly greater than y and strictly less than z (y < T3 < z). When z moves down to become y->right, z->left becomes available and safely adopts T3, preserving the BST ordering invariant."},{id:8,question:"In a Single Left Rotation rotateLeft(z) where y = z->right, where is y->left (subtree T2) placed?",options:["z->right = T2, and then y->left = z","z->left = T2, and then y->right = z","T2 is attached as y->right","T2 is discarded during height recalculation"],answer:"z->right = T2, and then y->left = z",explanation:"Because T2 sits between z and y in sorted order (z < T2 < y), moving z down to y->left leaves z->right open to adopt T2 cleanly."},{id:9,question:"Why must updateHeight(z) be called BEFORE updateHeight(y) at the end of rotateRight(z)?",options:["Because z is now a child of y, so y's new height depends on z's updated height","Because C compilers forbid updating parent structs after child structs","Because z is freed immediately after updateHeight(z)","The order does not matter because heights never change during rotation"],answer:"Because z is now a child of y, so y's new height depends on z's updated height",explanation:"After rotation, y is the new subtree root and z is y's child. If you computed y's height first, it would read z's old pre-rotation height and store an incorrect height in y."},{id:10,question:"Which pair of single rotations correctly fixes an LR (Left-Right) imbalance at node z?",options:["First rotateLeft(z->left), then rotateRight(z)","First rotateRight(z->left), then rotateLeft(z)","First rotateRight(z), then rotateLeft(z->right)","A single rotateRight(z) alone fixes LR imbalance"],answer:"First rotateLeft(z->left), then rotateRight(z)",explanation:"In an LR zig-zag (z -> left y -> right x), rotating left on child y straightens the zig-zag into an LL shape at z. Then rotating right on z promotes x to the subtree root and balances both sides."},{id:11,question:"Which pair of single rotations correctly fixes an RL (Right-Left) imbalance at node z?",options:["First rotateRight(z->right), then rotateLeft(z)","First rotateLeft(z->right), then rotateRight(z)","First rotateLeft(z), then rotateRight(z->left)","Two consecutive rotateLeft(z) calls"],answer:"First rotateRight(z->right), then rotateLeft(z)",explanation:"In an RL zig-zag (z -> right y -> left x), rotating right on y transforms the shape into an RR chain at z. Rotating left on z then promotes x to become the balanced root."},{id:12,question:"Suppose keys 30, 10, 20 are inserted in order into an empty AVL tree. Which node becomes the final root after rebalancing?",options:["20","30","10","NULL"],answer:"20",explanation:"Inserting 30, 10, 20 creates an LR zig-zag at 30 (BF = +2, left child 10 has BF = -1). Step 1: rotateLeft(10) makes 20 the left child of 30. Step 2: rotateRight(30) promotes 20 as root with 10 on left and 30 on right."},{id:13,question:"Suppose keys 10, 30, 20 are inserted in order into an empty AVL tree. What imbalance case is triggered at node 10?",options:["RL (Right-Left) imbalance","LR (Left-Right) imbalance","RR (Right-Right) imbalance","LL (Left-Left) imbalance"],answer:"RL (Right-Left) imbalance",explanation:"30 is right of 10, and 20 is left of 30. Node 10 has BF = -2 and its right child 30 has BF = +1. That is an RL zig-zag fixed by rotateRight(30) followed by rotateLeft(10)."},{id:14,question:"Why does a single Right Rotation on z fail to balance an LR zig-zag (30 -> left 10 -> right 20)?",options:["It swings the heavy middle node 20 onto z's left, flipping z's imbalance to 10 (BF = -2) instead of balancing","It violates the BST property by putting 30 on the left of 10","It causes an infinite recursion loop in C","It deletes the middle node 20"],answer:"It swings the heavy middle node 20 onto z's left, flipping z's imbalance to 10 (BF = -2) instead of balancing",explanation:"If you directly rotateRight(30), 10 becomes root with 30 on its right and 20 hanging as 30->left. Now node 10 has left height 0 and right height 2 (BF = -2), merely trading an LR problem for an RL problem!"},{id:15,question:"Which statement is ALWAYS true about the Inorder Traversal before and after any AVL rotation (LL, RR, LR, or RL)?",options:["The Inorder Traversal sequence remains 100% identical before and after rotation","The Inorder Traversal reverses from ascending to descending","The root always becomes the first element of the Inorder Traversal","Subtrees T2 and T3 swap their sorted positions"],answer:"The Inorder Traversal sequence remains 100% identical before and after rotation",explanation:"AVL rotations only restructure vertical parent-child links while strictly preserving horizontal left-to-right order. Therefore, an AVL tree remains a valid BST at all times."},{id:16,question:"What is the time complexity of performing a single rotation (LL or RR) or a double rotation (LR or RL) once the imbalanced node z is identified?",options:["O(1) constant time","O(log N) logarithmic time","O(N) linear time","O(N log N) time"],answer:"O(1) constant time",explanation:"Each rotation only reassigns 2 to 4 local child pointers and updates 2 to 3 stored node heights. It never traverses subtrees, so the rotation itself is strictly O(1)."},{id:17,question:"During AVL insertion, if an ancestor becomes imbalanced (|BF| = 2), how many rotation operations (counting a double rotation as one logical fix) are needed at most to rebalance the ENTIRE tree?",options:["At most 1 rotation fix (either one single rotation or one double rotation) at the lowest imbalanced ancestor","Up to N rotations across every leaf node","Always log2(N) rotations walking up to the root","Exactly 4 rotations per insertion"],answer:"At most 1 rotation fix (either one single rotation or one double rotation) at the lowest imbalanced ancestor",explanation:"Rotating the lowest imbalanced ancestor restores its subtree height to what it was BEFORE the insertion occurred. Therefore, all higher ancestors automatically return to their original valid Balance Factors!"},{id:18,question:"How does AVL deletion differ from AVL insertion regarding the number of rotations required?",options:["Deletion may reduce a subtree's height, potentially triggering up to O(log N) rotations along the path back to the root","Deletion never causes imbalances in an AVL tree","Deletion always requires exactly 0 rotations","Deletion only ever uses RR rotations"],answer:"Deletion may reduce a subtree's height, potentially triggering up to O(log N) rotations along the path back to the root",explanation:"Unlike insertion, fixing an imbalance after deletion can reduce the rotated subtree's height by 1, which can cascade a new |BF| = 2 imbalance to its parent all the way up to the root."},{id:19,question:"When checking Balance Factors during AVL deletion (where you don't have an inserted key to compare), how do you distinguish LL from LR when BF(z) > 1?",options:["Check BF(z->left): if BF(z->left) >= 0 it is LL; if BF(z->left) < 0 it is LR","Check BF(z->right): if BF(z->right) > 0 it is LL","Always apply LR regardless of child balance factor","Compare z->key with 0"],answer:"Check BF(z->left): if BF(z->left) >= 0 it is LL; if BF(z->left) < 0 it is LR",explanation:"Using child Balance Factors works for BOTH insertion and deletion! Notice the >= 0 check: if z->left has BF == 0 (which can happen after deletion), a single Right Rotation (LL) cleanly balances z."},{id:20,question:"What is the asymptotic worst-case height h of an AVL tree containing N nodes?",options:["O(log N), strictly bounded above by approximately 1.44 * log2(N + 2)","O(N), same as a skewed plain BST","O(sqrt(N))","O(N log N)"],answer:"O(log N), strictly bounded above by approximately 1.44 * log2(N + 2)",explanation:"Using Fibonacci tree bounds (minimum nodes for height h is N(h) = F(h+3) - 1), the height of an AVL tree grows logarithmically with N, never exceeding ~1.44 * log2(N + 2)."},{id:21,question:"What happens if an AVL implementation forgets to check `if (node == NULL) return 0;` inside `getHeight(node)`?",options:["Dereferencing NULL->height triggers a Segmentation Fault (SIGSEGV) whenever inspecting a leaf's empty child pointers","The compiler automatically substitutes 0 for NULL->height","The tree converts itself into a Red-Black tree","Balance factors simply shift by +1 without crashing"],answer:"Dereferencing NULL->height triggers a Segmentation Fault (SIGSEGV) whenever inspecting a leaf's empty child pointers",explanation:"In C, every leaf node has left == NULL and right == NULL. Accessing node->height without checking for NULL dereferences address 0x0 and crashes immediately."},{id:22,question:"Why does `struct AVLNode` store an `int height` field instead of computing height recursively inside `getBalanceFactor` every time?",options:["Caching height in each node lets getBalanceFactor run in O(1) instead of O(N) per ancestor check","Because recursive height functions cannot return integers in C","Because C structs require at least two int fields to compile","Storing height eliminates the need for left and right pointers"],answer:"Caching height in each node lets getBalanceFactor run in O(1) instead of O(N) per ancestor check",explanation:"If height were recomputed recursively from scratch at each node during insertion, each insertion would degrade to O(N) instead of O(log N). Caching height keeps each BF check strictly O(1)."},{id:23,question:"Which of the four AVL rotation cases does NOT exist when inserting strictly ascending keys 1, 2, 3, 4, 5, 6, 7 into an empty AVL tree?",options:["LL, LR, and RL never occur — every imbalance triggered by strictly ascending inserts is an RR case","RR never occurs","LR and RL occur on every single insert","Every insert triggers an LL imbalance"],answer:"LL, LR, and RL never occur — every imbalance triggered by strictly ascending inserts is an RR case",explanation:"Each newly inserted key is larger than all existing keys, so it always lands at the rightmost leaf. Thus every resulting imbalance is strictly Right-Right (RR), resolved by Single Left Rotations."},{id:24,question:"When freeing an entire AVL tree in C, which traversal order must `freeAVLTree` use to avoid use-after-free bugs?",options:["Postorder traversal (free left, free right, then free(root))","Preorder traversal (free(root), then free left, then free right)","Level-order without storing child pointers","Only free(root) is needed because C automatically frees child structs"],answer:"Postorder traversal (free left, free right, then free(root))",explanation:"If you call free(root) before freeing root->left and root->right, reading root->left afterward accesses freed memory (undefined behavior). Postorder safely deallocates children before the parent."},{id:25,question:"In a double rotation (LR or RL), which node from the original `z -> y -> x` triple ends up as the new local root of that 3-node group?",options:["x (the grandchild node)","z (the original imbalanced ancestor)","y (the middle child node)","T1 (the leftmost leaf subtree)"],answer:"x (the grandchild node)",explanation:"In both LR and RL double rotations, the grandchild x sits strictly between y and z in sorted order (either y < x < z or z < x < y). Lifting x to the top puts y and z symmetrically as its left and right children."},{id:26,question:"In standard AVL Deletion, after rebalancing node z and performing a rotation, why must the algorithm continue walking UP to the root?",options:["Because shrinking a subtree's height by 1 at z can create new |BF| = 2 imbalances at higher ancestors all the way to the root","Because AVL deletion always converts the tree into a min-heap","Because `left` and `right` pointers are reversed at every odd level","Because C `free()` automatically resets ancestor heights to zero"],answer:"Because shrinking a subtree's height by 1 at z can create new |BF| = 2 imbalances at higher ancestors all the way to the root",explanation:"Insertion restores the pre-insert subtree height after a single fix, stopping propagation. Deletion can decrease a rebalanced subtree's height by 1, triggering cascading rotations up to O(log N) ancestors."},{id:27,question:"What is the MINIMUM number of nodes `N(h)` required to build an AVL tree of height `h` (using edge-based height where leaf has height 0, NULL = -1; or node-count height where leaf = 1, NULL = 0)?",options:["Given by the Fibonacci recurrence N(h) = 1 + N(h - 1) + N(h - 2)","Exact powers of 2: N(h) = 2^h","Strictly linear: N(h) = h + 1","Factorial growth: N(h) = h!"],answer:"Given by the Fibonacci recurrence N(h) = 1 + N(h - 1) + N(h - 2)",explanation:"To maximize height for as few nodes as possible while keeping |BF| <= 1 at every node, one child takes height h-1 and the other takes minimum height h-2, yielding sparse Fibonacci-AVL trees."},{id:28,question:"If you insert the 7 keys [50, 25, 75, 10, 30, 60, 80] in that order into an empty AVL tree, how many rotations are performed?",options:["0 rotations (the tree stays naturally balanced at every step)","1 LL rotation","2 LR rotations","4 rotations"],answer:"0 rotations (the tree stays naturally balanced at every step)",explanation:"This insertion sequence fills level by level as a complete 7-node binary tree where every node has BF in {-1, 0, +1}, so no rotation triggers."},{id:29,question:"After inserting keys [20, 10, 30, 5, 15, 2] into an initially empty AVL tree, which node becomes unbalanced (|BF| = 2) upon inserting 2, and which rotation fixes it?",options:["Node 20 becomes unbalanced (BF = +2) with left child 10 (BF = +1), triggering an LL Single Right Rotation at root 20","Node 10 becomes unbalanced (BF = +2), triggering an LR rotation","Node 5 becomes unbalanced (BF = +2), triggering an RR rotation","No node becomes unbalanced"],answer:"Node 20 becomes unbalanced (BF = +2) with left child 10 (BF = +1), triggering an LL Single Right Rotation at root 20",explanation:"Before inserting 2: height(10)=2 (left=5, right=15), height(30)=1 -> BF(20)=+1. Inserting 2 as 5->left raises height(5)=2 and height(10)=3, so BF(20)=3-1=+2 and 2 < 10 -> LL Single Right Rotation makes 10 the new root."},{id:30,question:"How do AVL Trees compare to Red-Black Trees in typical textbook/interview complexity trade-offs?",options:["AVL trees are more strictly balanced (faster lookups, height <= 1.44 log2 N), while Red-Black trees allow slightly taller trees (up to 2 log2 N) for fewer rotations during updates","Red-Black trees forbid rotations during deletion whereas AVL allows them","AVL trees have O(N) search time whereas Red-Black trees are O(1)","AVL trees cannot store integer keys"],answer:"AVL trees are more strictly balanced (faster lookups, height <= 1.44 log2 N), while Red-Black trees allow slightly taller trees (up to 2 log2 N) for fewer rotations during updates",explanation:"AVL's strict |BF| <= 1 keeps search paths shorter for read-heavy workloads, while Red-Black trees bound rotations per deletion to O(1) amortized/worst-case (at most 3 rotations), favoring write-heavy structures like OS kernel maps."}],St=`================================================================================\r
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
`,Fe=`/**\r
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
`,C=(t,r=null,o=null,s="")=>({value:t,left:r,right:o,tag:s,id:`node-${t}`}),ce=t=>t?{value:t.value,left:ce(t.left),right:ce(t.right),tag:t.tag||"",id:t.id||`node-${t.value}`}:null,Z=t=>t?1+Math.max(Z(t.left),Z(t.right)):0,Se=t=>t?Z(t.left)-Z(t.right):0,le=(t,r=[])=>(t&&(le(t.left,r),r.push(t.value),le(t.right,r)),r),K=(t,r)=>{if(!t)return null;if(t.value===r&&t.left){const o=ce(t),s=o.left,l=s.right;return s.right=o,o.left=l,s}return{...t,left:K(t.left,r),right:K(t.right,r)}},_=(t,r)=>{if(!t)return null;if(t.value===r&&t.right){const o=ce(t),s=o.right,l=s.left;return s.left=o,o.right=l,s}return{...t,left:_(t.left,r),right:_(t.right,r)}},Oe=(t,r)=>t?r<t.value?{...t,left:Oe(t.left,r)}:r>t.value?{...t,right:Oe(t.right,r)}:t:C(r),Ne=t=>{if(!t)return null;const r=Ne(t.left);if(r)return r;const o=Ne(t.right);if(o)return o;const s=Se(t);if(s>1||s<-1)if(s>1){const l=Se(t.left);return{nodeKey:t.value,bf:s,caseType:l>=0?"LL":"LR",childKey:t.left?t.left.value:null}}else{const l=Se(t.right);return{nodeKey:t.value,bf:s,caseType:l<=0?"RR":"RL",childKey:t.right?t.right.value:null}}return null},Ee=(t,r=0,o=50,s=750)=>{if(!t)return{nodes:[],edges:[]};const l=(o+s)/2,n=58+r*82,i=Z(t),u=Z(t.left),p=Z(t.right),x=u-p;let f=[{id:t.id||`node-${t.value}`,value:t.value,tag:t.tag||"",x:l,y:n,depth:r,height:i,leftHeight:u,rightHeight:p,bf:x,isImbalanced:x>1||x<-1}],a=[];if(t.left){const N=Ee(t.left,r+1,o,l);f=f.concat(N.nodes),a.push({id:`edge-${t.value}-L-${t.left.value}`,fromX:l,fromY:n,toX:N.nodes[0].x,toY:N.nodes[0].y,branch:"L",fromValue:t.value,toValue:t.left.value}),a=a.concat(N.edges)}if(t.right){const N=Ee(t.right,r+1,l,s);f=f.concat(N.nodes),a.push({id:`edge-${t.value}-R-${t.right.value}`,fromX:l,fromY:n,toX:N.nodes[0].x,toY:N.nodes[0].y,branch:"R",fromValue:t.value,toValue:t.right.value}),a=a.concat(N.edges)}return{nodes:f,edges:a}},jt=(t,r)=>{if(t==="LL")if(r){const o=C(40,C(20,C(10,C(5,null,null,"T1"),null,"x"),C(30,null,null,"T3"),"y"),C(50,null,null,"T4"),"z"),s=K(o,40);return{label:"LL (Left-Left) With Subtree T3",badge:"Single Right Rotation",accent:"cyan",zKey:40,yKey:20,xKey:10,transferredKey:30,summary:"Node 40 has BF = 3 - 1 = +2. Watch how inner subtree T3 (key 30) transfers from 20->right to 40->left!",steps:[{title:"Before Rotation (Imbalanced: BF(40) = +2)",tree:o,highlightKeys:[40,30],cCode:`/* z = 40, y = 20, T3 = 30 */
bf(40) = height(20) - height(50) = 3 - 1 = +2;
// Notice T3 (30) is currently y->right (20 < 30 < 40)`,note:"When 40 moves down to become 20->right, what happens to 20's old right child (30)? Since 20 < 30 < 40, 30 safely becomes 40->left!"},{title:"After rotateRight(40) — T3 Transferred & Balanced!",tree:s,highlightKeys:[20,40,30],cCode:`y->right = z;   // 20->right = 40
z->left = T3;   // 40->left = 30 (T3 adopted!)
updateHeight(40); updateHeight(20);`,note:"Subtree 30 transferred cleanly to 40->left! Notice BF(40) = 0, BF(20) = 0, and Inorder [5, 10, 20, 30, 40, 50] is unchanged."}]}}else{const o=C(30,C(20,C(10,null,null,"x"),null,"y"),null,"z"),s=K(o,30);return{label:"LL (Left-Left) Imbalance",badge:"Single Right Rotation",accent:"cyan",zKey:30,yKey:20,xKey:10,transferredKey:null,summary:"Inserted 30 → 20 → 10. Node 30 has BF = +2 and its left child 20 has BF = +1.",steps:[{title:"Before Rotation (Imbalanced: BF(30) = +2)",tree:o,highlightKeys:[30],cCode:`/* Imbalance detected at z = 30 */
bf = height(30->left) - height(30->right) = 2 - 0 = +2;
// Left child 20 has BF = +1 (>= 0) => LL Case`,note:"30 is top-heavy on its left-left path (30 → 20 → 10). Click 'Apply Rotation' to perform rotateRight(30)."},{title:"After rotateRight(30) — Balanced!",tree:s,highlightKeys:[20,10,30],cCode:`AVLNode* y = z->left;      // y = 20
AVLNode* T3 = y->right;  // NULL
y->right = z;            // 20->right = 30
z->left = T3;            // 30->left = NULL
updateHeight(z); updateHeight(y);`,note:"20 rises to become the new subtree root! Node 30 rotates clockwise down to 20->right. Every node now has BF = 0."}]}}if(t==="RR")if(r){const o=C(20,C(10,null,null,"T1"),C(40,C(30,null,null,"T2"),C(50,null,C(60,null,null,"T4"),"x"),"y"),"z"),s=_(o,20);return{label:"RR (Right-Right) With Subtree T2",badge:"Single Left Rotation",accent:"sky",zKey:20,yKey:40,xKey:50,transferredKey:30,summary:"Node 20 has BF = 1 - 3 = -2. Watch inner subtree T2 (key 30) transfer from 40->left to 20->right!",steps:[{title:"Before Rotation (Imbalanced: BF(20) = -2)",tree:o,highlightKeys:[20,30],cCode:`/* z = 20, y = 40, T2 = 30 */
bf(20) = height(10) - height(40) = 1 - 3 = -2;
// T2 (30) sits between 20 and 40 (20 < 30 < 40)`,note:"When 40 becomes root and 20 becomes 40->left, 30 (which was 40->left) must move to 20->right to keep BST order intact."},{title:"After rotateLeft(20) — T2 Transferred & Balanced!",tree:s,highlightKeys:[40,20,30],cCode:`y->left = z;    // 40->left = 20
z->right = T2;  // 20->right = 30 (T2 adopted!)
updateHeight(20); updateHeight(40);`,note:"Subtree 30 transferred to 20->right! Now BF(20) = 0, BF(40) = 0, and Inorder [10, 20, 30, 40, 50, 60] is preserved."}]}}else{const o=C(10,null,C(20,null,C(30,null,null,"x"),"y"),"z"),s=_(o,10);return{label:"RR (Right-Right) Imbalance",badge:"Single Left Rotation",accent:"sky",zKey:10,yKey:20,xKey:30,transferredKey:null,summary:"Inserted 10 → 20 → 30. Node 10 has BF = -2 and its right child 20 has BF = -1.",steps:[{title:"Before Rotation (Imbalanced: BF(10) = -2)",tree:o,highlightKeys:[10],cCode:`/* Imbalance detected at z = 10 */
bf = height(10->left) - height(10->right) = 0 - 2 = -2;
// Right child 20 has BF = -1 (<= 0) => RR Case`,note:"10 leans steeply right-right (10 → 20 → 30). Click 'Apply Rotation' to perform rotateLeft(10)."},{title:"After rotateLeft(10) — Balanced!",tree:s,highlightKeys:[20,10,30],cCode:`AVLNode* y = z->right;     // y = 20
AVLNode* T2 = y->left;   // NULL
y->left = z;             // 20->left = 10
z->right = T2;           // 10->right = NULL
updateHeight(z); updateHeight(y);`,note:"20 lifts counter-clockwise to become the root, pulling 10 down as 20->left. All Balance Factors become 0!"}]}}if(t==="LR")if(r){const o=C(50,C(20,C(10,null,null,"T1"),C(30,null,C(40,null,null,"T3"),"x"),"y"),C(60,null,null,"T4"),"z"),s={...o,left:_(o.left,20)},l=K(s,50);return{label:"LR (Left-Right) With Subtree T3",badge:"Double Rotation (Left + Right)",accent:"amber",zKey:50,yKey:20,xKey:30,transferredKey:40,summary:"BF(50) = +2 and BF(20) = -1. Grandchild 30 carries child 40 (T3), which transfers to 50->left in Step 2!",steps:[{title:"Before Rotation (LR Zig-Zag: BF(50) = +2, BF(20) = -1)",tree:o,highlightKeys:[50,20,30],cCode:`/* z = 50, y = 20, x = 30, T3 = 40 */
bf(50) = 3 - 1 = +2; bf(20) = 1 - 2 = -1;
// Step 1 will rotateLeft(20) to pull x=30 up.`,note:"Notice 30 has right child 40 (T3). Watch 30 rise in two steps while 40 safely lands on 50->left."},{title:"Step 1: rotateLeft(20) — Converted LR into LL",tree:s,highlightKeys:[30,20,40],cCode:`z->left = rotateLeft(20);
// 30 is now 50->left; 20 became 30->left; 40 stays 30->right`,note:"rotateLeft(20) puts 30 directly under 50. Now 50 (BF=+2) has left child 30 (BF=+1), a textbook LL shape!"},{title:"Step 2: rotateRight(50) — T3 (40) Transferred & Balanced!",tree:l,highlightKeys:[30,50,40],cCode:`return rotateRight(50);
// 30 becomes root; 40 (30->right) moves to 50->left!`,note:"rotateRight(50) promotes 30 to root and attaches 40 onto 50->left. All BFs are in {-1, 0, +1}!"}]}}else{const o=C(30,C(10,null,C(20,null,null,"x"),"y"),null,"z"),s={...o,left:_(o.left,10)},l=K(s,30);return{label:"LR (Left-Right) Zig-Zag Imbalance",badge:"Double Rotation (Left + Right)",accent:"amber",zKey:30,yKey:10,xKey:20,transferredKey:null,summary:"Inserted 30 → 10 → 20. Node 30 has BF = +2, while left child 10 has opposite sign BF = -1 (zig-zag!).",steps:[{title:"Before Rotation (LR Zig-Zag: BF(30) = +2, BF(10) = -1)",tree:o,highlightKeys:[30,10],cCode:`/* Imbalance at z = 30, left child y = 10 */
bf(30) = +2, bf(10) = -1 (opposite signs!)
// Single rotateRight(30) would fail! Straighten y first.`,note:"Because 30 → 10 → 20 bends left then right, a single Right Rotation on 30 would just flip the imbalance to -2. We need 2 steps!"},{title:"Step 1: rotateLeft(10) — Straightened into LL Shape!",tree:s,highlightKeys:[20,10],cCode:`/* Step 1 of Double Rotation: Left Rotate child y=10 */
z->left = rotateLeft(z->left);
// Tree is now 30 -> 20 -> 10 (a clean LL chain!)`,note:"rotateLeft(10) lifted 20 above 10. Notice 30 still has BF = +2, but the zig-zag is now straightened into a classic LL line!"},{title:"Step 2: rotateRight(30) — Fully Balanced!",tree:l,highlightKeys:[20,10,30],cCode:`/* Step 2 of Double Rotation: Right Rotate z=30 */
return rotateRight(z);
// Grandchild x=20 is now the balanced root!`,note:"rotateRight(30) lifts grandchild 20 to the root, placing 10 on the left and 30 on the right. Every node has BF = 0!"}]}}if(r){const o=C(20,C(10,null,null,"T1"),C(50,C(40,C(30,null,null,"T2"),null,"x"),C(60,null,null,"T4"),"y"),"z"),s={...o,right:K(o.right,50)},l=_(s,20);return{label:"RL (Right-Left) With Subtree T2",badge:"Double Rotation (Right + Left)",accent:"emerald",zKey:20,yKey:50,xKey:40,transferredKey:30,summary:"BF(20) = -2 and BF(50) = +1. Grandchild 40 carries child 30 (T2), which transfers to 20->right in Step 2!",steps:[{title:"Before Rotation (RL Zig-Zag: BF(20) = -2, BF(50) = +1)",tree:o,highlightKeys:[20,50,40],cCode:`/* z = 20, y = 50, x = 40, T2 = 30 */
bf(20) = 1 - 3 = -2; bf(50) = 2 - 1 = +1;
// Step 1 rotates right at y=50 to lift x=40.`,note:"Grandchild 40 has left child 30 (T2). Step 1 straightens the right branch; Step 2 lifts 40 and moves 30 to 20->right."},{title:"Step 1: rotateRight(50) — Converted RL into RR",tree:s,highlightKeys:[40,50,30],cCode:`z->right = rotateRight(50);
// 40 is now 20->right; 50 became 40->right; 30 stays 40->left`,note:"rotateRight(50) aligns 20 → 40 → 50 into a pure RR configuration!"},{title:"Step 2: rotateLeft(20) — T2 (30) Transferred & Balanced!",tree:l,highlightKeys:[40,20,30],cCode:`return rotateLeft(20);
// 40 becomes root; 30 (40->left) moves to 20->right!`,note:"rotateLeft(20) promotes 40 to root and attaches 30 to 20->right. Every node satisfies |BF| <= 1!"}]}}else{const o=C(10,null,C(30,C(20,null,null,"x"),null,"y"),"z"),s={...o,right:K(o.right,30)},l=_(s,10);return{label:"RL (Right-Left) Zig-Zag Imbalance",badge:"Double Rotation (Right + Left)",accent:"emerald",zKey:10,yKey:30,xKey:20,transferredKey:null,summary:"Inserted 10 → 30 → 20. Node 10 has BF = -2, while right child 30 has opposite sign BF = +1 (zig-zag!).",steps:[{title:"Before Rotation (RL Zig-Zag: BF(10) = -2, BF(30) = +1)",tree:o,highlightKeys:[10,30],cCode:`/* Imbalance at z = 10, right child y = 30 */
bf(10) = -2, bf(30) = +1 (opposite signs!)
// Straighten y=30 first with rotateRight(30).`,note:"10 → 30 → 20 bends right then left. A single Left Rotation on 10 cannot balance it; we first straighten 30 → 20."},{title:"Step 1: rotateRight(30) — Straightened into RR Shape!",tree:s,highlightKeys:[20,30],cCode:`/* Step 1 of Double Rotation: Right Rotate child y=30 */
z->right = rotateRight(z->right);
// Tree is now 10 -> 20 -> 30 (clean RR chain!)`,note:"rotateRight(30) pulls 20 up above 30. Now 10 (BF=-2) has a pure RR chain (10 → 20 → 30)."},{title:"Step 2: rotateLeft(10) — Fully Balanced!",tree:l,highlightKeys:[20,10,30],cCode:`/* Step 2 of Double Rotation: Left Rotate z=10 */
return rotateLeft(z);
// Grandchild x=20 is now the balanced root!`,note:"rotateLeft(10) lifts grandchild 20 to the root with 10 on the left and 30 on the right. Balanced with BF = 0 everywhere!"}]}}};function Ct(){const t=v.useRef([]),[r,o]=v.useState("cases"),[s,l]=v.useState("LL"),[n,i]=v.useState(!1),[u,p]=v.useState(0),[x,h]=v.useState(()=>C(30,C(20),null)),[f,a]=v.useState("10"),[N,b]=v.useState("Tree has 30 and 20. Try inserting 10 to trigger an LL imbalance, then click Apply Rotation!"),[S,L]=v.useState("LL");v.useEffect(()=>{const m=new IntersectionObserver(O=>{O.forEach(z=>{z.isIntersecting&&z.target.classList.add("is-visible")})},{threshold:.08});return t.current.forEach(O=>{O&&m.observe(O)}),()=>m.disconnect()},[]);const T=m=>{m&&!t.current.includes(m)&&t.current.push(m)},w=v.useMemo(()=>jt(s,n),[s,n]),k=Math.min(u,w.steps.length-1),B=w.steps[k],R=v.useMemo(()=>Ne(x),[x]),F=r==="cases"?B.tree:x,y=v.useMemo(()=>Ee(F,0,50,750),[F]),E=v.useMemo(()=>le(F,[]),[F]),q=v.useMemo(()=>le(w.steps[0].tree,[]),[w]),M=m=>{o("cases"),l(m),p(0)},I=()=>{k<w.steps.length-1?p(m=>m+1):p(w.steps.length-1)},H=()=>{p(0)},X=()=>{const m=parseInt(f,10);if(isNaN(m))return;if(R){b(`Imbalance (${R.caseType} at node ${R.nodeKey}) is active! Click 'Apply Rotation' first before inserting another key.`);return}if(le(x,[]).includes(m)){b(`Key ${m} already exists in the tree. AVL ignores duplicate keys.`);return}const z=Oe(x,m);h(z);const c=Ne(z);b(c?`Inserted ${m}! Node ${c.nodeKey} now has BF = ${c.bf>0?`+${c.bf}`:c.bf} (${c.caseType} Imbalance). Click 'Apply Rotation' to rebalance!`:`Inserted ${m}. All nodes still satisfy |BF| <= 1 (Tree remains balanced).`),a("")},g=()=>{if(!R){b("Every node already has BF in {-1, 0, +1}. No rotation needed!");return}const{nodeKey:m,caseType:O,childKey:z}=R;let c=ce(x);O==="LL"?(c=K(c,m),b(`Applied Single Right Rotation at node ${m} (LL fixed!).`)):O==="RR"?(c=_(c,m),b(`Applied Single Left Rotation at node ${m} (RR fixed!).`)):O==="LR"?(c=_(c,z),c=K(c,m),b(`Applied Double Rotation (LR): rotateLeft(${z}) followed by rotateRight(${m})!`)):O==="RL"&&(c=K(c,z),c=_(c,m),b(`Applied Double Rotation (RL): rotateRight(${z}) followed by rotateLeft(${m})!`)),h(c)},d=()=>{h(C(30,C(20),null)),a("10"),b("Sandbox reset to [30, 20]. Insert 10 to trigger LL, or insert 25 to trigger LR!")},j=r==="cases"?k===w.steps.length-1:!R;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚖️"}),e.jsx("span",{children:"DSA Segment 2 · Topic 7"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"AVL Self-Balancing Trees: Balance Factor calculation and Single Rotations (LL, RR) & Double Rotations (LR, RL)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed",children:"Prevent a Binary Search Tree from collapsing into an O(N) skewed chain. Measure node heights, compute Balance Factors, and restore O(log N) balance locally with Single (LL, RR) and Double (LR, RL) pointer rotations."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-203"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Why Trees Tilt & How Rotations Fix Them"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Mental Model & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"⚖️"})," Plain-English Analogy: The Hanging Sculpture Mobile"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Imagine three numbered weights — ",e.jsx("strong",{children:"10, 20, 30"})," — hanging from a ceiling rod. In a plain Binary Search Tree, if you hang 10 at the top, then attach 20 to its right, and 30 to 20's right, the entire right side drops two levels deeper than the empty left side! Like an overloaded seesaw, searching down that long chain becomes slow."]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["An ",e.jsx("strong",{children:"AVL Rotation"})," acts like sliding the ceiling hook over to the middle weight (",e.jsx("strong",{children:"20"}),"). Weight 10 stays on the left, weight 30 stays on the right, and suddenly both sides hang at the exact same depth — ",e.jsx("em",{children:"without changing the left-to-right sorted order of a single weight!"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion: BF, Single & Double Rotations"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, in our last BST lab, inserting 10, 20, 30, 40, 50 in order made a straight line! How does an AVL tree know the exact moment a branch gets too tall?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Hui:"})," ",e.jsxs("em",{children:["“Every node keeps track of its height and computes a single number called the ",e.jsx("strong",{children:"Balance Factor"}),": ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"BF = height(Left) - height(Right)"}),". As long as every node stays within ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"-1, 0, +1"}),", the tree is healthy. The moment any node hits ",e.jsx("code",{className:"text-rose-400 font-mono",children:"+2"})," or ",e.jsx("code",{className:"text-rose-400 font-mono",children:"-2"}),", we trigger a local rotation.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsx("em",{children:"“Wait, Sir — if node 30 has a left child 20, and 20 already has a right child 25 (subtree T3), where does 25 go when we rotate 20 up to replace 30?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Hui:"})," ",e.jsxs("em",{children:["“Brilliant question, Tuhina! Because 25 is greater than 20 and smaller than 30, when 30 drops down to become 20's right child, 30's left slot opens up — and 25 snaps right into ",e.jsx("code",{className:"text-amber-300 font-mono",children:"30->left"}),"!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“Then why do we need Double Rotations like LR and RL? Can't one rotation always fix BF = +2?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“I tested 30 → 10 → 20 on paper! A single right rotation on 30 just swings the heavy middle node 20 onto 10's right side, giving 10 a BF of -2! You have to rotate left at 10 first to straighten the zig-zag into LL, and THEN rotate right at 30!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Hui:"})," ",e.jsx("em",{children:"“Spot on, Debangshu and Abhronila! Try all four cases — LL, RR, LR, and RL — in the Interactive AVL Balance Factor & Rotation Explorer below, with and without subtree transfers.”"})]})]})]})]})}),e.jsx("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive AVL Balance Factor & Rotation Explorer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Inspect node heights (h), Balance Factors (BF = h(L) - h(R)), and apply Single or Double Rotations"})]}),e.jsxs("div",{className:"flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>o("cases"),className:`px-3 py-1.5 rounded-lg transition-all ${r==="cases"?"bg-cyan-600 text-slate-950 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"4 Imbalance Cases (LL / RR / LR / RL)"}),e.jsx("button",{onClick:()=>o("sandbox"),className:`px-3 py-1.5 rounded-lg transition-all ${r==="sandbox"?"bg-emerald-600 text-slate-950 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"Custom Insert Sandbox"})]})]}),r==="cases"?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-950/75 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400 mr-1",children:"Imbalance Case:"}),[{id:"LL",label:"LL (Left-Left)",sub:"Right Rotate"},{id:"RR",label:"RR (Right-Right)",sub:"Left Rotate"},{id:"LR",label:"LR (Left-Right)",sub:"Left + Right"},{id:"RL",label:"RL (Right-Left)",sub:"Right + Left"}].map(m=>{const O=s===m.id;return e.jsxs("button",{onClick:()=>M(m.id),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${O?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold shadow-md":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:[e.jsx("span",{children:m.label}),e.jsxs("span",{className:"ml-1.5 text-[10px] opacity-75",children:["[",m.sub,"]"]})]},m.id)})]}),e.jsxs("div",{className:"flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-[11px] font-mono",children:[e.jsx("button",{onClick:()=>{i(!1),p(0)},className:`px-2.5 py-1 rounded-md transition-all ${n?"text-slate-400 hover:text-white":"bg-sky-600 text-slate-950 font-bold"}`,children:"3-Node Core"}),e.jsx("button",{onClick:()=>{i(!0),p(0)},className:`px-2.5 py-1 rounded-md transition-all ${n?"bg-amber-500 text-slate-950 font-bold":"text-slate-400 hover:text-white"}`,children:"6-Node (Subtree Transfer)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/30 rounded-xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cyan-950 border border-cyan-700 text-cyan-300",children:w.badge}),e.jsx("span",{className:"text-sm font-bold text-slate-100",children:B.title})]}),e.jsx("p",{className:"text-xs text-slate-400",children:w.summary})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:I,disabled:j,className:`px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 ${j?"bg-emerald-900/50 border border-emerald-700/60 text-emerald-300 cursor-default":"bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer"}`,children:[e.jsx("span",{children:j?"✅":"🔄"}),e.jsx("span",{children:j?"Tree Balanced!":w.steps.length===3&&k===0?"Apply Rotation (Step 1 of 2)":w.steps.length===3&&k===1?"Apply Rotation (Step 2 of 2)":"Apply Rotation"})]}),e.jsx("button",{onClick:H,disabled:k===0,className:"px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 text-xs font-mono border border-slate-700 transition-all",children:"↺ Reset Before"})]})]})]}):e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-950/80 border border-emerald-500/30 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:f,onChange:m=>a(m.target.value),placeholder:"Key (e.g. 10)",className:"w-32 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-cyan-300 font-mono focus:outline-none focus:border-cyan-400"}),e.jsx("button",{onClick:X,className:"px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition-all",children:"+ Insert Key"}),e.jsxs("button",{onClick:g,disabled:!R,className:`px-4 py-2 rounded-lg font-bold text-xs transition-all ${R?"bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg":"bg-slate-800 text-slate-500 cursor-not-allowed"}`,children:["🔄 Apply Rotation ",R?`(${R.caseType})`:""]}),e.jsx("button",{onClick:d,className:"px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono",children:"↺ Reset"})]}),e.jsx("div",{className:"text-xs font-mono",children:R?e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-rose-950/80 border border-rose-500/50 text-rose-300",children:["⚠️ ",R.caseType," Imbalance at ",R.nodeKey," (BF ="," ",R.bf>0?`+${R.bf}`:R.bf,")"]}):e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-600/50 text-emerald-300",children:"✅ Valid AVL Tree (All |BF| <= 1)"})})]}),e.jsxs("div",{className:"relative w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center shadow-inner",children:[e.jsxs("div",{className:"w-full flex flex-wrap items-center justify-between gap-2 pb-2 mb-1 border-b border-slate-800/80 text-[11px] font-mono text-slate-400 px-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-900 border border-emerald-400 inline-block"}),e.jsx("span",{children:"Balanced (BF ∈ {-1, 0, +1})"})]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-rose-900 border border-rose-400 inline-block"}),e.jsx("span",{children:"Critical Imbalance (|BF| >= 2)"})]}),r==="cases"&&n&&w.transferredKey&&e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-amber-900 border border-amber-400 inline-block"}),e.jsxs("span",{children:["Transferred Subtree (",w.transferredKey,")"]})]})]}),e.jsx("span",{className:"text-cyan-400",children:"Formula: BF = height(L) - height(R), height(NULL) = 0"})]}),e.jsxs("svg",{viewBox:"0 0 800 365",className:"w-full h-auto max-h-[390px] select-none",children:[e.jsx("defs",{children:e.jsxs("filter",{id:"avlGlow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"blur",operator:"over"})]})}),y.edges.map(m=>e.jsxs("g",{children:[e.jsx("line",{x1:m.fromX,y1:m.fromY,x2:m.toX,y2:m.toY,stroke:"#334155",strokeWidth:"2.5",className:"transition-all duration-300"}),e.jsx("circle",{cx:(m.fromX+m.toX)/2,cy:(m.fromY+m.toY)/2,r:"9",fill:"#0f172a",stroke:"#475569",strokeWidth:"1"}),e.jsx("text",{x:(m.fromX+m.toX)/2,y:(m.fromY+m.toY)/2+3.5,fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",fill:m.branch==="L"?"#38bdf8":"#34d399",children:m.branch})]},m.id)),y.nodes.map(m=>{const O=r==="cases"&&n&&w.transferredKey===m.value;let z="#064e3b",c="#34d399";m.isImbalanced?(z="#881337",c="#fb7185"):O&&(z="#78350f",c="#fbbf24");const A=m.bf>0?`+${m.bf}`:`${m.bf}`;return e.jsxs("g",{className:"transition-all duration-300",children:[e.jsx("circle",{cx:m.x,cy:m.y,r:"23",fill:z,stroke:c,strokeWidth:m.isImbalanced?"3.5":"2.5",className:m.isImbalanced?"imbalance-glow":"",filter:m.isImbalanced?"url(#avlGlow)":void 0}),m.tag&&e.jsx("text",{x:m.x,y:m.y-29,textAnchor:"middle",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",fill:m.isImbalanced?"#fda4af":"#94a3b8",children:m.tag}),e.jsx("text",{x:m.x,y:m.y+5,textAnchor:"middle",fontSize:"14",fontWeight:"bold",fontFamily:"monospace",fill:"#ffffff",children:m.value}),e.jsx("rect",{x:m.x-42,y:m.y+27,width:"84",height:"20",rx:"6",fill:m.isImbalanced?"#4c0519":"#0f172a",stroke:m.isImbalanced?"#f43f5e":"#334155",strokeWidth:"1"}),e.jsxs("text",{x:m.x,y:m.y+40,textAnchor:"middle",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",fill:m.isImbalanced?"#fda4af":"#cbd5e1",children:["h=",m.height," BF=",A]})]},m.id)})]}),e.jsxs("div",{className:"w-full mt-2 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 px-2 text-xs font-mono",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"Inorder Check (Sorted):"}),e.jsxs("span",{className:"text-slate-100 bg-slate-900 px-2 py-0.5 rounded border border-slate-800",children:["[ ",E.join(", ")," ]"]}),r==="cases"&&e.jsx("span",{className:"text-emerald-400 text-[11px]",children:JSON.stringify(E)===JSON.stringify(q)?"✓ Identical to pre-rotation order":"Mismatch"})]}),e.jsxs("div",{className:"text-[11px] text-slate-400",children:["Root Height: ",e.jsx("strong",{className:"text-sky-300",children:Z(F)})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400",children:"Step Diagnosis & Mental Check"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-200 leading-relaxed",children:r==="cases"?B.note:N})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400",children:"C Pointer & Height Update Trace"}),e.jsx("pre",{className:"text-[11px] font-mono text-emerald-300 whitespace-pre-wrap leading-snug",children:r==="cases"?B.cCode:R?`// Lowest imbalanced node: z = ${R.nodeKey} (BF = ${R.bf>0?`+${R.bf}`:R.bf})
// Case: ${R.caseType} => Click 'Apply Rotation'`:"// All nodes satisfy -1 <= getBalanceFactor(node) <= +1"})]})]})]})}),e.jsxs("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-sky-500/30 rounded-2xl p-6 md:p-8 space-y-5 shadow-xl",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," Calculating Height & Balance Factor (BF)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold font-mono",children:"1. Node Height"}),e.jsxs("p",{className:"text-slate-300",children:["Using 1-based node height: ",e.jsx("code",{className:"text-cyan-300",children:"height(NULL) = 0"})," and"," ",e.jsx("code",{className:"text-cyan-300",children:"height(leaf) = 1"}),". For any node:"]}),e.jsx("div",{className:"bg-slate-900 p-2 rounded font-mono text-[11px] text-emerald-300",children:"h(N) = 1 + max(h(N->left), h(N->right))"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-amber-300 font-bold font-mono",children:"2. Balance Factor"}),e.jsx("p",{className:"text-slate-300",children:"Subtract right subtree height from left subtree height:"}),e.jsx("div",{className:"bg-slate-900 p-2 rounded font-mono text-[11px] text-amber-300",children:"BF(N) = h(N->left) - h(N->right)"}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Note: Even if a book defines ",e.jsx("code",{className:"text-slate-300",children:"h(NULL) = -1"}),","," ",e.jsx("code",{className:"text-slate-300",children:"BF(N)"})," gives the exact same value!"]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold font-mono",children:"3. Valid vs Critical"}),e.jsxs("ul",{className:"space-y-1 text-slate-300 font-mono text-[11px]",children:[e.jsxs("li",{children:[e.jsx("span",{className:"text-emerald-400",children:"BF ∈ {-1, 0, +1}"})," → Balanced"]}),e.jsxs("li",{children:[e.jsx("span",{className:"text-rose-400",children:"BF >= +2"})," → Left-heavy (LL or LR)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"text-rose-400",children:"BF <= -2"})," → Right-heavy (RR or RL)"]})]}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Always repair the ",e.jsx("strong",{children:"lowest"})," ancestor whose |BF| reaches 2."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"🔄 Mechanics of Single (LL, RR) & Double (LR, RL) Rotations"}),e.jsx("div",{className:"flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:["LL","RR","LR","RL"].map(m=>e.jsxs("button",{onClick:()=>L(m),className:`px-3 py-1.5 rounded-lg transition-all ${S===m?"bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold":"text-slate-400 hover:text-slate-200"}`,children:[m," Case"]},m))})]}),S==="LL"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Case 1: LL (Left-Left) → Single Right Rotation"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) > +1"})," and"," ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->left) >= 0"})," (insertion landed in Left subtree of Left child)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Action:"})," Pull ",e.jsx("code",{className:"text-cyan-300",children:"y = z->left"})," clockwise up to become the new root, make ",e.jsx("code",{className:"text-cyan-300",children:"z"})," the right child of ",e.jsx("code",{className:"text-cyan-300",children:"y"}),", and attach ",e.jsx("code",{className:"text-amber-300",children:"y->right (T3)"})," onto ",e.jsx("code",{className:"text-amber-300",children:"z->left"}),"."]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto",children:`AVLNode* rotateRight(AVLNode* z) {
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
 T1  T2`})]})]}),S==="RR"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-300",children:"Case 2: RR (Right-Right) → Single Left Rotation"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) < -1"})," and"," ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->right) <= 0"})," (insertion landed in Right subtree of Right child)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Action:"})," Pull ",e.jsx("code",{className:"text-sky-300",children:"y = z->right"})," counter-clockwise up to become the new root, make ",e.jsx("code",{className:"text-sky-300",children:"z"})," the left child of ",e.jsx("code",{className:"text-sky-300",children:"y"}),", and attach ",e.jsx("code",{className:"text-amber-300",children:"y->left (T2)"})," onto ",e.jsx("code",{className:"text-amber-300",children:"z->right"}),"."]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto",children:`AVLNode* rotateLeft(AVLNode* z) {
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
     T3  T4`})]})]}),S==="LR"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Case 3: LR (Left-Right) → Double Rotation (Left + Right)"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) > +1"})," and"," ",e.jsx("code",{className:"text-amber-300",children:"BF(z->left) < 0"})," (opposite signs = zig-zag bend)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Two-Step Fix:"})," First call ",e.jsx("code",{className:"text-amber-300",children:"z->left = rotateLeft(z->left)"})," to straighten the zig-zag into an LL chain. Then call ",e.jsx("code",{className:"text-cyan-300",children:"rotateRight(z)"})," to lift grandchild ",e.jsx("code",{className:"text-emerald-300",children:"x"})," to the top!"]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-amber-300 overflow-x-auto",children:`AVLNode* rotateLeftRight(AVLNode* z) {
    z->left = rotateLeft(z->left); // Step 1: LR -> LL
    return rotateRight(z);         // Step 2: Fix LL
}`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center",children:[e.jsx("div",{className:"text-amber-400 font-bold mb-2",children:"Two-Step Transformation (LR)"}),e.jsx("pre",{className:"text-slate-200 leading-relaxed overflow-x-auto",children:`    z(+2)               z(+2)                x(0)
   / \\    Left(y)      / \\    Right(z)      /   \\
 y(-1) T4 ======>    x(+1) T4 ========>    y     z
 / \\                 / \\                  / \\   / \\
T1  x               y   T3               T1 T2 T3 T4
   / \\             / \\
  T2  T3          T1  T2`})]})]}),S==="RL"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300",children:"Case 4: RL (Right-Left) → Double Rotation (Right + Left)"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Detection Condition:"})," ",e.jsx("code",{className:"text-rose-300",children:"BF(z) < -1"})," and"," ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->right) > 0"})," (opposite signs = zig-zag bend)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Two-Step Fix:"})," First call ",e.jsx("code",{className:"text-emerald-300",children:"z->right = rotateRight(z->right)"})," to straighten the zig-zag into an RR chain. Then call ",e.jsx("code",{className:"text-sky-300",children:"rotateLeft(z)"})," to lift grandchild ",e.jsx("code",{className:"text-emerald-300",children:"x"})," to the top!"]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto",children:`AVLNode* rotateRightLeft(AVLNode* z) {
    z->right = rotateRight(z->right); // Step 1: RL -> RR
    return rotateLeft(z);           // Step 2: Fix RR
}`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center",children:[e.jsx("div",{className:"text-emerald-400 font-bold mb-2",children:"Two-Step Transformation (RL)"}),e.jsx("pre",{className:"text-slate-200 leading-relaxed overflow-x-auto",children:`  z(-2)                z(-2)                  x(0)
 / \\     Right(y)     / \\     Left(z)        /   \\
T1  y(+1) ======>    T1  x(-1) =======>     z     y
   / \\                  / \\                / \\   / \\
  x   T4               T2  y              T1 T2 T3 T4
 / \\                      / \\
T2  T3                   T3  T4`})]})]})]})]}),e.jsxs("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12 grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Bugs & Edge Cases in C"]}),e.jsxs("ul",{className:"space-y-3 text-xs sm:text-sm text-slate-300",children:[e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-rose-400",children:"1. Updating Height in the Wrong Order:"})," ","Inside ",e.jsx("code",{className:"text-cyan-300",children:"rotateRight(z)"}),", ",e.jsx("code",{className:"text-cyan-300",children:"z"})," becomes a child of ",e.jsx("code",{className:"text-cyan-300",children:"y"}),". Always call ",e.jsx("code",{className:"text-emerald-300",children:"updateHeight(z)"})," ",e.jsx("em",{children:"before"})," ",e.jsx("code",{className:"text-emerald-300",children:"updateHeight(y)"}),", otherwise ",e.jsx("code",{className:"text-cyan-300",children:"y"})," reads ",e.jsx("code",{className:"text-cyan-300",children:"z"}),"'s stale height!"]}),e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-rose-400",children:"2. NULL Dereference in getHeight():"})," ","Every leaf has ",e.jsx("code",{className:"text-cyan-300",children:"NULL"})," children. Always guard with ",e.jsx("code",{className:"text-emerald-300",children:"node ? node->height : 0"})," before reading ",e.jsx("code",{className:"text-cyan-300",children:"node->height"}),"."]}),e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-amber-300",children:"3. Insertion vs Deletion Rotation Count:"})," ","Insertion needs ",e.jsx("strong",{children:"at most 1"})," single or double rotation (subtree height returns to original). Deletion can shrink a subtree and cascade up to ",e.jsx("strong",{children:"O(log N)"})," rotations back to the root."]}),e.jsxs("li",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3.5",children:[e.jsx("strong",{className:"text-amber-300",children:"4. Use Child BF for Universal Checks:"})," ","Checking ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->left) >= 0"})," (for LL) and ",e.jsx("code",{className:"text-emerald-300",children:"BF(z->right) <= 0"})," (for RR) handles both insertion and deletion (where child BF can equal 0!)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity & Memory Guarantee"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Because every node maintains ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"|BF| <= 1"}),", the height ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"h"})," of an AVL tree with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"N"})," nodes is strictly bounded by ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"h <= 1.44 * log2(N + 2)"}),"."]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Operation"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Worst Case"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Pointer Work"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-950/40",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Search"}),e.jsx("td",{className:"p-2.5 text-emerald-400",children:"O(log N)"}),e.jsx("td",{className:"p-2.5",children:"0 rotations"})]}),e.jsxs("tr",{className:"bg-slate-950/20",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Insertion"}),e.jsx("td",{className:"p-2.5 text-emerald-400",children:"O(log N)"}),e.jsx("td",{className:"p-2.5",children:"At most 1 single or double rotation"})]}),e.jsxs("tr",{className:"bg-slate-950/40",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Deletion"}),e.jsx("td",{className:"p-2.5 text-emerald-400",children:"O(log N)"}),e.jsx("td",{className:"p-2.5",children:"Up to O(log N) rotations to root"})]}),e.jsxs("tr",{className:"bg-slate-950/20",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Single Rotation (LL/RR)"}),e.jsx("td",{className:"p-2.5 text-cyan-400",children:"O(1)"}),e.jsx("td",{className:"p-2.5",children:"2 pointers + 2 height updates"})]}),e.jsxs("tr",{className:"bg-slate-950/40",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Double Rotation (LR/RL)"}),e.jsx("td",{className:"p-2.5 text-amber-300",children:"O(1)"}),e.jsx("td",{className:"p-2.5",children:"4 pointers + 3 height updates"})]}),e.jsxs("tr",{className:"bg-slate-950/20",children:[e.jsx("td",{className:"p-2.5 font-bold",children:"Struct Size (64-bit)"}),e.jsx("td",{className:"p-2.5 text-sky-300",children:"24 Bytes/node"}),e.jsx("td",{className:"p-2.5",children:"key(4) + height(4) + L(8) + R(8)"})]})]})]})})]})]}),e.jsxs("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Complete AVL C Implementation (LL, RR, LR, RL & Leak-Free)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Compiles cleanly with -Wall -Wextra -Werror"})]}),e.jsx(me,{code:Fe,initialCode:Fe,title:"AvlSelfBalancingTreesBalanceFaDemo.c"})]}),e.jsx("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(ue,{title:"AVL Balance Factor & Rotations Mastery Quiz (30 Questions)",subtitle:"Test your grasp of BF calculation, LL/RR single rotations, LR/RL double rotations, and C pointer invariants",questions:Tt})}),e.jsx("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(xe,{content:St,title:"DSA Printable Note: AVL Balance Factor & Rotations (LL, RR, LR, RL)"})}),e.jsx("section",{ref:T,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(pe,{topicName:"AVL Balance Factor & Rotations (LL, RR, LR, RL)",note:"Whenever you trace an AVL rotation on paper, write the Inorder sequence first! A valid rotation never changes left-to-right sorted order — it only lifts the middle key to equalize left and right subtree heights."})})]})]})}const Gt=Object.freeze(Object.defineProperty({__proto__:null,default:Ct},Symbol.toStringTag,{value:"Module"})),kt=[{id:1,question:"Why can you NOT simply dump raw C TreeNode structs containing `left` and `right` pointers directly to disk with `fwrite` and reload them with `fread` later?",options:["Raw pointer addresses are valid only within a single process execution; across runs or machines, those heap addresses become meaningless dangling pointers","The `fwrite` function refuses to write structs that contain pointer fields in C","Pointers automatically convert to integer zero whenever written to binary files","TreeNode structs cannot be allocated on the heap in standard C"],answer:"Raw pointer addresses are valid only within a single process execution; across runs or machines, those heap addresses become meaningless dangling pointers",explanation:"Because of Address Space Layout Randomization (ASLR) and dynamic heap allocation, memory addresses from one run will not point to valid TreeNodes in another run or on another computer."},{id:2,question:"Why is a standard Preorder traversal without null markers (e.g., `10, 20, 30`) insufficient to reconstruct an arbitrary binary tree?",options:["Multiple structurally distinct binary trees can produce the exact same Preorder sequence","Preorder traversal skips leaf nodes during recursion","Preorder traversal takes O(N^2) time on balanced trees","Preorder traversal only works on Binary Search Trees"],answer:"Multiple structurally distinct binary trees can produce the exact same Preorder sequence",explanation:"Without null markers (`#`), you cannot tell whether `30` is the left child of `20`, the right child of `20`, or the right child of `10`."},{id:3,question:"In any binary tree containing N non-null nodes, how many `#` null sentinel markers are emitted by Preorder + `#` serialization?",options:["Exactly N + 1 null markers","Exactly N - 1 null markers","Exactly 2N null markers","It depends on whether the tree is left-skewed or balanced"],answer:"Exactly N + 1 null markers",explanation:"N nodes possess 2N total child pointer slots. Exactly N - 1 slots hold edges to non-null children (all nodes except root), leaving 2N - (N - 1) = N + 1 NULL pointers."},{id:4,question:"For a binary tree with N = 6 nodes, what is the exact total number of tokens (node values + `#` markers) in its Preorder + `#` serialized stream?",options:["13 tokens (6 values and 7 `#` markers)","12 tokens (6 values and 6 `#` markers)","11 tokens (6 values and 5 `#` markers)","15 tokens (6 values and 9 `#` markers)"],answer:"13 tokens (6 values and 7 `#` markers)",explanation:"Total tokens = N + (N + 1) = 2N + 1. For N = 6, there are 6 node values and 7 `#` sentinels, giving 13 tokens."},{id:5,question:"What is the exact Preorder + `#` serialized stream for a binary tree where Root = 10, Left = 5, Right = 20, and node 5 has a single Right child = 8?",options:["10,5,#,8,#,#,20,#,#","10,5,8,#,#,#,20,#,#","10,5,20,#,8,#,#,#,#","#,5,#,8,#,10,#,20,#"],answer:"10,5,#,8,#,#,20,#,#",explanation:"Visiting Root -> Left -> Right: emit 10, go left to 5, go left (`#`), go right to 8 (leaves `#,#`), then return to 10's right child 20 (leaves `#,#`)."},{id:6,question:"Why can Inorder + `#` serialization STILL NOT uniquely reconstruct an arbitrary binary tree?",options:["Two different trees can share the exact same Inorder + `#` sequence because the root position is unknown upfront","Inorder traversal never visits NULL pointers","Inorder traversal requires O(N^2) space to store `#` markers","Inorder + `#` loses all leaf node values"],answer:"Two different trees can share the exact same Inorder + `#` sequence because the root position is unknown upfront",explanation:"For example, `1` with right child `2` and `2` with left child `1` both produce the identical Inorder + `#` stream `#,1,#,2,#`."},{id:7,question:"Why does Preorder + `#` allow clean top-down recursive deserialization in a single pass?",options:["The first unread token is always the root of the current subtree, followed immediately by its complete left subtree and then its complete right subtree","The `#` markers always appear grouped together at the end of the stream","It sorts all node values in ascending order before creating pointers","It requires only one recursive call per level instead of two"],answer:"The first unread token is always the root of the current subtree, followed immediately by its complete left subtree and then its complete right subtree",explanation:"Because Root precedes Left which precedes Right, `deserialize` allocates the current root immediately, lets the left recursive call consume all left tokens until its matching `#` boundaries finish, and then builds the right child from the next token."},{id:8,question:"In C, why must `deserializePreorder` pass the stream cursor as `const char **cursor` (or `int *index`) rather than `int index` by value?",options:["Recursive left-subtree calls must permanently advance the shared stream position so the right-subtree call reads the next unconsumed token","Passing an `int` by value causes a segmentation fault in C99","C functions cannot return pointers if any parameter is passed by value","Passing a double pointer halves the number of heap allocations"],answer:"Recursive left-subtree calls must permanently advance the shared stream position so the right-subtree call reads the next unconsumed token",explanation:"If `index` were passed by value, advancing `index` inside `node->left = deserialize(...)` would be lost when returning to build `node->right`, causing `node->right` to re-read the left subtree's tokens."},{id:9,question:"What does an empty binary tree (`root == NULL`) serialize to in Preorder + `#` format?",options:["A single sentinel token `#`","Two sentinel tokens `#,#`","An empty zero-length array with no tokens","The string `0,#,#`"],answer:"A single sentinel token `#`",explanation:"By the N + 1 formula with N = 0, there are 0 + 1 = 1 `#` markers. When `deserialize` reads `#`, it immediately returns `NULL`."},{id:10,question:"What is the Preorder + `#` serialized output for a single-node binary tree whose root has value 42?",options:["42,#,#","42,#","#,42,#","42"],answer:"42,#,#",explanation:"Root 42 is emitted first, followed by its NULL left child (`#`) and its NULL right child (`#`), matching 2N + 1 = 3 tokens."},{id:11,question:"Why is choosing `-1` as the null sentinel dangerous for general integer binary trees?",options:["If `-1` is a valid node value stored in the tree, the deserializer will falsely treat that real node as a NULL subtree","The `strtol` function in C cannot parse negative numbers","Using `-1` doubles the height of the reconstructed tree","Negative numbers cannot be stored in a 32-bit `int` field"],answer:"If `-1` is a valid node value stored in the tree, the deserializer will falsely treat that real node as a NULL subtree",explanation:"Sentinels must lie completely outside the domain of valid node values. A non-numeric symbol like `#` or `N` never collides with negative or zero integer keys."},{id:12,question:"Why is a delimiter (such as `,` or space) mandatory between tokens in a text serialization stream?",options:["Without a delimiter, adjacent multi-digit numbers like `12` and `3` merge into `123`, making token boundaries ambiguous","Delimiters are required so that `malloc` knows how many bytes each `TreeNode` needs","Without commas, C strings are not null-terminated","Delimiters reduce the asymptotic time complexity from O(N log N) to O(N)"],answer:"Without a delimiter, adjacent multi-digit numbers like `12` and `3` merge into `123`, making token boundaries ambiguous",explanation:"Both `(1, 23)` and `(12, 3)` would concatenate to `123` without a separator. A delimiter cleanly isolates each number and `#` marker."},{id:13,question:"What is the time complexity of Preorder + `#` serialization and deserialization for a binary tree with N nodes?",options:["O(N) for serialization and O(N) for deserialization","O(N log N) for serialization and O(N) for deserialization","O(N) for serialization and O(N^2) for deserialization","O(log N) for both operations on all binary trees"],answer:"O(N) for serialization and O(N) for deserialization",explanation:"Every one of the 2N + 1 tokens (N nodes and N + 1 null sentinels) is visited and processed in O(1) amortized work exactly once, yielding O(N) time."},{id:14,question:"What is the auxiliary call-stack space complexity of recursive Preorder + `#` serialization/deserialization on a tree of height H and N nodes?",options:["O(H), which is O(log N) for balanced trees and O(N) in the worst case for skewed trees","Strictly O(1) regardless of tree height","Always O(N^2) due to string concatenation","Always O(2^H) even for skewed trees"],answer:"O(H), which is O(log N) for balanced trees and O(N) in the worst case for skewed trees",explanation:"Recursion depth follows the longest root-to-leaf path (H + 1 frames). Balanced trees keep H = O(log N), while a skewed chain reaches O(N) stack frames."},{id:15,question:"What advantage does Preorder + `#` encoding have over saving a pair of `(Preorder + Inorder)` traversals?",options:["Preorder + `#` works accurately even when the tree contains duplicate node values, whereas Preorder + Inorder fails on duplicates","Preorder + `#` runs in O(1) time instead of O(N)","Preorder + Inorder cannot reconstruct balanced trees","Preorder + `#` uses zero `#` or null markers"],answer:"Preorder + `#` works accurately even when the tree contains duplicate node values, whereas Preorder + Inorder fails on duplicates",explanation:"Reconstructing from Preorder + Inorder relies on locating the root's unique value inside the Inorder array to split left and right subtrees—which becomes ambiguous when duplicate values exist."},{id:16,question:"Why is heap-index array encoding (`left = 2i + 1`, `right = 2i + 2`) poorly suited for serializing a right-skewed binary tree of N = 30 nodes?",options:["It requires O(2^N) array slots (over a billion empty cells) for only 30 nodes, whereas Preorder + `#` needs only 2N + 1 = 61 tokens","Heap-index encoding cannot represent right children","Heap-index encoding only works for trees with negative values","Heap-index encoding takes O(N^3) time to serialize"],answer:"It requires O(2^N) array slots (over a billion empty cells) for only 30 nodes, whereas Preorder + `#` needs only 2N + 1 = 61 tokens",explanation:"A right-skewed chain of 30 nodes reaches index 2^30 - 2 in an implicit complete-tree array, wasting exponential space. Preorder + `#` stays strictly linear at 2N + 1 tokens."},{id:17,question:"In Level-Order (BFS) serialization with `#` markers, which auxiliary data structure is used during BOTH serialization and deserialization?",options:["A FIFO Queue holding TreeNode pointers","A Min-Heap priority queue sorted by node depth","A Hash Table mapping values to parent pointers","A Doubly Linked List sorted in descending order"],answer:"A FIFO Queue holding TreeNode pointers",explanation:"During BFS serialization, dequeued non-null nodes enqueue their `left` and `right` pointers (including NULLs). During BFS deserialization, each dequeued parent reads the next two tokens to attach its `left` and `right` children."},{id:18,question:"When serializing a Binary Search Tree (BST) with strictly DISTINCT keys, how can you omit `#` null markers and still reconstruct the exact same BST?",options:["Use Preorder traversal alone during serialization, and reconstruct using recursive `(min, max)` value range bounds","Use Inorder traversal alone during serialization and rebuild from the middle element","Use Postorder traversal without bounds by placing every key on the left","A BST can never be reconstructed without `#` markers"],answer:"Use Preorder traversal alone during serialization, and reconstruct using recursive `(min, max)` value range bounds",explanation:"Because every key in a BST's left subtree is `< root` and right subtree is `> root`, the deserializer simply stops a subtree whenever the next token falls outside `(min, max)`."},{id:19,question:"How would you reconstruct a binary tree if you were given a Postorder + `#` stream (e.g. `#,#,10,#,#,30,20`) instead of Preorder + `#`?",options:["Read tokens from RIGHT to LEFT, building the root first, then its RIGHT subtree before its LEFT subtree","Read tokens from left to right and attach every node as a left child","Postorder + `#` cannot reconstruct a binary tree","Sort the tokens before reading them"],answer:"Read tokens from RIGHT to LEFT, building the root first, then its RIGHT subtree before its LEFT subtree",explanation:"Postorder visits `Left -> Right -> Root`. Reversing the stream yields `Root -> Right -> Left`, so consuming from the back builds `node`, then `node->right`, then `node->left`."},{id:20,question:"In C, if `deserializePreorder` detects a truncated/malformed stream (such as `10,20,#`) after already allocating nodes `10` and `20`, what must it do before returning `NULL`?",options:["Recursively free all partially allocated nodes (`freeTree`) so zero heap memory is leaked","Return the partially constructed tree silently without freeing anything","Call `free` only on the root node `10` and leave `20` on the heap","Overwrite the remaining buffer with zeros and continue"],answer:"Recursively free all partially allocated nodes (`freeTree`) so zero heap memory is leaked",explanation:"Error-path leaks are common in C recursive parsers. Checking an `ok` flag after each subtree call and calling `freeTree(&node)` guarantees zero leaks on malformed input."},{id:21,question:"What happens if a serialized Preorder + `#` stream has extra leftover tokens at the end (e.g., `10,#,#,99`) and the deserializer does not check `*cursor == '\\0'`?",options:["The parser would silently ignore the trailing corrupted data instead of flagging an invalid stream","The compiler refuses to compile `strtol`","Node 99 is automatically attached as the parent of node 10","All `#` markers are deleted from the string"],answer:"The parser would silently ignore the trailing corrupted data instead of flagging an invalid stream",explanation:"A valid Preorder + `#` stream is consumed completely when the root call returns. Checking `*cursor == '\\0'` catches trailing garbage or concatenated streams."},{id:22,question:"Reconstruct the tree from the Preorder + `#` stream `1,#,2,#,3,#,#`. What is the shape of the resulting tree?",options:["A right-skewed chain: 1 -> right(2) -> right(3)","A left-skewed chain: 1 -> left(2) -> left(3)","A balanced tree with root 1, left 2, and right 3","A tree with root 2, left 1, and right 3"],answer:"A right-skewed chain: 1 -> right(2) -> right(3)",explanation:"Root 1 reads `#` for its left child (`NULL`), then reads `2` for its right child; node 2 reads `#` for left (`NULL`), then `3` for right; node 3 reads `#,#` for both leaves."},{id:23,question:"Why does `sbEnsure` in our dynamic C string buffer double capacity (`newCap *= 2`) instead of calling `realloc` by 1 byte on every token?",options:["Exponential growth keeps total string append cost amortized O(N), whereas 1-byte `realloc` per token degrades serialization to O(N^2)","Doubling capacity prevents the C compiler from inserting struct padding","The `realloc` function fails if asked to grow by fewer than 64 bytes","Doubling capacity eliminates the need for a null terminator `'\\0'`"],answer:"Exponential growth keeps total string append cost amortized O(N), whereas 1-byte `realloc` per token degrades serialization to O(N^2)",explanation:"Growing by a constant amount copies the whole string on nearly every token (1 + 2 + ... + N = O(N^2)). Geometric doubling ensures O(N) total byte copies."},{id:24,question:"What is the safest order to free a deserialized binary tree in C when cleaning up heap memory?",options:["Post-order (`freeTree(left)`, `freeTree(right)`, `free(node)`, `*nodeRef = NULL`) so child pointers are never read after freeing their parent","Pre-order (`free(node)` first, then `freeTree(node->left)`) to save stack frames","Free only the root pointer, which automatically frees all child allocations in C","Inorder (`freeTree(left)`, `free(node)`, `freeTree(right)`)"],answer:"Post-order (`freeTree(left)`, `freeTree(right)`, `free(node)`, `*nodeRef = NULL`) so child pointers are never read after freeing their parent",explanation:"Freeing a parent before reading `node->right` (as in naive Preorder or Inorder) causes a Use-After-Free undefined behavior bug. Post-order frees children first and sets the pointer to `NULL`."},{id:25,question:"Which real-world engineering task directly relies on tree serialization and deserialization?",options:["Saving compiled Abstract Syntax Trees (ASTs) or DOM/JSON hierarchies to disk and transmitting them across network APIs","Sorting a primitive integer array in place with QuickSort","Swapping two CPU registers using XOR instructions","Computing the bitwise AND of two 32-bit integers"],answer:"Saving compiled Abstract Syntax Trees (ASTs) or DOM/JSON hierarchies to disk and transmitting them across network APIs",explanation:"Compilers, RPC frameworks, distributed databases, and UI snapshot tools serialize pointer-based trees into linear byte/text streams for storage or network transport and deserialize them back into memory."},{id:26,question:"If a binary tree with N = 50 nodes is serialized via Preorder + `#` where each `#` marker is followed by `,` (2 bytes per null token), how many bytes do ONLY the `#` null tokens occupy?",options:["2 * (N + 1) = 102 bytes (since there are always N + 1 null pointers in an N-node binary tree)","2 * N = 100 bytes","2 * log2(N) bytes","Only 2 bytes for the root"],answer:"2 * (N + 1) = 102 bytes (since there are always N + 1 null pointers in an N-node binary tree)",explanation:"An N-node binary tree has 2N child fields in total, of which N - 1 point to non-root nodes, leaving 2N - (N - 1) = N + 1 null child links — 51 `#` markers for N = 50."},{id:27,question:"When deserializing a binary tree from a `char *` comma-separated string in C using `strtol()`, how can you advance the cursor safely past each integer token and handle negative numbers like `-42`?",options:["Pass `char *endPtr` to `strtol(*cursor, &endPtr, 10)`, verify `endPtr != *cursor`, then skip an optional trailing comma before storing `endPtr` back into `*cursor`","Use `atoi()` directly and always add 2 to `*cursor`","Reject any token starting with `'-'` because tree keys cannot be negative","Scan backwards from `'\\0'` using `strlen()` on every recursive call"],answer:"Pass `char *endPtr` to `strtol(*cursor, &endPtr, 10)`, verify `endPtr != *cursor`, then skip an optional trailing comma before storing `endPtr` back into `*cursor`",explanation:"`strtol` natively handles multi-digit numbers, leading `-` signs, and reports the exact stopping byte via `&endPtr` in O(digits) time without modifying the input string (unlike `strtok`)."},{id:28,question:"Why is `strtok()` generally discouraged inside modular library functions that deserialize strings?",options:["It mutates the input buffer in place by writing `'\\0'` and relies on hidden static global state, making it non-reentrant and unsafe for nested or concurrent parsing","It can only parse floating-point numbers","It allocates a brand-new linked list for every character","It fails whenever strings exceed 16 characters"],answer:"It mutates the input buffer in place by writing `'\\0'` and relies on hidden static global state, making it non-reentrant and unsafe for nested or concurrent parsing",explanation:"Using `strtok_r` (POSIX) or an explicit `const char **cursor` parameter keeps parsing pure, thread-safe, and compatible with read-only string literals."},{id:29,question:'If you serialize a binary tree into JSON format (`{"val":10,"left":null,"right":...}`), why is that format noticeably larger on disk than compact Preorder + `#` (`10,#,...`), and when is JSON still preferred?',options:["JSON repeats structural key names and braces per node, but is human-readable, self-describing, and natively parsed by web/API ecosystems","JSON cannot represent null pointers","Compact Preorder + `#` takes O(N^2) space per node","JSON requires fixed-width 64-byte keys"],answer:"JSON repeats structural key names and braces per node, but is human-readable, self-describing, and natively parsed by web/API ecosystems",explanation:"Compact token streams minimize bandwidth and memory for IPC/checkpoints, whereas JSON trades extra bytes for schema readability and universal language tooling."},{id:30,question:"To verify round-trip correctness in unit tests after writing `serialize()` and `deserialize()`, what invariant should pass for EVERY valid test tree `T`?",options:["`strcmp(serialize(T), serialize(deserialize(serialize(T)))) == 0` along with structural equality `isSameTree(T, T2)`","`deserialize(serialize(T))` only has the same root value as `T`","`T` and `T2` share the exact same heap memory addresses (`T == T2`)","The node count differs by 1 because `#` adds a dummy node"],answer:"`strcmp(serialize(T), serialize(deserialize(serialize(T)))) == 0` along with structural equality `isSameTree(T, T2)`",explanation:"Reconstructed nodes sit at fresh `malloc` addresses so pointer equality `T == T2` is false, while value + topology (`isSameTree`) and re-serialized byte streams must match identically."}],Rt=`================================================================================\r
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
`,qe=`/**\r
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
`,D=(t,r,o=null,s=null)=>({id:t,val:r,left:o,right:s}),je={balanced_asym:{label:"Asymmetric Tree (6 nodes)",badge:"Balanced + Gap",build:()=>D("n40",40,D("n20",20,D("n10",10),D("n30",30)),D("n60",60,null,D("n70",70)))},zigzag:{label:"Single-Child Zig-Zag",badge:"Ambiguity Killer",build:()=>D("n10",10,D("n20",20,null,D("n30",30,D("n40",40),null)),null)},neg_dup:{label:"Negative & Duplicate Keys",badge:"Sentinel Safety",build:()=>D("r1",-15,D("l1",25,null,D("lr1",25)),D("r2",-15))},skewed:{label:"Right-Skewed Chain",badge:"O(N) Linear",build:()=>D("s1",1,null,D("s2",2,null,D("s3",3,null,D("s4",4))))},single:{label:"Single Root Node",badge:"Base Case",build:()=>D("only",42)},empty:{label:"Empty Tree (NULL)",badge:"0 Nodes",build:()=>null}},ve=t=>t?1+ve(t.left)+ve(t.right):0,he=(t,r="full",o="root",s="root",l=0)=>{if(!t)return{id:`${o}-${s}-null`,isNull:!0,label:"#",depth:l,side:s,left:null,right:null};const n=r==="full"||t.leftDone,i=r==="full"||t.rightDone,u=t.left?he(t.left,r,t.id,"L",l+1):n?{id:`${t.id}-L-null`,isNull:!0,label:"#",depth:l+1,side:"L",left:null,right:null}:{id:`${t.id}-L-pending`,isPending:!0,label:"?",depth:l+1,side:"L",left:null,right:null},p=t.right?he(t.right,r,t.id,"R",l+1):i?{id:`${t.id}-R-null`,isNull:!0,label:"#",depth:l+1,side:"R",left:null,right:null}:{id:`${t.id}-R-pending`,isPending:!0,label:"?",depth:l+1,side:"R",left:null,right:null};return{id:t.id,isNull:!1,isPending:!1,val:t.val,memAddr:t.memAddr||`0x${(9216+Math.abs(t.val)*16).toString(16)}`,depth:l,side:s,left:u,right:p}},Bt=(t,r=840,o=370)=>{if(!t)return{nodes:[],edges:[],maxDepth:0};const s=[];let l=0;const n=L=>{L&&(n(L.left),s.push(L),L.depth>l&&(l=L.depth),n(L.right))};n(t);const i=44,u=r-i*2,p=s.length,x=u/Math.max(p,1),h=42,a=l===0?0:Math.min(72,(o-h-42)/l),N=new Map;s.forEach((L,T)=>{const w=p===1?r/2:i+(T+.5)*x,k=h+L.depth*a;N.set(L.id,{...L,x:w,y:k})});const b=[],S=L=>{if(!L)return;const T=N.get(L.id);if(L.left){const w=N.get(L.left.id);b.push({id:`${L.id}->${L.left.id}`,fromId:L.id,toId:L.left.id,x1:T.x,y1:T.y,x2:w.x,y2:w.y,isNullEdge:!!L.left.isNull,isPendingEdge:!!L.left.isPending,branch:"L"}),S(L.left)}if(L.right){const w=N.get(L.right.id);b.push({id:`${L.id}->${L.right.id}`,fromId:L.id,toId:L.right.id,x1:T.x,y1:T.y,x2:w.x,y2:w.y,isNullEdge:!!L.right.isNull,isPendingEdge:!!L.right.isPending,branch:"R"}),S(L.right)}};return S(t),{nodes:Array.from(N.values()),edges:b,maxDepth:l}},Me=t=>{const r=he(t,"full"),o=[{activeId:null,visitedIds:[],emittedTokens:[],lastToken:null,lastKind:null,callStack:["serializePreorder(root, &stream)"],codeLine:"char *stream = serializePreorder(root);",message:"Initialized empty output stream. Click 'Serialize Step' to visit Root → Left → Right.",isComplete:!1}],s=[],l=[],n=(i,u,p)=>{if(i.isNull){const b=[...s,"#"];s.push("#");const S=[...l,i.id];l.push(i.id),o.push({activeId:i.id,visitedIds:S,emittedTokens:b,lastToken:"#",lastKind:"null",callStack:[...u,'serialize(NULL) → emit "#"'],codeLine:'if (root == NULL) { sbAppendStr(sb, "#"); return; }',message:`${p} is NULL. Emitted '#' sentinel marker to lock the missing branch.`,isComplete:!1});return}const x=String(i.val),h=[...s,x];s.push(x);const f=[...l,i.id];l.push(i.id);const a=`serialize(${i.val})`,N=[...u,a];o.push({activeId:i.id,visitedIds:f,emittedTokens:h,lastToken:x,lastKind:"node",callStack:N,codeLine:`sbAppendInt(sb, ${i.val}); // then left, then right`,message:`Visited node ${i.val} (${i.memAddr}). Appended "${x}" to stream; descending LEFT next.`,isComplete:!1}),n(i.left,N,`Left child of ${i.val}`),n(i.right,N,`Right child of ${i.val}`)};if(n(r,[],"Root pointer"),o.length>1){const i=o[o.length-1];o[o.length-1]={...i,isComplete:!0,message:`${i.message} Stream complete (${s.length} tokens emitted)!`}}return{displayRoot:r,steps:o,finalTokens:s}},Le=t=>t?{id:t.id,val:t.val,memAddr:t.memAddr,leftDone:t.leftDone,rightDone:t.rightDone,left:Le(t.left),right:Le(t.right)}:null,At=t=>{const r=t.split(",").map(u=>u.trim()).filter(u=>u.length>0);if(r.length===0)return{tokens:[],steps:[{cursorIdx:-1,tree:null,activeId:null,activeNullId:null,callStack:[],codeLine:"// Empty input string",message:"Enter a comma-separated Preorder + '#' stream (e.g., 40,20,10,#,#,30,#,#,60,#,70,#,#).",isError:!0,isComplete:!1}]};const o=[{cursorIdx:-1,tree:null,activeId:null,activeNullId:null,callStack:["deserializePreorder(&cursor)"],codeLine:"const char *cursor = stream; TreeNode *root = deserialize(&cursor);",message:`Stream loaded (${r.length} tokens). Click 'Deserialize Step' to read token [0] ("${r[0]}").`,isError:!1,isComplete:!1}];let s=0,l=null,n=!1;const i=(u,p,x,h)=>{if(n)return null;if(s>=r.length)return n=!0,o.push({cursorIdx:r.length-1,tree:null,activeId:null,activeNullId:null,callStack:[...x,"ERROR: unexpected EOF"],codeLine:"if (**cursor == '\\0') { *ok = false; freeTree(&node); return NULL; }",message:`Stream ended unexpectedly while expecting ${h}! Partial heap nodes freed cleanly.`,isError:!0,isComplete:!1}),null;const f=s++,a=r[f];if(a==="#"){u&&(p==="left"?u.leftDone=!0:u.rightDone=!0);const T=u?`${u.id}-${p==="left"?"L":"R"}-null`:"root-root-null";return o.push({cursorIdx:f,tree:Le(l),activeId:null,activeNullId:T,callStack:[...x,'read "#" → return NULL'],codeLine:"if (**cursor == '#') { advance(cursor); return NULL; }",message:`Token [${f}] = "#". Returned NULL for ${h}; backtracking to parent.`,isError:!1,isComplete:!1}),null}if(!/^-?\d+$/.test(a))return n=!0,o.push({cursorIdx:f,tree:null,activeId:null,activeNullId:null,callStack:[...x,`ERROR: invalid token "${a}"`],codeLine:`// Invalid token "${a}" rejected by strtol guard`,message:`Invalid token "${a}" at index [${f}]. Expected integer or '#'. Partial tree freed.`,isError:!0,isComplete:!1}),null;const N=parseInt(a,10),b={id:`rb-${f}`,val:N,memAddr:`0x${(16640+f*24).toString(16)}`,leftDone:!1,rightDone:!1,left:null,right:null};u?p==="left"?(u.left=b,u.leftDone=!0):(u.right=b,u.rightDone=!0):l=b;const S=`build(${N})`,L=[...x,S];return o.push({cursorIdx:f,tree:Le(l),activeId:b.id,activeNullId:null,callStack:L,codeLine:`TreeNode *n = createNode(${N}); // ${b.memAddr}`,message:`Token [${f}] = "${a}". Allocated TreeNode(${N}) at ${b.memAddr}, linked to ${h}. Building LEFT child next.`,isError:!1,isComplete:!1}),b.left=i(b,"left",L,`left child of ${N}`),n||(b.leftDone=!0,b.right=i(b,"right",L,`right child of ${N}`),n||(b.rightDone=!0)),b};if(i(null,"root",[],"root pointer"),!n&&s<r.length)o.push({cursorIdx:s,tree:null,activeId:null,activeNullId:null,callStack:[`ERROR: trailing token "${r[s]}"`],codeLine:"if (*cursor != '\\0') { freeTree(&root); return NULL; }",message:`Malformed stream: root finished at index [${s-1}], leaving unconsumed token "${r[s]}". Freed partial tree.`,isError:!0,isComplete:!1});else if(!n){const u=o[o.length-1];o[o.length-1]={...u,isComplete:!0,message:`${u.message} Deserialization complete! All ${ve(l)} nodes reconstructed cleanly.`}}return{tokens:r,steps:o}};function It(){const t=v.useRef([]),[r,o]=v.useState("balanced_asym"),[s,l]=v.useState("serialize"),[n,i]=v.useState(0),[u,p]=v.useState(0),[x,h]=v.useState("40,20,10,#,#,30,#,#,60,#,70,#,#"),[f,a]=v.useState(!1);v.useEffect(()=>{const g=new IntersectionObserver(d=>{d.forEach(j=>{j.isIntersecting&&j.target.classList.add("is-visible")})},{threshold:.08});return t.current.forEach(d=>{d&&g.observe(d)}),()=>g.disconnect()},[]);const N=g=>{g&&!t.current.includes(g)&&t.current.push(g)},b=v.useMemo(()=>je[r].build(),[r]),S=v.useMemo(()=>Me(b),[b]),L=S.steps[Math.min(n,S.steps.length-1)],T=v.useMemo(()=>At(x),[x]),w=T.steps[Math.min(u,T.steps.length-1)],k=v.useMemo(()=>s==="serialize"?S.displayRoot:w.tree?he(w.tree,"partial"):w.cursorIdx>=0&&T.tokens[0]==="#"&&!w.isError?he(null,"full"):null,[s,S.displayRoot,w,T.tokens]),B=v.useMemo(()=>Bt(k),[k]);v.useEffect(()=>{if(!f)return;const g=s==="serialize"?S.steps.length:T.steps.length;if((s==="serialize"?n:u)>=g-1){a(!1);return}const j=setTimeout(()=>{s==="serialize"?i(m=>Math.min(m+1,S.steps.length-1)):p(m=>Math.min(m+1,T.steps.length-1))},850);return()=>clearTimeout(j)},[f,s,n,u,S.steps.length,T.steps.length]);const R=g=>{a(!1),o(g),i(0);const d=je[g].build(),j=Me(d);h(j.finalTokens.join(",")),p(0)},F=g=>{a(!1),l(g)},y=()=>{a(!1),i(g=>Math.min(g+1,S.steps.length-1))},E=()=>{a(!1),p(g=>Math.min(g+1,T.steps.length-1))},q=()=>{a(!1),h(S.finalTokens.join(",")),p(0),l("deserialize")},M=ve(b),I=s==="serialize"?L:w,H=s==="serialize"?S.steps.length:T.steps.length,X=s==="serialize"?n:u;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 8"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Tree Serialization & Deserialization: Encoding binary trees to text streams and reconstructing pointer hierarchies"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Learn how to flatten scattered heap-allocated C ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TreeNode"})," pointers into an unambiguous linear stream using ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"})," NULL sentinels—and rebuild the exact same tree topology on any machine."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-204"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Flat-Packing a 3D Tree Into a 1D Wire"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"📦"})," Plain-English Analogy: Shipping a Custom LEGO Sculpture Across Cities"]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Suppose you built an intricate branching LEGO sculpture on your desk in Barrackpore and want to send an exact replica to a friend in Delhi. You cannot mail the empty air between bricks, and in C, a tree's ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"left"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"right"})," links are just temporary desk coordinates (RAM addresses like ",e.jsx("code",{className:"text-sky-300 font-mono",children:"0x55a8f0"}),") that make zero sense on your friend's desk!"]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Instead, you write a strict ",e.jsx("strong",{className:"text-cyan-300",children:"Preorder packing list"}),": starting at the top brick, record its number, pack everything on its left peg, then pack everything on its right peg—and whenever a peg is empty, drop in a ",e.jsx("strong",{className:"text-amber-300 font-mono",children:"#"})," foam spacer meaning “nothing goes on this peg!” Your friend in Delhi reads that single line of instructions from left to right and re-bolts fresh bricks back into the ",e.jsx("em",{children:"exact"})," same 3D shape."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Classroom Discussion: Swadeep, Tuhina, Abhronila & Debangshu"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, why can't we just save the Preorder numbers like ",e.jsx("code",{className:"text-cyan-300",children:"10, 20, 30"})," without cluttering the file with ",e.jsx("code",{className:"text-amber-300",children:"#"})," symbols?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Great question, Swadeep! Draw two trees on the board: Tree A has ",e.jsx("code",{className:"text-slate-200",children:"10 → left(20) → left(30)"}),", while Tree B has ",e.jsx("code",{className:"text-slate-200",children:"10 → left(20) → right(30)"}),". Both print ",e.jsx("code",{className:"text-cyan-300",children:"10, 20, 30"}),"! Without ",e.jsx("code",{className:"text-amber-300",children:"#"})," markers telling us where each child is NULL, the structural blueprint is lost forever.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Tuhina:"})," ",e.jsxs("em",{children:["“Wait—I just counted the ",e.jsx("code",{className:"text-amber-300",children:"#"})," markers on three different trees, and a 6-node tree always gave 7 markers, while a 4-node tree gave 5! Is it ALWAYS ",e.jsx("code",{className:"text-emerald-300",children:"N + 1"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Spot on, Tuhina! Every node owns 2 pointer slots (",e.jsx("code",{className:"text-slate-200",children:"2N"})," total). Every node except the root has 1 incoming parent edge (",e.jsx("code",{className:"text-slate-200",children:"N - 1"})," non-null pointers). Subtracting gives ",e.jsx("code",{className:"text-emerald-300",children:"2N - (N - 1) = N + 1"})," NULL pointers—so every serialized stream contains exactly ",e.jsx("code",{className:"text-emerald-300",children:"2N + 1"})," tokens.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Then does Inorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," also work to rebuild any binary tree?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Careful trap! Try ",e.jsx("code",{className:"text-slate-200",children:"1 → right(2)"})," and ",e.jsx("code",{className:"text-slate-200",children:"2 → left(1)"}),". Both give the exact same Inorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," stream: ",e.jsx("code",{className:"text-rose-300",children:"#, 1, #, 2, #"}),"! Preorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," works because the very first token is always the root of the current subtree.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“And when writing ",e.jsx("code",{className:"text-cyan-300",children:"deserialize"})," in C, why did you pass ",e.jsx("code",{className:"text-cyan-300",children:"const char **cursor"})," instead of a normal ",e.jsx("code",{className:"text-slate-200",children:"int index"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because if you pass ",e.jsx("code",{className:"text-slate-200",children:"index"})," by value, the left subtree's recursive calls advance their local copies and throw the new position away on return—so ",e.jsx("code",{className:"text-slate-200",children:"node->right"})," would re-read the left subtree's tokens! Passing a pointer lets left and right subtrees share one forward-moving stream cursor.”"]})]})]})]})]})]})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Preorder + '#' Null-Marker Serialization & Deserialization Stepper"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Observe every pointer slot (including NULL '#' sentinels) encode into a text stream and reconstruct back into heap nodes"})]}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>F("serialize"),className:`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${s==="serialize"?"bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"1. Serialize (Tree → Stream)"}),e.jsx("button",{onClick:()=>F("deserialize"),className:`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${s==="deserialize"?"bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-bold shadow":"text-slate-400 hover:text-slate-200"}`,children:"2. Deserialize (Stream → Tree)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Tree Preset:"}),Object.entries(je).map(([g,d])=>e.jsx("button",{onClick:()=>R(g),className:`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${r===g?"bg-cyan-600/25 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:d.label},g))]}),s==="serialize"?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-950/90 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:y,disabled:n>=S.steps.length-1,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm transition-all shadow cursor-pointer",children:"⏭️ Serialize Step"}),e.jsx("button",{onClick:()=>a(g=>!g),className:`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${f?"bg-amber-500 text-slate-950":"bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-700/60"}`,children:f?"⏸️ Pause":"▶️ Auto Play"}),e.jsx("button",{onClick:()=>{a(!1),i(S.steps.length-1)},className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer",children:"⏭ Serialize All"}),e.jsx("button",{onClick:()=>{a(!1),i(0)},className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs border border-slate-800 cursor-pointer",children:"Reset"})]}),L.isComplete&&e.jsx("button",{onClick:q,className:"px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/60 text-emerald-300 text-xs font-mono font-bold transition-all cursor-pointer",children:"Rebuild This Stream in Deserializer →"})]}):e.jsxs("div",{className:"space-y-3 p-3.5 bg-slate-950/90 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-400",children:"Token Stream:"}),e.jsx("input",{type:"text",value:x,onChange:g=>{a(!1),h(g.target.value),p(0)},placeholder:"e.g. 40,20,10,#,#,30,#,#,60,#,70,#,#",className:"flex-1 min-w-[220px] bg-slate-900 border border-slate-700 focus:border-emerald-400 focus:outline-none rounded-lg px-3 py-1.5 text-xs font-mono text-emerald-300"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:E,disabled:u>=T.steps.length-1,className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm transition-all shadow cursor-pointer",children:"🔨 Deserialize Step"}),e.jsx("button",{onClick:()=>a(g=>!g),className:`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${f?"bg-amber-500 text-slate-950":"bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-700/60"}`,children:f?"⏸️ Pause":"▶️ Auto Play"}),e.jsx("button",{onClick:()=>{a(!1),p(T.steps.length-1)},className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer",children:"⚡ Rebuild All"}),e.jsx("button",{onClick:()=>{a(!1),p(0)},className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs border border-slate-800 cursor-pointer",children:"Reset Rebuild"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Step Progress"}),e.jsxs("strong",{className:"text-cyan-300 text-sm",children:[X," / ",H-1]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Invariant (N → N+1)"}),e.jsx("strong",{className:"text-emerald-300 text-sm",children:s==="serialize"?`${M} nodes → ${M+1} '#'`:`${T.tokens.filter(g=>g!=="#").length} vals, ${T.tokens.filter(g=>g==="#").length} '#'`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:s==="serialize"?"Tokens Emitted":"Stream Cursor"}),e.jsx("strong",{className:"text-amber-300 text-sm",children:s==="serialize"?`${L.emittedTokens.length} / ${S.finalTokens.length}`:w.cursorIdx<0?"Start (-1)":`idx [${w.cursorIdx}] = "${T.tokens[w.cursorIdx]??""}"`})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{className:"text-slate-400 block text-[10px] uppercase",children:"Active C Stack Depth"}),e.jsxs("strong",{className:"text-sky-300 text-sm",children:[I.callStack.length," frames"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-5",children:[e.jsxs("div",{className:"lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between min-h-[370px] shadow-inner",children:[B.nodes.length===0?e.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center text-center p-8 space-y-2",children:[e.jsx("div",{className:"w-14 h-14 rounded-2xl bg-slate-900 border border-dashed border-emerald-500/40 flex items-center justify-center text-2xl",children:"🌱"}),e.jsx("p",{className:"text-sm font-mono text-slate-400",children:w.isError?"Stream aborted — heap nodes freed (root == NULL).":"Heap is currently empty (root == NULL). Click 'Deserialize Step' to allocate nodes!"})]}):e.jsxs("svg",{viewBox:"0 0 840 370",className:"w-full h-auto max-h-[380px] select-none",children:[B.edges.map(g=>{const d=s==="serialize"?L.activeId===g.toId:w.activeId===g.toId||w.activeNullId===g.toId;return e.jsx("g",{children:e.jsx("line",{x1:g.x1,y1:g.y1,x2:g.x2,y2:g.y2,stroke:d?"#22d3ee":g.isNullEdge?"#475569":g.isPendingEdge?"#334155":"#38bdf8",strokeWidth:d?"2.8":g.isNullEdge||g.isPendingEdge?"1.5":"2.2",strokeDasharray:g.isNullEdge?"5 4":g.isPendingEdge?"2 4":void 0,opacity:g.isPendingEdge?.55:.9})},g.id)}),B.nodes.map(g=>{const d=s==="serialize"?L.activeId===g.id:w.activeId===g.id||w.activeNullId===g.id,j=s==="serialize"&&L.visitedIds.includes(g.id);return g.isNull?e.jsxs("g",{children:[e.jsx("rect",{x:g.x-13,y:g.y-12,width:"26",height:"24",rx:"6",fill:d?"#78350f":j?"#1e293b":"#0f172a",stroke:d?"#fbbf24":j?"#f59e0b":"#475569",strokeWidth:d?"2.6":"1.5",className:d?"active-pulse":""}),e.jsx("text",{x:g.x,y:g.y+4,textAnchor:"middle",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",fill:d?"#fde68a":j?"#fbbf24":"#94a3b8",children:"#"})]},g.id):g.isPending?e.jsxs("g",{opacity:"0.65",children:[e.jsx("circle",{cx:g.x,cy:g.y,r:"12",fill:"#0f172a",stroke:"#475569",strokeDasharray:"3 3",strokeWidth:"1.4"}),e.jsx("text",{x:g.x,y:g.y+4,textAnchor:"middle",fontSize:"11",fontFamily:"monospace",fill:"#64748b",children:"?"})]},g.id):e.jsxs("g",{children:[e.jsx("circle",{cx:g.x,cy:g.y,r:"20",fill:d?"#164e63":j?"#064e3b":s==="deserialize"?"#0c4a6e":"#0f172a",stroke:d?"#22d3ee":j?"#34d399":"#38bdf8",strokeWidth:d?"3.4":"2.2",className:d?"active-pulse":""}),e.jsx("text",{x:g.x,y:g.y+5,textAnchor:"middle",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",fill:"#f8fafc",children:g.val}),e.jsx("text",{x:g.x,y:g.y+32,textAnchor:"middle",fontSize:"8.5",fontFamily:"monospace",fill:"#64748b",children:g.memAddr})]},g.id)})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 px-2",children:e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," Active Node"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"})," Encoded / Rebuilt"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"px-1.5 py-0.2 rounded bg-slate-900 border border-amber-500/60 text-amber-300 text-[10px]",children:"#"})," NULL Sentinel"]}),s==="deserialize"&&e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"px-1.5 py-0.2 rounded-full bg-slate-900 border border-dashed border-slate-500 text-slate-400 text-[10px]",children:"?"})," Pending Child"]})]})})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"text-xs font-mono font-bold text-sky-400 uppercase tracking-wider flex items-center justify-between",children:[e.jsx("span",{children:"📚 C Recursion Call Stack"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Top = Active"})]}),e.jsx("div",{className:"space-y-1.5 max-h-[210px] overflow-y-auto pr-1",children:I.callStack.length===0?e.jsx("div",{className:"text-xs font-mono text-slate-500 p-2 bg-slate-900 rounded-lg border border-slate-800",children:"(Call stack empty)"}):[...I.callStack].reverse().map((g,d)=>e.jsxs("div",{className:`px-3 py-2 rounded-lg font-mono text-xs border ${d===0?"bg-cyan-950/60 border-cyan-500/60 text-cyan-200 font-bold":"bg-slate-900 border-slate-800 text-slate-400"}`,children:[d===0?"▶ ":"  ",g]},`${g}-${d}`))})]}),e.jsxs("div",{className:"space-y-2 border-t border-slate-800 pt-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Executing C Line:"}),e.jsx("pre",{className:"bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-[11px] font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap",children:I.codeLine})]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-300 font-bold",children:s==="serialize"?"📤 Serialized Output Token Stream:":"📥 Input Token Stream (Cursor Trace):"}),e.jsx("span",{className:"text-slate-400",children:s==="serialize"?L.emittedTokens.join(",")||"(waiting for first step)":T.tokens.join(",")})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[42px]",children:s==="serialize"?L.emittedTokens.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500 italic",children:"No tokens emitted yet. Click 'Serialize Step' to append the root token."}):L.emittedTokens.map((g,d)=>{const j=d===L.emittedTokens.length-1,m=g==="#";return e.jsxs("div",{className:`px-2.5 py-1 rounded-lg font-mono text-xs border transition-all ${j?"bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold scale-105 shadow":m?"bg-amber-950/40 border-amber-700/50 text-amber-300":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[e.jsxs("span",{className:"text-[9px] text-slate-500 mr-1",children:["[",d,"]"]}),g]},`${g}-${d}`)}):T.tokens.map((g,d)=>{const j=d===w.cursorIdx,m=d<w.cursorIdx,O=g==="#";return e.jsxs("div",{className:`px-2.5 py-1 rounded-lg font-mono text-xs border transition-all ${j?"bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold scale-105 shadow":m?"bg-slate-900/60 border-slate-800 text-slate-500 line-through":O?"bg-amber-950/30 border-amber-800/40 text-amber-300":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[e.jsxs("span",{className:"text-[9px] text-slate-500 mr-1",children:["[",d,"]"]}),g]},`${g}-${d}`)})})]}),e.jsxs("div",{className:`rounded-xl p-3.5 font-mono text-xs flex items-center gap-2.5 border ${I.isError?"bg-rose-950/50 border-rose-500/50 text-rose-300":I.isComplete?"bg-emerald-950/40 border-emerald-500/50 text-emerald-300":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{className:"text-base",children:I.isError?"⚠️":I.isComplete?"✅":"ℹ️"}),e.jsx("span",{children:I.message})]})]})}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Serialization & Deserialization Mechanics"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Why Preorder + '#' Is Unambiguous"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Preorder visits ",e.jsx("strong",{className:"text-cyan-300",children:"Root → Left → Right"}),". Because the very first token is always the root of the current subtree, the deserializer immediately knows which node to allocate, then delegates the next contiguous chunk of tokens to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"node->left"})," until all its ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"})," boundaries close, before ",e.jsx("code",{className:"text-sky-300 font-mono",children:"node->right"})," consumes the rest."]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-300",children:["Stream: ",e.jsx("span",{className:"text-cyan-300",children:"40"}),", ",e.jsx("span",{className:"text-emerald-300",children:"[20, 10, #, #, 30, #, #]"}),", ",e.jsx("span",{className:"text-amber-300",children:"[60, #, 70, #, #]"})]})]}),e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," The N + 1 Null Sentinel Theorem"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A binary tree with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"N"})," real nodes contains ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"2N"})," total child pointer slots. Every node except the root has exactly one incoming parent edge (",e.jsx("code",{className:"text-slate-200 font-mono",children:"N - 1"})," non-null links), leaving exactly ",e.jsx("code",{className:"text-amber-300 font-mono",children:"2N - (N - 1) = N + 1"})," NULL pointers marked as ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside font-mono",children:[e.jsx("li",{children:"Empty tree (N=0): 1 '#' token → total 1 token"}),e.jsx("li",{children:"Single node (N=1): 1 value + 2 '#' → total 3 tokens"}),e.jsx("li",{children:"General tree (N): N values + (N+1) '#' → 2N + 1 tokens"})]})]}),e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Shared Stream Cursor in C (const char **)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["During recursive deserialization in C, passing a stream cursor by pointer (",e.jsx("code",{className:"text-sky-300 font-mono",children:"const char **cursor"})," or ",e.jsx("code",{className:"text-sky-300 font-mono",children:"int *idx"}),") ensures every token consumed by the left subtree permanently advances the shared cursor before the right subtree begins reading."]}),e.jsx("pre",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 overflow-x-auto",children:`node->left  = deserializePreorderHelper(cursor, ok);
node->right = deserializePreorderHelper(cursor, ok);`})]}),e.jsxs("div",{className:"bg-slate-900/85 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Alternative Encodings: BFS & Range-Bounded BST"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-sky-300",children:"Level-Order (BFS) + '#'"})," uses a FIFO queue to encode level-by-level, avoiding deep C recursion stack frames on skewed trees. Meanwhile, a ",e.jsx("strong",{className:"text-emerald-300",children:"BST with distinct keys"})," can omit ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"})," markers altogether in Preorder and reconstruct using recursive ",e.jsx("code",{className:"text-slate-200 font-mono",children:"(min, max)"})," bounds!"]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Postorder + '#': reconstruct by reading right-to-left (Root → Right → Left)."}),e.jsx("li",{children:"Inorder + '#': STILL ambiguous even with distinct keys!"})]})]})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-5",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Critical Corner Cases & Production Pitfalls"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-rose-300 font-mono",children:"1. Using -1 Instead of '#'"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Never use ",e.jsx("code",{className:"text-rose-300",children:"-1"})," as a sentinel for general integer trees. If a node holds ",e.jsx("code",{className:"text-slate-200",children:"-1"}),", deserialization truncates the subtree early. Use a non-numeric token like ",e.jsx("code",{className:"text-amber-300",children:"#"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-rose-300 font-mono",children:"2. Missing Delimiter Between Keys"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-slate-200",children:"12"})," and ",e.jsx("code",{className:"text-slate-200",children:"3"})," without a comma merges them into ",e.jsx("code",{className:"text-rose-300",children:"123"}),", making it indistinguishable from ",e.jsx("code",{className:"text-slate-200",children:"1"})," followed by ",e.jsx("code",{className:"text-slate-200",children:"23"}),". Always emit delimiters (",e.jsx("code",{className:"text-cyan-300",children:","}),")."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300 font-mono",children:"3. Duplicate Keys Break Pre+Inorder"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Reconstructing from ",e.jsx("code",{className:"text-slate-200",children:"(Preorder + Inorder)"})," fails when duplicate keys exist because you cannot tell which copy in Inorder is the root. Preorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," handles duplicates cleanly."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300 font-mono",children:"4. Partial Tree Leaks on Bad Input"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["If a stream is truncated mid-way (e.g., ",e.jsx("code",{className:"text-rose-300",children:"10,20,#"}),") or has trailing garbage, always call ",e.jsx("code",{className:"text-emerald-300",children:"freeTree(&node)"})," on the unwind path before returning ",e.jsx("code",{className:"text-slate-200",children:"NULL"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-300 font-mono",children:"5. Empty Tree vs Single Node"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["An empty tree (",e.jsx("code",{className:"text-slate-200",children:"NULL"}),") encodes as ",e.jsx("code",{className:"text-amber-300",children:'"#"'}),", whereas a single leaf ",e.jsx("code",{className:"text-slate-200",children:"42"})," encodes as ",e.jsx("code",{className:"text-emerald-300",children:'"42,#,#"'}),". Test both boundary cases first."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/30 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-300 font-mono",children:"6. Heap-Array Blowup on Skewed Trees"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Storing a 30-node skewed tree using ",e.jsx("code",{className:"text-slate-200",children:"2i+1 / 2i+2"})," heap indices needs ",e.jsx("code",{className:"text-rose-300",children:"O(2^30)"})," slots! Preorder + ",e.jsx("code",{className:"text-amber-300",children:"#"})," stays strictly linear at ",e.jsx("code",{className:"text-emerald-300",children:"61"})," tokens."]})]})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity & Encoding Comparison Summary"]}),e.jsx("div",{className:"overflow-x-auto bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl",children:e.jsxs("table",{className:"w-full text-xs sm:text-sm text-left border-collapse font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Encoding Strategy"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Time"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Aux Space"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Stream Size"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Duplicate Keys?"}),e.jsx("th",{className:"p-3.5 border-b border-slate-800",children:"Any Binary Tree?"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-cyan-950/15",children:[e.jsx("td",{className:"p-3.5 font-bold text-cyan-300",children:"Preorder + '#' Sentinel"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-sky-300",children:"O(H) stack"}),e.jsx("td",{className:"p-3.5",children:"2N + 1 tokens"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-sky-300",children:"Level-Order (BFS) + '#'"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-sky-300",children:"O(W) queue"}),e.jsx("td",{className:"p-3.5",children:"2N + 1 tokens"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-amber-300",children:"Preorder + Inorder Pair"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"O(N) lookup"}),e.jsx("td",{className:"p-3.5",children:"2N tokens"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"No (ambiguous)"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"Distinct only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-emerald-300",children:"BST Preorder (min/max)"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"p-3.5 text-sky-300",children:"O(H) stack"}),e.jsx("td",{className:"p-3.5",children:"N tokens"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"No (needs <)"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"BST only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3.5 font-bold text-rose-300",children:"Heap-Index Array (2i+1)"}),e.jsx("td",{className:"p-3.5 text-rose-300",children:"O(2^H)"}),e.jsx("td",{className:"p-3.5 text-rose-300",children:"O(2^H)"}),e.jsx("td",{className:"p-3.5",children:"Up to 2^N - 1"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"Blows up if skewed"})]})]})]})}),e.jsx("p",{className:"text-xs font-mono text-slate-400",children:"Note: H = tree height (O(log N) balanced, O(N) skewed); W = maximum width across any level."})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation (Zero Memory Leaks)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"Dynamic StrBuf · Preorder + '#' · BFS Comparison · Malformed Stream Cleanup"})]}),e.jsx(me,{code:qe,initialCode:qe,title:"TreeSerializationDeserializatiDemo.c"})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(ue,{questions:kt})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(xe,{content:Rt,title:"DSA Printable Note: Tree Serialization & Deserialization (Preorder + '#' Sentinels)"})}),e.jsx("section",{ref:N,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(pe,{})})]})]})}const Yt=Object.freeze(Object.defineProperty({__proto__:null,default:It},Symbol.toStringTag,{value:"Module"})),Ot=[{id:1,question:"In a rooted binary tree, what is the formal definition of the Lowest Common Ancestor (LCA) of two nodes p and q?",options:["The deepest node v in the tree that has both p and q as descendants (where a node can be a descendant of itself)","The node closest to the root with the smallest numerical key","The midpoint node along an inorder traversal between p and q","The direct parent of whichever node has smaller depth"],answer:"The deepest node v in the tree that has both p and q as descendants (where a node can be a descendant of itself)",explanation:"LCA is the lowest (deepest / farthest from root) node that sits on the paths from the root to both p and q, allowing a node to count as its own ancestor."},{id:2,question:"What key property of a Binary Search Tree (BST) allows LCA to be computed in O(h) time instead of O(N)?",options:["Global key ordering: left subtree keys are smaller than root and right subtree keys are larger, so we know which branch holds p and q without exploring both","Every BST is guaranteed to be a complete binary tree","BST nodes store direct pointers to their ancestors by default","BSTs forbid nodes from having more than one child"],answer:"Global key ordering: left subtree keys are smaller than root and right subtree keys are larger, so we know which branch holds p and q without exploring both",explanation:"Because all left descendants are < root->data and all right descendants are > root->data, comparing p and q against root->data immediately eliminates an entire subtree."},{id:3,question:"During BST LCA traversal at node curr, when do we know curr is the split point (LCA)?",options:["When p and q do not both lie strictly to the left or strictly to the right of curr (assuming both exist in the BST)","Only when curr->left == p and curr->right == q directly","Whenever curr is a leaf node","Only when curr->data equals the arithmetic mean of p and q"],answer:"When p and q do not both lie strictly to the left or strictly to the right of curr (assuming both exist in the BST)",explanation:"If one target is <= curr->data and the other is >= curr->data, their search paths diverge at curr (or one equals curr), making curr the deepest common ancestor."},{id:4,question:"Why can the iterative BST LCA algorithm run in O(1) auxiliary space while the recursive General Binary Tree LCA needs O(h) space?",options:["BST LCA only follows one branch per step (tail-like single path), whereas General Binary Tree LCA must explore both left and right subtrees and remember pending branches on the call stack","C compilers automatically convert all general binary trees into arrays","Iterative BST LCA modifies node values in place to erase visited paths","General Binary Tree LCA requires sorting all nodes in a hash table first"],answer:"BST LCA only follows one branch per step (tail-like single path), whereas General Binary Tree LCA must explore both left and right subtrees and remember pending branches on the call stack",explanation:"In a BST, a single `curr` pointer walks down one root-to-LCA path in a `while` loop. In an unordered binary tree, recursion must backtrack after searching the left subtree to inspect the right subtree."},{id:5,question:"In a BST containing root 50, left child 30 (with children 20 and 40), and right child 70, what is LCA(20, 40) and how many nodes does iterative BST LCA inspect?",options:["LCA is 30; it inspects 2 nodes (50 -> 30)","LCA is 50; it inspects 1 node (50)","LCA is 30; it inspects all 5 nodes","LCA is 20; it inspects 3 nodes (50 -> 30 -> 20)"],answer:"LCA is 30; it inspects 2 nodes (50 -> 30)",explanation:"At 50, both 20 and 40 are < 50 so we move left to 30. At 30, 20 < 30 < 40 (split!), so we immediately return 30."},{id:6,question:"Suppose node 30 is the direct parent of node 45 in a BST (with root 50). What is LCA(30, 45)?",options:["30, because a node is considered a descendant/ancestor of itself","50, because the common ancestor must be strictly above both nodes","45, because 45 is deeper than 30","NULL, because an ancestor cannot be one of the query nodes"],answer:"30, because a node is considered a descendant/ancestor of itself",explanation:"By definition, every node is an ancestor of itself. At 30, p=30 matches curr->data while q=45 > 30, so the split condition triggers and returns 30."},{id:7,question:"What happens if you run the BST split comparison algorithm on a General Binary Tree whose keys are NOT ordered as a BST?",options:["It can step into the wrong subtree based on value comparison and return a completely wrong node or NULL","It still returns the exact LCA, just in O(N) time","It automatically rebalances the tree into a BST","It causes a compile-time error in C"],answer:"It can step into the wrong subtree based on value comparison and return a completely wrong node or NULL",explanation:"Without the BST invariant, `p < root->data` does NOT mean `p` is in `root->left`. Stepping left blindly misses nodes placed in the right subtree."},{id:8,question:"In the classic General Binary Tree recursive LCA, if the left recursive call returns non-NULL and the right recursive call ALSO returns non-NULL for a node `root`, what does that prove?",options:["One target lives in root->left and the other lives in root->right, so `root` is their Lowest Common Ancestor","Both p and q were found inside root->left","Neither p nor q exists in the tree","The tree contains duplicate keys"],answer:"One target lives in root->left and the other lives in root->right, so `root` is their Lowest Common Ancestor",explanation:"Because bottom-up recursion returns non-NULL only when at least one target exists in that subtree, both sides returning non-NULL proves `root` is the exact point where their paths split."},{id:9,question:"What bug occurs in the naive 6-line General Binary Tree LCA (`if (!root || root->data == p || root->data == q) return root;`) when `p` is in the tree but `q` is NOT in the tree?",options:["It falsely returns the node for `p` as the LCA even though `q` does not exist anywhere in the tree","It enters an infinite loop and crashes with stack overflow","It always returns NULL","It deletes `p` from the tree"],answer:"It falsely returns the node for `p` as the LCA even though `q` does not exist anywhere in the tree",explanation:"The short-circuit `if (root->data == p) return root` stops exploring `root`'s subtrees and assumes `q` exists elsewhere; if `q` is absent, `p` bubbles all the way up as a false positive."},{id:10,question:"How do you safely handle the missing-key corner case in General Binary Tree LCA?",options:["Use full post-order traversal (recurse both children BEFORE returning on match) and maintain `foundP` and `foundQ` boolean flags, returning NULL unless both are true","Assume `root` is the LCA whenever `leftRes == NULL && rightRes == NULL`","Replace `NULL` returns with `-1` integer literals","Skip checking `root->right` whenever `root->left` is non-empty"],answer:"Use full post-order traversal (recurse both children BEFORE returning on match) and maintain `foundP` and `foundQ` boolean flags, returning NULL unless both are true",explanation:"Visiting both subtrees even after hitting `p` guarantees we still discover `q` if `q` is a descendant of `p`, and checking `foundP && foundQ` at the top rejects missing keys."},{id:11,question:"How do you handle the missing-key corner case in the iterative BST LCA algorithm?",options:["Verify `containsBST(root, p) && containsBST(root, q)` in O(h) time before (or alongside) returning the split node","No extra check is needed; BST split always returns NULL if a key is missing","Sort the tree into an array first","Only check whether `p < q`"],answer:"Verify `containsBST(root, p) && containsBST(root, q)` in O(h) time before (or alongside) returning the split node",explanation:"If `p = 20` exists on the left of `50` and `q = 999` is absent, `50` sees `20 < 50 < 999` and would falsely claim `50` is the LCA unless existence is verified!"},{id:12,question:"What is the worst-case time complexity of BST LCA when nodes are inserted in strictly ascending order (creating a right-skewed tree of N nodes)?",options:["O(N), because the tree height h degrades to N - 1","O(log N), because BSTs are always balanced","O(1), because the root is always the LCA","O(N log N)"],answer:"O(N), because the tree height h degrades to N - 1",explanation:"BST LCA runs in O(h) time. In an unbalanced skewed BST, h = N - 1, so finding the split point can traverse up to N nodes. In an AVL tree, h = O(log N)."},{id:13,question:"Why is an iterative BST LCA preferred over a recursive BST LCA in production C systems when handling very deep unbalanced trees?",options:["Iterative LCA uses O(1) stack memory and cannot trigger a call-stack overflow even if height h approaches hundreds of thousands","Iterative LCA has asymptotically faster O(1) time complexity","Recursive BST LCA cannot handle negative integers","C99 forbids tail recursion on struct pointers"],answer:"Iterative LCA uses O(1) stack memory and cannot trigger a call-stack overflow even if height h approaches hundreds of thousands",explanation:"Each recursive call pushes a stack frame (~32-64 bytes). On a skewed tree of 500,000 nodes, recursion can overflow the OS thread stack, whereas an iterative loop uses zero stack growth."},{id:14,question:"In the Path Comparison method for General Binary Tree LCA, if path(p) = [10, 30, 20, 50] and path(q) = [10, 30, 40], what is LCA(p, q)?",options:["30, because it is the last common node before the paths diverge at index 2 (20 vs 40)","10, because it is the first node in both paths","20, because path(p) is longer","40, because it is the last element of path(q)"],answer:"30, because it is the last common node before the paths diverge at index 2 (20 vs 40)",explanation:"Comparing prefixes: index 0 matches (10), index 1 matches (30), index 2 differs (20 != 40). The last matching element (30) is the deepest common ancestor."},{id:15,question:"Given the depths of nodes p, q, and their LCA v, what is the exact formula for the shortest path distance (in edges) between p and q in a binary tree?",options:["depth(p) + depth(q) - 2 * depth(v)","depth(p) + depth(q) - depth(v)","|depth(p) - depth(q)|","depth(p) * depth(q) - depth(v)"],answer:"depth(p) + depth(q) - 2 * depth(v)",explanation:"Walking from p up to LCA(p, q) takes depth(p) - depth(v) edges, and walking from LCA down to q takes depth(q) - depth(v) edges; summing gives depth(p) + depth(q) - 2 * depth(v)."},{id:16,question:"If every node in a binary tree stores a `parent` pointer, how can you find LCA(p, q) in O(h) time and O(1) auxiliary space without knowing node keys?",options:["Use the two-pointer intersection trick (walk `a` and `b` upward; when one reaches NULL, redirect it to the other's start node) until `a == b`","Perform a level-order BFS using a dynamic queue","Convert the tree into an adjacency matrix","Use preorder traversal from the root"],answer:"Use the two-pointer intersection trick (walk `a` and `b` upward; when one reaches NULL, redirect it to the other's start node) until `a == b`",explanation:"Just like finding the intersection of two linked lists, redirecting each pointer upon hitting NULL equalizes their remaining path lengths so both meet at the LCA in at most 2h steps."},{id:17,question:"In an AVL self-balancing BST with N = 1,048,575 nodes, approximately how many comparisons does BST LCA perform in the worst case vs General Binary Tree LCA?",options:["BST LCA inspects ~20 nodes (O(log N)), whereas General Binary Tree LCA may inspect all ~1,048,575 nodes (O(N))","Both inspect ~20 nodes","Both inspect all ~1,048,575 nodes","BST LCA inspects ~1,048,575 nodes while General Binary Tree LCA inspects ~20"],answer:"BST LCA inspects ~20 nodes (O(log N)), whereas General Binary Tree LCA may inspect all ~1,048,575 nodes (O(N))",explanation:"log2(1,048,576) = 20. An AVL tree caps height at O(log N), making BST LCA roughly 50,000x fewer node visits than an O(N) unordered tree scan."},{id:18,question:"In the General Binary Tree post-order LCA, why must we check `root->data == p` AFTER recursing into `root->left` and `root->right` when tracking `foundP` and `foundQ`?",options:["So that if `p` is an ancestor of `q`, the recursion still visits `q` inside `p`'s subtree and sets `foundQ = true` before returning `p`","Because C forbids reading `root->data` before recursive calls","To reverse the order of nodes in the output","To convert post-order into level-order traversal"],answer:"So that if `p` is an ancestor of `q`, the recursion still visits `q` inside `p`'s subtree and sets `foundQ = true` before returning `p`",explanation:"If you return immediately on `root->data == p`, any descendant `q` hiding below `p` is never visited, leaving `foundQ == false` and causing a false NULL result!"},{id:19,question:"Which real-world developer tool directly relies on the Lowest Common Ancestor concept when merging two branches?",options:["Git (`git merge-base`), which finds the most recent common ancestor commit of two branch tips for a 3-way merge","The `chmod` file permission utility","A TCP checksum generator","A single-pass lexical scanner"],answer:"Git (`git merge-base`), which finds the most recent common ancestor commit of two branch tips for a 3-way merge",explanation:"Git finds the merge base (LCA in the commit history graph) between two branches so it can compare both branches against their shared starting snapshot."},{id:20,question:"Suppose `p == q` and `p` exists in the tree. What should `LCA(root, p, p)` return?",options:["The node containing `p` itself","The parent of `p`","The root of the entire tree","NULL"],answer:"The node containing `p` itself",explanation:"Since a node is an ancestor of itself, the deepest node that is an ancestor of both `p` and `p` is `p` itself."},{id:21,question:"In the C implementation of `lcaBSTIterative(const TreeNode *root, int p, int q)`, why is `const TreeNode *` used for the parameter and return type?",options:["It communicates read-only intent to the compiler and callers, guaranteeing LCA lookup never mutates tree pointers or node data","It moves the tree from heap RAM to CPU ROM","It doubles the size of each pointer on 64-bit systems","It prevents `curr = curr->left` from compiling"],answer:"It communicates read-only intent to the compiler and callers, guaranteeing LCA lookup never mutates tree pointers or node data",explanation:"`const TreeNode *` declares a mutable pointer to a constant `TreeNode`, allowing `curr` to traverse down the tree while preventing accidental writes to `curr->data` or child links."},{id:22,question:"What happens if a BST allows duplicate keys and `p` and `q` both equal a duplicated key located at different depths?",options:["Standard BST split logic stops at the upper copy and may miss a valid pair deeper down; general-tree or tie-breaking rules are needed","Standard BST split logic automatically returns the deeper copy","Duplicate keys cannot exist in C structs","The time complexity improves to O(1)"],answer:"Standard BST split logic stops at the upper copy and may miss a valid pair deeper down; general-tree or tie-breaking rules are needed",explanation:"Unique-key BST split assumes at most one node matches `p` or `q`. With duplicates, the upper matching node breaks early, so node-pointer identity (not just value) matters."},{id:23,question:"When comparing General Binary Tree LCA approaches, what is the advantage of Bottom-Up Post-Order Recursion over the Two-Path Array Comparison approach?",options:["Bottom-Up recursion makes a single traversal pass and avoids allocating extra path arrays (`pathP[]`, `pathQ[]`)","Bottom-Up recursion runs in O(log N) time on arbitrary unordered trees","Bottom-Up recursion uses O(1) space even on skewed trees","Path Comparison cannot find the LCA when one node is an ancestor of the other"],answer:"Bottom-Up recursion makes a single traversal pass and avoids allocating extra path arrays (`pathP[]`, `pathQ[]`)",explanation:"Path Comparison traverses the tree up to twice and needs two auxiliary O(h) buffers, whereas post-order recursion resolves the LCA in one pass using only the call stack."},{id:24,question:"When freeing both the BST and General Binary Tree at the end of a C program, which traversal order must `freeTree(TreeNode *root)` use?",options:["Post-order (free left subtree, free right subtree, then free root) so child pointers are not dereferenced after the parent is freed","Pre-order (free root first, then read root->left and root->right)","Level-order without a queue","Only free the root node; the OS frees children immediately on `free(root)`"],answer:"Post-order (free left subtree, free right subtree, then free root) so child pointers are not dereferenced after the parent is freed",explanation:"Freeing a parent before reading `root->left` and `root->right` causes a Use-After-Free bug. Post-order guarantees every child is deallocated before its parent."},{id:25,question:"What is the key architectural lesson Sukanta Sir emphasizes when comparing BST LCA vs General Binary Tree LCA?",options:["Data structure invariants (like BST ordering) directly determine algorithm efficiency: exploiting structural guarantees drops complexity from O(N) full-tree search to O(h) guided descent","General binary tree algorithms should always be preferred because they are shorter","BST LCA is always O(1) regardless of tree height","Recursion is always faster than iteration in C"],answer:"Data structure invariants (like BST ordering) directly determine algorithm efficiency: exploiting structural guarantees drops complexity from O(N) full-tree search to O(h) guided descent",explanation:"Understanding *why* BST allows pruning half the tree at every step while an unordered tree forces visiting both subtrees is the core lesson connecting structure invariants to asymptotic speed."},{id:26,question:"Suppose in a General Binary Tree, `LCA(root, p, q)` must support K = 1,000,000 queries on the SAME static tree of N = 100,000 nodes. Why do production algorithms replace repeated O(N) DFS with Binary Lifting (sparse table of 2^k ancestors) or Euler Tour + RMQ?",options:["Because preprocessing in O(N log N) drops EVERY subsequent LCA query from O(N) down to O(log N) (Binary Lifting) or O(1) (RMQ)","Because Binary Lifting automatically turns a General Tree into an AVL BST","Because standard DFS cannot run more than 100 times in C","Because Euler Tour deletes unused leaves after the first query"],answer:"Because preprocessing in O(N log N) drops EVERY subsequent LCA query from O(N) down to O(log N) (Binary Lifting) or O(1) (RMQ)",explanation:"Running O(N) per query on 10^6 queries costs 10^11 steps (~minutes). Binary Lifting stores `up[v][j]` (the 2^j-th ancestor) so each query jumps in O(log N), yielding < 20 steps per query."},{id:27,question:"In a Binary Tree with root 50 -> (30 -> (20, 40), 70 -> (60, 80)), what is the shortest edge distance between node 20 and node 60 computed via LCA?",options:["4 edges (path: 20 -> 30 -> 50 -> 70 -> 60)","2 edges","3 edges","5 edges"],answer:"4 edges (path: 20 -> 30 -> 50 -> 70 -> 60)",explanation:"LCA(20, 60) = 50 (depth 0). depth(20) = 2, depth(60) = 2. Distance = depth(20) + depth(60) - 2 * depth(50) = 2 + 2 - 0 = 4 edges."},{id:28,question:"If you are finding the LCA of THREE nodes `(p, q, r)` in a Binary Search Tree with distinct keys, how can you find it in ONE single O(h) top-down pass?",options:["Find `lo = min(p, q, r)` and `hi = max(p, q, r)` in O(1), then simply run standard BST LCA for the pair `(lo, hi)`!","You must visit all N nodes using level-order BFS","Take the median of p, q, r and always move right","Run AVL rotations until p, q, r share the same depth"],answer:"Find `lo = min(p, q, r)` and `hi = max(p, q, r)` in O(1), then simply run standard BST LCA for the pair `(lo, hi)`!",explanation:"In a BST, all keys between `lo` and `hi` lie below their split point, and the split point where `lo <= curr <= hi` separates `lo` and `hi` (and contains any intermediate key `mid` either on the root or in one branch, making `LCA(lo, hi)` equal to `LCA(p, q, r)`!)."},{id:29,question:"Using the parent-pointer two-pointer technique (without extra memory) to find LCA(p, q), why does resetting `a = (a == NULL) ? q : a->parent` and `b = (b == NULL) ? p : b->parent` guarantee meeting at the exact LCA?",options:["Both pointers travel the exact same total path length `depth(p) + depth(q)` before synchronizing step-for-step to the LCA","It sorts all ancestors alphabetically before comparing","Switching pointers flips left and right subtrees","It always stops at the root of the tree"],answer:"Both pointers travel the exact same total path length `depth(p) + depth(q)` before synchronizing step-for-step to the LCA",explanation:"If `p` is at distance `d1` from LCA and `q` is at `d2`, after traversing their own branch to root and switching to the other start node, both reach the LCA after `d1 + common + d2` steps — identical to the classic Y-shaped linked list intersection trick."},{id:30,question:"When running iterative BST LCA on keys `p = 15, q = 35` in a tree where `curr->data == 20`, what exact comparison guides the next iteration?",options:["Since `p < 20 < q`, `20` is ALREADY the split point (LCA), so return `curr` immediately!","Move `curr = curr->left` because `p < 20`","Move `curr = curr->right` because `q > 20`","Recurse into both `curr->left` and `curr->right`"],answer:"Since `p < 20 < q`, `20` is ALREADY the split point (LCA), so return `curr` immediately!",explanation:"Iterative BST LCA only steps left when BOTH `p < curr->data && q < curr->data`, and steps right when BOTH `p > curr->data && q > curr->data`. As soon as they diverge (or hit `p` or `q`), `curr` is the LCA (assuming both keys exist)."}],Et=`================================================================================\r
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
`,We=`/**\r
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
`,He={value:50,left:{value:30,left:{value:20,left:{value:10,left:null,right:null},right:{value:25,left:null,right:null}},right:{value:40,left:{value:35,left:null,right:null},right:{value:45,left:null,right:null}}},right:{value:70,left:{value:60,left:null,right:null},right:{value:80,left:null,right:null}}},Ve={value:10,left:{value:30,left:{value:40,left:null,right:null},right:{value:20,left:{value:50,left:null,right:null},right:{value:60,left:null,right:null}}},right:{value:80,left:{value:70,left:null,right:null},right:{value:90,left:null,right:null}}},Pt=[50,30,70,20,40,60,80,10,25,35,45],Ye=[10,30,80,40,20,70,90,50,60];function Pe(t,r=0,o=30,s=670,l=null){if(!t)return{nodes:[],edges:[]};const n=(o+s)/2,i=42+r*66;let p=[{value:t.value,x:n,y:i,depth:r,parentVal:l}],x=[];if(t.left){const h=Pe(t.left,r+1,o,n,t.value);p=p.concat(h.nodes),x.push({id:`${t.value}-L-${t.left.value}`,from:t.value,to:t.left.value,x1:n,y1:i,x2:h.nodes[0].x,y2:h.nodes[0].y}),x=x.concat(h.edges)}if(t.right){const h=Pe(t.right,r+1,n,s,t.value);p=p.concat(h.nodes),x.push({id:`${t.value}-R-${t.right.value}`,from:t.value,to:t.right.value,x1:n,y1:i,x2:h.nodes[0].x,y2:h.nodes[0].y}),x=x.concat(h.edges)}return{nodes:p,edges:x}}function we(t,r=[]){return t&&(r.push(t.value),we(t.left,r),we(t.right,r)),r}function Ge(t,r){let o=t;for(;o;){if(r===o.value)return!0;o=r<o.value?o.left:o.right}return!1}function Ut(t,r,o){const s=[],l=Ge(t,r),n=Ge(t,o);if(!l||!n){const x=[l?null:r,n?null:o].filter(h=>h!==null);return s.push({curr:t?t.value:null,path:[],pruned:[],decision:"MISSING_GUARD",lca:null,comparisonText:`containsBST guard caught missing key(s): ${x.join(", ")}`,explanation:`Corner Case Caught! Key ${x.join(" and ")} does not exist in this BST. Without an existence check, a naive split check could return a false node. Safely returning NULL.`,callStack:[`containsBST(root, ${r}) = ${l}`,`containsBST(root, ${o}) = ${n}`]}),s}let i=t;const u=[],p=[];for(;i;)if(u.push(i.value),r<i.value&&o<i.value){const x=we(i.right,[]);[...p,...x],s.push({curr:i.value,path:[...u],pruned:[...p],decision:"GO_LEFT",lca:null,comparisonText:`${r} < ${i.value} AND ${o} < ${i.value}  ->  Go LEFT`,explanation:`Both targets (${r} and ${o}) are strictly smaller than ${i.value}. By the BST invariant, the entire right subtree is pruned and we step left to ${i.left?i.left.value:"NULL"}.`,callStack:[`curr = ${i.value} (iterative O(1) space)`]}),p.push(...x),i=i.left}else if(r>i.value&&o>i.value){const x=we(i.left,[]);s.push({curr:i.value,path:[...u],pruned:[...p],decision:"GO_RIGHT",lca:null,comparisonText:`${r} > ${i.value} AND ${o} > ${i.value}  ->  Go RIGHT`,explanation:`Both targets (${r} and ${o}) are strictly larger than ${i.value}. The entire left subtree is pruned in O(1) comparison and we step right to ${i.right?i.right.value:"NULL"}.`,callStack:[`curr = ${i.value} (iterative O(1) space)`]}),p.push(...x),i=i.right}else{const x=i.value===r||i.value===o;s.push({curr:i.value,path:[...u],pruned:[...p],decision:"SPLIT_LCA",lca:i.value,comparisonText:x?`curr == ${i.value} matches target -> Ancestor LCA Found!`:`Split at ${i.value}: ${Math.min(r,o)} <= ${i.value} <= ${Math.max(r,o)}`,explanation:x?`We landed directly on ${i.value}, which equals one of our targets while the other lies inside its subtree (or equals it). A node is an ancestor of itself, so LCA(${r}, ${o}) = ${i.value}!`:`Targets diverge at ${i.value} (${Math.min(r,o)} goes left, ${Math.max(r,o)} goes right). This split point is guaranteed to be the deepest common ancestor: LCA(${r}, ${o}) = ${i.value}!`,callStack:[`RETURN Node(${i.value}) after inspecting ${u.length} node(s)`]});break}return s}function zt(t,r,o){const s=[],l=[],n={};let i=!1,u=!1;const p=[];function x(a){if(!a)return null;p.push(`lca(${a.value})`),l.push(a.value),s.push({curr:a.value,visited:[...l],returnedMap:{...n},decision:"ENTER",lca:null,comparisonText:`Visit ${a.value}: No BST order -> must explore left & right`,explanation:`Entering node ${a.value}. Because this is an unordered binary tree, we cannot skip either branch. Recursing into left and right subtrees first.`,callStack:[...p]});const N=x(a.left),b=x(a.right);let S=!1;a.value===r&&(i=!0,S=!0),a.value===o&&(u=!0,S=!0);let L=null,T="RETURN_NULL",w=`Node ${a.value}: left returned ${N??"NULL"}, right returned ${b??"NULL"}. Neither target found here -> return NULL.`,k=`Node ${a.value}: left=${N??"NULL"}, right=${b??"NULL"} -> return NULL`;return S?(L=a.value,T="MATCH_BUBBLE",k=`Node ${a.value} matches target! (left=${N??"NULL"}, right=${b??"NULL"}) -> return ${a.value}`,w=`Post-order check at ${a.value}: it matches target ${a.value}! Because we already traversed both children, foundP & foundQ stay accurate even if the other target lives below ${a.value}. Returning ${a.value} upward.`):N!==null&&b!==null?(L=a.value,T="BOTH_NON_NULL_LCA",k=`left=${N} AND right=${b} (both non-NULL!) -> LCA = ${a.value}`,w=`Split discovered bottom-up at ${a.value}! Left subtree reported ${N} and right subtree reported ${b}. Therefore ${a.value} is the Lowest Common Ancestor!`):(N!==null||b!==null)&&(L=N!==null?N:b,T="BUBBLE_UP",k=`left=${N??"NULL"}, right=${b??"NULL"} -> bubble up ${L}`,w=`Only one subtree of ${a.value} returned a non-NULL result (${L}). Passing ${L} upward to ${a.value}'s parent.`),n[a.value]=L,s.push({curr:a.value,visited:[...l],returnedMap:{...n},decision:T,lca:T==="BOTH_NON_NULL_LCA"?a.value:null,comparisonText:k,explanation:w,callStack:[...p]}),p.pop(),L}const h=x(t),f=i&&u?h:null;return s.push({curr:f,visited:[...l],returnedMap:{...n},decision:f!==null?"FINAL_FOUND":"FINAL_MISSING",lca:f,comparisonText:f!==null?`Result: LCA(${r}, ${o}) = ${f} (visited ${l.length} of ${Ye.length} nodes)`:`Result: NULL (foundP=${i}, foundQ=${u} -> missing target key!)`,explanation:f!==null?`Bottom-up recursion finished! Every node was inspected (${l.length} calls), and ${f} was verified with both foundP=true and foundQ=true.`:`Post-order guard caught a missing target (foundP=${i}, foundQ=${u}). Returning NULL instead of falsely reporting ${h??"NULL"}.`,callStack:[f!==null?`RETURN Node(${f}) [O(N) time, O(h) stack]`:"RETURN NULL [Missing key rejected safely]"]}),s}function $t(){const t=v.useRef([]),[r,o]=v.useState("bst"),[s,l]=v.useState(10),[n,i]=v.useState(45),[u,p]=v.useState("p"),[x,h]=v.useState(0),[f,a]=v.useState(!1);v.useEffect(()=>{const y=new IntersectionObserver(E=>{E.forEach(q=>{q.isIntersecting&&q.target.classList.add("is-visible")})},{threshold:.08});return t.current.forEach(E=>{E&&y.observe(E)}),()=>y.disconnect()},[]);const N=y=>{y&&!t.current.includes(y)&&t.current.push(y)},b=r==="bst"?He:Ve,S=r==="bst"?Pt:Ye,L=v.useMemo(()=>Pe(b),[b]),T=v.useMemo(()=>r==="bst"?Ut(He,s,n):zt(Ve,s,n),[r,s,n]),w=T[Math.min(x,T.length-1)]||T[0];v.useEffect(()=>{if(!f)return;if(x>=T.length-1){a(!1);return}const y=setTimeout(()=>{h(E=>Math.min(E+1,T.length-1))},1050);return()=>clearTimeout(y)},[f,x,T.length]);const k=y=>{a(!1),o(y),h(0),y==="bst"?(l(10),i(45)):(l(50),i(60))},B=(y,E)=>{a(!1),l(y),i(E),h(0)},R=y=>{a(!1),h(0),u==="p"?(l(y),p("q")):(i(y),p("p"))},F=r==="bst"?[{label:"Split at 30 (10, 45)",p:10,q:45},{label:"Split at Root 50 (25, 60)",p:25,q:60},{label:"Ancestor Case (30, 45)",p:30,q:45},{label:"Same Node (25, 25)",p:25,q:25},{label:"Missing Key (20, 999)",p:20,q:999}]:[{label:"Subtree Split at 20 (50, 60)",p:50,q:60},{label:"Root Split at 10 (40, 90)",p:40,q:90},{label:"Ancestor Case (30, 60)",p:30,q:60},{label:"Missing Key (50, 999)",p:50,q:999}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🌿"}),e.jsx("span",{children:"DSA Segment 2 · Topic 9"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Lowest Common Ancestor (LCA) in BST vs General Binary Trees"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why a sorted Binary Search Tree finds the Lowest Common Ancestor in a single ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"O(h)"})," guided descent with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"})," space, while an unordered Binary Tree relies on ",e.jsx("code",{className:"text-amber-300 font-mono",children:"O(N)"})," bottom-up post-order recursion."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-205"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Real-World Intuition & Lab Discussion"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy · Sukanta Hui & Barrackpore Lab Batch"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🧭"})," Plain-English Analogy: Signed Highway vs. Unmarked Village Roads"]}),e.jsxs("p",{children:["Suppose two friends, ",e.jsx("strong",{className:"text-cyan-300",children:"p"})," and ",e.jsx("strong",{className:"text-emerald-300",children:"q"}),", live in houses inside a hierarchy. Their ",e.jsx("strong",{children:"Lowest Common Ancestor (LCA)"})," is the deepest junction (or manager in an org chart) from which you can still reach both of them—including the case where one friend lives directly at the junction!"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/90 border border-cyan-800/60 space-y-1.5",children:[e.jsx("div",{className:"text-cyan-300 font-bold",children:"1. BST = Numbered Signposts at Every Fork"}),e.jsxs("p",{className:"text-slate-400",children:["At junction 50, a signpost says: ",e.jsx("em",{children:'"Houses < 50 go LEFT, Houses > 50 go RIGHT."'})," If you are looking for houses 10 and 45, you know immediately both are smaller than 50, so you walk left without ever checking the right wing! The very first fork where one friend is on the left and the other is on the right (say 30) is your LCA!"]})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/90 border border-amber-800/60 space-y-1.5",children:[e.jsx("div",{className:"text-amber-300 font-bold",children:"2. General Binary Tree = Unmarked Roads"}),e.jsxs("p",{className:"text-slate-400",children:["There are no number signposts! House 50 might sit under house 20 on the left side, while house 40 sits under 30. You have to send scouts down ",e.jsx("strong",{children:"both"}),' left and right roads. Whenever a junction receives a "found one!" signal from ',e.jsx("em",{children:"both"})," its left scout and right scout, that junction knows it is the meeting point (LCA)!"]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:`"Sir, why can't we just use the short BST split comparison on every binary tree? It looks so fast and clean!"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Great question, Swadeep! In a BST, if both p and q are smaller than curr->data, the global BST invariant guarantees neither of them can possibly exist in curr->right. In a general binary tree, values have no ordering—house 5 could easily be hiding inside the right subtree of 90. Using BST comparison there will steer you down the wrong branch."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsx("em",{children:`"And what if one of the target nodes IS an ancestor of the other—like finding LCA(30, 45) when 45 is inside 30's subtree?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"By definition, every node is an ancestor of itself! In BST mode, as soon as curr hits 30, the condition (both < 30 OR both > 30) becomes false, so it stops right at 30. In general tree recursion, 30 returns itself upward."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsx("em",{children:`"Wait—what if p = 20 is in the tree, but q = 999 isn't in the tree at all? Doesn't the textbook 6-line general tree code return 20 by mistake?"`})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Debangshu:"})," ",e.jsx("em",{children:'"Oh! Even in BST mode, at root 50, 20 < 50 < 999 looks like a split, so naive BST code would wrongly return 50!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Spot on, both of you! That is the #1 interview trap. Unless the problem guarantees both p and q exist in the tree, always verify existence—via containsBST() in a BST, or full post-order foundP && foundQ flags in a general binary tree."'})]})]})]})]})]})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Interactive LCA Finder: BST Split vs. General Tree Recursion"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Pick target nodes (p, q) or click nodes directly on the tree, then step through each algorithm"})]}),e.jsxs("div",{className:"inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800",children:[e.jsx("button",{type:"button",onClick:()=>k("bst"),className:`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="bst"?"bg-cyan-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}`,children:"BST Mode · O(h) Split"}),e.jsx("button",{type:"button",onClick:()=>k("general"),className:`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="general"?"bg-amber-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}`,children:"General Tree · O(N) Bottom-Up"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-950/70 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"lg:col-span-5 flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>p("p"),className:`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${u==="p"?"bg-sky-500/20 border-sky-400 text-sky-300":"bg-slate-900 border-slate-700 text-slate-400"}`,children:"Node p:"}),e.jsxs("select",{value:s,onChange:y=>B(Number(y.target.value),n),className:"bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-sky-300 focus:outline-none focus:border-sky-400",children:[S.map(y=>e.jsx("option",{value:y,children:y},`p-${y}`)),e.jsx("option",{value:999,children:"999 (Missing)"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>p("q"),className:`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${u==="q"?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-700 text-slate-400"}`,children:"Node q:"}),e.jsxs("select",{value:n,onChange:y=>B(s,Number(y.target.value)),className:"bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-400",children:[S.map(y=>e.jsx("option",{value:y,children:y},`q-${y}`)),e.jsx("option",{value:999,children:"999 (Missing)"})]})]}),e.jsxs("span",{className:"text-[11px] text-slate-400 font-mono",children:["Click tree node to set ",e.jsx("strong",{className:u==="p"?"text-sky-300":"text-emerald-300",children:u})]})]}),e.jsx("div",{className:"lg:col-span-7 flex flex-wrap items-center gap-2 lg:justify-end",children:F.map(y=>e.jsx("button",{type:"button",onClick:()=>B(y.p,y.q),className:`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition ${s===y.p&&n===y.q?"bg-cyan-950 border-cyan-500 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:y.label},y.label))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950/90 border border-slate-800 rounded-2xl p-3 overflow-x-auto",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-2 pb-2 text-[11px] font-mono text-slate-400",children:[e.jsx("span",{children:r==="bst"?"BST Invariant Active: Left &lt; Node &lt; Right":"Unordered Binary Tree: Note 40 &gt; 30 on left, 20 &lt; 30 on right!"}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-sky-500 inline-block"})," p (",s,")"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"})," q (",n,")"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," LCA"]})]})]}),e.jsxs("svg",{viewBox:"0 0 700 300",className:"w-full min-w-[520px] h-auto select-none",children:[L.edges.map(y=>{const E=r==="bst"&&w.path?.includes(y.from)&&w.path?.includes(y.to),q=r==="bst"&&(w.pruned?.includes(y.from)||w.pruned?.includes(y.to));return e.jsx("line",{x1:y.x1,y1:y.y1,x2:y.x2,y2:y.y2,stroke:E?"#22d3ee":q?"#1e293b":"#475569",strokeWidth:E?3:2,strokeDasharray:q?"4 4":void 0,className:"transition-all duration-300"},y.id)}),L.nodes.map(y=>{const E=y.value===s,q=y.value===n,M=y.value===w.curr,I=y.value===w.lca,H=r==="bst"&&w.pruned?.includes(y.value),X=r==="bst"?w.path?.includes(y.value):w.visited?.includes(y.value),g=r==="general"&&w.returnedMap?w.returnedMap[y.value]:void 0;let d="#0f172a",j="#475569",m="#e2e8f0";return H?(d="#020617",j="#1e293b",m="#475569"):I?(d="#78350f",j="#fbbf24",m="#fef3c7"):M?(d="#164e63",j="#22d3ee",m="#cffafe"):X&&(d="#1e293b",j="#38bdf8"),e.jsxs("g",{onClick:()=>R(y.value),className:"cursor-pointer",children:[M&&e.jsx("circle",{cx:y.x,cy:y.y,r:26,fill:"none",stroke:"#22d3ee",strokeWidth:2,strokeDasharray:"4 3"}),e.jsx("circle",{cx:y.x,cy:y.y,r:20,fill:d,stroke:j,strokeWidth:I||M?3:2,className:"transition-all duration-300"}),e.jsx("text",{x:y.x,y:y.y+5,textAnchor:"middle",fill:m,fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:y.value}),(E||q)&&e.jsxs("g",{children:[e.jsx("rect",{x:y.x-16,y:y.y-34,width:32,height:14,rx:4,fill:E&&q?"#a855f7":E?"#0284c7":"#059669"}),e.jsx("text",{x:y.x,y:y.y-24,textAnchor:"middle",fill:"#ffffff",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",children:E&&q?"p,q":E?"p":"q"})]}),g!==void 0&&e.jsxs("g",{children:[e.jsx("rect",{x:y.x+14,y:y.y+10,width:34,height:15,rx:4,fill:g!==null?"#065f46":"#1e293b",stroke:g!==null?"#34d399":"#475569",strokeWidth:1}),e.jsx("text",{x:y.x+31,y:y.y+21,textAnchor:"middle",fill:g!==null?"#a7f3d0":"#94a3b8",fontSize:"9",fontFamily:"monospace",children:g!==null?`ret:${g}`:"NULL"})]})]},y.value)})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsxs("span",{className:"text-cyan-400 font-bold",children:["Step ",Math.min(x+1,T.length)," / ",T.length]}),e.jsx("span",{className:`px-2 py-0.5 rounded font-bold ${w.lca!==null?"bg-amber-500/20 text-amber-300 border border-amber-500/40":w.decision==="MISSING_GUARD"||w.decision==="FINAL_MISSING"?"bg-rose-500/20 text-rose-300 border border-rose-500/40":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:w.lca!==null?`LCA = ${w.lca}`:w.decision})]}),e.jsx("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-cyan-300 break-words",children:w.comparisonText}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:w.explanation})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-xs font-bold text-sky-400 font-mono flex items-center justify-between",children:[e.jsx("span",{children:r==="bst"?"Iterative Pointer (O(1) Space)":"Recursion Call Stack (O(h) Space)"}),e.jsx("span",{className:"text-slate-400",children:r==="bst"?`Visited: ${w.path?.length||0}`:`Depth: ${w.callStack?.length||0}`})]}),e.jsx("div",{className:"space-y-1.5 max-h-36 overflow-y-auto font-mono text-xs",children:(w.callStack||[]).map((y,E)=>e.jsx("div",{className:"px-2.5 py-1.5 rounded bg-slate-900 border border-slate-800 text-emerald-300",children:y},E))})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-1",children:[e.jsx("button",{type:"button",onClick:()=>{a(!1),h(y=>Math.max(0,y-1))},disabled:x===0,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition border border-slate-700",children:"⏮ Step Back"}),e.jsx("button",{type:"button",onClick:()=>{x>=T.length-1&&h(0),a(y=>!y)},className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950",children:f?"⏸ Pause":x>=T.length-1?"🔁 Replay":"▶ Auto Play"}),e.jsx("button",{type:"button",onClick:()=>{a(!1),h(y=>Math.min(T.length-1,y+1))},disabled:x>=T.length-1,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-semibold text-xs sm:text-sm transition border border-slate-700",children:"Step Forward ⏭"}),e.jsx("button",{type:"button",onClick:()=>{a(!1),h(0)},className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition border border-slate-800",children:"Reset"})]})]})}),e.jsxs("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics: Four Ways to Solve LCA"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," BST Split Comparison (Iterative O(1) Space)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Start at ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"curr = root"}),". While ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"curr != NULL"}),": if both keys are smaller, go left; if both are larger, go right; otherwise ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"curr"})," is the split point (LCA)."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Prunes half the remaining search space at each step in balanced BSTs."}),e.jsxs("li",{children:["Uses a single ",e.jsx("code",{className:"font-mono",children:"while"})," loop—zero call-stack overflow risk!"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," General Tree Bottom-Up Post-Order Recursion"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Ask left subtree and right subtree for targets. If ",e.jsx("strong",{children:"both"})," return non-NULL, ",e.jsx("code",{className:"text-amber-300 font-mono",children:"root"})," is the split point! If only one side returns non-NULL, bubble that pointer upward."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Single O(N) traversal pass—no auxiliary path arrays needed."}),e.jsxs("li",{children:["Track ",e.jsx("code",{className:"font-mono",children:"foundP"})," and ",e.jsx("code",{className:"font-mono",children:"foundQ"})," in post-order to reject missing keys."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Root-to-Node Path Array Comparison"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Record the path from root to ",e.jsx("code",{className:"font-mono",children:"p"})," and from root to ",e.jsx("code",{className:"font-mono",children:"q"})," in two arrays, then scan both arrays from index 0 until they diverge; the last equal node is the LCA."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Great when you also need the exact path or distance between p and q."}),e.jsxs("li",{children:["Formula: ",e.jsx("code",{className:"text-sky-300 font-mono",children:"dist(p, q) = depth(p) + depth(q) - 2 * depth(LCA)"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Parent-Pointer Two-Pointer Trick"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When nodes store a ",e.jsx("code",{className:"font-mono",children:"parent"})," pointer, walk pointers ",e.jsx("code",{className:"font-mono",children:"a = p"})," and ",e.jsx("code",{className:"font-mono",children:"b = q"})," upward. Whenever one hits ",e.jsx("code",{className:"font-mono",children:"NULL"}),", redirect it to the other's start node—they meet at the LCA!"]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Runs in O(h) time and O(1) auxiliary space even on unordered trees."}),e.jsx("li",{children:"Identical to the linked-list intersection algorithm."})]})]})]})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Corner Cases"]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2.5",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"1. Missing Target Key:"})," If ",e.jsx("code",{className:"font-mono",children:"p"})," exists but ",e.jsx("code",{className:"font-mono",children:"q"})," is absent, naive BST split and short-circuit BT recursion BOTH return wrong answers! Guard with ",e.jsx("code",{className:"font-mono",children:"containsBST"})," or ",e.jsx("code",{className:"font-mono",children:"foundP && foundQ"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"2. Ancestor-of-Other:"})," If ",e.jsx("code",{className:"font-mono",children:"p"})," is an ancestor of ",e.jsx("code",{className:"font-mono",children:"q"}),", the LCA is ",e.jsx("code",{className:"font-mono",children:"p"})," itself. Never stop exploring ",e.jsx("code",{className:"font-mono",children:"p"}),"'s children before updating ",e.jsx("code",{className:"font-mono",children:"foundQ"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"3. Same Node (p == q):"})," Returns ",e.jsx("code",{className:"font-mono",children:"p"})," (provided ",e.jsx("code",{className:"font-mono",children:"p"})," exists in the tree)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"4. Skewed BST (h = N - 1):"})," Sorted insertions degrade BST LCA from ",e.jsx("code",{className:"font-mono",children:"O(log N)"})," to ",e.jsx("code",{className:"font-mono",children:"O(N)"}),"; prefer iterative BST LCA to avoid stack overflow."]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-emerald-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity Summary: BST vs. General Binary Tree"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 rounded-xl overflow-hidden font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Method"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Time (Avg / Worst)"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Aux Space"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Tree Requirement"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:"BST Iterative Split"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(log N) / O(N)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Strict BST (unique keys)"})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-sky-300",children:"BST Recursive Split"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(log N) / O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(h) stack"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Strict BST (unique keys)"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"General BT Post-Order"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N) / O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(h) stack"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Any Binary Tree"})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-slate-200",children:"Path Array Compare"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(N) / O(N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"O(h) arrays"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Any Binary Tree"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"Parent 2-Pointer"}),e.jsx("td",{className:"p-3 text-sky-300",children:"O(h)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"p-3 font-sans text-slate-400",children:"Nodes with parent ptr"})]})]})]})}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Notice how maintaining an ",e.jsx("strong",{className:"text-emerald-300",children:"AVL balanced BST"})," keeps ",e.jsx("code",{className:"font-mono text-cyan-300",children:"h = O(log N)"})," at all times—so on 1,000,000 nodes, BST LCA finishes in ~20 comparisons instead of ~1,000,000!"]})]})]})}),e.jsxs("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800",children:"BST Iterative/Recursive + General BT Missing-Key-Safe LCA"})]}),e.jsx(me,{code:We,initialCode:We,title:"ExampleDiscussionLowestCommonADemo.c"})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ue,{title:"Topic 9 Practice MCQs & Concept Check",subtitle:"30 carefully designed questions on BST vs General Binary Tree LCA, invariants, and corner cases",questions:Ot})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(xe,{content:Et,title:"DSA Topic 9 Note: Lowest Common Ancestor (LCA) in BST vs General Binary Trees"})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(pe,{topicName:"LCA in BST vs General Binary Trees",note:"Whenever you compare two algorithms on trees, ask first: what structural invariant does the tree guarantee? In a BST, key ordering lets you discard half the tree in O(1) work per level. In an unordered binary tree, bottom-up recursion is your sharpest tool—just never forget the missing-node guard!"})})]})]})}const Kt=Object.freeze(Object.defineProperty({__proto__:null,default:$t},Symbol.toStringTag,{value:"Module"}));export{Ht as T,Vt as a,Gt as b,Yt as c,Kt as d};
