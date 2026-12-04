import{b as l,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as m}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as R}from"./FAQTemplate-16IfroqC.js";import{P as f}from"./PlainTextPrint-C6NaUtnE.js";import{E as b}from"./EditableCCodeBlock-D9fKez7r.js";import{m as t,e as d,r as h,A as u,a as L}from"./avlShared-DDxySpOe.js";import{bA as N,i as y,bi as x,o as w,p as A,a1 as j}from"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const z=[{id:1,level:"basic",question:"How do you identify an LR imbalance using Balance Factors?",shortAnswer:"Parent node has BF = +2 AND its left child has BF = -1 (opposite signs!).",explanation:"Opposite signs (+2 at parent, -1 at left child) always mean a bent LR zig-zag.",hint:"Same sign = single rotation; opposite sign = double rotation!"},{id:2,level:"basic",question:"What two single rotations compose an LR Double Rotation?",shortAnswer:"First `LeftRotate(parent->left)`, then `RightRotate(parent)`.",explanation:"Rotating the left child left straightens the bend into an LL line, which RightRotate(parent) immediately resolves.",hint:"Read LR backwards? No: Left first on child, Right second on parent!"},{id:3,level:"basic",question:"What two single rotations compose an RL Double Rotation?",shortAnswer:"First `RightRotate(parent->right)`, then `LeftRotate(parent)`.",explanation:"Rotating the right child right straightens the bend into an RR line, then LeftRotate(parent) balances it.",hint:"R first on child, L second on parent."},{id:4,level:"moderate",question:"In LR double rotation [z=30, y=10, x=20] where x has subtrees T2 (15) and T3 (25), where do T2 and T3 attach afterward?",shortAnswer:"T2 (15) attaches to `y->right` (10->right), and T3 (25) attaches to `z->left` (30->left)!",explanation:"Because x rises to root (with 10 on left and 30 on right), x's original children split cleanly between 10 and 30.",hint:"Inorder stays: [T1, 10, T2(15), 20, T3(25), 30, T4]."},{id:5,level:"basic",question:"What is the time complexity of a Double Rotation (LR or RL)?",shortAnswer:"O(1) constant time — it simply runs two O(1) single rotations back-to-back!",explanation:"Only a fixed number of pointer rewirings (6 pointers max) occur regardless of tree N.",hint:"O(1) + O(1) = O(1)."},{id:6,level:"moderate",question:"Insert [50, 20, 35] into an empty AVL tree. Identify the case and final balanced tree.",shortAnswer:"LR Case at 50 (BF=+2, BF(20)=-1) -> Root becomes 35, Left=20, Right=50.",explanation:"35 is the middle sorted value and rises directly to become the root!",hint:"Notice 20 < 35 < 50."},{id:7,level:"moderate",question:"Insert [10, 40, 25] into an empty AVL tree. Identify the case and final balanced tree.",shortAnswer:"RL Case at 10 (BF=-2, BF(40)=+1) -> Root becomes 25, Left=10, Right=40.",explanation:"RightRotate(40) makes 10-25-40 (RR), then LeftRotate(10) promotes 25 to root.",hint:"Middle value 25 rises!"},{id:8,level:"basic",question:"Why does calling `RightRotate(30)` directly on [30 -> left 10 -> right 20] fail to fix the imbalance?",shortAnswer:"Because `20` stays stuck as the left child of `30`, turning `BF=+2` into `BF=-2` (10 -> right 30 -> left 20)!",explanation:"You simply trade an LR imbalance for an RL imbalance forever if you skip step 1.",hint:"You must straighten the zig-zag BEFORE rotating the top node!"},{id:9,level:"moderate",question:"On exam paper, after completing an LR or RL double rotation on a 3-node zig-zag, what are the Balance Factors of those 3 nodes?",shortAnswer:"If they had no outer subtrees, all three become BF = 0 (perfectly balanced V-shape)!",explanation:"When subtrees T1..T4 are present, the new root x has BF = 0, and y and z stay strictly in {-1, 0, +1}.",hint:"Middle node ends up balanced at 0."},{id:10,level:"moderate",question:"In C, if you accidentally write `rightRotate(z)` BEFORE `z->left = leftRotate(z->left)` in the LR case, what happens?",shortAnswer:"Wrong child gets rotated and BST/AVL invariants break!",explanation:"Step 1 MUST update `z->left` FIRST so `z` sees the straightened LL subtree before `rightRotate(z)` runs.",hint:"Order of rotations is strictly child-then-parent."}],v=`================================================================================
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
`,g=`/*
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
`;function C(){const[s,c]=l.useState("LR"),[i,o]=l.useState(0),[r,p]=l.useState(!1),n=(s==="LR"?[{title:"Frame 0: LR Zig-Zag Imbalance Detected at 30 (BF = +2, child 10 has BF = -1)",tree:t(30,t(10,t(5),t(20,t(15),t(25))),t(40)),danger:[30],highlight:[10,20],success:[],explain:"Notice the bent path 30 -> left(10) -> right(20). Opposite BF signs (+2 and -1) demand Double LR Rotation!"},{title:"Frame 1 (Step 1): LeftRotate(10) -> Straightens Zig-Zag into Straight LL Line!",tree:t(30,d(t(10,t(5),t(20,t(15),t(25)))),t(40)),danger:[30],highlight:[20,10,15],success:[],explain:"LeftRotate(10) lifted 20 above 10 (and moved 15 to 10->right). Now 30->20->10 is a clean straight LL line!"},{title:"Frame 2 (Step 2): RightRotate(30) -> 20 Rises to Root, Subtree 25 Moves to 30->left!",tree:h(t(30,d(t(10,t(5),t(20,t(15),t(25)))),t(40))),danger:[],highlight:[15,25],success:[20],explain:"Done! 20 is now Root (BF=0), 10 & 30 are children, and 20's original children (15 & 25) sit cleanly as 10->right & 30->left!"}]:[{title:"Frame 0: RL Zig-Zag Imbalance Detected at 10 (BF = -2, child 30 has BF = +1)",tree:t(10,t(5),t(30,t(20,t(15),t(25)),t(40))),danger:[10],highlight:[30,20],success:[],explain:"Notice the bent path 10 -> right(30) -> left(20). Opposite BF signs (-2 and +1) require Double RL Rotation!"},{title:"Frame 1 (Step 1): RightRotate(30) -> Straightens Zig-Zag into Straight RR Line!",tree:t(10,t(5),h(t(30,t(20,t(15),t(25)),t(40)))),danger:[10],highlight:[20,30,25],success:[],explain:"RightRotate(30) lifted 20 above 30 (and moved 25 to 30->left). Now 10->20->30 is a straight RR line!"},{title:"Frame 2 (Step 2): LeftRotate(10) -> 20 Rises to Root, Subtree 15 Moves to 10->right!",tree:d(t(10,t(5),h(t(30,t(20,t(15),t(25)),t(40))))),danger:[],highlight:[15,25],success:[20],explain:"Done! 20 is Root (BF=0), 10 & 30 are balanced children, and 15 & 25 split cleanly!"}])[i];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/60 border border-purple-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 2"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold",children:"DOUBLE ROTATIONS (LR & RL)"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["Double Rotations: ",e.jsx("span",{className:"text-purple-400",children:"LR (Left-Right)"})," & ",e.jsx("span",{className:"text-amber-400",children:"RL (Right-Left)"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["When keys form a bent zig-zag (",e.jsx("code",{className:"font-mono text-purple-300",children:"LR"})," or ",e.jsx("code",{className:"font-mono text-amber-300",children:"RL"}),"), a single rotation fails. Learn the exact 2-step decomposition and the exam-paper ",e.jsx("strong",{children:'"Middle Value Rises to Root"'})," shortcut."]}),e.jsx(u,{current:2})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive 2-Step LR & RL Animation Studio"}),e.jsxs("div",{className:"flex gap-2 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:()=>{c("LR"),o(0)},className:`px-3 py-2 rounded-xl border font-bold ${s==="LR"?"bg-purple-600 border-purple-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"LR Zig-Zag (30 → 10 → 20)"}),e.jsx("button",{type:"button",onClick:()=>{c("RL"),o(0)},className:`px-3 py-2 rounded-xl border font-bold ${s==="RL"?"bg-amber-600 border-amber-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"RL Zig-Zag (10 → 30 → 20)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsx(L,{tree:n.tree,dangerNodes:n.danger,highlightNodes:n.highlight,successNodes:n.success,showBF:!0}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{type:"button",disabled:i===0,onClick:()=>o(a=>Math.max(0,a-1)),className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs disabled:opacity-40 flex items-center gap-1",children:[e.jsx(N,{className:"w-4 h-4"})," Prev Step"]}),e.jsxs("button",{type:"button",disabled:i===2,onClick:()=>o(a=>Math.min(2,a+1)),className:"px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1",children:["Next Step ",e.jsx(y,{className:"w-4 h-4"})]})]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Step ",i+1," / 3"]})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-purple-300 text-sm",children:n.title}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:n.explain})]}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/30 rounded-2xl p-4 space-y-1.5",children:[e.jsxs("div",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx(x,{className:"w-3.5 h-3.5"})," Exam Paper Shortcut"]}),e.jsxs("p",{className:"text-amber-100/90 leading-relaxed",children:["Look at the 3 zig-zag nodes (",s==="LR"?"30, 10, 20":"10, 30, 20","). Sort them mentally: middle value ",e.jsx("strong",{children:"20"})," ALWAYS rises to the top, with ",e.jsx("strong",{children:"10"})," on left, ",e.jsx("strong",{children:"30"})," on right, and 20's two children split between 10's right and 30's left!"]})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(x,{className:"w-6 h-6 text-amber-400"})," Practice on Paper: Month Names / Number Zig-Zag"]}),e.jsxs("button",{type:"button",onClick:()=>p(a=>!a),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[r?e.jsx(w,{className:"w-4 h-4"}):e.jsx(A,{className:"w-4 h-4"}),r?"Hide Answer":"Show Answer"]})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300",children:["Insert keys ",e.jsx("strong",{children:"60, 20, 40"})," into an empty AVL tree, followed by ",e.jsx("strong",{children:"10, 30, 35"}),". Identify where the RL / LR rotation triggers!"]}),r&&e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300 space-y-1",children:[e.jsx("div",{children:"1) After [60, 20, 40]: LR Imbalance at 60 (60 → 20 → 40)! Middle 40 rises: Root=40, L=20, R=60."}),e.jsx("div",{children:"2) After adding [10, 30, 35]: node 40 now has L=20 (L=10, R=30->35, height 3) and R=60 (height 1) → BF(40)=+2, BF(20)=-1 → LR at 40! LeftRotate(20) + RightRotate(40) lifts 30 to Root (with 35 moving to 40->left)!"})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(j,{className:"w-6 h-6"})," C Code: LR & RL Double Rotations"]}),e.jsx(b,{code:g,initialCode:g,title:"avl_double_rotations_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(R,{title:"Topic 2: Double Rotations (LR & RL) — 10 Questions",subtitle:"Master zig-zag detection and two-step pointer splitting",questions:z})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(f,{content:v,title:"AVL Topic 2: Double Rotations Study Note",downloadFileName:"AVL_Topic2_Double_Rotations_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(m,{topicName:"AVL Double Rotations (LR & RL)",mentorAdvice:"Whenever parent BF and child BF have opposite signs (+2/-1 or -2/+1), NEVER try a single rotation — straighten the child first!"})})]})}export{C as default};
