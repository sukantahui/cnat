import{b as l,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as g}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as m}from"./FAQTemplate-16IfroqC.js";import{P as y}from"./PlainTextPrint-C6NaUtnE.js";import{E as f}from"./EditableCCodeBlock-D9fKez7r.js";import{m as t,r as p,e as R,A as b,a as u,M as L}from"./avlShared-DDxySpOe.js";import{cd as T,ab as N,bi as w,o as A,p as v,a1 as j}from"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const S=[{id:1,level:"basic",question:"Which rotation fixes an LL (Left-Left) imbalance where BF = +2?",shortAnswer:"A Single Right Rotation (`rightRotate(y)`).",explanation:"Because the heavy branch is on the left-left side, rotating clockwise (right) pulls the left child up and drops y to its right.",hint:"LL pulls left child up to the right."},{id:2,level:"basic",question:"Which rotation fixes an RR (Right-Right) imbalance where BF = -2?",shortAnswer:"A Single Left Rotation (`leftRotate(x)`).",explanation:"Rotating counter-clockwise (left) raises x->right to root and drops x down as its left child.",hint:"RR pulls right child up to the left."},{id:3,level:"moderate",question:"In `rightRotate(y)` where `x = y->left`, where does `x->right` (subtree T2) move and why is that valid in a BST?",shortAnswer:"T2 moves to `y->left`. Because every key in T2 is `> x` and `< y`, attaching T2 to `y->left` keeps Inorder untouched!",explanation:"x->right was vacated when x->right became y, and y->left was vacated when y dropped down — they swap seamlessly!",hint:"Inorder before and after: [T1, x, T2, y, T3]."},{id:4,level:"moderate",question:"Why MUST `y->height` be updated BEFORE `x->height` inside `rightRotate(y)`?",shortAnswer:"Because after `x->right = y`, `y` is now a child of `x` — `x->height` depends on the newly updated `y->height`!",explanation:"Updating `x->height` first reads the stale pre-rotation `y->height`, corrupting ancestor Balance Factors.",hint:"Child height first, parent height second."},{id:5,level:"basic",question:"What is the Time Complexity of a single Right Rotation or Left Rotation?",shortAnswer:"O(1) constant time — it only rewires 2–3 pointers regardless of tree size!",explanation:"Even if subtrees T1, T2, T3 hold millions of nodes, only 2 pointer assignments happen at the root of the rotation.",hint:"Do rotations traverse subtrees?"},{id:6,level:"moderate",question:"Does a single Right or Left rotation change the Inorder traversal of the tree?",shortAnswer:"NEVER! Inorder traversal stays 100% identical before and after any rotation.",explanation:"Rotations change tree height/balance while strictly preserving BST sorted ordering.",hint:"Both before and after read T1, x, T2, y, T3."},{id:7,level:"basic",question:"What happens if you perform `rightRotate` on an LR zig-zag tree instead of an LL tree?",shortAnswer:"The imbalance simply flips to `-2` (`RR` or `RL` mirror) without actually balancing the tree!",explanation:"Single rotations only work on straight-line (`LL` or `RR`) shapes, not bent zig-zags.",hint:"Straight lines need 1 rotation; zig-zags need 2."},{id:8,level:"moderate",question:"Insert [10, 20, 30] into an empty AVL tree. Which rotation runs and what is the resulting tree?",shortAnswer:"RR imbalance at 10 (BF=-2) -> LeftRotate(10) -> Root=20, Left=10, Right=30.",explanation:"All three nodes now have BF = 0.",hint:"20 is the middle value."},{id:9,level:"basic",question:"In `leftRotate(x)` where `y = x->right`, which subtree is transferred from `y` to `x`?",shortAnswer:"`y->left` (subtree T2) moves to become `x->right`.",explanation:"Since `x < T2 < y`, T2 belongs on the right of `x`.",hint:"Check x < T2 < y."},{id:10,level:"moderate",question:"When deleting in an AVL tree, if BF=+2 and left child has BF = 0 (`L0` case), do you use LL or LR?",shortAnswer:"LL Single Right Rotation! When child BF == 0, single rotation suffices and restores balance cleanly.",explanation:"Only when child BF is strictly `-1` (opposite sign) must you use a double LR rotation.",hint:"childBF >= 0 uses RightRotate."}],E=`================================================================================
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
`,h=`/*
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
`;function U(){const[n,d]=l.useState("LL"),[s,a]=l.useState(!1),[o,x]=l.useState(!1),i=n==="LL"?t(30,t(20,t(10,t(5)),t(25)),t(40)):t(10,t(5),t(20,t(15),t(30,null,t(40)))),c=s?n==="LL"?p(i):R(i):i;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 border border-sky-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 1"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold",children:"O(1) SINGLE ROTATIONS (LL & RR)"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["Single Rotations: ",e.jsx("span",{className:"text-sky-400",children:"LL (Right Rotate)"})," & ",e.jsx("span",{className:"text-emerald-400",children:"RR (Left Rotate)"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Master straight-line imbalances (",e.jsx("code",{className:"font-mono text-sky-300",children:"LL"})," and ",e.jsx("code",{className:"font-mono text-emerald-300",children:"RR"}),"). Watch how subtree ",e.jsx("code",{className:"font-mono text-amber-300",children:"T2"})," transfers seamlessly in ",e.jsx("code",{className:"font-mono",children:"O(1)"})," time while preserving Inorder sorting."]}),e.jsx(b,{current:1})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-sky-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h2",{className:"text-2xl font-bold text-white",children:"Interactive LL vs RR Rotation Lab (Watch Subtree 25 / 15!)"}),e.jsxs("div",{className:"flex gap-2 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:()=>{d("LL"),a(!1)},className:`px-3 py-2 rounded-xl border font-bold ${n==="LL"?"bg-sky-600 border-sky-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"LL Imbalance (BF = +2)"}),e.jsx("button",{type:"button",onClick:()=>{d("RR"),a(!1)},className:`px-3 py-2 rounded-xl border font-bold ${n==="RR"?"bg-emerald-600 border-emerald-400 text-white":"bg-slate-950 border-slate-800 text-slate-300"}`,children:"RR Imbalance (BF = -2)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsx(u,{tree:c,showBF:!0,showHeight:!0,successNodes:s?[20]:[],highlightNodes:[n==="LL"?25:15]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("button",{type:"button",onClick:()=>a(r=>!r),className:"px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5",children:[n==="LL"?e.jsx(T,{className:"w-4 h-4"}):e.jsx(N,{className:"w-4 h-4"}),s?"Reset to Unbalanced":n==="LL"?"Execute RightRotate(30)":"Execute LeftRotate(10)"]}),e.jsx("span",{className:"text-xs font-mono text-amber-300",children:n==="LL"?"Notice middle child 25 moves: 20->right to 30->left!":"Notice middle child 15 moves: 20->left to 10->right!"})]})]}),e.jsxs("div",{className:"lg:col-span-4 space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-sky-300 text-sm",children:n==="LL"?"RightRotate(30) C Mechanics":"LeftRotate(10) C Mechanics"}),e.jsx("pre",{className:"bg-slate-900 p-3 rounded-lg font-mono text-emerald-300 overflow-x-auto text-[11px]",children:n==="LL"?`x = y->left;      // 20
T2 = x->right;    // 25
x->right = y;     // 20->right = 30
y->left = T2;     // 30->left = 25
// Update y->height FIRST, then x!`:`y = x->right;     // 20
T2 = y->left;     // 15
y->left = x;      // 20->left = 10
x->right = T2;    // 10->right = 15
// Update x->height FIRST, then y!`})]}),e.jsx(L,{label:n==="LL"?"LL Template (With T1, T2, T3)":"RR Template (With T1, T2, T3)",nodes:s?[{v:"x",x:120,y:24,role:"ok"},{v:"y",x:175,y:74}]:[{v:"y",x:120,y:24,role:"danger",bf:"+2"},{v:"x",x:65,y:74,bf:"+1"}],edges:s?[{x1:120,y1:24,x2:175,y2:74,highlight:!0},{x1:120,y1:24,x2:65,y2:74},{x1:175,y1:74,x2:145,y2:122,highlight:!0},{x1:175,y1:74,x2:205,y2:122}]:[{x1:120,y1:24,x2:65,y2:74},{x1:120,y1:24,x2:175,y2:74},{x1:65,y1:74,x2:35,y2:122},{x1:65,y1:74,x2:95,y2:122}],subtrees:s?[{x:65,y:76,label:"T1"},{x:145,y:124,label:"T2"},{x:205,y:124,label:"T3"}]:[{x:35,y:124,label:"T1"},{x:95,y:124,label:"T2"},{x:175,y:76,label:"T3"}]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-amber-950/25 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(w,{className:"w-6 h-6 text-amber-400"}),' Pen & Paper Trick: "Lift the Middle, Swing T2"']}),e.jsxs("button",{type:"button",onClick:()=>x(r=>!r),className:"px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5",children:[o?e.jsx(A,{className:"w-4 h-4"}):e.jsx(v,{className:"w-4 h-4"}),o?"Hide Drill Answer":"Show Drill Answer"]})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Exam Drill:"})," Given LL tree Root=50 (Left=30 with children 20 & 40; Right=70) where 20 gets left child 10: which node is unbalanced and where does 40 end up after rotation?"]}),o&&e.jsx("div",{className:"bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs font-mono text-emerald-300",children:"Node 50 has BF = 3 - 1 = +2 (LL). RightRotate(50) lifts 30 to Root, drops 50 to 30->right, and swings T2=40 to 50->left!"})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(j,{className:"w-6 h-6"})," C Code: Single Right & Left Rotation"]}),e.jsx(f,{code:h,initialCode:h,title:"avl_single_rotations_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(m,{title:"Topic 1: Single Rotations (LL & RR) — 10 Questions",subtitle:"Verify pointer rewirings, T2 movement, and height update order",questions:S})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(y,{content:E,title:"AVL Topic 1: Single Rotations Study Note",downloadFileName:"AVL_Topic1_Single_Rotations_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(g,{topicName:"AVL Single Rotations (LL & RR)",mentorAdvice:"Always remember the height update order bug: y->height MUST be updated BEFORE x->height inside rightRotate(y)!"})})]})}export{U as default};
