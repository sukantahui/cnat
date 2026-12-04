import{b as l,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{C as s}from"./CProjectAnswerTemplateEnhanced-DGZYsIuy.js";import{A as f}from"./avlShared-DDxySpOe.js";import"./CodeBlock-ftXESl-C.js";import"./vendor-prism-CMwpo_qY.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-router-ucIMXqhS.js";const g=`#include <stdio.h>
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
`,c=`#include <stdio.h>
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
`,u=`#include <stdio.h>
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
`,L=`#include <stdio.h>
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
`,y=`#include <stdio.h>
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
`,m=`#include <stdio.h>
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
`,k=`#include <stdio.h>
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
`,A=`#include <stdio.h>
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
`,x=`#include <stdio.h>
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
`,N=`#include <stdio.h>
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
`,V=`#include <stdio.h>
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
`,p=`#include <stdio.h>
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
`,b="DSA Module 2.1b: AVL Self-Balancing Trees Practical Lab",R="Data Structures & Algorithms in C",w="University & Industrial Standards",_=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],v={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},B=[{projectId:"AVL_001",title:"Compute Height & Balance Factor for Every Node in an Arbitrary Binary Tree",difficulty:"Beginner",description:"Write a C program using cached heights to compute and print the Balance Factor `BF(N) = H(Left) - H(Right)` for every node and flag any unbalanced ancestor (`|BF| > 1`).",learningOutcome:"Bottom-Up Height & Balance Factor Verification",exampleText:"Tree: [50, 30, 70, 20, 10]",exampleOutput:`Node 10: H=1, BF=0
Node 20: H=2, BF=+1
Node 30: H=3, BF=+2 [IMBALANCE!]`,logicExplanation:"Use postorder traversal so child heights are finalized before parent BF subtraction.",answerFile:"./answers/answer1.c",codeExplanation:"Computes height recursively and prints BF."},{projectId:"AVL_002",title:"Implement Right Rotation (LL Fix) with Subtree T2 Transfer",difficulty:"Beginner",description:"Implement `rightRotate(AVLNode *y)` cleanly in C, demonstrating how middle subtree `T2 = x->right` attaches to `y->left` and updating `y->height` before `x->height`.",learningOutcome:"LL Pointer Mechanics & Height Order",exampleText:"y=30 -> left 20 (left 10, right 25)",exampleOutput:"New Root=20, 20->right=30, 30->left=25",logicExplanation:"Store `T2 = x->right`, link `x->right = y` and `y->left = T2`, then update `y` then `x`.",answerFile:"./answers/answer2.c",codeExplanation:"Clean 5-line Right Rotation."},{projectId:"AVL_003",title:"Implement Left Rotation (RR Fix) with Subtree T2 Transfer",difficulty:"Beginner",description:"Implement `leftRotate(AVLNode *x)` cleanly in C, preserving Inorder sorting across `x`, `y`, and `T2 = y->left`.",learningOutcome:"RR Pointer Mechanics",exampleText:"x=10 -> right 20 (left 15, right 30)",exampleOutput:"New Root=20, 20->left=10, 10->right=15",logicExplanation:"Symmetric mirror of Right Rotation.",answerFile:"./answers/answer3.c",codeExplanation:"Clean 5-line Left Rotation."},{projectId:"AVL_004",title:"Implement LR & RL Double Rotations for Zig-Zag Imbalances",difficulty:"Intermediate",description:"Write both `fixLR(z)` and `fixRL(z)` helpers that convert bent zig-zag imbalances into straight lines and rebalance them.",learningOutcome:"2-Step Zig-Zag Straightening",exampleText:"LR: 30 -> left 10 -> right 20",exampleOutput:"After LR: Root=20, Left=10, Right=30",logicExplanation:"LR = `LeftRotate(z->left)` + `RightRotate(z)`.",answerFile:"./answers/answer4.c",codeExplanation:"Modular double rotations."},{projectId:"AVL_005",title:"Complete Recursive AVL Insertion with Automatic LL/RR/LR/RL Logging",difficulty:"Intermediate",description:"Build a complete `insertAVL()` engine and trace `[10, 20, 30, 40, 50, 25]`, logging every rotation event automatically.",learningOutcome:"Full AVL Insertion Engine",exampleText:"Insert: 10, 20, 30, 40, 50, 25",exampleOutput:"RR at 10 | RR at 30 | RL at 20 -> Final Root: 30",logicExplanation:"Check `bf` and inserted key position vs child key.",answerFile:"./answers/answer5.c",codeExplanation:"Handles all 4 insertion rotation cases."},{projectId:"AVL_006",title:"Complete AVL Deletion with Cascading L0/L+1/L-1/R0/R-1/R+1 Rebalancing",difficulty:"Advanced",description:"Implement `deleteAVL()` using Inorder Successor for degree-2 nodes and child Balance Factor inspection (`getBF(root->left/right)`) for multi-rotation cascades.",learningOutcome:"Cascading AVL Deletion Mechanics",exampleText:"Delete 75, 60 from 12-node AVL tree",exampleOutput:"All surviving nodes maintain |BF| <= 1",logicExplanation:"Unlike insertion, deletion must inspect `getBF(child)` to distinguish single vs double rotations.",answerFile:"./answers/answer6.c",codeExplanation:"Production-grade `deleteAVL()` in C."},{projectId:"AVL_007",title:"Fibonacci Minimum-Node AVL Generator for Any Height h",difficulty:"Intermediate",description:"Write a C function `buildMinAVL(int h)` generating the exact minimum-node valid AVL tree of height `h` (`N(h) = N(h-1) + N(h-2) + 1`) and verify `|BF| <= 1` everywhere.",learningOutcome:"Fibonacci Height Lower Bound Proof",exampleText:"h = 5",exampleOutput:"Generated 12 nodes with every internal BF = +1",logicExplanation:"Recursively build height `h-1` on left and `h-2` on right.",answerFile:"./answers/answer7.c",codeExplanation:"Verifies tight Fibonacci AVL bound."},{projectId:"AVL_008",title:"Global `isValidAVL(root)` Verifier (Checks BOTH BST Order & Balance Factors)",difficulty:"Intermediate",description:"Write a C validator checking BOTH `(minBound, maxBound)` BST ordering AND `|BF| <= 1` plus cached height consistency across all nodes.",learningOutcome:"Dual BST + AVL Invariant Checking",exampleText:"Check valid vs corrupted tree",exampleOutput:"Valid AVL: YES | Corrupted Tree: NO",logicExplanation:"Pass `LONG_MIN`/`LONG_MAX` alongside height verification.",answerFile:"./answers/answer8.c",codeExplanation:"Catches both ordering and height bugs."},{projectId:"AVL_009",title:"Sorted Array vs Sorted AVL Insertion Height Benchmark (1..1023)",difficulty:"Beginner",description:"Insert keys `1` to `1023` sequentially into an AVL tree and verify that resulting height equals `10` (instead of skewed `1023`).",learningOutcome:"Empirical Proof of O(log N) Worst Case",exampleText:"Insert 1..1023 sorted",exampleOutput:"AVL Height = 10 (99.0% shallower than skewed BST!)",logicExplanation:"Continuous RR rotations maintain logarithmic depth.",answerFile:"./answers/answer9.c",codeExplanation:"Builds 1023-node tree cleanly."},{projectId:"AVL_010",title:"Check if an Existing Arbitrary BST Is Already AVL-Balanced in O(N) Time",difficulty:"Intermediate",description:"Implement an optimal single-pass bottom-up `checkBalancedFast()` returning `-1` immediately on any imbalance (`O(N)` instead of naive `O(N^2)`).",learningOutcome:"Single-Pass Bottom-Up O(N) Pruning",exampleText:"Balanced vs Skewed tree",exampleOutput:"O(N) Check: Balanced=YES, Skewed=NO",logicExplanation:"Return `-1` sentinel early whenever `|lh - rh| > 1`.",answerFile:"./answers/answer10.c",codeExplanation:"Optimal bottom-up height sentinel pattern."},{projectId:"AVL_011",title:"Count Total Left & Right Rotations Performed While Inserting N Keys",difficulty:"Intermediate",description:"Instrument `leftRotate` and `rightRotate` with global/pointer counters while inserting `[14, 17, 11, 7, 53, 4, 13, 12, 8]` and report total LL, RR, LR, RL rotations.",learningOutcome:"Rotation Telemetry & Profiling",exampleText:"Insert 9-key sequence",exampleOutput:"Total Left Rotations: 2 | Total Right Rotations: 3",logicExplanation:"Track pointer counters inside rotation helpers.",answerFile:"./answers/answer11.c",codeExplanation:"Rotation counter instrumentation."},{projectId:"AVL_012",title:"Order-Statistic AVL Tree: Find the K-th Smallest Element in O(log N) Time",difficulty:"Advanced",description:"Augment each `AVLNode` with `int size;` (subtree node count updated alongside `height` during rotations!) to answer `kthSmallest(root, k)` in `O(log N)` time.",learningOutcome:"Augmented AVL Trees & O(log N) Rank Queries",exampleText:"k = 4 on [10,20,30,40,50,60]",exampleOutput:"4th Smallest Element = 40 in O(log N) time",logicExplanation:"Use `leftSize = size(node->left)` to jump left, match, or jump right with `k - leftSize - 1`.",answerFile:"./answers/answer12.c",codeExplanation:"Maintains both `height` and `size` across rotations."}],h={projectCategory:b,subject:R,board:w,class:"Computer Science Core / BCA / B.Tech",tools:_,institute:v,projects:B};function S(){const[n,a]=l.useState(null);return l.useEffect(()=>{const i=Object.assign({"./topic7_files/answers/answer1.c":g,"./topic7_files/answers/answer10.c":c,"./topic7_files/answers/answer11.c":u,"./topic7_files/answers/answer12.c":L,"./topic7_files/answers/answer2.c":y,"./topic7_files/answers/answer3.c":m,"./topic7_files/answers/answer4.c":k,"./topic7_files/answers/answer5.c":A,"./topic7_files/answers/answer6.c":x,"./topic7_files/answers/answer7.c":N,"./topic7_files/answers/answer8.c":V,"./topic7_files/answers/answer9.c":p}),r={};Object.keys(i).forEach(t=>{r[t.split("/").pop()]=i[t]});const d=h.projects.map(t=>{const o=(t.answerFile||"").split("/").pop();return{...t,answer:r[o]||`// Source file "${o}" not found`}});a({...h,projects:d})},[]),n?e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"max-w-6xl mx-auto px-4 pt-6",children:e.jsx(f,{current:7})}),e.jsx(s,{data:n})]}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsx("span",{children:"Loading AVL Tree Practical Lab (12 C Projects)..."})})}export{S as default};
