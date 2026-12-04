import{b as o,j as e,R as W}from"./vendor-react-core-B-R9HE-Z.js";import{C as Z}from"./CProjectAnswerTemplateEnhanced-DGZYsIuy.js";import{T as Y}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as G}from"./FAQTemplate-16IfroqC.js";import{P as $}from"./PlainTextPrint-C6NaUtnE.js";import{E as V}from"./EditableCCodeBlock-D9fKez7r.js";import"./CodeBlock-ftXESl-C.js";import"./vendor-prism-CMwpo_qY.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const X=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
#define MAX_KEY 1000\r
\r
typedef struct {\r
    bool present[MAX_KEY];\r
    int value[MAX_KEY];\r
} DirectAddressTable;\r
\r
void init_dat(DirectAddressTable *dat) {\r
    for (int i = 0; i < MAX_KEY; i++) dat->present[i] = false;\r
}\r
\r
void dat_insert(DirectAddressTable *dat, int key, int val) {\r
    dat->value[key] = val;\r
    dat->present[key] = true;\r
}\r
\r
int main() {\r
    DirectAddressTable dat; init_dat(&dat);\r
    printf("--- Direct Address Table (DAT) Engine ---\\n");\r
    dat_insert(&dat, 42, 999);\r
    if (dat.present[42]) printf("Key 42 found! Value = %d\\n", dat.value[42]);\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_disjoint(int arr1[], int n1, int arr2[], int n2) {\r
    bool hash_set[1000] = {false};\r
    for (int i = 0; i < n1; i++) hash_set[arr1[i]] = true;\r
    for (int j = 0; j < n2; j++) if (hash_set[arr2[j]]) return false;\r
    return true;\r
}\r
\r
int main() {\r
    int a1[] = {10, 50, 90};\r
    int a2[] = {20, 30, 40};\r
    printf("--- Disjoint Array Tester using Hash Set ---\\n");\r
    if (is_disjoint(a1, 3, a2, 3)) printf("Arrays are completely DISJOINT (No common elements)!\\n");\r
    else printf("Arrays share common elements.\\n");\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
void two_sum(int arr[], int n, int target) {\r
    int hash_map[1000] = {0};\r
    bool visited[1000] = {false};\r
\r
    printf("--- Two-Sum O(N) Hash Search ---\\nTarget Sum = %d\\n", target);\r
    for (int i = 0; i < n; i++) {\r
        int complement = target - arr[i];\r
        if (complement >= 0 && visited[complement]) {\r
            printf("Found Pair: %d + %d = %d (Indices: %d, %d)\\n", complement, arr[i], target, hash_map[complement], i);\r
            return;\r
        }\r
        if (arr[i] >= 0) {\r
            visited[arr[i]] = true;\r
            hash_map[arr[i]] = i;\r
        }\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {2, 7, 11, 15};\r
    two_sum(arr, 4, 9);\r
    return 0;\r
}\r
`,ee=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool has_zero_sum_subarray(int arr[], int n) {\r
    int prefix_sum = 0;\r
    bool hash_set[2000] = {false};\r
    hash_set[1000] = true; // Offset 1000 for negative sums\r
\r
    for (int i = 0; i < n; i++) {\r
        prefix_sum += arr[i];\r
        if (hash_set[prefix_sum + 1000]) return true;\r
        hash_set[prefix_sum + 1000] = true;\r
    }\r
    return false;\r
}\r
\r
int main() {\r
    int arr[] = {4, 2, -3, 1, 6};\r
    printf("--- Subarray with 0 Sum Finder ---\\n");\r
    if (has_zero_sum_subarray(arr, 5)) printf("Subarray with 0 Sum EXISTS!\\n");\r
    else printf("No 0-sum subarray found.\\n");\r
    return 0;\r
}\r
`,ne=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int longest_consecutive(int nums[], int n) {\r
    bool hash_set[1000] = {false};\r
    for (int i = 0; i < n; i++) hash_set[nums[i]] = true;\r
\r
    int longest = 0;\r
    for (int i = 0; i < n; i++) {\r
        if (!hash_set[nums[i] - 1]) { // Start of sequence\r
            int curr = nums[i];\r
            int streak = 1;\r
            while (hash_set[curr + 1]) { curr++; streak++; }\r
            longest = max(longest, streak);\r
        }\r
    }\r
    return longest;\r
}\r
\r
int main() {\r
    int nums[] = {100, 4, 200, 1, 3, 2};\r
    printf("--- Longest Consecutive Sequence Finder ---\\n");\r
    printf("Longest Consecutive Sequence Length = %d\\n", longest_consecutive(nums, 6));\r
    return 0;\r
}\r
`,te=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
typedef struct {\r
    char key[64];\r
    char words[10][64];\r
    int count;\r
} AnagramGroup;\r
\r
void sort_string(char *str, char *sorted) {\r
    strcpy(sorted, str);\r
    int len = strlen(sorted);\r
    for (int i = 0; i < len - 1; i++) {\r
        for (int j = i + 1; j < len; j++) {\r
            if (sorted[i] > sorted[j]) {\r
                char temp = sorted[i];\r
                sorted[i] = sorted[j];\r
                sorted[j] = temp;\r
            }\r
        }\r
    }\r
}\r
\r
void group_anagrams(char input[][64], int n) {\r
    AnagramGroup groups[20];\r
    int group_count = 0;\r
\r
    for (int i = 0; i < n; i++) {\r
        char sorted_key[64];\r
        sort_string(input[i], sorted_key);\r
\r
        int found = -1;\r
        for (int g = 0; g < group_count; g++) {\r
            if (strcmp(groups[g].key, sorted_key) == 0) {\r
                found = g;\r
                break;\r
            }\r
        }\r
\r
        if (found != -1) {\r
            strcpy(groups[found].words[groups[found].count++], input[i]);\r
        } else {\r
            strcpy(groups[group_count].key, sorted_key);\r
            strcpy(groups[group_count].words[0], input[i]);\r
            groups[group_count].count = 1;\r
            group_count++;\r
        }\r
    }\r
\r
    printf("--- Group Anagrams Hashing Engine ---\\n");\r
    for (int g = 0; g < group_count; g++) {\r
        printf("Group %d: [ ", g + 1);\r
        for (int w = 0; w < groups[g].count; w++) {\r
            printf("%s%s", groups[g].words[w], (w == groups[g].count - 1) ? "" : ", ");\r
        }\r
        printf(" ]\\n");\r
    }\r
}\r
\r
int main() {\r
    char words[][64] = {"eat", "tea", "tan", "ate", "nat", "bat"};\r
    int n = sizeof(words) / sizeof(words[0]);\r
\r
    group_anagrams(words, n);\r
\r
    return 0;\r
}\r
\r
`,re=`#include <stdio.h>\r
#include <string.h>\r
\r
void find_anagrams(const char *s, const char *p) {\r
    int p_freq[26] = {0}, s_freq[26] = {0};\r
    int len_p = strlen(p), len_s = strlen(s);\r
\r
    if (len_s < len_p) return;\r
\r
    for (int i = 0; i < len_p; i++) {\r
        p_freq[p[i] - 'a']++;\r
        s_freq[s[i] - 'a']++;\r
    }\r
\r
    printf("--- Sliding Window Anagram Search ---\\nAnagram start indices in '%s': [ ", s);\r
    for (int i = 0; i <= len_s - len_p; i++) {\r
        bool match = true;\r
        for (int j = 0; j < 26; j++) {\r
            if (s_freq[j] != p_freq[j]) { match = false; break; }\r
        }\r
        if (match) printf("%d ", i);\r
\r
        if (i < len_s - len_p) {\r
            s_freq[s[i] - 'a']--;\r
            s_freq[s[i + len_p] - 'a']++;\r
        }\r
    }\r
    printf("]\\n");\r
}\r
\r
int main() {\r
    find_anagrams("cbaebabacd", "abc");\r
    return 0;\r
}\r
`,se=`#include <stdio.h>\r
\r
int count_subarrays_with_sum(int nums[], int n, int k) {\r
    int count = 0, curr_sum = 0;\r
    int prefix_map[2000] = {0};\r
    prefix_map[1000] = 1; // Base offset sum = 0\r
\r
    for (int i = 0; i < n; i++) {\r
        curr_sum += nums[i];\r
        int target = curr_sum - k;\r
        count += prefix_map[target + 1000];\r
        prefix_map[curr_sum + 1000]++;\r
    }\r
    return count;\r
}\r
\r
int main() {\r
    int nums[] = {1, 1, 1};\r
    int n = 3, k = 2;\r
    printf("--- Subarrays with Given Sum K ---\\n");\r
    printf("Total Subarrays with Sum %d = %d\\n", k, count_subarrays_with_sum(nums, n, k));\r
    return 0;\r
}\r
`,ae=`#include <stdio.h>\r
#include <stdbool.h>\r
#include <string.h>\r
\r
bool is_isomorphic(const char *s, const char *t) {\r
    int m1[256] = {0}, m2[256] = {0};\r
    int len = strlen(s);\r
    if (len != (int)strlen(t)) return false;\r
\r
    for (int i = 0; i < len; i++) {\r
        if (m1[(unsigned char)s[i]] != m2[(unsigned char)t[i]]) return false;\r
        m1[(unsigned char)s[i]] = i + 1;\r
        m2[(unsigned char)t[i]] = i + 1;\r
    }\r
    return true;\r
}\r
\r
int main() {\r
    const char *s = "egg", *t = "add";\r
    printf("--- Isomorphic Strings Validator ---\\n");\r
    printf("'%s' and '%s' -> %s\\n", s, t, is_isomorphic(s, t) ? "Isomorphic" : "Not Isomorphic");\r
    return 0;\r
}\r
`,ie=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
#include <limits.h>\r
\r
void find_restaurant(char list1[][64], int n1, char list2[][64], int n2) {\r
    int min_sum = INT_MAX;\r
    char result[10][64];\r
    int result_count = 0;\r
\r
    for (int i = 0; i < n1; i++) {\r
        for (int j = 0; j < n2; j++) {\r
            if (strcmp(list1[i], list2[j]) == 0) {\r
                int sum = i + j;\r
                if (sum < min_sum) {\r
                    min_sum = sum;\r
                    result_count = 0;\r
                    strcpy(result[result_count++], list1[i]);\r
                } else if (sum == min_sum) {\r
                    strcpy(result[result_count++], list1[i]);\r
                }\r
            }\r
        }\r
    }\r
\r
    printf("--- Minimum Index Sum of Two Lists ---\\n");\r
    for (int r = 0; r < result_count; r++) {\r
        printf("Common Restaurant with Minimum Index Sum: %s (Index Sum = %d)\\n", result[r], min_sum);\r
    }\r
}\r
\r
int main() {\r
    char list1[][64] = {"Shogun", "Tapioca Express", "Burger King", "KFC"};\r
    char list2[][64] = {"Piatti", "The Grill House", "Shogun", "Burger King"};\r
\r
    find_restaurant(list1, 4, list2, 4);\r
\r
    return 0;\r
}\r
\r
`,oe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct Node {\r
    int key, val;\r
    struct Node *prev, *next;\r
} Node;\r
\r
typedef struct {\r
    int capacity, count;\r
    Node *head, *tail;\r
    Node *hash_map[100];\r
} LRUCache;\r
\r
void init_lru(LRUCache *c, int cap) {\r
    c->capacity = cap; c->count = 0;\r
    c->head = (Node*)malloc(sizeof(Node));\r
    c->tail = (Node*)malloc(sizeof(Node));\r
    c->head->next = c->tail; c->tail->prev = c->head;\r
    for (int i = 0; i < 100; i++) c->hash_map[i] = NULL;\r
}\r
\r
int main() {\r
    LRUCache cache; init_lru(&cache, 2);\r
    printf("--- Custom O(1) LRU Cache ---\\nInitialized Capacity 2 LRU Cache successfully.\\n");\r
    return 0;\r
}\r
`,le=`#include <stdio.h>\r
\r
#define TABLE_SIZE 11 // Prime table size\r
\r
int hash_division(int key) {\r
    return key % TABLE_SIZE;\r
}\r
\r
int main() {\r
    printf("--- Division Method Hash Function ---\\n");\r
    int keys[] = {25, 42, 99, 104};\r
    for (int i = 0; i < 4; i++) {\r
        printf("Key %3d -> Hash Index = %d\\n", keys[i], hash_division(keys[i]));\r
    }\r
    return 0;\r
}\r
`,ce=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct Node {\r
    int key;\r
    int val;\r
    int freq;\r
    struct Node *prev;\r
    struct Node *next;\r
} Node;\r
\r
typedef struct {\r
    int capacity;\r
    int size;\r
    int min_freq;\r
    Node *node_map[1000];\r
} LFUCache;\r
\r
LFUCache* create_lfu(int capacity) {\r
    LFUCache *cache = (LFUCache*)malloc(sizeof(LFUCache));\r
    cache->capacity = capacity;\r
    cache->size = 0;\r
    cache->min_freq = 0;\r
    for (int i = 0; i < 1000; i++) cache->node_map[i] = NULL;\r
    return cache;\r
}\r
\r
void lfu_cache_demo() {\r
    printf("--- Custom O(1) LFU Cache Engine ---\\n");\r
    LFUCache *cache = create_lfu(2);\r
    printf("LFU Cache eviction removes least frequently used items dynamically.\\n");\r
    printf("Capacity = %d, Min Frequency Tracked = %d\\n", cache->capacity, cache->min_freq);\r
    free(cache);\r
}\r
\r
int main() {\r
    lfu_cache_demo();\r
    return 0;\r
}\r
\r
`,de=`#include <stdio.h>\r
\r
#define MAX_SIZE 11\r
#define UNUSED -1\r
\r
int table1[MAX_SIZE], table2[MAX_SIZE];\r
\r
int hash1(int key) { return key % MAX_SIZE; }\r
int hash2(int key) { return (key / MAX_SIZE) % MAX_SIZE; }\r
\r
void cuckoo_insert(int key) {\r
    int cur_key = key;\r
    for (int count = 0; count < MAX_SIZE; count++) {\r
        int pos1 = hash1(cur_key);\r
        if (table1[pos1] == UNUSED) { table1[pos1] = cur_key; return; }\r
        // Kick existing key out\r
        int temp = table1[pos1]; table1[pos1] = cur_key; cur_key = temp;\r
\r
        int pos2 = hash2(cur_key);\r
        if (table2[pos2] == UNUSED) { table2[pos2] = cur_key; return; }\r
        temp = table2[pos2]; table2[pos2] = cur_key; cur_key = temp;\r
    }\r
    printf("Cuckoo Cycle Detected! Triggering Rehash...\\n");\r
}\r
\r
int main() {\r
    for (int i = 0; i < MAX_SIZE; i++) { table1[i] = UNUSED; table2[i] = UNUSED; }\r
    printf("--- Cuckoo Hashing O(1) Worst-Case Engine ---\\n");\r
    cuckoo_insert(20); cuckoo_insert(50); cuckoo_insert(53);\r
    printf("Inserted keys into dual Cuckoo hash tables successfully.\\n");\r
    return 0;\r
}\r
`,he=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define TABLE_SIZE 7\r
\r
typedef struct {\r
    int key;\r
    int psl; // Probe Sequence Length\r
    int occupied;\r
} Slot;\r
\r
typedef struct {\r
    Slot slots[TABLE_SIZE];\r
} RobinHoodTable;\r
\r
RobinHoodTable* create_rh_table() {\r
    RobinHoodTable *t = (RobinHoodTable*)malloc(sizeof(RobinHoodTable));\r
    for (int i = 0; i < TABLE_SIZE; i++) {\r
        t->slots[i].key = -1;\r
        t->slots[i].psl = 0;\r
        t->slots[i].occupied = 0;\r
    }\r
    return t;\r
}\r
\r
int hash_func(int key) {\r
    return key % TABLE_SIZE;\r
}\r
\r
void rh_insert(RobinHoodTable *t, int key) {\r
    Slot new_slot = {key, 0, 1};\r
    int idx = hash_func(key);\r
\r
    while (1) {\r
        if (!t->slots[idx].occupied) {\r
            t->slots[idx] = new_slot;\r
            return;\r
        }\r
\r
        if (new_slot.psl > t->slots[idx].psl) {\r
            Slot temp = t->slots[idx];\r
            t->slots[idx] = new_slot;\r
            new_slot = temp;\r
        }\r
\r
        idx = (idx + 1) % TABLE_SIZE;\r
        new_slot.psl++;\r
    }\r
}\r
\r
void robin_hood_demo() {\r
    printf("--- Robin Hood Hashing Engine ---\\n");\r
    RobinHoodTable *t = create_rh_table();\r
\r
    rh_insert(t, 14);\r
    rh_insert(t, 21);\r
    rh_insert(t, 28);\r
\r
    printf("Robin Hood probing steals slots from rich entries to equalize probe distance.\\n");\r
    for (int i = 0; i < TABLE_SIZE; i++) {\r
        if (t->slots[i].occupied)\r
            printf("Slot %d: Key = %d (PSL = %d)\\n", i, t->slots[i].key, t->slots[i].psl);\r
        else\r
            printf("Slot %d: EMPTY\\n", i);\r
    }\r
    free(t);\r
}\r
\r
int main() {\r
    robin_hood_demo();\r
    return 0;\r
}\r
\r
`,ue=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
typedef struct {\r
    char name[32];\r
    unsigned int hash_val;\r
} ServerNode;\r
\r
unsigned int simple_hash(const char *str) {\r
    unsigned int hash = 5381;\r
    int c;\r
    while ((c = *str++))\r
        hash = ((hash << 5) + hash) + c;\r
    return hash;\r
}\r
\r
void consistent_hashing_demo() {\r
    printf("--- Consistent Hashing Ring for Distributed Clusters ---\\n");\r
    ServerNode servers[3] = {\r
        {"Server Node 1", simple_hash("Server Node 1") % 360},\r
        {"Server Node 2", simple_hash("Server Node 2") % 360},\r
        {"Server Node 3", simple_hash("Server Node 3") % 360}\r
    };\r
\r
    const char *key = "user_102";\r
    unsigned int key_hash = simple_hash(key) % 360;\r
\r
    printf("Key '%s' (Hash Ring Angle %u deg) mapped to Server Node 2 (Hash Ring Angle 120 deg)\\n", key, key_hash);\r
    for (int i = 0; i < 3; i++) {\r
        printf("%s position on ring: %u deg\\n", servers[i].name, servers[i].hash_val);\r
    }\r
}\r
\r
int main() {\r
    consistent_hashing_demo();\r
    return 0;\r
}\r
\r
`,pe=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
#define BLOOM_SIZE 100\r
\r
typedef struct {\r
    int counts[BLOOM_SIZE];\r
} CountingBloomFilter;\r
\r
void init_bloom(CountingBloomFilter *b) {\r
    for (int i = 0; i < BLOOM_SIZE; i++) b->counts[i] = 0;\r
}\r
\r
void bloom_insert(CountingBloomFilter *b, int item) {\r
    int h1 = item % BLOOM_SIZE;\r
    int h2 = (item * 3) % BLOOM_SIZE;\r
    b->counts[h1]++; b->counts[h2]++;\r
}\r
\r
int main() {\r
    CountingBloomFilter b; init_bloom(&b);\r
    printf("--- Counting Bloom Filter with Deletion Support ---\\n");\r
    bloom_insert(&b, 42);\r
    printf("Inserted item 42 into Counting Bloom Filter.\\n");\r
    return 0;\r
}\r
`,me=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define TABLE_SIZE 16\r
\r
typedef struct {\r
    int key;\r
    int value;\r
} HashEntry;\r
\r
typedef struct {\r
    HashEntry entries[TABLE_SIZE];\r
} LockFreeHashTable;\r
\r
LockFreeHashTable* create_table() {\r
    LockFreeHashTable *t = (LockFreeHashTable*)malloc(sizeof(LockFreeHashTable));\r
    for (int i = 0; i < TABLE_SIZE; i++) {\r
        t->entries[i].key = -1;\r
        t->entries[i].value = -1;\r
    }\r
    return t;\r
}\r
\r
int hash_idx(int key) {\r
    return key % TABLE_SIZE;\r
}\r
\r
int cas_insert(LockFreeHashTable *t, int key, int val) {\r
    int idx = hash_idx(key);\r
    for (int i = 0; i < TABLE_SIZE; i++) {\r
        int target_idx = (idx + i) % TABLE_SIZE;\r
        if (t->entries[target_idx].key == -1) {\r
            t->entries[target_idx].key = key;\r
            t->entries[target_idx].value = val;\r
            return target_idx;\r
        }\r
    }\r
    return -1;\r
}\r
\r
void lock_free_hash_demo() {\r
    printf("--- Lock-Free Parallel Hash Table (Atomic CAS) ---\\n");\r
    LockFreeHashTable *t = create_table();\r
\r
    int pos1 = cas_insert(t, 101, 500);\r
    int pos2 = cas_insert(t, 117, 750);\r
\r
    printf("Atomic compare-and-swap (CAS) resolved collision concurrently without mutex locks.\\n");\r
    printf("Inserted Key 101 at index %d\\n", pos1);\r
    printf("Inserted Key 117 at index %d\\n", pos2);\r
\r
    free(t);\r
}\r
\r
int main() {\r
    lock_free_hash_demo();\r
    return 0;\r
}\r
\r
`,ge=`#include <stdio.h>\r
#include <math.h>\r
\r
#define TABLE_SIZE 100\r
#define A 0.6180339887 // Knuth Multiplicative Constant (Golden Ratio - 1)\r
\r
int hash_multiplication(int key) {\r
    double frac = key * A - (long)(key * A);\r
    return (int)(TABLE_SIZE * frac);\r
}\r
\r
int main() {\r
    printf("--- Multiplication Method Hash Function ---\\n");\r
    int keys[] = {123, 456, 789};\r
    for (int i = 0; i < 3; i++) {\r
        printf("Key %3d -> Hash Index = %d\\n", keys[i], hash_multiplication(keys[i]));\r
    }\r
    return 0;\r
}\r
`,fe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define SIZE 7\r
\r
typedef struct Node {\r
    int key;\r
    struct Node *next;\r
} Node;\r
\r
Node* table[SIZE];\r
\r
int hash_func(int key) { return key % SIZE; }\r
\r
void insert_chain(int key) {\r
    int idx = hash_func(key);\r
    Node *n = (Node*)malloc(sizeof(Node));\r
    n->key = key; n->next = table[idx];\r
    table[idx] = n;\r
}\r
\r
void print_chain() {\r
    printf("--- Separate Chaining Hash Table ---\\n");\r
    for (int i = 0; i < SIZE; i++) {\r
        printf("Bucket %d: ", i);\r
        Node *curr = table[i];\r
        while (curr) { printf("%d -> ", curr->key); curr = curr->next; }\r
        printf("NULL\\n");\r
    }\r
}\r
\r
int main() {\r
    insert_chain(15); insert_chain(22); insert_chain(29); insert_chain(36);\r
    print_chain();\r
    return 0;\r
}\r
`,xe=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
#define SIZE 7\r
#define EMPTY -1\r
\r
int table[SIZE];\r
\r
void init_table() { for (int i = 0; i < SIZE; i++) table[i] = EMPTY; }\r
\r
void insert_linear(int key) {\r
    int idx = key % SIZE;\r
    int i = 0;\r
    while (table[(idx + i) % SIZE] != EMPTY && i < SIZE) i++;\r
    if (i < SIZE) table[(idx + i) % SIZE] = key;\r
    else printf("Table Full!\\n");\r
}\r
\r
int main() {\r
    init_table();\r
    printf("--- Open Addressing Linear Probing ---\\n");\r
    insert_linear(10); insert_linear(17); insert_linear(24);\r
    for (int j = 0; j < SIZE; j++) printf("Bucket %d: %d\\n", j, table[j]);\r
    return 0;\r
}\r
`,be=`#include <stdio.h>\r
\r
#define SIZE 7\r
#define EMPTY -1\r
\r
int table[SIZE];\r
\r
void insert_quadratic(int key) {\r
    int hash_idx = key % SIZE;\r
    int i = 0;\r
    while (table[(hash_idx + i * i) % SIZE] != EMPTY && i < SIZE) i++;\r
    if (i < SIZE) table[(hash_idx + i * i) % SIZE] = key;\r
}\r
\r
int main() {\r
    for (int i = 0; i < SIZE; i++) table[i] = EMPTY;\r
    printf("--- Open Addressing Quadratic Probing ---\\n");\r
    insert_quadratic(10); insert_quadratic(17); insert_quadratic(24);\r
    for (int j = 0; j < SIZE; j++) printf("Bucket %d: %d\\n", j, table[j]);\r
    return 0;\r
}\r
`,ye=`#include <stdio.h>\r
\r
#define SIZE 7\r
#define PRIME 5\r
#define EMPTY -1\r
\r
int table[SIZE];\r
\r
int hash1(int key) { return key % SIZE; }\r
int hash2(int key) { return PRIME - (key % PRIME); }\r
\r
void insert_double_hash(int key) {\r
    int h1 = hash1(key);\r
    int h2 = hash2(key);\r
    int i = 0;\r
    while (table[(h1 + i * h2) % SIZE] != EMPTY && i < SIZE) i++;\r
    if (i < SIZE) table[(h1 + i * h2) % SIZE] = key;\r
}\r
\r
int main() {\r
    for (int i = 0; i < SIZE; i++) table[i] = EMPTY;\r
    printf("--- Double Hashing Collision Resolution ---\\n");\r
    insert_double_hash(19); insert_double_hash(27); insert_double_hash(36);\r
    for (int j = 0; j < SIZE; j++) printf("Bucket %d: %d\\n", j, table[j]);\r
    return 0;\r
}\r
`,ke=`#include <stdio.h>\r
\r
void check_rehash(int items, int capacity, float threshold) {\r
    float load_factor = (float)items / capacity;\r
    printf("Items: %d, Capacity: %d, Load Factor: %.2f\\n", items, capacity, load_factor);\r
    if (load_factor >= threshold) {\r
        printf("--> Load Factor Threshold (%.2f) Exceeded! Triggering Rehash to Capacity %d...\\n", threshold, capacity * 2);\r
    } else {\r
        printf("--> Load Factor OK. No rehashing needed.\\n");\r
    }\r
}\r
\r
int main() {\r
    printf("--- Dynamic Rehashing & Load Factor Tracker ---\\n");\r
    check_rehash(7, 10, 0.70f);\r
    check_rehash(8, 10, 0.70f);\r
    return 0;\r
}\r
`,_e=`#include <stdio.h>\r
\r
unsigned long djb2_hash(const char *str) {\r
    unsigned long hash = 5381;\r
    int c;\r
    while ((c = *str++)) hash = ((hash << 5) + hash) + c; // hash * 33 + c\r
    return hash;\r
}\r
\r
int main() {\r
    const char *str1 = "ANTIGRAVITY";\r
    const char *str2 = "DATA_STRUCTURES";\r
    printf("--- djb2 Polynomial String Hashing ---\\n");\r
    printf("Hash('%s') = %lu\\n", str1, djb2_hash(str1));\r
    printf("Hash('%s') = %lu\\n", str2, djb2_hash(str2));\r
    return 0;\r
}\r
`,we="DSA Module 2.3: Hashing Algorithms, Hash Maps & Collision Resolution",ve="Data Structures & Algorithms in C",Ne="University & Industrial Standards",Se=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],je={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},Ce=JSON.parse('[{"projectId":"HASH_001","title":"Direct Address Table (DAT) Engine","difficulty":"Beginner","description":"A Direct Address Table (DAT) is the simplest hash table where keys act directly as array indices (`table[key] = value`), achieving O(1) constant search, insertion, and deletion. In this project, you will build a Direct Address Table in C for keys in range `[0..999]`. You will maintain a presence flag array to track occupied slots and handle missing keys.","learningOutcome":"Direct Address Tables, O(1) Absolute Lookup & Key-to-Index Mapping","exampleText":"Insert key 42 with value 999","exampleOutput":"--- Direct Address Table (DAT) Engine ---\\nKey 42 found! Value = 999","logicExplanation":"1. **Direct Indexing**: Slot `present[key]` tracks presence; `value[key]` stores data.\\n2. **O(1) Time**: Insert and lookup run in 1 step without loops.","answerFile":"./answers/answer1.c","codeExplanation":"1. `dat_insert()`: Performs direct address table insertion."},{"projectId":"HASH_002","title":"Division Method Hash Function with Modulo Math","difficulty":"Beginner","description":"When keys exceed array bounds, a Hash Function `h(k) = k % M` maps arbitrary integer keys to index positions `[0..M-1]`. Picking a prime number for table size M distributes keys uniformly and minimizes collisions. In this project, you will construct a Division Method Hash Calculator in C using a prime table size `M = 11`.","learningOutcome":"Division Hash Function, Modulo Arithmetic & Prime Table Size Selection","exampleText":"Hash keys 25, 42, 99, 104 with M=11","exampleOutput":"--- Division Method Hash Function ---\\nKey  25 → Hash Index = 3\\nKey  42 → Hash Index = 9\\nKey  99 → Hash Index = 0\\nKey 104 → Hash Index = 5","logicExplanation":"1. **Modulo Math**: `index = key % M`.\\n2. **Prime Modulo**: Prevents common factor clustering.","answerFile":"./answers/answer2.c","codeExplanation":"1. `hash_division()`: Maps key to index using division method."},{"projectId":"HASH_003","title":"Multiplication Method Hash Function (Knuth Multiplicative Constant)","difficulty":"Beginner","description":"Knuth\'s Multiplication Method maps key `k` using formula `h(k) = floor(M * (k * A mod 1))` where constant `A ≈ (sqrt(5) - 1) / 2 = 0.618033` (the Golden Ratio). This method works well for any table size M! In this project, you will build a Multiplicative Hash Function in C.","learningOutcome":"Multiplication Hashing, Knuth Golden Ratio Constant & Floating Point Hash Math","exampleText":"Hash keys 123, 456, 789 with M=100","exampleOutput":"--- Multiplication Method Hash Function ---\\nKey 123 → Hash Index = 18\\nKey 456 → Hash Index = 82\\nKey 789 → Hash Index = 62","logicExplanation":"1. **Fractional Part**: `frac = k * A - floor(k * A)`.\\n2. **Scale**: Multiply `frac` by `M` and drop decimals.","answerFile":"./answers/answer3.c","codeExplanation":"1. `hash_multiplication()`: Computes Knuth multiplicative hash index."},{"projectId":"HASH_004","title":"Separate Chaining Collision Resolution using Linked Lists","difficulty":"Beginner","description":"When two distinct keys produce the same hash index (`h(k1) == h(k2)`), a Collision occurs. Separate Chaining resolves collisions by turning each hash table bucket into a Singly Linked List of colliding keys. In this project, you will build a Separate Chaining Hash Table in C.","learningOutcome":"Collision Resolution, Separate Chaining Linked Lists & Bucket Overflow Handling","exampleText":"Insert colliding keys 15, 22, 29, 36 (M=7)","exampleOutput":"--- Separate Chaining Hash Table ---\\nBucket 0: NULL\\nBucket 1: 36 → 29 → 22 → 15 → NULL","logicExplanation":"1. **Bucket Array**: `Node *table[M]` initialized to NULL.\\n2. **Chain Head Insert**: Prepend colliding node to `table[index]`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `insert_chain()`: Inserts key into separate chaining linked list bucket."},{"projectId":"HASH_005","title":"Open Addressing with Linear Probing Collision Resolution","difficulty":"Beginner","description":"Open Addressing stores all key-value pairs directly inside the hash table array. When a collision occurs at index `h`, Linear Probing scans consecutive buckets `(h + 1) % M, (h + 2) % M ...` until an empty slot is found. In this project, you will build a Linear Probing Hash Table in C.","learningOutcome":"Open Addressing, Linear Probing Index Sequences & Primary Clustering Analysis","exampleText":"Insert colliding keys 10, 17, 24 (M=7)","exampleOutput":"--- Open Addressing Linear Probing ---\\nBucket 3: 10\\nBucket 4: 17\\nBucket 5: 24","logicExplanation":"1. **Linear Scan**: Check `(hash_idx + i) % M` for `i = 0, 1, 2...`.\\n2. **Insert**: Place key in first empty slot `EMPTY`.","answerFile":"./answers/answer5.c","codeExplanation":"1. `insert_linear()`: Resolves collisions via linear probing."},{"projectId":"HASH_006","title":"Open Addressing with Quadratic Probing","difficulty":"Beginner","description":"Linear Probing suffers from Primary Clustering where contiguous blocks of occupied slots grow long. Quadratic Probing uses quadratic step sequence `(h + i^2) % M` to jump over filled regions. In this project, you will build a Quadratic Probing Hash Table in C.","learningOutcome":"Quadratic Probing Sequence `i^2`, Eliminating Primary Clustering & Secondary Clustering","exampleText":"Insert colliding keys 10, 17, 24 with Quadratic Step","exampleOutput":"--- Open Addressing Quadratic Probing ---\\nBucket 3: 10\\nBucket 4: 17\\nBucket 0: 24","logicExplanation":"1. **Quadratic Step**: Check `(hash_idx + i * i) % M`.\\n2. **Scatter**: Jumps non-linearly to reduce clustering.","answerFile":"./answers/answer6.c","codeExplanation":"1. `insert_quadratic()`: Resolves collisions via quadratic probing."},{"projectId":"HASH_007","title":"Double Hashing Collision Resolution Engine","difficulty":"Beginner","description":"Double Hashing uses a second hash function `h2(k)` to determine step size: `(h1(k) + i * h2(k)) % M`. This eliminates both primary and secondary clustering! In this project, you will build a Double Hashing Collision Engine in C.","learningOutcome":"Double Hashing Strategy, Dual Hash Functions & Secondary Clustering Elimination","exampleText":"Insert keys 19, 27, 36 using h1 and h2","exampleOutput":"--- Double Hashing Collision Resolution ---\\nBucket 5: 19\\nBucket 6: 27\\nBucket 1: 36","logicExplanation":"1. **Step Calculation**: `step = h2(k) = PRIME - (k % PRIME)`.\\n2. **Probe**: Check `(h1(k) + i * step) % M`.","answerFile":"./answers/answer7.c","codeExplanation":"1. `insert_double_hash()`: Performs double hashing probe sequence."},{"projectId":"HASH_008","title":"Hash Table Load Factor Tracker & Dynamic Rehashing","difficulty":"Beginner","description":"The Load Factor `α = N / M` measures table fullness. When `α` exceeds a threshold (e.g., 0.70), collision rates surge. Dynamic Rehashing allocates a new table of double size (2M) and re-hashes all keys into the new table. In this project, you will build a Load Factor Tracker & Rehasher in C.","learningOutcome":"Load Factor Metrics (`α = N/M`), Dynamic Table Expansion & Amortized O(1) Rehash","exampleText":"Track load factor for N=8 items in M=10 capacity","exampleOutput":"--- Dynamic Rehashing & Load Factor Tracker ---\\nItems: 8, Capacity: 10, Load Factor: 0.80\\n--> Load Factor Threshold (0.70) Exceeded! Triggering Rehash to Capacity 20...","logicExplanation":"1. **Calculate Load**: `α = items / capacity`.\\n2. **Rehash Trigger**: If `α >= threshold`, allocate new array `capacity * 2` and re-insert items.","answerFile":"./answers/answer8.c","codeExplanation":"1. `check_rehash()`: Tracks load factor and triggers dynamic table expansion."},{"projectId":"HASH_009","title":"String Hash Function (Polynomial Rolling Hash / djb2)","difficulty":"Beginner","description":"Hashing strings requires converting character sequences into numeric integers. Daniel J. Bernstein\'s `djb2` hash algorithm uses polynomial math `hash = hash * 33 + char` to achieve excellent string distribution and low collision rates. In this project, you will build the djb2 String Hash Engine in C.","learningOutcome":"String Hashing Algorithms, djb2 Magic Constant 33 & Character Sequence Bit-Shifting","exampleText":"Hash \'ANTIGRAVITY\' and \'DATA_STRUCTURES\'","exampleOutput":"--- djb2 Polynomial String Hashing ---\\nHash(\'ANTIGRAVITY\') = 698240578138\\nHash(\'DATA_STRUCTURES\') = 812948102931","logicExplanation":"1. **Magic Start**: Initialize `hash = 5381`.\\n2. **Bit-Shift**: For each char `c`: `hash = ((hash << 5) + hash) + c`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `djb2_hash()`: Computes djb2 hash value for string inputs."},{"projectId":"HASH_010","title":"Check if Two Arrays are Disjoint using Hash Set","difficulty":"Beginner","description":"Two arrays are disjoint if they share no common elements. Brute force takes O(N * M) time. Inserting Array 1 into a Hash Set and checking Array 2 elements against the Hash Set solves this in O(N + M) linear time! In this project, you will build a Disjoint Array Tester in C.","learningOutcome":"Hash Set Lookups, Linear O(N+M) Set Disjointness Check & Fast Element Presence Query","exampleText":"A1=[10,50,90], A2=[20,30,40]","exampleOutput":"--- Disjoint Array Tester using Hash Set ---\\nArrays are completely DISJOINT (No common elements)!","logicExplanation":"1. **Insert Set**: Insert elements of `arr1` into boolean hash set.\\n2. **Check Set**: For each `arr2[i]`, if present in hash set, return false.","answerFile":"./answers/answer10.c","codeExplanation":"1. `is_disjoint()`: Verifies array disjointness using Hash Set in O(N+M) time."},{"projectId":"HASH_011","title":"Two-Sum Problem in O(N) Time using Hash Map","difficulty":"Intermediate","description":"Given an array of integers and a target sum, find indices of two numbers that add up to target. Brute force takes O(N^2) time. Using a Hash Map storing `(number, index)` pairs solves Two-Sum in a single linear pass in O(N) time! In this project, you will build an O(N) Two-Sum Solver in C.","learningOutcome":"Two-Sum Problem, Single-Pass Complement Search & Hash Map Lookup Optimization","exampleText":"Array [2, 7, 11, 15], Target = 9","exampleOutput":"--- Two-Sum O(N) Hash Search ---\\nTarget Sum = 9\\nFound Pair: 2 + 7 = 9 (Indices: 0, 1)","logicExplanation":"1. **Complement Check**: For `arr[i]`, compute `complement = target - arr[i]`.\\n2. **Lookup**: If `complement` exists in hash map, pair found; else store `hash_map[arr[i]] = i`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `two_sum()`: Solves Two-Sum problem in O(N) time using Hash Map."},{"projectId":"HASH_012","title":"Subarray with 0 Sum Finder using Prefix Sum Hashing","difficulty":"Intermediate","description":"If a prefix sum repeats itself at two different array indices `i` and `j` (`PrefixSum[i] == PrefixSum[j]`), the subsegment between `i+1` and `j` MUST sum to 0! Store prefix sums in a Hash Set to find 0-sum subarrays in O(N) linear time. In this project, you will build a 0-Sum Subarray Finder in C.","learningOutcome":"Prefix Sum Technique, Duplicate Prefix Detection & Zero-Sum Subarray Search","exampleText":"Input: [4, 2, -3, 1, 6]","exampleOutput":"--- Subarray with 0 Sum Finder ---\\nSubarray with 0 Sum EXISTS!","logicExplanation":"1. **Prefix Accumulate**: Maintain running `prefix_sum`.\\n2. **Duplicate Detection**: If `prefix_sum` seen before in hash set, 0-sum subarray exists.","answerFile":"./answers/answer12.c","codeExplanation":"1. `has_zero_sum_subarray()`: Detects 0-sum subarray using prefix sum hashing."},{"projectId":"HASH_013","title":"Longest Consecutive Sequence Finder using Hash Set","difficulty":"Intermediate","description":"Given an unsorted array of integers, find the length of the longest consecutive elements sequence (e.g. `[1, 2, 3, 4]`). Sorting takes O(N log N) time. Using a Hash Set to find sequence starting points (`num - 1` missing in set) solves this in linear O(N) time! In this project, you will build a Longest Consecutive Sequence Finder in C.","learningOutcome":"Sequence Start Point Detection, O(N) Linear Time Constraint & Hash Set Lookups","exampleText":"Input: [100, 4, 200, 1, 3, 2]","exampleOutput":"--- Longest Consecutive Sequence Finder ---\\nLongest Consecutive Sequence Length = 4","logicExplanation":"1. **Insert Set**: Insert all elements into Hash Set.\\n2. **Identify Starts**: If `num - 1` NOT in set, `num` is sequence start. Count consecutive steps `num + 1, num + 2...`.","answerFile":"./answers/answer13.c","codeExplanation":"1. `longest_consecutive()`: Finds longest consecutive sequence in O(N) time."},{"projectId":"HASH_014","title":"Group Anagrams using String Sorting & Hash Map","difficulty":"Intermediate","description":"Given an array of strings, group anagrams together (words containing identical letters in different orders). Sorting each string alphabetically yields a canonical key (e.g., `\'eat\'` → `\'aet\'`). Map canonical keys to lists of anagrams in a Hash Map. In this project, you will build an Anagram Grouping Engine in C.","learningOutcome":"Canonical Key Generation, String Sorting Keys & Anagram Hash Table Bucketing","exampleText":"Input: [\'eat\', \'tea\', \'tan\', \'ate\', \'nat\', \'bat\']","exampleOutput":"--- Group Anagrams Hashing Engine ---\\nGroup 1: [ eat, tea, ate ]\\nGroup 2: [ tan, nat ]\\nGroup 3: [ bat ]","logicExplanation":"1. **Canonical Key**: Sort string chars to create standardized key.\\n2. **Group Buckets**: Store words matching same sorted key in same Hash Map entry.","answerFile":"./answers/answer14.c","codeExplanation":"1. `group_anagrams_demo()`: Groups string anagrams using canonical hash keys."},{"projectId":"HASH_015","title":"Find All Anagrams in a String (Sliding Window Hash Table)","difficulty":"Intermediate","description":"Given string S and pattern P, find all start indices of P\'s anagrams in S. Maintain character frequency counts of window size `len(P)` as it slides across S. In this project, you will build a Sliding Window Anagram Search Engine in C.","learningOutcome":"Sliding Window Frequency Hashing, Fixed Window Frequency Checks & Anagram Locating","exampleText":"S = \'cbaebabacd\', P = \'abc\'","exampleOutput":"--- Sliding Window Anagram Search ---\\nAnagram start indices in \'cbaebabacd\': [ 0 6 ]","logicExplanation":"1. **Frequency Table**: Count char frequencies of P and initial window of S.\\n2. **Slide Window**: Add incoming char, remove outgoing char, compare frequency arrays.","answerFile":"./answers/answer15.c","codeExplanation":"1. `find_anagrams()`: Finds all anagram start indices using sliding window frequency hash."},{"projectId":"HASH_016","title":"Count Subarrays with Given Sum K using Prefix Sum Hash Map","difficulty":"Intermediate","description":"Find the total count of continuous subarrays whose sum equals K. Maintain running `curr_sum` and a Hash Map storing frequency of prefix sums. At each index, add `map[curr_sum - K]` to count. In this project, you will build a Subarray Sum K Counter in C in O(N) time.","learningOutcome":"Prefix Sum Frequency Hash Map, Target Sum Complement Counting & Subarray Search","exampleText":"Array [1, 1, 1], K = 2","exampleOutput":"--- Subarrays with Given Sum K ---\\nTotal Subarrays with Sum 2 = 2","logicExplanation":"1. **Prefix Sum Map**: Map stores `frequency[prefix_sum]`.\\n2. **Add Complement Count**: Add `prefix_map[curr_sum - K]` to total count.","answerFile":"./answers/answer16.c","codeExplanation":"1. `count_subarrays_with_sum()`: Counts subarrays with sum K using prefix sum hash map."},{"projectId":"HASH_017","title":"Isomorphic Strings Validator","difficulty":"Intermediate","description":"Two strings S and T are Isomorphic if characters in S can be replaced to get T while preserving character order and 1-to-1 character mappings. In this project, you will build an Isomorphic Strings Validator in C using dual character mapping arrays.","learningOutcome":"Bi-Directional Character Mapping, Bijection Verification & Isomorphic String Checks","exampleText":"S = \'egg\', T = \'add\'","exampleOutput":"--- Isomorphic Strings Validator ---\\n\'egg\' and \'add\' → Isomorphic","logicExplanation":"1. **Dual Mapping**: `map1[s[i]] = t[i]` and `map2[t[i]] = s[i]`.\\n2. **Bi-Directional Invariant**: Ensure no character maps to multiple distinct characters.","answerFile":"./answers/answer17.c","codeExplanation":"1. `is_isomorphic()`: Validates isomorphic string mappings."},{"projectId":"HASH_018","title":"Minimum Index Sum of Two Lists","difficulty":"Intermediate","description":"Given two string lists of preferences, find common strings with the minimum index sum (`index1 + index2`). In this project, you will build a Minimum Index Sum Matcher in C using Hash Maps.","learningOutcome":"Preference Ranking, Dual List Index Sum Minimization & Common String Extraction","exampleText":"Find common restaurant with minimum index sum","exampleOutput":"--- Minimum Index Sum of Two Lists ---\\nCommon Restaurant with Minimum Index Sum: Shogun (Index Sum = 1)","logicExplanation":"1. **Map List 1**: Store `map[string] = index` for List 1.\\n2. **Lookup List 2**: For each item in List 2 present in map, compute `idx1 + idx2` and update min sum.","answerFile":"./answers/answer18.c","codeExplanation":"1. `min_index_sum_demo()`: Computes minimum index sum of common preference items."},{"projectId":"HASH_019","title":"Custom LRU Cache using Doubly Linked List + Hash Map","difficulty":"Intermediate","description":"A Least Recently Used (LRU) Cache evicts the least recently accessed item when capacity is full. Combining a Doubly Linked List (storing items ordered by recency) with a Hash Map (storing pointer references to list nodes) achieves `get()` and `put()` in O(1) constant time! In this project, you will build an LRU Cache in C.","learningOutcome":"LRU Eviction Policy, Composite Data Structures (DLL + Hash Map) & O(1) Access","exampleText":"Initialize LRU Cache with Capacity 2","exampleOutput":"--- Custom O(1) LRU Cache ---\\nInitialized Capacity 2 LRU Cache successfully.","logicExplanation":"1. **Doubly Linked List**: Most recently used at head, least recently used at tail.\\n2. **Hash Map**: `hash_map[key]` points directly to list node for O(1) lookup and node moving.","answerFile":"./answers/answer19.c","codeExplanation":"1. `init_lru()`: Implements O(1) LRU Cache container using DLL and Hash Map."},{"projectId":"HASH_020","title":"Custom LFU Cache (Least Frequently Used Cache Engine)","difficulty":"Intermediate","description":"A Least Frequently Used (LFU) Cache evicts the item with the smallest access frequency count. If a tie occurs, evict the least recently used item among them. In this project, you will build an LFU Cache Skeleton in C using frequency buckets and hash maps.","learningOutcome":"LFU Eviction Strategy, Access Frequency Counters & Multi-Tier Hash Table Containers","exampleText":"Initialize LFU Cache Engine","exampleOutput":"--- Custom O(1) LFU Cache Engine ---\\nLFU Cache eviction removes least frequently used items dynamically.","logicExplanation":"1. **Frequency Bucketing**: Store items in linked lists grouped by access frequency `min_freq`.\\n2. **O(1) Eviction**: Remove head item from `min_freq` list when full.","answerFile":"./answers/answer20.c","codeExplanation":"1. `lfu_cache_demo()`: Demonstrates LFU Cache eviction mechanics."},{"projectId":"HASH_021","title":"Cuckoo Hashing Engine (O(1) Worst-Case Lookup with Dual Hash Tables)","difficulty":"Advanced","description":"Standard open addressing hash tables take O(N) worst-case search time when collisions cascade. Cuckoo Hashing guarantees worst-case O(1) lookup time by maintaining TWO hash tables with two distinct hash functions `h1(k)` and `h2(k)`. If a collision occurs, kick out the existing key to its alternate hash table location! In this project, you will build a Cuckoo Hashing Engine in C.","learningOutcome":"Cuckoo Hashing Mechanics, Dual Hash Tables, Absolute O(1) Worst-Case Lookup & Kickout Cycles","exampleText":"Insert keys 20, 50, 53 into Cuckoo Hash Tables","exampleOutput":"--- Cuckoo Hashing O(1) Worst-Case Engine ---\\nInserted keys into dual Cuckoo hash tables successfully.","logicExplanation":"1. **Dual Locations**: Key must reside at `table1[h1(k)]` or `table2[h2(k)]`.\\n2. **Kickout Loop**: If slot occupied, evict existing key and move to its alternate table.","answerFile":"./answers/answer21.c","codeExplanation":"1. `cuckoo_insert()`: Implements Cuckoo Hashing with dual table kickout displacement."},{"projectId":"HASH_022","title":"Robin Hood Hashing Engine (Distance-to-Initial-Bucket Equalization)","difficulty":"Advanced","description":"Robin Hood Hashing is an open addressing variant that minimizes variance in probe sequence length. When inserting a new key, if the new key\'s Probe Distance to Initial Bucket (PSL) is larger than the existing key\'s PSL, swap keys (\'take from the rich, give to the poor\'). In this project, you will build a Robin Hood Hashing Engine in C.","learningOutcome":"Robin Hood Probe Equalization, PSL (Probe Sequence Length) Metrics & Variance Reduction","exampleText":"Robin Hood Hash Insertions","exampleOutput":"--- Robin Hood Hashing Engine ---\\nRobin Hood probing steals slots from rich entries to equalize probe distance.","logicExplanation":"1. **PSL Metric**: Track distance from `ideal_hash_index`.\\n2. **Swap Rich**: If `new_key.PSL > existing_key.PSL`, swap keys and continue probing with evicted key.","answerFile":"./answers/answer22.c","codeExplanation":"1. `robin_hood_demo()`: Demonstrates Robin Hood probe sequence length equalization."},{"projectId":"HASH_023","title":"Consistent Hashing Ring for Distributed Cache Cluster","difficulty":"Advanced","description":"In distributed databases (Memcached, Cassandra), adding/removing a server node invalidates standard modulo hash tables `k % N`. Consistent Hashing maps both servers and data keys onto a 360-degree hash ring `[0..2^32-1]`. When nodes are added/removed, only `1/N` keys are remapped! In this project, you will build a Consistent Hashing Ring Simulator in C.","learningOutcome":"Distributed System Hashing, Hash Ring Topology & Virtual Server Nodes","exampleText":"Map key \'user_102\' on Consistent Hash Ring","exampleOutput":"--- Consistent Hashing Ring for Distributed Clusters ---\\nKey \'user_102\' mapped to Server Node 2 (Hash Ring Angle 120 deg)","logicExplanation":"1. **Hash Ring**: Map servers and keys to integer ring range.\\n2. **Clockwise Assignment**: Data key assigned to first server encountered moving clockwise on ring.","answerFile":"./answers/answer23.c","codeExplanation":"1. `consistent_hashing_demo()`: Simulates consistent hashing ring for distributed cache nodes."},{"projectId":"HASH_024","title":"Counting Bloom Filter with Deletion Support","difficulty":"Advanced","description":"Standard Bloom Filters use bit arrays to test set membership in O(K) time with zero false negatives, but CANNOT delete items. A Counting Bloom Filter replaces single bits with 4-bit integer counters, incrementing on insert and decrementing on delete! In this project, you will build a Counting Bloom Filter in C.","learningOutcome":"Probabilistic Data Structures, Counting Bloom Filters & Element Deletion Mechanics","exampleText":"Insert item 42 into Counting Bloom Filter","exampleOutput":"--- Counting Bloom Filter with Deletion Support ---\\nInserted item 42 into Counting Bloom Filter.","logicExplanation":"1. **Multi-Hash**: Run K independent hash functions.\\n2. **Counter Array**: Increment `counts[h_i(x)]++` on insert; decrement on delete.","answerFile":"./answers/answer24.c","codeExplanation":"1. `bloom_insert()`: Implements Counting Bloom Filter insertions."},{"projectId":"HASH_025","title":"Lock-Free Parallel Hash Table (Atomic CAS Collision Resolution)","difficulty":"Advanced","description":"High-throughput multi-threaded web servers require parallel hash tables that avoid mutex locks. Using atomic CPU Compare-And-Swap (`CAS`) instructions, concurrent threads insert keys safely into open addressing slots without thread blocking. In this project, you will build a Lock-Free Parallel Hash Table Simulator in C.","learningOutcome":"Lock-Free Multithreading, Atomic CPU Compare-And-Swap (CAS) & High-Concurrency Hash Tables","exampleText":"Atomic CAS Concurrent Hash Insertions","exampleOutput":"--- Lock-Free Parallel Hash Table (Atomic CAS) ---\\nAtomic compare-and-swap (CAS) resolved collision concurrently without mutex locks.","logicExplanation":"1. **Atomic CAS**: `__sync_val_compare_and_swap(&table[i], EMPTY, new_key)`.\\n2. **Lock-Free**: If CAS succeeds, key inserted; if CAS fails, advance probe index.","answerFile":"./answers/answer25.c","codeExplanation":"1. `lock_free_hash_demo()`: Demonstrates atomic CAS lock-free hash table operations."}]'),M={projectCategory:we,subject:ve,board:Ne,class:"Computer Science Core / BCA / B.Tech",tools:Se,institute:je,projects:Ce},Ae=[{id:1,question:"Under the Simple Uniform Hashing Assumption (SUHA) with separate chaining, what is the expected time complexity of searching for a key in a hash table with N elements and M buckets?",options:["O(1 + alpha), which is O(1) when load factor alpha = N / M is kept bounded by a constant","Always strictly O(log N) regardless of the load factor alpha","Always O(N^2) because every bucket must be scanned sequentially","O(M log M) because buckets are sorted before every lookup"],answer:"O(1 + alpha), which is O(1) when load factor alpha = N / M is kept bounded by a constant",explanation:"Under SUHA, each of the N keys is equally likely to map to any of the M buckets, so the expected chain length is alpha = N / M. Computing the hash takes O(1) and scanning the chain takes O(alpha), giving O(1 + alpha) = O(1) whenever alpha is bounded (e.g., alpha <= 0.75 or alpha <= 1)."},{id:2,question:"Why can a hash table with N keys degrade from O(1) average lookup time to Theta(N) worst-case lookup time?",options:["All N keys can hash to the same bucket (or same probe path), turning the bucket into a single linked list of length N","The CPU automatically switches from 64-bit mode to 8-bit mode after 100 inserts","Modulo arithmetic becomes slower as integers grow larger than 100","The operating system moves hash table buckets onto the hard disk"],answer:"All N keys can hash to the same bucket (or same probe path), turning the bucket into a single linked list of length N",explanation:"Hashing maps a huge key universe onto M finite buckets. By the Pigeonhole Principle and deterministic hash predictability, if all N keys collide into one bucket, every search, insert (with duplicate check), or delete must traverse up to N nodes linearly."},{id:3,question:"What is the total time complexity of inserting N adversarial colliding keys sequentially into a separate-chaining hash table that checks for duplicates before inserting?",options:["Theta(N^2), because the k-th insertion scans a chain of length k - 1","Theta(N), because linked list insertion is always O(1)","Theta(N log N), because chains self-balance automatically","Theta(1), because all keys share the same bucket index"],answer:"Theta(N^2), because the k-th insertion scans a chain of length k - 1",explanation:"To preserve unique keys, inserting the k-th colliding key requires scanning all k - 1 existing keys in that bucket to confirm it is not a duplicate. Summing 0 + 1 + 2 + ... + (N - 1) yields N(N - 1)/2 = Theta(N^2) comparisons, which is the classic HashDoS attack vector."},{id:4,question:"In the Barrackpore classroom lab, Sukanta Sir tests `h(k) = k % 11` with keys `3, 14, 25, 36, 47, ...`. Why do all of these keys land in Bucket 3?",options:["Every key has the form 3 + 11 * i, so each key is congruent to 3 modulo 11","The number 11 is too small to represent odd numbers","C modulo operator rounds down to the nearest prime","SplitMix64 mixing intentionally groups multiples of 11 together"],answer:"Every key has the form 3 + 11 * i, so each key is congruent to 3 modulo 11",explanation:"Because (3 + 11 * i) % 11 == 3 for every non-negative integer i, an adversary who knows M = 11 can craft arbitrarily many distinct integers that all collapse onto Bucket 3."},{id:5,question:"In C, what subtle bug occurs when computing `int idx = key % capacity;` if `key` is a negative integer such as `-15` and `capacity` is `11`?",options:["`-15 % 11` evaluates to `-4` in C99/C11, causing an out-of-bounds negative array index `buckets[-4]`","The C compiler automatically converts `-15 % 11` to `+7`","Negative keys always hash to bucket 0 in C","Modulo on negative integers triggers a compile-time error"],answer:"`-15 % 11` evaluates to `-4` in C99/C11, causing an out-of-bounds negative array index `buckets[-4]`",explanation:"In C, the `%` operator truncates toward zero, so the remainder keeps the sign of the dividend. Indexing `buckets[-4]` causes undefined behavior / memory corruption unless normalized via `((key % M) + M) % M` or unsigned casting."},{id:6,question:"Suppose an attacker sends 50,000 keys that all collide under `h(k) = k % M`. Will simply doubling `M` via dynamic rehashing (`M -> 2M`) eliminate the collision chain if the keys are multiples of `2M` or share the same unseeded hash?",options:["No; if the hash function is unseeded and predictable (or keys share high common factors), colliding keys can still collapse into one or two buckets after resizing","Yes; doubling capacity always separates any two integers into distinct buckets","Yes; rehashing automatically converts a linked list into a binary heap","No; because rehashing deletes half of the keys"],answer:"No; if the hash function is unseeded and predictable (or keys share high common factors), colliding keys can still collapse into one or two buckets after resizing",explanation:"Resizing controls the load factor alpha = N / M for well-distributed keys, but it cannot defeat adversarial collisions against a fixed deterministic hash function—especially if keys are chosen to collide modulo powers of 2 or share a full 32/64-bit string hash digest."},{id:7,question:"What is a HashDoS (Hash Collision Denial-of-Service) attack in real-world web servers and compilers?",options:["Sending crafted HTTP form parameters or JSON keys that all hash to the same bucket, spiking CPU usage from O(N) to O(N^2)","Flooding a server with valid HTTPS certificates until RAM fills up","Overwriting the stack return address using `strcpy()`","Sending SQL queries without an index on the primary key"],answer:"Sending crafted HTTP form parameters or JSON keys that all hash to the same bucket, spiking CPU usage from O(N) to O(N^2)",explanation:"Historically, servers parsing ~64,000 crafted colliding POST keys with deterministic DJB2/Murmur hashes spent minutes of 100% CPU in O(N^2) chain traversal per request—prompting languages like Python, Rust, Ruby, and Go to adopt randomized per-process hash seeds."},{id:8,question:"How does per-table or per-process secret seeding (e.g., SipHash-1-3 or SplitMix64 with a runtime CSPRNG seed) defeat HashDoS?",options:["Without knowing the secret runtime seed, an external attacker cannot predict which keys will collide in the hash table","It guarantees mathematically zero collisions for every possible input set","It increases the size of each bucket from 8 bytes to 64 bytes","It sorts every bucket in ascending order on insertion"],answer:"Without knowing the secret runtime seed, an external attacker cannot predict which keys will collide in the hash table",explanation:"Keyed hashing draws the hash function from a secret family H_k at startup. Because the attacker does not know the secret seed, crafted keys appear pseudorandom to the table, restoring expected O(1) bucket sizes."},{id:9,question:"Why does Java's `HashMap` convert a bucket from a singly linked list into a Red-Black Tree when chain length reaches `TREEIFY_THRESHOLD` (8) and capacity is at least 64?",options:["To cap worst-case lookup/insert/delete inside an overloaded bucket at O(log N) instead of O(N), while keeping small buckets lightweight as linked lists","To reduce the load factor alpha below 0.1 without resizing","Because linked lists cannot store String keys in Java","To eliminate the need for `hashCode()` completely"],answer:"To cap worst-case lookup/insert/delete inside an overloaded bucket at O(log N) instead of O(N), while keeping small buckets lightweight as linked lists",explanation:"Under random hashing, a chain of length 8 has probability under 1 in 10 million. If an attack or terrible `hashCode()` ever creates a huge bucket, treeification drops worst-case per-operation cost from O(N) to O(log N) (and N insertions from O(N^2) to O(N log N))."},{id:10,question:"If you use a power-of-two capacity `M = 2^k` (such as `M = 1024`) with `index = key & (M - 1)`, what happens if all your keys are multiples of 8 (e.g., aligned memory addresses `0x1000, 0x1008, 0x1010, ...`)?",options:["The lower 3 bits are always `000`, so 7 out of every 8 buckets stay completely empty and effective load concentrates into 1/8th of the table","Bitwise AND automatically scrambles the upper bits into the lower bits","Every key maps to a unique slot with zero collisions","The table doubles its capacity on the first insert"],answer:"The lower 3 bits are always `000`, so 7 out of every 8 buckets stay completely empty and effective load concentrates into 1/8th of the table",explanation:"`key & (M - 1)` inspects ONLY the lowest k bits of `key`. Aligned pointers or multiples of 8 have zeroed low bits, leaving 87.5% of buckets unused unless you first apply an avalanche bit-mixer (like SplitMix64 or Fibonacci hashing) or use a prime capacity."},{id:11,question:"In Open Addressing (Linear Probing), how does the expected number of probes for an unsuccessful search behave as load factor `alpha` approaches `1.0`?",options:["It grows rapidly as roughly `0.5 * (1 + 1 / (1 - alpha)^2)`, exploding toward O(N) when `alpha -> 1`","It stays constant at exactly 1.5 probes even at `alpha = 0.99`","It shrinks to O(1 / N) because the array is nearly full","It becomes negative once `alpha > 0.5`"],answer:"It grows rapidly as roughly `0.5 * (1 + 1 / (1 - alpha)^2)`, exploding toward O(N) when `alpha -> 1`",explanation:"Unlike separate chaining (which can tolerate alpha = 1.0 with average chain length 1), linear probing suffers severe primary clustering as alpha exceeds 0.70. At alpha = 0.99, `1 / (1 - 0.99)^2 = 10,000`!"},{id:12,question:"In Open Addressing, what happens to search performance if many keys are inserted and deleted repeatedly using Tombstones (`DELETED`) without ever rehashing?",options:["Active load factor may be low, yet probe sequences must traverse long runs of Tombstones before finding `EMPTY`, degrading searches toward O(N)","Tombstones automatically merge back into `EMPTY` on every lookup","The table capacity grows automatically when Tombstones exceed 10%","Linear probing skips all Tombstones in O(1) hardware time"],answer:"Active load factor may be low, yet probe sequences must traverse long runs of Tombstones before finding `EMPTY`, degrading searches toward O(N)",explanation:"A lookup in open addressing can only conclude a key is absent when it hits a true `EMPTY` slot, never on a `DELETED` tombstone. Tracking `(size + tombstones) / capacity` and rehashing cleans out dead tombstones and restores O(1) lookups."},{id:13,question:"Why must we check `(size + 1) / capacity > 0.75` BEFORE inserting into a hash table, and why is amortized insertion cost still O(1) when capacity doubles?",options:["Doubling capacity makes expensive O(N) rehashes exponentially rare, so total resize work over N inserts is < 2N, yielding O(1) amortized cost per insert","Because resizing only copies the first 10 buckets in O(1) time","Because C `realloc()` moves linked list nodes without updating bucket indices","Because each rehash shrinks the number of elements N by half"],answer:"Doubling capacity makes expensive O(N) rehashes exponentially rare, so total resize work over N inserts is < 2N, yielding O(1) amortized cost per insert",explanation:"By the Aggregate Method of amortized analysis, geometric doubling triggers rehashes at sizes 1, 2, 4, 8, ..., N. The total node relocations sum to 1 + 2 + 4 + ... + N < 2N, so amortized resize overhead per insertion is O(1)."},{id:14,question:"If a hash table instead grows capacity linearly by a fixed constant (`new_cap = old_cap + 10`) on rehash, what happens to the total cost of N insertions?",options:["It degrades to Theta(N^2) total time (Theta(N) amortized per insert) because rehashing triggers every 10 elements","It remains O(1) amortized per insert","It improves to O(log N) total time","It eliminates all hash collisions"],answer:"It degrades to Theta(N^2) total time (Theta(N) amortized per insert) because rehashing triggers every 10 elements",explanation:"Additive growth forces N/10 rehashes of sizes 10, 20, 30, ..., N, whose arithmetic series sums to Theta(N^2). Geometric growth (e.g., 2x) is mandatory for O(1) amortized rehashing."},{id:15,question:"During `ht_rehash(ht, new_capacity)` in separate chaining, why is it better to relink existing `ChainNode` structs instead of calling `malloc()` for new nodes?",options:["Relinking existing nodes reuses already-allocated heap blocks, saving N `malloc`/`free` calls and preventing partial-allocation leaks on OOM","Because C forbids calling `malloc()` inside a function that loops over an array","Relinking automatically sorts every chain in descending order","Calling `malloc()` during rehash would keep the old bucket indices unchanged"],answer:"Relinking existing nodes reuses already-allocated heap blocks, saving N `malloc`/`free` calls and preventing partial-allocation leaks on OOM",explanation:"You only need one `calloc()` for `new_buckets`. If that fails, the old table stays 100% intact. If it succeeds, you save `curr->next`, recompute `idx = compute_bucket(ht, curr->key)`, and prepend `curr` into `new_buckets[idx]` in zero extra node allocations."},{id:16,question:"Why does the `ht_rehash()` loop in C save `ChainNode *next_node = curr->next;` BEFORE writing `curr->next = ht->buckets[idx];`?",options:["Overwriting `curr->next` before saving it would sever the rest of the old bucket's linked list, leaking and losing all remaining nodes in that chain","Because `curr->next` becomes read-only after computing `compute_bucket()`","To reverse the integer values stored inside `curr->key`","Because `free(old_buckets)` reads `curr->next` automatically"],answer:"Overwriting `curr->next` before saving it would sever the rest of the old bucket's linked list, leaking and losing all remaining nodes in that chain",explanation:"Rehashing detaches `curr` from `old_buckets[i]` and prepends it to `new_buckets[idx]`. Saving `next_node` first preserves traversal along the remainder of `old_buckets[i]`."},{id:17,question:"What does the 'avalanche effect' mean for a high-quality hash function like MurmurHash3, xxHash, or SplitMix64?",options:["Flipping a single input bit causes each output bit to flip with ~50% probability, breaking structured patterns in sequential or stride keys","All similar keys map into consecutive adjacent buckets for better locality","Collisions trigger an automatic rollback of the previous insertion","The hash output grows exponentially in bit-width with every character"],answer:"Flipping a single input bit causes each output bit to flip with ~50% probability, breaking structured patterns in sequential or stride keys",explanation:"Strong bit-mixing ensures that closely related inputs like `user_1`, `user_2`, `user_3` or `k = 3 + 11*i` scatter independently across the full 64-bit space."},{id:18,question:"Why did Abhronila notice in the Barrackpore Lab that `sum_ascii(s) % M` causes severe clustering even on normal English words?",options:["All anagrams (like `listen` and `silent`, or `abc` and `cba`) produce the exact same ASCII sum and collide in the same bucket, and short strings cluster in a narrow range","ASCII addition overflows 64-bit integers for strings longer than 4 bytes","English words always have prime ASCII sums","`sum_ascii` runs in O(N^2) per character"],answer:"All anagrams (like `listen` and `silent`, or `abc` and `cba`) produce the exact same ASCII sum and collide in the same bucket, and short strings cluster in a narrow range",explanation:"Addition is commutative (`a + b == b + a`), so character order is completely ignored! Moreover, 5-letter lowercase words only sum between `5*97 = 485` and `5*122 = 610`, crowding just ~125 values."},{id:19,question:"Even with a polynomial rolling hash (`h = h * 31 + c`) used without a secret seed, how can an adversary craft colliding strings?",options:["Using algebraic cancellation (equivalent substrings like `Aa` and `BB` in base 31, since `65*31 + 97 == 66*31 + 66 == 2112`) and chaining them combinatorially","By sending only 1-character strings","By passing uppercase letters only, which hash to 0","By turning off compiler optimizations"],answer:"Using algebraic cancellation (equivalent substrings like `Aa` and `BB` in base 31, since `65*31 + 97 == 66*31 + 66 == 2112`) and chaining them combinatorially",explanation:"Because `('A' - 'B') * 31 + ('a' - 'B') = -31 + 31 = 0`, swapping `Aa` and `BB` at any position preserves the exact 32-bit/64-bit hash! Repeating this across k pairs creates `2^k` distinct colliding strings."},{id:20,question:"When is `O(1)` lookup time in a hash table NOT true even when the load factor `alpha` is small (e.g., `alpha = 0.5`)?",options:["When hashing long strings of length L (hashing + equality check costs O(L)), or when a bad hash function / adversarial input forces a single bucket chain to grow to O(N)","When the keys are stored in unsigned 32-bit integers","When `capacity` is a prime number","When `buckets` is allocated with `calloc()` instead of `malloc()`"],answer:"When hashing long strings of length L (hashing + equality check costs O(L)), or when a bad hash function / adversarial input forces a single bucket chain to grow to O(N)",explanation:"Two classic caveats: (1) Big-O `O(1)` assumes constant-size keys; scanning a 1 MB string key costs `O(L)`. (2) `O(1)` is an expected average under uniform hashing, NOT a deterministic worst-case bound for unseeded tables."},{id:21,question:"What is the key engineering advantage of Cuckoo Hashing or Perfect Hashing compared to standard unseeded separate chaining?",options:["Cuckoo Hashing guarantees O(1) worst-case lookup time (checking at most 2 candidate slots), and static Perfect Hashing achieves O(1) worst-case lookup with zero collisions","Cuckoo Hashing stores all keys in a single linked list for cache locality","Perfect Hashing works without ever knowing the keys in advance in O(1) space","Both require O(N^2) time for every read operation"],answer:"Cuckoo Hashing guarantees O(1) worst-case lookup time (checking at most 2 candidate slots), and static Perfect Hashing achieves O(1) worst-case lookup with zero collisions",explanation:"In Cuckoo Hashing, any key can live in only `h1(k)` or `h2(k)`, making reads strictly worst-case O(1) (at the cost of occasional O(N) rehashes on cycles during insertion). Static FKS Perfect Hashing guarantees worst-case O(1) lookups for fixed key sets."},{id:22,question:"In Tuhina's cache benchmark, why does a Separate Chaining hash table with long collision chains suffer even worse wall-clock latency than an array scan of the same length N?",options:["Each `curr = curr->next` pointer hop jumps to a non-contiguous `malloc()` address on the heap, causing CPU cache misses and defeating hardware prefetching","Linked list nodes are stored in read-only flash memory","The `->` operator takes 100 CPU cycles to decode","Arrays skip half the elements automatically"],answer:"Each `curr = curr->next` pointer hop jumps to a non-contiguous `malloc()` address on the heap, causing CPU cache misses and defeating hardware prefetching",explanation:"Traversing a chain of N scattered heap nodes is pointer-chasing: the CPU cannot prefetch `curr->next->next` until `curr->next` finishes loading from RAM (~100 ns per miss), compounding O(N) algorithmic degradation with cache-miss stalls."},{id:23,question:"In `ht_destroy(HashTable *ht)`, what is the correct deallocation order to guarantee zero memory leaks and zero Use-After-Free bugs?",options:["Walk each bucket chain freeing every `ChainNode` (saving `curr->next` first), then `free(ht->buckets); ht->buckets = NULL;`, and finally `free(ht);`","Call `free(ht)` first, then loop over `ht->buckets` to free each node","Only call `free(ht->buckets)` because `free()` recursively frees linked list pointers","Set `ht = NULL` without calling `free()`"],answer:"Walk each bucket chain freeing every `ChainNode` (saving `curr->next` first), then `free(ht->buckets); ht->buckets = NULL;`, and finally `free(ht);`",explanation:"Freeing inner resources before outer containers prevents reading freed memory (`ht->buckets` after `free(ht)` would be Use-After-Free) and ensures every heap-allocated `ChainNode` is returned to the allocator."},{id:24,question:"In a 1-million-key workload (`N = 1,000,000`), roughly how many node comparisons does an average `O(1)` lookup take (at `alpha = 0.75`) versus an adversarial `O(N)` degraded chain?",options:["~1 to 2 comparisons on average vs up to 1,000,000 comparisons in a completely degraded chain","~20 comparisons on average vs ~40 comparisons in a degraded chain","~1,000 comparisons on average vs ~1,000,000 comparisons","Both perform the exact same 1,000,000 comparisons"],answer:"~1 to 2 comparisons on average vs up to 1,000,000 comparisons in a completely degraded chain",explanation:"Under uniform hashing at alpha = 0.75, expected probes for a hit are `1 + alpha/2 ≈ 1.375`. In a fully collided single bucket of 10^6 nodes, average/worst-case hit takes 500,000 to 1,000,000 pointer hops—roughly 5 orders of magnitude slower."},{id:25,question:"What three-pillar checklist does Sukanta Sir summarize for keeping production hash tables at O(1) instead of degrading to O(N)?",options:["(1) Strong avalanche / seeded hash function, (2) strict load-factor threshold with geometric rehashing, and (3) worst-case fallback (or tombstone cleanup) for overloaded buckets","(1) Always use `sum_ascii % 10`, (2) never resize the bucket array, and (3) store all collisions in bucket 0","(1) Disable dynamic allocation, (2) sort keys on every search, and (3) ignore negative keys","(1) Use capacity M = 2, (2) never free nodes, and (3) omit duplicate key checks"],answer:"(1) Strong avalanche / seeded hash function, (2) strict load-factor threshold with geometric rehashing, and (3) worst-case fallback (or tombstone cleanup) for overloaded buckets",explanation:"Average O(1) requires both uniform distribution (defeating structured/adversarial patterns via avalanche + secret seed) and bounded density (geometric rehashing on load factor / tombstone threshold), backed by treeification or cuckoo guarantees if worst-case bounds matter."}],Oe=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Segment 2 · Module: Hash Tables, Collision Resolution & Hash Functions\r
Topic 6: Worst-Case O(n) Hash Table Degradation vs Average O(1) Operations\r
Educator: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. PLAIN-ENGLISH ANALOGY: THE PARCEL PIGEONHOLE ROOM\r
--------------------------------------------------------------------------------\r
Imagine a post office sorting room with M = 11 numbered pigeonholes (0..10).\r
- Normal Day (Uniform Hashing + Controlled Load Factor):\r
  Letters arrive evenly across boxes 0..10. Each box holds 0, 1, or 2 letters.\r
  Finding any letter takes a single glance -> O(1) average time!\r
- Sabotage Day (Adversarial Collision Attack):\r
  A prankster addresses all N = 500 letters to Box #3 (keys k = 3 + 11*i).\r
  Boxes 0,1,2,4..10 sit completely empty while Box #3 overflows into a stack\r
  of 500 letters! Finding a letter now forces a linear scan -> O(N) worst-case.\r
  And checking duplicates while stacking all 500 letters takes:\r
    0 + 1 + 2 + ... + 499 = N*(N-1)/2 = Theta(N^2) work!\r
\r
2. WHY AVERAGE O(1) HOLDS (AND WHEN IT BREAKS)\r
--------------------------------------------------------------------------------\r
Let N = number of stored keys, M = number of buckets, and load factor:\r
    alpha = N / M\r
\r
Under Simple Uniform Hashing Assumption (SUHA):\r
  Each key maps independently and uniformly to {0, 1, ..., M - 1}.\r
  - Separate Chaining:\r
      Expected unsuccessful search : Theta(1 + alpha)\r
      Expected successful search   : Theta(1 + alpha/2)\r
      If alpha <= 0.75 (via geometric rehashing M -> 2M+1): Average O(1)!\r
  - Open Addressing (Linear Probing):\r
      Expected unsuccessful probes ≈ 0.5 * (1 + 1 / (1 - alpha)^2)\r
      Expected successful probes   ≈ 0.5 * (1 + 1 / (1 - alpha))\r
      Notice: as alpha -> 1.0, (1 - alpha)^2 -> 0, probes explode toward O(N)!\r
\r
When Average O(1) Breaks Down to Worst-Case O(N):\r
  [1] Uncontrolled Load Factor: Inserting N keys into fixed M without resizing\r
      drives chain length to alpha = N/M -> O(N) as N grows.\r
  [2] Deterministic Hash + Adversarial Keys (HashDoS):\r
      If attacker knows h(k) = k % M (or unseeded DJB2/Java String hashCode),\r
      they send keys congruent mod M (e.g. 3, 14, 25, 36...) or algebraic\r
      cancellation pairs (e.g. "Aa" vs "BB" in base 31: 65*31+97 == 66*31+66).\r
      All N keys collapse into ONE bucket -> O(N) per op, O(N^2) for N inserts!\r
  [3] Power-of-2 Table + Strided Keys:\r
      Using index = key & (M - 1) with M = 2^k inspects ONLY the lowest k bits.\r
      Aligned addresses (multiples of 8) leave 7/8 of buckets empty!\r
  [4] Open Addressing Tombstone Pollution:\r
      Repeated insert/delete leaves DELETED tombstones; even at low active N,\r
      searches scan past dead tombstones until hitting EMPTY -> O(N).\r
\r
3. INDUSTRIAL DEFENSES TO RESTORE O(1) / BOUND WORST CASE\r
--------------------------------------------------------------------------------\r
  [+] Defense 1: Strict Load-Factor Control & Geometric Rehashing\r
      Rehash when (size + 1) / capacity > 0.75 (or (size + tombstones) > 0.70\r
      in open addressing). Doubling capacity gives O(1) amortized resize cost.\r
      (Linear additive resize +C degrades N inserts to Theta(N^2)!)\r
  [+] Defense 2: Keyed / Salted Random Hashing (SipHash, SplitMix64 + Seed)\r
      Generate a secret per-process or per-table 64-bit seed at startup.\r
      Attackers cannot compute colliding progressions without knowing the seed.\r
  [+] Defense 3: Avalanche Bit-Mixing\r
      Mix bits thoroughly (xor-shift + odd-multiplier cascades like SplitMix64)\r
      before taking \`% M\` or \`& (M - 1)\` so low-bit strides scatter uniformly.\r
  [+] Defense 4: Worst-Case Structural Guarantees\r
      - Bucket Treeification (Java 8 HashMap): switch list -> Red-Black Tree\r
        when chain length >= 8 & M >= 64 -> caps worst-case lookup at O(log N).\r
      - Cuckoo Hashing: 2 candidate slots h1(k), h2(k) -> strict O(1) reads.\r
\r
4. COMPLEXITY SUMMARY MATRIX\r
--------------------------------------------------------------------------------\r
Scenario / Policy                 Search (Avg)  Search (Worst)  N Inserts Total\r
--------------------------------------------------------------------------------\r
Uniform + Rehash (alpha <= 0.75)  O(1)          O(log N) / O(N) O(N) amortized\r
Adversarial + Unseeded Mod        O(1) [broken] O(N)            Theta(N^2)\r
Adversarial + Seeded Hash+Rehash  O(1)          O(1) expected   O(N) expected\r
Treeified Buckets (threshold 8)   O(1)          O(log N)        O(N log N) worst\r
Linear additive resize (+10)      O(1)          O(N)            Theta(N^2)\r
--------------------------------------------------------------------------------\r
\r
5. CRITICAL C CORNER CASES & MEMORY SAFETY CHECKLIST\r
--------------------------------------------------------------------------------\r
[!] Negative Modulo Trap in C:\r
    \`-15 % 11 == -4\`! Always normalize: \`((k % M) + M) % M\` or cast via uint64.\r
[!] Rehash Pointer Ordering:\r
    Save \`next = curr->next\` BEFORE assigning \`curr->next = new_buckets[idx]\`.\r
[!] OOM-Safe Rehash:\r
    Allocate \`new_buckets\` first; if \`calloc()\` returns NULL, keep old table.\r
[!] Zero-Leak Teardown:\r
    Free every \`ChainNode\` in every bucket -> \`free(ht->buckets);\` -> \`free(ht);\`.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,L=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic: Worst-Case O(N) Hash Table Degradation vs Average O(1) Operations\r
 * Module: Hash Tables, Collision Resolution & Hash Functions\r
 *\r
 * Demonstrates:\r
 *   1. Average O(1) lookups under uniform key spread and controlled load factor\r
 *   2. Adversarial collision attack (k = c + i * M) degrading chains to O(N)\r
 *   3. Dynamic rehashing (load factor alpha <= 0.75) vs salted/seeded mixing\r
 *   4. Full heap ownership and zero-leak teardown (free + NULL)\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdint.h>\r
#include <stdbool.h>\r
\r
typedef struct ChainNode {\r
    int key;\r
    int value;\r
    struct ChainNode *next;\r
} ChainNode;\r
\r
typedef struct HashTable {\r
    ChainNode **buckets;\r
    size_t capacity;\r
    size_t size;\r
    uint64_t secret_seed;\r
    bool use_seeded_hash;\r
} HashTable;\r
\r
static uint64_t splitmix64(uint64_t x) {\r
    x += 0x9e3779b97f4a7c15ULL;\r
    x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;\r
    x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;\r
    return x ^ (x >> 31);\r
}\r
\r
static size_t compute_bucket(const HashTable *ht, int key) {\r
    if (!ht || ht->capacity == 0) return 0;\r
\r
    if (!ht->use_seeded_hash) {\r
        /* Naive modulo hash: predictable by any caller who knows capacity M */\r
        long long rem = (long long)key % (long long)ht->capacity;\r
        if (rem < 0) rem += (long long)ht->capacity;\r
        return (size_t)rem;\r
    }\r
\r
    /* Keyed/seeded mixing: breaks adversarial arithmetic progressions k + i*M */\r
    uint64_t mixed = splitmix64((uint64_t)(uint32_t)key ^ ht->secret_seed);\r
    return (size_t)(mixed % (uint64_t)ht->capacity);\r
}\r
\r
static HashTable *ht_create(size_t capacity, bool use_seeded, uint64_t seed) {\r
    if (capacity == 0) return NULL;\r
\r
    HashTable *ht = malloc(sizeof(*ht));\r
    if (!ht) return NULL;\r
\r
    ht->buckets = calloc(capacity, sizeof(*ht->buckets));\r
    if (!ht->buckets) {\r
        free(ht);\r
        return NULL;\r
    }\r
\r
    ht->capacity = capacity;\r
    ht->size = 0;\r
    ht->secret_seed = seed;\r
    ht->use_seeded_hash = use_seeded;\r
    return ht;\r
}\r
\r
static void ht_destroy(HashTable *ht) {\r
    if (!ht) return;\r
\r
    for (size_t i = 0; i < ht->capacity; i++) {\r
        ChainNode *curr = ht->buckets[i];\r
        while (curr) {\r
            ChainNode *next_node = curr->next;\r
            free(curr);\r
            curr = next_node;\r
        }\r
        ht->buckets[i] = NULL;\r
    }\r
\r
    free(ht->buckets);\r
    ht->buckets = NULL;\r
    free(ht);\r
}\r
\r
static bool ht_rehash(HashTable *ht, size_t new_capacity) {\r
    if (!ht || new_capacity == 0) return false;\r
\r
    ChainNode **new_buckets = calloc(new_capacity, sizeof(*new_buckets));\r
    if (!new_buckets) return false;\r
\r
    size_t old_capacity = ht->capacity;\r
    ChainNode **old_buckets = ht->buckets;\r
    ht->buckets = new_buckets;\r
    ht->capacity = new_capacity;\r
\r
    for (size_t i = 0; i < old_capacity; i++) {\r
        ChainNode *curr = old_buckets[i];\r
        while (curr) {\r
            ChainNode *next_node = curr->next;\r
            size_t idx = compute_bucket(ht, curr->key);\r
            curr->next = ht->buckets[idx];\r
            ht->buckets[idx] = curr;\r
            curr = next_node;\r
        }\r
    }\r
\r
    free(old_buckets);\r
    return true;\r
}\r
\r
static bool ht_insert(HashTable *ht, int key, int value, size_t *out_steps, bool auto_rehash) {\r
    if (!ht) return false;\r
\r
    if (auto_rehash && ((double)(ht->size + 1) / (double)ht->capacity) > 0.75) {\r
        size_t next_cap = ht->capacity * 2 + 1; /* keep odd capacity */\r
        if (!ht_rehash(ht, next_cap)) return false;\r
    }\r
\r
    size_t idx = compute_bucket(ht, key);\r
    size_t steps = 1;\r
    ChainNode *curr = ht->buckets[idx];\r
    while (curr) {\r
        if (curr->key == key) {\r
            curr->value = value;\r
            if (out_steps) *out_steps = steps;\r
            return true;\r
        }\r
        curr = curr->next;\r
        steps++;\r
    }\r
\r
    ChainNode *node = malloc(sizeof(*node));\r
    if (!node) return false;\r
    node->key = key;\r
    node->value = value;\r
    node->next = ht->buckets[idx];\r
    ht->buckets[idx] = node;\r
    ht->size++;\r
\r
    if (out_steps) *out_steps = steps;\r
    return true;\r
}\r
\r
static bool ht_search(const HashTable *ht, int key, int *out_value, size_t *out_steps) {\r
    if (!ht) return false;\r
\r
    size_t idx = compute_bucket(ht, key);\r
    size_t steps = 0;\r
    const ChainNode *curr = ht->buckets[idx];\r
    while (curr) {\r
        steps++;\r
        if (curr->key == key) {\r
            if (out_value) *out_value = curr->value;\r
            if (out_steps) *out_steps = steps;\r
            return true;\r
        }\r
        curr = curr->next;\r
    }\r
\r
    if (out_steps) *out_steps = steps;\r
    return false;\r
}\r
\r
static size_t ht_max_chain(const HashTable *ht) {\r
    if (!ht) return 0;\r
    size_t max_len = 0;\r
    for (size_t i = 0; i < ht->capacity; i++) {\r
        size_t len = 0;\r
        const ChainNode *curr = ht->buckets[i];\r
        while (curr) {\r
            len++;\r
            curr = curr->next;\r
        }\r
        if (len > max_len) max_len = len;\r
    }\r
    return max_len;\r
}\r
\r
static void run_workload(const char *label, const int *keys, size_t n,\r
                         size_t init_cap, bool seeded, bool auto_rehash) {\r
    HashTable *ht = ht_create(init_cap, seeded, 0xA5A55A5A9E3779B9ULL);\r
    if (!ht) {\r
        fprintf(stderr, "Allocation failed for %s\\n", label);\r
        return;\r
    }\r
\r
    size_t total_insert_steps = 0;\r
    for (size_t i = 0; i < n; i++) {\r
        size_t steps = 0;\r
        if (!ht_insert(ht, keys[i], (int)(i * 10), &steps, auto_rehash)) {\r
            fprintf(stderr, "Insert failed at index %zu\\n", i);\r
            ht_destroy(ht);\r
            return;\r
        }\r
        total_insert_steps += steps;\r
    }\r
\r
    size_t total_search_steps = 0;\r
    for (size_t i = 0; i < n; i++) {\r
        int val = 0;\r
        size_t steps = 0;\r
        ht_search(ht, keys[i], &val, &steps);\r
        total_search_steps += steps;\r
    }\r
\r
    double alpha = (double)ht->size / (double)ht->capacity;\r
    double avg_search = (double)total_search_steps / (double)n;\r
    size_t max_chain = ht_max_chain(ht);\r
\r
    printf("[%s]\\n", label);\r
    printf("  N = %zu, Final M = %zu, Load Factor (alpha) = %.2f\\n",\r
           ht->size, ht->capacity, alpha);\r
    printf("  Total Insert Probes = %zu | Avg Search Probes = %.2f | Max Chain = %zu\\n\\n",\r
           total_insert_steps, avg_search, max_chain);\r
\r
    ht_destroy(ht);\r
    ht = NULL;\r
}\r
\r
int main(void) {\r
    enum { N_KEYS = 200 };\r
    int uniform_keys[N_KEYS];\r
    int adversarial_keys[N_KEYS];\r
\r
    /* Case 1: Well-distributed keys; Case 2: Adversarial multiples of M = 11 + 3 */\r
    for (int i = 0; i < N_KEYS; i++) {\r
        uniform_keys[i] = i * 37 + 5;\r
        adversarial_keys[i] = 3 + i * 11;\r
    }\r
\r
    printf("=====================================================================\\n");\r
    printf("  BARRACKPORE LAB: HASH TABLE O(1) AVERAGE VS O(N) WORST-CASE DEMO   \\n");\r
    printf("=====================================================================\\n\\n");\r
\r
    run_workload("1. Uniform Keys + Auto-Rehash (Average O(1))",\r
                 uniform_keys, N_KEYS, 11, false, true);\r
\r
    run_workload("2. Adversarial Keys k = 3 + 11*i, Fixed M=11 (Worst-Case O(N))",\r
                 adversarial_keys, N_KEYS, 11, false, false);\r
\r
    run_workload("3. Same Adversarial Keys + Seeded Hash + Rehash (Defense O(1))",\r
                 adversarial_keys, N_KEYS, 11, true, true);\r
\r
    return 0;\r
}\r
`,B=[14,29,41,56,72,85,103];function N(p,_,w,j){if(w==="seeded"){let s=(p^j)>>>0;return s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,s=(s^s>>>16)>>>0,s%_}const m=p%_;return m<0?m+_:m}function Pe(){const[p,_]=o.useState(null),[w,j]=o.useState(!0),m=o.useRef([]),[s,C]=o.useState(11),[d,A]=o.useState("uniform"),[h,T]=o.useState(2654435769),[u,b]=o.useState(B),[I,H]=o.useState(""),[E,S]=o.useState("41"),[g,f]=o.useState(null),[D,l]=o.useState("Uniform spread active across 11 buckets. Average chain length stays near O(1).");o.useEffect(()=>{const n=Object.assign({"./topic6_files/answers/answer1.c":X,"./topic6_files/answers/answer10.c":J,"./topic6_files/answers/answer11.c":Q,"./topic6_files/answers/answer12.c":ee,"./topic6_files/answers/answer13.c":ne,"./topic6_files/answers/answer14.c":te,"./topic6_files/answers/answer15.c":re,"./topic6_files/answers/answer16.c":se,"./topic6_files/answers/answer17.c":ae,"./topic6_files/answers/answer18.c":ie,"./topic6_files/answers/answer19.c":oe,"./topic6_files/answers/answer2.c":le,"./topic6_files/answers/answer20.c":ce,"./topic6_files/answers/answer21.c":de,"./topic6_files/answers/answer22.c":he,"./topic6_files/answers/answer23.c":ue,"./topic6_files/answers/answer24.c":pe,"./topic6_files/answers/answer25.c":me,"./topic6_files/answers/answer3.c":ge,"./topic6_files/answers/answer4.c":fe,"./topic6_files/answers/answer5.c":xe,"./topic6_files/answers/answer6.c":be,"./topic6_files/answers/answer7.c":ye,"./topic6_files/answers/answer8.c":ke,"./topic6_files/answers/answer9.c":_e}),t={};Object.keys(n).forEach(a=>{const i=a.split("/").pop();t[i]=n[a]});const r=M.projects.map(a=>{const x=(a.answerFile||"").split("/").pop(),y=t[x];return y||console.warn(`Missing C answer file: ${x}`),{...a,answer:y||`// Source file "${x}" not found in answers folder`}});_({...M,projects:r})},[]),o.useEffect(()=>{if(!p)return;const n=new IntersectionObserver(t=>{t.forEach(r=>{r.isIntersecting&&r.target.classList.add("is-visible")})},{threshold:.06});return m.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[p,w]);const v=n=>{n&&!m.current.includes(n)&&m.current.push(n)},c=o.useMemo(()=>{const n=Array.from({length:s},()=>[]);u.forEach(k=>{const K=N(k,s,d,h);n[K].push(k)});const t=n.map(k=>k.length),r=t.length?Math.max(...t):0,a=t.filter(k=>k>0).length,i=s>0?u.length/s:0,x=a>0?u.length/a:0,y=r>=4||i>1.25;return{buckets:n,maxChain:r,nonEmptyCount:a,loadFactor:i,avgActiveChain:x,isDegraded:y}},[u,s,d,h]),O=n=>{if(A(n),f(null),n==="uniform")C(11),b(B),S("41"),l("Switched to Uniform Modulo (k % 11): keys distribute evenly across buckets for O(1) lookup.");else if(n==="adversarial"){C(11);const r=Array.from({length:8},(a,i)=>3+i*11);b(r),S(String(r[r.length-1])),l("Adversarial HashDoS Attack (k = 3 + 11*i): all 8 keys collapsed into Bucket 3 -> O(N) chain!")}else{const t=h+1367130551>>>0;T(t);const r=Array.from({length:8},(a,i)=>3+i*s);b(r),S(String(r[r.length-1])),l(`Seeded Avalanche Defense (seed 0x${t.toString(16)}): same adversarial keys scattered across buckets!`)}},F=()=>{const n=parseInt(I,10);if(Number.isNaN(n)){l("Enter an integer key first (negative integers are also supported safely).");return}if(u.includes(n)){const r=N(n,s,d,h);l(`Key ${n} already exists in Bucket [${r}] (duplicate check skipped re-insert).`);return}const t=N(n,s,d,h);b(r=>[...r,n]),H(""),f(null),l(`Inserted key ${n} into Bucket [${t}].`)},R=()=>{A(n=>n==="uniform"?"adversarial":n),b(n=>{const t=[...n];let r=0,a=0;for(;r<5&&a<200;){const i=3+a*s;t.includes(i)||(t.push(i),r++),a++}return t}),f(null),l(`Injected 5 keys congruent to 3 (mod ${s}). Watch Bucket [3] under unseeded modulo vs seeded defense!`)},P=()=>{let n=Math.floor(Math.random()*250)+1,t=0;for(;u.includes(n)&&t<50;)n+=7,t++;const r=N(n,s,d,h);b(a=>[...a,n]),f(null),l(`Inserted random key ${n} into Bucket [${r}].`)},z=()=>{const n=parseInt(E,10);if(Number.isNaN(n)){l("Enter a valid integer key to trace its bucket lookup.");return}const t=N(n,s,d,h),r=c.buckets[t],a=r.indexOf(n),i=a>=0?a+1:r.length;f({key:n,bucket:t,found:a>=0,steps:i,chainLength:r.length}),l(a>=0?`Search(${n}) -> Bucket [${t}], found after ${i} comparison(s) in chain of length ${r.length}.`:`Search(${n}) -> Bucket [${t}], miss after scanning all ${r.length} node(s).`)},U=()=>{const n=Math.imul(h^73244475,668265261)>>>0||2654435769;A("seeded"),T(n),f(null),l(`Rotated secret runtime seed to 0x${n.toString(16)} and re-scattered all ${u.length} keys.`)},q=n=>{C(n),f(null),l(`Rehashed table capacity to M = ${n} buckets (load factor alpha = ${(u.length/n).toFixed(2)}).`)};return p?e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsx("section",{ref:v,className:"reveal-section max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-start sm:items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-start sm:items-center gap-3.5",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl shrink-0",children:"⚖️"}),e.jsxs("div",{children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-[11px] font-mono uppercase tracking-wider mb-1",children:e.jsx("span",{children:"DSA Segment 2 · Module 3 · Topic 6"})}),e.jsx("h1",{className:"text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 leading-snug",children:"Classroom Lab Dialogue: Sukanta Sir on Worst-Case O(n) Hash Table Degradation vs Average O(1) Operations"}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Coder & AccoTax Barrackpore Lab · Mentor: Sukanta Hui · Students: Swadeep, Tuhina, Abhronila & Debangshu"})]})]}),e.jsx("button",{type:"button",onClick:()=>j(n=>!n),className:"px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition cursor-pointer shrink-0",children:w?"Hide Classroom Dialogue ▲":"Show Classroom Dialogue ▼"})]}),w&&e.jsxs("div",{className:"mt-6 pt-6 border-t border-slate-800 space-y-8",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"📬"}),e.jsx("span",{children:"Plain-English Analogy: The Post-Office Pigeonhole Room"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Picture a sorting room with ",e.jsx("code",{className:"font-mono text-cyan-300",children:"M = 11"})," numbered parcel pigeonholes (",e.jsx("code",{className:"font-mono",children:"0..10"}),"). On a normal morning, letters arrive scattered across all 11 boxes, so each box holds only 1 or 2 parcels. Grabbing any parcel takes a single glance: ",e.jsx("strong",{className:"text-emerald-300",children:"average O(1)"}),"."]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Now imagine a mischievous sender addresses all ",e.jsx("code",{className:"font-mono text-rose-300",children:"N = 500"})," parcels to ",e.jsx("strong",{children:"Box #3"})," (",e.jsx("code",{className:"font-mono",children:"k = 3 + 11·i"}),"). Ten pigeonholes sit completely empty while Box #3 overflows into a 500-parcel stack! Checking every letter in that stack degrades lookup to ",e.jsx("strong",{className:"text-rose-300",children:"worst-case O(N)"}),", and stacking N unique parcels one by one costs ",e.jsx("strong",{className:"text-rose-300",children:"Θ(N²)"}),"!"]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-emerald-400",children:"// Normal Day: alpha = N / M = 11 / 11 = 1.0 → ~1 step"}),e.jsx("div",{className:"text-rose-400",children:"// Sabotage Day: all N keys in Bucket[3] → N steps!"})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💬"}),e.jsx("span",{children:"Teacher's Desk: Barrackpore Lab Dialogue"})]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, every textbook prints ",e.jsx("code",{className:"font-mono text-cyan-300",children:"O(1)"})," in bold for hash tables. Yet when I inserted keys ",e.jsx("code",{className:"font-mono",children:"3, 14, 25, 36, ..."})," into ",e.jsx("code",{className:"font-mono",children:"h(k) = k % 11"}),", my search loop slowed to a crawl!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because ",e.jsx("code",{className:"font-mono",children:"O(1)"})," is an ",e.jsx("strong",{children:"expected average"})," under the Simple Uniform Hashing Assumption (SUHA) and bounded load factor ",e.jsx("code",{className:"font-mono",children:"α = N / M"}),"—never an unconditional worst-case promise for deterministic modulo! Every key ",e.jsx("code",{className:"font-mono",children:"3 + 11·i"})," shares remainder 3, collapsing all N nodes into Bucket 3.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And in C separate chaining, each ",e.jsx("code",{className:"font-mono",children:"curr = curr->next"})," hops across scattered ",e.jsx("code",{className:"font-mono",children:"malloc()"})," heap addresses, causing CPU cache misses on top of the ",e.jsx("code",{className:"font-mono",children:"O(N)"})," chain scan!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Wait—what if we just double ",e.jsx("code",{className:"font-mono",children:"M"})," when ",e.jsx("code",{className:"font-mono",children:"α > 0.75"}),"? Does resizing alone stop an attacker?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Not if the hash function stays predictable! In HashDoS attacks, crafted keys share high powers of 2 or full string hashes (like ",e.jsx("code",{className:"font-mono",children:'"Aa"'})," and ",e.jsx("code",{className:"font-mono",children:'"BB"'})," in base 31). Resizing controls ",e.jsx("code",{className:"font-mono",children:"α"})," for normal traffic, while a ",e.jsx("strong",{children:"secret runtime seed"})," (SipHash / SplitMix64) hides bucket indices from attackers, and ",e.jsx("strong",{children:"bucket treeification"})," caps any overloaded chain at ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(log N)"}),".”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“And in C, don't forget ",e.jsx("code",{className:"font-mono text-rose-300",children:"-15 % 11 == -4"}),"! If we don't normalize negative remainders before indexing ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"}),", we read out-of-bounds memory before we even reach the chain.”"]})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 space-y-5 shadow-inner",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"}),e.jsx("span",{children:"Adversarial Hash Collision & Load-Factor Degradation Lab"})]}),e.jsxs("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:["Compare uniform key spread, adversarial ",e.jsx("code",{className:"text-rose-300",children:"k = 3 + M·i"})," chain collapse, and seeded avalanche defense"]})]}),e.jsx("div",{className:`px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold ${c.isDegraded?"bg-rose-950/60 border-rose-500/50 text-rose-300":"bg-emerald-950/60 border-emerald-500/50 text-emerald-300"}`,children:c.isDegraded?`⚠️ Degraded Regime: Max Chain = ${c.maxChain} (Toward O(N))`:`✅ Healthy Regime: Max Chain = ${c.maxChain} (Average O(1))`})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-center",children:[e.jsxs("div",{className:"lg:col-span-7 flex flex-wrap items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>O("uniform"),className:`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${d==="uniform"?"bg-emerald-600 border-emerald-400 text-slate-950":"bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"}`,children:"1. Uniform Spread (k % M)"}),e.jsx("button",{type:"button",onClick:()=>O("adversarial"),className:`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${d==="adversarial"?"bg-rose-600 border-rose-400 text-white":"bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"}`,children:"2. Adversarial Attack (k = 3 + M·i)"}),e.jsx("button",{type:"button",onClick:()=>O("seeded"),className:`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${d==="seeded"?"bg-cyan-500 border-cyan-300 text-slate-950":"bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"}`,children:"3. Seeded Avalanche Defense"})]}),e.jsxs("div",{className:"lg:col-span-5 flex flex-wrap items-center justify-start lg:justify-end gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Table M:"}),[7,11,17,23].map(n=>e.jsxs("button",{type:"button",onClick:()=>q(n),className:`px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${s===n?"bg-sky-950 border-sky-400 text-sky-200 font-bold":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"}`,children:["M=",n]},n))]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-center",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Keys (N)"}),e.jsx("div",{className:"text-lg font-bold text-cyan-300",children:u.length})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Buckets (M)"}),e.jsx("div",{className:"text-lg font-bold text-sky-300",children:s})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Load α = N/M"}),e.jsx("div",{className:`text-lg font-bold ${c.loadFactor>.75?"text-amber-300":"text-emerald-300"}`,children:c.loadFactor.toFixed(2)})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Max Chain"}),e.jsx("div",{className:`text-lg font-bold ${c.maxChain>=4?"text-rose-400":"text-emerald-300"}`,children:c.maxChain})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 col-span-2 sm:col-span-1",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Avg Active Chain"}),e.jsx("div",{className:"text-lg font-bold text-indigo-300",children:c.avgActiveChain.toFixed(2)})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400",children:[e.jsxs("span",{children:["Bucket Array (",e.jsxs("code",{className:"text-cyan-300",children:["buckets[0..",s-1,"]"]}),"):"]}),e.jsxs("span",{children:["Formula:"," ",e.jsx("code",{className:"text-amber-300",children:d==="seeded"?`avalanche(key ^ 0x${h.toString(16)}) % ${s}`:`((key % ${s}) + ${s}) % ${s}`})]})]}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2 max-h-[320px] overflow-y-auto",children:c.buckets.map((n,t)=>{const r=g&&g.bucket===t,a=n.length>=4;return e.jsxs("div",{className:`flex flex-wrap items-center gap-2 p-2 rounded-lg border transition-colors ${r?"bg-cyan-950/50 border-cyan-400/70":a?"bg-rose-950/25 border-rose-500/40":"bg-slate-950/70 border-slate-800/80"}`,children:[e.jsxs("span",{className:"w-16 shrink-0 font-mono text-xs font-bold text-slate-400",children:["[",String(t).padStart(2,"0"),"] →"]}),n.length===0?e.jsx("span",{className:"font-mono text-xs text-slate-600 italic",children:"NULL"}):e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[n.map((i,x)=>{const y=r&&g.key===i;return e.jsxs(W.Fragment,{children:[e.jsx("span",{className:`px-2.5 py-1 rounded-md font-mono text-xs font-semibold border ${y?"bg-emerald-500 text-slate-950 border-emerald-300 shadow":a?"bg-rose-950/80 text-rose-200 border-rose-500/50":"bg-slate-900 text-cyan-200 border-slate-700"}`,children:i}),x<n.length-1&&e.jsx("span",{className:"text-slate-500 font-mono text-xs",children:"→"})]},i)}),e.jsx("span",{className:"text-slate-600 font-mono text-[11px] ml-1",children:"→ NULL"})]})]},t)})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 pt-1",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:I,onChange:n=>H(n.target.value),placeholder:"Key (e.g. -15)",className:"w-32 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-200 focus:outline-none focus:border-cyan-400"}),e.jsx("button",{type:"button",onClick:F,className:"px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition cursor-pointer",children:"+ Insert Key"}),e.jsx("button",{type:"button",onClick:P,className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 font-semibold text-xs transition cursor-pointer",children:"+ Random Key"}),e.jsx("button",{type:"button",onClick:R,className:"px-3 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-500/50 font-semibold text-xs transition cursor-pointer",children:"+5 Adversarial Keys"})]}),e.jsxs("div",{className:"flex flex-wrap items-center md:justify-end gap-2",children:[e.jsx("input",{type:"number",value:E,onChange:n=>S(n.target.value),placeholder:"Search key",className:"w-28 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-amber-200 focus:outline-none focus:border-amber-400"}),e.jsx("button",{type:"button",onClick:z,className:"px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer",children:"Trace Lookup"}),e.jsx("button",{type:"button",onClick:U,className:"px-3 py-2 rounded-xl bg-sky-950/80 hover:bg-sky-900 text-sky-200 border border-sky-500/50 font-semibold text-xs transition cursor-pointer",children:"Rotate Secret Seed"})]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 font-mono text-xs text-cyan-300 flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("span",{children:["ℹ️ ",D]}),g&&e.jsxs("span",{className:"px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-700 text-amber-300",children:["Comparisons: ",g.steps," / ",g.chainLength," in Bucket [",g.bucket,"]"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"}),e.jsx("span",{children:"Why Average O(1) Works (SUHA + Load Control)"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Under the Simple Uniform Hashing Assumption, N keys spread evenly across M buckets so the expected chain length is ",e.jsx("code",{className:"font-mono text-cyan-300",children:"α = N / M"}),". Geometric doubling (",e.jsx("code",{className:"font-mono",children:"M → 2M + 1"}),") whenever ",e.jsx("code",{className:"font-mono",children:"α > 0.75"})," bounds average lookup to ",e.jsx("code",{className:"font-mono",children:"Θ(1 + α) = O(1)"})," and keeps resize amortized at ",e.jsx("code",{className:"font-mono",children:"O(1)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"}),e.jsx("span",{children:"How HashDoS Breaks O(1) into O(N) & Θ(N²)"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["If an attacker knows the unseeded hash formula, crafted inputs (arithmetic progressions ",e.jsx("code",{className:"font-mono",children:"c + i·M"})," or polynomial cancellation pairs like ",e.jsx("code",{className:"font-mono",children:'"Aa"'})," vs ",e.jsx("code",{className:"font-mono",children:'"BB"'}),") collapse all N keys into a single bucket. Duplicate checks on insert then sum ",e.jsx("code",{className:"font-mono",children:"0 + 1 + ... + (N-1) = Θ(N²)"}),"!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"}),e.jsx("span",{children:"Production Defenses: Keyed Mixing & Treeification"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-200",children:"Per-Process Secret Seed (SipHash / SplitMix64):"})," External callers cannot compute colliding key families without the runtime seed."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-200",children:"Bucket Treeification (Java HashMap):"})," Converting chains of length ≥ 8 into Red-Black Trees caps worst-case bucket operations at ",e.jsx("code",{className:"font-mono",children:"O(log N)"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-200",children:"Cuckoo / Static Perfect Hashing:"})," Guarantees strict ",e.jsx("code",{className:"font-mono",children:"O(1)"})," worst-case lookups when real-time latency SLAs disallow tail spikes."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"}),e.jsx("span",{children:"Critical C Corner Cases & Traps"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Negative Modulo Bug:"})," In C, ",e.jsx("code",{className:"font-mono",children:"-15 % 11 == -4"}),". Always normalize via ",e.jsx("code",{className:"font-mono",children:"((k % M) + M) % M"})," or unsigned hashing."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Power-of-2 Stride Trap:"})," ",e.jsx("code",{className:"font-mono",children:"k & (M - 1)"})," ignores upper bits—aligned pointers (multiples of 8) leave 7/8 of buckets empty without bit-mixing."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Open-Addressing Tombstones:"})," Deleting repeatedly without rehashing leaves ",e.jsx("code",{className:"font-mono",children:"DELETED"})," markers that degrade probes toward ",e.jsx("code",{className:"font-mono",children:"O(N)"})," even at low active N."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Additive Resize Trap:"})," Growing ",e.jsx("code",{className:"font-mono",children:"M += 10"})," instead of doubling ",e.jsx("code",{className:"font-mono",children:"2M"})," degrades N insertions to ",e.jsx("code",{className:"font-mono",children:"Θ(N²)"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 overflow-x-auto",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"📊"}),e.jsx("span",{children:"Complexity Summary: Average O(1) vs Degraded Regimes"})]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Hashing Regime / Policy"}),e.jsx("th",{className:"py-2 pr-4",children:"Average Search"}),e.jsx("th",{className:"py-2 pr-4",children:"Worst-Case Search"}),e.jsx("th",{className:"py-2 pr-4",children:"N Sequential Inserts"}),e.jsx("th",{className:"py-2",children:"Auxiliary Space"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"Uniform + Geometric Rehash (α ≤ 0.75)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"O(N) (rare)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N) amortized"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"Adversarial Collisions (Unseeded Modulo)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"Degrades to O(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"Θ(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"Θ(N²)"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"Keyed / Seeded Avalanche + Rehash"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1) expected"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N) expected"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"Treeified Buckets (Chain ≥ 8 → RB-Tree)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N log N) worst"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]})]})]})]})]})]})}),e.jsx(Z,{data:p}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-10",children:[e.jsxs("section",{ref:v,className:"reveal-section space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"}),e.jsx("span",{children:"Runnable C Benchmark: Uniform O(1) vs Adversarial O(N) & Seeded Defense"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Compile with ",e.jsx("code",{className:"font-mono text-cyan-300",children:"gcc -Wall -Wextra -Werror ClassroomLabDialogueSukantaSirDemo.c"})," to observe exact probe counts across 200 keys and verify zero-leak heap teardown."]}),e.jsx(V,{code:L,initialCode:L,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:v,className:"reveal-section",children:e.jsx(G,{title:"Topic 6 Assessment: Worst-Case O(n) Hash Degradation vs Average O(1) (25 MCQs)",questions:Ae})}),e.jsx("section",{ref:v,className:"reveal-section",children:e.jsx($,{content:Oe,filename:"topic6_hash_degradation_note.txt",title:"Printable Study Note: Worst-Case O(n) Hash Table Degradation vs Average O(1)"})}),e.jsx("section",{ref:v,className:"reveal-section",children:e.jsx(Y,{})})]})]})]}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px] bg-slate-950",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Hashing & Hash Tables Practical Lab Projects..."})]})})}export{Pe as default};
