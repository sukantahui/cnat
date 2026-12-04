import{b as r,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as k}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as w}from"./FAQTemplate-16IfroqC.js";import{P as A}from"./PlainTextPrint-C6NaUtnE.js";import{E as v}from"./EditableCCodeBlock-D9fKez7r.js";import{f as m,h as j,A as I,a as V,c as T,b as S}from"./avlShared-DDxySpOe.js";import{as as B,i as C,ab as F,bi as E,o as O,p as q,a1 as P}from"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const W=[{id:1,level:"basic",question:"What is the MAXIMUM number of single/double rotations required during ONE AVL insertion?",shortAnswer:"At most 1 rotation event (either 1 single rotation OR 1 double rotation)!",explanation:"Fixing the lowest unbalanced ancestor restores its original pre-insert height, so all higher ancestors return to valid BFs automatically.",hint:"Only AVL Deletion can cascade multiple rotations up to the root."},{id:2,level:"moderate",question:"Insert [10, 20, 30, 40, 50, 25] into an empty AVL tree. Which key triggers an RL Double Rotation?",shortAnswer:"25! Inserting 25 triggers RL imbalance at Root 30 (with right child 40 and 40->left = 25? Wait: let's check exact trace: after 10,20,30->20(10,30); add 40,50->20(10, 40(30,50)); add 25->goes under 30->left! Then 20 has L=1, R=3 -> BF=-2 (RL at 20 with child 40 BF=+1)!).",explanation:"After inserting 25 under 30->left, Root 20 has left height 1 and right height 3 (BF=-2), while 40 has BF=+1. RightRotate(40) + LeftRotate(20) promotes 30 to Root!",hint:"Trace 25 down carefully: 25 > 20 -> 25 < 40 -> 25 < 30!"},{id:3,level:"basic",question:"Why must we check the LOWEST (first) unbalanced ancestor when walking upward after insertion?",shortAnswer:"Rotating the deepest unbalanced ancestor immediately shrinks its height back, which fixes higher ancestors simultaneously.",explanation:"Recursion naturally unwinds bottom-up from leaf to root, so the first ancestor hitting |BF| > 1 is always the deepest one.",hint:"Bottom-up unwind hits the lowest ancestor first."},{id:4,level:"moderate",question:"What happens if you build an AVL tree by inserting sorted keys 1..15 sequentially?",shortAnswer:"Repeated RR (Left) rotations automatically rebalance the tree at every power/Fibonacci threshold, keeping height = 4 instead of 15!",explanation:"Unlike plain BSTs which skew to O(N), AVL insertion converts sorted input into a nearly complete balanced tree in O(N log N) total time.",hint:"All inserts go right, triggering LeftRotate repeatedly!"},{id:5,level:"basic",question:"What is the time complexity of building an AVL tree of N nodes from scratch?",shortAnswer:"O(N log N) time (N insertions × O(log N) per insertion).",explanation:"Every insertion walks O(log N) levels down and performs at most O(1) rotation work on the way back up.",hint:"N * O(log N)."},{id:6,level:"moderate",question:"Which 4 conditions classify LL, RR, LR, RL during insertion?",shortAnswer:"Compare `bf` of ancestor AND whether `key` is `<` or `>` its child's key!",explanation:"bf > 1 & key < left->key (LL); bf > 1 & key > left->key (LR); bf < -1 & key > right->key (RR); bf < -1 & key < right->key (RL).",hint:"Look at `insertAVL` code lines!"},{id:7,level:"basic",question:"Can inserting a node into an AVL tree ever trigger a rotation if no ancestor's height increased?",shortAnswer:"NO! If the new node goes under a node that already had another sibling of height 1, ancestor heights don't change and BF stays valid.",explanation:"For example, adding 40 to [50, 30, 70, 20] balances 30 from BF=+1 to BF=0 without changing 30's height.",hint:"Filling an empty sibling slot improves balance!"},{id:8,level:"moderate",question:"Why can't an AVL insertion ever produce `BF = +3`?",shortAnswer:"Because prior to insertion every node had |BF| <= 1, and inserting 1 leaf adds at most +1 to height (max |BF| = 2), which is rotated immediately!",explanation:"Invariants are restored on every single insert before |BF| can ever reach 3.",hint:"Before insert: max BF is +1."},{id:9,level:"basic",question:"How does `insertAVL` handle duplicate keys?",shortAnswer:"Either ignore and return `node` unchanged, or increment an `int count` field inside `node`.",explanation:"Duplicates cannot simply go into left/right blindly without extra search checks, so ignoring or counting is standard.",hint:"`else return node;` ignores duplicates."},{id:10,level:"moderate",question:"What is the Preorder traversal of an AVL tree after inserting [14, 17, 11, 7, 53, 4, 13]?",shortAnswer:"Root 14, Left=7 (4, 11->13), Right=17 (53) -> Preorder: [14, 7, 4, 11, 13, 17, 53].",explanation:"Notice inserting 4 triggers LL RightRotate at 11 (or let's verify: 11->left 7 -> left 4 -> RightRotate(11) makes 7 parent of 4 and 11, with 13 added to 11->right!).",hint:"7 rises above 11 when 4 is inserted!"}],M=`================================================================================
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
`,p=`/*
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
`,H=[{id:"seq1",label:"Classic All-4-Cases [10, 20, 30, 40, 50, 25]",keys:[10,20,30,40,50,25]},{id:"seq2",label:"Zig-Zag Sequence [50, 20, 35, 10, 30, 25]",keys:[50,20,35,10,30,25]},{id:"seq3",label:"Sorted Chain Stress [1, 2, 3, 4, 5, 6, 7]",keys:[1,2,3,4,5,6,7]}];function Y(){const[o,i]=r.useState(()=>{let t=null;for(const n of[10,20,30,40,50])t=m(t,n).root;return t}),[g,u]=r.useState("25"),[f,l]=r.useState(["Built [10, 20, 30, 40, 50] with auto RR rotations. Try inserting 25 to watch RL rotation at 20!"]),[a,d]=r.useState([]),[h,b]=r.useState(!1),y=(t=null)=>{const n=t!==null?t:parseInt(g,10);if(isNaN(n))return;const s=m(o,n);i(s.root);const c=s.events.length>0?`Insert ${n}: ${s.events.join(" | ")}`:`Insert ${n}: Balanced automatically (No rotation needed!)`;l(x=>[c,...x].slice(0,8)),t===null&&u("")},N=t=>{i(null),d(t.keys),l([`Loaded sequence [${t.keys.join(", ")}]. Click 'Step Next Key' to watch each insertion!`])},L=()=>{if(a.length===0)return;const[t,...n]=a;d(n);const s=m(o,t);i(s.root);const c=s.events.length>0?`Insert ${t}: ${s.events.join(" | ")}`:`Insert ${t}: No rotation needed`;l(x=>[c,...x].slice(0,8))},R=r.useMemo(()=>j(o),[o]);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-emerald-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 3"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold",children:"INSERTION & AUTO-REBALANCING"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["AVL Insertion: ",e.jsx("span",{className:"text-emerald-400",children:"Live Self-Balancing Builder"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Insert keys one-by-one and watch AVL rotations trigger automatically the instant any ancestor hits ",e.jsx("code",{className:"font-mono text-rose-300",children:"|BF| = 2"}),". Proof that every AVL insertion needs ",e.jsx("strong",{children:"at most 1 rotation event"}),"!"]}),e.jsx(I,{current:3})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive AVL Insertion & Rotation Trace"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:H.map(t=>e.jsxs("button",{type:"button",onClick:()=>N(t),className:"text-left p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-400/50 text-xs transition",children:[e.jsx("div",{className:"font-bold text-emerald-300",children:t.label}),e.jsx("div",{className:"text-slate-400 mt-0.5",children:"Step through sequence one key at a time"})]},t.id))}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("input",{type:"number",value:g,onChange:t=>u(t.target.value),placeholder:"Insert key (e.g. 25)",className:"w-40 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"}),e.jsxs("button",{type:"button",onClick:()=>y(null),className:"px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1",children:[e.jsx(B,{className:"w-4 h-4"})," Insert Key"]}),a.length>0&&e.jsxs("button",{type:"button",onClick:L,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1",children:["Step Next: ",a[0]," (",a.length," left) ",e.jsx(C,{className:"w-4 h-4"})]}),e.jsxs("button",{type:"button",onClick:()=>{i(null),d([]),l(["Tree cleared (NULL). Insert any keys!"])},className:"ml-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs flex items-center gap-1",children:[e.jsx(F,{className:"w-3.5 h-3.5"})," Clear Tree"]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsx("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(V,{tree:o,showBF:!0,showHeight:!0})}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-emerald-300 font-mono",children:"Rotation & Event Log"}),e.jsx("div",{className:"space-y-1.5 font-mono text-[11px] max-h-48 overflow-y-auto",children:f.map((t,n)=>e.jsx("div",{className:`p-2 rounded-lg border ${n===0?"bg-emerald-950/40 border-emerald-500/40 text-emerald-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:t},n))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1 font-mono",children:[e.jsxs("div",{children:["Nodes: ",e.jsx("strong",{className:"text-white",children:T(o)})," | Height: ",e.jsx("strong",{className:"text-amber-300",children:S(o)})]}),e.jsxs("div",{className:"text-slate-400",children:["Inorder: [",R.join(", "),"]"]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(E,{className:"w-6 h-6 text-amber-400"})," Exam Drill: Build [10, 20, 30, 40, 50, 25] on Paper"]}),e.jsxs("button",{type:"button",onClick:()=>b(t=>!t),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[h?e.jsx(O,{className:"w-4 h-4"}):e.jsx(q,{className:"w-4 h-4"}),h?"Hide Step Trace":"Show Step Trace"]})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"On paper, draw the tree after each single insertion, check BFs bottom-up, and write the rotation name right beside the arrow!"}),h&&e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300 space-y-1",children:[e.jsx("div",{children:"• Insert 10, 20, 30 → RR at 10 → LeftRotate(10) → Root 20 (10, 30)"}),e.jsx("div",{children:"• Insert 40, 50 → RR at 30 → LeftRotate(30) → 40 becomes 20->right (with 30 & 50)"}),e.jsx("div",{children:"• Insert 25 → lands at 30->left → RL at 20 (BF=-2, 40=+1) → RightRotate(40) + LeftRotate(20) → Final Root = 30!"})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(P,{className:"w-6 h-6"})," C Code: Complete AVL Insertion Engine"]}),e.jsx(v,{code:p,initialCode:p,title:"avl_insertion_complete_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(w,{title:"Topic 3: AVL Insertion — 10 Questions",subtitle:"Check rotation conditions, bottom-up unwind, and build complexity",questions:W})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(A,{content:M,title:"AVL Topic 3: Insertion Masterclass Study Note",downloadFileName:"AVL_Topic3_Insertion_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(k,{topicName:"AVL Tree Insertion",mentorAdvice:"An AVL insertion NEVER needs more than ONE single or double rotation — stop looking for rotations as soon as the lowest unbalanced ancestor is fixed!"})})]})}export{Y as default};
