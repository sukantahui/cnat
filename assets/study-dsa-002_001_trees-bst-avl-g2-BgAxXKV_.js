import{b as g,j as e}from"./vendor-react-core-ChRuzK86.js";import{C as W}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";import{F as G,P as $,T as Q}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as Y}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import"./study-excel-001_001_getting-started-with-excel-g1-DiqHv-Q4.js";import"./study-excel-001_001_getting-started-with-excel-g0-SPA5jQ1V.js";import"./study-excel-001_001_getting-started-with-excel-shared-DE9Wxtlj.js";import"./vendor-docs-DXUx1i-J.js";import"./vendor-prism-BM9Myt4o.js";import"./vendor-icons-DglONwLN.js";import"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import"./study-python-001_006_segment1-test-shared-BSVw0Rrz.js";import"./vendor-monaco-BTXDUMke.js";const Z=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
TNode* create_node(int val) {\r
    TNode *n = (TNode*)malloc(sizeof(TNode));\r
    n->data = val; n->left = NULL; n->right = NULL;\r
    return n;\r
}\r
\r
void inorder(TNode *root) {\r
    if (!root) return;\r
    inorder(root->left);\r
    printf("%d ", root->data);\r
    inorder(root->right);\r
}\r
\r
int main() {\r
    TNode *root = create_node(1);\r
    root->left = create_node(2);\r
    root->right = create_node(3);\r
    root->left->left = create_node(4);\r
\r
    printf("--- Binary Tree Inorder Traversal ---\\nInorder Sequence: ");\r
    inorder(root);\r
    printf("\\n");\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
#include <limits.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
bool is_valid_bst(TNode *root, long min_val, long max_val) {\r
    if (!root) return true;\r
    if (root->data <= min_val || root->data >= max_val) return false;\r
    return is_valid_bst(root->left, min_val, root->data) && is_valid_bst(root->right, root->data, max_val);\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 10; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 5; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 15; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Valid BST Validator ---\\n");\r
    if (is_valid_bst(root, LONG_MIN, LONG_MAX)) printf("Binary Tree is a VALID BST!\\n");\r
    else printf("Binary Tree is NOT a valid BST.\\n");\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BSTNode {\r
    int key;\r
    struct BSTNode *left, *right;\r
} BSTNode;\r
\r
BSTNode* find_min(BSTNode *root) {\r
    while (root && root->left) root = root->left;\r
    return root;\r
}\r
\r
BSTNode* delete_bst(BSTNode *root, int key) {\r
    if (!root) return NULL;\r
    if (key < root->key) root->left = delete_bst(root->left, key);\r
    else if (key > root->key) root->right = delete_bst(root->right, key);\r
    else {\r
        if (!root->left) { BSTNode *temp = root->right; free(root); return temp; }\r
        else if (!root->right) { BSTNode *temp = root->left; free(root); return temp; }\r
        BSTNode *temp = find_min(root->right);\r
        root->key = temp->key;\r
        root->right = delete_bst(root->right, temp->key);\r
    }\r
    return root;\r
}\r
\r
void inorder(BSTNode *r) { if (r) { inorder(r->left); printf("%d ", r->key); inorder(r->right); } }\r
\r
int main() {\r
    BSTNode *root = (BSTNode*)malloc(sizeof(BSTNode)); root->key = 50; root->left = NULL; root->right = NULL;\r
    root->left = (BSTNode*)malloc(sizeof(BSTNode)); root->left->key = 30; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (BSTNode*)malloc(sizeof(BSTNode)); root->right->key = 70; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Delete Node from BST ---\\nBefore: "); inorder(root); printf("\\n");\r
    root = delete_bst(root, 30);\r
    printf("After deleting 30: "); inorder(root); printf("\\n");\r
    return 0;\r
}\r
`,ee=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BSTNode {\r
    int key;\r
    struct BSTNode *left, *right;\r
} BSTNode;\r
\r
BSTNode* lca_bst(BSTNode *root, int p, int q) {\r
    if (!root) return NULL;\r
    if (p < root->key && q < root->key) return lca_bst(root->left, p, q);\r
    if (p > root->key && q > root->key) return lca_bst(root->right, p, q);\r
    return root;\r
}\r
\r
int main() {\r
    BSTNode *root = (BSTNode*)malloc(sizeof(BSTNode)); root->key = 20; root->left = NULL; root->right = NULL;\r
    root->left = (BSTNode*)malloc(sizeof(BSTNode)); root->left->key = 8; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (BSTNode*)malloc(sizeof(BSTNode)); root->right->key = 22; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Lowest Common Ancestor in BST ---\\n");\r
    BSTNode *lca = lca_bst(root, 8, 22);\r
    if (lca) printf("LCA of 8 and 22 is %d\\n", lca->key);\r
    return 0;\r
}\r
`,te=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
TNode* lca_binary_tree(TNode *root, int p, int q) {\r
    if (!root || root->data == p || root->data == q) return root;\r
    TNode *l = lca_binary_tree(root->left, p, q);\r
    TNode *r = lca_binary_tree(root->right, p, q);\r
    if (l && r) return root;\r
    return l ? l : r;\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 3; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Lowest Common Ancestor in Binary Tree ---\\n");\r
    TNode *lca = lca_binary_tree(root, 2, 3);\r
    if (lca) printf("LCA of 2 and 3 is %d\\n", lca->data);\r
    return 0;\r
}\r
`,re=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
int find_idx(int arr[], int start, int end, int val) {\r
    for (int i = start; i <= end; i++) if (arr[i] == val) return i;\r
    return -1;\r
}\r
\r
TNode* build_tree(int preorder[], int inorder[], int in_start, int in_end, int *pre_idx) {\r
    if (in_start > in_end) return NULL;\r
    int curr_val = preorder[(*pre_idx)++];\r
    TNode *n = (TNode*)malloc(sizeof(TNode));\r
    n->data = curr_val; n->left = NULL; n->right = NULL;\r
    if (in_start == in_end) return n;\r
\r
    int in_idx = find_idx(inorder, in_start, in_end, curr_val);\r
    n->left = build_tree(preorder, inorder, in_start, in_idx - 1, pre_idx);\r
    n->right = build_tree(preorder, inorder, in_idx + 1, in_end, pre_idx);\r
    return n;\r
}\r
\r
void print_inorder(TNode *r) { if (r) { print_inorder(r->left); printf("%d ", r->data); print_inorder(r->right); } }\r
\r
int main() {\r
    int preorder[] = {1, 2, 4, 3};\r
    int inorder[]  = {4, 2, 1, 3};\r
    int pre_idx = 0;\r
    printf("--- Construct Tree from Inorder & Preorder ---\\n");\r
    TNode *root = build_tree(preorder, inorder, 0, 3, &pre_idx);\r
    printf("Reconstructed Inorder: "); print_inorder(root); printf("\\n");\r
    return 0;\r
}\r
`,ne=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
int abs(int x) { return (x < 0) ? -x : x; }\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int check_balance(TNode *root, bool *is_bal) {\r
    if (!root) return 0;\r
    int lh = check_balance(root->left, is_bal);\r
    int rh = check_balance(root->right, is_bal);\r
    if (abs(lh - rh) > 1) *is_bal = false;\r
    return 1 + max(lh, rh);\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
\r
    bool is_bal = true;\r
    check_balance(root, &is_bal);\r
    printf("--- Height-Balanced Tree Check ---\\nResult: Tree is %s\\n", is_bal ? "Balanced" : "Unbalanced");\r
    return 0;\r
}\r
`,oe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BSTNode {\r
    int key;\r
    struct BSTNode *left, *right;\r
} BSTNode;\r
\r
void kth_smallest_util(BSTNode *root, int k, int *count, int *ans) {\r
    if (!root || *count >= k) return;\r
    kth_smallest_util(root->left, k, count, ans);\r
    (*count)++;\r
    if (*count == k) { *ans = root->key; return; }\r
    kth_smallest_util(root->right, k, count, ans);\r
}\r
\r
int kth_smallest(BSTNode *root, int k) {\r
    int count = 0, ans = -1;\r
    kth_smallest_util(root, k, &count, &ans);\r
    return ans;\r
}\r
\r
int main() {\r
    BSTNode *root = (BSTNode*)malloc(sizeof(BSTNode)); root->key = 50; root->left = NULL; root->right = NULL;\r
    root->left = (BSTNode*)malloc(sizeof(BSTNode)); root->left->key = 30; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (BSTNode*)malloc(sizeof(BSTNode)); root->right->key = 70; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- K-th Smallest Element in BST ---\\n");\r
    int k = 2;\r
    printf("The %d-nd Smallest Key = %d\\n", k, kth_smallest(root, k));\r
    return 0;\r
}\r
`,ie=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
void zigzag_traversal(TNode *root) {\r
    if (!root) return;\r
    TNode *s1[50], *s2[50];\r
    int t1 = -1, t2 = -1;\r
\r
    s1[++t1] = root;\r
    printf("Zig-Zag Level-Order Traversal: ");\r
    while (t1 != -1 || t2 != -1) {\r
        while (t1 != -1) {\r
            TNode *n = s1[t1--];\r
            printf("%d ", n->data);\r
            if (n->left) s2[++t2] = n->left;\r
            if (n->right) s2[++t2] = n->right;\r
        }\r
        while (t2 != -1) {\r
            TNode *n = s2[t2--];\r
            printf("%d ", n->data);\r
            if (n->right) s1[++t1] = n->right;\r
            if (n->left) s1[++t1] = n->left;\r
        }\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 3; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Zig-Zag Spiral Level-Order Traversal ---\\n");\r
    zigzag_traversal(root);\r
    return 0;\r
}\r
`,ae=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BSTNode {\r
    int key;\r
    struct BSTNode *left, *right;\r
} BSTNode;\r
\r
BSTNode* sorted_array_to_bst(int arr[], int start, int end) {\r
    if (start > end) return NULL;\r
    int mid = start + (end - start) / 2;\r
    BSTNode *n = (BSTNode*)malloc(sizeof(BSTNode));\r
    n->key = arr[mid];\r
    n->left = sorted_array_to_bst(arr, start, mid - 1);\r
    n->right = sorted_array_to_bst(arr, mid + 1, end);\r
    return n;\r
}\r
\r
void inorder(BSTNode *r) { if (r) { inorder(r->left); printf("%d ", r->key); inorder(r->right); } }\r
\r
int main() {\r
    int arr[] = {10, 20, 30, 40, 50, 60, 70};\r
    int n = 7;\r
    printf("--- Sorted Array to Height-Balanced BST ---\\n");\r
    BSTNode *root = sorted_array_to_bst(arr, 0, n - 1);\r
    printf("Balanced BST Inorder: "); inorder(root); printf("\\n");\r
    return 0;\r
}\r
`,se=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
void print_leaves(TNode *root) {\r
    if (!root) return;\r
    print_leaves(root->left);\r
    if (!root->left && !root->right) printf("%d ", root->data);\r
    print_leaves(root->right);\r
}\r
\r
void print_boundary(TNode *root) {\r
    if (!root) return;\r
    printf("Boundary Traversal: %d ", root->data);\r
    print_leaves(root->left);\r
    print_leaves(root->right);\r
    printf("\\n");\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 20; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 8; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 22; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Binary Tree Boundary Traversal ---\\n");\r
    print_boundary(root);\r
    return 0;\r
}\r
`,le=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
TNode* create_node(int val) {\r
    TNode *n = (TNode*)malloc(sizeof(TNode));\r
    n->data = val; n->left = NULL; n->right = NULL;\r
    return n;\r
}\r
\r
void level_order(TNode *root) {\r
    if (!root) return;\r
    TNode *queue[100]; int front = 0, rear = 0;\r
    queue[rear++] = root;\r
\r
    printf("Level-Order Traversal (BFS): ");\r
    while (front < rear) {\r
        TNode *curr = queue[front++];\r
        printf("%d ", curr->data);\r
        if (curr->left) queue[rear++] = curr->left;\r
        if (curr->right) queue[rear++] = curr->right;\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    TNode *root = create_node(10);\r
    root->left = create_node(20); root->right = create_node(30);\r
    root->left->left = create_node(40); root->left->right = create_node(50);\r
\r
    printf("--- Binary Tree BFS Level-Order Traversal ---\\n");\r
    level_order(root);\r
    return 0;\r
}\r
`,de=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
typedef struct {\r
    TNode *node;\r
    int hd;\r
} QueueItem;\r
\r
void vertical_order(TNode *root) {\r
    if (!root) return;\r
    QueueItem q[100]; int front = 0, rear = 0;\r
    q[rear++] = (QueueItem){root, 0};\r
\r
    printf("Vertical Order Traversal Sample:\\n");\r
    while (front < rear) {\r
        QueueItem curr = q[front++];\r
        printf("Node %d at Horizontal Distance (HD) = %d\\n", curr.node->data, curr.hd);\r
        if (curr.node->left) q[rear++] = (QueueItem){curr.node->left, curr.hd - 1};\r
        if (curr.node->right) q[rear++] = (QueueItem){curr.node->right, curr.hd + 1};\r
    }\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 3; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Vertical Order HD Indexing ---\\n");\r
    vertical_order(root);\r
    return 0;\r
}\r
`,ce=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct AVLNode {\r
    int key, height;\r
    struct AVLNode *left, *right;\r
} AVLNode;\r
\r
int height(AVLNode *n) { return n ? n->height : 0; }\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
AVLNode* create_avl_node(int key) {\r
    AVLNode *n = (AVLNode*)malloc(sizeof(AVLNode));\r
    n->key = key; n->height = 1; n->left = NULL; n->right = NULL;\r
    return n;\r
}\r
\r
AVLNode* right_rotate(AVLNode *y) {\r
    AVLNode *x = y->left;\r
    AVLNode *T2 = x->right;\r
    x->right = y; y->left = T2;\r
    y->height = max(height(y->left), height(y->right)) + 1;\r
    x->height = max(height(x->left), height(x->right)) + 1;\r
    return x;\r
}\r
\r
AVLNode* left_rotate(AVLNode *x) {\r
    AVLNode *y = x->right;\r
    AVLNode *T2 = y->left;\r
    y->left = x; x->right = T2;\r
    x->height = max(height(x->left), height(x->right)) + 1;\r
    y->height = max(height(y->left), height(y->right)) + 1;\r
    return y;\r
}\r
\r
int get_balance(AVLNode *n) { return n ? height(n->left) - height(n->right) : 0; }\r
\r
AVLNode* insert_avl(AVLNode *node, int key) {\r
    if (!node) return create_avl_node(key);\r
    if (key < node->key) node->left = insert_avl(node->left, key);\r
    else if (key > node->key) node->right = insert_avl(node->right, key);\r
    else return node;\r
\r
    node->height = 1 + max(height(node->left), height(node->right));\r
    int balance = get_balance(node);\r
\r
    if (balance > 1 && key < node->left->key) return right_rotate(node); // LL\r
    if (balance < -1 && key > node->right->key) return left_rotate(node); // RR\r
    if (balance > 1 && key > node->left->key) { // LR\r
        node->left = left_rotate(node->left);\r
        return right_rotate(node);\r
    }\r
    if (balance < -1 && key < node->right->key) { // RL\r
        node->right = right_rotate(node->right);\r
        return left_rotate(node);\r
    }\r
    return node;\r
}\r
\r
void pre_order(AVLNode *r) { if (r) { printf("%d ", r->key); pre_order(r->left); pre_order(r->right); } }\r
\r
int main() {\r
    AVLNode *root = NULL;\r
    printf("--- AVL Tree Self-Balancing Engine ---\\nInserting 10, 20, 30 (Triggers RR Rotation)...\\n");\r
    root = insert_avl(root, 10); root = insert_avl(root, 20); root = insert_avl(root, 30);\r
    printf("Preorder Traversal of Balanced AVL Tree: "); pre_order(root); printf("\\n");\r
    return 0;\r
}\r
`,he=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct AVLNode {\r
    int key, height;\r
    struct AVLNode *left, *right;\r
} AVLNode;\r
\r
int height(AVLNode *n) { return n ? n->height : 0; }\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
AVLNode* create_avl_node(int key) {\r
    AVLNode *n = (AVLNode*)malloc(sizeof(AVLNode));\r
    n->key = key; n->height = 1; n->left = NULL; n->right = NULL;\r
    return n;\r
}\r
\r
int get_balance(AVLNode *n) { return n ? height(n->left) - height(n->right) : 0; }\r
\r
AVLNode* min_value_node(AVLNode *node) {\r
    AVLNode *current = node;\r
    while (current->left != NULL) current = current->left;\r
    return current;\r
}\r
\r
AVLNode* delete_avl(AVLNode *root, int key) {\r
    if (!root) return root;\r
    if (key < root->key) root->left = delete_avl(root->left, key);\r
    else if (key > root->key) root->right = delete_avl(root->right, key);\r
    else {\r
        if (!root->left || !root->right) {\r
            AVLNode *temp = root->left ? root->left : root->right;\r
            if (!temp) { temp = root; root = NULL; }\r
            else *root = *temp;\r
            free(temp);\r
        } else {\r
            AVLNode *temp = min_value_node(root->right);\r
            root->key = temp->key;\r
            root->right = delete_avl(root->right, temp->key);\r
        }\r
    }\r
    if (!root) return root;\r
    root->height = 1 + max(height(root->left), height(root->right));\r
    return root;\r
}\r
\r
int main() {\r
    AVLNode *root = create_avl_node(20);\r
    root->left = create_avl_node(10); root->right = create_avl_node(30);\r
\r
    printf("--- AVL Tree Deletion & Re-balancing ---\\n");\r
    root = delete_avl(root, 10);\r
    printf("Deleted 10 from AVL. Root Key = %d, Height = %d\\n", root->key, root->height);\r
    return 0;\r
}\r
`,ge=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
void serialize(TNode *root, char *str) {\r
    if (!root) { strcat(str, "# "); return; }\r
    char buf[16]; sprintf(buf, "%d ", root->data);\r
    strcat(str, buf);\r
    serialize(root->left, str);\r
    serialize(root->right, str);\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
\r
    char str[100] = "";\r
    serialize(root, str);\r
    printf("--- Tree Serialization (Preorder String Format) ---\\nSerialized Tree: %s\\n", str);\r
    return 0;\r
}\r
`,ue=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <limits.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int max_path_sum_util(TNode *root, int *max_sum) {\r
    if (!root) return 0;\r
    int left_sum = max(0, max_path_sum_util(root->left, max_sum));\r
    int right_sum = max(0, max_path_sum_util(root->right, max_sum));\r
    *max_sum = max(*max_sum, root->data + left_sum + right_sum);\r
    return root->data + max(left_sum, right_sum);\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 10; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 10; root->right->left = NULL; root->right->right = NULL;\r
\r
    int max_sum = INT_MIN;\r
    max_path_sum_util(root, &max_sum);\r
    printf("--- Maximum Path Sum in Binary Tree ---\\nMaximum Path Sum = %d\\n", max_sum);\r
    return 0;\r
}\r
`,fe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
void morris_inorder(TNode *root) {\r
    TNode *curr = root;\r
    printf("Morris Inorder Traversal (O(1) Space): ");\r
    while (curr) {\r
        if (!curr->left) {\r
            printf("%d ", curr->data);\r
            curr = curr->right;\r
        } else {\r
            TNode *pred = curr->left;\r
            while (pred->right && pred->right != curr) pred = pred->right;\r
            if (!pred->right) {\r
                pred->right = curr;\r
                curr = curr->left;\r
            } else {\r
                pred->right = NULL;\r
                printf("%d ", curr->data);\r
                curr = curr->right;\r
            }\r
        }\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 3; root->right->left = NULL; root->right->right = NULL;\r
\r
    morris_inorder(root);\r
    return 0;\r
}\r
`,me=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int get_height(TNode *root) {\r
    if (!root) return 0;\r
    return 1 + max(get_height(root->left), get_height(root->right));\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
    root->left->left = (TNode*)malloc(sizeof(TNode)); root->left->left->data = 3; root->left->left->left = NULL; root->left->left->right = NULL;\r
\r
    printf("--- Tree Height & Depth Calculator ---\\n");\r
    printf("Binary Tree Height = %d\\n", get_height(root));\r
    return 0;\r
}\r
`,pe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
int count_total_nodes(TNode *root) {\r
    if (!root) return 0;\r
    return 1 + count_total_nodes(root->left) + count_total_nodes(root->right);\r
}\r
\r
int count_leaf_nodes(TNode *root) {\r
    if (!root) return 0;\r
    if (!root->left && !root->right) return 1;\r
    return count_leaf_nodes(root->left) + count_leaf_nodes(root->right);\r
}\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 10; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 5; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 15; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Tree Node Classification Count ---\\n");\r
    printf("Total Nodes = %d\\nLeaf Nodes  = %d\\n", count_total_nodes(root), count_leaf_nodes(root));\r
    return 0;\r
}\r
`,Ne=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef struct BSTNode {\r
    int key;\r
    struct BSTNode *left, *right;\r
} BSTNode;\r
\r
BSTNode* insert_bst(BSTNode *root, int key) {\r
    if (!root) {\r
        BSTNode *n = (BSTNode*)malloc(sizeof(BSTNode));\r
        n->key = key; n->left = NULL; n->right = NULL;\r
        return n;\r
    }\r
    if (key < root->key) root->left = insert_bst(root->left, key);\r
    else if (key > root->key) root->right = insert_bst(root->right, key);\r
    return root;\r
}\r
\r
bool search_bst(BSTNode *root, int key) {\r
    if (!root) return false;\r
    if (root->key == key) return true;\r
    if (key < root->key) return search_bst(root->left, key);\r
    return search_bst(root->right, key);\r
}\r
\r
int main() {\r
    BSTNode *root = NULL;\r
    printf("--- BST Insertion & Key Search Engine ---\\n");\r
    root = insert_bst(root, 50); root = insert_bst(root, 30); root = insert_bst(root, 70);\r
\r
    int key = 30;\r
    if (search_bst(root, key)) printf("Key %d FOUND in BST!\\n", key);\r
    else printf("Key %d NOT found in BST.\\n", key);\r
\r
    return 0;\r
}\r
`,ye=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BSTNode {\r
    int key;\r
    struct BSTNode *left, *right;\r
} BSTNode;\r
\r
BSTNode* find_min(BSTNode *root) {\r
    while (root && root->left) root = root->left;\r
    return root;\r
}\r
\r
BSTNode* find_max(BSTNode *root) {\r
    while (root && root->right) root = root->right;\r
    return root;\r
}\r
\r
int main() {\r
    BSTNode *root = (BSTNode*)malloc(sizeof(BSTNode)); root->key = 50; root->left = NULL; root->right = NULL;\r
    root->left = (BSTNode*)malloc(sizeof(BSTNode)); root->left->key = 20; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (BSTNode*)malloc(sizeof(BSTNode)); root->right->key = 80; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- BST Minimum & Maximum Key Finder ---\\n");\r
    printf("Minimum Key = %d\\nMaximum Key = %d\\n", find_min(root)->key, find_max(root)->key);\r
    return 0;\r
}\r
`,xe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BSTNode {\r
    int key;\r
    struct BSTNode *left, *right;\r
} BSTNode;\r
\r
BSTNode* inorder_successor(BSTNode *root, int target) {\r
    BSTNode *succ = NULL;\r
    BSTNode *curr = root;\r
    while (curr) {\r
        if (target < curr->key) {\r
            succ = curr;\r
            curr = curr->left;\r
        } else {\r
            curr = curr->right;\r
        }\r
    }\r
    return succ;\r
}\r
\r
int main() {\r
    BSTNode *root = (BSTNode*)malloc(sizeof(BSTNode)); root->key = 20; root->left = NULL; root->right = NULL;\r
    root->left = (BSTNode*)malloc(sizeof(BSTNode)); root->left->key = 8; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (BSTNode*)malloc(sizeof(BSTNode)); root->right->key = 22; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Inorder Successor in BST ---\\n");\r
    BSTNode *succ = inorder_successor(root, 8);\r
    if (succ) printf("Inorder Successor of 8 is %d\\n", succ->key);\r
    return 0;\r
}\r
`,be=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
TNode* mirror_tree(TNode *root) {\r
    if (!root) return NULL;\r
    TNode *temp = root->left;\r
    root->left = mirror_tree(root->right);\r
    root->right = mirror_tree(temp);\r
    return root;\r
}\r
\r
void inorder(TNode *r) { if (r) { inorder(r->left); printf("%d ", r->data); inorder(r->right); } }\r
\r
int main() {\r
    TNode *root = (TNode*)malloc(sizeof(TNode)); root->data = 1; root->left = NULL; root->right = NULL;\r
    root->left = (TNode*)malloc(sizeof(TNode)); root->left->data = 2; root->left->left = NULL; root->left->right = NULL;\r
    root->right = (TNode*)malloc(sizeof(TNode)); root->right->data = 3; root->right->left = NULL; root->right->right = NULL;\r
\r
    printf("--- Invert / Mirror Binary Tree ---\\nBefore: "); inorder(root); printf("\\n");\r
    root = mirror_tree(root);\r
    printf("After : "); inorder(root); printf("\\n");\r
    return 0;\r
}\r
`,Le=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef struct TNode {\r
    int data;\r
    struct TNode *left, *right;\r
} TNode;\r
\r
bool is_identical(TNode *t1, TNode *t2) {\r
    if (!t1 && !t2) return true;\r
    if (!t1 || !t2) return false;\r
    return (t1->data == t2->data) && is_identical(t1->left, t2->left) && is_identical(t1->right, t2->right);\r
}\r
\r
int main() {\r
    TNode *r1 = (TNode*)malloc(sizeof(TNode)); r1->data = 1; r1->left = NULL; r1->right = NULL;\r
    TNode *r2 = (TNode*)malloc(sizeof(TNode)); r2->data = 1; r2->left = NULL; r2->right = NULL;\r
\r
    printf("--- Structural Tree Identity Check ---\\n");\r
    if (is_identical(r1, r2)) printf("Trees are Structurally Identical!\\n");\r
    else printf("Trees are NOT Identical.\\n");\r
    return 0;\r
}\r
`,Te="DSA Module 2.1: Binary Trees, BST & Self-Balancing AVL Trees",_e="Data Structures & Algorithms in C",ve="University & Industrial Standards",we=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ke={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},Se=JSON.parse('[{"projectId":"TREE_001","title":"Binary Tree Node Creation & Recursive Traversals (Inorder, Preorder, Postorder)","difficulty":"Beginner","description":"A Binary Tree is a hierarchical non-linear data structure where each node has at most two child nodes (`left` and `right`). In this project, you will build a Binary Tree Engine in C supporting dynamic node allocation and the three classic recursive depth-first traversal algorithms: (1) Inorder (Left → Root → Right), (2) Preorder (Root → Left → Right), and (3) Postorder (Left → Right → Root).","learningOutcome":"Hierarchical Data Trees, Dynamic Node Allocation & Depth-First Traversals","exampleText":"Build Tree with Root 1, Left 2, Right 3","exampleOutput":"--- Binary Tree Inorder Traversal ---\\nInorder Sequence: 4 2 1 3","logicExplanation":"1. **Inorder**: Recursively visit `left`, print `root->data`, visit `right`.\\n2. **Preorder**: Print `root->data`, visit `left`, visit `right`.\\n3. **Postorder**: Visit `left`, visit `right`, print `root->data`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `create_node()` & `inorder()`: Dynamic tree node creation and recursive DFS traversal."},{"projectId":"TREE_002","title":"Level-Order Traversal (BFS) using Queue","difficulty":"Beginner","description":"Breadth-First Search (BFS) Level-Order Traversal visits binary tree nodes layer by layer from top to bottom, left to right. In this project, you will implement Level-Order Traversal in C using a FIFO Queue. Enqueue `root`. While queue is non-empty, dequeue node, print data, and enqueue its left and right children.","learningOutcome":"Breadth-First Search (BFS), Queue-Driven Tree Layer Exploration & Level Traversal","exampleText":"Tree with Root 10, Children 20 & 30","exampleOutput":"--- Binary Tree BFS Level-Order Traversal ---\\nLevel-Order Traversal (BFS): 10 20 30 40 50","logicExplanation":"1. **Enqueue Root**: Start queue with `root`.\\n2. **Loop Dequeue**: Dequeue `curr`, print `data`, enqueue non-null `left` and `right`.","answerFile":"./answers/answer2.c","codeExplanation":"1. `level_order()`: Performs BFS layer-by-layer traversal using queue."},{"projectId":"TREE_003","title":"Calculate Height & Depth of a Binary Tree","difficulty":"Beginner","description":"The Height of a binary tree is the number of nodes along the longest path from root to leaf. In this project, you will implement a Recursive Height Calculator in C: `Height(root) = 1 + max(Height(left), Height(right))`, returning 0 for NULL roots.","learningOutcome":"Tree Height Metric, Divide-and-Conquer Maximum Depth Calculation & Base Cases","exampleText":"3-Level Binary Tree","exampleOutput":"--- Tree Height & Depth Calculator ---\\nBinary Tree Height = 3","logicExplanation":"1. **Base Case**: If `root == NULL`, height = 0.\\n2. **Divide-and-Conquer**: `height = 1 + max(height(left), height(right))`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `get_height()`: Computes maximum depth path recursively."},{"projectId":"TREE_004","title":"Count Total Nodes, Leaf Nodes & Internal Nodes","difficulty":"Beginner","description":"In binary trees, nodes are categorized into Leaf Nodes (0 children) and Internal Nodes (1 or 2 children). In this project, you will build a Tree Node Classifier in C that recursively counts total nodes (`1 + left + right`) and leaf nodes (`left == NULL && right == NULL`).","learningOutcome":"Tree Structural Metrics, Leaf Node Detection & Recursive Counting Functions","exampleText":"Tree with 3 Nodes","exampleOutput":"--- Tree Node Classification Count ---\\nTotal Nodes = 3\\nLeaf Nodes  = 2","logicExplanation":"1. **Leaf Check**: If `!root->left && !root->right`, return 1.\\n2. **Total Count**: `1 + count(left) + count(right)`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `count_total_nodes()` & `count_leaf_nodes()`: Counts structural node types."},{"projectId":"TREE_005","title":"Binary Search Tree (BST) Insertion & Key Search Engine","difficulty":"Beginner","description":"A Binary Search Tree (BST) maintains the BST Invariant: for every node, all keys in left subtree are strictly smaller, and all keys in right subtree are strictly larger. This guarantees O(log N) average time for search, insertion, and lookup. In this project, you will build a BST Insertion and Search Engine in C.","learningOutcome":"BST Search Invariant, Logarithmic O(log N) Lookup & Recursive BST Insertion","exampleText":"Insert 50, 30, 70 into BST, Search 30","exampleOutput":"--- BST Insertion & Key Search Engine ---\\nKey 30 FOUND in BST!","logicExplanation":"1. **Insert**: If `key < root->key`, insert left; else if `key > root->key`, insert right.\\n2. **Search**: Compare `key` with `root->key` to branch left or right.","answerFile":"./answers/answer5.c","codeExplanation":"1. `insert_bst()` & `search_bst()`: BST insertion and lookup functions."},{"projectId":"TREE_006","title":"Find Minimum & Maximum Key in a BST","difficulty":"Beginner","description":"Due to the BST invariant, the minimum key is always located at the leftmost node (`while (node->left)`), and the maximum key is located at the rightmost node (`while (node->right)`). In this project, you will build a BST Min/Max Extractor in C.","learningOutcome":"BST Property Exploitation, Extreme Values Search & O(H) Path Navigation","exampleText":"BST Keys: 20, 50, 80","exampleOutput":"--- BST Minimum & Maximum Key Finder ---\\nMinimum Key = 20\\nMaximum Key = 80","logicExplanation":"1. **Min**: Traverse `root->left` until `left == NULL`.\\n2. **Max**: Traverse `root->right` until `right == NULL`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `find_min()` & `find_max()`: Finds minimum and maximum keys in BST."},{"projectId":"TREE_007","title":"Inorder Successor & Predecessor in a BST","difficulty":"Beginner","description":"The Inorder Successor of a node in a BST is the node with the smallest key strictly greater than target key. In this project, you will implement Inorder Successor Search in C in O(H) time without storing full inorder traversal arrays.","learningOutcome":"Inorder Traversal Sequence Bounds, Successor Tracking & BST Traversal Shortcuts","exampleText":"Find successor of 8 in BST [8, 20, 22]","exampleOutput":"--- Inorder Successor in BST ---\\nInorder Successor of 8 is 20","logicExplanation":"1. **Track Successor**: When `target < curr->key`, record `succ = curr` and move `left`.\\n2. **Move Right**: When `target >= curr->key`, move `right`.","answerFile":"./answers/answer7.c","codeExplanation":"1. `inorder_successor()`: Computes inorder successor in O(H) time."},{"projectId":"TREE_008","title":"Mirror / Flip a Binary Tree (Invert Binary Tree)","difficulty":"Beginner","description":"Inverting/mirroring a binary tree swaps left and right subtrees for every node in the tree. In this project, you will implement Invert Binary Tree in C recursively.","learningOutcome":"Subtree Swapping, Structural Inversion & Tree Symmetry Transformation","exampleText":"Mirror Tree [1, 2, 3]","exampleOutput":"--- Invert / Mirror Binary Tree ---\\nBefore: 2 1 3 \\nAfter : 3 1 2 ","logicExplanation":"1. **Swap Children**: Swap `root->left` and `root->right`.\\n2. **Recurse**: Recursively mirror left and right subtrees.","answerFile":"./answers/answer8.c","codeExplanation":"1. `mirror_tree()`: Inverts binary tree in-place."},{"projectId":"TREE_009","title":"Check if Two Binary Trees are Structurally Identical","difficulty":"Beginner","description":"Two binary trees are structurally identical if they have identical node layouts and matching node values at every corresponding position. In this project, you will build a Tree Equality Tester in C.","learningOutcome":"Dual Tree Comparison, Structural Equality Testing & Base Cases","exampleText":"Compare Tree 1 and Tree 2","exampleOutput":"--- Structural Tree Identity Check ---\\nTrees are Structurally Identical!","logicExplanation":"1. **Base Cases**: If both NULL, return true; if one NULL, return false.\\n2. **Value & Subtree Check**: `(t1->data == t2->data) && is_identical(t1->left, t2->left) && is_identical(t1->right, t2->right)`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `is_identical()`: Checks if two binary trees are identical."},{"projectId":"TREE_010","title":"Check if a Binary Tree is a Valid Binary Search Tree (BST)","difficulty":"Beginner","description":"Checking if a binary tree is a valid BST requires enforcing range bounds `(min_val < node->data < max_val)` for every node, not just comparing a node with its immediate children. In this project, you will implement a Valid BST Validator in C.","learningOutcome":"Global Boundary Inheritance, BST Range Validation & Tree Correctness Proofs","exampleText":"Validate BST [5 < 10 < 15]","exampleOutput":"--- Valid BST Validator ---\\nBinary Tree is a VALID BST!","logicExplanation":"1. **Range Bounds**: Pass `min_val` and `max_val` down recursive calls.\\n2. **Condition**: `min_val < node->data && node->data < max_val`.","answerFile":"./answers/answer10.c","codeExplanation":"1. `is_valid_bst()`: Validates BST property using dynamic range bounds."},{"projectId":"TREE_011","title":"Delete a Node from a Binary Search Tree (BST)","difficulty":"Intermediate","description":"Deleting a node from a BST must preserve the BST invariant across 3 cases: (1) Leaf Node (simply free), (2) 1 Child (replace node with child), and (3) 2 Children (replace node key with Inorder Successor, then delete successor). In this project, you will build a complete BST Node Deletion Engine in C.","learningOutcome":"BST Node Deletion Algorithm, Inorder Successor Replacement & BST Maintenance","exampleText":"Delete 30 from BST [30, 50, 70]","exampleOutput":"--- Delete Node from BST ---\\nBefore: 30 50 70 \\nAfter deleting 30: 50 70 ","logicExplanation":"1. **0/1 Child**: Bypass node and free.\\n2. **2 Children**: Find minimum node in right subtree, overwrite key, delete successor recursively.","answerFile":"./answers/answer11.c","codeExplanation":"1. `delete_bst()`: Implements 3-case BST node deletion algorithm."},{"projectId":"TREE_012","title":"Lowest Common Ancestor (LCA) in a BST","difficulty":"Intermediate","description":"The Lowest Common Ancestor (LCA) of nodes P and Q in a BST is the lowest shared ancestor node. In a BST, if both P and Q are smaller than root, LCA is in left subtree; if both are larger, LCA is in right subtree; if root splits P and Q, root IS the LCA! In this project, you will build a BST LCA Search Engine in C.","learningOutcome":"BST Split Point Logic, Ancestor Traversal & Logarithmic O(H) LCA Search","exampleText":"LCA of 8 and 22 in BST [8, 20, 22]","exampleOutput":"--- Lowest Common Ancestor in BST ---\\nLCA of 8 and 22 is 20","logicExplanation":"1. **Both Left**: If `p < root` and `q < root`, LCA is in `root->left`.\\n2. **Both Right**: If `p > root` and `q > root`, LCA is in `root->right`.\\n3. **Split**: Otherwise, `root` is the LCA.","answerFile":"./answers/answer12.c","codeExplanation":"1. `lca_bst()`: Finds LCA in BST in O(H) time."},{"projectId":"TREE_013","title":"Lowest Common Ancestor (LCA) in a General Binary Tree","difficulty":"Intermediate","description":"Finding LCA in a general binary tree (without BST key ordering) requires searching both subtrees recursively. If P and Q are found in separate left and right subtrees of a node, that node is the LCA. In this project, you will implement General Binary Tree LCA in C.","learningOutcome":"General Tree LCA, Subtree Decomposition & Recursive Ancestor Convergence","exampleText":"LCA of 2 and 3 in Binary Tree","exampleOutput":"--- Lowest Common Ancestor in Binary Tree ---\\nLCA of 2 and 3 is 1","logicExplanation":"1. **Base Match**: If `root == P` or `root == Q`, return `root`.\\n2. **Recurse**: Search left and right subtrees.\\n3. **Both Non-Null**: If `left` and `right` return non-null, `root` is LCA.","answerFile":"./answers/answer13.c","codeExplanation":"1. `lca_binary_tree()`: Solves LCA in arbitrary binary tree."},{"projectId":"TREE_014","title":"Construct Binary Tree from Inorder & Preorder Traversal Sequences","difficulty":"Intermediate","description":"Given preorder and inorder traversal arrays of a binary tree, uniquely reconstruct the original binary tree structure. Preorder first element is root; finding root in inorder array splits left and right subtrees. In this project, you will build a Tree Reconstruction Engine in C.","learningOutcome":"Tree Reconstruction Algorithms, Traversal Sequence Parsing & Array Sub-range Splitting","exampleText":"Preorder [1, 2, 4, 3], Inorder [4, 2, 1, 3]","exampleOutput":"--- Construct Tree from Inorder & Preorder ---\\nReconstructed Inorder: 4 2 1 3","logicExplanation":"1. **Root Selection**: Pick root from `preorder[pre_idx++]`.\\n2. **Inorder Split**: Locate root index in `inorder[]` array.\\n3. **Build Subtrees**: Recursively build left subtree `[in_start .. in_idx-1]` and right subtree `[in_idx+1 .. in_end]`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `build_tree()`: Reconstructs binary tree from traversal arrays."},{"projectId":"TREE_015","title":"Check if a Binary Tree is Height-Balanced (AVL Balance Factor Condition)","difficulty":"Intermediate","description":"A binary tree is Height-Balanced if for every node, the height difference between left and right subtrees is at most 1 (`|height(left) - height(right)| <= 1`). In this project, you will implement an AVL Balance Checker in C operating in O(N) time.","learningOutcome":"AVL Balance Factor, Bottom-Up Height Calculation & Balanced Tree Enforcement","exampleText":"Check height balance of 2-node tree","exampleOutput":"--- Height-Balanced Tree Check ---\\nResult: Tree is Balanced","logicExplanation":"1. **Bottom-Up Height**: Compute heights during postorder traversal.\\n2. **Balance Factor**: Check `|lh - rh| <= 1` at every node.","answerFile":"./answers/answer15.c","codeExplanation":"1. `check_balance()`: Verifies height-balanced property in O(N) time."},{"projectId":"TREE_016","title":"K-th Smallest / Largest Element in a BST","difficulty":"Intermediate","description":"Because Inorder Traversal of a BST visits nodes in strictly sorted ascending order, the K-th node visited during inorder traversal IS the K-th smallest element! In this project, you will build a K-th Smallest BST Extractor in C in O(H + K) time.","learningOutcome":"Inorder Order Statistics, K-th Smallest Element Search & Count Tracking","exampleText":"K=2 in BST [30, 50, 70]","exampleOutput":"--- K-th Smallest Element in BST ---\\nThe 2-nd Smallest Key = 50","logicExplanation":"1. **Inorder Counter**: Increment `count` at each node in inorder traversal.\\n2. **Match K**: When `count == K`, capture key and return.","answerFile":"./answers/answer16.c","codeExplanation":"1. `kth_smallest()`: Locates K-th smallest element via inorder counter."},{"projectId":"TREE_017","title":"Binary Tree Zig-Zag Level-Order Traversal (Spiral BFS)","difficulty":"Intermediate","description":"Zig-Zag Level-Order Traversal visits level 1 left-to-right, level 2 right-to-left, level 3 left-to-right, alternating direction at every level. In this project, you will build a Zig-Zag Traversal Engine in C using two stacks.","learningOutcome":"Zig-Zag Spiral Traversal, Dual Stack Level Flipping & Alternating Direction BFS","exampleText":"Zig-zag traversal of binary tree","exampleOutput":"--- Zig-Zag Spiral Level-Order Traversal ---\\nZig-Zag Level-Order Traversal: 1 3 2","logicExplanation":"1. **Dual Stacks**: `s1` for left-to-right levels, `s2` for right-to-left levels.\\n2. **Pop & Push**: Pop from `s1`, push children to `s2` (left then right). Pop from `s2`, push children to `s1` (right then left).","answerFile":"./answers/answer17.c","codeExplanation":"1. `zigzag_traversal()`: Alternates traversal direction per level using 2 stacks."},{"projectId":"TREE_018","title":"Convert Sorted Array to Height-Balanced BST","difficulty":"Intermediate","description":"Given a sorted array of numbers, construct a Height-Balanced BST. Pick the middle element `mid` as root to ensure left and right halves have equal number of nodes, then recurse on left and right sub-arrays. In this project, you will build a Sorted Array to BST Converter in C in O(N) time.","learningOutcome":"Divide-and-Conquer BST Construction, Middle Index Root Picking & Height Balance","exampleText":"Sorted Array [10, 20, 30, 40, 50, 60, 70]","exampleOutput":"--- Sorted Array to Height-Balanced BST ---\\nBalanced BST Inorder: 10 20 30 40 50 60 70","logicExplanation":"1. **Pick Mid**: `mid = start + (end - start)/2` becomes root.\\n2. **Sub-arrays**: `left = convert(start, mid-1)`, `right = convert(mid+1, end)`.","answerFile":"./answers/answer18.c","codeExplanation":"1. `sorted_array_to_bst()`: Builds height-balanced BST from sorted array."},{"projectId":"TREE_019","title":"Binary Tree Boundary Traversal (Outer Edge Walk)","difficulty":"Intermediate","description":"Boundary Traversal visits the outer boundary of a binary tree anti-clockwise: root, left boundary nodes, leaf nodes, and right boundary nodes in reverse. In this project, you will build a Boundary Traversal Engine in C.","learningOutcome":"Tree Perimeter Boundary Walk, Left/Right Boundary Extraction & Leaf Filtering","exampleText":"Tree Boundary Walk","exampleOutput":"--- Binary Tree Boundary Traversal ---\\nBoundary Traversal: 20 8 22","logicExplanation":"1. **Left Boundary**: Traverse left nodes excluding leaves.\\n2. **Leaves**: Traverse all leaf nodes.\\n3. **Right Boundary**: Traverse right nodes in reverse.","answerFile":"./answers/answer19.c","codeExplanation":"1. `print_boundary()`: Prints outer perimeter boundary of binary tree."},{"projectId":"TREE_020","title":"Vertical Order Traversal of Binary Tree (Horizontal Distance Indexing)","difficulty":"Intermediate","description":"Vertical Order Traversal groups nodes by Horizontal Distance (HD) from root (`root HD=0`, `left HD-1`, `right HD+1`). Nodes with identical HD belong to the same vertical line. In this project, you will build a Vertical Order Indexing Engine in C.","learningOutcome":"Horizontal Distance (HD) Coordinate System, Vertical Grid Line Grouping & BFS HD Tracking","exampleText":"Vertical HD indexing","exampleOutput":"--- Vertical Order HD Indexing ---\\nNode 1 at Horizontal Distance (HD) = 0\\nNode 2 at Horizontal Distance (HD) = -1\\nNode 3 at Horizontal Distance (HD) = 1","logicExplanation":"1. **HD Rules**: Root HD=0, Left child HD=parent.HD-1, Right child HD=parent.HD+1.\\n2. **BFS Queue**: Track `(node, HD)` pairs in queue during traversal.","answerFile":"./answers/answer20.c","codeExplanation":"1. `vertical_order()`: Computes HD coordinate positions for vertical tree grouping."},{"projectId":"TREE_021","title":"AVL Tree Self-Balancing Engine (Single LL/RR & Double LR/RL Rotations)","difficulty":"Advanced","description":"An AVL Tree is a self-balancing BST where the Balance Factor `BF = height(left) - height(right)` is strictly within `{-1, 0, 1}`. When an insertion causes `|BF| > 1`, AVL restores balance using tree rotations: (1) LL → Right Rotate, (2) RR → Left Rotate, (3) LR → Left-Right Rotate, (4) RL → Right-Left Rotate. In this project, you will build a complete AVL Self-Balancing Insertion Engine in C.","learningOutcome":"AVL Tree Rotations (LL, RR, LR, RL), Height Updates & Self-Balancing Invariants","exampleText":"Insert 10, 20, 30 into AVL (Triggers RR Left Rotation)","exampleOutput":"--- AVL Tree Self-Balancing Engine ---\\nInserting 10, 20, 30 (Triggers RR Rotation)...\\nPreorder Traversal of Balanced AVL Tree: 20 10 30","logicExplanation":"1. **Balance Check**: `BF = height(left) - height(right)`.\\n2. **Rotations**: Single rotations for LL/RR cases; double rotations for LR/RL cases.\\n3. **Height Maintenance**: Recalculate node height `1 + max(lh, rh)`.","answerFile":"./answers/answer21.c","codeExplanation":"1. `insert_avl()`, `left_rotate()`, `right_rotate()`: Implements AVL self-balancing tree."},{"projectId":"TREE_022","title":"AVL Tree Deletion with Re-Balancing & Height Updates","difficulty":"Advanced","description":"Deleting a key from an AVL Tree can alter heights and trigger balance factor violations along the ancestor path back to root. In this project, you will implement AVL Deletion with Post-Deletion Re-balancing in C.","learningOutcome":"AVL Tree Deletion, Path Re-balancing & Balance Factor Restorations","exampleText":"Delete 10 from AVL [10, 20, 30]","exampleOutput":"--- AVL Tree Deletion & Re-balancing ---\\nDeleted 10 from AVL. Root Key = 20, Height = 2","logicExplanation":"1. **Standard BST Delete**: Delete key using successor replacement.\\n2. **Update Height**: Recalculate height of current node.\\n3. **Re-balance**: Apply rotations if `|BF| > 1`.","answerFile":"./answers/answer22.c","codeExplanation":"1. `delete_avl()`: Performs AVL node deletion with path re-balancing."},{"projectId":"TREE_023","title":"Serialize and Deserialize a Binary Tree (Preorder String Format)","difficulty":"Advanced","description":"Serializing converts a binary tree into a string representation for file storage or network transmission; deserializing converts the string back into an exact copy of the binary tree. Use `#` for NULL markers. In this project, you will build a Tree Serializer in C.","learningOutcome":"Tree Serialization Protocols, String Marshalling & NULL Node Markers","exampleText":"Serialize tree with root 1, left 2","exampleOutput":"--- Tree Serialization (Preorder String Format) ---\\nSerialized Tree: 1 2 # # # ","logicExplanation":"1. **Preorder String**: Output node value followed by space; output `#` for NULL.\\n2. **Deserialization**: Parse tokens recursively to reconstruct left and right subtrees.","answerFile":"./answers/answer23.c","codeExplanation":"1. `serialize()`: Converts binary tree into preorder string with NULL markers."},{"projectId":"TREE_024","title":"Maximum Path Sum in a Binary Tree (Any Node to Any Node)","difficulty":"Advanced","description":"Find the maximum path sum in a binary tree where a path goes from any node to any node along parent-child connections. Nodes can contain positive or negative values. In this project, you will implement Maximum Path Sum in C in O(N) time.","learningOutcome":"Global Path Optimization, Dynamic Programming on Trees & Branch Sum Filtering","exampleText":"Tree with negative and positive nodes","exampleOutput":"--- Maximum Path Sum in Binary Tree ---\\nMaximum Path Sum = 22","logicExplanation":"1. **Branch Max**: `left_gain = max(0, max_path(left))`, `right_gain = max(0, max_path(right))`.\\n2. **Path Peak**: `current_path = node->data + left_gain + right_gain`.\\n3. **Global Max**: Update global maximum path sum.","answerFile":"./answers/answer24.c","codeExplanation":"1. `max_path_sum_util()`: Calculates maximum tree path sum in O(N) time."},{"projectId":"TREE_025","title":"Threaded Binary Tree (Morris Inorder Traversal in O(1) Space)","difficulty":"Advanced","description":"Standard tree traversals require O(H) stack/recursion space. Morris Inorder Traversal achieves Inorder Traversal in O(N) time and strictly O(1) auxiliary space by temporarily linking the right pointer of a node\'s inorder predecessor to the node itself (creating temporary threads). In this project, you will build Morris Inorder Traversal in C.","learningOutcome":"Morris Traversal Algorithm, Threaded Binary Trees & O(1) Memory Traversal","exampleText":"Morris Inorder [1, 2, 3]","exampleOutput":"Morris Inorder Traversal (O(1) Space): 2 1 3 ","logicExplanation":"1. **Predecessor Thread**: If `left` exists, find predecessor `pred` (rightmost node in left subtree). If `pred->right == NULL`, set `pred->right = curr` and move `curr = curr->left`.\\n2. **Remove Thread**: If `pred->right == curr`, restore `pred->right = NULL`, print `curr->data`, move `curr = curr->right`.","answerFile":"./answers/answer25.c","codeExplanation":"1. `morris_inorder()`: Performs Morris Inorder Traversal in O(1) space without stack."}]'),U={projectCategory:Te,subject:_e,board:ve,class:"Computer Science Core / BCA / B.Tech",tools:we,institute:ke,projects:Se},Be=[{id:1,question:"Why do production AVL Tree implementations cache `int height;` inside every `AVLNode` struct instead of computing subtree height dynamically on demand?",options:["Caching `node->height` makes `height(node)` and `get_balance(node)` run in `O(1)` time, keeping AVL insertion and deletion strictly `O(log N)` instead of degrading to `O(N)` per operation","Because C forbids recursive helper functions inside binary tree programs","Because `node->height` automatically sorts duplicate keys in `O(1)` time","Because `malloc()` cannot allocate structs smaller than 16 bytes"],answer:"Caching `node->height` makes `height(node)` and `get_balance(node)` run in `O(1)` time, keeping AVL insertion and deletion strictly `O(log N)` instead of degrading to `O(N)` per operation",explanation:"Without caching, checking the balance factor at each ancestor requires traversing every node in its left and right subtrees, turning an `O(log N)` insert into `O(N)`."},{id:2,question:"What is the time complexity of calling a naive recursive `recalc_height(node)` function inside `get_balance(node)` during a single AVL insertion on an N-node tree?",options:["`O(N)` per insertion, because summing subtree traversals along the ancestor path back to the root visits `1 + 3 + ... + N = O(N)` nodes","`O(1)` amortized time","`O(log log N)` time","`O(1)` worst-case time because recursion stops at leaves"],answer:"`O(N)` per insertion, because summing subtree traversals along the ancestor path back to the root visits `1 + 3 + ... + N = O(N)` nodes",explanation:"At depth `k` from the root, `recalc_height(node)` visits `N / 2^k` nodes; summing the geometric series from leaf to root yields `O(N)` work per insert."},{id:3,question:"If you insert `N` keys sequentially into an AVL tree using naive recursive `recalc_height()` instead of a cached `node->height` field, what does the total build time degrade to?",options:["`O(N^2)` quadratic time instead of `O(N log N)`","`O(N)` linear time","`O(log N)` logarithmic time","`O(N log N)` with a 2x constant factor"],answer:"`O(N^2)` quadratic time instead of `O(N log N)`",explanation:"When each of the `N` insertions costs `O(k)` work for the current tree size `k`, the total sum `1 + 2 + ... + N` explodes to `O(N^2)`."},{id:4,question:"In `right_rotate(AVLNode *y)` (where `x = y->left` becomes the new subtree root and `y` becomes `x->right`), in what exact order MUST `height` be updated?",options:["Update `y->height` FIRST, then update `x->height` SECOND","Update `x->height` FIRST, then update `y->height` SECOND","Only update `x->height` because `y->height` never changes","Neither needs updating because rotations preserve total node count"],answer:"Update `y->height` FIRST, then update `x->height` SECOND",explanation:"After `x->right = y`, `y` is a child of `x`. Since `x->height = 1 + max(height(x->left), height(y))`, `y->height` must already reflect its new children (`T2` and `T3`) before `x->height` is computed."},{id:5,question:"What happens if a programmer accidentally updates `x->height` BEFORE `y->height` inside `right_rotate(AVLNode *y)`?",options:["`x->height` reads the stale pre-rotation `y->height`, silently corrupting Balance Factors along the ancestor chain","The C compiler refuses to compile with a syntax error","The tree automatically converts into a Min-Heap","No harm occurs because `x->height` and `y->height` are always equal"],answer:"`x->height` reads the stale pre-rotation `y->height`, silently corrupting Balance Factors along the ancestor chain",explanation:"Because `y` was previously the parent, its old `y->height` is typically larger than its post-rotation height; reading that stale value poisons `x->height` and all ancestors above `x`."},{id:6,question:"In `left_rotate(AVLNode *x)` (where `y = x->right` rises above `x` so `y->left = x`), which node's height must be recalculated first?",options:["`x->height` first (the new child), then `y->height` (the new parent)","`y->height` first, then `x->height`","Only `T2->height` needs recalculation","`x->height` stays unchanged while `y->height` decreases by 2"],answer:"`x->height` first (the new child), then `y->height` (the new parent)",explanation:"After `left_rotate`, `x` is the left child of `y`, so `y->height` depends directly on the updated `x->height`."},{id:7,question:"Which pair of `AVLNode` field orders minimizes struct padding on a standard 64-bit LP64 Linux/macOS system (4-byte `int`, 8-byte pointers)?",options:["`struct AVLNode { int key; int height; struct AVLNode *left; struct AVLNode *right; };` (24 bytes, zero padding)","`struct AVLNode { int key; struct AVLNode *left; struct AVLNode *right; int height; };` (24 bytes, zero padding)","`struct AVLNode { struct AVLNode *left; int key; struct AVLNode *right; int height; };` (24 bytes, zero padding)","All struct field orders occupy exactly 16 bytes on 64-bit systems"],answer:"`struct AVLNode { int key; int height; struct AVLNode *left; struct AVLNode *right; };` (24 bytes, zero padding)",explanation:"Keeping the two 4-byte `int` fields (`key` and `height`) contiguous lets them share one 8-byte aligned word (4+4+8+8 = 24 bytes). Splitting them around pointers inserts 4 bytes of padding after each `int`, inflating the struct to 32 bytes!"},{id:8,question:"In `answer21.c` and `answer22.c`, `create_avl_node()` initializes `node->height = 1` and `height(NULL)` returns `0`. If a teammate instead uses `height(NULL) = -1` and `leaf->height = 0`, what happens to the Balance Factor `height(left) - height(right)`?",options:["Both conventions give the exact same Balance Factor `{-1, 0, +1}`, as long as you never mix `0` and `-1` in the same tree","The `-1` convention reverses the sign of every Balance Factor","The `-1` convention doubles the number of rotations","The `0` convention cannot detect RR imbalances"],answer:"Both conventions give the exact same Balance Factor `{-1, 0, +1}`, as long as you never mix `0` and `-1` in the same tree",explanation:"Adding a constant `+1` offset to both `height(left)` and `height(right)` cancels out when subtracting `height(left) - height(right)`, so BF is identical provided the convention is consistent everywhere."},{id:9,question:"What bug occurs if `create_avl_node()` sets `height = 0` for a new leaf while `height(NULL)` ALSO returns `0`?",options:["A single child and `NULL` both report height `0`, making `1 + max(0, 0) = 1` wrong at the parent and breaking Balance Factor detection for height-2 subtrees","It saves 4 bytes of heap memory per node","It automatically enables O(1) Morris traversal","The tree becomes a valid Red-Black tree"],answer:"A single child and `NULL` both report height `0`, making `1 + max(0, 0) = 1` wrong at the parent and breaking Balance Factor detection for height-2 subtrees",explanation:"If a leaf has height `0`, then `NULL` MUST return `-1` so `1 + max(-1, -1) = 0`. If `NULL` returns `0`, then a leaf MUST start at `1`."},{id:10,question:"Why does `insert_avl()` perform AT MOST ONE single rotation (LL/RR) or ONE double rotation (LR/RL) per insertion, whereas `delete_avl()` may perform up to `O(log N)` rotations?",options:["An insertion increases subtree height by at most 1, so the first rotation restores the subtree's original height; a deletion can shrink a subtree's height even after a rotation, propagating imbalance up to the root","Deletion never updates `node->height`","Insertion always puts new keys at the root","Rotations during insertion are always O(N)"],answer:"An insertion increases subtree height by at most 1, so the first rotation restores the subtree's original height; a deletion can shrink a subtree's height even after a rotation, propagating imbalance up to the root",explanation:"After fixing the lowest unbalanced ancestor on insert, its height returns to its pre-insert value so no higher ancestor's BF changes. On delete, fixing a node can reduce its height by 1, forcing higher ancestors to rebalance too."},{id:11,question:"In an LR double rotation (`bf > 1 && key > node->left->key`), what two rotations execute and in which order?",options:["`node->left = left_rotate(node->left);` followed by `return right_rotate(node);`","`node->right = right_rotate(node->right);` followed by `return left_rotate(node);`","`right_rotate(node)` followed by `left_rotate(node)`","Two consecutive `left_rotate(node)` calls"],answer:"`node->left = left_rotate(node->left);` followed by `return right_rotate(node);`",explanation:"Rotating the left child left straightens the zig-zag into an LL chain, and rotating the imbalanced ancestor right restores balance—updating all three involved nodes' cached heights along the way."},{id:12,question:"If an ultra-compact AVL implementation wants to eliminate the 4-byte `int height` field completely while still avoiding `O(N)` height recalculation, what can each node store instead?",options:["A 2-bit Balance Factor `bf` in `{-1, 0, +1}` (e.g., in a `signed char` or aligned pointer low bits) updated via case analysis during insertion/deletion","The total number of leaves in the entire program","A pointer to the `main()` stack frame","An unsorted linked list of ancestor keys"],answer:"A 2-bit Balance Factor `bf` in `{-1, 0, +1}` (e.g., in a `signed char` or aligned pointer low bits) updated via case analysis during insertion/deletion",explanation:"Because AVL balance factors only ever take values `-1, 0, +1` (plus temporary `+-2` before rotation), 2 bits suffice—though storing `int height` is far simpler and less bug-prone in C."},{id:13,question:"What is the tight mathematical upper bound on the height `h` of an AVL tree containing `N` nodes?",options:["`h < 1.44 * log2(N + 2) - 0.328` (strictly `O(log N)`)","`h <= N` (linear in `N`)","`h = sqrt(N)`","`h <= 2^N`"],answer:"`h < 1.44 * log2(N + 2) - 0.328` (strictly `O(log N)`)",explanation:"Because the minimum number of nodes in an AVL tree of height `h` grows like Fibonacci numbers `N(h) = N(h-1) + N(h-2) + 1`, height is bounded by `~1.44 log2(N)`."},{id:14,question:"In Project 15 (`check_balance` — checking if an arbitrary Binary Tree is height-balanced in `O(N)` time), why does a bottom-up postorder helper return `-1` instead of calling `get_height()` at every node?",options:["Returning `-1` bubbles an imbalance signal upward in a single `O(N)` postorder pass, whereas calling `get_height()` top-down at every node takes `O(N^2)` on skewed trees","Returning `-1` frees all unbalanced nodes automatically","Because `get_height()` cannot measure right subtrees","Because `-1` means the tree is a complete binary tree"],answer:"Returning `-1` bubbles an imbalance signal upward in a single `O(N)` postorder pass, whereas calling `get_height()` top-down at every node takes `O(N^2)` on skewed trees",explanation:"Bottom-up postorder computes height and checks `|lh - rh| <= 1` in the same recursion frame, visiting each node only once."},{id:15,question:"In `insert_avl(node, key)`, what happens if `key == node->key` (a duplicate key) is encountered?",options:["It returns `node` immediately without allocating a new node or triggering rotations","It inserts the duplicate into `node->left` and corrupts `node->height`","It triggers a Double LR rotation","It frees `node` and returns `NULL`"],answer:"It returns `node` immediately without allocating a new node or triggering rotations",explanation:"Standard BST/AVL sets disallow duplicate keys; returning `node` directly leaves all subtree heights and balance factors untouched."},{id:16,question:"In `answer22.c` (AVL Deletion), after deleting a leaf or 1-child node when `root` becomes `NULL`, what guard MUST appear before `root->height = 1 + max(...)`?",options:["`if (!root) return root;` so we never dereference `NULL` when computing `root->height`","`free(root);` a second time","`root->height = -999;`","`left_rotate(root);`"],answer:"`if (!root) return root;` so we never dereference `NULL` when computing `root->height`",explanation:"When a leaf is deleted, `root` becomes `NULL`. Checking `if (!root) return root;` immediately prevents a `SIGSEGV` when updating `root->height`."},{id:17,question:"In `answer22.c`, why should `delete_avl()` ALSO compute `get_balance(root)` and apply LL/RR/LR/RL rotations right after updating `root->height`?",options:["Updating `root->height` alone does not restore `|BF| <= 1`; removing a node can shrink one subtree by 1 and violate the AVL invariant at ancestors","Because `delete_avl()` only deletes from the left subtree","Because `height` is ignored during searches","To convert the tree into a threaded binary tree"],answer:"Updating `root->height` alone does not restore `|BF| <= 1`; removing a node can shrink one subtree by 1 and violate the AVL invariant at ancestors",explanation:"Deleting from the shorter subtree can raise `|BF|` to `2`. Re-balancing with `left_rotate` / `right_rotate` based on child balance factors (`get_balance(root->left) >= 0`, etc.) restores `O(log N)` height."},{id:18,question:"During AVL deletion, when `get_balance(root) > 1` (left-heavy) and `get_balance(root->left) == 0`, which rotation case applies?",options:["LL Case (`right_rotate(root)`), because `get_balance(root->left) >= 0` uses a single right rotation","LR Case (`left_rotate` on left child, then `right_rotate` on root)","RR Case (`left_rotate(root)`)","No rotation is needed when the child's BF is `0`"],answer:"LL Case (`right_rotate(root)`), because `get_balance(root->left) >= 0` uses a single right rotation",explanation:"Notice the critical `>= 0` (not `> 0`) condition in AVL deletion: when the left child has `BF == 0`, a single `right_rotate(root)` reduces height cleanly and leaves the tree balanced."},{id:19,question:"In Project 10 (Validate BST), why is simply checking `node->left->data < node->data && node->data < node->right->data` at every node INCORRECT?",options:["It fails to detect a deeper descendant violating an ancestor's bound (e.g., `25` placed in the right subtree of `15` when both sit inside the left subtree of `20`)","It runs in `O(N^2)` time","It fails when the root has two children","It requires `node->height` to be cached"],answer:"It fails to detect a deeper descendant violating an ancestor's bound (e.g., `25` placed in the right subtree of `15` when both sit inside the left subtree of `20`)",explanation:"Every node must lie strictly within the global `(min_val, max_val)` range inherited from all ancestors above it."},{id:20,question:"In Project 12 vs Project 13, why is Lowest Common Ancestor (LCA) faster in a balanced BST/AVL tree (`O(log N)`) than in a General Binary Tree (`O(N)`)?",options:["Key ordering lets a BST/AVL tree take a single downward path to the split point (`p < root->key && q > root->key`), whereas a general binary tree must search both left and right subtrees","A general binary tree has no root pointer","BST LCA uses a BFS queue of size `N`","AVL rotations automatically merge `p` and `q` into one node"],answer:"Key ordering lets a BST/AVL tree take a single downward path to the split point (`p < root->key && q > root->key`), whereas a general binary tree must search both left and right subtrees",explanation:"In an AVL/BST, you never backtrack or explore the other branch once you know both targets lie on the same side."},{id:21,question:"In Project 25 (Morris Inorder Traversal), how does it achieve `O(1)` auxiliary space without recursion or an explicit stack?",options:["It temporarily threads the rightmost node of each left subtree (`pred->right = curr`) to return back up after visiting the left subtree, then restores `pred->right = NULL`","It stores all `N` keys in a global static array","It overwrites `node->height` with parent addresses","It deletes each node as soon as it is printed"],answer:"It temporarily threads the rightmost node of each left subtree (`pred->right = curr`) to return back up after visiting the left subtree, then restores `pred->right = NULL`",explanation:"Every edge is traversed at most 3 times (`O(N)` time), and because threads reuse existing `NULL` right pointers, extra space is strictly `O(1)`."},{id:22,question:"What happens if you pass a binary tree with `100,000` sorted ascending integers (`1, 2, ..., 100000`) into an un-balanced BST vs an AVL Tree with cached `node->height`?",options:["Unbalanced BST degenerates into a height-100,000 linked chain risking stack overflow and `O(N)` search; AVL keeps height `<= 17` and `O(log N)` search","Both trees stay at height `17` automatically","AVL refuses sorted input","Unbalanced BST uses less time per lookup than AVL"],answer:"Unbalanced BST degenerates into a height-100,000 linked chain risking stack overflow and `O(N)` search; AVL keeps height `<= 17` and `O(log N)` search",explanation:"Sorted insertion is the worst case for a plain BST (`h = N`), whereas AVL RR-rotations keep height strictly logarithmic (`1.44 * log2(100002) < 24`, typically ~17)."},{id:23,question:"When freeing an entire AVL tree in C via `free_avl_tree(AVLNode **root_ref)`, which traversal order MUST be used?",options:["Postorder (`left`, then `right`, then `free(*root_ref)` and `*root_ref = NULL`), so children are freed before the parent pointer holding them is destroyed","Preorder (`free(*root_ref)` first, then recurse on `(*root_ref)->left`)","Inorder (`left`, then `free(*root_ref)`, then `(*root_ref)->right`)","Only `free(*root_ref)` is needed because `free()` recursively frees child pointers"],answer:"Postorder (`left`, then `right`, then `free(*root_ref)` and `*root_ref = NULL`), so children are freed before the parent pointer holding them is destroyed",explanation:"Freeing the parent before reading its `left` or `right` pointers is a Use-After-Free bug. Postorder guarantees children are deallocated before the parent."},{id:24,question:"In the Barrackpore Lab benchmark (`ClassroomLabDialogueSukantaSirDemo.c`), as `N` grows from `15` to `2,047` sorted insertions, what happens to the ratio `(Naive Height Visits) / (Cached Height Reads)`?",options:["It grows rapidly (`2.0x` at `N=15` -> `51.4x` at `N=1023` -> `93.3x` at `N=2047`) because `O(N^2)` outgrows `O(N log N)` linearly with `N / log N`","It stays constant at `2.0x` for all `N`","It shrinks toward `1.0x` as `N` grows larger","Cached reads become slower than naive visits past `N=1000`"],answer:"It grows rapidly (`2.0x` at `N=15` -> `51.4x` at `N=1023` -> `93.3x` at `N=2047`) because `O(N^2)` outgrows `O(N log N)` linearly with `N / log N`",explanation:"Dividing `O(N^2)` by `O(N log N)` gives `O(N / log N)` slowdown—every doubling of `N` nearly doubles how much slower naive recalculation runs."},{id:25,question:"What is the key engineering takeaway from Sukanta Sir's Barrackpore Lab on AVL Height Tracking?",options:["Storing `int height` inside each `AVLNode` is a classic space-time tradeoff: 4 bytes of per-node state unlocks `O(1)` balance checks, provided rotations always update the child's height before the parent's","Never store extra fields in tree structs; always recompute height recursively from leaves","Skip `NULL` checks on `node->left` and `node->right` to keep `get_balance()` fast","Only update `root->height` at the very top of the tree after all insertions finish"],answer:"Storing `int height` inside each `AVLNode` is a classic space-time tradeoff: 4 bytes of per-node state unlocks `O(1)` balance checks, provided rotations always update the child's height before the parent's",explanation:"Caching `height` locally, keeping `NULL` conventions consistent, updating child before parent on rotation, and freeing postorder are the four pillars of industrial AVL trees in C."},{id:26,question:"In the C macro `#define MAX(a, b) ((a) > (b) ? (a) : (b))`, why can writing `MAX(height(n->left), height(n->right))` cause DOUBLE evaluation bugs if passed an expression with side effects (or extra calls to `height`)?",options:["The C preprocessor substitutes arguments textually twice, evaluating the winning expression twice; an `static inline int max_int(int a, int b)` helper evaluates arguments strictly once","Macros cannot return integers in C99","`>` triggers a segmentation fault inside `#define`","Macros always allocate heap memory on each call"],answer:"The C preprocessor substitutes arguments textually twice, evaluating the winning expression twice; an `static inline int max_int(int a, int b)` helper evaluates arguments strictly once",explanation:"Even for pure functions `height(x)`, macro expansion calls the winning side twice (compounding dramatically if ever paired with a recursive `height`), whereas `static inline int max_int(int a, int b)` is type-safe and evaluates once."},{id:27,question:"In Project 20 (`sortedArrayToAVL`), given a sorted array `arr[0..N-1]`, how can you build a valid minimal-height AVL tree in O(N) time WITHOUT performing ANY rotations?",options:["Pick `mid = (low + high) / 2` as root recursively for left `[low..mid-1]` and right `[mid+1..high]`, setting `node->height = 1 + max(h(left), h(right))` bottom-up","Insert `arr[0]` to `arr[N-1]` linearly so AVL does N rotations","Shuffle the array randomly before calling `insert_avl`","Build a linked list and call `right_rotate` once at the end"],answer:"Pick `mid = (low + high) / 2` as root recursively for left `[low..mid-1]` and right `[mid+1..high]`, setting `node->height = 1 + max(h(left), h(right))` bottom-up",explanation:"Halving at `mid` guarantees the left and right subtree sizes differ by at most 1 everywhere, which guarantees `|BF| <= 1` at every node in O(N) total time with zero rotations."},{id:28,question:"Suppose after deleting a node in `answer22.c`, `get_balance(root) < -1` (right-heavy). How do you choose between RR Single Left Rotation and RL Double Rotation?",options:["If `get_balance(root->right) <= 0` perform RR (Single Left Rotation); if `get_balance(root->right) > 0` perform RL (Right Rotate child, then Left Rotate root)","Always perform LL rotation whenever `get_balance(root) < -1`","If `get_balance(root->right) < 0` perform RL; otherwise perform LR","Wait until the next insertion to rebalance"],answer:"If `get_balance(root->right) <= 0` perform RR (Single Left Rotation); if `get_balance(root->right) > 0` perform RL (Right Rotate child, then Left Rotate root)",explanation:"The `== 0` tie goes to the single rotation (RR when right-heavy, LL when left-heavy) because a single rotation cleanly restores `|BF| <= 1` with half the pointer swaps."},{id:29,question:"In Project 17 (k-th Smallest Element in a BST), how do you find the k-th smallest key in O(k + h) average time using standard Inorder traversal (or O(h) with order-statistic augmentation)?",options:["Perform iterative/recursive Inorder traversal with a counter decremented on each visit until reaching 0 (early exit without visiting all N nodes)","Perform Postorder traversal and sort an auxiliary array","Always check `root->left->data` K times","Compute level-order BFS and take the K-th queued element"],answer:"Perform iterative/recursive Inorder traversal with a counter decremented on each visit until reaching 0 (early exit without visiting all N nodes)",explanation:"Standard Inorder visits keys in ascending sorted order, so stopping at the K-th visit avoids touching the remaining `N - K` nodes; caching `leftSubtreeSize` inside nodes drops it further to O(h)."},{id:30,question:"When checking `malloc` return values in `create_avl_node(int key)` in production C lab code, what should happen if `malloc` returns `NULL`?",options:["Guard with `if (!node)` (log to `stderr` and handle/exit cleanly) before dereferencing `node->key = key` to avoid an immediate NULL-pointer dereference crash","Proceed directly to set `node->height = 1` because `calloc` fixes it","Ignore NULL because AVL trees never run out of memory","Cast `malloc` result to `(void)` without assigning"],answer:"Guard with `if (!node)` (log to `stderr` and handle/exit cleanly) before dereferencing `node->key = key` to avoid an immediate NULL-pointer dereference crash",explanation:"Checking heap allocation failure before writing struct fields is fundamental defensive C programming across all 25 practical lab projects."}],Ae=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: Binary Trees, BST & AVL Self-Balancing Trees (002_001)\r
Topic 6: Classroom Lab Dialogue — AVL Height Tracking (node->height) vs\r
         Dynamic Recursive Height Recalculation Overhead & 25-Project Lab Guide\r
Mentor: Sukanta Hui (Barrackpore, West Bengal)\r
================================================================================\r
\r
1. THE CORE LAB QUESTION: WHY CACHE \`int height\` INSIDE EVERY \`AVLNode\`?\r
--------------------------------------------------------------------------------\r
During AVL insertion or deletion, as recursion unwinds from the leaf back up to\r
the root, every ancestor node checks its Balance Factor (BF):\r
\r
    BF(node) = height(node->left) - height(node->right)\r
\r
If |BF(node)| > 1, we trigger LL, RR, LR, or RL rotations.\r
\r
Compare the two ways to implement \`height(node)\`:\r
\r
  APPROACH A: CACHED \`node->height\` (Standard Industrial AVL)\r
  -----------------------------------------------------------\r
    typedef struct AVLNode {\r
        int key;\r
        int height;          /* Cached subtree height! */\r
        struct AVLNode *left;\r
        struct AVLNode *right;\r
    } AVLNode;\r
\r
    int height(AVLNode *n) { return n ? n->height : 0; }      /* O(1)! */\r
    int get_balance(AVLNode *n) {\r
        return n ? height(n->left) - height(n->right) : 0;    /* O(1)! */\r
    }\r
\r
  APPROACH B: NAIVE DYNAMIC HEIGHT RECALCULATION (No \`height\` field)\r
  ------------------------------------------------------------------\r
    int recalc_height(AVLNode *n) {\r
        if (!n) return 0;\r
        int lh = recalc_height(n->left);\r
        int rh = recalc_height(n->right);\r
        return 1 + (lh > rh ? lh : rh);   /* Visits EVERY node in subtree! */\r
    }\r
\r
    int get_balance(AVLNode *n) {\r
        return n ? recalc_height(n->left) - recalc_height(n->right) : 0;\r
    }\r
\r
2. WHY NAIVE \`recalc_height()\` DESTROYS AVL PERFORMANCE\r
--------------------------------------------------------------------------------\r
Suppose an AVL tree already holds N = 1,023 nodes (height h = 10):\r
  - At the bottom leaf:      recalc_height() visits ~1 node.\r
  - At halfway up (h = 5):   recalc_height() visits ~31 nodes.\r
  - Near the root (h = 10):  recalc_height() visits ALL 1,023 nodes!\r
\r
Wait: Summing the geometric series along the root-to-leaf path for ONE insert:\r
    1 + 3 + 7 + 15 + ... + N  ~=  2 * N  =  O(N) per single insertion!\r
\r
And if you insert N keys sequentially into an initially empty tree:\r
    Total work (Cached) = Sum_{k=1..N} O(log k) = O(N log N)\r
    Total work (Naive)  = Sum_{k=1..N} O(k)     = O(N^2)   <-- QUADRATIC!\r
\r
Empirical Barrackpore Lab Benchmark (Sequential Sorted Inserts 1..N):\r
    N =    15 -> Cached reads:    224 | Naive visits:       454 ( 2.0x slower)\r
    N =    63 -> Cached reads:  1,488 | Naive visits:     8,070 ( 5.4x slower)\r
    N =   255 -> Cached reads:  8,128 | Naive visits:   131,078 (16.1x slower)\r
    N = 1,023 -> Cached reads: 40,880 | Naive visits: 2,099,206 (51.4x slower)\r
    N = 2,047 -> Cached reads: 90,024 | Naive visits: 8,394,758 (93.3x slower)\r
\r
Adding just 4 bytes (\`int height\`) per node turns an O(N^2) disaster back into\r
a guaranteed O(N log N) build and O(log N) per insertion/deletion!\r
\r
3. THE STRICT ROTATION HEIGHT-UPDATE ORDER (CHILD BEFORE PARENT!)\r
--------------------------------------------------------------------------------\r
During \`right_rotate(y)\` (LL fix):\r
\r
         y                         x\r
        / \\                       / \\\r
       x   T3    ---------->    T1   y\r
      / \\                           / \\\r
     T1  T2                        T2  T3\r
\r
Notice that \`y\` drops BELOW \`x\`! Therefore \`x->height\` depends on the NEW\r
\`y->height\`. You MUST update \`y->height\` FIRST, then \`x->height\`:\r
\r
    x->right = y;\r
    y->left  = T2;\r
    y->height = 1 + max(height(y->left), height(y->right));  /* 1st: child y */\r
    x->height = 1 + max(height(x->left), height(x->right));  /* 2nd: parent x */\r
\r
Symmetrically, in \`left_rotate(x)\` (RR fix):\r
    x->height = 1 + max(height(x->left), height(x->right));  /* 1st: child x */\r
    y->height = 1 + max(height(y->left), height(y->right));  /* 2nd: parent y */\r
\r
TRAP: Updating \`x->height\` before \`y->height\` in \`right_rotate(y)\` reads the\r
STALE height of \`y\`, silently corrupting every ancestor's Balance Factor!\r
\r
4. HEIGHT CONVENTIONS & STRUCT PADDING ON 64-BIT SYSTEMS\r
--------------------------------------------------------------------------------\r
Two valid conventions exist for \`height(NULL)\`:\r
  1. Node-Count Height (used in Projects 3, 21, 22):\r
       NULL -> 0,  Leaf -> 1,  BF = height(L) - height(R)\r
  2. Edge-Count Height (used in Topic 0/3 theory):\r
       NULL -> -1, Leaf -> 0,  BF = height(L) - height(R)\r
Both produce the EXACT SAME Balance Factor, as long as you NEVER mix them!\r
\r
Struct Alignment (64-bit LP64, 8-byte pointers, 4-byte ints):\r
  GOOD (24 bytes, 0 padding):  struct AVLNode { int key; int height; AVLNode *l, *r; };\r
  BAD  (32 bytes, 8B wasted):  struct AVLNode { int key; AVLNode *l, *r; int height; };\r
Rule: Group \`int\` fields adjacent to each other so two 4-byte ints pack into\r
one 8-byte word without compiler padding holes.\r
\r
Alternative Compression:\r
  Instead of 4-byte \`int height\`, ultra-compact AVL trees (like Linux/embedded\r
  variants) store only a 2-bit Balance Factor \`bf in {-1, 0, +1}\` inside pointer\r
  alignment bits or a \`signed char bf\` (1 byte), trading slightly trickier BF\r
  update rules for zero height storage.\r
\r
5. ESSENTIAL 25-PROJECT TREE, BST & AVL SAFETY CHECKLIST\r
--------------------------------------------------------------------------------\r
[1] Recursive Base Case: Always check \`if (root == NULL)\` BEFORE \`root->left\`.\r
[2] Valid BST (Project 10): Enforce global \`(min < node->data < max)\` range\r
    bounds down the tree—checking only immediate \`left\`/\`right\` children FAILS!\r
[3] BST 3-Case Deletion (Project 11):\r
    - 0 children: free node, return NULL.\r
    - 1 child   : save non-null child, free node, return child.\r
    - 2 children: find inorder successor (\`min_value_node(root->right)\`), copy\r
                  key, recursively delete successor from \`root->right\`.\r
[4] Height-Balanced Check (Project 15): Use bottom-up postorder returning \`-1\`\r
    as an early-abort sentinel (\`O(N)\`), NEVER naive top-down height calls (\`O(N^2)\`).\r
[5] AVL Insert vs Delete Rotations (Projects 21 & 22):\r
    - AVL Insert needs AT MOST 1 single (LL/RR) or 1 double (LR/RL) rotation.\r
    - AVL Delete may cascade rotations all the way up to the root (\`O(log N)\`).\r
    - Always update \`root->height\` AND re-balance before returning in \`delete_avl\`.\r
[6] Heap Teardown: Free every node in postorder (\`free_tree(&root)\`) and set\r
    \`*root_ref = NULL\` so Valgrind / ASan reports 0 bytes leaked.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,F=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 6: Classroom Lab Dialogue — AVL Height Caching vs Dynamic Recalculation\r
 * Module: Binary Trees, BST & AVL Self-Balancing Trees\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
/* Optimal field ordering on 64-bit LP64: 4 + 4 + 8 + 8 = 24 bytes (zero padding!) */\r
typedef struct AVLNode {\r
    int key;\r
    int height;\r
    struct AVLNode *left;\r
    struct AVLNode *right;\r
} AVLNode;\r
\r
/* Global operation counters for empirical complexity comparison */\r
static long long g_cached_reads = 0;\r
static long long g_naive_visits = 0;\r
\r
static int max_int(int a, int b) {\r
    return (a > b) ? a : b;\r
}\r
\r
static AVLNode *create_node(int key) {\r
    AVLNode *node = (AVLNode *)malloc(sizeof(*node));\r
    if (!node) {\r
        fprintf(stderr, "Memory allocation failed for key %d\\n", key);\r
        exit(EXIT_FAILURE);\r
    }\r
    node->key = key;\r
    node->height = 1; /* Convention: NULL height = 0, Leaf height = 1 */\r
    node->left = NULL;\r
    node->right = NULL;\r
    return node;\r
}\r
\r
/* -------------------------------------------------------------------------\r
 * Approach 1: O(1) Cached Height Lookup\r
 * ------------------------------------------------------------------------- */\r
static int cached_height(const AVLNode *node) {\r
    g_cached_reads++;\r
    return node ? node->height : 0;\r
}\r
\r
static int cached_balance_factor(const AVLNode *node) {\r
    if (!node) return 0;\r
    return cached_height(node->left) - cached_height(node->right);\r
}\r
\r
/* -------------------------------------------------------------------------\r
 * Approach 2: Naive O(N) Recursive Height Recalculation (No height cache)\r
 * ------------------------------------------------------------------------- */\r
static int naive_recalc_height(const AVLNode *node) {\r
    int lh, rh;\r
    g_naive_visits++;\r
    if (!node) return 0;\r
    lh = naive_recalc_height(node->left);\r
    rh = naive_recalc_height(node->right);\r
    return 1 + max_int(lh, rh);\r
}\r
\r
static int naive_balance_factor(const AVLNode *node) {\r
    if (!node) return 0;\r
    return naive_recalc_height(node->left) - naive_recalc_height(node->right);\r
}\r
\r
/* -------------------------------------------------------------------------\r
 * AVL Rotations — Notice the strict child-before-parent height update order!\r
 * ------------------------------------------------------------------------- */\r
static AVLNode *right_rotate(AVLNode *y) {\r
    AVLNode *x = y->left;\r
    AVLNode *t2 = x->right;\r
\r
    x->right = y;\r
    y->left = t2;\r
\r
    /* y is now a child of x: MUST update y->height BEFORE x->height */\r
    y->height = 1 + max_int(cached_height(y->left), cached_height(y->right));\r
    x->height = 1 + max_int(cached_height(x->left), cached_height(x->right));\r
    return x;\r
}\r
\r
static AVLNode *left_rotate(AVLNode *x) {\r
    AVLNode *y = x->right;\r
    AVLNode *t2 = y->left;\r
\r
    y->left = x;\r
    x->right = t2;\r
\r
    /* x is now a child of y: MUST update x->height BEFORE y->height */\r
    x->height = 1 + max_int(cached_height(x->left), cached_height(x->right));\r
    y->height = 1 + max_int(cached_height(y->left), cached_height(y->right));\r
    return y;\r
}\r
\r
/* Standard Cached-Height AVL Insertion: O(log N) */\r
static AVLNode *insert_avl_cached(AVLNode *node, int key) {\r
    int bf;\r
    if (!node) return create_node(key);\r
\r
    if (key < node->key) {\r
        node->left = insert_avl_cached(node->left, key);\r
    } else if (key > node->key) {\r
        node->right = insert_avl_cached(node->right, key);\r
    } else {\r
        return node; /* Duplicate keys ignored */\r
    }\r
\r
    node->height = 1 + max_int(cached_height(node->left), cached_height(node->right));\r
    bf = cached_balance_factor(node);\r
\r
    /* LL Case */\r
    if (bf > 1 && key < node->left->key) {\r
        return right_rotate(node);\r
    }\r
    /* RR Case */\r
    if (bf < -1 && key > node->right->key) {\r
        return left_rotate(node);\r
    }\r
    /* LR Case */\r
    if (bf > 1 && key > node->left->key) {\r
        node->left = left_rotate(node->left);\r
        return right_rotate(node);\r
    }\r
    /* RL Case */\r
    if (bf < -1 && key < node->right->key) {\r
        node->right = right_rotate(node->right);\r
        return left_rotate(node);\r
    }\r
    return node;\r
}\r
\r
/* Naive-Height AVL Insertion: simulates calling naive_balance_factor() */\r
static AVLNode *insert_avl_naive(AVLNode *node, int key) {\r
    int bf;\r
    if (!node) return create_node(key);\r
\r
    if (key < node->key) {\r
        node->left = insert_avl_naive(node->left, key);\r
    } else if (key > node->key) {\r
        node->right = insert_avl_naive(node->right, key);\r
    } else {\r
        return node;\r
    }\r
\r
    /* Recomputes heights recursively from scratch at EVERY ancestor! */\r
    bf = naive_balance_factor(node);\r
\r
    if (bf > 1 && key < node->left->key) {\r
        return right_rotate(node);\r
    }\r
    if (bf < -1 && key > node->right->key) {\r
        return left_rotate(node);\r
    }\r
    if (bf > 1 && key > node->left->key) {\r
        node->left = left_rotate(node->left);\r
        return right_rotate(node);\r
    }\r
    if (bf < -1 && key < node->right->key) {\r
        node->right = right_rotate(node->right);\r
        return left_rotate(node);\r
    }\r
    return node;\r
}\r
\r
/* Verify AVL invariant and cached height accuracy */\r
static int verify_avl_tree(const AVLNode *node, int *ok) {\r
    int lh, rh, bf;\r
    if (!node) return 0;\r
    lh = verify_avl_tree(node->left, ok);\r
    rh = verify_avl_tree(node->right, ok);\r
    bf = lh - rh;\r
    if (bf < -1 || bf > 1 || node->height != 1 + max_int(lh, rh)) {\r
        *ok = 0;\r
    }\r
    return 1 + max_int(lh, rh);\r
}\r
\r
static void free_avl_tree(AVLNode **root_ref) {\r
    if (!root_ref || !(*root_ref)) return;\r
    free_avl_tree(&((*root_ref)->left));\r
    free_avl_tree(&((*root_ref)->right));\r
    free(*root_ref);\r
    *root_ref = NULL;\r
}\r
\r
static void run_benchmark(int n) {\r
    AVLNode *cached_root = NULL;\r
    AVLNode *naive_root = NULL;\r
    int i;\r
    int ok = 1;\r
    long long cached_ops, naive_ops;\r
    double ratio;\r
\r
    g_cached_reads = 0;\r
    for (i = 1; i <= n; i++) {\r
        cached_root = insert_avl_cached(cached_root, i);\r
    }\r
    cached_ops = g_cached_reads;\r
    verify_avl_tree(cached_root, &ok);\r
\r
    g_naive_visits = 0;\r
    for (i = 1; i <= n; i++) {\r
        naive_root = insert_avl_naive(naive_root, i);\r
    }\r
    naive_ops = g_naive_visits;\r
\r
    ratio = (cached_ops > 0) ? ((double)naive_ops / (double)cached_ops) : 0.0;\r
\r
    printf("N = %4d | Tree Height = %2d | Cached O(1) Reads = %7lld | Naive O(N) Visits = %10lld | Slowdown = %6.1fx | AVL Valid: %s\\n",\r
           n,\r
           cached_root ? cached_root->height : 0,\r
           cached_ops,\r
           naive_ops,\r
           ratio,\r
           ok ? "YES" : "NO");\r
\r
    free_avl_tree(&cached_root);\r
    free_avl_tree(&naive_root);\r
}\r
\r
int main(void) {\r
    int sizes[] = {15, 63, 255, 1023, 2047};\r
    int count = (int)(sizeof(sizes) / sizeof(sizes[0]));\r
    int i;\r
\r
    printf("=============================================================================================================\\n");\r
    printf("   CODER & ACCOTAX (BARRACKPORE LAB) - AVL CACHED node->height vs NAIVE RECURSIVE RECALCULATION BENCHMARK    \\n");\r
    printf("   Mentor: Sukanta Hui | Struct AVLNode Size = %u bytes\\n", (unsigned)sizeof(AVLNode));\r
    printf("=============================================================================================================\\n\\n");\r
\r
    for (i = 0; i < count; i++) {\r
        run_benchmark(sizes[i]);\r
    }\r
\r
    printf("\\nKey Observation:\\n");\r
    printf("  - Cached node->height keeps every insert O(log N) -> N inserts take O(N log N) total work.\\n");\r
    printf("  - Naive recursive height recalculation turns every insert into O(N) -> N inserts explode to O(N^2)!\\n");\r
    printf("  - All heap memory cleanly deallocated via free_avl_tree(&root).\\n");\r
\r
    return 0;\r
}\r
`,N=n=>n?n.height:0,H=n=>n?N(n.left)-N(n.right):0,R=n=>n?1+R(n.left)+R(n.right):1,I=(n,l)=>{const r=n.left,u=r.right,d={...n,left:u,height:1+Math.max(N(u),N(n.right))},o={...r,right:d,height:1+Math.max(N(r.left),d.height)};return l.push(`RightRotate(${n.key}): updated child ${d.key}->height=${d.height} BEFORE parent ${o.key}->height=${o.height}`),o},O=(n,l)=>{const r=n.right,u=r.left,d={...n,right:u,height:1+Math.max(N(n.left),N(u))},o={...r,left:d,height:1+Math.max(d.height,N(r.right))};return l.push(`LeftRotate(${n.key}): updated child ${d.key}->height=${d.height} BEFORE parent ${o.key}->height=${o.height}`),o},D=(n,l)=>{const r={cachedReads:0,naiveVisits:0,rotations:[],duplicate:!1,lastKey:l},u=o=>{if(!o)return{key:l,height:1,left:null,right:null};let p=o.left,x=o.right;if(l<o.key)p=u(o.left);else if(l>o.key)x=u(o.right);else return r.duplicate=!0,o;r.cachedReads+=4,r.naiveVisits+=R(p)+R(x);const a={...o,left:p,right:x,height:1+Math.max(N(p),N(x))},s=H(a);if(s>1&&l<a.left.key)return r.rotations.push(`LL imbalance at ${a.key} (BF=${s})`),I(a,r.rotations);if(s<-1&&l>a.right.key)return r.rotations.push(`RR imbalance at ${a.key} (BF=${s})`),O(a,r.rotations);if(s>1&&l>a.left.key){r.rotations.push(`LR imbalance at ${a.key} (BF=${s})`);const f={...a,left:O(a.left,r.rotations)};return I(f,r.rotations)}if(s<-1&&l<a.right.key){r.rotations.push(`RL imbalance at ${a.key} (BF=${s})`);const f={...a,right:I(a.right,r.rotations)};return O(f,r.rotations)}return a};return{nextRoot:u(n),stats:r}},je=n=>{const l=[],r=[];let u=0;const d=(s,f)=>{if(!s)return null;const B=d(s.left,f+1),L=u++,m=42+f*64,y={key:s.key,height:s.height,bf:H(s),xIndex:L,y:m};l.push(y);const T=d(s.right,f+1);return B&&r.push({from:y,to:B}),T&&r.push({from:y,to:T}),y};d(n,0);const o=Math.max(l.length,1),p=Math.max(540,o*68),a=l.reduce((s,f)=>Math.max(s,f.y),42)+46;return l.forEach(s=>{s.x=(s.xIndex+.5)/o*(p-40)+20}),{nodes:l,edges:r,width:p,height:a}},V=[{n:15,h:4,cached:224,naive:454,ratio:"2.0x"},{n:63,h:6,cached:1488,naive:8070,ratio:"5.4x"},{n:255,h:8,cached:8128,naive:131078,ratio:"16.1x"},{n:1023,h:10,cached:40880,naive:2099206,ratio:"51.4x"},{n:2047,h:11,cached:90024,naive:8394758,ratio:"93.3x"}];function qe(){const[n,l]=g.useState(null),[r,u]=g.useState(!0),d=g.useRef([]),[o,p]=g.useState(null),[x,a]=g.useState([]),[s,f]=g.useState(0),[B,L]=g.useState(0),[m,y]=g.useState(null),[T,C]=g.useState(""),[E,z]=g.useState(1023);g.useEffect(()=>{const t=Object.assign({"./topic10_files/answers/answer1.c":Z,"./topic10_files/answers/answer10.c":X,"./topic10_files/answers/answer11.c":J,"./topic10_files/answers/answer12.c":ee,"./topic10_files/answers/answer13.c":te,"./topic10_files/answers/answer14.c":re,"./topic10_files/answers/answer15.c":ne,"./topic10_files/answers/answer16.c":oe,"./topic10_files/answers/answer17.c":ie,"./topic10_files/answers/answer18.c":ae,"./topic10_files/answers/answer19.c":se,"./topic10_files/answers/answer2.c":le,"./topic10_files/answers/answer20.c":de,"./topic10_files/answers/answer21.c":ce,"./topic10_files/answers/answer22.c":he,"./topic10_files/answers/answer23.c":ge,"./topic10_files/answers/answer24.c":ue,"./topic10_files/answers/answer25.c":fe,"./topic10_files/answers/answer3.c":me,"./topic10_files/answers/answer4.c":pe,"./topic10_files/answers/answer5.c":Ne,"./topic10_files/answers/answer6.c":ye,"./topic10_files/answers/answer7.c":xe,"./topic10_files/answers/answer8.c":be,"./topic10_files/answers/answer9.c":Le}),i={};Object.keys(t).forEach(h=>{const k=h.split("/").pop();i[k]=t[h]});const c=U.projects.map(h=>{const b=(h.answerFile||"").split("/").pop(),S=i[b];return S||console.warn(`⚠ Missing C answer file: ${b}`),{...h,answer:S||`// Source file "${b}" not found in answers folder`}});l({...U,projects:c})},[]),g.useEffect(()=>{v([10,20,30,40,50,60,70])},[]),g.useEffect(()=>{const t=new IntersectionObserver(i=>{i.forEach(c=>{c.isIntersecting&&c.target.classList.add("is-visible")})},{threshold:.08});return d.current.forEach(i=>{i&&t.observe(i)}),()=>t.disconnect()},[n]);const _=t=>{t&&!d.current.includes(t)&&d.current.push(t)},P=t=>{if(Number.isNaN(t))return;const{nextRoot:i,stats:c}=D(o,t);p(i),c.duplicate||a(h=>[...h,t]),f(h=>h+c.cachedReads),L(h=>h+c.naiveVisits),y(c)},v=t=>{let i=null,c=0,h=0,k=null;const b=[];t.forEach(S=>{const{nextRoot:K,stats:j}=D(i,S);i=K,j.duplicate||b.push(S),c+=j.cachedReads,h+=j.naiveVisits,k=j}),p(i),a(b),f(c),L(h),y(k)},M=t=>{t.preventDefault();const i=T.trim(),c=i!==""?parseInt(i,10):Math.floor(Math.random()*90+10);Number.isNaN(c)||(P(c),C(""))},q=()=>{p(null),a([]),f(0),L(0),y(null),C("")},w=g.useMemo(()=>je(o),[o]),A=V.find(t=>t.n===E)||V[3];return n?e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100",children:[e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl",children:"🌳"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-[11px] font-mono uppercase tracking-wider text-amber-300",children:"Topic 10 · Coder & AccoTax Barrackpore Lab"}),e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-cyan-300",children:["Barrackpore Lab Quick-Check: Caching"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"node->height"})," ","(O(1) BF Check) vs Recursive O(N) Height Recalculation"]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Before solving the 25 Trees, BST & AVL lab projects below, see why 4 extra bytes per"," ",e.jsx("code",{className:"font-mono text-slate-300",children:"AVLNode"})," ","prevent an O(N²) slowdown!"]})]})]}),e.jsx("button",{type:"button",onClick:()=>u(t=>!t),className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-500 transition cursor-pointer",children:r?"Hide Dialogue ▲":"Show Dialogue ▼"})]}),r&&e.jsxs("div",{className:"mt-5 pt-5 border-t border-slate-800 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{children:"Plain-English Analogy: Sticky-Note Height Tags on Library Shelves"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Imagine organizing a multi-floor library in Barrackpore. If every shelf carries a small"," ",e.jsx("strong",{className:"text-emerald-300",children:"sticky note showing how tall its sub-section is"})," ","(",e.jsx("code",{className:"font-mono text-cyan-300",children:"node->height"}),"), checking whether the left wing is taller than the right wing takes one instant glance—",e.jsx("strong",{children:"O(1)"}),"!"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Without that sticky note, every time you shelve one new book and walk back to the main lobby, you would have to walk down"," ",e.jsx("strong",{className:"text-rose-300",children:"every aisle of both wings all the way to the basement"})," ","just to measure the shelf heights again—turning a quick logarithmic task into an"," ",e.jsx("strong",{className:"text-rose-300",children:"O(N)"})," full-building march!"]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs space-y-2",children:[e.jsx("div",{className:"text-emerald-400",children:"// ✅ Cached node->height: O(1) BF Check"}),e.jsxs("div",{className:"text-emerald-200 leading-relaxed",children:["int h(AVLNode *n) ","{ return n ? n->height : 0; }",e.jsx("br",{}),"int bf(AVLNode *n) ","{ return h(n->left) - h(n->right); }"]}),e.jsx("div",{className:"text-rose-400 pt-1",children:"// ❌ Dynamic Recalc: O(N) per ancestor!"}),e.jsxs("div",{className:"text-slate-400 leading-relaxed",children:["int calcH(AVLNode *n) ","{ return n ? 1 + max(calcH(n->left), calcH(n->right)) : 0; }"]})]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"💬"}),e.jsx("span",{children:"Teacher's Desk: Sukanta Sir & Barrackpore Lab Classroom Dialogue"})]}),e.jsxs("div",{className:"space-y-2.5 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, in"," ",e.jsx("code",{className:"font-mono text-sky-300",children:"answer21.c"}),", why do we carry an extra"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"int height"})," ","inside every"," ",e.jsx("code",{className:"font-mono",children:"AVLNode"})," when Project 3 already taught us a recursive"," ",e.jsx("code",{className:"font-mono",children:"get_height()"})," function?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Think about what happens as recursion unwinds from a newly inserted leaf on a 1,000-node AVL tree! Calling recursive"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"get_height()"})," ","at every ancestor along the path visits"," ",e.jsx("code",{className:"font-mono",children:"1 + 3 + 7 + ... + 1000"})," ","nodes—that is"," ",e.jsx("strong",{className:"text-rose-300",children:"O(N)"})," work for a"," ",e.jsx("em",{children:"single"})," insert, and"," ",e.jsx("strong",{className:"text-rose-300",children:"O(N²)"})," to insert N keys!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“Whereas storing"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"node->height"})," ","costs only 4 bytes per node and lets"," ",e.jsx("code",{className:"font-mono",children:"get_balance(n)"})," read"," ",e.jsx("code",{className:"font-mono",children:"n->left->height - n->right->height"})," ","in strictly ",e.jsx("strong",{className:"text-emerald-300",children:"O(1)"})," time—so N insertions finish in"," ",e.jsx("strong",{className:"text-emerald-300",children:"O(N log N)"}),"!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Wait—when we rotate right around"," ",e.jsx("code",{className:"font-mono",children:"y"})," so"," ",e.jsx("code",{className:"font-mono",children:"x = y->left"})," becomes the new parent, what happens if I accidentally update"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"x->height"})," ","before"," ",e.jsx("code",{className:"font-mono",children:"y->height"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Classic bug, Abhronila! After"," ",e.jsx("code",{className:"font-mono",children:"x->right = y"}),","," ",e.jsx("code",{className:"font-mono",children:"y"})," is now a ",e.jsx("em",{children:"child"})," of"," ",e.jsx("code",{className:"font-mono",children:"x"}),". If you update"," ",e.jsx("code",{className:"font-mono",children:"x->height"})," first, it reads"," ",e.jsx("code",{className:"font-mono",children:"y"}),"'s stale pre-rotation height! Always update the lowered child (",e.jsx("code",{className:"font-mono text-emerald-300",children:"y->height"}),") BEFORE the risen parent (",e.jsx("code",{className:"font-mono text-emerald-300",children:"x->height"}),").”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Debangshu:"})," ",e.jsxs("em",{children:["“And what about"," ",e.jsx("code",{className:"font-mono",children:"height(NULL)"}),"? Project 3 & 21 use"," ",e.jsx("code",{className:"font-mono",children:"NULL = 0, leaf = 1"}),", while some textbooks use"," ",e.jsx("code",{className:"font-mono",children:"NULL = -1, leaf = 0"}),".”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Both give the exact same Balance Factor because the +1 offset cancels out in"," ",e.jsx("code",{className:"font-mono",children:"height(L) - height(R)"}),"—just never mix"," ",e.jsx("code",{className:"font-mono",children:"0"})," and"," ",e.jsx("code",{className:"font-mono",children:"-1"})," in the same codebase!”"]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-sky-500/30 rounded-xl p-4 sm:p-5 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm sm:text-base font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧪"}),e.jsx("span",{children:"AVL Height Cache vs Recursive Recalculation Cost Simulator"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Insert keys or trigger LL/RR/LR/RL rotations to compare exact O(1) cached height reads against naive recursive subtree visits."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-300",children:["Nodes: ",e.jsx("strong",{children:x.length})]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-300",children:["Height: ",e.jsx("strong",{children:N(o)})]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-emerald-500/30 text-emerald-300",children:["Cached Reads: ",e.jsx("strong",{children:s})]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-rose-500/30 text-rose-300",children:["Naive Visits: ",e.jsx("strong",{children:B})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("form",{onSubmit:M,className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:T,onChange:t=>C(t.target.value),placeholder:"Key (e.g. 25)",className:"w-32 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan-200 focus:outline-none focus:border-cyan-400"}),e.jsx("button",{type:"submit",className:"px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition cursor-pointer",children:"+ Insert Key"})]}),e.jsx("button",{type:"button",onClick:()=>v([10,20,30]),className:"px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-sky-300 transition cursor-pointer",children:"Preset: 10,20,30 (RR)"}),e.jsx("button",{type:"button",onClick:()=>v([30,10,20]),className:"px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-amber-300 transition cursor-pointer",children:"Preset: 30,10,20 (LR)"}),e.jsx("button",{type:"button",onClick:()=>v([10,20,30,40,50,60,70]),className:"px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-300 transition cursor-pointer",children:"Preset: 10..70 (7 Nodes)"}),e.jsx("button",{type:"button",onClick:()=>v([50,25,75,10,35,60,90,5,15,30,40]),className:"px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-indigo-300 transition cursor-pointer",children:"Preset: 11-Node AVL"}),e.jsx("button",{type:"button",onClick:q,className:"px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-slate-200 transition cursor-pointer",children:"Clear Tree"})]}),e.jsx("div",{className:"bg-slate-900/70 border border-slate-800 rounded-xl p-3 overflow-x-auto",children:w.nodes.length===0?e.jsx("div",{className:"h-36 flex items-center justify-center text-xs font-mono text-slate-500",children:"Tree is empty. Insert a key or choose a preset sequence above."}):e.jsxs("svg",{viewBox:`0 0 ${w.width} ${w.height}`,className:"w-full max-h-72 mx-auto",children:[w.edges.map((t,i)=>e.jsx("line",{x1:t.from.x,y1:t.from.y,x2:t.to.x,y2:t.to.y,stroke:"#334155",strokeWidth:"2"},i)),w.nodes.map(t=>{const i=m&&m.lastKey===t.key,c=t.bf===0?"#34d399":Math.abs(t.bf)===1?"#38bdf8":"#fb7185";return e.jsxs("g",{children:[e.jsx("circle",{cx:t.x,cy:t.y,r:"20",fill:i?"#083344":"#0f172a",stroke:i?"#22d3ee":c,strokeWidth:i?"2.5":"2"}),e.jsx("text",{x:t.x,y:t.y+4,textAnchor:"middle",fill:"#f8fafc",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:t.key}),e.jsxs("text",{x:t.x,y:t.y+32,textAnchor:"middle",fill:"#94a3b8",fontSize:"9.5",fontFamily:"monospace",children:["h:",t.height," bf:",t.bf]})]},t.key)})]})}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-1.5 font-mono",children:[e.jsx("div",{className:"text-cyan-300 font-bold",children:"Last Operation Trace:"}),m?m.duplicate?e.jsxs("div",{className:"text-amber-300",children:["Key ",m.lastKey," already exists → returned early (0 new nodes, heights preserved)."]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-slate-300",children:["Inserted"," ",e.jsx("span",{className:"text-cyan-300",children:m.lastKey})," ","→ Cached reads:"," ",e.jsx("span",{className:"text-emerald-300",children:m.cachedReads})," ","vs Naive recursive visits:"," ",e.jsx("span",{className:"text-rose-300",children:m.naiveVisits})]}),m.rotations.length>0?m.rotations.map((t,i)=>e.jsxs("div",{className:"text-amber-300",children:["↻ ",t]},i)):e.jsx("div",{className:"text-emerald-300",children:"✓ All ancestors stayed within |BF| <= 1 (no rotation needed)."})]}):e.jsx("div",{className:"text-slate-500",children:"No insertions recorded yet."})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-sky-300",children:"Scale-Up C Benchmark (Sorted 1..N)"}),e.jsx("div",{className:"flex gap-1",children:V.map(t=>e.jsx("button",{type:"button",onClick:()=>z(t.n),className:`px-1.5 py-0.5 rounded text-[10px] font-mono border cursor-pointer ${E===t.n?"bg-cyan-950 border-cyan-400 text-cyan-200":"bg-slate-950 border-slate-800 text-slate-400"}`,children:t.n},t.n))})]}),e.jsxs("div",{className:"font-mono text-[11px] space-y-1 text-slate-300",children:[e.jsxs("div",{children:["Tree Height:"," ",e.jsx("span",{className:"text-cyan-300",children:A.h})," ","| Slowdown:"," ",e.jsx("span",{className:"text-rose-300 font-bold",children:A.ratio})]}),e.jsxs("div",{className:"text-emerald-300",children:["Cached O(1) Reads: ",A.cached.toLocaleString()]}),e.jsxs("div",{className:"text-rose-300",children:["Naive O(N) Visits: ",A.naive.toLocaleString()]})]})]})]})]})]})]})}),e.jsx(W,{data:n}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-10",children:[e.jsxs("section",{ref:_,className:"reveal-section space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," AVL Height-Tracking Mechanics & Corner Cases"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5",children:[e.jsx("h3",{className:"text-base sm:text-lg font-bold text-emerald-400",children:"1. O(1) Cached Height & Bottom-Up Unwinding"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Every recursive frame in"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"insert_avl()"})," ","returns along a path of length"," ",e.jsx("code",{className:"font-mono",children:"h < 1.44 log2(N + 2)"}),". Because each node already caches"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"height"}),", recomputing"," ",e.jsx("code",{className:"font-mono",children:"1 + max(h(left), h(right))"})," ","and checking"," ",e.jsx("code",{className:"font-mono",children:"BF = h(left) - h(right)"})," ","touches only 2 child pointers in constant O(1) time."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5",children:[e.jsx("h3",{className:"text-base sm:text-lg font-bold text-rose-400",children:"2. Why Naive Dynamic Recalc Degrades to O(N²)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Calling recursive"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"calcHeight()"})," ","on an ancestor near the root traverses all"," ",e.jsx("code",{className:"font-mono",children:"N"})," nodes beneath it. Summing subtree sizes along the ancestor chain gives"," ",e.jsx("code",{className:"font-mono",children:"1 + 3 + 7 + ... + N = O(N)"})," ","per insertion—turning N sequential inserts into an"," ",e.jsx("strong",{className:"text-rose-300",children:"O(N²)"})," bottleneck."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5",children:[e.jsx("h3",{className:"text-base sm:text-lg font-bold text-amber-400",children:"3. Corner Case: Child Height Before Parent on Rotation"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["In"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"right_rotate(y)"}),","," ",e.jsx("code",{className:"font-mono",children:"y"})," drops below"," ",e.jsx("code",{className:"font-mono",children:"x"}),". Update"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"y->height"})," ","first, then"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"x->height"}),". Reversing those two lines reads"," ",e.jsx("code",{className:"font-mono",children:"y"}),"'s stale pre-rotation height and corrupts ancestor Balance Factors!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2.5",children:[e.jsx("h3",{className:"text-base sm:text-lg font-bold text-sky-400",children:"4. Corner Case: NULL Conventions & Struct Alignment"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Never mix"," ",e.jsx("code",{className:"font-mono",children:"height(NULL) = 0"})," (leaf = 1) with"," ",e.jsx("code",{className:"font-mono",children:"height(NULL) = -1"})," (leaf = 0). Group"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"int key; int height;"})," ","side-by-side before"," ",e.jsx("code",{className:"font-mono",children:"left/right"})," pointers so 64-bit LP64 compiles to 24 bytes with zero padding instead of 32 bytes."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-base sm:text-lg font-bold text-cyan-300 mb-4",children:"Complexity & Memory Tradeoff Summary"}),e.jsxs("table",{className:"w-full text-xs text-left border-collapse border border-slate-800 font-mono",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Strategy"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"BF Check"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Single Insert"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"N Inserts Total"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Extra Node State"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"Cached node->height (Standard)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"O(N log N)"}),e.jsx("td",{className:"p-3",children:"4 bytes (int height)"})]}),e.jsxs("tr",{className:"bg-slate-900/20",children:[e.jsx("td",{className:"p-3 font-bold text-rose-300",children:"Dynamic recalc_height() (Naive)"}),e.jsx("td",{className:"p-3 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"p-3 text-rose-400",children:"O(N²)"}),e.jsx("td",{className:"p-3",children:"0 bytes"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-sky-300",children:"2-Bit Balance Factor (-1, 0, +1)"}),e.jsx("td",{className:"p-3 text-sky-400",children:"O(1)"}),e.jsx("td",{className:"p-3 text-sky-400",children:"O(log N)"}),e.jsx("td",{className:"p-3 text-sky-400",children:"O(N log N)"}),e.jsx("td",{className:"p-3",children:"1 byte / 2 bits (trickier rules)"})]})]})]})]})]}),e.jsxs("section",{ref:_,className:"reveal-section space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Benchmark: Cached"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"node->height"})," ","vs Naive Recalculation"]}),e.jsx(Y,{code:F,initialCode:F,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:_,className:"reveal-section",children:e.jsx(G,{questions:Be,title:"Topic 10 Mastery Check: 30 AVL Height & Tree Lab Questions",subtitle:"Test your understanding of cached node->height, rotation update ordering, struct padding, and the 25 Tree/BST/AVL projects"})}),e.jsx("section",{ref:_,className:"reveal-section",children:e.jsx($,{content:Ae,title:"Topic 10 Printable Study Note: AVL Height Tracking vs Dynamic Recalculation",downloadFileName:"DSA_Module2_Topic10_AVL_Height_Tracking_Note.txt"})}),e.jsx("section",{ref:_,className:"reveal-section",children:e.jsx(Q,{topicName:"AVL Height Tracking vs Dynamic Recalculation",mentorAdvice:"Never pay an O(N) traversal tax for a property you can maintain in O(1) at every node. Keep your height(NULL) convention consistent, always update the lowered child's height before the risen parent's height during rotations, and free every tree node in postorder!"})})]})]})]}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Trees, BST & AVL Practical Lab Projects..."})]})})}export{qe as default};
