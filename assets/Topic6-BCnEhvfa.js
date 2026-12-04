import{b as d,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as m}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as p}from"./FAQTemplate-16IfroqC.js";import{P as g}from"./PlainTextPrint-C6NaUtnE.js";import{E as f}from"./EditableCCodeBlock-D9fKez7r.js";import{f as u,A as b,a as y}from"./avlShared-DDxySpOe.js";import{bi as L,i as w,ab as N,av as R,o as k,p as A,a1 as v}from"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";import"./vendor-router-ucIMXqhS.js";const j=[{id:1,level:"basic",question:"On exam paper, after inserting a new leaf, which nodes' Balance Factors can possibly change?",shortAnswer:"ONLY the ancestors directly along the path from the new leaf back up to the Root!",explanation:"Subtrees untouched by the insertion never change height, saving you from recomputing the entire tree on paper.",hint:"Walk strictly upward along the arrow trail you followed down!"},{id:2,level:"moderate",question:"When naming LL/RR/LR/RL on exam paper at the +2/-2 pivot P, how do you instantly read the two letters?",shortAnswer:"Trace the first TWO edges downward from pivot P toward the newly inserted node (L=left, R=right)!",explanation:"Left then Left = LL; Left then Right = LR; Right then Right = RR; Right then Left = RL.",hint:"Follow the 2-step trail starting at pivot P!"},{id:3,level:"moderate",question:"Why should students NEVER skip drawing intermediate steps after rotations in university exams?",shortAnswer:"Step-marking awards points for showing the unbalanced BF (+2/-2) AND naming the exact rotation BEFORE drawing the balanced tree.",explanation:"Examiners deduct marks if a balanced tree magically appears without showing which pivot rotated!",hint:"Circle the +2/-2 node and write `RR` / `LR` explicitly."},{id:4,level:"moderate",question:"Construct an AVL tree for months inserted alphabetically? Better yet, try keys [50, 40, 30, 20, 10]. What is the Root and Height?",shortAnswer:"Root = 40 (L=20(10,30), R=50), Height = 3! Notice 50->40->30 rotates at 50 (LL) making 40 root; 20,10 triggers LL at 30 lifting 20!",explanation:"Five descending keys collapse to height 3 instead of a 5-node skewed chain.",hint:"Trace 50,40,30 -> 40(30,50); then add 20,10 -> LL at 30!"},{id:5,level:"basic",question:"What is the quick sanity check after every pen-and-paper AVL drawing?",shortAnswer:"(1) Verify every BF is in {-1, 0, +1}, and (2) Verify Inorder traversal lists every inserted key in sorted order.",explanation:"Catches lost subtrees (`T2`) immediately!",hint:"Check both Balance Factors AND Inorder!"},{id:6,level:"moderate",question:"Suppose you insert [64, 1, 14, 26, 13, 110, 98, 85] into an empty AVL tree. What happens after inserting 14?",shortAnswer:"LR Imbalance at 64 (64 -> left 1 -> right 14)! LR Double Rotation lifts 14 to Root with L=1, R=64.",explanation:"Always trace the first 3 keys carefully before adding 26.",hint:"1 < 64, 14 > 1 -> LR!"},{id:7,level:"basic",question:"If a tree has 7 nodes and EVERY node has BF = 0, what is its exact height?",shortAnswer:"Height = 3 levels (a perfect binary tree of 1 + 2 + 4 = 7 nodes).",explanation:"Every internal node has equal left & right subtree heights.",hint:"2^h - 1 = 7 -> h = 3."},{id:8,level:"advanced",question:"Why can deleting Root in a large balanced AVL tree still preserve height OR reduce it by 1?",shortAnswer:"If the taller side shrinks to match the shorter side (BF goes +1->0), height drops by 1; if another subtree keeps height h-1, height stays unchanged.",explanation:"Always recompute heights up to the root during deletion exams.",hint:"Track exact subtree heights at each ancestor."}],S=`================================================================================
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
`,h=`/*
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
`,r=[21,26,30,9,4,14,28,18,15,10,2,3,7];function O(){const[a,s]=d.useState(5),[c,x]=d.useState({});let o=null,i="Empty AVL Tree";for(let t=0;t<a;t++){const n=u(o,r[t]);o=n.root,t===a-1&&(i=n.events.length>0?`Inserted ${r[t]} -> ${n.events.join(" | ")}`:`Inserted ${r[t]} (Balanced, no rotation)`)}return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12",children:[e.jsxs("header",{className:"max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/50 border border-amber-500/30 p-7 sm:p-10 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("span",{className:"px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold",children:"AVL SELF-BALANCING TREES · TOPIC 6"}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold",children:"PEN & PAPER EXAM MASTERCLASS + CLASSROOM Q&A"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white",children:["AVL Pen & Paper Exam Lab & ",e.jsx("span",{className:"text-amber-400",children:"Classroom Dialogue"})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed",children:["Step through a classic 13-key university exam problem ",e.jsx("code",{className:"font-mono text-cyan-300",children:"[21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7]"})," one pencil stroke at a time, and learn the exact exam presentation marks scheme!"]}),e.jsx(b,{current:6})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"w-6 h-6 text-amber-400"})," Interactive University Exam Walkthrough (13 Keys)"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Click any prefix step or advance one key at a time to see how your notebook drawing evolves!"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",disabled:a<=1,onClick:()=>s(t=>Math.max(1,t-1)),className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs disabled:opacity-40",children:"Prev Key"}),e.jsxs("button",{type:"button",disabled:a>=r.length,onClick:()=>s(t=>Math.min(r.length,t+1)),className:"px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1",children:["Next Key (",a<r.length?r[a]:"Done",") ",e.jsx(w,{className:"w-4 h-4"})]}),e.jsxs("button",{type:"button",onClick:()=>s(1),className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs flex items-center gap-1",children:[e.jsx(N,{className:"w-3.5 h-3.5"})," Restart"]})]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 font-mono text-xs",children:r.map((t,n)=>e.jsx("button",{type:"button",onClick:()=>s(n+1),className:`px-2.5 py-1 rounded-lg border ${n<a?"bg-teal-950/70 border-teal-400 text-teal-200 font-bold":"bg-slate-950 border-slate-800 text-slate-500"}`,children:t},n))}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 text-xs font-mono text-amber-200",children:["Step ",a,"/",r.length,": ",i]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4",children:e.jsx(y,{tree:o,showBF:!0,showHeight:!0,highlightNodes:[r[a-1]]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx(R,{className:"w-6 h-6"})," Barrackpore Classroom Lab Dialogue"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("div",{className:"font-bold text-sky-300",children:'Student (Srijita): "Sir, how do I quickly tell LR vs RL apart on exam paper?"'}),e.jsxs("p",{className:"text-slate-300 mt-1",children:[e.jsx("strong",{children:"Sukanta Sir:"}),' "Stand on the ',e.jsx("code",{className:"font-mono",children:"+2"})," or ",e.jsx("code",{className:"font-mono",children:"-2"}),` unbalanced node and walk JUST TWO STEPS toward the newly added node. Left then Right? That's LR! Right then Left? RL! Straight Left twice? LL! Straight Right twice? RR!"`]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4",children:[e.jsx("div",{className:"font-bold text-amber-300",children:'Student (Souvik): "Should I redraw the whole tree after every single rotation in the exam?"'}),e.jsxs("p",{className:"text-slate-300 mt-1",children:[e.jsx("strong",{children:"Sukanta Sir:"}),' "Only redraw whenever a rotation happens (or once per few non-rotating inserts), and ALWAYS write the Balance Factor next to the rotated node so the examiner awards full step marks!"']})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Self-Test Notebook Drills (Draw First, Then Reveal!)"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 items-start text-xs",children:[{id:"d1",q:"Insert [50, 40, 30, 20, 10] into an empty AVL tree.",a:"Step 1: [50,40,30] -> LL at 50 -> 40(30,50). Step 2: add 20,10 -> LL at 30 -> 20(10,30). Final Root=40 (L=20(10,30), R=50), Height=3!"},{id:"d2",q:"Insert [15, 20, 24, 10, 13, 7, 30, 36, 25] into an empty AVL tree.",a:"Check key milestones: [15,20,24]->RR->20(15,24); +10,13->LR at 15->13(10,15); +7->LL at 20->13 rises to Root! +30,36->RR at 24->30; +25->Preorder ends centered around Root 13/20!"}].map(t=>{const n=!!c[t.id];return e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsx("div",{className:"font-semibold text-white",children:t.q}),e.jsxs("button",{type:"button",onClick:()=>x(l=>({...l,[t.id]:!l[t.id]})),className:"px-3 py-1 rounded-lg bg-amber-600 text-white font-bold shrink-0 flex items-center gap-1",children:[n?e.jsx(k,{className:"w-3.5 h-3.5"}):e.jsx(A,{className:"w-3.5 h-3.5"}),n?"Hide":"Reveal"]})]}),n&&e.jsx("div",{className:"font-mono text-emerald-300 bg-emerald-950/30 p-3 rounded-lg border border-emerald-500/30",children:t.a})]},t.id)})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx(v,{className:"w-6 h-6"})," C Code: Exam Sequence Trace"]}),e.jsx(f,{code:h,initialCode:h,title:"avl_classroom_exam_demo.c"})]}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(p,{title:"Topic 6: Exam & Pen-and-Paper Mastery — 8 Questions",subtitle:"Verify step-marking, two-edge rotation rule, and sanity checks",questions:j})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(g,{content:S,title:"AVL Topic 6: Pen & Paper Exam Study Note",downloadFileName:"AVL_Topic6_Exam_Guide_Note.txt"})}),e.jsx("section",{className:"max-w-6xl mx-auto",children:e.jsx(m,{topicName:"AVL Exam & Pen-and-Paper Lab",mentorAdvice:"Always run the 2-step edge check from the unbalanced pivot (+2/-2) toward the new node, and circle your rotation clearly on the exam sheet!"})})]})}export{O as default};
