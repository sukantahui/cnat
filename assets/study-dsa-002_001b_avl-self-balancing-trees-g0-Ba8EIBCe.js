import{b as s,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as L,P as N,T as y}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as R}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{A as w,a as A,c as z,b as H,i as C,d as F,m as t,g as Z,r as k,e as V,M as Q,f as S,h as G,j as K}from"./study-dsa-002_001b_avl-self-balancing-trees-shared-DbbKfVAn.js";import{S as X,j as J,Q as ee,ar as b,E as j,b as v,x as T,at as te,K as q,N as ne,O as Y,as as oe,ah as se}from"./vendor-icons-DglONwLN.js";const ae=[{id:1,level:"basic",question:"Who invented the AVL Tree and in what year?",shortAnswer:"Georgy Adelson-Velsky and Evgenii Landis in 1962.",explanation:"It was the first self-balancing binary search tree data structure ever invented.",hint:"Think of the letters A-V-L."},{id:2,level:"basic",question:"What is the exact Balance Factor formula and what values are valid in an AVL Tree?",shortAnswer:"BF(N) = height(N->left) - height(N->right), valid ONLY when BF is -1, 0, or +1.",explanation:"If |BF| >= 2 at any node, the AVL invariant is violated and a rotation is required.",hint:"Absolute difference between left and right subtree heights <= 1."},{id:3,level:"moderate",question:"What is the minimum number of nodes required to construct a valid AVL Tree of height 4 (using 1-based levels)?",shortAnswer:"7 nodes! Formula: N(h) = N(h-1) + N(h-2) + 1 -> N(1)=1, N(2)=2, N(3)=4, N(4)=7.",explanation:"Notice N(h) = F(h+2) - 1 where F is the Fibonacci sequence.",hint:"Root (1) + MinAVL(h-1) + MinAVL(h-2)."},{id:4,level:"moderate",question:"Why does caching `int height;` inside `AVLNode` matter instead of calling recursive height calculation?",shortAnswer:"Cached height gives O(1) BF lookup keeping insert/delete O(log N); naive recursive recalculation degrades every insert to O(N).",explanation:"If you recursively traverse both subtrees at each ancestor, a single insert visits O(N) nodes.",hint:"Leaf starts at height=1 and ancestors update via `1 + max(lh, rh)`."},{id:5,level:"basic",question:"If a node has `BF = +2`, which side is taller?",shortAnswer:"The LEFT subtree is taller by 2 levels (Left-Heavy).",explanation:"Because BF = H(Left) - H(Right), positive means left-heavy and negative means right-heavy.",hint:"Positive = Left taller; Negative = Right taller."},{id:6,level:"moderate",question:"What is the tight worst-case upper bound on the height of an AVL tree with N nodes?",shortAnswer:"h <= 1.44 * log2(N + 2) - 0.328 (roughly 1.44x the ideal binary log height).",explanation:"Derived directly from N(h) >= phi^h / sqrt(5), proving AVL height never degrades to O(N).",hint:"Connected to the golden ratio phi = 1.618!"},{id:7,level:"basic",question:"If leaf height is defined as 0, what MUST height(NULL) return?",shortAnswer:"-1 (so 1 + max(-1, -1) = 0 for a leaf).",explanation:"Returning 0 for BOTH NULL and leaf makes parents miscompute height.",hint:"Never mix NULL=0 with Leaf=0!"},{id:8,level:"moderate",question:"Can an AVL Tree have a Balance Factor of +1 at EVERY internal node simultaneously?",shortAnswer:"YES — that exact configuration produces the Minimum-Node Fibonacci AVL Tree!",explanation:"Making every ancestor's left subtree 1 level taller than its right subtree minimizes node count while staying legal.",hint:"Try h=3 -> 4 nodes, h=4 -> 7 nodes!"},{id:9,level:"basic",question:"Is every valid AVL Tree also a valid Binary Search Tree?",shortAnswer:"YES — AVL adds balance constraints ON TOP of standard BST ordering (Left < Root < Right).",explanation:"AVL rotations are carefully designed so they never violate Inorder BST sorting.",hint:"AVL = Balanced BST."},{id:10,level:"moderate",question:"On paper, in what order should you compute node heights & BFs when checking an AVL tree?",shortAnswer:"Bottom-up (Postorder: Leaves first, then parents up to Root)!",explanation:"Leaves always have height = 1 (or 0) and BF = 0; each parent just adds 1 to its taller child's height.",hint:"Start at leaves where H=1, BF=0."}],re=`================================================================================
TOPIC 0: AVL FUNDAMENTALS, BALANCE FACTOR & FIBONACCI MINIMUM NODES PROOF
================================================================================
1. WHAT IS AN AVL TREE?
   Named after Adelson-Velsky and Landis (1962), an AVL Tree is a Self-Balancing
   Binary Search Tree where for EVERY node N:
     Balance Factor(N) = Height(N->left) - Height(N->right)  in  {-1, 0, +1}

2. HEIGHT CONVENTIONS (NEVER MIX THESE TWO!):
   • Convention A (Standard C): height(NULL) = 0, Leaf height = 1
   • Convention B (Edge Count): height(NULL) = -1, Leaf height = 0
   Both produce the EXACT SAME Balance Factors!

3. FIBONACCI MINIMUM NODES BOUND:
   Smallest AVL tree of height h has N(h) nodes:
     N(0) = 0, N(1) = 1, N(2) = 2, N(3) = 4, N(4) = 7, N(5) = 12, N(6) = 20...
     Recurrence: N(h) = 1 + N(h-1) + N(h-2)
   Solving this Fibonacci recurrence proves:
     h < 1.44 * log2(N + 2) - 0.328  =>  Height is STRICTLY O(log N)!
================================================================================
`,P=`/*
 * Topic 0: AVL Fundamentals, Balance Factor & Minimum Nodes Proof
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode {
    int key;
    int height;          /* Leaf = 1, NULL = 0 */
    struct AVLNode *left;
    struct AVLNode *right;
} AVLNode;

int height(AVLNode *n) { return n ? n->height : 0; }
int getBalance(AVLNode *n) { return n ? height(n->left) - height(n->right) : 0; }

AVLNode *newNode(int key) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = key; n->height = 1; n->left = n->right = NULL;
    return n;
}

/* Minimum-node Fibonacci AVL builder: N(h) = N(h-1) + N(h-2) + 1 */
AVLNode *buildMinAVL(int h, int *counter) {
    if (h <= 0) return NULL;
    if (h == 1) return newNode((*counter)++ * 10);
    AVLNode *left = buildMinAVL(h - 1, counter);
    AVLNode *root = newNode((*counter)++ * 10);
    AVLNode *right = buildMinAVL(h - 2, counter);
    root->left = left;
    root->right = right;
    int lh = height(left), rh = height(right);
    root->height = 1 + (lh > rh ? lh : rh);
    return root;
}

void printBF(AVLNode *r) {
    if (!r) return;
    printBF(r->left);
    printf("Node %2d | Height=%d | BF=%+d\\n", r->key, r->height, getBalance(r));
    printBF(r->right);
}

int main(void) {
    int c = 1;
    AVLNode *fib4 = buildMinAVL(4, &c);
    printf("=== Minimum-Node AVL Tree (Height 4 -> 7 Nodes) ===\\n");
    printBF(fib4);
    return 0;
}
`,D=[{id:"bal",label:"Perfect AVL (7 Nodes)",note:"Every node has BF = 0. Ideal log2 height!",build:()=>[50,30,70,20,40,60,80].reduce((n,a)=>C(n,a),null)},{id:"fib4",label:"Fibonacci Min-AVL (h=4, 7 Nodes)",note:"Every internal node has BF = +1. Smallest possible valid AVL of height 4!",build:()=>F(4)},{id:"fib5",label:"Fibonacci Min-AVL (h=5, 12 Nodes)",note:"N(5) = N(4) + N(3) + 1 = 7 + 4 + 1 = 12 nodes.",build:()=>F(5)},{id:"unbal_left",label:"Unbalanced BST (LL Violation)",note:"Root 50 has Left Height = 2, Right Height = 0 -> BF = +2 (NOT AVL!).",build:()=>[50,30,20].reduce((n,a)=>C(n,a),null)},{id:"unbal_deep",label:"Subtree Violation at Node 30",note:"Root 50 has BF = +1 (OK), BUT child 30 has BF = +2! Check EVERY node.",build:()=>t(50,[30,20,10].reduce((n,a)=>C(n,a),null),t(70))}];function M(n){return n?Math.abs(Z(n))>1?!1:M(n.left)&&M(n.right):!0}function ie(){const[n,a]=s.useState("fib4"),[i,h]=s.useState(!0),[x,m]=s.useState(!1),d=s.useMemo(()=>D.find(g=>g.id===n)||D[0],[n]),l=s.useMemo(()=>d.build(),[d]),r=s.useMemo(()=>M(l),[l]);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950/60 border border-teal-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 0"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold",children:"BALANCE FACTOR · FIBONACCI HEIGHT PROOF"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["AVL Fundamentals, ",e.jsx("span",{className:"text-teal-400",children:"Balance Factor"})," & Height Bounds"]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Plain BSTs degrade into slow ",e.jsx("code",{className:"text-rose-300 font-mono",children:"O(N)"})," chains when sorted data arrives. Invented by ",e.jsx("strong",{children:"Adelson-Velsky & Landis (1962)"}),", AVL Trees enforce ",e.jsx("code",{className:"text-teal-300 font-mono",children:"|BF| <= 1"})," at every node, mathematically guaranteeing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(log N)"})," height forever."]}),e.jsx(w,{current:0})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-teal-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(X,{className:"w-6 h-6 text-teal-400"})," Interactive Balance Factor & AVL Detector"]}),e.jsxs("label",{className:"flex items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:i,onChange:g=>h(g.target.checked),className:"accent-teal-400"}),"Show Subtree Heights (h=...)"]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2",children:D.map(g=>e.jsx("button",{type:"button",onClick:()=>a(g.id),className:`text-left p-3 rounded-xl border text-xs transition ${n===g.id?"bg-teal-950/60 border-teal-400 text-white font-bold":"bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:g.label},g.id))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsx("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(A,{tree:l,showBF:!0,showHeight:i})}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:`p-4 rounded-2xl border space-y-2 ${r?"bg-emerald-950/30 border-emerald-500/40":"bg-rose-950/30 border-rose-500/40"}`,children:[e.jsxs("div",{className:"flex items-center gap-2 font-bold text-sm",children:[r?e.jsx(J,{className:"w-5 h-5 text-emerald-400"}):e.jsx(ee,{className:"w-5 h-5 text-rose-400"}),e.jsx("span",{className:r?"text-emerald-300":"text-rose-300",children:r?"VALID AVL TREE":"AVL VIOLATION DETECTED!"})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:d.note})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2 font-mono",children:[e.jsx("div",{className:"text-teal-300 font-bold",children:"Formula: BF(N) = H(Left) - H(Right)"}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{children:"Nodes (N):"}),e.jsx("strong",{className:"text-white",children:z(l)})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{children:"Height (h):"}),e.jsx("strong",{className:"text-amber-300",children:H(l)})]}),e.jsx("div",{className:"text-slate-400 text-[11px] pt-1",children:"Fibonacci Lower Bound: N(h) = N(h-1) + N(h-2) + 1"})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(b,{className:"w-6 h-6 text-amber-400"})," Pen & Paper Bottom-Up BF Calculation + Exam Question"]}),e.jsxs("button",{type:"button",onClick:()=>m(g=>!g),className:"px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5",children:[x?e.jsx(j,{className:"w-4 h-4"}):e.jsx(v,{className:"w-4 h-4"}),x?"Hide Exam Proof":"Show Exam Proof"]})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"3-Step Pencil Rule:"})," (1) Write ",e.jsx("code",{className:"font-mono text-emerald-300",children:"H=1, BF=0"})," next to every leaf. (2) Move upward row-by-row: parent ",e.jsx("code",{className:"font-mono",children:"H = 1 + max(HL, HR)"}),". (3) Subtract ",e.jsx("code",{className:"font-mono",children:"BF = HL - HR"})," (use ",e.jsx("code",{className:"font-mono",children:"0"})," for missing child).",e.jsx("br",{}),e.jsx("strong",{children:"Exam Drill:"})," Calculate the minimum & maximum nodes in an AVL tree of height ",e.jsx("strong",{children:"h = 5"})," (1-based)."]}),x&&e.jsxs("div",{className:"bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-4 text-xs font-mono text-emerald-300 space-y-1",children:[e.jsx("div",{children:"Min Nodes: N(1)=1, N(2)=2, N(3)=4, N(4)=7, N(5)=7+4+1 = 12 nodes!"}),e.jsx("div",{children:"Max Nodes (Full Binary Tree): 2^5 - 1 = 31 nodes!"})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-teal-400 flex items-center gap-2",children:[e.jsx(T,{className:"w-6 h-6"})," C Code: Height Caching & Fibonacci AVL"]}),e.jsx(R,{code:P,initialCode:P,title:"avl_fundamentals_bf_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(L,{title:"Topic 0: AVL Fundamentals & BF Mastery (10 Questions)",subtitle:"Test BF calculations, height conventions, and Fibonacci bounds",questions:ae})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(N,{content:re,title:"AVL Topic 0: Fundamentals & Balance Factor Note",downloadFileName:"AVL_Topic0_Fundamentals_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{topicName:"AVL Fundamentals & Balance Factor",mentorAdvice:"Always compute heights bottom-up from leaves when checking an AVL tree on paper. Never mix NULL=0 and Leaf=0 in the same proof!"})})]})}const ve=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})),le=[{id:1,level:"basic",question:"Which rotation fixes an LL (Left-Left) imbalance where BF = +2?",shortAnswer:"A Single Right Rotation (`rightRotate(y)`).",explanation:"Because the heavy branch is on the left-left side, rotating clockwise (right) pulls the left child up and drops y to its right.",hint:"LL pulls left child up to the right."},{id:2,level:"basic",question:"Which rotation fixes an RR (Right-Right) imbalance where BF = -2?",shortAnswer:"A Single Left Rotation (`leftRotate(x)`).",explanation:"Rotating counter-clockwise (left) raises x->right to root and drops x down as its left child.",hint:"RR pulls right child up to the left."},{id:3,level:"moderate",question:"In `rightRotate(y)` where `x = y->left`, where does `x->right` (subtree T2) move and why is that valid in a BST?",shortAnswer:"T2 moves to `y->left`. Because every key in T2 is `> x` and `< y`, attaching T2 to `y->left` keeps Inorder untouched!",explanation:"x->right was vacated when x->right became y, and y->left was vacated when y dropped down — they swap seamlessly!",hint:"Inorder before and after: [T1, x, T2, y, T3]."},{id:4,level:"moderate",question:"Why MUST `y->height` be updated BEFORE `x->height` inside `rightRotate(y)`?",shortAnswer:"Because after `x->right = y`, `y` is now a child of `x` — `x->height` depends on the newly updated `y->height`!",explanation:"Updating `x->height` first reads the stale pre-rotation `y->height`, corrupting ancestor Balance Factors.",hint:"Child height first, parent height second."},{id:5,level:"basic",question:"What is the Time Complexity of a single Right Rotation or Left Rotation?",shortAnswer:"O(1) constant time — it only rewires 2–3 pointers regardless of tree size!",explanation:"Even if subtrees T1, T2, T3 hold millions of nodes, only 2 pointer assignments happen at the root of the rotation.",hint:"Do rotations traverse subtrees?"},{id:6,level:"moderate",question:"Does a single Right or Left rotation change the Inorder traversal of the tree?",shortAnswer:"NEVER! Inorder traversal stays 100% identical before and after any rotation.",explanation:"Rotations change tree height/balance while strictly preserving BST sorted ordering.",hint:"Both before and after read T1, x, T2, y, T3."},{id:7,level:"basic",question:"What happens if you perform `rightRotate` on an LR zig-zag tree instead of an LL tree?",shortAnswer:"The imbalance simply flips to `-2` (`RR` or `RL` mirror) without actually balancing the tree!",explanation:"Single rotations only work on straight-line (`LL` or `RR`) shapes, not bent zig-zags.",hint:"Straight lines need 1 rotation; zig-zags need 2."},{id:8,level:"moderate",question:"Insert [10, 20, 30] into an empty AVL tree. Which rotation runs and what is the resulting tree?",shortAnswer:"RR imbalance at 10 (BF=-2) -> LeftRotate(10) -> Root=20, Left=10, Right=30.",explanation:"All three nodes now have BF = 0.",hint:"20 is the middle value."},{id:9,level:"basic",question:"In `leftRotate(x)` where `y = x->right`, which subtree is transferred from `y` to `x`?",shortAnswer:"`y->left` (subtree T2) moves to become `x->right`.",explanation:"Since `x < T2 < y`, T2 belongs on the right of `x`.",hint:"Check x < T2 < y."},{id:10,level:"moderate",question:"When deleting in an AVL tree, if BF=+2 and left child has BF = 0 (`L0` case), do you use LL or LR?",shortAnswer:"LL Single Right Rotation! When child BF == 0, single rotation suffices and restores balance cleanly.",explanation:"Only when child BF is strictly `-1` (opposite sign) must you use a double LR rotation.",hint:"childBF >= 0 uses RightRotate."}],de=`================================================================================
TOPIC 1: SINGLE ROTATIONS — LL (RIGHT ROTATE) & RR (LEFT ROTATE)
================================================================================
1. WHEN TO USE SINGLE ROTATIONS:
   • LL Case (BF > +1 and Left Child BF >= 0): Call RIGHT ROTATE(y).
   • RR Case (BF < -1 and Right Child BF <= 0): Call LEFT ROTATE(x).

2. POINTER MECHANICS & SUBTREE RE-HANGING (THE T2 RULE):
   In RightRotate(y), x = y->left rises to become the new parent, and y drops
   down to become x->right.
   What happens to x's old right child T2?
     Since every key in T2 satisfies (x < T2 < y), T2 moves cleanly to y->left!
     x->right = y;
     y->left  = T2;

3. MANDATORY HEIGHT UPDATE ORDER:
   ALWAYS update the dropped node (y->height) FIRST, then update the risen
   root (x->height) SECOND!

4. PEN-AND-PAPER SHORTCUT:
   Picture grabbing the middle node (x) and pulling it UP: y slides down right,
   and anything hanging on x's right side (T2) swings over to y's empty left!
================================================================================
`,W=`/*
 * Topic 1: AVL Single Rotations — LL (Right Rotate) & RR (Left Rotate)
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
AVLNode *mk(int k) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = k; n->height = 1; n->left = n->right = NULL;
    return n;
}

/* LL Case Fix: Single Right Rotation around unbalanced node y */
AVLNode *rightRotate(AVLNode *y) {
    AVLNode *x  = y->left;
    AVLNode *T2 = x->right;

    /* 1. Perform rotation */
    x->right = y;
    y->left  = T2;

    /* 2. CRITICAL: Update child y->height BEFORE parent x->height! */
    y->height = 1 + maxInt(h(y->left), h(y->right));
    x->height = 1 + maxInt(h(x->left), h(x->right));
    return x;
}

/* RR Case Fix: Single Left Rotation around unbalanced node x */
AVLNode *leftRotate(AVLNode *x) {
    AVLNode *y  = x->right;
    AVLNode *T2 = y->left;

    y->left  = x;
    x->right = T2;

    x->height = 1 + maxInt(h(x->left), h(x->right));
    y->height = 1 + maxInt(h(y->left), h(y->right));
    return y;
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    /* LL Case: [30 -> left 20 -> left 10] with middle subtree T2=25 */
    AVLNode *y = mk(30);
    y->left = mk(20);
    y->left->left = mk(10);
    y->left->right = mk(25);
    y->left->height = 2; y->height = 3;

    printf("Before RightRotate Inorder: "); inorder(y); printf("\\n");
    y = rightRotate(y);
    printf("After  RightRotate (New Root=%d) Inorder: ", y->key); inorder(y); printf("\\n");
    return 0;
}
`;function he(){const[n,a]=s.useState("LL"),[i,h]=s.useState(!1),[x,m]=s.useState(!1),d=n==="LL"?t(30,t(20,t(10,t(5)),t(25)),t(40)):t(10,t(5),t(20,t(15),t(30,null,t(40)))),l=i?n==="LL"?k(d):V(d):d;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 border border-sky-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 1"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold",children:"O(1) SINGLE ROTATIONS (LL & RR)"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["Single Rotations: ",e.jsx("span",{className:"text-sky-400",children:"LL (Right Rotate)"})," & ",e.jsx("span",{className:"text-emerald-400",children:"RR (Left Rotate)"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Master straight-line imbalances (",e.jsx("code",{className:"font-mono text-sky-300",children:"LL"})," and ",e.jsx("code",{className:"font-mono text-emerald-300",children:"RR"}),"). Watch how subtree ",e.jsx("code",{className:"font-mono text-amber-300",children:"T2"})," transfers seamlessly in ",e.jsx("code",{className:"font-mono",children:"O(1)"})," time while preserving Inorder sorting."]}),e.jsx(w,{current:1})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-sky-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive LL vs RR Rotation Lab (Watch Subtree 25 / 15!)"}),e.jsxs("div",{className:"flex gap-2 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:()=>{a("LL"),h(!1)},className:`px-3 py-2 rounded-xl border font-bold ${n==="LL"?"bg-sky-600 border-sky-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"LL Imbalance (BF = +2)"}),e.jsx("button",{type:"button",onClick:()=>{a("RR"),h(!1)},className:`px-3 py-2 rounded-xl border font-bold ${n==="RR"?"bg-emerald-600 border-emerald-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"RR Imbalance (BF = -2)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsx(A,{tree:l,showBF:!0,showHeight:!0,successNodes:i?[20]:[],highlightNodes:[n==="LL"?25:15]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("button",{type:"button",onClick:()=>h(r=>!r),className:"px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5",children:[n==="LL"?e.jsx(te,{className:"w-4 h-4"}):e.jsx(q,{className:"w-4 h-4"}),i?"Reset to Unbalanced":n==="LL"?"Execute RightRotate(30)":"Execute LeftRotate(10)"]}),e.jsx("span",{className:"text-xs font-mono text-amber-300",children:n==="LL"?"Notice middle child 25 moves: 20->right to 30->left!":"Notice middle child 15 moves: 20->left to 10->right!"})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-sky-300 text-sm",children:n==="LL"?"RightRotate(30) C Mechanics":"LeftRotate(10) C Mechanics"}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-lg font-mono text-emerald-300 overflow-x-auto text-[11px]",children:n==="LL"?`x = y->left;      // 20
T2 = x->right;    // 25
x->right = y;     // 20->right = 30
y->left = T2;     // 30->left = 25
// Update y->height FIRST, then x!`:`y = x->right;     // 20
T2 = y->left;     // 15
y->left = x;      // 20->left = 10
x->right = T2;    // 10->right = 15
// Update x->height FIRST, then y!`})]}),e.jsx(Q,{label:n==="LL"?"LL Template (With T1, T2, T3)":"RR Template (With T1, T2, T3)",nodes:i?[{v:"x",x:120,y:24,role:"ok"},{v:"y",x:175,y:74}]:[{v:"y",x:120,y:24,role:"danger",bf:"+2"},{v:"x",x:65,y:74,bf:"+1"}],edges:i?[{x1:120,y1:24,x2:175,y2:74,highlight:!0},{x1:120,y1:24,x2:65,y2:74},{x1:175,y1:74,x2:145,y2:122,highlight:!0},{x1:175,y1:74,x2:205,y2:122}]:[{x1:120,y1:24,x2:65,y2:74},{x1:120,y1:24,x2:175,y2:74},{x1:65,y1:74,x2:35,y2:122},{x1:65,y1:74,x2:95,y2:122}],subtrees:i?[{x:65,y:76,label:"T1"},{x:145,y:124,label:"T2"},{x:205,y:124,label:"T3"}]:[{x:35,y:124,label:"T1"},{x:95,y:124,label:"T2"},{x:175,y:76,label:"T3"}]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(b,{className:"w-6 h-6 text-amber-400"}),' Pen & Paper Trick: "Lift the Middle, Swing T2"']}),e.jsxs("button",{type:"button",onClick:()=>m(r=>!r),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[x?e.jsx(j,{className:"w-4 h-4"}):e.jsx(v,{className:"w-4 h-4"}),x?"Hide Drill Answer":"Show Drill Answer"]})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Exam Drill:"})," Given LL tree Root=50 (Left=30 with children 20 & 40; Right=70) where 20 gets left child 10: which node is unbalanced and where does 40 end up after rotation?"]}),x&&e.jsx("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300",children:"Node 50 has BF = 3 - 1 = +2 (LL). RightRotate(50) lifts 30 to Root, drops 50 to 30->right, and swings T2=40 to 50->left!"})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(T,{className:"w-6 h-6"})," C Code: Single Right & Left Rotation"]}),e.jsx(R,{code:W,initialCode:W,title:"avl_single_rotations_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(L,{title:"Topic 1: Single Rotations (LL & RR) — 10 Questions",subtitle:"Verify pointer rewirings, T2 movement, and height update order",questions:le})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(N,{content:de,title:"AVL Topic 1: Single Rotations Study Note",downloadFileName:"AVL_Topic1_Single_Rotations_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{topicName:"AVL Single Rotations (LL & RR)",mentorAdvice:"Always remember the height update order bug: y->height MUST be updated BEFORE x->height inside rightRotate(y)!"})})]})}const Te=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})),ce=[{id:1,level:"basic",question:"How do you identify an LR imbalance using Balance Factors?",shortAnswer:"Parent node has BF = +2 AND its left child has BF = -1 (opposite signs!).",explanation:"Opposite signs (+2 at parent, -1 at left child) always mean a bent LR zig-zag.",hint:"Same sign = single rotation; opposite sign = double rotation!"},{id:2,level:"basic",question:"What two single rotations compose an LR Double Rotation?",shortAnswer:"First `LeftRotate(parent->left)`, then `RightRotate(parent)`.",explanation:"Rotating the left child left straightens the bend into an LL line, which RightRotate(parent) immediately resolves.",hint:"Read LR backwards? No: Left first on child, Right second on parent!"},{id:3,level:"basic",question:"What two single rotations compose an RL Double Rotation?",shortAnswer:"First `RightRotate(parent->right)`, then `LeftRotate(parent)`.",explanation:"Rotating the right child right straightens the bend into an RR line, then LeftRotate(parent) balances it.",hint:"R first on child, L second on parent."},{id:4,level:"moderate",question:"In LR double rotation [z=30, y=10, x=20] where x has subtrees T2 (15) and T3 (25), where do T2 and T3 attach afterward?",shortAnswer:"T2 (15) attaches to `y->right` (10->right), and T3 (25) attaches to `z->left` (30->left)!",explanation:"Because x rises to root (with 10 on left and 30 on right), x's original children split cleanly between 10 and 30.",hint:"Inorder stays: [T1, 10, T2(15), 20, T3(25), 30, T4]."},{id:5,level:"basic",question:"What is the time complexity of a Double Rotation (LR or RL)?",shortAnswer:"O(1) constant time — it simply runs two O(1) single rotations back-to-back!",explanation:"Only a fixed number of pointer rewirings (6 pointers max) occur regardless of tree N.",hint:"O(1) + O(1) = O(1)."},{id:6,level:"moderate",question:"Insert [50, 20, 35] into an empty AVL tree. Identify the case and final balanced tree.",shortAnswer:"LR Case at 50 (BF=+2, BF(20)=-1) -> Root becomes 35, Left=20, Right=50.",explanation:"35 is the middle sorted value and rises directly to become the root!",hint:"Notice 20 < 35 < 50."},{id:7,level:"moderate",question:"Insert [10, 40, 25] into an empty AVL tree. Identify the case and final balanced tree.",shortAnswer:"RL Case at 10 (BF=-2, BF(40)=+1) -> Root becomes 25, Left=10, Right=40.",explanation:"RightRotate(40) makes 10-25-40 (RR), then LeftRotate(10) promotes 25 to root.",hint:"Middle value 25 rises!"},{id:8,level:"basic",question:"Why does calling `RightRotate(30)` directly on [30 -> left 10 -> right 20] fail to fix the imbalance?",shortAnswer:"Because `20` stays stuck as the left child of `30`, turning `BF=+2` into `BF=-2` (10 -> right 30 -> left 20)!",explanation:"You simply trade an LR imbalance for an RL imbalance forever if you skip step 1.",hint:"You must straighten the zig-zag BEFORE rotating the top node!"},{id:9,level:"moderate",question:"On exam paper, after completing an LR or RL double rotation on a 3-node zig-zag, what are the Balance Factors of those 3 nodes?",shortAnswer:"If they had no outer subtrees, all three become BF = 0 (perfectly balanced V-shape)!",explanation:"When subtrees T1..T4 are present, the new root x has BF = 0, and y and z stay strictly in {-1, 0, +1}.",hint:"Middle node ends up balanced at 0."},{id:10,level:"moderate",question:"In C, if you accidentally write `rightRotate(z)` BEFORE `z->left = leftRotate(z->left)` in the LR case, what happens?",shortAnswer:"Wrong child gets rotated and BST/AVL invariants break!",explanation:"Step 1 MUST update `z->left` FIRST so `z` sees the straightened LL subtree before `rightRotate(z)` runs.",hint:"Order of rotations is strictly child-then-parent."}],xe=`================================================================================
TOPIC 2: DOUBLE ROTATIONS — LR (LEFT-RIGHT) & RL (RIGHT-LEFT)
================================================================================
1. WHY DO WE NEED TWO ROTATIONS?
   When the new key lands inside a ZIG-ZAG path (Left then Right = LR, or Right
   then Left = RL), a single rotation fails because it merely bends the zig-zag
   to the opposite side without reducing height!

2. TWO-STEP DECOMPOSITION:
   • LR Case (BF(z) = +2, BF(z->left) = -1):
       Step 1: z->left = leftRotate(z->left)   (Converts LR zig-zag -> LL line!)
       Step 2: return rightRotate(z)            (Fixes the LL line!)
   • RL Case (BF(z) = -2, BF(z->right) = +1):
       Step 1: z->right = rightRotate(z->right) (Converts RL zig-zag -> RR line!)
       Step 2: return leftRotate(z)             (Fixes the RR line!)

3. PEN-AND-PAPER "MIDDLE VALUE RISES" SHORTCUT:
   In any 3-node zig-zag (e.g. 30 -> 10 -> 20 or 10 -> 30 -> 20):
   The GRANDCHILD (20) is ALWAYS the middle sorted value!
   On paper: promote 20 directly to the top, attach 10 on its left, 30 on right,
   and split 20's original left & right children:
     • 20->left  goes to 10->right!
     • 20->right goes to 30->left!
================================================================================
`,U=`/*
 * Topic 2: AVL Double Rotations — LR (Left-Right) & RL (Right-Left)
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

/* LR Double Rotation: Step 1 LeftRotate(child), Step 2 RightRotate(z) */
AVLNode *fixLR(AVLNode *z) {
    z->left = leftRotate(z->left); /* Straightens zig-zag into LL! */
    return rightRotate(z);         /* Lifts middle grandchild to Root */
}

/* RL Double Rotation: Step 1 RightRotate(child), Step 2 LeftRotate(z) */
AVLNode *fixRL(AVLNode *z) {
    z->right = rightRotate(z->right); /* Straightens zig-zag into RR! */
    return leftRotate(z);             /* Lifts middle grandchild to Root */
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    /* LR Zig-Zag: 30 -> left 10 -> right 20 (with subtrees 15 & 25) */
    AVLNode *z = mk(30);
    z->left = mk(10);
    z->left->right = mk(20);
    z->left->height = 2; z->height = 3;

    printf("Before LR fix (Root=%d): Inorder = ", z->key); inorder(z); printf("\\n");
    z = fixLR(z);
    printf("After  LR fix (New Root=%d, L=%d, R=%d): Inorder = ",
           z->key, z->left->key, z->right->key);
    inorder(z); printf("\\n");
    return 0;
}
`;function ge(){const[n,a]=s.useState("LR"),[i,h]=s.useState(0),[x,m]=s.useState(!1),l=(n==="LR"?[{title:"Frame 0: LR Zig-Zag Imbalance Detected at 30 (BF = +2, child 10 has BF = -1)",tree:t(30,t(10,t(5),t(20,t(15),t(25))),t(40)),danger:[30],highlight:[10,20],success:[],explain:"Notice the bent path 30 -> left(10) -> right(20). Opposite BF signs (+2 and -1) demand Double LR Rotation!"},{title:"Frame 1 (Step 1): LeftRotate(10) -> Straightens Zig-Zag into Straight LL Line!",tree:t(30,V(t(10,t(5),t(20,t(15),t(25)))),t(40)),danger:[30],highlight:[20,10,15],success:[],explain:"LeftRotate(10) lifted 20 above 10 (and moved 15 to 10->right). Now 30->20->10 is a clean straight LL line!"},{title:"Frame 2 (Step 2): RightRotate(30) -> 20 Rises to Root, Subtree 25 Moves to 30->left!",tree:k(t(30,V(t(10,t(5),t(20,t(15),t(25)))),t(40))),danger:[],highlight:[15,25],success:[20],explain:"Done! 20 is now Root (BF=0), 10 & 30 are children, and 20's original children (15 & 25) sit cleanly as 10->right & 30->left!"}]:[{title:"Frame 0: RL Zig-Zag Imbalance Detected at 10 (BF = -2, child 30 has BF = +1)",tree:t(10,t(5),t(30,t(20,t(15),t(25)),t(40))),danger:[10],highlight:[30,20],success:[],explain:"Notice the bent path 10 -> right(30) -> left(20). Opposite BF signs (-2 and +1) require Double RL Rotation!"},{title:"Frame 1 (Step 1): RightRotate(30) -> Straightens Zig-Zag into Straight RR Line!",tree:t(10,t(5),k(t(30,t(20,t(15),t(25)),t(40)))),danger:[10],highlight:[20,30,25],success:[],explain:"RightRotate(30) lifted 20 above 30 (and moved 25 to 30->left). Now 10->20->30 is a straight RR line!"},{title:"Frame 2 (Step 2): LeftRotate(10) -> 20 Rises to Root, Subtree 15 Moves to 10->right!",tree:V(t(10,t(5),k(t(30,t(20,t(15),t(25)),t(40))))),danger:[],highlight:[15,25],success:[20],explain:"Done! 20 is Root (BF=0), 10 & 30 are balanced children, and 15 & 25 split cleanly!"}])[i];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/60 border border-purple-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 2"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold",children:"DOUBLE ROTATIONS (LR & RL)"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["Double Rotations: ",e.jsx("span",{className:"text-purple-400",children:"LR (Left-Right)"})," & ",e.jsx("span",{className:"text-amber-400",children:"RL (Right-Left)"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["When keys form a bent zig-zag (",e.jsx("code",{className:"font-mono text-purple-300",children:"LR"})," or ",e.jsx("code",{className:"font-mono text-amber-300",children:"RL"}),"), a single rotation fails. Learn the exact 2-step decomposition and the exam-paper ",e.jsx("strong",{children:'"Middle Value Rises to Root"'})," shortcut."]}),e.jsx(w,{current:2})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive 2-Step LR & RL Animation Studio"}),e.jsxs("div",{className:"flex gap-2 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:()=>{a("LR"),h(0)},className:`px-3 py-2 rounded-xl border font-bold ${n==="LR"?"bg-purple-600 border-purple-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"LR Zig-Zag (30 → 10 → 20)"}),e.jsx("button",{type:"button",onClick:()=>{a("RL"),h(0)},className:`px-3 py-2 rounded-xl border font-bold ${n==="RL"?"bg-amber-600 border-amber-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"RL Zig-Zag (10 → 30 → 20)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsx(A,{tree:l.tree,dangerNodes:l.danger,highlightNodes:l.highlight,successNodes:l.success,showBF:!0}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{type:"button",disabled:i===0,onClick:()=>h(r=>Math.max(0,r-1)),className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1",children:[e.jsx(ne,{className:"w-4 h-4"})," Prev Step"]}),e.jsxs("button",{type:"button",disabled:i===2,onClick:()=>h(r=>Math.min(2,r+1)),className:"px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1",children:["Next Step ",e.jsx(Y,{className:"w-4 h-4"})]})]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Step ",i+1," / 3"]})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-purple-300 text-sm",children:l.title}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:l.explain})]}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/30 rounded-2xl p-4 space-y-1.5",children:[e.jsxs("div",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Exam Paper Shortcut"]}),e.jsxs("p",{className:"text-amber-100/90 leading-relaxed",children:["Look at the 3 zig-zag nodes (",n==="LR"?"30, 10, 20":"10, 30, 20","). Sort them mentally: middle value ",e.jsx("strong",{children:"20"})," ALWAYS rises to the top, with ",e.jsx("strong",{children:"10"})," on left, ",e.jsx("strong",{children:"30"})," on right, and 20's two children split between 10's right and 30's left!"]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(b,{className:"w-6 h-6 text-amber-400"})," Practice on Paper: Month Names / Number Zig-Zag"]}),e.jsxs("button",{type:"button",onClick:()=>m(r=>!r),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[x?e.jsx(j,{className:"w-4 h-4"}):e.jsx(v,{className:"w-4 h-4"}),x?"Hide Answer":"Show Answer"]})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300",children:["Insert keys ",e.jsx("strong",{children:"60, 20, 40"})," into an empty AVL tree, followed by ",e.jsx("strong",{children:"10, 30, 35"}),". Identify where the RL / LR rotation triggers!"]}),x&&e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300 space-y-1",children:[e.jsx("div",{children:"1) After [60, 20, 40]: LR Imbalance at 60 (60 → 20 → 40)! Middle 40 rises: Root=40, L=20, R=60."}),e.jsx("div",{children:"2) After adding [10, 30, 35]: node 40 now has L=20 (L=10, R=30->35, height 3) and R=60 (height 1) → BF(40)=+2, BF(20)=-1 → LR at 40! LeftRotate(20) + RightRotate(40) lifts 30 to Root (with 35 moving to 40->left)!"})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(T,{className:"w-6 h-6"})," C Code: LR & RL Double Rotations"]}),e.jsx(R,{code:U,initialCode:U,title:"avl_double_rotations_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(L,{title:"Topic 2: Double Rotations (LR & RL) — 10 Questions",subtitle:"Master zig-zag detection and two-step pointer splitting",questions:ce})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(N,{content:xe,title:"AVL Topic 2: Double Rotations Study Note",downloadFileName:"AVL_Topic2_Double_Rotations_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{topicName:"AVL Double Rotations (LR & RL)",mentorAdvice:"Whenever parent BF and child BF have opposite signs (+2/-1 or -2/+1), NEVER try a single rotation — straighten the child first!"})})]})}const ke=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),me=[{id:1,level:"basic",question:"What is the MAXIMUM number of single/double rotations required during ONE AVL insertion?",shortAnswer:"At most 1 rotation event (either 1 single rotation OR 1 double rotation)!",explanation:"Fixing the lowest unbalanced ancestor restores its original pre-insert height, so all higher ancestors return to valid BFs automatically.",hint:"Only AVL Deletion can cascade multiple rotations up to the root."},{id:2,level:"moderate",question:"Insert [10, 20, 30, 40, 50, 25] into an empty AVL tree. Which key triggers an RL Double Rotation?",shortAnswer:"25! Inserting 25 triggers RL imbalance at Root 30 (with right child 40 and 40->left = 25? Wait: let's check exact trace: after 10,20,30->20(10,30); add 40,50->20(10, 40(30,50)); add 25->goes under 30->left! Then 20 has L=1, R=3 -> BF=-2 (RL at 20 with child 40 BF=+1)!).",explanation:"After inserting 25 under 30->left, Root 20 has left height 1 and right height 3 (BF=-2), while 40 has BF=+1. RightRotate(40) + LeftRotate(20) promotes 30 to Root!",hint:"Trace 25 down carefully: 25 > 20 -> 25 < 40 -> 25 < 30!"},{id:3,level:"basic",question:"Why must we check the LOWEST (first) unbalanced ancestor when walking upward after insertion?",shortAnswer:"Rotating the deepest unbalanced ancestor immediately shrinks its height back, which fixes higher ancestors simultaneously.",explanation:"Recursion naturally unwinds bottom-up from leaf to root, so the first ancestor hitting |BF| > 1 is always the deepest one.",hint:"Bottom-up unwind hits the lowest ancestor first."},{id:4,level:"moderate",question:"What happens if you build an AVL tree by inserting sorted keys 1..15 sequentially?",shortAnswer:"Repeated RR (Left) rotations automatically rebalance the tree at every power/Fibonacci threshold, keeping height = 4 instead of 15!",explanation:"Unlike plain BSTs which skew to O(N), AVL insertion converts sorted input into a nearly complete balanced tree in O(N log N) total time.",hint:"All inserts go right, triggering LeftRotate repeatedly!"},{id:5,level:"basic",question:"What is the time complexity of building an AVL tree of N nodes from scratch?",shortAnswer:"O(N log N) time (N insertions × O(log N) per insertion).",explanation:"Every insertion walks O(log N) levels down and performs at most O(1) rotation work on the way back up.",hint:"N * O(log N)."},{id:6,level:"moderate",question:"Which 4 conditions classify LL, RR, LR, RL during insertion?",shortAnswer:"Compare `bf` of ancestor AND whether `key` is `<` or `>` its child's key!",explanation:"bf > 1 & key < left->key (LL); bf > 1 & key > left->key (LR); bf < -1 & key > right->key (RR); bf < -1 & key < right->key (RL).",hint:"Look at `insertAVL` code lines!"},{id:7,level:"basic",question:"Can inserting a node into an AVL tree ever trigger a rotation if no ancestor's height increased?",shortAnswer:"NO! If the new node goes under a node that already had another sibling of height 1, ancestor heights don't change and BF stays valid.",explanation:"For example, adding 40 to [50, 30, 70, 20] balances 30 from BF=+1 to BF=0 without changing 30's height.",hint:"Filling an empty sibling slot improves balance!"},{id:8,level:"moderate",question:"Why can't an AVL insertion ever produce `BF = +3`?",shortAnswer:"Because prior to insertion every node had |BF| <= 1, and inserting 1 leaf adds at most +1 to height (max |BF| = 2), which is rotated immediately!",explanation:"Invariants are restored on every single insert before |BF| can ever reach 3.",hint:"Before insert: max BF is +1."},{id:9,level:"basic",question:"How does `insertAVL` handle duplicate keys?",shortAnswer:"Either ignore and return `node` unchanged, or increment an `int count` field inside `node`.",explanation:"Duplicates cannot simply go into left/right blindly without extra search checks, so ignoring or counting is standard.",hint:"`else return node;` ignores duplicates."},{id:10,level:"moderate",question:"What is the Preorder traversal of an AVL tree after inserting [14, 17, 11, 7, 53, 4, 13]?",shortAnswer:"Root 14, Left=7 (4, 11->13), Right=17 (53) -> Preorder: [14, 7, 4, 11, 13, 17, 53].",explanation:"Notice inserting 4 triggers LL RightRotate at 11 (or let's verify: 11->left 7 -> left 4 -> RightRotate(11) makes 7 parent of 4 and 11, with 13 added to 11->right!).",hint:"7 rises above 11 when 4 is inserted!"}],pe=`================================================================================
TOPIC 3: AVL INSERTION MASTERCLASS
================================================================================
1. 4-STEP AVL INSERTION ALGORITHM:
   Step 1: Perform standard BST insertion at an open leaf slot.
   Step 2: Walk back UP to the Root updating height = 1 + max(lh, rh).
   Step 3: Check BF = lh - rh at each ancestor.
   Step 4: At the FIRST (lowest) ancestor with |BF| > 1, apply ONE of:
     • LL (bf > +1 && key < node->left->key)  -> rightRotate(node)
     • RR (bf < -1 && key > node->right->key) -> leftRotate(node)
     • LR (bf > +1 && key > node->left->key)  -> leftRotate(left); rightRotate(node)
     • RL (bf < -1 && key < node->right->key) -> rightRotate(right); leftRotate(node)

2. WHY AT MOST ONE ROTATION FIXES ANY AVL INSERTION:
   Inserting 1 node can increase a subtree's height by AT MOST +1. Once you rotate
   the lowest unbalanced ancestor z, the rotated subtree shrinks by -1, returning
   z's height to its exact pre-insertion value! Therefore NO higher ancestor can
   remain unbalanced!
================================================================================
`,_=`/*
 * Topic 3: Complete AVL Insertion in C (LL, RR, LR, RL Auto-Rebalancing)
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

/* Complete AVL Insertion: At most ONE single or double rotation per insert! */
AVLNode *insertAVL(AVLNode *node, int key) {
    if (!node) return mk(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node; /* Duplicate keys ignored */

    node->height = 1 + maxInt(h(node->left), h(node->right));
    int bf = getBF(node);

    /* 4 Rotation Cases checked bottom-up on unwind */
    if (bf > 1 && key < node->left->key)  { printf("  [LL] RightRotate(%d)\\n", node->key); return rightRotate(node); }
    if (bf < -1 && key > node->right->key){ printf("  [RR] LeftRotate(%d)\\n", node->key);  return leftRotate(node); }
    if (bf > 1 && key > node->left->key)  { printf("  [LR] LeftRotate(%d) + RightRotate(%d)\\n", node->left->key, node->key); node->left = leftRotate(node->left); return rightRotate(node); }
    if (bf < -1 && key < node->right->key){ printf("  [RL] RightRotate(%d) + LeftRotate(%d)\\n", node->right->key, node->key); node->right = rightRotate(node->right); return leftRotate(node); }
    return node;
}

void preorder(AVLNode *r) { if (!r) return; printf("%d ", r->key); preorder(r->left); preorder(r->right); }

int main(void) {
    int seq[] = {10, 20, 30, 40, 50, 25};
    AVLNode *root = NULL;
    for (int i = 0; i < 6; i++) {
        printf("Insert %d:\\n", seq[i]);
        root = insertAVL(root, seq[i]);
    }
    printf("\\nFinal Preorder: "); preorder(root); printf("\\n");
    return 0;
}
`,ue=[{id:"seq1",label:"Classic All-4-Cases [10, 20, 30, 40, 50, 25]",keys:[10,20,30,40,50,25]},{id:"seq2",label:"Zig-Zag Sequence [50, 20, 35, 10, 30, 25]",keys:[50,20,35,10,30,25]},{id:"seq3",label:"Sorted Chain Stress [1, 2, 3, 4, 5, 6, 7]",keys:[1,2,3,4,5,6,7]}];function fe(){const[n,a]=s.useState(()=>{let o=null;for(const p of[10,20,30,40,50])o=S(o,p).root;return o}),[i,h]=s.useState("25"),[x,m]=s.useState(["Built [10, 20, 30, 40, 50] with auto RR rotations. Try inserting 25 to watch RL rotation at 20!"]),[d,l]=s.useState([]),[r,g]=s.useState(!1),B=(o=null)=>{const p=o!==null?o:parseInt(i,10);if(isNaN(p))return;const f=S(n,p);a(f.root);const O=f.events.length>0?`Insert ${p}: ${f.events.join(" | ")}`:`Insert ${p}: Balanced automatically (No rotation needed!)`;m(E=>[O,...E].slice(0,8)),o===null&&h("")},I=o=>{a(null),l(o.keys),m([`Loaded sequence [${o.keys.join(", ")}]. Click 'Step Next Key' to watch each insertion!`])},c=()=>{if(d.length===0)return;const[o,...p]=d;l(p);const f=S(n,o);a(f.root);const O=f.events.length>0?`Insert ${o}: ${f.events.join(" | ")}`:`Insert ${o}: No rotation needed`;m(E=>[O,...E].slice(0,8))},u=s.useMemo(()=>G(n),[n]);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-emerald-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 3"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold",children:"INSERTION & AUTO-REBALANCING"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["AVL Insertion: ",e.jsx("span",{className:"text-emerald-400",children:"Live Self-Balancing Builder"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Insert keys one-by-one and watch AVL rotations trigger automatically the instant any ancestor hits ",e.jsx("code",{className:"font-mono text-rose-300",children:"|BF| = 2"}),". Proof that every AVL insertion needs ",e.jsx("strong",{children:"at most 1 rotation event"}),"!"]}),e.jsx(w,{current:3})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive AVL Insertion & Rotation Trace"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:ue.map(o=>e.jsxs("button",{type:"button",onClick:()=>I(o),className:"text-left p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-400/50 text-xs transition",children:[e.jsx("div",{className:"font-bold text-emerald-300",children:o.label}),e.jsx("div",{className:"text-slate-400 mt-0.5",children:"Step through sequence one key at a time"})]},o.id))}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("input",{type:"number",value:i,onChange:o=>h(o.target.value),placeholder:"Insert key (e.g. 25)",className:"w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"}),e.jsxs("button",{type:"button",onClick:()=>B(null),className:"px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1",children:[e.jsx(oe,{className:"w-4 h-4"})," Insert Key"]}),d.length>0&&e.jsxs("button",{type:"button",onClick:c,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1",children:["Step Next: ",d[0]," (",d.length," left) ",e.jsx(Y,{className:"w-4 h-4"})]}),e.jsxs("button",{type:"button",onClick:()=>{a(null),l([]),m(["Tree cleared (NULL). Insert any keys!"])},className:"ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs flex items-center gap-1",children:[e.jsx(q,{className:"w-3.5 h-3.5"})," Clear Tree"]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsx("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(A,{tree:n,showBF:!0,showHeight:!0})}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-emerald-300 font-mono",children:"Rotation & Event Log"}),e.jsx("div",{className:"space-y-1.5 font-mono text-[11px] max-h-48 overflow-y-auto",children:x.map((o,p)=>e.jsx("div",{className:`p-2 rounded-lg border ${p===0?"bg-emerald-950/40 border-emerald-500/40 text-emerald-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:o},p))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1 font-mono",children:[e.jsxs("div",{children:["Nodes: ",e.jsx("strong",{className:"text-white",children:z(n)})," | Height: ",e.jsx("strong",{className:"text-amber-300",children:H(n)})]}),e.jsxs("div",{className:"text-slate-400",children:["Inorder: [",u.join(", "),"]"]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(b,{className:"w-6 h-6 text-amber-400"})," Exam Drill: Build [10, 20, 30, 40, 50, 25] on Paper"]}),e.jsxs("button",{type:"button",onClick:()=>g(o=>!o),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[r?e.jsx(j,{className:"w-4 h-4"}):e.jsx(v,{className:"w-4 h-4"}),r?"Hide Step Trace":"Show Step Trace"]})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"On paper, draw the tree after each single insertion, check BFs bottom-up, and write the rotation name right beside the arrow!"}),r&&e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300 space-y-1",children:[e.jsx("div",{children:"• Insert 10, 20, 30 → RR at 10 → LeftRotate(10) → Root 20 (10, 30)"}),e.jsx("div",{children:"• Insert 40, 50 → RR at 30 → LeftRotate(30) → 40 becomes 20->right (with 30 & 50)"}),e.jsx("div",{children:"• Insert 25 → lands at 30->left → RL at 20 (BF=-2, 40=+1) → RightRotate(40) + LeftRotate(20) → Final Root = 30!"})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(T,{className:"w-6 h-6"})," C Code: Complete AVL Insertion Engine"]}),e.jsx(R,{code:_,initialCode:_,title:"avl_insertion_complete_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(L,{title:"Topic 3: AVL Insertion — 10 Questions",subtitle:"Check rotation conditions, bottom-up unwind, and build complexity",questions:me})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(N,{content:pe,title:"AVL Topic 3: Insertion Masterclass Study Note",downloadFileName:"AVL_Topic3_Insertion_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{topicName:"AVL Tree Insertion",mentorAdvice:"An AVL insertion NEVER needs more than ONE single or double rotation — stop looking for rotations as soon as the lowest unbalanced ancestor is fixed!"})})]})}const Ve=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})),be=[{id:1,level:"basic",question:"How many rotations can a SINGLE AVL deletion trigger in the worst case?",shortAnswer:"Up to O(log N) rotations propagating up from the deleted node's parent to the Root!",explanation:"Rotating an unbalanced subtree in L+1/L-1/R-1/R+1 can reduce its height by 1, unbalancing its parent and cascading upward.",hint:"Insertion = at most 1; Deletion = up to O(log N)."},{id:2,level:"moderate",question:"Why can't AVL deletion classify rotations using `key < root->left->key` like Insertion does?",shortAnswer:"Because the deleted key came from the SHORTER subtree that shrank — the imbalance lives on the OPPOSITE surviving child, whose shape only `getBF(child)` knows!",explanation:"After deleting from `right`, `left` is now too tall; checking `getBF(root->left)` tells us whether `left` is left-heavy (`>= 0`) or right-heavy (`< 0`).",hint:"Key was deleted from the opposite side!"},{id:3,level:"moderate",question:"When `bf(root) == +2` and `bf(root->left) == 0` (`L0` case after right-subtree deletion), which rotation runs and does height shrink?",shortAnswer:"LL Single Right Rotation runs, and the subtree height does NOT shrink — so no further rotations occur above!",explanation:"Because child BF=0 means both branches of left are equal, lifting left keeps the total height equal to pre-deletion.",hint:"L0 stops cascading immediately!"},{id:4,level:"moderate",question:"In C, after replacing a 2-child node with its Inorder Successor `succ->key`, why must you update height and rebalance at THAT node too?",shortAnswer:"Removing `succ` from `root->right` may shrink `root->right`'s height, turning `root` into BF = +2!",explanation:"So rebalancing MUST run after recursive `root->right = deleteAVL(root->right, succ->key);`.",hint:"Successor deletion happens inside the right subtree."},{id:5,level:"basic",question:"What is the overall Time Complexity of a single AVL Deletion (even with O(log N) cascading rotations)?",shortAnswer:"Still O(log N)! Each ancestor up the path does O(1) rotation work, summing to O(h) = O(log N).",explanation:"Even in the worst case of rotating at every level from leaf to root, O(log N) × O(1) = O(log N).",hint:"One upward pass of height O(log N)."},{id:6,level:"basic",question:"In R+1 deletion case (`bf(root) == -2`, `bf(root->right) == +1`), which rotation runs?",shortAnswer:"RL Double Rotation: `RightRotate(root->right)` followed by `LeftRotate(root)`!",explanation:"Same logic as RL insertion because parent is negative (-2) and right child is positive (+1).",hint:"Opposite signs (-2, +1) -> RL Double Rotation."},{id:7,level:"moderate",question:"Why do Fibonacci Min-AVL trees trigger the maximum number of cascading rotations during deletion?",shortAnswer:"Deleting a leaf in the shorter subtree shrinks its height while every ancestor along the spine has BF = +1 (changing to +2!), propagating rotations upward!",explanation:"All internal nodes sit right on the edge of imbalance (+1 or -1).",hint:"Look at BF values on a Fibonacci AVL tree: all +1!"},{id:8,level:"basic",question:"What happens if we try to delete a missing key `999` from an AVL tree?",shortAnswer:"Recursion hits `NULL`, returns `NULL`, no heights change, zero rotations occur — total O(log N) time.",explanation:"Only modified paths get checked for rotations.",hint:"Base case `if (!root) return NULL;`."},{id:9,level:"moderate",question:"In standard AVL deletion, can you replace a 2-child node with its Inorder Predecessor (`findMax(root->left)`) instead of Inorder Successor?",shortAnswer:"YES! Both are valid BST replacements as long as you rebalance along the left subtree path afterward.",explanation:"Just replace with `pred->key`, call `root->left = deleteAVL(root->left, pred->key)`, then run the same 4 BF rotation checks.",hint:"Mirror image works identically!"},{id:10,level:"advanced",question:"Between AVL Deletion and Red-Black Tree Deletion, which one does fewer rotations on average?",shortAnswer:"Red-Black Trees guarantee at most 3 rotations on deletion (O(1) rotations), whereas AVL can do up to O(log N) rotations — though AVL keeps searches faster!",explanation:"That's why Red-Black Trees power Linux `epoll`/C++ `std::map` (frequent writes), while AVL excels when lookups dominate writes.",hint:"Strict balance costs slightly more rotations on delete."}],Le=`================================================================================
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
`,$=`/*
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
`;function Ne(){const[n,a]=s.useState(()=>F(5)),[i,h]=s.useState("120"),[x,m]=s.useState(["Loaded Fibonacci Min-AVL Tree (Height 5, 12 nodes). Click node 120 (or 110) to trigger CASCADING AVL Deletion rotations!"]),[d,l]=s.useState(!1),r=(c=null)=>{const u=c!==null?c:parseInt(i,10);if(isNaN(u))return;const o=K(n,u);a(o.root),m(p=>[`Delete ${u}: ${o.events.length?o.events.join(" -> "):"Key not found"}`,...p].slice(0,8))},g=()=>{a(F(5)),h("120"),m(["Reset to Fibonacci Min-AVL (12 nodes). Delete 120 to watch multi-level rotation!"])},B=()=>{let c=null;for(const u of[50,30,70,20,40,60,80,10])c=S(c,u).root;a(c),h("70"),m(["Loaded standard AVL tree. Try deleting 60 then 80 to see R0/R-1/L0 cases!"])},I=s.useMemo(()=>G(n),[n]);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/60 border border-rose-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 4"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold",children:"L0 / L+1 / L-1 · MULTI-ROTATION CASCADES"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["AVL Deletion: ",e.jsx("span",{className:"text-rose-400",children:"Cascading Rebalancing"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Unlike insertion, deleting a single node in an AVL tree can trigger ",e.jsx("strong",{children:"multiple rotations climbing back up to the Root"})," (",e.jsx("code",{className:"font-mono text-amber-300",children:"O(log N)"})," rotations). Click any node below to watch AVL Deletion rebalance!"]}),e.jsx(w,{current:4})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-rose-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive AVL Deletion & Multi-Rotation Visualizer"}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:g,className:"px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 font-bold",children:"Load Fibonacci Cascade Tree"}),e.jsx("button",{type:"button",onClick:B,className:"px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200",children:"Load Balanced 8-Node Tree"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("input",{type:"number",value:i,onChange:c=>h(c.target.value),placeholder:"Key to delete",className:"w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"}),e.jsxs("button",{type:"button",onClick:()=>r(null),className:"px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1",children:[e.jsx(se,{className:"w-4 h-4"})," Delete Key (or Click Node)"]}),e.jsxs("button",{type:"button",onClick:g,className:"ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300 flex items-center gap-1",children:[e.jsx(q,{className:"w-3.5 h-3.5"})," Reset"]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsx("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(A,{tree:n,showBF:!0,showHeight:!0,onNodeClick:c=>r(c)})}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-rose-300 font-mono",children:"Deletion & Cascade Log"}),e.jsx("div",{className:"space-y-1.5 font-mono text-[11px] max-h-52 overflow-y-auto",children:x.map((c,u)=>e.jsx("div",{className:`p-2 rounded-lg border ${u===0?"bg-rose-950/40 border-rose-500/40 text-rose-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:c},u))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1 font-mono",children:[e.jsxs("div",{children:["Nodes: ",e.jsx("strong",{className:"text-white",children:z(n)})," | Height: ",e.jsx("strong",{className:"text-amber-300",children:H(n)})]}),e.jsxs("div",{className:"text-slate-400",children:["Inorder: [",I.join(", "),"]"]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(b,{className:"w-6 h-6 text-amber-400"})," The 6 Deletion Cases (R0, R-1, R+1 / L0, L+1, L-1)"]}),e.jsxs("button",{type:"button",onClick:()=>l(c=>!c),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[d?e.jsx(j,{className:"w-4 h-4"}):e.jsx(v,{className:"w-4 h-4"}),d?"Hide Exam Question":"Show Exam Question"]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs font-mono text-left border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-950 text-amber-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Case"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Condition"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Rotation"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Continues Cascading Up?"})]})}),e.jsxs("tbody",{className:"text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-300",children:"L0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=+2, bf(left)=0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"RightRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-400",children:"NO (Stops!)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"L+1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=+2, bf(left)=+1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"RightRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"L-1 (LR)"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=+2, bf(left)=-1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"LR Double"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-300",children:"R0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=-2, bf(right)=0"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"LeftRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-emerald-400",children:"NO (Stops!)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"R-1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=-2, bf(right)=-1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"LeftRotate"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-300",children:"R+1 (RL)"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"bf=-2, bf(right)=+1"}),e.jsx("td",{className:"p-2.5 border border-slate-800",children:"RL Double"}),e.jsx("td",{className:"p-2.5 border border-slate-800 text-rose-400",children:"YES (Height shrinks -1)"})]})]})]})}),d&&e.jsx("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300",children:"Example: On the Fibonacci Min-AVL (Height 5, 12 nodes), deleting node 120 shrinks node 110, forcing L+1 RightRotate(100) AND cascading up to RightRotate(80)! Try clicking node 120 in the visualizer above to watch it live!"})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx(T,{className:"w-6 h-6"})," C Code: Complete AVL Deletion with Rebalancing"]}),e.jsx(R,{code:$,initialCode:$,title:"avl_deletion_complete_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(L,{title:"Topic 4: AVL Deletion — 10 Questions",subtitle:"Master L0/R0 vs cascading multi-rotations",questions:be})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(N,{content:Le,title:"AVL Topic 4: Deletion & Cascading Study Note",downloadFileName:"AVL_Topic4_Deletion_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{topicName:"AVL Deletion & Cascading Rebalance",mentorAdvice:"On deletion exams, NEVER stop checking Balance Factors after your first rotation — always climb all the way up to the Root!"})})]})}const Se=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"}));export{ve as T,Te as a,ke as b,Ve as c,Se as d};
