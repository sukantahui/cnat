import{b as i,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as l}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as d}from"./FAQTemplate-16IfroqC.js";import{P as c}from"./PlainTextPrint-C6NaUtnE.js";import{E as h}from"./EditableCCodeBlock-D9fKez7r.js";import{f as x,b as m,A as g,a as b}from"./avlShared-DDxySpOe.js";import{bG as p,a1 as N}from"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const f=[{id:1,level:"basic",question:"How do AVL Trees guarantee O(log N) worst-case Search, Insert, and Delete even for sorted inputs?",shortAnswer:"Because rotations keep height strictly <= 1.44 * log2(N + 2), preventing skewed chains.",explanation:"Unlike plain BSTs (h = N), AVL height stays logarithmic at every step.",hint:"Bound comes from Fibonacci N(h)."},{id:2,level:"moderate",question:"Compare worst-case heights of AVL vs Red-Black Trees for N nodes:",shortAnswer:"AVL height <= 1.44 log2(N); Red-Black height <= 2.00 log2(N).",explanation:"AVL is more strictly balanced (faster searches), while Red-Black tolerates slight imbalance for fewer delete rotations.",hint:"1.44x vs 2.00x."},{id:3,level:"moderate",question:"Which struct field ordering saves 8 bytes per node on 64-bit systems?",shortAnswer:"`struct AVLNode { int key; int height; struct AVLNode *left, *right; };` (24 bytes, zero padding).",explanation:"Putting both 4-byte `int`s together fills one 8-byte aligned word instead of adding 4 bytes padding after each separated `int`.",hint:"Group same-sized smaller fields together."},{id:4,level:"basic",question:"When should an engineer pick a Red-Black Tree (e.g. C++ `std::map`) over an AVL Tree?",shortAnswer:"When insertions and deletions happen very frequently (write-heavy), because Red-Black needs at most O(1) rotations on delete vs O(log N) in AVL.",explanation:"AVL pays slightly more rebalancing work on deletes to earn shallower trees for faster reads.",hint:"Read-heavy = AVL; Write-heavy = Red-Black."},{id:5,level:"moderate",question:"Why does inserting 1,023 sorted keys [1..1023] yield an AVL tree of height 10 instead of 1,023?",shortAnswer:"RR rotations continually lift medians, giving near-perfect height ceil(log2(1024)) = 10!",explanation:"Worst-case sorted input becomes perfectly balanced in AVL!",hint:"2^10 - 1 = 1023."},{id:6,level:"basic",question:"What extra per-node memory overhead can replace a 4-byte `int height` in ultra-compact AVL engines?",shortAnswer:"A 2-bit Balance Factor tag (`-1, 0, +1`) stored in pointer low bits or a 1-byte `signed char bf`!",explanation:"You don't actually need absolute height to detect imbalance — updating relative `bf` works in O(1) too, though `int height` is much simpler to write bug-free!",hint:"Only 3 states exist: -1, 0, +1."},{id:7,level:"basic",question:"What is the space complexity of recursive `insertAVL`?",shortAnswer:"O(log N) stack frames (never O(N) because height is always O(log N)!).",explanation:"Even recursion stack overflow risk vanishes in AVL trees!",hint:"Stack depth equals height h = O(log N)."},{id:8,level:"moderate",question:"If an application does 99% lookups and 1% updates on 10 million records, which tree wins: Plain BST, AVL, or Red-Black?",shortAnswer:"AVL Tree! Its tighter 1.44 log2 N bound minimizes lookup comparisons by ~25-30% over Red-Black.",explanation:"Read-dominated in-memory indexes benefit directly from strict AVL balance.",hint:"99% reads favors tighter height!"}],u=`================================================================================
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
`,a=`/*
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
`;function T(){const[s,o]=i.useState(15);let n=null;for(let t=1;t<=s;t++)n=x(n,t*5).root;const r=m(n);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-indigo-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 5"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold",children:"COMPLEXITY PROOFS · STRUCT PADDING · AVL vs RED-BLACK"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["Complexity, Memory & ",e.jsx("span",{className:"text-indigo-400",children:"AVL vs BST vs Red-Black"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Understand 64-bit struct alignment (",e.jsx("code",{className:"font-mono text-emerald-300",children:"24B"})," vs ",e.jsx("code",{className:"font-mono text-rose-300",children:"32B"}),"), compare sorted-input stress tests interactively, and learn when real systems pick ",e.jsx("strong",{children:"AVL"})," vs ",e.jsx("strong",{children:"Red-Black Trees"}),"."]}),e.jsx(g,{current:5})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(p,{className:"w-6 h-6 text-indigo-400"})," Sorted Input Stress Race: AVL vs Unbalanced BST"]}),e.jsx("div",{className:"flex items-center gap-2 text-xs font-mono",children:[7,15,25].map(t=>e.jsxs("button",{type:"button",onClick:()=>o(t),className:`px-3 py-1.5 rounded-xl border font-bold ${s===t?"bg-indigo-600 border-indigo-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:["Insert ",t," Sorted Keys"]},t))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"bg-rose-950/30 border border-rose-500/30 rounded-2xl p-4",children:[e.jsx("div",{className:"text-rose-300 font-bold",children:"Unbalanced BST (Worst Case)"}),e.jsxs("div",{className:"text-2xl font-extrabold text-white mt-1",children:["Height = ",s]}),e.jsx("div",{className:"text-slate-400 mt-1",children:"Degrades to linear O(N) chain"})]}),e.jsxs("div",{className:"bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-4",children:[e.jsx("div",{className:"text-emerald-300 font-bold",children:"AVL Tree (Auto-Rotated)"}),e.jsxs("div",{className:"text-2xl font-extrabold text-white mt-1",children:["Height = ",r]}),e.jsx("div",{className:"text-slate-400 mt-1",children:"Logarithmic O(log N) guaranteed!"})]}),e.jsxs("div",{className:"bg-indigo-950/30 border border-indigo-500/30 rounded-2xl p-4",children:[e.jsx("div",{className:"text-indigo-300 font-bold",children:"Speedup Factor"}),e.jsxs("div",{className:"text-2xl font-extrabold text-white mt-1",children:[(s/r).toFixed(1),"x Fewer Steps"]}),e.jsx("div",{className:"text-slate-400 mt-1",children:"For N=1,000,000: ~35,000x faster!"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(b,{tree:n,showBF:!0})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Engineering Decision Matrix: Plain BST vs AVL vs Red-Black"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs font-mono text-left border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-950 text-indigo-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Feature"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Plain BST"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"AVL Tree"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Red-Black Tree"})]})}),e.jsxs("tbody",{className:"text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Max Height"}),e.jsx("td",{className:"p-3 border border-slate-800 text-rose-400",children:"N (Skewed)"}),e.jsx("td",{className:"p-3 border border-slate-800 text-emerald-400",children:"1.44 log2(N)"}),e.jsx("td",{className:"p-3 border border-slate-800 text-cyan-300",children:"2.00 log2(N)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Search Speed"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"O(N) worst"}),e.jsx("td",{className:"p-3 border border-slate-800 text-emerald-400",children:"Fastest O(log N)"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"O(log N)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Rotations on Delete"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"0"}),e.jsx("td",{className:"p-3 border border-slate-800 text-amber-300",children:"O(log N) max"}),e.jsx("td",{className:"p-3 border border-slate-800 text-emerald-400",children:"At most 3 (O(1))"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 border border-slate-800 font-bold",children:"Real-World Usage"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"Teaching"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"Read-heavy Indexes"}),e.jsx("td",{className:"p-3 border border-slate-800",children:"C++ std::map, Linux CFS"})]})]})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx(N,{className:"w-6 h-6"})," C Code: Struct Padding & 1,023 Sorted Keys Benchmark"]}),e.jsx(h,{code:a,initialCode:a,title:"avl_vs_bst_benchmark_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(d,{title:"Topic 5: Complexity & Architecture — 8 Questions",subtitle:"Check struct padding, asymptotic bounds, and Red-Black tradeoffs",questions:f})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(c,{content:u,title:"AVL Topic 5: Complexity & Struct Padding Note",downloadFileName:"AVL_Topic5_Complexity_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(l,{topicName:"AVL Complexity & Architecture",mentorAdvice:"Always pack `int key` and `int height` adjacent inside your C struct — placing a pointer between them wastes 8 bytes per node on 64-bit CPUs!"})})]})}export{T as default};
