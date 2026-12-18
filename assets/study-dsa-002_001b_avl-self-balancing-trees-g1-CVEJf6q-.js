import{b as h,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as u,P as p,T as y}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as L}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{f as N,b as k,A as c,a as b}from"./study-dsa-002_001b_avl-self-balancing-trees-shared-DbbKfVAn.js";import{au as V,x as A,ar as w,O as R,K as v,t as j,E as T,b as S}from"./vendor-icons-DglONwLN.js";import{C as B}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const O=[{id:1,level:"basic",question:"How do AVL Trees guarantee O(log N) worst-case Search, Insert, and Delete even for sorted inputs?",shortAnswer:"Because rotations keep height strictly <= 1.44 * log2(N + 2), preventing skewed chains.",explanation:"Unlike plain BSTs (h = N), AVL height stays logarithmic at every step.",hint:"Bound comes from Fibonacci N(h)."},{id:2,level:"moderate",question:"Compare worst-case heights of AVL vs Red-Black Trees for N nodes:",shortAnswer:"AVL height <= 1.44 log2(N); Red-Black height <= 2.00 log2(N).",explanation:"AVL is more strictly balanced (faster searches), while Red-Black tolerates slight imbalance for fewer delete rotations.",hint:"1.44x vs 2.00x."},{id:3,level:"moderate",question:"Which struct field ordering saves 8 bytes per node on 64-bit systems?",shortAnswer:"`struct AVLNode { int key; int height; struct AVLNode *left, *right; };` (24 bytes, zero padding).",explanation:"Putting both 4-byte `int`s together fills one 8-byte aligned word instead of adding 4 bytes padding after each separated `int`.",hint:"Group same-sized smaller fields together."},{id:4,level:"basic",question:"When should an engineer pick a Red-Black Tree (e.g. C++ `std::map`) over an AVL Tree?",shortAnswer:"When insertions and deletions happen very frequently (write-heavy), because Red-Black needs at most O(1) rotations on delete vs O(log N) in AVL.",explanation:"AVL pays slightly more rebalancing work on deletes to earn shallower trees for faster reads.",hint:"Read-heavy = AVL; Write-heavy = Red-Black."},{id:5,level:"moderate",question:"Why does inserting 1,023 sorted keys [1..1023] yield an AVL tree of height 10 instead of 1,023?",shortAnswer:"RR rotations continually lift medians, giving near-perfect height ceil(log2(1024)) = 10!",explanation:"Worst-case sorted input becomes perfectly balanced in AVL!",hint:"2^10 - 1 = 1023."},{id:6,level:"basic",question:"What extra per-node memory overhead can replace a 4-byte `int height` in ultra-compact AVL engines?",shortAnswer:"A 2-bit Balance Factor tag (`-1, 0, +1`) stored in pointer low bits or a 1-byte `signed char bf`!",explanation:"You don't actually need absolute height to detect imbalance — updating relative `bf` works in O(1) too, though `int height` is much simpler to write bug-free!",hint:"Only 3 states exist: -1, 0, +1."},{id:7,level:"basic",question:"What is the space complexity of recursive `insertAVL`?",shortAnswer:"O(log N) stack frames (never O(N) because height is always O(log N)!).",explanation:"Even recursion stack overflow risk vanishes in AVL trees!",hint:"Stack depth equals height h = O(log N)."},{id:8,level:"moderate",question:"If an application does 99% lookups and 1% updates on 10 million records, which tree wins: Plain BST, AVL, or Red-Black?",shortAnswer:"AVL Tree! Its tighter 1.44 log2 N bound minimizes lookup comparisons by ~25-30% over Red-Black.",explanation:"Read-dominated in-memory indexes benefit directly from strict AVL balance.",hint:"99% reads favors tighter height!"}],C=`================================================================================
TOPIC 5: COMPLEXITY PROOFS, MEMORY LAYOUT & AVL vs BST vs RED-BLACK
================================================================================
1. STRUCT PADDING ON 64-BIT SYSTEMS:
   • Contiguous ints first: { int key; int height; Node* left; Node* right; } -> 24 Bytes
   • Interleaved ints & ptrs: { int key; Node* left; int height; Node* right; } -> 32 Bytes!

2. ASYMPTOTIC COMPARISON:
   Metric                Plain BST       AVL Tree         Red-Black Tree
   -------------------------------------------------------------------------
   Search (Worst)        O(N)            O(log N) [~1.44] O(log N) [~2.0]
   Insert (Worst)        O(N)            O(log N)         O(log N)
   Delete (Worst)        O(N)            O(log N)         O(log N)
   Rotations / Insert    0               <= 1 event       <= 2 rotations
   Rotations / Delete    0               O(log N)         <= 3 rotations
   Best Use Case         Static random   Read-heavy DB    Write-heavy OS maps
================================================================================
`,x=`/*
 * Topic 5: AVL Memory Layout, Height Caching Benchmark & BST Height Comparison
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 */
#include <stdio.h>
#include <stdlib.h>

/* Optimal 24-byte 64-bit struct (4B key + 4B height + 8B left + 8B right = 0 padding!) */
typedef struct AVLNode {
    int key;
    int height;
    struct AVLNode *left;
    struct AVLNode *right;
} AVLNode;

/* Bad padding 32-byte struct (4B + 4B pad + 8B + 4B + 4B pad + 8B) */
typedef struct BadAVLNode {
    int key;
    struct BadAVLNode *left;
    int height;
    struct BadAVLNode *right;
} BadAVLNode;

int h(AVLNode *n) { return n ? n->height : 0; }
int maxInt(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = k; n->height = 1; n->left = n->right = NULL;
    return n;
}

AVLNode *rr(AVLNode *y) {
    AVLNode *x = y->left, *T2 = x->right;
    x->right = y; y->left = T2;
    y->height = 1 + maxInt(h(y->left), h(y->right));
    x->height = 1 + maxInt(h(x->left), h(x->right));
    return x;
}

AVLNode *lr(AVLNode *x) {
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
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && key < n->left->key) return rr(n);
    if (bf < -1 && key > n->right->key) return lr(n);
    if (bf > 1 && key > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (bf < -1 && key < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

int main(void) {
    printf("=== AVL Memory & Height Comparison (Sorted 1..1023) ===\\n");
    printf("Optimal AVLNode size : %zu bytes (Zero padding!)\\n", sizeof(AVLNode));
    printf("Unaligned struct size: %zu bytes (Wastes 8 bytes/node!)\\n\\n", sizeof(BadAVLNode));

    AVLNode *root = NULL;
    for (int i = 1; i <= 1023; i++) root = insertAVL(root, i);

    printf("Inserted 1,023 sorted keys [1..1023]:\\n");
    printf("  Plain Skewed BST height = 1023 levels (O(N) worst case)\\n");
    printf("  AVL Balanced Tree height= %d levels   (O(log N) guaranteed!)\\n", root->height);
    return 0;
}
`;function _(){const[n,s]=h.useState(15);let a=null;for(let r=1;r<=n;r++)a=N(a,r*5).root;const d=k(a);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-indigo-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 5"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold",children:"COMPLEXITY PROOFS · STRUCT PADDING · AVL vs RED-BLACK"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["Complexity, Memory & ",e.jsx("span",{className:"text-indigo-400",children:"AVL vs BST vs Red-Black"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Understand 64-bit struct alignment (",e.jsx("code",{className:"font-mono text-emerald-300",children:"24B"})," vs ",e.jsx("code",{className:"font-mono text-rose-300",children:"32B"}),"), compare sorted-input stress tests interactively, and learn when real systems pick ",e.jsx("strong",{children:"AVL"})," vs ",e.jsx("strong",{children:"Red-Black Trees"}),"."]}),e.jsx(c,{current:5})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(V,{className:"w-6 h-6 text-indigo-400"})," Sorted Input Stress Race: AVL vs Unbalanced BST"]}),e.jsx("div",{className:"flex items-center gap-2 text-xs font-mono",children:[7,15,25].map(r=>e.jsxs("button",{type:"button",onClick:()=>s(r),className:`px-3 py-1.5 rounded-xl border font-bold ${n===r?"bg-indigo-600 border-indigo-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:["Insert ",r," Sorted Keys"]},r))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"bg-rose-950/30 border border-rose-500/30 rounded-2xl p-4",children:[e.jsx("div",{className:"text-rose-300 font-bold",children:"Unbalanced BST (Worst Case)"}),e.jsxs("div",{className:"text-2xl font-extrabold text-white mt-1",children:["Height = ",n]}),e.jsx("div",{className:"text-slate-400 mt-1",children:"Degrades to linear O(N) chain"})]}),e.jsxs("div",{className:"bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-4",children:[e.jsx("div",{className:"text-emerald-300 font-bold",children:"AVL Tree (Auto-Rotated)"}),e.jsxs("div",{className:"text-2xl font-extrabold text-white mt-1",children:["Height = ",d]}),e.jsx("div",{className:"text-slate-400 mt-1",children:"Logarithmic O(log N) guaranteed!"})]}),e.jsxs("div",{className:"bg-indigo-950/30 border border-indigo-500/30 rounded-2xl p-4",children:[e.jsx("div",{className:"text-indigo-300 font-bold",children:"Speedup Factor"}),e.jsxs("div",{className:"text-2xl font-extrabold text-white mt-1",children:[(n/d).toFixed(1),"x Fewer Steps"]}),e.jsx("div",{className:"text-slate-400 mt-1",children:"For N=1,000,000: ~35,000x faster!"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(b,{tree:a,showBF:!0})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Engineering Decision Matrix: Plain BST vs AVL vs Red-Black"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs font-mono text-left border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-950 text-indigo-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Feature"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Plain BST"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"AVL Tree"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Red-Black Tree"})]})}),e.jsxs("tbody",{className:"text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Max Height"}),e.jsx("td",{className:"p-3 border border-slate-800 text-rose-400",children:"N (Skewed)"}),e.jsx("td",{className:"p-3 border border-slate-800 text-emerald-400",children:"1.44 log2(N)"}),e.jsx("td",{className:"p-3 border border-slate-800 text-cyan-300",children:"2.00 log2(N)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Search Speed"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"O(N) worst"}),e.jsx("td",{className:"p-3 border border-slate-800 text-emerald-400",children:"Fastest O(log N)"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"O(log N)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Rotations on Delete"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"0"}),e.jsx("td",{className:"p-3 border border-slate-800 text-amber-300",children:"O(log N) max"}),e.jsx("td",{className:"p-3 border border-slate-800 text-emerald-400",children:"At most 3 (O(1))"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Real-World Usage"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"Teaching"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"Read-heavy Indexes"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"C++ std::map, Linux CFS"})]})]})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx(A,{className:"w-6 h-6"})," C Code: Struct Padding & 1,023 Sorted Keys Benchmark"]}),e.jsx(L,{code:x,initialCode:x,title:"avl_vs_bst_benchmark_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(u,{title:"Topic 5: Complexity & Architecture — 8 Questions",subtitle:"Check struct padding, asymptotic bounds, and Red-Black tradeoffs",questions:O})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(p,{content:C,title:"AVL Topic 5: Complexity & Struct Padding Note",downloadFileName:"AVL_Topic5_Complexity_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{topicName:"AVL Complexity & Architecture",mentorAdvice:"Always pack `int key` and `int height` adjacent inside your C struct — placing a pointer between them wastes 8 bytes per node on 64-bit CPUs!"})})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})),E=[{id:1,level:"basic",question:"On exam paper, after inserting a new leaf, which nodes' Balance Factors can possibly change?",shortAnswer:"ONLY the ancestors directly along the path from the new leaf back up to the Root!",explanation:"Subtrees untouched by the insertion never change height, saving you from recomputing the entire tree on paper.",hint:"Walk strictly upward along the arrow trail you followed down!"},{id:2,level:"moderate",question:"When naming LL/RR/LR/RL on exam paper at the +2/-2 pivot P, how do you instantly read the two letters?",shortAnswer:"Trace the first TWO edges downward from pivot P toward the newly inserted node (L=left, R=right)!",explanation:"Left then Left = LL; Left then Right = LR; Right then Right = RR; Right then Left = RL.",hint:"Follow the 2-step trail starting at pivot P!"},{id:3,level:"moderate",question:"Why should students NEVER skip drawing intermediate steps after rotations in university exams?",shortAnswer:"Step-marking awards points for showing the unbalanced BF (+2/-2) AND naming the exact rotation BEFORE drawing the balanced tree.",explanation:"Examiners deduct marks if a balanced tree magically appears without showing which pivot rotated!",hint:"Circle the +2/-2 node and write `RR` / `LR` explicitly."},{id:4,level:"moderate",question:"Construct an AVL tree for months inserted alphabetically? Better yet, try keys [50, 40, 30, 20, 10]. What is the Root and Height?",shortAnswer:"Root = 40 (L=20(10,30), R=50), Height = 3! Notice 50->40->30 rotates at 50 (LL) making 40 root; 20,10 triggers LL at 30 lifting 20!",explanation:"Five descending keys collapse to height 3 instead of a 5-node skewed chain.",hint:"Trace 50,40,30 -> 40(30,50); then add 20,10 -> LL at 30!"},{id:5,level:"basic",question:"What is the quick sanity check after every pen-and-paper AVL drawing?",shortAnswer:"(1) Verify every BF is in {-1, 0, +1}, and (2) Verify Inorder traversal lists every inserted key in sorted order.",explanation:"Catches lost subtrees (`T2`) immediately!",hint:"Check both Balance Factors AND Inorder!"},{id:6,level:"moderate",question:"Suppose you insert [64, 1, 14, 26, 13, 110, 98, 85] into an empty AVL tree. What happens after inserting 14?",shortAnswer:"LR Imbalance at 64 (64 -> left 1 -> right 14)! LR Double Rotation lifts 14 to Root with L=1, R=64.",explanation:"Always trace the first 3 keys carefully before adding 26.",hint:"1 < 64, 14 > 1 -> LR!"},{id:7,level:"basic",question:"If a tree has 7 nodes and EVERY node has BF = 0, what is its exact height?",shortAnswer:"Height = 3 levels (a perfect binary tree of 1 + 2 + 4 = 7 nodes).",explanation:"Every internal node has equal left & right subtree heights.",hint:"2^h - 1 = 7 -> h = 3."},{id:8,level:"advanced",question:"Why can deleting Root in a large balanced AVL tree still preserve height OR reduce it by 1?",shortAnswer:"If the taller side shrinks to match the shorter side (BF goes +1->0), height drops by 1; if another subtree keeps height h-1, height stays unchanged.",explanation:"Always recompute heights up to the root during deletion exams.",hint:"Track exact subtree heights at each ancestor."}],I=`================================================================================
TOPIC 6: PEN-AND-PAPER EXAM MASTERCLASS FOR AVL TREES
================================================================================
1. THE 4-STEP NOTEBOOK METHOD FOR BUILDING AN AVL TREE IN AN EXAM:
   Step 1: Draw the BST step cleanly for the next key.
   Step 2: Walk back UP ONLY along the insertion path to the Root, writing
           (HL - HR) beside each node you pass.
   Step 3: The FIRST node hitting +2 or -2 is your pivot P:
           • Look at the NEXT TWO steps you took from P toward the new leaf!
           • Left-Left   -> LL (Single Right Rotation at P)
           • Right-Right -> RR (Single Left Rotation at P)
           • Left-Right  -> LR (Middle child of those 3 rises above P & child!)
           • Right-Left  -> RL (Middle child of those 3 rises above P & child!)
   Step 4: Redraw cleanly with updated BFs before inserting the next key!

2. EXAM GOLDEN SANITY CHECKS:
   • Every node's BF MUST be in {-1, 0, +1} at the end of EVERY step.
   • Inorder traversal of your final drawing MUST match sorted input!
   • For full exam marks, ALWAYS circle the \`+2\`/\`-2\` pivot and label "LL / RR / LR / RL Rotation" beside your arrow!
================================================================================
`,f=`/*
 * Topic 6: Classroom Exam Walkthrough — Classic Sequence [21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7]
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
AVLNode *rr(AVLNode *y) {
    AVLNode *x = y->left, *T2 = x->right;
    x->right = y; y->left = T2;
    y->height = 1 + maxInt(h(y->left), h(y->right));
    x->height = 1 + maxInt(h(x->left), h(x->right));
    return x;
}
AVLNode *lr(AVLNode *x) {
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
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && key < n->left->key)  { printf("  -> LL RightRotate(%d)\\n", n->key); return rr(n); }
    if (bf < -1 && key > n->right->key){ printf("  -> RR LeftRotate(%d)\\n", n->key);  return lr(n); }
    if (bf > 1 && key > n->left->key)  { printf("  -> LR at %d\\n", n->key); n->left = lr(n->left); return rr(n); }
    if (bf < -1 && key < n->right->key){ printf("  -> RL at %d\\n", n->key); n->right = rr(n->right); return lr(n); }
    return n;
}
void preorder(AVLNode *r) { if (!r) return; printf("%d ", r->key); preorder(r->left); preorder(r->right); }
void inorder(AVLNode *r)  { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    int seq[] = {21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7};
    int n = sizeof(seq) / sizeof(seq[0]);
    AVLNode *root = NULL;

    printf("=== University Exam Sequence Trace ===\\n");
    for (int i = 0; i < n; i++) {
        printf("Step %2d: Insert %d\\n", i + 1, seq[i]);
        root = insertAVL(root, seq[i]);
    }
    printf("\\nFinal Root = %d, Height = %d\\n", root->key, root->height);
    printf("Inorder : "); inorder(root); printf("\\n");
    printf("Preorder: "); preorder(root); printf("\\n");
    return 0;
}
`,o=[21,26,30,9,4,14,28,18,15,10,2,3,7];function F(){const[n,s]=h.useState(5),[a,d]=h.useState({});let r=null,l="Empty AVL Tree";for(let t=0;t<n;t++){const i=N(r,o[t]);r=i.root,t===n-1&&(l=i.events.length>0?`Inserted ${o[t]} -> ${i.events.join(" | ")}`:`Inserted ${o[t]} (Balanced, no rotation)`)}return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/50 border border-amber-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 6"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold",children:"PEN & PAPER EXAM MASTERCLASS + CLASSROOM Q&A"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["AVL Pen & Paper Exam Lab & ",e.jsx("span",{className:"text-amber-400",children:"Classroom Dialogue"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Step through a classic 13-key university exam problem ",e.jsx("code",{className:"font-mono text-cyan-300",children:"[21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7]"})," one pencil stroke at a time, and learn the exact exam presentation marks scheme!"]}),e.jsx(c,{current:6})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(w,{className:"w-6 h-6 text-amber-400"})," Interactive University Exam Walkthrough (13 Keys)"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Click any prefix step or advance one key at a time to see how your notebook drawing evolves!"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",disabled:n<=1,onClick:()=>s(t=>Math.max(1,t-1)),className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs disabled:opacity-40",children:"Prev Key"}),e.jsxs("button",{type:"button",disabled:n>=o.length,onClick:()=>s(t=>Math.min(o.length,t+1)),className:"px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1",children:["Next Key (",n<o.length?o[n]:"Done",") ",e.jsx(R,{className:"w-4 h-4"})]}),e.jsxs("button",{type:"button",onClick:()=>s(1),className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs flex items-center gap-1",children:[e.jsx(v,{className:"w-3.5 h-3.5"})," Restart"]})]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 font-mono text-xs",children:o.map((t,i)=>e.jsx("button",{type:"button",onClick:()=>s(i+1),className:`px-2.5 py-1 rounded-lg border ${i<n?"bg-teal-950/70 border-teal-400 text-teal-200 font-bold":"bg-slate-950 border-slate-800 text-slate-500"}`,children:t},i))}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 text-xs font-mono text-amber-200",children:["Step ",n,"/",o.length,": ",l]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(b,{tree:r,showBF:!0,showHeight:!0,highlightNodes:[o[n-1]]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx(j,{className:"w-6 h-6"})," Barrackpore Classroom Lab Dialogue"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("div",{className:"font-bold text-sky-300",children:'Student (Srijita): "Sir, how do I quickly tell LR vs RL apart on exam paper?"'}),e.jsxs("p",{className:"text-slate-300 mt-1",children:[e.jsx("strong",{children:"Sukanta Sir:"}),' "Stand on the ',e.jsx("code",{className:"font-mono",children:"+2"})," or ",e.jsx("code",{className:"font-mono",children:"-2"}),` unbalanced node and walk JUST TWO STEPS toward the newly added node. Left then Right? That's LR! Right then Left? RL! Straight Left twice? LL! Straight Right twice? RR!"`]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("div",{className:"font-bold text-amber-300",children:'Student (Souvik): "Should I redraw the whole tree after every single rotation in the exam?"'}),e.jsxs("p",{className:"text-slate-300 mt-1",children:[e.jsx("strong",{children:"Sukanta Sir:"}),' "Only redraw whenever a rotation happens (or once per few non-rotating inserts), and ALWAYS write the Balance Factor next to the rotated node so the examiner awards full step marks!"']})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Self-Test Notebook Drills (Draw First, Then Reveal!)"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 items-start text-xs",children:[{id:"d1",q:"Insert [50, 40, 30, 20, 10] into an empty AVL tree.",a:"Step 1: [50,40,30] -> LL at 50 -> 40(30,50). Step 2: add 20,10 -> LL at 30 -> 20(10,30). Final Root=40 (L=20(10,30), R=50), Height=3!"},{id:"d2",q:"Insert [15, 20, 24, 10, 13, 7, 30, 36, 25] into an empty AVL tree.",a:"Check key milestones: [15,20,24]->RR->20(15,24); +10,13->LR at 15->13(10,15); +7->LL at 20->13 rises to Root! +30,36->RR at 24->30; +25->Preorder ends centered around Root 13/20!"}].map(t=>{const i=!!a[t.id];return e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsx("div",{className:"font-semibold text-white",children:t.q}),e.jsxs("button",{type:"button",onClick:()=>d(g=>({...g,[t.id]:!g[t.id]})),className:"px-3 py-1 rounded-lg bg-amber-600 text-white font-bold shrink-0 flex items-center gap-1",children:[i?e.jsx(T,{className:"w-3.5 h-3.5"}):e.jsx(S,{className:"w-3.5 h-3.5"}),i?"Hide":"Reveal"]})]}),i&&e.jsx("div",{className:"font-mono text-emerald-300 bg-emerald-950/30 p-3 rounded-lg border border-emerald-500/30",children:t.a})]},t.id)})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx(A,{className:"w-6 h-6"})," C Code: Exam Sequence Trace"]}),e.jsx(L,{code:f,initialCode:f,title:"avl_classroom_exam_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(u,{title:"Topic 6: Exam & Pen-and-Paper Mastery — 8 Questions",subtitle:"Verify step-marking, two-edge rotation rule, and sanity checks",questions:E})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(p,{content:I,title:"AVL Topic 6: Pen & Paper Exam Study Note",downloadFileName:"AVL_Topic6_Exam_Guide_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{topicName:"AVL Exam & Pen-and-Paper Lab",mentorAdvice:"Always run the 2-step edge check from the unbalanced pivot (+2/-2) toward the new node, and circle your rotation clearly on the exam sheet!"})})]})}const he=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),P=`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int key, height; struct Node *left, *right; } Node;

Node *mk(int k) { Node *n = malloc(sizeof(Node)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
int computeHeightAndReport(Node *r) {
    if (!r) return 0;
    int lh = computeHeightAndReport(r->left);
    int rh = computeHeightAndReport(r->right);
    r->height = 1 + (lh > rh ? lh : rh);
    int bf = lh - rh;
    printf("Node %2d | Height=%d | BF=%+d %s\\n", r->key, r->height, bf, (bf > 1 || bf < -1) ? "[IMBALANCE!]" : "[OK]");
    return r->height;
}

int main(void) {
    Node *root = mk(50);
    root->left = mk(30); root->right = mk(70);
    root->left->left = mk(20); root->left->left->left = mk(10);
    computeHeightAndReport(root);
    return 0;
}
`,z=`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int key; struct Node *left, *right; } Node;
Node *mk(int k) { Node *n = malloc(sizeof(Node)); n->key=k; n->left=n->right=NULL; return n; }

/* Returns exact height if balanced, or -1 immediately on first imbalance (O(N) time) */
int checkBalancedFast(Node *r) {
    if (!r) return 0;
    int lh = checkBalancedFast(r->left);
    if (lh == -1) return -1;
    int rh = checkBalancedFast(r->right);
    if (rh == -1) return -1;
    if (abs(lh - rh) > 1) return -1;
    return 1 + (lh > rh ? lh : rh);
}

int main(void) {
    Node *ok = mk(20); ok->left = mk(10); ok->right = mk(30);
    Node *bad = mk(10); bad->right = mk(20); bad->right->right = mk(30);
    printf("Tree 1 balanced? %s\\n", checkBalancedFast(ok) != -1 ? "YES" : "NO");
    printf("Tree 2 balanced? %s\\n", checkBalancedFast(bad) != -1 ? "YES" : "NO");
    return 0;
}
`,M=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int leftRotCount = 0, rightRotCount = 0;

int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
AVLNode *rr(AVLNode *y) { rightRotCount++; AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *lr(AVLNode *x) { leftRotCount++;  AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *ins(AVLNode *n, int k) {
    if (!n) return mk(k);
    if (k < n->key) n->left = ins(n->left, k);
    else if (k > n->key) n->right = ins(n->right, k);
    n->height = 1 + mx(h(n->left), h(n->right));
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && k < n->left->key) return rr(n);
    if (bf < -1 && k > n->right->key) return lr(n);
    if (bf > 1 && k > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (bf < -1 && k < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

int main(void) {
    int seq[] = {14, 17, 11, 7, 53, 4, 13, 12, 8};
    AVLNode *root = NULL;
    for (int i = 0; i < 9; i++) root = ins(root, seq[i]);
    printf("Total Left Rotations: %d | Total Right Rotations: %d\\n", leftRotCount, rightRotCount);
    return 0;
}
`,H=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height, size; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int sz(AVLNode *n) { return n ? n->size : 0; }
int mx(int a, int b) { return a > b ? a : b; }
void pull(AVLNode *n) {
    n->height = 1 + mx(h(n->left), h(n->right));
    n->size   = 1 + sz(n->left) + sz(n->right);
}
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->size=1; n->left=n->right=NULL; return n; }

AVLNode *rr(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; pull(y); pull(x); return x; }
AVLNode *lr(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; pull(x); pull(y); return y; }

AVLNode *ins(AVLNode *n, int k) {
    if (!n) return mk(k);
    if (k < n->key) n->left = ins(n->left, k);
    else if (k > n->key) n->right = ins(n->right, k);
    pull(n);
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && k < n->left->key) return rr(n);
    if (bf < -1 && k > n->right->key) return lr(n);
    if (bf > 1 && k > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (bf < -1 && k < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

int kthSmallest(AVLNode *r, int k) {
    if (!r || k < 1 || k > sz(r)) return -1;
    int leftCount = sz(r->left);
    if (k == leftCount + 1) return r->key;
    if (k <= leftCount) return kthSmallest(r->left, k);
    return kthSmallest(r->right, k - leftCount - 1);
}

int main(void) {
    int a[] = {50, 20, 40, 10, 30, 60};
    AVLNode *root = NULL;
    for (int i = 0; i < 6; i++) root = ins(root, a[i]);
    printf("4th smallest element = %d (in O(log N) time!)\\n", kthSmallest(root, 4));
    return 0;
}
`,U=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *rightRotate(AVLNode *y) {
    AVLNode *x = y->left;
    AVLNode *T2 = x->right;
    x->right = y;
    y->left = T2;
    y->height = 1 + mx(h(y->left), h(y->right));
    x->height = 1 + mx(h(x->left), h(x->right));
    return x;
}

int main(void) {
    AVLNode *y = mk(30); y->left = mk(20); y->left->left = mk(10); y->left->right = mk(25);
    y->left->height = 2; y->height = 3;
    y = rightRotate(y);
    printf("New Root=%d, y=%d, T2=%d\\n", y->key, y->right->key, y->right->left->key);
    return 0;
}
`,D=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *leftRotate(AVLNode *x) {
    AVLNode *y = x->right;
    AVLNode *T2 = y->left;
    y->left = x;
    x->right = T2;
    x->height = 1 + mx(h(x->left), h(x->right));
    y->height = 1 + mx(h(y->left), h(y->right));
    return y;
}

int main(void) {
    AVLNode *x = mk(10); x->right = mk(20); x->right->left = mk(15); x->right->right = mk(30);
    x->right->height = 2; x->height = 3;
    x = leftRotate(x);
    printf("New Root=%d, x=%d, T2=%d\\n", x->key, x->left->key, x->left->right->key);
    return 0;
}
`,q=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *rightRotate(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *leftRotate(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *fixLR(AVLNode *z) { z->left = leftRotate(z->left); return rightRotate(z); }
AVLNode *fixRL(AVLNode *z) { z->right = rightRotate(z->right); return leftRotate(z); }

int main(void) {
    AVLNode *z = mk(30); z->left = mk(10); z->left->right = mk(20); z->left->height = 2; z->height = 3;
    z = fixLR(z);
    printf("After LR -> Root=%d, Left=%d, Right=%d\\n", z->key, z->left->key, z->right->key);
    return 0;
}
`,W=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
int bf(AVLNode *n) { return n ? h(n->left) - h(n->right) : 0; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
AVLNode *rr(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *lr(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *insertAVL(AVLNode *n, int key) {
    if (!n) return mk(key);
    if (key < n->key) n->left = insertAVL(n->left, key);
    else if (key > n->key) n->right = insertAVL(n->right, key);
    else return n;
    n->height = 1 + mx(h(n->left), h(n->right));
    int b = bf(n);
    if (b > 1 && key < n->left->key)  { printf("RR at %d\\n", n->key); return rr(n); }
    if (b < -1 && key > n->right->key){ printf("LR at %d\\n", n->key); return lr(n); }
    if (b > 1 && key > n->left->key)  { printf("LR Double at %d\\n", n->key); n->left = lr(n->left); return rr(n); }
    if (b < -1 && key < n->right->key){ printf("RL Double at %d\\n", n->key); n->right = rr(n->right); return lr(n); }
    return n;
}

int main(void) {
    int a[] = {10, 20, 30, 40, 50, 25};
    AVLNode *root = NULL;
    for (int i = 0; i < 6; i++) root = insertAVL(root, a[i]);
    printf("Final Root: %d (Height=%d)\\n", root->key, root->height);
    return 0;
}
`,Y=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
int bf(AVLNode *n) { return n ? h(n->left) - h(n->right) : 0; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
AVLNode *rr(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *lr(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *insertAVL(AVLNode *n, int key) {
    if (!n) return mk(key);
    if (key < n->key) n->left = insertAVL(n->left, key);
    else if (key > n->key) n->right = insertAVL(n->right, key);
    else return n;
    n->height = 1 + mx(h(n->left), h(n->right));
    int b = bf(n);
    if (b > 1 && key < n->left->key) return rr(n);
    if (b < -1 && key > n->right->key) return lr(n);
    if (b > 1 && key > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (b < -1 && key < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

AVLNode *minVal(AVLNode *n) { while (n->left) n = n->left; return n; }

AVLNode *deleteAVL(AVLNode *r, int key) {
    if (!r) return NULL;
    if (key < r->key) r->left = deleteAVL(r->left, key);
    else if (key > r->key) r->right = deleteAVL(r->right, key);
    else {
        if (!r->left || !r->right) { AVLNode *t = r->left ? r->left : r->right; free(r); return t; }
        AVLNode *s = minVal(r->right);
        r->key = s->key;
        r->right = deleteAVL(r->right, s->key);
    }
    r->height = 1 + mx(h(r->left), h(r->right));
    int b = bf(r);
    if (b > 1 && bf(r->left) >= 0) return rr(r);
    if (b > 1 && bf(r->left) < 0)  { r->left = lr(r->left); return rr(r); }
    if (b < -1 && bf(r->right) <= 0) return lr(r);
    if (b < -1 && bf(r->right) > 0)  { r->right = rr(r->right); return lr(r); }
    return r;
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d(BF=%+d) ", r->key, bf(r)); inorder(r->right); }

int main(void) {
    int a[] = {50, 30, 70, 20, 40, 60, 80, 10, 35, 45, 75, 5};
    AVLNode *root = NULL;
    for (int i = 0; i < 12; i++) root = insertAVL(root, a[i]);
    root = deleteAVL(root, 75);
    root = deleteAVL(root, 60);
    inorder(root); printf("\\n");
    return 0;
}
`,G=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *buildMinAVL(int height, int *cnt) {
    if (height <= 0) return NULL;
    if (height == 1) return mk((*cnt)++ * 10);
    AVLNode *l = buildMinAVL(height - 1, cnt);
    AVLNode *root = mk((*cnt)++ * 10);
    AVLNode *r = buildMinAVL(height - 2, cnt);
    root->left = l; root->right = r;
    root->height = 1 + (h(l) > h(r) ? h(l) : h(r));
    return root;
}

int count(AVLNode *r) { return r ? 1 + count(r->left) + count(r->right) : 0; }

int main(void) {
    int c = 1;
    AVLNode *root = buildMinAVL(5, &c);
    printf("Min-AVL Height 5 has %d nodes (N(5)=12)!\\n", count(root));
    return 0;
}
`,K=`#include <stdio.h>
#include <stdlib.h>
#include <limits.h>
#include <stdbool.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

bool validateAVL(AVLNode *r, long minB, long maxB, int *outHeight) {
    if (!r) { *outHeight = 0; return true; }
    if (r->key <= minB || r->key >= maxB) return false;
    int lh = 0, rh = 0;
    if (!validateAVL(r->left, minB, r->key, &lh)) return false;
    if (!validateAVL(r->right, r->key, maxB, &rh)) return false;
    if (abs(lh - rh) > 1) return false;
    *outHeight = 1 + (lh > rh ? lh : rh);
    return r->height == *outHeight;
}

int main(void) {
    AVLNode *ok = mk(20); ok->left = mk(10); ok->right = mk(30); ok->height = 2;
    int h = 0;
    printf("Valid AVL? %s\\n", validateAVL(ok, LONG_MIN, LONG_MAX, &h) ? "YES" : "NO");
    return 0;
}
`,$=`#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
AVLNode *rr(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *lr(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *ins(AVLNode *n, int k) {
    if (!n) return mk(k);
    if (k < n->key) n->left = ins(n->left, k);
    else if (k > n->key) n->right = ins(n->right, k);
    n->height = 1 + mx(h(n->left), h(n->right));
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && k < n->left->key) return rr(n);
    if (bf < -1 && k > n->right->key) return lr(n);
    if (bf > 1 && k > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (bf < -1 && k < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

int main(void) {
    AVLNode *root = NULL;
    for (int i = 1; i <= 1023; i++) root = ins(root, i);
    printf("Sorted 1..1023 AVL Height = %d (vs 1023 in plain BST!)\\n", root->height);
    return 0;
}
`,X="DSA Module 2.1b: AVL Self-Balancing Trees Practical Lab",Q="Data Structures & Algorithms in C",Z="University & Industrial Standards",J=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ee={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},te=[{projectId:"AVL_001",title:"Compute Height & Balance Factor for Every Node in an Arbitrary Binary Tree",difficulty:"Beginner",description:"Write a C program using cached heights to compute and print the Balance Factor `BF(N) = H(Left) - H(Right)` for every node and flag any unbalanced ancestor (`|BF| > 1`).",learningOutcome:"Bottom-Up Height & Balance Factor Verification",exampleText:"Tree: [50, 30, 70, 20, 10]",exampleOutput:`Node 10: H=1, BF=0
Node 20: H=2, BF=+1
Node 30: H=3, BF=+2 [IMBALANCE!]`,logicExplanation:"Use postorder traversal so child heights are finalized before parent BF subtraction.",answerFile:"./answers/answer1.c",codeExplanation:"Computes height recursively and prints BF."},{projectId:"AVL_002",title:"Implement Right Rotation (LL Fix) with Subtree T2 Transfer",difficulty:"Beginner",description:"Implement `rightRotate(AVLNode *y)` cleanly in C, demonstrating how middle subtree `T2 = x->right` attaches to `y->left` and updating `y->height` before `x->height`.",learningOutcome:"LL Pointer Mechanics & Height Order",exampleText:"y=30 -> left 20 (left 10, right 25)",exampleOutput:"New Root=20, 20->right=30, 30->left=25",logicExplanation:"Store `T2 = x->right`, link `x->right = y` and `y->left = T2`, then update `y` then `x`.",answerFile:"./answers/answer2.c",codeExplanation:"Clean 5-line Right Rotation."},{projectId:"AVL_003",title:"Implement Left Rotation (RR Fix) with Subtree T2 Transfer",difficulty:"Beginner",description:"Implement `leftRotate(AVLNode *x)` cleanly in C, preserving Inorder sorting across `x`, `y`, and `T2 = y->left`.",learningOutcome:"RR Pointer Mechanics",exampleText:"x=10 -> right 20 (left 15, right 30)",exampleOutput:"New Root=20, 20->left=10, 10->right=15",logicExplanation:"Symmetric mirror of Right Rotation.",answerFile:"./answers/answer3.c",codeExplanation:"Clean 5-line Left Rotation."},{projectId:"AVL_004",title:"Implement LR & RL Double Rotations for Zig-Zag Imbalances",difficulty:"Intermediate",description:"Write both `fixLR(z)` and `fixRL(z)` helpers that convert bent zig-zag imbalances into straight lines and rebalance them.",learningOutcome:"2-Step Zig-Zag Straightening",exampleText:"LR: 30 -> left 10 -> right 20",exampleOutput:"After LR: Root=20, Left=10, Right=30",logicExplanation:"LR = `LeftRotate(z->left)` + `RightRotate(z)`.",answerFile:"./answers/answer4.c",codeExplanation:"Modular double rotations."},{projectId:"AVL_005",title:"Complete Recursive AVL Insertion with Automatic LL/RR/LR/RL Logging",difficulty:"Intermediate",description:"Build a complete `insertAVL()` engine and trace `[10, 20, 30, 40, 50, 25]`, logging every rotation event automatically.",learningOutcome:"Full AVL Insertion Engine",exampleText:"Insert: 10, 20, 30, 40, 50, 25",exampleOutput:"RR at 10 | RR at 30 | RL at 20 -> Final Root: 30",logicExplanation:"Check `bf` and inserted key position vs child key.",answerFile:"./answers/answer5.c",codeExplanation:"Handles all 4 insertion rotation cases."},{projectId:"AVL_006",title:"Complete AVL Deletion with Cascading L0/L+1/L-1/R0/R-1/R+1 Rebalancing",difficulty:"Advanced",description:"Implement `deleteAVL()` using Inorder Successor for degree-2 nodes and child Balance Factor inspection (`getBF(root->left/right)`) for multi-rotation cascades.",learningOutcome:"Cascading AVL Deletion Mechanics",exampleText:"Delete 75, 60 from 12-node AVL tree",exampleOutput:"All surviving nodes maintain |BF| <= 1",logicExplanation:"Unlike insertion, deletion must inspect `getBF(child)` to distinguish single vs double rotations.",answerFile:"./answers/answer6.c",codeExplanation:"Production-grade `deleteAVL()` in C."},{projectId:"AVL_007",title:"Fibonacci Minimum-Node AVL Generator for Any Height h",difficulty:"Intermediate",description:"Write a C function `buildMinAVL(int h)` generating the exact minimum-node valid AVL tree of height `h` (`N(h) = N(h-1) + N(h-2) + 1`) and verify `|BF| <= 1` everywhere.",learningOutcome:"Fibonacci Height Lower Bound Proof",exampleText:"h = 5",exampleOutput:"Generated 12 nodes with every internal BF = +1",logicExplanation:"Recursively build height `h-1` on left and `h-2` on right.",answerFile:"./answers/answer7.c",codeExplanation:"Verifies tight Fibonacci AVL bound."},{projectId:"AVL_008",title:"Global `isValidAVL(root)` Verifier (Checks BOTH BST Order & Balance Factors)",difficulty:"Intermediate",description:"Write a C validator checking BOTH `(minBound, maxBound)` BST ordering AND `|BF| <= 1` plus cached height consistency across all nodes.",learningOutcome:"Dual BST + AVL Invariant Checking",exampleText:"Check valid vs corrupted tree",exampleOutput:"Valid AVL: YES | Corrupted Tree: NO",logicExplanation:"Pass `LONG_MIN`/`LONG_MAX` alongside height verification.",answerFile:"./answers/answer8.c",codeExplanation:"Catches both ordering and height bugs."},{projectId:"AVL_009",title:"Sorted Array vs Sorted AVL Insertion Height Benchmark (1..1023)",difficulty:"Beginner",description:"Insert keys `1` to `1023` sequentially into an AVL tree and verify that resulting height equals `10` (instead of skewed `1023`).",learningOutcome:"Empirical Proof of O(log N) Worst Case",exampleText:"Insert 1..1023 sorted",exampleOutput:"AVL Height = 10 (99.0% shallower than skewed BST!)",logicExplanation:"Continuous RR rotations maintain logarithmic depth.",answerFile:"./answers/answer9.c",codeExplanation:"Builds 1023-node tree cleanly."},{projectId:"AVL_010",title:"Check if an Existing Arbitrary BST Is Already AVL-Balanced in O(N) Time",difficulty:"Intermediate",description:"Implement an optimal single-pass bottom-up `checkBalancedFast()` returning `-1` immediately on any imbalance (`O(N)` instead of naive `O(N^2)`).",learningOutcome:"Single-Pass Bottom-Up O(N) Pruning",exampleText:"Balanced vs Skewed tree",exampleOutput:"O(N) Check: Balanced=YES, Skewed=NO",logicExplanation:"Return `-1` sentinel early whenever `|lh - rh| > 1`.",answerFile:"./answers/answer10.c",codeExplanation:"Optimal bottom-up height sentinel pattern."},{projectId:"AVL_011",title:"Count Total Left & Right Rotations Performed While Inserting N Keys",difficulty:"Intermediate",description:"Instrument `leftRotate` and `rightRotate` with global/pointer counters while inserting `[14, 17, 11, 7, 53, 4, 13, 12, 8]` and report total LL, RR, LR, RL rotations.",learningOutcome:"Rotation Telemetry & Profiling",exampleText:"Insert 9-key sequence",exampleOutput:"Total Left Rotations: 2 | Total Right Rotations: 3",logicExplanation:"Track pointer counters inside rotation helpers.",answerFile:"./answers/answer11.c",codeExplanation:"Rotation counter instrumentation."},{projectId:"AVL_012",title:"Order-Statistic AVL Tree: Find the K-th Smallest Element in O(log N) Time",difficulty:"Advanced",description:"Augment each `AVLNode` with `int size;` (subtree node count updated alongside `height` during rotations!) to answer `kthSmallest(root, k)` in `O(log N)` time.",learningOutcome:"Augmented AVL Trees & O(log N) Rank Queries",exampleText:"k = 4 on [10,20,30,40,50,60]",exampleOutput:"4th Smallest Element = 40 in O(log N) time",logicExplanation:"Use `leftSize = size(node->left)` to jump left, match, or jump right with `k - leftSize - 1`.",answerFile:"./answers/answer12.c",codeExplanation:"Maintains both `height` and `size` across rotations."}],m={projectCategory:X,subject:Q,board:Z,class:"Computer Science Core / BCA / B.Tech",tools:J,institute:ee,projects:te};function ne(){const[n,s]=h.useState(null);return h.useEffect(()=>{const a=Object.assign({"./topic7_files/answers/answer1.c":P,"./topic7_files/answers/answer10.c":z,"./topic7_files/answers/answer11.c":M,"./topic7_files/answers/answer12.c":H,"./topic7_files/answers/answer2.c":U,"./topic7_files/answers/answer3.c":D,"./topic7_files/answers/answer4.c":q,"./topic7_files/answers/answer5.c":W,"./topic7_files/answers/answer6.c":Y,"./topic7_files/answers/answer7.c":G,"./topic7_files/answers/answer8.c":K,"./topic7_files/answers/answer9.c":$}),d={};Object.keys(a).forEach(l=>{d[l.split("/").pop()]=a[l]});const r=m.projects.map(l=>{const t=(l.answerFile||"").split("/").pop();return{...l,answer:d[t]||`// Source file "${t}" not found`}});s({...m,projects:r})},[]),n?e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"max-w-6xl mx-auto px-4 pt-6",children:e.jsx(c,{current:7})}),e.jsx(B,{data:n})]}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsx("span",{children:"Loading AVL Tree Practical Lab (12 C Projects)..."})})}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));export{de as T,he as a,ce as b};
