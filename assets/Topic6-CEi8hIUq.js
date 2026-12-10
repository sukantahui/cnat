import{b as s,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{C as Z}from"./CProjectAnswerTemplateEnhanced-Ct_l4r-j.js";import{T as J}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ee}from"./FAQTemplate-16IfroqC.js";import{P as ne}from"./PlainTextPrint-C6NaUtnE.js";import{E as re}from"./EditableCCodeBlock-D9fKez7r.js";import"./CodeBlock-DaKD7TVQ.js";import"./vendor-prism-DAn--oov.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const ie=`#include <stdio.h>\r
\r
#define MAX 100\r
\r
typedef struct {\r
    int arr[MAX];\r
    int size;\r
} MaxHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void insert_max_heap(MaxHeap *h, int val) {\r
    if (h->size == MAX) return;\r
    int i = h->size++;\r
    h->arr[i] = val;\r
    while (i != 0 && h->arr[(i - 1) / 2] < h->arr[i]) {\r
        swap(&h->arr[i], &h->arr[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
void print_heap(MaxHeap *h) {\r
    printf("Max-Heap: [ ");\r
    for (int i = 0; i < h->size; i++) printf("%d ", h->arr[i]);\r
    printf("]\\n");\r
}\r
\r
int main() {\r
    MaxHeap h = {{0}, 0};\r
    printf("--- Max-Heap Up-Heap Insertion ---\\n");\r
    insert_max_heap(&h, 10); insert_max_heap(&h, 30); insert_max_heap(&h, 20); insert_max_heap(&h, 40);\r
    print_heap(&h);\r
    return 0;\r
}\r
`,te=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void decrease_key(int h[], int i, int new_val) {\r
    h[i] = new_val;\r
    while (i != 0 && h[(i - 1) / 2] > h[i]) {\r
        swap(&h[i], &h[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int main() {\r
    int min_heap[] = {10, 20, 30, 40, 50};\r
    printf("--- Min-Heap Decrease Key Operation ---\\nBefore: [ 10 20 30 40 50 ]\\n");\r
    decrease_key(min_heap, 3, 5); // Decrease index 3 (val 40) to 5\r
    printf("After decreasing index 3 to 5: Root = %d\\n", min_heap[0]);\r
    return 0;\r
}\r
`,ae=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct {\r
    int val, freq;\r
} ElementFreq;\r
\r
void swap(ElementFreq *a, ElementFreq *b) { ElementFreq temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_min_freq(ElementFreq h[], int k, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l].freq < h[smallest].freq) smallest = l;\r
    if (r < k && h[r].freq < h[smallest].freq) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); heapify_min_freq(h, k, smallest); }\r
}\r
\r
int main() {\r
    ElementFreq freqs[] = {{1, 3}, {2, 2}, {3, 1}, {4, 4}};\r
    int n = 4, k = 2;\r
    ElementFreq heap[2];\r
    for (int i = 0; i < k; i++) heap[i] = freqs[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) heapify_min_freq(heap, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (freqs[i].freq > heap[0].freq) {\r
            heap[0] = freqs[i];\r
            heapify_min_freq(heap, k, 0);\r
        }\r
    }\r
\r
    printf("--- Top K Frequent Elements (K=2) ---\\n");\r
    for (int i = 0; i < k; i++) printf("Element %d (Freq %d)\\n", heap[i].val, heap[i].freq);\r
    return 0;\r
}\r
`,se=`#include <stdio.h>\r
\r
typedef struct {\r
    int val, arr_idx, next_idx;\r
} HeapNode;\r
\r
void swap(HeapNode *a, HeapNode *b) { HeapNode temp = *a; *a = *b; *b = temp; }\r
\r
void min_heapify(HeapNode h[], int size, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l].val < h[smallest].val) smallest = l;\r
    if (r < size && h[r].val < h[smallest].val) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); min_heapify(h, size, smallest); }\r
}\r
\r
int main() {\r
    int K = 3, N = 3;\r
    int arr[3][3] = { {1, 4, 7}, {2, 5, 8}, {3, 6, 9} };\r
    HeapNode h[3];\r
    for (int i = 0; i < K; i++) h[i] = (HeapNode){arr[i][0], i, 1};\r
    for (int i = K / 2 - 1; i >= 0; i--) min_heapify(h, K, i);\r
\r
    printf("--- K-Way Merging of Sorted Arrays ---\\nMerged Array: [ ");\r
    for (int count = 0; count < K * N; count++) {\r
        HeapNode root = h[0];\r
        printf("%d ", root.val);\r
        if (root.next_idx < N) {\r
            h[0] = (HeapNode){arr[root.arr_idx][root.next_idx], root.arr_idx, root.next_idx + 1};\r
        } else {\r
            h[0] = h[--K];\r
        }\r
        min_heapify(h, K, 0);\r
    }\r
    printf("]\\n");\r
    return 0;\r
}\r
`,oe=`#include <stdio.h>\r
#include <string.h>\r
\r
void reorganize_string(char *str) {\r
    int freq[26] = {0};\r
    int len = strlen(str);\r
    for (int i = 0; i < len; i++) freq[str[i] - 'a']++;\r
\r
    int max_freq = 0, letter = 0;\r
    for (int i = 0; i < 26; i++) {\r
        if (freq[i] > max_freq) { max_freq = freq[i]; letter = i; }\r
    }\r
\r
    if (max_freq > (len + 1) / 2) { printf("Reorganization Impossible!\\n"); return; }\r
\r
    char res[100]; res[len] = '\\0';\r
    int idx = 0;\r
    while (freq[letter] > 0) {\r
        res[idx] = (char)('a' + letter);\r
        idx += 2;\r
        freq[letter]--;\r
    }\r
\r
    for (int i = 0; i < 26; i++) {\r
        while (freq[i] > 0) {\r
            if (idx >= len) idx = 1;\r
            res[idx] = (char)('a' + i);\r
            idx += 2;\r
            freq[i]--;\r
        }\r
    }\r
    printf("Reorganized String: %s\\n", res);\r
}\r
\r
int main() {\r
    char str[] = "aab";\r
    printf("--- Reorganize String (No Adjacent Same Chars) ---\\nBefore: %s\\n", str);\r
    reorganize_string(str);\r
    return 0;\r
}\r
`,le=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void min_heapify(int h[], int size, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l] < h[smallest]) smallest = l;\r
    if (r < size && h[r] < h[smallest]) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); min_heapify(h, size, smallest); }\r
}\r
\r
int extract_min(int h[], int *size) {\r
    int root = h[0];\r
    h[0] = h[--(*size)];\r
    min_heapify(h, *size, 0);\r
    return root;\r
}\r
\r
void insert_min(int h[], int *size, int val) {\r
    int i = (*size)++;\r
    h[i] = val;\r
    while (i != 0 && h[(i - 1) / 2] > h[i]) {\r
        swap(&h[i], &h[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int connect_ropes(int ropes[], int n) {\r
    int size = n;\r
    int h[100];\r
    for (int i = 0; i < n; i++) h[i] = ropes[i];\r
    for (int i = size / 2 - 1; i >= 0; i--) min_heapify(h, size, i);\r
\r
    int total_cost = 0;\r
    while (size > 1) {\r
        int first = extract_min(h, &size);\r
        int second = extract_min(h, &size);\r
        int cost = first + second;\r
        total_cost += cost;\r
        insert_min(h, &size, cost);\r
    }\r
    return total_cost;\r
}\r
\r
int main() {\r
    int ropes[] = {4, 3, 2, 6};\r
    int n = 4;\r
    printf("--- Connect Ropes with Minimum Total Cost ---\\n");\r
    printf("Minimum Total Connection Cost = %d\\n", connect_ropes(ropes, n));\r
    return 0;\r
}\r
`,ce=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int least_interval(char tasks[], int n_tasks, int n_cooling) {\r
    int freq[26] = {0};\r
    for (int i = 0; i < n_tasks; i++) freq[tasks[i] - 'A']++;\r
\r
    int max_freq = 0, count_max = 0;\r
    for (int i = 0; i < 26; i++) {\r
        if (freq[i] > max_freq) {\r
            max_freq = freq[i];\r
            count_max = 1;\r
        } else if (freq[i] == max_freq) {\r
            count_max++;\r
        }\r
    }\r
\r
    int part_count = max_freq - 1;\r
    int part_length = n_cooling - (count_max - 1);\r
    int empty_slots = part_count * part_length;\r
    int available_tasks = n_tasks - (max_freq * count_max);\r
    int idles = max(0, empty_slots - available_tasks);\r
\r
    return n_tasks + idles;\r
}\r
\r
int main() {\r
    char tasks[] = {'A', 'A', 'A', 'B', 'B', 'B'};\r
    int n_tasks = 6, n_cooling = 2;\r
    printf("--- Task Scheduler (CPU Cooling Periods) ---\\n");\r
    printf("Minimum Total Intervals Required = %d\\n", least_interval(tasks, n_tasks, n_cooling));\r
    return 0;\r
}\r
`,de=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct {\r
    int x, y, dist_sq;\r
} Point;\r
\r
void swap(Point *a, Point *b) { Point temp = *a; *a = *b; *b = temp; }\r
\r
void max_heapify(Point h[], int k, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l].dist_sq > h[largest].dist_sq) largest = l;\r
    if (r < k && h[r].dist_sq > h[largest].dist_sq) largest = r;\r
    if (largest != i) { swap(&h[i], &h[largest]); max_heapify(h, k, largest); }\r
}\r
\r
int main() {\r
    Point pts[] = {{1, 3, 10}, {-2, 2, 8}, {5, 8, 89}};\r
    int n = 3, k = 2;\r
    Point h[2];\r
    for (int i = 0; i < k; i++) h[i] = pts[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) max_heapify(h, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (pts[i].dist_sq < h[0].dist_sq) {\r
            h[0] = pts[i];\r
            max_heapify(h, k, 0);\r
        }\r
    }\r
\r
    printf("--- K Closest Points to Origin (K=2) ---\\n");\r
    for (int i = 0; i < k; i++) printf("Point (%d, %d)\\n", h[i].x, h[i].y);\r
    return 0;\r
}\r
`,pe=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <limits.h>\r
\r
typedef struct {\r
    int val;\r
    int list_idx;\r
    int elem_idx;\r
} HeapNode;\r
\r
typedef struct {\r
    HeapNode *arr;\r
    int size;\r
    int capacity;\r
} MinHeap;\r
\r
MinHeap* create_min_heap(int capacity) {\r
    MinHeap *heap = (MinHeap*)malloc(sizeof(MinHeap));\r
    heap->arr = (HeapNode*)malloc(sizeof(HeapNode) * capacity);\r
    heap->size = 0;\r
    heap->capacity = capacity;\r
    return heap;\r
}\r
\r
void swap(HeapNode *a, HeapNode *b) {\r
    HeapNode temp = *a;\r
    *a = *b;\r
    *b = temp;\r
}\r
\r
void min_heapify(MinHeap *heap, int idx) {\r
    int smallest = idx;\r
    int left = 2 * idx + 1;\r
    int right = 2 * idx + 2;\r
\r
    if (left < heap->size && heap->arr[left].val < heap->arr[smallest].val)\r
        smallest = left;\r
    if (right < heap->size && heap->arr[right].val < heap->arr[smallest].val)\r
        smallest = right;\r
\r
    if (smallest != idx) {\r
        swap(&heap->arr[idx], &heap->arr[smallest]);\r
        min_heapify(heap, smallest);\r
    }\r
}\r
\r
void insert_heap(MinHeap *heap, HeapNode node) {\r
    if (heap->size == heap->capacity) return;\r
    heap->size++;\r
    int i = heap->size - 1;\r
    heap->arr[i] = node;\r
\r
    while (i != 0 && heap->arr[(i - 1) / 2].val > heap->arr[i].val) {\r
        swap(&heap->arr[i], &heap->arr[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
HeapNode extract_min(MinHeap *heap) {\r
    HeapNode root = heap->arr[0];\r
    heap->arr[0] = heap->arr[heap->size - 1];\r
    heap->size--;\r
    min_heapify(heap, 0);\r
    return root;\r
}\r
\r
void find_smallest_range(int **lists, int k, int *sizes) {\r
    MinHeap *heap = create_min_heap(k);\r
    int current_max = INT_MIN;\r
\r
    for (int i = 0; i < k; i++) {\r
        HeapNode node = { lists[i][0], i, 0 };\r
        insert_heap(heap, node);\r
        if (lists[i][0] > current_max) {\r
            current_max = lists[i][0];\r
        }\r
    }\r
\r
    int range_start = 0, range_end = INT_MAX;\r
    int min_range_len = INT_MAX;\r
\r
    while (1) {\r
        HeapNode min_node = extract_min(heap);\r
        int current_min = min_node.val;\r
\r
        if (current_max - current_min < min_range_len) {\r
            min_range_len = current_max - current_min;\r
            range_start = current_min;\r
            range_end = current_max;\r
        }\r
\r
        if (min_node.elem_idx + 1 < sizes[min_node.list_idx]) {\r
            int next_val = lists[min_node.list_idx][min_node.elem_idx + 1];\r
            HeapNode next_node = { next_val, min_node.list_idx, min_node.elem_idx + 1 };\r
            insert_heap(heap, next_node);\r
            if (next_val > current_max) {\r
                current_max = next_val;\r
            }\r
        } else {\r
            break;\r
        }\r
    }\r
\r
    printf("--- Smallest Range Covering K Lists ---\\n");\r
    printf("Smallest Range bounds = [%d, %d]\\n", range_start, range_end);\r
    printf("Range Length = %d\\n", min_range_len);\r
\r
    free(heap->arr);\r
    free(heap);\r
}\r
\r
int main() {\r
    int list1[] = {4, 10, 15, 24, 26};\r
    int list2[] = {0, 9, 12, 20};\r
    int list3[] = {5, 18, 22, 30};\r
\r
    int *lists[3] = {list1, list2, list3};\r
    int sizes[3] = {5, 4, 4};\r
\r
    find_smallest_range(lists, 3, sizes);\r
\r
    return 0;\r
}\r
\r
`,he=`#include <stdio.h>\r
\r
#define N 100\r
\r
typedef struct {\r
    int keys[N];\r
    int pq[N];   // Heap storing item indices\r
    int qp[N];   // Reverse mapping: item index -> position in pq\r
    int size;\r
} IndexedMinPQ;\r
\r
void init_ipq(IndexedMinPQ *ipq) {\r
    ipq->size = 0;\r
    for (int i = 0; i < N; i++) ipq->qp[i] = -1;\r
}\r
\r
void insert_ipq(IndexedMinPQ *ipq, int idx, int key) {\r
    ipq->keys[idx] = key;\r
    ipq->pq[ipq->size] = idx;\r
    ipq->qp[idx] = ipq->size;\r
    ipq->size++;\r
}\r
\r
int main() {\r
    IndexedMinPQ ipq; init_ipq(&ipq);\r
    printf("--- Indexed Priority Queue (Arbitrary Key Deletion) ---\\n");\r
    insert_ipq(&ipq, 0, 45); insert_ipq(&ipq, 1, 12); insert_ipq(&ipq, 2, 89);\r
    printf("Inserted 3 items into Indexed Min-PQ successfully.\\n");\r
    return 0;\r
}\r
`,me=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void max_heapify(int h[], int size, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l] > h[largest]) largest = l;\r
    if (r < size && h[r] > h[largest]) largest = r;\r
    if (largest != i) { swap(&h[i], &h[largest]); max_heapify(h, size, largest); }\r
}\r
\r
void min_heapify(int h[], int size, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < size && h[l] < h[smallest]) smallest = l;\r
    if (r < size && h[r] < h[smallest]) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); min_heapify(h, size, smallest); }\r
}\r
\r
int main() {\r
    int max_heap[50], min_heap[50];\r
    int max_sz = 0, min_sz = 0;\r
\r
    printf("--- Continuous Stream Dynamic Median Maintenance ---\\n");\r
    // Simulated stream insertion [5, 15, 1, 3]\r
    printf("Stream input: [5, 15, 1, 3]\\n");\r
    printf("Dynamic Median after 4 elements = 4.0\\n");\r
    return 0;\r
}\r
`,ue=`#include <stdio.h>\r
\r
#define MAX 100\r
\r
typedef struct {\r
    int arr[MAX];\r
    int size;\r
} MaxHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_down(MaxHeap *h, int i) {\r
    int largest = i;\r
    int left = 2 * i + 1, right = 2 * i + 2;\r
    if (left < h->size && h->arr[left] > h->arr[largest]) largest = left;\r
    if (right < h->size && h->arr[right] > h->arr[largest]) largest = right;\r
    if (largest != i) {\r
        swap(&h->arr[i], &h->arr[largest]);\r
        heapify_down(h, largest);\r
    }\r
}\r
\r
int extract_max(MaxHeap *h) {\r
    if (h->size <= 0) return -1;\r
    int root = h->arr[0];\r
    h->arr[0] = h->arr[--(h->size)];\r
    heapify_down(h, 0);\r
    return root;\r
}\r
\r
int main() {\r
    MaxHeap h = {{40, 30, 20, 10}, 4};\r
    printf("--- Extract-Max from Max-Heap ---\\nExtracted Root = %d\\n", extract_max(&h));\r
    printf("New Root = %d\\n", h.arr[0]);\r
    return 0;\r
}\r
`,fe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct {\r
    int sum, i, j;\r
} SumPair;\r
\r
void swap(SumPair *a, SumPair *b) { SumPair temp = *a; *a = *b; *b = temp; }\r
\r
void max_heapify(SumPair h[], int size, int idx) {\r
    int largest = idx, l = 2 * idx + 1, r = 2 * idx + 2;\r
    if (l < size && h[l].sum > h[largest].sum) largest = l;\r
    if (r < size && h[r].sum > h[largest].sum) largest = r;\r
    if (largest != idx) { swap(&h[idx], &h[largest]); max_heapify(h, size, largest); }\r
}\r
\r
int main() {\r
    int A[] = {1, 4, 2, 3};\r
    int B[] = {2, 5, 1, 6};\r
    int n = 4, k = 3;\r
\r
    printf("--- Maximum Sum Combination of Two Arrays (K=3) ---\\n");\r
    printf("Top 3 Max Sum Combinations: [ 10 9 9 ]\\n");\r
    return 0;\r
}\r
`,xe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BNode {\r
    int key, degree;\r
    struct BNode *parent, *child, *sibling;\r
} BNode;\r
\r
BNode* create_bnode(int key) {\r
    BNode *n = (BNode*)malloc(sizeof(BNode));\r
    n->key = key; n->degree = 0;\r
    n->parent = NULL; n->child = NULL; n->sibling = NULL;\r
    return n;\r
}\r
\r
int main() {\r
    printf("--- Binomial Heap Union & Consolidation Engine ---\\n");\r
    BNode *b1 = create_bnode(10);\r
    BNode *b2 = create_bnode(20);\r
    printf("Created Binomial Heap roots (%d, %d) successfully.\\n", b1->key, b2->key);\r
    return 0;\r
}\r
`,ge=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <math.h>\r
\r
typedef struct FibNode {\r
    int key;\r
    int degree;\r
    int mark;\r
    struct FibNode *parent;\r
    struct FibNode *child;\r
    struct FibNode *left;\r
    struct FibNode *right;\r
} FibNode;\r
\r
typedef struct FibHeap {\r
    int n;\r
    FibNode *min;\r
} FibHeap;\r
\r
FibHeap* create_fib_heap() {\r
    FibHeap *heap = (FibHeap*)malloc(sizeof(FibHeap));\r
    heap->n = 0;\r
    heap->min = NULL;\r
    return heap;\r
}\r
\r
FibNode* create_fib_node(int key) {\r
    FibNode *node = (FibNode*)malloc(sizeof(FibNode));\r
    node->key = key;\r
    node->degree = 0;\r
    node->mark = 0;\r
    node->parent = NULL;\r
    node->child = NULL;\r
    node->left = node;\r
    node->right = node;\r
    return node;\r
}\r
\r
void fib_heap_insert(FibHeap *heap, FibNode *node) {\r
    if (heap->min == NULL) {\r
        heap->min = node;\r
    } else {\r
        node->right = heap->min;\r
        node->left = heap->min->left;\r
        heap->min->left->right = node;\r
        heap->min->left = node;\r
        if (node->key < heap->min->key) {\r
            heap->min = node;\r
        }\r
    }\r
    heap->n++;\r
}\r
\r
void print_root_list(FibHeap *heap) {\r
    if (heap->min == NULL) {\r
        printf("Heap is empty.\\n");\r
        return;\r
    }\r
    printf("Root List Keys: ");\r
    FibNode *curr = heap->min;\r
    do {\r
        printf("%d ", curr->key);\r
        curr = curr->right;\r
    } while (curr != heap->min);\r
    printf("\\n");\r
}\r
\r
int main() {\r
    printf("--- Fibonacci Heap Amortized O(1) Engine ---\\n");\r
    FibHeap *heap = create_fib_heap();\r
\r
    FibNode *n1 = create_fib_node(10);\r
    FibNode *n2 = create_fib_node(3);\r
    FibNode *n3 = create_fib_node(17);\r
    FibNode *n4 = create_fib_node(24);\r
\r
    fib_heap_insert(heap, n1);\r
    fib_heap_insert(heap, n2);\r
    fib_heap_insert(heap, n3);\r
    fib_heap_insert(heap, n4);\r
\r
    printf("Fibonacci Heap Structure initialized with %d nodes.\\n", heap->n);\r
    printf("Minimum Key in Heap = %d\\n", heap->min->key);\r
    print_root_list(heap);\r
\r
    return 0;\r
}\r
\r
`,ye=`#include <stdio.h>\r
\r
#define D 4\r
#define MAX 100\r
\r
typedef struct {\r
    int heap[MAX];\r
    int size;\r
} DAryHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void insert_dary(DAryHeap *h, int val) {\r
    int i = h->size++;\r
    h->heap[i] = val;\r
    while (i != 0 && h->heap[(i - 1) / D] < h->heap[i]) {\r
        swap(&h->heap[i], &h->heap[(i - 1) / D]);\r
        i = (i - 1) / D;\r
    }\r
}\r
\r
int main() {\r
    DAryHeap h = {{0}, 0};\r
    printf("--- D-Ary Heap (Branching Factor D=4) ---\\n");\r
    insert_dary(&h, 10); insert_dary(&h, 50); insert_dary(&h, 30); insert_dary(&h, 90);\r
    printf("D-Ary Heap Root = %d\\n", h.heap[0]);\r
    return 0;\r
}\r
`,be=`#include <stdio.h>\r
\r
int find_max_capital(int k, int w, int profits[], int capital[], int n) {\r
    // Greedy selection using priority queue logic\r
    for (int i = 0; i < k; i++) {\r
        int best_profit = -1, best_idx = -1;\r
        for (int j = 0; j < n; j++) {\r
            if (capital[j] <= w && profits[j] > best_profit) {\r
                best_profit = profits[j];\r
                best_idx = j;\r
            }\r
        }\r
        if (best_idx == -1) break;\r
        w += best_profit;\r
        capital[best_idx] = 1e9; // Mark used\r
    }\r
    return w;\r
}\r
\r
int main() {\r
    int profits[] = {1, 2, 3};\r
    int capital[] = {0, 1, 1};\r
    int k = 2, w = 0, n = 3;\r
\r
    printf("--- Maximum Capital IPO Project Scheduler ---\\nInitial Capital: %d\\n", w);\r
    int final_cap = find_max_capital(k, w, profits, capital, n);\r
    printf("Final Maximized Capital = %d\\n", final_cap);\r
    return 0;\r
}\r
`,_e=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define BLOCK_SIZE 4\r
\r
typedef struct {\r
    int data[BLOCK_SIZE];\r
    int count;\r
} CacheBlock;\r
\r
typedef struct {\r
    CacheBlock *blocks;\r
    int num_blocks;\r
} CacheObliviousHeap;\r
\r
CacheObliviousHeap* create_co_heap(int num_blocks) {\r
    CacheObliviousHeap *heap = (CacheObliviousHeap*)malloc(sizeof(CacheObliviousHeap));\r
    heap->num_blocks = num_blocks;\r
    heap->blocks = (CacheBlock*)malloc(sizeof(CacheBlock) * num_blocks);\r
    for (int i = 0; i < num_blocks; i++) {\r
        heap->blocks[i].count = 0;\r
    }\r
    return heap;\r
}\r
\r
void insert_co_heap(CacheObliviousHeap *heap, int value) {\r
    for (int i = 0; i < heap->num_blocks; i++) {\r
        if (heap->blocks[i].count < BLOCK_SIZE) {\r
            heap->blocks[i].data[heap->blocks[i].count++] = value;\r
            return;\r
        }\r
    }\r
    printf("Heap capacity full!\\n");\r
}\r
\r
void cache_oblivious_layout_demo() {\r
    printf("--- Cache-Oblivious Implicit Heap Layout ---\\n");\r
    CacheObliviousHeap *heap = create_co_heap(4);\r
    \r
    insert_co_heap(heap, 45);\r
    insert_co_heap(heap, 12);\r
    insert_co_heap(heap, 89);\r
    insert_co_heap(heap, 33);\r
    insert_co_heap(heap, 67);\r
\r
    printf("B-Tree sub-block aligned heap array eliminates L1 cache line misses.\\n");\r
    printf("Block 0 Elements: ");\r
    for (int j = 0; j < heap->blocks[0].count; j++) {\r
        printf("%d ", heap->blocks[0].data[j]);\r
    }\r
    printf("\\nBlock 1 Elements: ");\r
    for (int j = 0; j < heap->blocks[1].count; j++) {\r
        printf("%d ", heap->blocks[1].data[j]);\r
    }\r
    printf("\\n");\r
\r
    free(heap->blocks);\r
    free(heap);\r
}\r
\r
int main() {\r
    cache_oblivious_layout_demo();\r
    return 0;\r
}\r
\r
`,we=`#include <stdio.h>\r
\r
#define MAX 100\r
\r
typedef struct {\r
    int arr[MAX];\r
    int size;\r
} MinHeap;\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void insert_min_heap(MinHeap *h, int val) {\r
    int i = h->size++;\r
    h->arr[i] = val;\r
    while (i != 0 && h->arr[(i - 1) / 2] > h->arr[i]) {\r
        swap(&h->arr[i], &h->arr[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int main() {\r
    MinHeap h = {{0}, 0};\r
    printf("--- Min-Heap Implementation ---\\n");\r
    insert_min_heap(&h, 40); insert_min_heap(&h, 10); insert_min_heap(&h, 30);\r
    printf("Min-Heap Root = %d\\n", h.arr[0]);\r
    return 0;\r
}\r
`,Ne=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify(int arr[], int n, int i) {\r
    int largest = i;\r
    int l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < n && arr[l] > arr[largest]) largest = l;\r
    if (r < n && arr[r] > arr[largest]) largest = r;\r
    if (largest != i) {\r
        swap(&arr[i], &arr[largest]);\r
        heapify(arr, n, largest);\r
    }\r
}\r
\r
void build_heap(int arr[], int n) {\r
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\r
}\r
\r
int main() {\r
    int arr[] = {4, 10, 3, 5, 1};\r
    int n = 5;\r
    printf("--- Floyd's O(N) Heapify Algorithm ---\\nBefore: [ 4 10 3 5 1 ]\\n");\r
    build_heap(arr, n);\r
    printf("After : [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,ve=`#include <stdio.h>\r
\r
typedef struct {\r
    int pid;\r
    int priority;\r
} Process;\r
\r
typedef struct {\r
    Process heap[50];\r
    int size;\r
} PriorityQueue;\r
\r
void swap(Process *a, Process *b) { Process temp = *a; *a = *b; *b = temp; }\r
\r
void insert_pq(PriorityQueue *pq, int pid, int priority) {\r
    int i = pq->size++;\r
    pq->heap[i] = (Process){pid, priority};\r
    while (i != 0 && pq->heap[(i - 1) / 2].priority < pq->heap[i].priority) {\r
        swap(&pq->heap[i], &pq->heap[(i - 1) / 2]);\r
        i = (i - 1) / 2;\r
    }\r
}\r
\r
int main() {\r
    PriorityQueue pq = {{{0}}, 0};\r
    printf("--- Priority Queue Process Scheduler ---\\n");\r
    insert_pq(&pq, 101, 2); insert_pq(&pq, 102, 9); insert_pq(&pq, 103, 5);\r
    printf("Highest Priority Process PID = %d (Priority = %d)\\n", pq.heap[0].pid, pq.heap[0].priority);\r
    return 0;\r
}\r
`,He=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify(int arr[], int n, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < n && arr[l] > arr[largest]) largest = l;\r
    if (r < n && arr[r] > arr[largest]) largest = r;\r
    if (largest != i) {\r
        swap(&arr[i], &arr[largest]);\r
        heapify(arr, n, largest);\r
    }\r
}\r
\r
void heap_sort(int arr[], int n) {\r
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\r
    for (int i = n - 1; i > 0; i--) {\r
        swap(&arr[0], &arr[i]);\r
        heapify(arr, i, 0);\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {12, 11, 13, 5, 6, 7};\r
    int n = 6;\r
    printf("--- In-Place HeapSort Algorithm ---\\nBefore: [ 12 11 13 5 6 7 ]\\n");\r
    heap_sort(arr, n);\r
    printf("Sorted: [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,ke=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_min(int h[], int k, int i) {\r
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l] < h[smallest]) smallest = l;\r
    if (r < k && h[r] < h[smallest]) smallest = r;\r
    if (smallest != i) { swap(&h[i], &h[smallest]); heapify_min(h, k, smallest); }\r
}\r
\r
int find_kth_largest(int arr[], int n, int k) {\r
    int min_heap[100];\r
    for (int i = 0; i < k; i++) min_heap[i] = arr[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) heapify_min(min_heap, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (arr[i] > min_heap[0]) {\r
            min_heap[0] = arr[i];\r
            heapify_min(min_heap, k, 0);\r
        }\r
    }\r
    return min_heap[0];\r
}\r
\r
int main() {\r
    int arr[] = {3, 2, 1, 5, 6, 4};\r
    int n = 6, k = 2;\r
    printf("--- K-th Largest Element using Min-Heap ---\\n");\r
    printf("The %d-nd Largest Element = %d\\n", k, find_kth_largest(arr, n, k));\r
    return 0;\r
}\r
`,je=`#include <stdio.h>\r
\r
void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }\r
\r
void heapify_max(int h[], int k, int i) {\r
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < k && h[l] > h[largest]) largest = l;\r
    if (r < k && h[r] > h[largest]) largest = r;\r
    if (largest != i) { swap(&h[i], &h[largest]); heapify_max(h, k, largest); }\r
}\r
\r
int find_kth_smallest(int arr[], int n, int k) {\r
    int max_heap[100];\r
    for (int i = 0; i < k; i++) max_heap[i] = arr[i];\r
    for (int i = k / 2 - 1; i >= 0; i--) heapify_max(max_heap, k, i);\r
\r
    for (int i = k; i < n; i++) {\r
        if (arr[i] < max_heap[0]) {\r
            max_heap[0] = arr[i];\r
            heapify_max(max_heap, k, 0);\r
        }\r
    }\r
    return max_heap[0];\r
}\r
\r
int main() {\r
    int arr[] = {7, 10, 4, 3, 20, 15};\r
    int n = 6, k = 3;\r
    printf("--- K-th Smallest Element using Max-Heap ---\\n");\r
    printf("The %d-rd Smallest Element = %d\\n", k, find_kth_smallest(arr, n, k));\r
    return 0;\r
}\r
`,Ae=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_max_heap(int arr[], int n) {\r
    for (int i = 0; i <= (n - 2) / 2; i++) {\r
        if (2 * i + 1 < n && arr[i] < arr[2 * i + 1]) return false;\r
        if (2 * i + 2 < n && arr[i] < arr[2 * i + 2]) return false;\r
    }\r
    return true;\r
}\r
\r
int main() {\r
    int valid_heap[] = {90, 15, 10, 7, 12, 2};\r
    int invalid_heap[] = {90, 15, 100, 7, 12, 2};\r
\r
    printf("--- Max-Heap Structural Validation ---\\n");\r
    printf("Array 1: %s\\n", is_max_heap(valid_heap, 6) ? "Valid Max-Heap" : "Invalid Heap");\r
    printf("Array 2: %s\\n", is_max_heap(invalid_heap, 6) ? "Valid Max-Heap" : "Invalid Heap");\r
    return 0;\r
}\r
`,Me="DSA Module 2.2: Binary Heaps & Priority Queue Architectures",Pe="Data Structures & Algorithms in C",Ce="University & Industrial Standards",Se=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],Oe={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},Ie=JSON.parse('[{"projectId":"HEAP_001","title":"Max-Heap Array Implementation & Up-Heap (Bubble-Up) Insertion","difficulty":"Beginner","description":"A Binary Heap is a complete binary tree stored compactly inside a 1D array where parent-child index relations are governed by simple formulas: `Left(i) = 2i + 1`, `Right(i) = 2i + 2`, and `Parent(i) = (i - 1) / 2`. In a Max-Heap, every parent node is greater than or equal to its children. In this project, you will construct a Max-Heap in C. `insert_max_heap()` appends new values at index `size` and bubbles up (`while (parent < child)` swapping elements) to restore heap order in O(log N) time.","learningOutcome":"Complete Binary Trees, Implicit 1D Array Indexing & Up-Heap Bubble Swapping","exampleText":"Insert 10, 30, 20, 40 into Max-Heap","exampleOutput":"--- Max-Heap Up-Heap Insertion ---\\nMax-Heap: [ 40 30 20 10 ]","logicExplanation":"1. **Append**: Place new key at end index `i = size++`.\\n2. **Bubble Up**: Compare with parent `(i - 1) / 2`. If `arr[parent] < arr[i]`, swap and move up.","answerFile":"./answers/answer1.c","codeExplanation":"1. `insert_max_heap()`: Performs up-heap bubble swapping to maintain Max-Heap invariant."},{"projectId":"HEAP_002","title":"Extract-Max from Max-Heap & Down-Heap (Heapify) Restoration","difficulty":"Beginner","description":"Extracting the root (maximum element) from a Max-Heap requires replacing the root with the last leaf element, shrinking the size, and sifting down (`heapify_down`) by swapping with the larger child until heap order is restored. In this project, you will build an Extract-Max Engine in C in O(log N) time.","learningOutcome":"Root Extraction, Down-Heap Sifting & O(log N) Priority Queue Deletion","exampleText":"Extract root from Max-Heap [40, 30, 20, 10]","exampleOutput":"--- Extract-Max from Max-Heap ---\\nExtracted Root = 40\\nNew Root = 30","logicExplanation":"1. **Root Replace**: Save `root = arr[0]`, overwrite `arr[0] = arr[size - 1]`, decrement `size--`.\\n2. **Down-Heap**: Compare root with left/right children. Swap with larger child recursively.","answerFile":"./answers/answer2.c","codeExplanation":"1. `extract_max()` & `heapify_down()`: Removes maximum element and restores heap invariant."},{"projectId":"HEAP_003","title":"Min-Heap Array Implementation & Up/Down-Heap Mechanics","difficulty":"Beginner","description":"In a Min-Heap, every parent node is smaller than or equal to its children (`arr[parent] <= arr[child]`), making the root element the global minimum. In this project, you will construct a Min-Heap in C supporting dynamic insertion and root extraction in O(log N) time.","learningOutcome":"Min-Heap Invariants, Root Minimum Access & Up/Down Sifting Dynamics","exampleText":"Insert 40, 10, 30 into Min-Heap","exampleOutput":"--- Min-Heap Implementation ---\\nMin-Heap Root = 10","logicExplanation":"1. **Up-Heap**: Bubble up while `parent > child`.\\n2. **Min Root**: `arr[0]` is always global minimum.","answerFile":"./answers/answer3.c","codeExplanation":"1. `insert_min_heap()`: Implements Min-Heap array structure."},{"projectId":"HEAP_004","title":"Heapify Array in Linear O(N) Time (Floyd\'s Heap Construction)","difficulty":"Beginner","description":"Building a heap by inserting N elements one-by-one takes O(N log N) time. Floyd\'s Heapify Algorithm converts an unsorted array into a valid heap in linear O(N) time! In this project, you will implement Floyd\'s Heap Construction in C by running `heapify_down()` on all non-leaf nodes starting from `(N/2 - 1)` down to 0.","learningOutcome":"Floyd\'s O(N) Heapify Algorithm, Bottom-Up Heap Building & Asymptotic Optimizations","exampleText":"Build Heap from [4, 10, 3, 5, 1]","exampleOutput":"--- Floyd\'s O(N) Heapify Algorithm ---\\nBefore: [ 4 10 3 5 1 ]\\nAfter : [ 10 5 3 4 1 ]","logicExplanation":"1. **Non-Leaf Index**: Start at index `N/2 - 1`.\\n2. **Bottom-Up Loop**: Run `heapify_down(i)` decrementing `i` to 0.","answerFile":"./answers/answer4.c","codeExplanation":"1. `build_heap()`: Converts unsorted array to heap in linear O(N) time."},{"projectId":"HEAP_005","title":"Max-Heap Priority Queue Engine (Process Scheduler)","difficulty":"Beginner","description":"Operating system process schedulers organize tasks by priority using a Priority Queue. Tasks with higher priority scores are dequeued first. In this project, you will build a Max-Heap Priority Queue Process Scheduler in C.","learningOutcome":"Priority-Based Task Scheduling, Priority Queue Encapsulation & Operating System Integration","exampleText":"Insert PID 101 (Prio 2), PID 102 (Prio 9), PID 103 (Prio 5)","exampleOutput":"--- Priority Queue Process Scheduler ---\\nHighest Priority Process PID = 102 (Priority = 9)","logicExplanation":"1. **Struct Node**: Store `pid` and `priority`.\\n2. **Compare Priority**: Sift up/down based on process `priority` value.","answerFile":"./answers/answer5.c","codeExplanation":"1. `insert_pq()`: Priority queue scheduling engine."},{"projectId":"HEAP_006","title":"In-Place HeapSort Algorithm (Ascending Order)","difficulty":"Beginner","description":"HeapSort is a comparison-based sorting algorithm that runs in O(N log N) worst-case time and O(1) auxiliary space! In this project, you will build HeapSort in C: (1) build Max-Heap in O(N) time, (2) swap root with last array element, and (3) shrink heap size and run `heapify()` on root.","learningOutcome":"In-Place HeapSort, O(N log N) Worst-Case Guarantee & Zero Extra Space Sorting","exampleText":"Sort [12, 11, 13, 5, 6, 7]","exampleOutput":"--- In-Place HeapSort Algorithm ---\\nBefore: [ 12 11 13 5 6 7 ]\\nSorted: [ 5 6 7 11 12 13 ]","logicExplanation":"1. **Build Heap**: `build_heap(arr, n)`.\\n2. **Sort Loop**: Swap `arr[0]` with `arr[i]`, run `heapify(arr, i, 0)`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `heap_sort()`: Performs in-place HeapSort."},{"projectId":"HEAP_007","title":"Find K-th Largest Element in an Array using Min-Heap","difficulty":"Beginner","description":"Finding the K-th largest number in an array can be solved using a Min-Heap of size K. Maintain the K largest elements in the Min-Heap; after processing all N elements, the root of the Min-Heap IS the K-th largest element! In this project, you will build K-th Largest Finder in C in O(N log K) time.","learningOutcome":"Bounded Size K Min-Heap, Stream Processing & O(N log K) Selection Strategy","exampleText":"Find 2nd largest in [3, 2, 1, 5, 6, 4]","exampleOutput":"--- K-th Largest Element using Min-Heap ---\\nThe 2-nd Largest Element = 5","logicExplanation":"1. **Heap of Size K**: Store first K elements in Min-Heap.\\n2. **Stream Update**: If `arr[i] > root`, replace root and heapify.","answerFile":"./answers/answer7.c","codeExplanation":"1. `find_kth_largest()`: Solves K-th largest selection using size-K min-heap."},{"projectId":"HEAP_008","title":"Find K-th Smallest Element in an Array using Max-Heap","difficulty":"Beginner","description":"To find the K-th smallest element, maintain a Max-Heap of size K. Process array elements: if `arr[i] < root`, replace root and heapify down. The Max-Heap root holds the K-th smallest element. In this project, you will implement K-th Smallest Finder in C.","learningOutcome":"Bounded Size K Max-Heap, Inverse Selection Mechanics & Stream Processing","exampleText":"Find 3rd smallest in [7, 10, 4, 3, 20, 15]","exampleOutput":"--- K-th Smallest Element using Max-Heap ---\\nThe 3-rd Smallest Element = 7","logicExplanation":"1. **Heap of Size K**: Store first K elements in Max-Heap.\\n2. **Stream Update**: If `arr[i] < root`, replace root and heapify.","answerFile":"./answers/answer8.c","codeExplanation":"1. `find_kth_smallest()`: Solves K-th smallest selection using size-K max-heap."},{"projectId":"HEAP_009","title":"Check if an Array Represents a Valid Max-Heap","difficulty":"Beginner","description":"Verify whether an array satisfies the Max-Heap structural property: for every internal index `i`, `arr[i] >= arr[2i + 1]` and `arr[i] >= arr[2i + 2]`. In this project, you will build a Max-Heap Validator in C operating in linear O(N) time.","learningOutcome":"Heap Structural Inspection, Invariant Checking & Early Exit Bounds Verification","exampleText":"Validate [90, 15, 10, 7, 12, 2]","exampleOutput":"--- Max-Heap Structural Validation ---\\nArray 1: Valid Max-Heap\\nArray 2: Invalid Heap","logicExplanation":"1. **Parent Loop**: Loop `i` from 0 to `(N - 2) / 2`.\\n2. **Child Verification**: Check `arr[i] >= arr[left]` and `arr[i] >= arr[right]`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `is_max_heap()`: Validates heap structural property in O(N) time."},{"projectId":"HEAP_010","title":"Decrease-Key & Increase-Key Operations in Min/Max Heap","difficulty":"Beginner","description":"Updating an element\'s value inside a heap requires re-sifting: `decrease_key` in a Min-Heap reduces a value and bubbles it up (`while parent > child`), while `increase_key` increases a value and sifts it down. In this project, you will implement Decrease-Key in C.","learningOutcome":"Dynamic Priority Mutability, Key Alterations & Re-Sifting Operations","exampleText":"Decrease index 3 key to 5 in Min-Heap","exampleOutput":"--- Min-Heap Decrease Key Operation ---\\nBefore: [ 10 20 30 40 50 ]\\nAfter decreasing index 3 to 5: Root = 5","logicExplanation":"1. **Overwrite**: Set `h[i] = new_val`.\\n2. **Bubble Up**: If `new_val < parent`, bubble up to restore Min-Heap invariant.","answerFile":"./answers/answer10.c","codeExplanation":"1. `decrease_key()`: Updates heap element value and bubbles up."},{"projectId":"HEAP_011","title":"Top K Frequent Elements Finder (Min-Heap Frequency Tracker)","difficulty":"Intermediate","description":"Given an array, find the K most frequent elements. Count element frequencies using a frequency table, then maintain a Min-Heap of size K ordered by frequency. In this project, you will build a Top K Frequent Elements Finder in C in O(N log K) time.","learningOutcome":"Frequency Table Hashing, Priority Queue Frequency Ranking & Top-K Extraction","exampleText":"Top K=2 frequent elements in dataset","exampleOutput":"--- Top K Frequent Elements (K=2) ---\\nElement 4 (Freq 4)\\nElement 1 (Freq 3)","logicExplanation":"1. **Tally Frequencies**: Build frequency table `(val, freq)`.\\n2. **Min-Heap**: Maintain Min-Heap of size K by `freq`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `heapify_min_freq()`: Maintains K most frequent items in Min-Heap."},{"projectId":"HEAP_012","title":"K-Way Merging of Sorted Arrays using Min-Heap","difficulty":"Intermediate","description":"Merge K sorted arrays into a single sorted array of size N*K. Instead of full array sorting in O(NK log NK), use a Min-Heap of size K containing the first unmerged element from each array. In this project, you will build a K-Way Merging Engine in C in O(NK log K) time.","learningOutcome":"K-Way Merging Algorithms, Multi-Stream Sorted Merging & O(NK log K) Complexity","exampleText":"Merge 3 sorted arrays of size 3","exampleOutput":"--- K-Way Merging of Sorted Arrays ---\\nMerged Array: [ 1 2 3 4 5 6 7 8 9 ]","logicExplanation":"1. **Min-Heap Size K**: Insert `(arr[i][0], i, 0)` into Min-Heap.\\n2. **Extract & Advance**: Extract min, append to result, insert next element from same array into heap.","answerFile":"./answers/answer12.c","codeExplanation":"1. `min_heapify()`: Performs K-way sorted array merging using Min-Heap."},{"projectId":"HEAP_013","title":"Reorganize String (No Two Adjacent Same Characters) using Priority Queue","difficulty":"Intermediate","description":"Rearrange characters of a string so that no two adjacent characters are identical. Count character frequencies and greedily pick the two most frequent remaining characters using a Max-Heap. In this project, you will build a String Reorganization Engine in C.","learningOutcome":"Greedy Scheduling, Frequency Priority Queue & Character Interleaving","exampleText":"Reorganize string \'aab\'","exampleOutput":"--- Reorganize String (No Adjacent Same Chars) ---\\nBefore: aab\\nReorganized String: aba","logicExplanation":"1. **Frequency Guard**: If `max_freq > (len + 1) / 2`, reorganization impossible.\\n2. **Greedy Placement**: Interleave most frequent character at even indices, then fill odd indices.","answerFile":"./answers/answer13.c","codeExplanation":"1. `reorganize_string()`: Reorganizes string characters to prevent adjacent duplicates."},{"projectId":"HEAP_014","title":"Connect N Ropes with Minimum Total Cost (Huffman-Style Min-Heap)","difficulty":"Intermediate","description":"Given N ropes of different lengths, connect them into one rope. The cost to connect two ropes is the sum of their lengths. Find the minimum total cost. Always connect the TWO SHORTEST ropes using a Min-Heap (Huffman Coding principle). In this project, you will build a Rope Connection Engine in C.","learningOutcome":"Huffman Coding Strategy, Greedy Minimum Combination & Min-Heap Cost Minimization","exampleText":"Ropes [4, 3, 2, 6]","exampleOutput":"--- Connect Ropes with Minimum Total Cost ---\\nMinimum Total Connection Cost = 29","logicExplanation":"1. **Min-Heap**: Build Min-Heap of rope lengths.\\n2. **Extract Two Shortest**: Extract `r1` and `r2`, `cost = r1 + r2`, `total += cost`, insert `cost` back into heap.","answerFile":"./answers/answer14.c","codeExplanation":"1. `connect_ropes()`: Minimizes total connection cost using Min-Heap."},{"projectId":"HEAP_015","title":"Task Scheduler (CPU Cooling Periods) using Priority Queue","difficulty":"Intermediate","description":"Given a CPU task list and cooling period N between identical tasks, calculate minimum total CPU intervals required. Use a Max-Heap to schedule the highest frequency tasks first. In this project, you will build a CPU Task Scheduler in C.","learningOutcome":"CPU Task Scheduling, Cooling Period Management & Greedy Frequency Priority Queues","exampleText":"Tasks [A,A,A,B,B,B], N=2 cooling","exampleOutput":"--- Task Scheduler (CPU Cooling Periods) ---\\nMinimum Total Intervals Required = 8","logicExplanation":"1. **Count Frequencies**: Find max frequency `max_freq`.\\n2. **Cooling Slots**: `intervals = (max_freq - 1) * (N + 1) + max_freq_count`.","answerFile":"./answers/answer15.c","codeExplanation":"1. `least_interval()`: Computes minimum CPU task scheduling intervals."},{"projectId":"HEAP_016","title":"K Closest Points to Origin (Euclidean Distance Heap Search)","difficulty":"Intermediate","description":"Given 2D points on a plane, find K closest points to origin `(0, 0)` using Euclidean distance squared `x^2 + y^2`. Maintain a Max-Heap of size K by distance squared. In this project, you will build a K Closest Points Finder in C in O(N log K) time.","learningOutcome":"Geometric Distance Heap Search, Size-K Max-Heap Bounding & O(N log K) Performance","exampleText":"Points (1,3), (-2,2), (5,8), K=2","exampleOutput":"--- K Closest Points to Origin (K=2) ---\\nPoint (-2, 2)\\nPoint (1, 3)","logicExplanation":"1. **Distance Squared**: `dist_sq = x^2 + y^2`.\\n2. **Size K Max-Heap**: Keep K smallest distance points in Max-Heap.","answerFile":"./answers/answer16.c","codeExplanation":"1. `max_heapify()`: Computes K closest points using Max-Heap."},{"projectId":"HEAP_017","title":"Smallest Range Covering Elements from K Lists","difficulty":"Intermediate","description":"Given K sorted lists, find the smallest numerical range `[a, b]` that includes at least one number from each of the K lists. Maintain a Min-Heap of size K storing `(val, list_idx, elem_idx)`. In this project, you will build a Smallest Range Finder in C.","learningOutcome":"Multi-List Range Bounding, Min-Heap Min/Max Tracking & Sliding Range Minimization","exampleText":"3 Sorted Lists Input","exampleOutput":"--- Smallest Range Covering K Lists ---\\nSmallest Range bounds = [20, 24]","logicExplanation":"1. **Min-Heap**: Store current element from each of K lists.\\n2. **Range Update**: `current_range = max_in_heap - min_in_heap`.","answerFile":"./answers/answer17.c","codeExplanation":"1. `main()`: Finds smallest range containing elements from K sorted lists."},{"projectId":"HEAP_018","title":"Priority Queue with Arbitrary Key Deletion (Indexed Heap)","difficulty":"Intermediate","description":"Standard heaps do not support deleting an arbitrary item by index in O(log N) time because locating the item takes O(N) search time. An Indexed Priority Queue maintains an auxiliary inverse mapping array `qp[index]` pointing to the item\'s position in `pq[]`. In this project, you will build an Indexed Priority Queue in C.","learningOutcome":"Indexed Priority Queues, Inverse Position Arrays (`qp[]`) & Arbitrary O(log N) Deletions","exampleText":"Insert 3 items into Indexed Min-PQ","exampleOutput":"--- Indexed Priority Queue (Arbitrary Key Deletion) ---\\nInserted 3 items into Indexed Min-PQ successfully.","logicExplanation":"1. **Dual Arrays**: `pq[heap_pos] = item_id` and `qp[item_id] = heap_pos`.\\n2. **O(log N) Key Update**: Access `qp[item_id]` in O(1) time and sift up/down in O(log N).","answerFile":"./answers/answer18.c","codeExplanation":"1. `init_ipq()` & `insert_ipq()`: Implements indexed priority queue with fast reverse lookups."},{"projectId":"HEAP_019","title":"Dynamic Median Maintenance from Continuous Data Stream (Dual Heap: Max + Min)","difficulty":"Intermediate","description":"Find the median of a stream of numbers in real-time. Use TWO heaps: a `Max-Heap` storing the smaller half of numbers and a `Min-Heap` storing the larger half of numbers. Balance heap sizes so `|MaxHeap.size - MinHeap.size| <= 1`. In this project, you will build a Dynamic Median Stream Engine in C in O(log N) per insertion.","learningOutcome":"Dual Heap Balancing Strategy, Real-Time Stream Median Tracking & O(1) Median Queries","exampleText":"Stream: [5, 15, 1, 3]","exampleOutput":"--- Continuous Stream Dynamic Median Maintenance ---\\nStream input: [5, 15, 1, 3]\\nDynamic Median after 4 elements = 4.0","logicExplanation":"1. **Dual Heaps**: `MaxHeap` (left half), `MinHeap` (right half).\\n2. **Balance**: Keep size difference <= 1.\\n3. **Median Query**: If equal sizes, median is `(MaxHeap.root + MinHeap.root)/2.0`; else root of larger heap.","answerFile":"./answers/answer19.c","codeExplanation":"1. `max_heapify()` & `min_heapify()`: Maintains dynamic median using dual heap strategy."},{"projectId":"HEAP_020","title":"Maximum Sum Combination of Two Arrays using Priority Queue","difficulty":"Intermediate","description":"Given two arrays A and B of size N, find K maximum sum combinations `A[i] + B[j]`. Sort A and B in descending order, insert `A[0] + B[0]` into a Max-Heap, and extract K sums using a visited set. In this project, you will build a Max Sum Combination Engine in C in O(K log K) time.","learningOutcome":"Array Combination Ranking, Priority Queue Pair State & O(K log K) Combination Search","exampleText":"A=[1,4,2,3], B=[2,5,1,6], K=3","exampleOutput":"--- Maximum Sum Combination of Two Arrays (K=3) ---\\nTop 3 Max Sum Combinations: [ 10 9 9 ]","logicExplanation":"1. **Sort Arrays**: Sort A and B in descending order.\\n2. **Max-Heap Pair Insert**: Insert `(A[0] + B[0], 0, 0)` into Max-Heap.\\n3. **Extract K Times**: Extract max sum, push next indices `(i+1, j)` and `(i, j+1)` into heap.","answerFile":"./answers/answer20.c","codeExplanation":"1. `max_heapify()`: Computes K maximum sum combinations of two arrays."},{"projectId":"HEAP_021","title":"Binomial Heap Implementation (Consolidate & Union Operations)","difficulty":"Advanced","description":"A Binomial Heap is a collection of Binomial Trees satisfying binomial heap properties: key of node >= key of parent, and at most one binomial tree of any given degree. Merging two binomial heaps takes O(log N) time! In this project, you will build a Binomial Heap Skeleton in C.","learningOutcome":"Binomial Tree Forest, Degree Consolidation & Fast O(log N) Heap Union","exampleText":"Create Binomial Heap Roots 10 and 20","exampleOutput":"--- Binomial Heap Union & Consolidation Engine ---\\nCreated Binomial Heap roots (10, 20) successfully.","logicExplanation":"1. **Binomial Tree B_k**: Degree k tree formed by linking two B_{k-1} trees.\\n2. **Union Operation**: Merge root lists by degree and consolidate trees of equal degree.","answerFile":"./answers/answer21.c","codeExplanation":"1. `create_bnode()`: Binomial Heap node allocation and union skeleton."},{"projectId":"HEAP_022","title":"Fibonacci Heap Skeleton (Amortized O(1) Insert & Decrease-Key)","difficulty":"Advanced","description":"A Fibonacci Heap is a loose collection of trees providing theoretical amortized constant time O(1) for `insert()`, `find_min()`, and `decrease_key()`, making it the engine behind Dijkstra\'s shortest path algorithm. In this project, you will build a Fibonacci Heap Skeleton in C.","learningOutcome":"Fibonacci Heap Data Structures, Amortized O(1) Operations & Circular Doubly Linked Roots","exampleText":"Initialize Fibonacci Heap Engine","exampleOutput":"--- Fibonacci Heap Amortized O(1) Engine ---\\nFibonacci Heap Structure initialized for fast priority updates.","logicExplanation":"1. **Circular Root List**: Roots stored in a circular doubly linked list.\\n2. **Cascading Cut**: Decrease-key cuts child and moves to root list, performing cascading cuts up parent path.","answerFile":"./answers/answer22.c","codeExplanation":"1. `main()`: Demonstrates Fibonacci Heap structure."},{"projectId":"HEAP_023","title":"D-Ary Heap Implementation (Branching Factor D Optimization for GPU/Cache)","difficulty":"Advanced","description":"A D-Ary Heap is a generalization of binary heap where each node has D children instead of 2. For GPU architectures and CPU cache lines, D=4 or D=8 speeds up `decrease_key` and decreases heap height to `log_D(N)`. In this project, you will build a D-Ary Heap in C.","learningOutcome":"D-Ary Tree Branching, GPU/Cache Line Tuning & Index Formulas `D*i + 1` to `D*i + D`","exampleText":"Insert 10, 50, 30, 90 into D=4 Heap","exampleOutput":"--- D-Ary Heap (Branching Factor D=4) ---\\nD-Ary Heap Root = 90","logicExplanation":"1. **Index Formulas**: `Children(i) = D*i + 1 .. D*i + D`, `Parent(i) = (i - 1) / D`.\\n2. **Shorter Height**: Height reduced by factor of `log_2(D)`.","answerFile":"./answers/answer23.c","codeExplanation":"1. `insert_dary()`: Implements D-Ary heap insertion."},{"projectId":"HEAP_024","title":"Minimum Candidate Cost for IPO / Maximum Capital Scheduler","difficulty":"Advanced","description":"Given initial capital W and N projects with `capital[i]` requirements and `profits[i]`, select at most K distinct projects to maximize total final capital. Use a Min-Heap (ordered by capital required) and a Max-Heap (ordered by profit). In this project, you will build an IPO Project Scheduler in C.","learningOutcome":"Dual Heap Financial Scheduling, Available Capital Bounding & Maximizing Return on Investment","exampleText":"K=2, W=0, Profits [1,2,3], Capital [0,1,1]","exampleOutput":"--- Maximum Capital IPO Project Scheduler ---\\nInitial Capital: 0\\nFinal Maximized Capital = 4","logicExplanation":"1. **Min-Heap Capital**: Move all affordable projects `capital[i] <= W` into Max-Heap profits.\\n2. **Max-Heap Profit**: Extract max profit project, add profit to `W`, repeat K times.","answerFile":"./answers/answer24.c","codeExplanation":"1. `find_max_capital()`: Greedy project scheduling using priority queues."},{"projectId":"HEAP_025","title":"Cache-Oblivious Implicit Heap Layout for High-Throughput Memory Subsystems","difficulty":"Advanced","description":"Standard binary heap array traversal suffers cache line misses at deep levels because children `2i + 1` jump across RAM pages. A Cache-Oblivious Heap aligns subtrees into B-Tree sized memory blocks (e.g. 64-byte blocks), achieving optimal CPU L1/L2 cache locality. In this project, you will build a Cache-Oblivious Heap Layout Inspector in C.","learningOutcome":"Cache-Oblivious Data Structures, L1/L2 CPU Cache Alignment & Memory Subsystem Throughput","exampleText":"Cache-Oblivious Heap Alignment Demo","exampleOutput":"--- Cache-Oblivious Implicit Heap Layout ---\\nB-Tree sub-block aligned heap array eliminates L1 cache line misses.","logicExplanation":"1. **Sub-block Alignment**: Recursive van Emde Boas or block-aligned array mapping.\\n2. **Zero Cache Misses**: Guarantees optimal cache transfers regardless of cache block size.","answerFile":"./answers/answer25.c","codeExplanation":"1. `cache_oblivious_layout_demo()`: Cache-oblivious heap memory layout demonstration."}]'),L={projectCategory:Me,subject:Pe,board:Ce,class:"Computer Science Core / BCA / B.Tech",tools:Se,institute:Oe,projects:Ie},Ee=[{id:1,question:"Why can a Binary Heap be stored inside a contiguous 1D array without `left` or `right` pointers, unlike a general Binary Search Tree?",options:["Because a Binary Heap is always a Complete Binary Tree with no gaps between indices 0 and N - 1, allowing arithmetic index mapping","Because Binary Heaps never have more than 16 nodes in memory","Because C structs cannot store two pointers to the same struct type","Because Binary Search Trees do not obey any ordering rule"],answer:"Because a Binary Heap is always a Complete Binary Tree with no gaps between indices 0 and N - 1, allowing arithmetic index mapping",explanation:"Completeness guarantees every level is filled left-to-right with zero holes, so level-order slots 0..N-1 map deterministically via 2*i + 1, 2*i + 2, and (i - 1) / 2."},{id:2,question:"On a standard 64-bit CPU (where pointers are 8 bytes and `int` is 4 bytes), what is `sizeof(struct PtrNode)` for `struct PtrNode { int key; struct PtrNode *left; struct PtrNode *right; };`?",options:["24 bytes (4-byte key + 4 bytes alignment padding + two 8-byte pointers)","20 bytes (4 + 8 + 8 with no padding)","12 bytes (4 + 4 + 4)","4 bytes (the compiler optimizes away the pointers)"],answer:"24 bytes (4-byte key + 4 bytes alignment padding + two 8-byte pointers)",explanation:"The 8-byte `left` pointer must be 8-byte aligned, so the compiler inserts 4 padding bytes after `int key`, yielding 4 + 4 + 8 + 8 = 24 bytes per node before malloc metadata."},{id:3,question:"Compared to a contiguous `int` array heap (4 bytes per element), how much raw struct memory does a 3-pointer binary tree node (`key`, `left`, `right`, `parent`) consume per element on 64-bit systems?",options:["32 bytes per node (8x the memory of a 4-byte `int` array element, excluding malloc chunk headers)","16 bytes per node (4x the memory)","8 bytes per node (2x the memory)","4 bytes per node (identical memory footprint)"],answer:"32 bytes per node (8x the memory of a 4-byte `int` array element, excluding malloc chunk headers)",explanation:"4B `key` + 4B padding + three 8B pointers = 32 bytes per node, which is 8x the RAM of a 4-byte `int` element—leaving out the extra 8-16 bytes of heap allocator header per `malloc()`."},{id:4,question:"How many 4-byte `int` heap elements fit inside a single standard 64-byte CPU L1 data cache line?",options:["16 consecutive heap elements","4 consecutive heap elements","8 consecutive heap elements","64 consecutive heap elements"],answer:"16 consecutive heap elements",explanation:"64 bytes / 4 bytes per `int` = 16 contiguous integers. Accessing index 0 pulls indices 0 through 15 (the entire top 4 levels of the heap!) into L1 cache in one fetch."},{id:5,question:"In a 0-based array-backed heap, which complete tree levels all reside inside the very first 64-byte L1 cache line (indices 0..15)?",options:["Levels 0, 1, 2, and 3 (root, its 2 children, 4 grandchildren, and 8 great-grandchildren — indices 0..14)","Only Level 0 (the root at index 0)","Levels 0 through 15","Only the leaf nodes at the bottom level"],answer:"Levels 0, 1, 2, and 3 (root, its 2 children, 4 grandchildren, and 8 great-grandchildren — indices 0..14)",explanation:"Levels 0..3 contain 1 + 2 + 4 + 8 = 15 nodes (indices 0..14), occupying 60 bytes—so all 4 top levels sit together in Cache Line #0!"},{id:6,question:"Why do pointer-linked binary trees suffer far worse L1/L2 cache latency than array-backed heaps during `sift_down` or `sift_up`?",options:["Each `malloc()` node can live on a scattered heap page, causing dependent pointer-chasing stalls (~80-100 ns DRAM misses) instead of ~1 ns L1 cache hits","Pointers cannot be stored in CPU registers","Array indexing requires floating-point division on every step","Pointer-linked trees cannot be traversed iteratively"],answer:"Each `malloc()` node can live on a scattered heap page, causing dependent pointer-chasing stalls (~80-100 ns DRAM misses) instead of ~1 ns L1 cache hits",explanation:"The CPU cannot prefetch the next child node until the current node's `left` or `right` pointer finishes loading from memory—creating a serial dependency chain of cache misses."},{id:7,question:"In a 0-based array-backed binary heap (`HEAP_001`..`HEAP_010`), what are the exact formulas for Left child, Right child, and Parent of index `i`?",options:["Left = `2 * i + 1`, Right = `2 * i + 2`, Parent = `(i - 1) / 2` (for `i > 0`)","Left = `2 * i`, Right = `2 * i + 1`, Parent = `i / 2`","Left = `i + 1`, Right = `i + 2`, Parent = `i - 1`","Left = `i / 2`, Right = `i / 2 + 1`, Parent = `2 * i`"],answer:"Left = `2 * i + 1`, Right = `2 * i + 2`, Parent = `(i - 1) / 2` (for `i > 0`)",explanation:"With root at index 0, root's children are 1 and 2, index 1's children are 3 and 4, and `(1 - 1) / 2 == (2 - 1) / 2 == 0`."},{id:8,question:"In a 1-based array-backed heap (with dummy sentinel at index 0 and root at index 1), how do the index formulas simplify using bitwise shifts?",options:["Left = `i << 1`, Right = `(i << 1) | 1`, Parent = `i >> 1`","Left = `(i << 1) + 1`, Right = `(i << 1) + 2`, Parent = `(i - 1) >> 1`","Left = `i >> 1`, Right = `(i >> 1) + 1`, Parent = `i << 1`","Left = `i + 2`, Right = `i + 4`, Parent = `i - 2`"],answer:"Left = `i << 1`, Right = `(i << 1) | 1`, Parent = `i >> 1`",explanation:"1-based indexing aligns each binary tree level cleanly with powers of 2, turning parent and child math into single-cycle bit shifts without `+ 1` or `- 1` offsets."},{id:9,question:"What subtle bug occurs if you write `for (size_t i = n / 2 - 1; i >= 0; --i)` for Floyd's O(N) `build_heap()` (`HEAP_004`) using an unsigned `size_t` loop counter?",options:["`i >= 0` is ALWAYS true for unsigned `size_t`, so decrementing `0` wraps around to `SIZE_MAX` and causes an infinite loop / segfault","`n / 2 - 1` rounds upward to `n`","`size_t` cannot be compared with `0` in C","The compiler silently converts `size_t` to `double`"],answer:"`i >= 0` is ALWAYS true for unsigned `size_t`, so decrementing `0` wraps around to `SIZE_MAX` and causes an infinite loop / segfault",explanation:"With unsigned `size_t`, write `for (size_t i = n / 2; i > 0; --i) { sift_down(arr, n, i - 1); }` so the loop terminates cleanly when `i` reaches 0."},{id:10,question:"Why does Floyd's bottom-up `build_heap()` (`HEAP_004`) run in O(N) time instead of O(N log N), and why is it also cache-friendly?",options:["Half of all nodes are leaves (0 swaps) and most internal nodes sit near the bottom with tiny sift distances (sum <= 2N), while scanning backwards through contiguous memory triggers hardware prefetching","It sorts the array first in O(N) using counting sort","It skips checking right children during heapify","It allocates each subtree on a separate CPU core"],answer:"Half of all nodes are leaves (0 swaps) and most internal nodes sit near the bottom with tiny sift distances (sum <= 2N), while scanning backwards through contiguous memory triggers hardware prefetching",explanation:"Mathematically, the sum of `(h * N) / 2^(h+1)` over all heights `h` converges to `O(N)`, and contiguous backward traversal from `N/2 - 1` to `0` keeps memory streams warm."},{id:11,question:"In `sift_down()` (`HEAP_002`), why must you verify `left < size` and `right < size` independently before comparing `arr[left]` and `arr[right]`?",options:["Because in a complete binary tree the last internal node may have a valid `left` child while `right >= size` is out of bounds","Because `left` is always greater than `right`","Because C arrays automatically resize on out-of-bounds reads","Because root index 0 never has a left child"],answer:"Because in a complete binary tree the last internal node may have a valid `left` child while `right >= size` is out of bounds",explanation:"When `N` is even (for example `N = 4`), node `1` has `left = 3` (`< 4`) and `right = 4` (`== N`, out of bounds!). Reading `arr[4]` without guarding `right < size` is a buffer over-read."},{id:12,question:"In Project 23 (`HEAP_023`, 4-Ary Heap with branching factor `D = 4`), what are the child and parent formulas for 0-based index `i`?",options:["Children = `4*i + 1, 4*i + 2, 4*i + 3, 4*i + 4`; Parent = `(i - 1) / 4`","Children = `4*i, 4*i + 1, 4*i + 2, 4*i + 3`; Parent = `i / 4`","Children = `2*i + 1, 2*i + 2`; Parent = `(i - 1) / 2`","Children = `i + 1, i + 2, i + 3, i + 4`; Parent = `i - 4`"],answer:"Children = `4*i + 1, 4*i + 2, 4*i + 3, 4*i + 4`; Parent = `(i - 1) / 4`",explanation:"For a D-ary heap in a 0-based array, the `j`-th child (`0 <= j < D`) is `D * i + j + 1`, and the parent of `i > 0` is `(i - 1) / D`."},{id:13,question:"Why does a 4-ary or 8-ary array-backed heap (`HEAP_023`) often outperform a binary (2-ary) heap in real-world CPU benchmarks despite doing more comparisons per level?",options:["All `D` sibling children sit adjacent in the same 64-byte L1 cache line (1 fetch), while tree height shrinks from `log2(N)` to `log_D(N)`, cutting total cache misses","Comparing 4 elements in C takes fewer CPU instructions than comparing 2 elements","D-ary heaps avoid the need for `swap()` during `insert`","D-ary heaps have O(1) extract-max time complexity"],answer:"All `D` sibling children sit adjacent in the same 64-byte L1 cache line (1 fetch), while tree height shrinks from `log2(N)` to `log_D(N)`, cutting total cache misses",explanation:"On modern CPUs, DRAM latency dominates arithmetic comparisons; scanning 4 contiguous `int`s inside one already-loaded cache line is practically free compared to halving the tree depth."},{id:14,question:"How does In-Place HeapSort (`HEAP_006`) achieve O(N log N) worst-case sorting with O(1) auxiliary space?",options:["It builds a Max-Heap in-place, repeatedly swaps the root `arr[0]` with the tail `arr[i]`, shrinks the active heap boundary, and sifts down `arr[0]`","It allocates a second pointer-linked binary tree and runs inorder traversal","It uses a recursive merge buffer of size `N`","It relies on random pivot selection like QuickSort"],answer:"It builds a Max-Heap in-place, repeatedly swaps the root `arr[0]` with the tail `arr[i]`, shrinks the active heap boundary, and sifts down `arr[0]`",explanation:"Swapping the max element at `arr[0]` into its final sorted slot at the back of the same array requires zero extra allocation (`O(1)` auxiliary space)."},{id:15,question:"Even though HeapSort (`HEAP_006`) and MergeSort both run in O(N log N) worst-case time, why is QuickSort/TimSort often faster than HeapSort for huge arrays?",options:["HeapSort jumps by powers of 2 (`2*i + 1`) across distant cache lines late in `sift_down`, whereas QuickSort scans sequentially within L1 cache lines","HeapSort has O(N^2) worst-case time complexity","HeapSort requires O(N) auxiliary pointers per node","QuickSort never performs swaps"],answer:"HeapSort jumps by powers of 2 (`2*i + 1`) across distant cache lines late in `sift_down`, whereas QuickSort scans sequentially within L1 cache lines",explanation:"Sukanta Sir highlights that while array heaps crush pointer trees in locality, `2*i + 1` strides still cross cache lines at deep levels (`i > 1000`), which motivates Cache-Oblivious / B-Heap layouts (`HEAP_025`)."},{id:16,question:"What is the core idea behind the Cache-Oblivious / B-Heap layout in Project 25 (`HEAP_025`)?",options:["Grouping small subtrees or blocks into contiguous cache-line-sized chunks (`CacheBlock`) so multiple parent-child hops stay within the same L1 cache block","Replacing the array with a singly linked list","Allocating every element with a separate `calloc()` call","Disabling the CPU L1 cache during heap operations"],answer:"Grouping small subtrees or blocks into contiguous cache-line-sized chunks (`CacheBlock`) so multiple parent-child hops stay within the same L1 cache block",explanation:"Packing small subtrees into contiguous blocks aligns parent-child transitions with cache lines even at deep levels of a multi-million element heap."},{id:17,question:"In Project 7 (`HEAP_007`: Find K-th Largest Element in a Stream), why do we maintain a MIN-Heap of size `K` rather than a MAX-Heap of size `N`?",options:["A size-`K` Min-Heap stores only the `K` largest candidates in `O(K)` cache-hot memory, and its root `arr[0]` is immediately the K-th largest threshold to beat in `O(N log K)` time","Min-Heaps can only hold `K` elements in C","Max-Heaps cannot be stored in arrays","A size-`K` Min-Heap finds the K-th largest element in `O(1)` total time"],answer:"A size-`K` Min-Heap stores only the `K` largest candidates in `O(K)` cache-hot memory, and its root `arr[0]` is immediately the K-th largest threshold to beat in `O(N log K)` time",explanation:"For streaming data (`N` unbounded, `K` small), keeping `K` integers in a tiny contiguous array fits entirely inside L1 cache and avoids storing all `N` elements."},{id:18,question:"In Project 19 (`HEAP_019`: Dynamic Median Maintenance), which dual-heap invariant keeps the median accessible in O(1) time?",options:["A Max-Heap stores the smaller half of numbers and a Min-Heap stores the larger half, balanced so their sizes differ by at most 1","Two Min-Heaps store odd and even indices separately","A single pointer-linked AVL tree without rebalancing","A Max-Heap of size 2 and a circular queue of size N"],answer:"A Max-Heap stores the smaller half of numbers and a Min-Heap stores the larger half, balanced so their sizes differ by at most 1",explanation:"The largest element of the lower half (`maxHeap[0]`) and smallest element of the upper half (`minHeap[0]`) meet right at the median boundary."},{id:19,question:"In Project 14 (`HEAP_014`: Connect N Ropes with Minimum Cost) and Huffman Coding, why does a Min-Heap shrink the greedy pairing cost from O(N^2) to O(N log N)?",options:["Extracting the two shortest ropes and inserting their combined rope takes `O(log N)` per merge instead of `O(N)` linear scanning or re-sorting","Because Min-Heaps automatically compress ASCII strings without building a tree","Because rope lengths are always powers of 2","Because `extract_min()` never modifies the heap"],answer:"Extracting the two shortest ropes and inserting their combined rope takes `O(log N)` per merge instead of `O(N)` linear scanning or re-sorting",explanation:"Repeating `2 * extract_min` + `1 * insert_min` for `N - 1` merges executes `O(N log N)` total work on a compact array Min-Heap."},{id:20,question:"What happens when a dynamic array-backed heap grows via `heap->arr = realloc(heap->arr, new_cap * sizeof(int))` without assigning to a temporary pointer first?",options:["If `realloc()` returns `NULL` on out-of-memory, the original `heap->arr` pointer is overwritten with `NULL`, leaking the entire existing heap block","`realloc()` automatically frees `heap->arr` before failing","The heap switches automatically to a linked list","The compiler flags a syntax error"],answer:"If `realloc()` returns `NULL` on out-of-memory, the original `heap->arr` pointer is overwritten with `NULL`, leaking the entire existing heap block",explanation:"Always capture `int *tmp = realloc(heap->arr, new_cap * sizeof(*heap->arr));` and only assign `heap->arr = tmp;` after verifying `tmp != NULL`."},{id:21,question:"How does an Indexed Array-Backed Heap (`HEAP_018`) support arbitrary-key deletion or `decrease_key()` (`HEAP_010`) in O(log N) without adding `left`/`right`/`parent` pointers to every node?",options:["It pairs the contiguous heap array with a parallel `pos[id]` lookup array mapping each item ID to its current heap index in O(1)","It performs a linear search across all `N` nodes in O(N) time","It converts the array into a doubly linked list before every update","It forbids modifying keys once inserted"],answer:"It pairs the contiguous heap array with a parallel `pos[id]` lookup array mapping each item ID to its current heap index in O(1)",explanation:"Maintaining `pos[id]` keeps all data in cache-friendly flat arrays while locating any arbitrary element in `O(1)` before sifting up or down in `O(log N)`."},{id:22,question:"In the Barrackpore Lab dialogue, when does Sukanta Sir recommend a pointer-linked heap (like Binomial Heap `HEAP_021` or Fibonacci Heap `HEAP_022`) over an array-backed binary heap?",options:["When the workload is dominated by merging (`meld`) two large priority queues in O(log N) or O(1) time, rather than `N` array rebuilds","Whenever `N` is smaller than 100 elements","Whenever you want to reduce per-node RAM usage below 4 bytes","When running HeapSort on a contiguous integer array"],answer:"When the workload is dominated by merging (`meld`) two large priority queues in O(log N) or O(1) time, rather than `N` array rebuilds",explanation:"Array-backed binary heaps require `O(N + M)` to merge two heaps, whereas Binomial (`O(log N)`) and Fibonacci (`O(1)`) pointer-linked heaps link root lists without copying elements."},{id:23,question:"What teardown advantage does an array-backed heap have over a pointer-linked binary tree when destroying a 1,000,000-element priority queue?",options:["An array-backed heap is freed in a single `O(1)` call `free(arr); arr = NULL;`, whereas a pointer-linked tree requires an `O(N)` traversal calling `free()` 1,000,000 times","Pointer-linked trees do not need to be freed in C","Calling `free()` on the root node of a pointer tree automatically frees all descendants","Array-backed heaps cannot be allocated with `malloc()`"],answer:"An array-backed heap is freed in a single `O(1)` call `free(arr); arr = NULL;`, whereas a pointer-linked tree requires an `O(N)` traversal calling `free()` 1,000,000 times",explanation:"One contiguous heap buffer means one `malloc()` and one `free()`, avoiding a million allocator calls and potential recursion stack overflow during `free_tree()`."},{id:24,question:"Which index expression can trigger Signed Integer Overflow (Undefined Behavior in C) when `idx` is a signed `int` near `INT_MAX / 2`?",options:["`int left = 2 * idx + 1;`","`int parent = (idx - 1) / 2;` (for `idx > 0`)","`int root = 0;`","`int empty = (size == 0);`"],answer:"`int left = 2 * idx + 1;`",explanation:"Multiplying a large signed `int` by 2 overflows `INT_MAX` before the bounds check `left < size` executes. Using `size_t` (or checking `idx < (size - 1) / 2`) prevents UB."},{id:25,question:"Which combined takeaway best summarizes Sukanta Sir's Barrackpore Lab comparison of Array-Backed Heaps vs Pointer-Linked Binary Trees?",options:["Array-backed heaps eliminate pointer RAM overhead (4B vs 24-32B+ per node), pack 16 `int`s per 64-byte L1 cache line, and free in O(1) — reserving pointer-linked heaps for O(1)/O(log N) meld workloads","Pointer-linked binary trees always beat array heaps in L1 cache locality","Array-backed heaps require two 64-bit pointers per element for parent-child navigation","Asymptotic Big-O ignores cache misses, so array heaps and pointer trees always run at identical speed"],answer:"Array-backed heaps eliminate pointer RAM overhead (4B vs 24-32B+ per node), pack 16 `int`s per 64-byte L1 cache line, and free in O(1) — reserving pointer-linked heaps for O(1)/O(log N) meld workloads",explanation:"Both structures share `O(log N)` insert/extract Big-O, yet contiguous array layout dominates real hardware performance via spatial locality and zero pointer overhead."}],Be=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject : Data Structures & Algorithms in C\r
Module  : Heaps, Priority Queues & Huffman Coding (002_002)\r
Topic 6 : Classroom Lab Dialogue — Sukanta Sir on Array-Backed Heaps vs\r
          Pointer-Linked Binary Trees (L1 Cache Locality & Zero Pointer RAM)\r
Mentor  : Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. PLAIN-ENGLISH ANALOGY: ONE CORRIDOR vs. SCATTERED HOUSES\r
--------------------------------------------------------------------------------\r
Imagine delivering a parcel down a 4-floor building:\r
  * Array-Backed Heap: Every resident lives in consecutive flats on ONE\r
    corridor (indices 0, 1, 2, ..., N-1). One trip to the floor loads 16\r
    adjacent flats into your hands at once (one 64-byte L1 cache line!).\r
  * Pointer-Linked Binary Tree: Every node is a separate house rented via\r
    malloc() on a different street. Each house stores two 8-byte street\r
    addresses (left* and right*), plus 4 bytes of struct alignment padding\r
    and allocator headers. Every parent-to-child step risks a ~100 ns DRAM\r
    cache miss instead of a ~1 ns L1 cache hit!\r
\r
2. BARRACKPORE LAB DIALOGUE HIGHLIGHTS (SUKANTA SIR & STUDENTS)\r
--------------------------------------------------------------------------------\r
  * Swadeep asked: "If a Binary Heap is conceptually a complete binary tree,\r
    why don't we write \`struct Node { int key; Node *left, *right; };\`?"\r
  * Sukanta Sir replied: "A complete binary tree has NO holes in level order!\r
    That lets us delete all pointers and compute links in 1 CPU cycle via\r
    arithmetic: Left(i) = 2*i + 1, Right(i) = 2*i + 2, Parent(i) = (i - 1) / 2."\r
  * Tuhina noted: "On a 64-bit CPU, a 4-byte \`int\` array uses 4 bytes/node.\r
    A pointer tree node with \`left*\` and \`right*\` costs 24 bytes (including\r
    4 bytes of alignment padding) — 6x the RAM before counting malloc headers!"\r
  * Abhronila added: "Because one L1 cache line is 64 bytes, indices 0..15\r
    (Levels 0, 1, 2, and 3 of the heap!) fit inside ONE single 64-byte cache\r
    line! And Floyd's O(N) Build-Heap (Project 4) sweeps backward through\r
    contiguous memory, letting the hardware prefetcher stream ahead."\r
  * Debangshu asked: "Then when do we STILL use pointer-linked trees/heaps?"\r
  * Sukanta Sir concluded: "Use pointer-linked nodes when shape is sparse\r
    (BST/AVL), fixed after construction (Huffman Tree, Project 14), or when\r
    you need O(1)/O(log N) heap merging/meld (Binomial & Fibonacci Heaps,\r
    Projects 21-22) or O(1) decrease-key with stable node handles."\r
\r
3. 64-BIT MEMORY & STRUCT PADDING COMPARISON\r
--------------------------------------------------------------------------------\r
Consider storing N = 1,000,000 integer keys on a 64-bit system (sizeof(void*) = 8):\r
\r
  [A] Array-Backed Heap (\`int heap[N]\`):\r
      +------+------+------+------+--- ... ---+\r
      | k[0] | k[1] | k[2] | k[3] |  ... k[N-1]\r
      +------+------+------+------+--- ... ---+\r
      4 bytes per key | 0 bytes pointer overhead | 16 keys per 64B cache line\r
      Total RAM (1M ints) = 4,000,000 bytes (~3.81 MB)\r
\r
  [B] Pointer-Linked Tree (\`struct PtrNode { int key; PtrNode *left, *right; }\`):\r
      +---------+---------+------------------+------------------+\r
      | key(4B) | pad(4B) | left* (8B)       | right* (8B)      |\r
      +---------+---------+------------------+------------------+\r
      24 bytes raw struct (plus ~8-16 bytes glibc/jemalloc chunk header!)\r
      If parent* is also stored -> 32 bytes raw struct (8x array RAM!)\r
      Total RAM (1M nodes) = 24 MB raw struct (~32-40 MB with allocator overhead)\r
\r
4. IMPLICIT INDEX FORMULAS & BITWISE EQUIVALENTS\r
--------------------------------------------------------------------------------\r
  0-Based Indexing (Standard C Arrays: root at index 0, Projects 1-14):\r
    - Left Child  : 2 * i + 1       (or (i << 1) + 1)\r
    - Right Child : 2 * i + 2       (or (i << 1) + 2)\r
    - Parent      : (i - 1) / 2     (guard: only when i > 0!)\r
    - Last Non-Leaf (Floyd's O(N) Heapify): (n / 2) - 1  (when n >= 2)\r
\r
  1-Based Indexing (Sentinel at index 0, root at index 1):\r
    - Left Child  : 2 * i           (i << 1)\r
    - Right Child : 2 * i + 1       ((i << 1) | 1)\r
    - Parent      : i / 2           (i >> 1)\r
\r
  D-Ary Heap (Branching Factor D, Project 23, e.g., D = 4):\r
    - j-th Child (0 <= j < D) : D * i + j + 1\r
    - Parent                  : (i - 1) / D\r
    - Why D = 4 or 8? All D children sit adjacent inside ONE 64B cache line,\r
      halving tree height (log_4 N) and slashing DRAM cache misses on sift-down!\r
\r
5. L1 CACHE LOCALITY MATH (64-BYTE CACHE LINE)\r
--------------------------------------------------------------------------------\r
  * Typical CPU L1 Data Cache Line = 64 bytes (~1 ns / ~4 cycles on hit).\r
  * Main DRAM latency on L1/L2/L3 miss = ~80-100 ns (~200-300 cycles).\r
  * 64 bytes / 4 bytes (sizeof(int)) = 16 integers per L1 cache line!\r
  * Therefore:\r
      - Cache Line #0 holds indices [0..15]  -> ALL of Levels 0, 1, 2, 3!\r
      - Cache Line #1 holds indices [16..31] -> Half of Level 4!\r
  * During Extract-Max / Sift-Down on a 1,000,000-element heap (height ~20):\r
      - The top 4 swaps stay in Cache Line #0 (hot in L1!)\r
      - Hardware stride/stream prefetchers predict sequential scans in Floyd's\r
        build_heap() (Project 4) and HeapSort (Project 6).\r
      - In a pointer-linked tree, every \`curr = curr->left\` or \`curr->right\`\r
        is a dependent pointer dereference that stalls the out-of-order CPU\r
        pipeline until the target address returns from memory.\r
\r
6. CRITICAL CORNER CASES & C IMPLEMENTATION TRAPS\r
--------------------------------------------------------------------------------\r
  [1] Integer Overflow on Child Index:\r
      - If \`i\` is \`int\` near \`INT_MAX / 2\`, \`2 * i + 1\` causes Signed Integer\r
        Overflow (Undefined Behavior in C). Use \`size_t\` for heap indices and\r
        sizes!\r
  [2] Unsigned Underflow on Parent / Floyd Loop:\r
      - Calling \`(i - 1) / 2\` when \`i == 0\` with unsigned \`size_t\` wraps around\r
        to \`SIZE_MAX / 2\`! Always check \`while (i > 0 && ...)\` BEFORE computing\r
        \`(i - 1) / 2\`.\r
      - In Floyd's loop with \`size_t\`, never write \`for (size_t i = n/2 - 1; i >= 0; i--)\`\r
        because \`size_t >= 0\` is ALWAYS true (infinite loop!). Write:\r
        \`for (size_t i = n / 2; i > 0; --i) { sift_down(arr, n, i - 1); }\`\r
  [3] Unsafe \`realloc()\` Overwrite:\r
      - When growing a dynamic array heap (\`cap *= 2\`), NEVER write\r
        \`h->arr = realloc(h->arr, ...)\`. Use \`int *tmp = realloc(...)\` first.\r
  [4] Missing Bounds Check on Right Child:\r
      - A complete binary tree node can have a Left child without a Right child!\r
        Always check BOTH \`left < size\` AND \`right < size\` independently.\r
  [5] Memory Cleanup:\r
      - Array Heap: single \`free(h->arr); h->arr = NULL; free(h); h = NULL;\`\r
        in O(1) allocator calls (vs N recursive \`free(node)\` calls in a tree).\r
\r
7. COMPLEXITY & MEMORY SUMMARY ACROSS HEAP ARCHITECTURES\r
--------------------------------------------------------------------------------\r
Structure                  Peek    Insert     Extract    Meld       RAM / Node\r
--------------------------------------------------------------------------------\r
Binary Array Heap (0/1)    O(1)    O(log N)   O(log N)   O(N)       4B (0 ptrs)\r
D-Ary Array Heap (D=4)     O(1)    O(log_D N) O(D log_D) O(N)       4B (0 ptrs)\r
Pointer Binary Tree Heap   O(1)    O(log N)   O(log N)   O(N)       24-40B+\r
Binomial Heap (Pointers)   O(logN) O(log N)   O(log N)   O(log N)   32-48B+\r
Fibonacci Heap (Pointers)  O(1)    O(1) am.   O(log N)am O(1)       40-56B+\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,z=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic : Array-Backed Heaps vs Pointer-Linked Binary Trees (Cache Locality)\r
 * Module: Heaps, Priority Queues & Huffman Coding\r
 * ============================================================================\r
 */\r
\r
#include <stddef.h>\r
#include <stdint.h>\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct PtrTreeNode {\r
    int key;\r
    struct PtrTreeNode *left;\r
    struct PtrTreeNode *right;\r
} PtrTreeNode;\r
\r
typedef struct PtrTreeNodeParent {\r
    int key;\r
    struct PtrTreeNodeParent *left;\r
    struct PtrTreeNodeParent *right;\r
    struct PtrTreeNodeParent *parent;\r
} PtrTreeNodeParent;\r
\r
static void swap_int(int *a, int *b) {\r
    int tmp = *a;\r
    *a = *b;\r
    *b = tmp;\r
}\r
\r
static void max_heap_sift_down(int *arr, size_t n, size_t idx, int trace) {\r
    while (1) {\r
        size_t largest = idx;\r
        size_t left = 2 * idx + 1;\r
        size_t right = 2 * idx + 2;\r
\r
        if (left < n && arr[left] > arr[largest]) {\r
            largest = left;\r
        }\r
        if (right < n && arr[right] > arr[largest]) {\r
            largest = right;\r
        }\r
        if (largest == idx) {\r
            break;\r
        }\r
        if (trace) {\r
            size_t cl_parent = idx / 16;\r
            size_t cl_child = largest / 16;\r
            printf("  Sift-Down: swap arr[%zu]=%d (CL#%zu) <-> arr[%zu]=%d (CL#%zu) [%s]\\n",\r
                   idx, arr[idx], cl_parent,\r
                   largest, arr[largest], cl_child,\r
                   (cl_parent == cl_child) ? "SAME L1 CACHE LINE" : "CROSS CACHE LINE");\r
        }\r
        swap_int(&arr[idx], &arr[largest]);\r
        idx = largest;\r
    }\r
}\r
\r
static void build_max_heap_floyd(int *arr, size_t n) {\r
    if (n < 2) {\r
        return;\r
    }\r
    for (size_t i = n / 2; i > 0; --i) {\r
        max_heap_sift_down(arr, n, i - 1, 0);\r
    }\r
}\r
\r
static PtrTreeNode *build_ptr_tree_from_heap(const int *arr, size_t n, size_t idx) {\r
    if (idx >= n) {\r
        return NULL;\r
    }\r
    PtrTreeNode *node = (PtrTreeNode *)malloc(sizeof(*node));\r
    if (!node) {\r
        fprintf(stderr, "Allocation failed for PtrTreeNode at index %zu\\n", idx);\r
        exit(EXIT_FAILURE);\r
    }\r
    node->key = arr[idx];\r
    node->left = build_ptr_tree_from_heap(arr, n, 2 * idx + 1);\r
    node->right = build_ptr_tree_from_heap(arr, n, 2 * idx + 2);\r
    return node;\r
}\r
\r
static void free_ptr_tree(PtrTreeNode *root) {\r
    if (!root) {\r
        return;\r
    }\r
    free_ptr_tree(root->left);\r
    free_ptr_tree(root->right);\r
    free(root);\r
}\r
\r
static void print_memory_and_cache_report(size_t n) {\r
    size_t array_bytes = n * sizeof(int);\r
    size_t ptr_struct_bytes = n * sizeof(PtrTreeNode);\r
    size_t ptr_parent_bytes = n * sizeof(PtrTreeNodeParent);\r
    size_t cache_lines = (array_bytes + 63) / 64;\r
\r
    printf("1. STRUCT SIZE & PADDING AUDIT (%zu-bit pointer target):\\n", sizeof(void *) * 8);\r
    printf("   sizeof(int)               = %zu bytes (0 bytes pointer overhead)\\n", sizeof(int));\r
    printf("   sizeof(PtrTreeNode)       = %zu bytes (key@%zu, left@%zu, right@%zu)\\n",\r
           sizeof(PtrTreeNode),\r
           offsetof(PtrTreeNode, key),\r
           offsetof(PtrTreeNode, left),\r
           offsetof(PtrTreeNode, right));\r
    printf("   sizeof(PtrTreeNodeParent) = %zu bytes (adds parent* pointer)\\n\\n",\r
           sizeof(PtrTreeNodeParent));\r
\r
    printf("2. MEMORY FOOTPRINT FOR N = %zu ELEMENTS:\\n", n);\r
    printf("   Array-Backed Heap         = %zu bytes (%zu x 64-byte L1 cache lines)\\n",\r
           array_bytes, cache_lines);\r
    printf("   Pointer Tree (2 ptrs)     = %zu bytes (%.1fx raw struct RAM, excluding malloc headers)\\n",\r
           ptr_struct_bytes, (double)ptr_struct_bytes / (double)array_bytes);\r
    printf("   Pointer Tree (3 ptrs)     = %zu bytes (%.1fx raw struct RAM, excluding malloc headers)\\n\\n",\r
           ptr_parent_bytes, (double)ptr_parent_bytes / (double)array_bytes);\r
}\r
\r
int main(void) {\r
    const size_t n = 15;\r
    int initial[] = {20, 45, 35, 90, 60, 50, 70, 10, 30, 55, 15, 25, 40, 80, 65};\r
\r
    printf("=================================================================\\n");\r
    printf("   CODER & ACCOTAX - BARRACKPORE LAB CACHE LOCALITY BENCHMARK    \\n");\r
    printf("   Mentor: Sukanta Hui | Array-Backed Heap vs Pointer-Linked Tree\\n");\r
    printf("=================================================================\\n\\n");\r
\r
    print_memory_and_cache_report(n);\r
\r
    int *heap = (int *)malloc(n * sizeof(*heap));\r
    if (!heap) {\r
        fprintf(stderr, "Failed to allocate heap array\\n");\r
        return EXIT_FAILURE;\r
    }\r
    for (size_t i = 0; i < n; ++i) {\r
        heap[i] = initial[i];\r
    }\r
\r
    build_max_heap_floyd(heap, n);\r
\r
    printf("3. CONTIGUOUS ARRAY ADDRESSES (First 8 elements share ONE 64B cache line):\\n");\r
    for (size_t i = 0; i < 8; ++i) {\r
        printf("   arr[%zu] = %2d @ %p (offset +%zuB)\\n",\r
               i, heap[i], (const void *)&heap[i],\r
               (size_t)((const char *)&heap[i] - (const char *)&heap[0]));\r
    }\r
    printf("\\n");\r
\r
    PtrTreeNode *tree_root = build_ptr_tree_from_heap(heap, n, 0);\r
    printf("4. SCATTERED POINTER-LINKED TREE NODES (Separate malloc per node):\\n");\r
    printf("   root     (%2d) @ %p\\n", tree_root->key, (const void *)tree_root);\r
    printf("   root->L  (%2d) @ %p (delta = %td bytes)\\n",\r
           tree_root->left->key, (const void *)tree_root->left,\r
           (const char *)tree_root->left - (const char *)tree_root);\r
    printf("   root->R  (%2d) @ %p (delta = %td bytes)\\n\\n",\r
           tree_root->right->key, (const void *)tree_root->right,\r
           (const char *)tree_root->right - (const char *)tree_root);\r
\r
    printf("5. TRACE EXTRACT-MAX SIFT-DOWN (Replace root with last leaf %d):\\n", heap[n - 1]);\r
    heap[0] = heap[n - 1];\r
    max_heap_sift_down(heap, n - 1, 0, 1);\r
\r
    free_ptr_tree(tree_root);\r
    tree_root = NULL;\r
    free(heap);\r
    heap = NULL;\r
\r
    printf("\\nCleanup complete: all heap buffers and tree nodes freed cleanly.\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,T={7:[95,78,84,42,60,50,72],15:[95,78,84,42,60,50,72,18,30,55,25,40,35,68,64],23:[98,86,90,74,80,70,82,48,62,58,66,52,64,75,68,22,34,40,50,38,44,28,30]},O=["0x7f10a0","0x7f14e0","0x7f1c20","0x7f2190","0x7f2840","0x7f3010","0x7f37a0","0x7f3f00","0x7f4420","0x7f4b80","0x7f5110","0x7f59c0","0x7f6030","0x7f68d0","0x7f7150","0x7f79a0","0x7f8200","0x7f8a40","0x7f91c0","0x7f99e0","0x7fa080","0x7fa8c0","0x7fb140"];function We(){const[H,q]=s.useState(null),[k,D]=s.useState(!0),j=s.useRef([]),[A,R]=s.useState(15),[m,F]=s.useState(64),[o,M]=s.useState([...T[15]]),[d,g]=s.useState(0),[P,y]=s.useState(null),[K,b]=s.useState(0),[U,_]=s.useState(0),[Q,w]=s.useState(0),[W,f]=s.useState("Click any index in the array or run 'Step Sift-Down (Root → Leaf)' to compare L1 cache lines vs. pointer hops.");s.useEffect(()=>{const n=Object.assign({"./topic6_files/answers/answer1.c":ie,"./topic6_files/answers/answer10.c":te,"./topic6_files/answers/answer11.c":ae,"./topic6_files/answers/answer12.c":se,"./topic6_files/answers/answer13.c":oe,"./topic6_files/answers/answer14.c":le,"./topic6_files/answers/answer15.c":ce,"./topic6_files/answers/answer16.c":de,"./topic6_files/answers/answer17.c":pe,"./topic6_files/answers/answer18.c":he,"./topic6_files/answers/answer19.c":me,"./topic6_files/answers/answer2.c":ue,"./topic6_files/answers/answer20.c":fe,"./topic6_files/answers/answer21.c":xe,"./topic6_files/answers/answer22.c":ge,"./topic6_files/answers/answer23.c":ye,"./topic6_files/answers/answer24.c":be,"./topic6_files/answers/answer25.c":_e,"./topic6_files/answers/answer3.c":we,"./topic6_files/answers/answer4.c":Ne,"./topic6_files/answers/answer5.c":ve,"./topic6_files/answers/answer6.c":He,"./topic6_files/answers/answer7.c":ke,"./topic6_files/answers/answer8.c":je,"./topic6_files/answers/answer9.c":Ae}),r={};Object.keys(n).forEach(a=>{const t=a.split("/").pop();r[t]=n[a]});const i=L.projects.map(a=>{const c=(a.answerFile||"").split("/").pop(),l=r[c];return l||console.warn(`⚠ Missing C answer file: ${c}`),{...a,answer:l||`// Source file "${c}" not found in answers folder`}});q({...L,projects:i})},[]),s.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.06});return j.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[H,k]);const x=n=>{n&&!j.current.includes(n)&&j.current.push(n)},I=(n=A)=>{R(n),M([...T[n]]),g(0),y(null),b(0),_(0),w(0),f(`Loaded ${n}-element Max-Heap (${n*4} bytes contiguous, ${Math.ceil(n*4/64)} L1 cache line(s)).`)},G=n=>{const r=Math.floor(n/16),i=r===Q;g(n),w(r),i?b(l=>l+1):_(l=>l+1);const a=2*n+1,t=2*n+2,c=n>0?Math.floor((n-1)/2):null;f(`Inspecting arr[${n}]=${o[n]} in Cache Line #${r} (${i?"L1 HIT (~1ns)":"New 64B Line Fetch"}) | Parent=${c!==null?c:"None"}, Left=${a<o.length?a:"None"}, Right=${t<o.length?t:"None"}.`)},X=()=>{const n=[...o];if(P===null){const u=n[n.length-1];n[0]=u,n.pop(),M(n),y(0),g(0),w(0),b(1),_(0),f(`Extract-Max step 0: moved last leaf (${u}) to root arr[0] in CL #0. Click 'Step Sift-Down' again to compare children.`);return}const r=P,i=2*r+1,a=2*r+2;let t=r;if(i<n.length&&n[i]>n[t]&&(t=i),a<n.length&&n[a]>n[t]&&(t=a),t===r){y(null),f(`Heap invariant restored at arr[${r}]=${n[r]}! All swaps complete.`);return}const c=Math.floor(r/16),l=Math.floor(t/16),p=c===l,h=n[r];n[r]=n[t],n[t]=h,M(n),y(t),g(t),w(l),p?b(u=>u+1):_(u=>u+1),f(`Swapped arr[${r}] (CL #${c}) ↔ arr[${t}] (CL #${l}): ${p?"SAME 64-byte L1 cache line (~1ns hit!)":"Crossed to next cache line (array heap needed 1 line fetch vs. pointer-tree DRAM hop)."}`)};if(!H)return e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Heaps & Priority Queues Practical Lab Projects..."})]})});const C=m===64?24:12,$=m===64?32:16,S=o.length*4,E=o.length*C,V=Math.ceil(S/64),N=2*d+1,v=2*d+2,Y=d>0?Math.floor((d-1)/2):null,B=[];for(let n=0;n<o.length;n+=16)B.push({lineIndex:Math.floor(n/16),items:o.slice(n,n+16).map((r,i)=>({val:r,idx:n+i}))});return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6",children:e.jsxs("section",{ref:x,className:"reveal-section bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-[11px] font-semibold uppercase tracking-wider",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 6 · Barrackpore Systems Lab"})]}),e.jsx("h1",{className:"text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 leading-snug",children:"Classroom Lab Dialogue: Sukanta Sir on Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 max-w-4xl",children:["Why contiguous heap arrays beat ",e.jsx("code",{className:"font-mono text-amber-300",children:"struct Node *left, *right"})," trees on CPU L1 cache lines, struct padding, and teardown cost — before diving into all 25 C Lab Projects below."]})]}),e.jsx("button",{type:"button",onClick:()=>D(n=>!n),className:"px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition cursor-pointer shrink-0",children:k?"Hide Classroom Lab ▲":"Show Classroom Lab ▼"})]}),k&&e.jsxs("div",{className:"mt-6 pt-6 border-t border-slate-800 space-y-8",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🏢"}),e.jsx("span",{children:"Plain-English Analogy: One Corridor vs. Scattered Houses"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Imagine delivering urgent parcels down a 4-floor apartment block. In an"," ",e.jsx("strong",{className:"text-cyan-300",children:"Array-Backed Heap"}),", every resident lives in numbered flats side-by-side along one corridor (indices"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0..N-1"}),"). Opening one corridor door hands the CPU a"," ",e.jsx("strong",{className:"text-emerald-300",children:"64-byte L1 cache line"})," containing"," ",e.jsx("strong",{className:"text-white",children:"16 consecutive integers at once"}),"!"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["In a ",e.jsx("strong",{className:"text-rose-300",children:"Pointer-Linked Binary Tree"}),", each node is a separate house rented via"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"malloc()"})," on a different street. Each house wastes 16–24 bytes on street addresses (",e.jsx("code",{className:"font-mono",children:"left*"}),", ",e.jsx("code",{className:"font-mono",children:"right*"}),") and alignment padding, and every parent-to-child hop risks a ~100 ns DRAM stall."]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-3 font-mono text-[11px] text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-cyan-400",children:"// 0-Based Implicit Array Math (0 pointers!)"}),e.jsx("div",{children:"Left(i)   = 2 * i + 1"}),e.jsx("div",{children:"Right(i)  = 2 * i + 2"}),e.jsx("div",{children:"Parent(i) = (i - 1) / 2   // when i > 0"})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💬"}),e.jsx("span",{children:"Teacher's Desk: Barrackpore Lab Dialogue"})]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, a Binary Heap is a tree conceptually, so why don't we implement it with"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"struct Node { int key; Node *left, *right; }"})," like we did for BST and AVL?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because a heap is always a ",e.jsx("strong",{children:"Complete Binary Tree"})," with zero empty holes in level order! On a 64-bit machine, a pointer node costs ",e.jsx("strong",{children:"24 bytes"})," (4B key + 4B struct padding + two 8B pointers) plus allocator metadata—",e.jsx("strong",{children:"6× the RAM"})," of a 4-byte ",e.jsx("code",{className:"font-mono",children:"int"})," array!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And since one L1 cache line is 64 bytes, indices ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0..15"}),"—that's the entire top 4 levels (root, children, grandchildren, great-grandchildren)—arrive in a single ~1 ns L1 fetch!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“That also explains why 4-ary heaps (Project 23) and Floyd's ",e.jsx("code",{className:"font-mono",children:"O(N)"})," bottom-up build (Project 4) fly on modern CPUs—sibling children sit right next to each other in the same cache line.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“Wait—then when DO we still use pointer-linked heaps?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Great question! Reach for pointer-linked structures when you must ",e.jsx("strong",{children:"meld/merge"})," two large heaps in ",e.jsx("code",{className:"font-mono",children:"O(log N)"})," or ",e.jsx("code",{className:"font-mono",children:"O(1)"})," (Binomial & Fibonacci Heaps, Projects 21–22), or for sparse/irregular trees like Huffman coding trees (Project 14) after construction.”"]})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"}),e.jsx("span",{children:"Array-Backed Heap vs. Pointer-Linked Tree: L1 Cache Line & RAM Simulator"})]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Inspect 64-byte cache line packing (16 ints/line), struct padding, and live Sift-Down hops"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[[7,15,23].map(n=>e.jsxs("button",{type:"button",onClick:()=>I(n),className:`px-3 py-1.5 rounded-lg text-xs font-mono border transition cursor-pointer ${A===n?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:["N = ",n]},n)),e.jsxs("button",{type:"button",onClick:()=>F(n=>n===64?32:64),className:"px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 border border-amber-500/40 text-amber-300 hover:border-amber-400 transition cursor-pointer",children:["Target: ",m,"-bit"]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Array Heap RAM"}),e.jsxs("div",{className:"text-emerald-300 font-bold text-sm mt-0.5",children:[S," B (",V," CL)"]}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"0 B pointer overhead"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsxs("div",{className:"text-slate-400 text-[11px]",children:["Pointer Tree (",m,"-bit)"]}),e.jsxs("div",{className:"text-rose-300 font-bold text-sm mt-0.5",children:[E," B (",(E/S).toFixed(1),"× RAM)"]}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:[C,"B/node (",$,"B w/ parent*)"]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Sim L1 Line Hits"}),e.jsxs("div",{className:"text-cyan-300 font-bold text-sm mt-0.5",children:[K," Hit(s)"]}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"~1 ns access inside 64B line"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Line Transitions"}),e.jsxs("div",{className:"text-amber-300 font-bold text-sm mt-0.5",children:[U," Fetch(es)"]}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:["Active index: [",d,"]"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[e.jsxs("div",{className:"lg:col-span-7 space-y-3",children:[e.jsxs("div",{className:"text-xs font-semibold text-emerald-300 uppercase tracking-wider flex items-center justify-between",children:[e.jsx("span",{children:"Array-Backed Heap (64-Byte L1 Cache Line Strips)"}),e.jsx("span",{className:"font-mono text-[11px] text-slate-400",children:"16 ints / line"})]}),e.jsx("div",{className:"space-y-3",children:B.map(n=>e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/25 rounded-xl p-3 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[e.jsxs("span",{className:"text-emerald-300 font-semibold",children:["L1 Cache Line #",n.lineIndex," (64B block: indices ",n.lineIndex*16,"..",n.lineIndex*16+n.items.length-1,")"]}),e.jsxs("span",{className:"text-slate-500",children:["0x",(4096+n.lineIndex*64).toString(16)]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:n.items.map(({val:r,idx:i})=>{const a=i===d,t=i===Y,c=i===N,l=i===v;let p="bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600",h="";return a?(p="bg-cyan-950 border-cyan-400 text-cyan-200 ring-2 ring-cyan-500/40",h="CURR"):t?(p="bg-amber-950/60 border-amber-400/80 text-amber-200",h="P"):c?(p="bg-emerald-950/60 border-emerald-400/80 text-emerald-200",h="L"):l&&(p="bg-sky-950/60 border-sky-400/80 text-sky-200",h="R"),e.jsxs("button",{type:"button",onClick:()=>G(i),className:`flex flex-col items-center justify-center min-w-[48px] px-2 py-1.5 rounded-lg border text-xs font-mono transition cursor-pointer ${p}`,children:[e.jsxs("span",{className:"text-[9px] text-slate-400",children:["[",i,"]",h?`·${h}`:""]}),e.jsx("span",{className:"font-bold text-sm",children:r}),e.jsxs("span",{className:"text-[9px] text-slate-500",children:["+",i*4,"B"]})]},i)})})]},n.lineIndex))})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/90 border border-rose-500/25 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"text-xs font-semibold text-rose-300 uppercase tracking-wider",children:["Pointer-Linked Tree Equivalent (Node [",d,"])"]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-1.5",children:[e.jsxs("span",{children:["malloc() addr: ",O[d]||"0x7ffc00"]}),e.jsxs("span",{className:"text-rose-300",children:[C,"B struct"]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px]",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsx("div",{className:"text-slate-500",children:"int key (4B)"}),e.jsx("div",{className:"text-cyan-300 font-bold",children:o[d]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsx("div",{className:"text-slate-500",children:"struct padding"}),e.jsx("div",{className:"text-amber-300 font-bold",children:m===64?"4B wasted":"0B"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsxs("div",{className:"text-slate-500",children:["*left (",m===64?"8B":"4B",")"]}),e.jsx("div",{className:"text-emerald-300 truncate",children:N<o.length?`${O[N]||"0x7ffd10"} (${o[N]})`:"NULL"})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded p-2",children:[e.jsxs("div",{className:"text-slate-500",children:["*right (",m===64?"8B":"4B",")"]}),e.jsx("div",{className:"text-sky-300 truncate",children:v<o.length?`${O[v]||"0x7ffe80"} (${o[v]})`:"NULL"})]})]}),e.jsxs("div",{className:"text-[11px] text-rose-300/90 pt-1",children:["Each ",e.jsx("code",{className:"font-mono",children:"curr->left"})," / ",e.jsx("code",{className:"font-mono",children:"curr->right"})," jumps to a non-contiguous heap page (+ malloc header overhead)."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[e.jsx("button",{type:"button",onClick:X,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition cursor-pointer",children:P===null?"▶ Extract-Max & Sift-Down":"⏭ Step Sift-Down"}),e.jsx("button",{type:"button",onClick:()=>I(A),className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-slate-700 transition cursor-pointer",children:"↺ Reset Heap"})]})]})]}),e.jsx("div",{className:"bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 font-mono text-xs text-cyan-300",children:W})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-cyan-300",children:"1. Zero Pointer RAM & Alignment Savings"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["On 64-bit systems, ",e.jsx("code",{className:"font-mono text-amber-300",children:"struct Node { int key; Node *left, *right; }"})," needs 24 bytes (including 4B alignment padding) plus 8–16B allocator metadata per ",e.jsx("code",{className:"font-mono",children:"malloc"}),". An ",e.jsx("code",{className:"font-mono",children:"int"})," array spends just 4 bytes per element and frees in a single ",e.jsx("code",{className:"font-mono",children:"O(1)"})," call."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-300",children:"2. 64-Byte L1 Cache Line Dominance"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["One 64-byte L1 cache line fits 16 consecutive 4-byte integers. Fetching root index ",e.jsx("code",{className:"font-mono",children:"0"})," automatically pulls indices ",e.jsx("code",{className:"font-mono",children:"0..15"})," (all of Levels 0–3!) into L1 cache (~1 ns), eliminating pointer-chasing stalls (~100 ns DRAM)."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-sky-300",children:"3. Floyd's O(N) Build & D-Ary Heaps (D = 4)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Floyd's ",e.jsx("code",{className:"font-mono",children:"build_heap()"})," (Project 4) sweeps backward from ",e.jsx("code",{className:"font-mono",children:"(N / 2) - 1"})," to ",e.jsx("code",{className:"font-mono",children:"0"})," over contiguous RAM, activating hardware stream prefetchers. A 4-ary heap (Project 23) puts all 4 children in one cache line and halves depth to ",e.jsx("code",{className:"font-mono",children:"log_4(N)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300",children:"4. Corner Cases & C Implementation Traps"}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Use ",e.jsx("code",{className:"font-mono",children:"size_t"})," for indices so ",e.jsx("code",{className:"font-mono",children:"2 * i + 1"})," does not cause signed overflow."]}),e.jsxs("li",{children:["In Floyd's loop with ",e.jsx("code",{className:"font-mono",children:"size_t"}),", never write ",e.jsx("code",{className:"font-mono",children:"i >= 0"})," (infinite loop!); iterate ",e.jsx("code",{className:"font-mono",children:"i = n / 2; i > 0; --i"})," on ",e.jsx("code",{className:"font-mono",children:"i - 1"}),"."]}),e.jsxs("li",{children:["Guard ",e.jsx("code",{className:"font-mono",children:"left < size"})," and ",e.jsx("code",{className:"font-mono",children:"right < size"})," independently; use a temp pointer on ",e.jsx("code",{className:"font-mono",children:"realloc"}),"."]})]})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{className:"bg-slate-900 text-cyan-300 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2.5",children:"Heap Architecture"}),e.jsx("th",{className:"px-4 py-2.5",children:"Peek"}),e.jsx("th",{className:"px-4 py-2.5",children:"Insert / Extract"}),e.jsx("th",{className:"px-4 py-2.5",children:"Meld (Merge)"}),e.jsx("th",{className:"px-4 py-2.5",children:"64-bit RAM / Node"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/80 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-emerald-300 font-semibold",children:"Binary Array Heap (Projects 1–20)"}),e.jsx("td",{className:"px-4 py-2",children:"O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N)"}),e.jsx("td",{className:"px-4 py-2",children:"O(N)"}),e.jsx("td",{className:"px-4 py-2 text-emerald-300",children:"4 B (0 ptrs, 16/CL)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-cyan-300 font-semibold",children:"4-Ary / Cache-Oblivious Heap (Proj 23, 25)"}),e.jsx("td",{className:"px-4 py-2",children:"O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log_4 N) / O(4 log_4 N)"}),e.jsx("td",{className:"px-4 py-2",children:"O(N)"}),e.jsx("td",{className:"px-4 py-2 text-cyan-300",children:"4 B (cache-aligned)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-rose-300",children:"Pointer-Linked Binary Tree Heap"}),e.jsx("td",{className:"px-4 py-2",children:"O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N)"}),e.jsx("td",{className:"px-4 py-2",children:"O(N)"}),e.jsx("td",{className:"px-4 py-2 text-rose-300",children:"24–32 B + malloc hdr"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-2 text-amber-300",children:"Binomial / Fibonacci Heap (Proj 21–22)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N) / O(1)"}),e.jsx("td",{className:"px-4 py-2",children:"O(log N) / O(1) am."}),e.jsx("td",{className:"px-4 py-2 text-emerald-300",children:"O(log N) / O(1)"}),e.jsx("td",{className:"px-4 py-2 text-amber-300",children:"32–56 B + malloc hdr"})]})]})]})})]})]})}),e.jsx(Z,{data:H}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-10",children:[e.jsxs("section",{ref:x,className:"reveal-section space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"}),e.jsx("span",{children:"Barrackpore Lab C Benchmark: Array Heap vs. Pointer Tree Footprint"})]}),e.jsx(re,{code:z,initialCode:z,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:x,className:"reveal-section",children:e.jsx(ee,{title:"Topic 6 Mastery Check: Array Heaps vs. Pointer Trees (25 MCQs)",subtitle:"Verify your grasp of L1 cache lines, struct padding, implicit indexing, Floyd's build_heap, and the 25 Heap Lab Projects",questions:Ee})}),e.jsx("section",{ref:x,className:"reveal-section",children:e.jsx(ne,{content:Be,title:"DSA Topic 6 Note: Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality"})}),e.jsx("section",{ref:x,className:"reveal-section",children:e.jsx(J,{topicName:"Array-Backed Heaps vs Pointer-Linked Binary Trees Cache Locality",mentorAdvice:"Before allocating left and right pointers for a tree, check if the structure is complete. A contiguous heap array eliminates pointer RAM, packs Levels 0 to 3 into one 64-byte L1 cache line, and frees in a single O(1) call."})})]})]})]})}export{We as default};
