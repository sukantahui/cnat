import{b as n,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as L}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as y}from"./FAQTemplate-16IfroqC.js";import{P as R}from"./PlainTextPrint-C6NaUtnE.js";import{E as A}from"./EditableCCodeBlock-D9fKez7r.js";import{d as g,h as j,A as k,a as w,c as V,b as v,j as T,f as O}from"./avlShared-DDxySpOe.js";import{T as C,ab as D,bi as S,o as E,p as F,a1 as I}from"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const B=[{id:1,level:"basic",question:"How many rotations can a SINGLE AVL deletion trigger in the worst case?",shortAnswer:"Up to O(log N) rotations propagating up from the deleted node's parent to the Root!",explanation:"Rotating an unbalanced subtree in L+1/L-1/R-1/R+1 can reduce its height by 1, unbalancing its parent and cascading upward.",hint:"Insertion = at most 1; Deletion = up to O(log N)."},{id:2,level:"moderate",question:"Why can't AVL deletion classify rotations using `key < root->left->key` like Insertion does?",shortAnswer:"Because the deleted key came from the SHORTER subtree that shrank — the imbalance lives on the OPPOSITE surviving child, whose shape only `getBF(child)` knows!",explanation:"After deleting from `right`, `left` is now too tall; checking `getBF(root->left)` tells us whether `left` is left-heavy (`>= 0`) or right-heavy (`< 0`).",hint:"Key was deleted from the opposite side!"},{id:3,level:"moderate",question:"When `bf(root) == +2` and `bf(root->left) == 0` (`L0` case after right-subtree deletion), which rotation runs and does height shrink?",shortAnswer:"LL Single Right Rotation runs, and the subtree height does NOT shrink — so no further rotations occur above!",explanation:"Because child BF=0 means both branches of left are equal, lifting left keeps the total height equal to pre-deletion.",hint:"L0 stops cascading immediately!"},{id:4,level:"moderate",question:"In C, after replacing a 2-child node with its Inorder Successor `succ->key`, why must you update height and rebalance at THAT node too?",shortAnswer:"Removing `succ` from `root->right` may shrink `root->right`'s height, turning `root` into BF = +2!",explanation:"So rebalancing MUST run after recursive `root->right = deleteAVL(root->right, succ->key);`.",hint:"Successor deletion happens inside the right subtree."},{id:5,level:"basic",question:"What is the overall Time Complexity of a single AVL Deletion (even with O(log N) cascading rotations)?",shortAnswer:"Still O(log N)! Each ancestor up the path does O(1) rotation work, summing to O(h) = O(log N).",explanation:"Even in the worst case of rotating at every level from leaf to root, O(log N) × O(1) = O(log N).",hint:"One upward pass of height O(log N)."},{id:6,level:"basic",question:"In R+1 deletion case (`bf(root) == -2`, `bf(root->right) == +1`), which rotation runs?",shortAnswer:"RL Double Rotation: `RightRotate(root->right)` followed by `LeftRotate(root)`!",explanation:"Same logic as RL insertion because parent is negative (-2) and right child is positive (+1).",hint:"Opposite signs (-2, +1) -> RL Double Rotation."},{id:7,level:"moderate",question:"Why do Fibonacci Min-AVL trees trigger the maximum number of cascading rotations during deletion?",shortAnswer:"Deleting a leaf in the shorter subtree shrinks its height while every ancestor along the spine has BF = +1 (changing to +2!), propagating rotations upward!",explanation:"All internal nodes sit right on the edge of imbalance (+1 or -1).",hint:"Look at BF values on a Fibonacci AVL tree: all +1!"},{id:8,level:"basic",question:"What happens if we try to delete a missing key `999` from an AVL tree?",shortAnswer:"Recursion hits `NULL`, returns `NULL`, no heights change, zero rotations occur — total O(log N) time.",explanation:"Only modified paths get checked for rotations.",hint:"Base case `if (!root) return NULL;`."},{id:9,level:"moderate",question:"In standard AVL deletion, can you replace a 2-child node with its Inorder Predecessor (`findMax(root->left)`) instead of Inorder Successor?",shortAnswer:"YES! Both are valid BST replacements as long as you rebalance along the left subtree path afterward.",explanation:"Just replace with `pred->key`, call `root->left = deleteAVL(root->left, pred->key)`, then run the same 4 BF rotation checks.",hint:"Mirror image works identically!"},{id:10,level:"advanced",question:"Between AVL Deletion and Red-Black Tree Deletion, which one does fewer rotations on average?",shortAnswer:"Red-Black Trees guarantee at most 3 rotations on deletion (O(1) rotations), whereas AVL can do up to O(log N) rotations — though AVL keeps searches faster!",explanation:"That's why Red-Black Trees power Linux `epoll`/C++ `std::map` (frequent writes), while AVL excels when lookups dominate writes.",hint:"Strict balance costs slightly more rotations on delete."}],H=`================================================================================
TOPIC 4: AVL DELETION & MULTI-ROTATION REBALANCING
================================================================================
1. WHY AVL DELETION DIFFERS FROM AVL INSERTION:
   • Insertion needs AT MOST ONE rotation event (single or double).
   • Deletion CAN shrink the rotated subtree's height by 1 (in L+1, L-1, R-1,
     R+1 cases), forcing higher ancestors ALL THE WAY TO THE ROOT to rotate!
   • Total worst-case rotations on a single AVL delete: O(log N).

2. WHY DO WE CHECK \`getBF(root->left)\` INSTEAD OF \`key\`?
   On deletion, \`key\` is GONE, so we inspect the surviving taller child's BF:
   • When \`bf > +1\` (deletion shrunk right subtree):
       - \`getBF(left) >= 0\` (L0 or L+1): RightRotate(root)
       - \`getBF(left) < 0\`  (L-1):       LeftRotate(left) + RightRotate(root)
   • When \`bf < -1\` (deletion shrunk left subtree):
       - \`getBF(right) <= 0\` (R0 or R-1): LeftRotate(root)
       - \`getBF(right) > 0\`  (R+1):       RightRotate(right) + LeftRotate(root)

3. NOTE ON L0 / R0:
   If \`getBF(child) == 0\`, a Single Rotation restores balance AND keeps the
   subtree height unchanged (stopping propagation upward immediately!).
================================================================================
`,b=`/*
 * Topic 4: AVL Deletion & Multi-Rotation Rebalancing (L0, L+1, L-1, R0, R-1, R+1)
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode {
    int key, height;
    struct AVLNode *left, *right;
} AVLNode;

int h(AVLNode *n) { return n ? n->height : 0; }
int maxInt(int a, int b) { return a > b ? a : b; }
int getBF(AVLNode *n) { return n ? h(n->left) - h(n->right) : 0; }

AVLNode *mk(int k) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = k; n->height = 1; n->left = n->right = NULL;
    return n;
}

AVLNode *rightRotate(AVLNode *y) {
    AVLNode *x = y->left, *T2 = x->right;
    x->right = y; y->left = T2;
    y->height = 1 + maxInt(h(y->left), h(y->right));
    x->height = 1 + maxInt(h(x->left), h(x->right));
    return x;
}

AVLNode *leftRotate(AVLNode *x) {
    AVLNode *y = x->right, *T2 = y->left;
    y->left = x; x->right = T2;
    x->height = 1 + maxInt(h(x->left), h(x->right));
    y->height = 1 + maxInt(h(y->left), h(y->right));
    return y;
}

AVLNode *insertAVL(AVLNode *n, int key) {
    if (!n) return mk(key);
    if (key < n->key) n->left = insertAVL(n->left, key);
    else if (key > n->key) n->right = insertAVL(n->right, key);
    else return n;
    n->height = 1 + maxInt(h(n->left), h(n->right));
    int bf = getBF(n);
    if (bf > 1 && key < n->left->key) return rightRotate(n);
    if (bf < -1 && key > n->right->key) return leftRotate(n);
    if (bf > 1 && key > n->left->key) { n->left = leftRotate(n->left); return rightRotate(n); }
    if (bf < -1 && key < n->right->key) { n->right = rightRotate(n->right); return leftRotate(n); }
    return n;
}

AVLNode *minNode(AVLNode *n) { while (n && n->left) n = n->left; return n; }

/* AVL Deletion: Uses child Balance Factor (L0/L+1/L-1, R0/R-1/R+1) and may cascade O(log N) rotations! */
AVLNode *deleteAVL(AVLNode *root, int key) {
    if (!root) return NULL;

    if (key < root->key) root->left = deleteAVL(root->left, key);
    else if (key > root->key) root->right = deleteAVL(root->right, key);
    else {
        if (!root->left || !root->right) {
            AVLNode *tmp = root->left ? root->left : root->right;
            free(root);
            return tmp;
        }
        AVLNode *succ = minNode(root->right);
        root->key = succ->key;
        root->right = deleteAVL(root->right, succ->key);
    }

    root->height = 1 + maxInt(h(root->left), h(root->right));
    int bf = getBF(root);

    /* Left-heavy after deletion from right subtree (L0, L+1, L-1) */
    if (bf > 1 && getBF(root->left) >= 0) {
        printf("  [Delete L0/L+1] RightRotate(%d)\\n", root->key);
        return rightRotate(root);
    }
    if (bf > 1 && getBF(root->left) < 0) {
        printf("  [Delete L-1 (LR)] LeftRotate(%d) + RightRotate(%d)\\n", root->left->key, root->key);
        root->left = leftRotate(root->left);
        return rightRotate(root);
    }
    /* Right-heavy after deletion from left subtree (R0, R-1, R+1) */
    if (bf < -1 && getBF(root->right) <= 0) {
        printf("  [Delete R0/R-1] LeftRotate(%d)\\n", root->key);
        return leftRotate(root);
    }
    if (bf < -1 && getBF(root->right) > 0) {
        printf("  [Delete R+1 (RL)] RightRotate(%d) + LeftRotate(%d)\\n", root->right->key, root->key);
        root->right = rightRotate(root->right);
        return leftRotate(root);
    }
    return root;
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 10, 35, 45, 75, 5};
    AVLNode *root = NULL;
    for (int i = 0; i < 12; i++) root = insertAVL(root, keys[i]);

    printf("Delete 75 (Triggers rebalancing up the tree!):\\n");
    root = deleteAVL(root, 75);
    printf("Delete 60:\\n");
    root = deleteAVL(root, 60);

    printf("Inorder after deletions: "); inorder(root); printf("\\n");
    return 0;
}
`;function z(){const[r,s]=n.useState(()=>g(5)),[c,a]=n.useState("120"),[m,i]=n.useState(["Loaded Fibonacci Min-AVL Tree (Height 5, 12 nodes). Click node 120 (or 110) to trigger CASCADING AVL Deletion rotations!"]),[l,f]=n.useState(!1),h=(t=null)=>{const o=t!==null?t:parseInt(c,10);if(isNaN(o))return;const d=T(r,o);s(d.root),i(N=>[`Delete ${o}: ${d.events.length?d.events.join(" -> "):"Key not found"}`,...N].slice(0,8))},x=()=>{s(g(5)),a("120"),i(["Reset to Fibonacci Min-AVL (12 nodes). Delete 120 to watch multi-level rotation!"])},p=()=>{let t=null;for(const o of[50,30,70,20,40,60,80,10])t=O(t,o).root;s(t),a("70"),i(["Loaded standard AVL tree. Try deleting 60 then 80 to see R0/R-1/L0 cases!"])},u=n.useMemo(()=>j(r),[r]);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/60 border border-rose-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 4"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold",children:"L0 / L+1 / L-1 · MULTI-ROTATION CASCADES"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["AVL Deletion: ",e.jsx("span",{className:"text-rose-400",children:"Cascading Rebalancing"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Unlike insertion, deleting a single node in an AVL tree can trigger ",e.jsx("strong",{children:"multiple rotations climbing back up to the Root"})," (",e.jsx("code",{className:"font-mono text-amber-300",children:"O(log N)"})," rotations). Click any node below to watch AVL Deletion rebalance!"]}),e.jsx(k,{current:4})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-rose-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive AVL Deletion & Multi-Rotation Visualizer"}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:x,className:"px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 font-bold",children:"Load Fibonacci Cascade Tree"}),e.jsx("button",{type:"button",onClick:p,className:"px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200",children:"Load Balanced 8-Node Tree"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("input",{type:"number",value:c,onChange:t=>a(t.target.value),placeholder:"Key to delete",className:"w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"}),e.jsxs("button",{type:"button",onClick:()=>h(null),className:"px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1",children:[e.jsx(C,{className:"w-4 h-4"})," Delete Key (or Click Node)"]}),e.jsxs("button",{type:"button",onClick:x,className:"ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300 flex items-center gap-1",children:[e.jsx(D,{className:"w-3.5 h-3.5"})," Reset"]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsx("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(w,{tree:r,showBF:!0,showHeight:!0,onNodeClick:t=>h(t)})}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-rose-300 font-mono",children:"Deletion & Cascade Log"}),e.jsx("div",{className:"space-y-1.5 font-mono text-[11px] max-h-52 overflow-y-auto",children:m.map((t,o)=>e.jsx("div",{className:`p-2 rounded-lg border ${o===0?"bg-rose-950/40 border-rose-500/40 text-rose-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:t},o))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1 font-mono",children:[e.jsxs("div",{children:["Nodes: ",e.jsx("strong",{className:"text-white",children:V(r)})," | Height: ",e.jsx("strong",{className:"text-amber-300",children:v(r)})]}),e.jsxs("div",{className:"text-slate-400",children:["Inorder: [",u.join(", "),"]"]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"w-6 h-6 text-amber-400"})," The 6 Deletion Cases (R0, R-1, R+1 / L0, L+1, L-1)"]}),e.jsxs("button",{type:"button",onClick:()=>f(t=>!t),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[l?e.jsx(E,{className:"w-4 h-4"}):e.jsx(F,{className:"w-4 h-4"}),l?"Hide Exam Question":"Show Exam Question"]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs font-mono text-left border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-950 text-amber-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Case"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Condition"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Rotation"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Continues Cascading Up?"})]})}),e.jsxs("tbody",{className:"text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-300",children:"L0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=+2, bf(left)=0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"RightRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-400",children:"NO (Stops!)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"L+1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=+2, bf(left)=+1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"RightRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"L-1 (LR)"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=+2, bf(left)=-1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"LR Double"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-300",children:"R0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=-2, bf(right)=0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"LeftRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-400",children:"NO (Stops!)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"R-1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=-2, bf(right)=-1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"LeftRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"R+1 (RL)"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=-2, bf(right)=+1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"RL Double"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]})]})]})}),l&&e.jsx("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300",children:"Example: On the Fibonacci Min-AVL (Height 5, 12 nodes), deleting node 120 shrinks node 110, forcing L+1 RightRotate(100) AND cascading up to RightRotate(80)! Try clicking node 120 in the visualizer above to watch it live!"})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx(I,{className:"w-6 h-6"})," C Code: Complete AVL Deletion with Rebalancing"]}),e.jsx(A,{code:b,initialCode:b,title:"avl_deletion_complete_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{title:"Topic 4: AVL Deletion — 10 Questions",subtitle:"Master L0/R0 vs cascading multi-rotations",questions:B})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(R,{content:H,title:"AVL Topic 4: Deletion & Cascading Study Note",downloadFileName:"AVL_Topic4_Deletion_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(L,{topicName:"AVL Deletion & Cascading Rebalance",mentorAdvice:"On deletion exams, NEVER stop checking Balance Factors after your first rotation — always climb all the way up to the Root!"})})]})}export{z as default};
