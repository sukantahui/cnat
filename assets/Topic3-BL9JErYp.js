import{b as i,j as e,R as Q}from"./vendor-react-core-B-R9HE-Z.js";import{T as Z}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as J}from"./FAQTemplate-16IfroqC.js";import{P as ee}from"./PlainTextPrint-C6NaUtnE.js";import{E as te}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const ne=[{id:1,question:"In hash table analysis, what does the load factor alpha = n / m represent?",options:["The ratio of stored elements (n) to total buckets or slots (m), measuring how crowded the table is","The maximum integer key value allowed in the table divided by sizeof(int)","The total heap bytes consumed by a single linked-list node","The number of CPU cache misses per collision"],answer:"The ratio of stored elements (n) to total buckets or slots (m), measuring how crowded the table is",explanation:"Load factor alpha = n / m tells us the average number of elements per bucket (in separate chaining) or the fraction of occupied slots (in open addressing)."},{id:2,question:"A hash table starts with capacity m = 4 and a resize threshold of alpha >= 0.75. After inserting 3 distinct keys, what is alpha and what happens next?",options:["alpha = 0.75, which meets the threshold and triggers a resize to m = 8 followed by a full rehash","alpha = 1.33, so the 3rd key is rejected and dropped","alpha = 0.25, so no resize is needed until 10 keys are inserted","alpha = 0.75, so the table shrinks to m = 2 to save RAM"],answer:"alpha = 0.75, which meets the threshold and triggers a resize to m = 8 followed by a full rehash",explanation:"With n = 3 and m = 4, alpha = 3 / 4 = 0.75. Reaching the 0.75 threshold doubles capacity from 4 to 8 and rehashes the 3 keys so alpha drops to 3 / 8 = 0.375."},{id:3,question:"Why does calling realloc(ht->buckets, 2 * m * sizeof(Node *)) WITHOUT rehashing corrupt a hash table?",options:["Because lookups now compute hash(key) % (2 * m), which points to new indices while old keys remain stranded at their old (key % m) indices","Because realloc always zeroes out the first half of the array","Because realloc cannot allocate more than 64 bytes on a 64-bit OS","Because the C compiler forbids using realloc on arrays of pointers"],answer:"Because lookups now compute hash(key) % (2 * m), which points to new indices while old keys remain stranded at their old (key % m) indices",explanation:"For example, key 5 maps to 5 % 4 = 1 before resize, but 5 % 8 = 5 after doubling. Without rehashing, searching for 5 checks bucket 5 and wrongly reports Not Found."},{id:4,question:"Suppose key = 5 and key = 9 are in a table of size m = 4 using h(k) = k % m. When the table doubles to newM = 8 and rehashes, where do 5 and 9 land?",options:["Key 5 moves from bucket 1 to bucket 5, while key 9 stays in bucket 1","Both key 5 and key 9 move to bucket 5","Both key 5 and key 9 stay in bucket 1","Key 5 stays in bucket 1, while key 9 moves to bucket 5"],answer:"Key 5 moves from bucket 1 to bucket 5, while key 9 stays in bucket 1",explanation:"Under mod 8, 5 % 8 = 5 (moved from 1 to 5) and 9 % 8 = 1 (stayed at 1). Doubling m splits each mod-4 bucket into two mod-8 buckets: idx and idx + 4."},{id:5,question:"When doubling capacity from m to 2m with h(k) = k % m, which two indices in the new table can keys from old bucket i possibly move to?",options:["Only index i or index i + m","Only index 0 or index 2m - 1","Any random index between 0 and 2m - 1","Only index 2i or index 2i + 1"],answer:"Only index i or index i + m",explanation:"If k % m == i, then k = q*m + i. If q is even, k % (2m) = i; if q is odd, k % (2m) = i + m. Every old bucket splits cleanly into at most two buckets."},{id:6,question:"In C, why is `int idx = key % ht->capacity;` dangerous if `key` can be negative (e.g., key = -3, capacity = 4)?",options:["In C, -3 % 4 evaluates to -3, causing an out-of-bounds negative array read ht->buckets[-3]","In C, the % operator converts negative integers to floating-point NaN","Negative keys automatically trigger an infinite rehash loop","The compiler refuses to compile % with a signed int operand"],answer:"In C, -3 % 4 evaluates to -3, causing an out-of-bounds negative array read ht->buckets[-3]",explanation:"C truncates division toward zero, so -3 % 4 == -3. Normalizing with `int r = key % m; return (r < 0) ? r + m : r;` guarantees an index in [0, m - 1]."},{id:7,question:"What is the time complexity of a single full table rehash on a separate-chaining hash table with n keys and old capacity m?",options:["O(n + m), because all m buckets are scanned and all n nodes are relocated into the new 2m-sized array","O(1), because doubling a pointer takes constant time","O(n^2), because every node must be compared against every other node","O(log n), because buckets are binary-searched during relocation"],answer:"O(n + m), because all m buckets are scanned and all n nodes are relocated into the new 2m-sized array",explanation:"Allocating and zeroing 2m buckets takes O(m) time, and visiting every bucket and relinking all n nodes takes O(m + n) total time."},{id:8,question:"Even though one rehash takes O(n + m) time, why is inserting N keys into a dynamically doubling hash table O(1) amortized per insertion?",options:["Because doubling capacity spreads O(N) total rehash work across N insertions (1 + 1/2 + 1/4 + ... < 2N), averaging O(1) work per insert","Because C compilers optimize away all rehash loops at -O2","Because once m reaches 16, rehashing stops permanently","Because linked-list nodes are stored on the stack instead of the heap"],answer:"Because doubling capacity spreads O(N) total rehash work across N insertions (1 + 1/2 + 1/4 + ... < 2N), averaging O(1) work per insert",explanation:"Geometric growth by 2x ensures the distance between consecutive rehashes doubles each time, forming a geometric series bounded by 2N total moves for N insertions."},{id:9,question:"What happens to the amortized insertion cost if a developer grows capacity by a fixed constant (+4 buckets) instead of doubling (2x) on every rehash?",options:["Total work across N insertions becomes Theta(N^2), degrading amortized insertion time to O(N)","Amortized insertion becomes O(log log N)","Memory usage drops to O(1) while time remains O(1)","Collisions drop to zero regardless of the hash function"],answer:"Total work across N insertions becomes Theta(N^2), degrading amortized insertion time to O(N)",explanation:"Growing linearly by +4 triggers rehashes every ~3 insertions, summing 4 + 8 + 12 + ... + N = Theta(N^2) work across N insertions, or O(N) per insert."},{id:10,question:"In a separate-chaining C hash table, what is the cleanest way to move nodes during ht_rehash()?",options:["Save curr->next, recompute newIdx = hashIndex(curr->key, newCap), and relink the existing Node* directly into newBuckets[newIdx]","Call malloc() for every node in the new table without freeing the old nodes","Convert all linked lists into a single sorted array before hashing","Use memcpy() on the old Node* array into the new Node* array"],answer:"Save curr->next, recompute newIdx = hashIndex(curr->key, newCap), and relink the existing Node* directly into newBuckets[newIdx]",explanation:"Reusing existing heap Node structs avoids redundant malloc/free overhead and prevents partial out-of-memory failures mid-rehash."},{id:11,question:"Why MUST `Node *nextNode = curr->next;` be saved BEFORE executing `curr->next = newBuckets[newIdx];` during rehashing?",options:["Because reassigning curr->next overwrites the link to the remaining nodes in the old bucket chain, losing and leaking them","Because C requires two pointers to every struct at all times","Because calloc() clears curr->next automatically","Because newBuckets[newIdx] is always equal to curr"],answer:"Because reassigning curr->next overwrites the link to the remaining nodes in the old bucket chain, losing and leaking them",explanation:"If you overwrite curr->next before saving the old successor, you sever the old bucket list and orphan all subsequent nodes in memory."},{id:12,question:"If `ht_insert(ht, key, newVal)` is called with a key that ALREADY exists in the table, what should happen to ht->size and rehashing?",options:["Update the existing node's value in-place, leave ht->size unchanged, and do NOT trigger a rehash","Increment ht->size and insert a duplicate node into the chain","Immediately halve the table capacity","Delete the old table and return NULL"],answer:"Update the existing node's value in-place, leave ht->size unchanged, and do NOT trigger a rehash",explanation:"Updating an existing key does not add a new entry (n remains unchanged), so alpha = n / m does not increase."},{id:13,question:"What is the key difference in load factor limits between Open Addressing and Separate Chaining?",options:["Open Addressing strictly requires alpha < 1.0 (and typically resizes around 0.50-0.75), whereas Separate Chaining can operate even at alpha >= 1.0","Separate Chaining crashes whenever alpha exceeds 0.50","Open Addressing supports alpha = 5.0 without collisions","Neither technique depends on alpha for lookup speed"],answer:"Open Addressing strictly requires alpha < 1.0 (and typically resizes around 0.50-0.75), whereas Separate Chaining can operate even at alpha >= 1.0",explanation:"Open addressing stores every item directly inside the m array slots, so n can never exceed m. Separate chaining stores linked lists per bucket, so n can exceed m (though longer chains slow down search)."},{id:14,question:"In an Open Addressing hash table that uses DELETED tombstones, why can lookup performance degrade even when active keys n are low?",options:["Because tombstones still occupy probe slots, making the effective load (n + tombstones) / m high until a rehash clears them","Because tombstones double the integer values of nearby keys","Because tombstones force the CPU to disable L1 cache","Because deleting a key reduces m by 1"],answer:"Because tombstones still occupy probe slots, making the effective load (n + tombstones) / m high until a rehash clears them",explanation:"Search probes must skip over DELETED tombstones rather than stopping. Tracking (active + tombstones) / m and rehashing clears out accumulated tombstones."},{id:15,question:"Why should ht_rehash() use `calloc((size_t)newCapacity, sizeof(Node *))` instead of uninitialized `malloc()`?",options:["calloc() zero-initializes every new bucket pointer to NULL, preventing garbage pointers from being dereferenced as linked-list heads","calloc() automatically hashes all keys for you","malloc() cannot allocate arrays of pointers in standard C","calloc() frees the old bucket array automatically"],answer:"calloc() zero-initializes every new bucket pointer to NULL, preventing garbage pointers from being dereferenced as linked-list heads",explanation:"Uninitialized malloc memory contains indeterminate garbage bits. Dereferencing an uninitialized bucket pointer as a Node* causes undefined behavior or SIGSEGV."},{id:16,question:"In `ht_rehash(ht, newCapacity)`, what should the function do if `calloc` for `newBuckets` returns NULL?",options:["Report failure, keep ht->buckets and ht->capacity intact without freeing the old table, and return false","Free ht->buckets immediately and set ht->capacity to newCapacity","Ignore the NULL pointer and write nodes into newBuckets[0]","Decrement ht->size to zero"],answer:"Report failure, keep ht->buckets and ht->capacity intact without freeing the old table, and return false",explanation:"Preserving the existing buckets pointer on allocation failure prevents data loss and avoids dereferencing NULL."},{id:17,question:"Before computing `ht->capacity * 2` in C, why do we check `if (ht->capacity > INT_MAX / 2)`?",options:["To prevent signed integer overflow (Undefined Behavior in C), which could wrap newCapacity negative and corrupt calloc()","Because hash tables cannot hold more than 256 buckets","Because INT_MAX / 2 is always a prime number","To make sure alpha stays above 1.0"],answer:"To prevent signed integer overflow (Undefined Behavior in C), which could wrap newCapacity negative and corrupt calloc()",explanation:"Signed integer overflow is undefined behavior in C and can turn capacity negative, causing negative array sizes or huge unsigned wraps in `(size_t)newCapacity`."},{id:18,question:"Why does standard C use `(double)ht->size / (double)ht->capacity` instead of `ht->size / ht->capacity` when computing alpha?",options:["Because integer division `3 / 4` truncates to `0` in C, which would never trigger a 0.75 threshold check","Because C forbids dividing two int variables","Because casting to double halves the memory usage of the struct","Because integer division rounds 3 / 4 up to 1"],answer:"Because integer division `3 / 4` truncates to `0` in C, which would never trigger a 0.75 threshold check",explanation:"In C, `3 / 4` evaluates to integer `0`. Casting at least one operand to `double` produces `0.75` accurately."},{id:19,question:"An alternative to floating-point division for checking `n / m >= 0.75` in C is integer cross-multiplication. Which condition is mathematically equivalent for positive m?",options:["ht->size * 4 >= ht->capacity * 3","ht->size * 3 >= ht->capacity * 4","ht->size + 3 >= ht->capacity + 4","ht->capacity / 4 >= ht->size / 3"],answer:"ht->size * 4 >= ht->capacity * 3",explanation:"Since m > 0, n / m >= 3 / 4 is equivalent to 4 * n >= 3 * m (provided multiplication does not overflow), avoiding floating-point arithmetic altogether."},{id:20,question:"In a Separate Chaining table with uniform hashing and load factor alpha = 0.75, what is the expected average number of node comparisons for a search?",options:["O(1), specifically around 1 + alpha (fewer than 2 comparisons on average)","O(n), because every bucket must be scanned","O(m), because capacity grows linearly","O(n log n), due to bucket sorting"],answer:"O(1), specifically around 1 + alpha (fewer than 2 comparisons on average)",explanation:"When alpha is bounded by a constant like 0.75, expected chain length is constant (0.75 nodes), so search runs in O(1) expected time."},{id:21,question:"What subtle disadvantage can arise when a hash table always doubles capacity through powers of two (4 -> 8 -> 16 -> 32) using simple `key % m`?",options:["k % (2^p) depends only on the lowest p bits of k, so keys sharing common low bits (like multiples of 8) cluster into the same buckets","Powers of two make calloc() twice as slow","Doubling guarantees alpha will exceed 1.0","Keys become read-only after the third resize"],answer:"k % (2^p) depends only on the lowest p bits of k, so keys sharing common low bits (like multiples of 8) cluster into the same buckets",explanation:"Modulo by a power of two discards upper bits. Production tables either use prime capacities on rehash or apply a bit-mixing hash function before masking with (m - 1)."},{id:22,question:"When is shrinking (halving m -> m / 2) typically triggered in a dynamically shrinking hash table, and why is 0.25 chosen instead of 0.50?",options:["When alpha drops below ~0.25, avoiding thrashing (repeated double-then-halve oscillations) right at a single boundary","When alpha reaches 0.90, to free buckets immediately","After every single ht_delete() call regardless of n","Only when n equals m"],answer:"When alpha drops below ~0.25, avoiding thrashing (repeated double-then-halve oscillations) right at a single boundary",explanation:"If you double at 0.75 and immediately halve at 0.375 or 0.50, alternating insert/delete around the threshold triggers O(n) resizes on every operation. Leaving hysteresis down to 0.25 (or 0.125) prevents thrashing."},{id:23,question:"In `ht_destroy(HashTable *ht)`, what is the mandatory cleanup order to ensure zero Valgrind memory leaks?",options:["Traverse every bucket 0..m-1 to free every linked Node, then free(ht->buckets) and set to NULL, and finally free(ht)","Call free(ht) first, then loop through ht->buckets","Call free(ht->buckets) first; the OS automatically frees every linked Node","Only set ht->size = 0 without calling free()"],answer:"Traverse every bucket 0..m-1 to free every linked Node, then free(ht->buckets) and set to NULL, and finally free(ht)",explanation:"Freeing ht->buckets before freeing the chained Nodes orphans every Node on the heap, causing a definite memory leak. Always free inner nodes bottom-up."},{id:24,question:"Why does `ht_rehash()` free the old `ht->buckets` array only AFTER the bucket migration loop finishes?",options:["Because the loop needs to read the head pointer of every old chain from ht->buckets[i] until all n nodes are moved","Because C forbids calling free() before a for-loop","Because freeing ht->buckets also frees all Node structs","Because newBuckets points inside ht->buckets"],answer:"Because the loop needs to read the head pointer of every old chain from ht->buckets[i] until all n nodes are moved",explanation:"ht->buckets holds the head pointers to all existing chains. Once every chain is traversed and relinked into newBuckets, ht->buckets is safely freed and replaced."},{id:25,question:"In Sukanta Sir's Barrackpore Lab summary, what is the golden rule of dynamic hash table sizing?",options:["Monitor alpha = n / m on every structural insertion, double geometrically (m -> 2m) at the threshold, and rehash every key under the new modulus","Pick a huge fixed array size like 10,000,000 once and never monitor alpha","Use realloc() on the bucket array without touching existing keys","Store all keys in bucket 0 until the program exits"],answer:"Monitor alpha = n / m on every structural insertion, double geometrically (m -> 2m) at the threshold, and rehash every key under the new modulus",explanation:"Monitoring alpha keeps chains/probes short (O(1) expected lookup), geometric doubling guarantees O(1) amortized insertion, and full rehashing preserves lookup correctness."}],ae=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Segment 2 · Module: Hash Tables, Collision Resolution & Hash Functions\r
Topic 3: Load Factor Management: Monitoring alpha = n/m, dynamic array doubling,\r
         and full table rehashing in C\r
Educator: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. WHAT IS THE LOAD FACTOR (alpha)?\r
--------------------------------------------------------------------------------\r
The load factor alpha measures how crowded a hash table is:\r
\r
    alpha = n / m\r
\r
where:\r
  n = number of stored key-value pairs (ht->size)\r
  m = total number of buckets or slots (ht->capacity)\r
\r
Intuition (The Cubby Shelf Analogy):\r
  Suppose a coat-check room has m = 4 numbered cubbies (0, 1, 2, 3).\r
  - With n = 1 bag, alpha = 1/4 = 0.25 (mostly empty, fast lookup).\r
  - With n = 2 bags, alpha = 2/4 = 0.50 (half full).\r
  - With n = 3 bags, alpha = 3/4 = 0.75 (crowding threshold reached).\r
  If we keep stuffing 20 bags into 4 cubbies, each cubby holds ~5 bags on\r
  average (alpha = 5.0), turning O(1) lookup into a slow O(alpha) scan!\r
\r
Expected Cost vs. Load Factor:\r
  - Separate Chaining:\r
      Average chain length = alpha.\r
      Successful / unsuccessful search = O(1 + alpha).\r
      Typical resize threshold: 0.75 (Java HashMap) or 1.0 (C++ unordered_map).\r
  - Open Addressing (Linear / Quadratic Probing, Double Hashing):\r
      Strictly requires alpha < 1.0 (table cannot hold more keys than slots!).\r
      As alpha -> 1.0, expected probes ~ 1 / (1 - alpha) skyrocket!\r
      Typical resize threshold: 0.50 to 0.75 (never let it reach 1.0).\r
\r
\r
2. WHY realloc() ALONE BREAKS A HASH TABLE\r
--------------------------------------------------------------------------------\r
A classic beginner mistake in C is calling:\r
    ht->buckets = realloc(ht->buckets, 2 * m * sizeof(Node *));\r
and zeroing the upper half [m .. 2m-1].\r
\r
WHY THIS FAILS SILENTLY:\r
  Suppose m = 4 and key = 5 was inserted at:\r
      5 % 4 = 1  --> stored in bucket[1].\r
  Now we double capacity to newM = 8 WITHOUT rehashing:\r
      Search(5) computes 5 % 8 = 5  --> looks in bucket[5]!\r
  Bucket[5] is EMPTY, while key 5 is stranded forever in bucket[1]!\r
\r
Rule: Whenever m changes (m -> newM), EVERY existing key k MUST be recomputed\r
against hash(k, newM) and relocated to its new bucket.\r
\r
\r
3. STEP-BY-STEP REHASH TRACE (m = 4 -> m = 8, threshold = 0.75)\r
--------------------------------------------------------------------------------\r
Hash function: h(k, m) = ((k % m) + m) % m\r
\r
Step 1: Insert 5   -> 5 % 4 = 1   | n=1, m=4, alpha=0.25 (< 0.75)\r
Step 2: Insert 9   -> 9 % 4 = 1   | n=2, m=4, alpha=0.50 (< 0.75)  [chain at 1]\r
Step 3: Insert 13  -> 13 % 4 = 1  | n=3, m=4, alpha=0.75 (>= 0.75 -> REHASH!)\r
\r
Full Rehash m = 4 -> newM = 8:\r
  Allocate newBuckets[8] initialized to NULL via calloc(8, sizeof(Node *)).\r
  Traverse old buckets 0..3 and relink each existing Node:\r
    key  5: 5 % 4 = 1  -->  5 % 8 = 5   [MOVED: 1 -> 5]\r
    key  9: 9 % 4 = 1  -->  9 % 8 = 1   [STAYED: 1 -> 1]\r
    key 13: 13 % 4 = 1 --> 13 % 8 = 5   [MOVED: 1 -> 5]\r
\r
Notice how doubling m splits the old modulo-4 equivalence class into two\r
modulo-8 classes (1 and 5 = 1 + 4)! Now alpha drops from 0.75 to 3/8 = 0.375.\r
\r
\r
4. WHY DOUBLE CAPACITY (m -> 2m)? AMORTIZED O(1) ANALYSIS\r
--------------------------------------------------------------------------------\r
If we instead grew by a fixed constant (+4 buckets each time), inserting N keys\r
would trigger O(N) rehashes of sizes 4, 8, 12, ..., N, costing:\r
    4 + 8 + 12 + ... + N = Theta(N^2) total work -> O(N) amortized per insert!\r
\r
By DOUBLING (m -> 2m):\r
  Inserting N keys starting from m = 4 triggers rehashes at sizes 4, 8, 16, ..., N.\r
  Total node relocations across all rehashes < 4 + 8 + 16 + ... + N < 2N.\r
  Dividing total O(N) rehash work across N insertions gives:\r
      O(1) AMORTIZED time per insertion!\r
  (Individual worst-case insert that triggers a rehash is still O(n + m).)\r
\r
\r
5. C MEMORY SAFETY & ZERO-LEAK REHASH CHECKLIST\r
--------------------------------------------------------------------------------\r
[1] Reuse existing heap Nodes during rehash:\r
    Save nextNode = curr->next BEFORE changing curr->next = newBuckets[newIdx].\r
    Do NOT malloc() new nodes and free() old nodes; pointer relinking is faster\r
    and cannot fail midway from node-level OOM.\r
[2] Guard calloc() for newBuckets:\r
    If newBuckets == NULL, leave ht->buckets and ht->capacity untouched!\r
    Never overwrite ht->buckets before verifying the new allocation succeeded.\r
[3] Guard 2 * capacity integer overflow:\r
    Check \`if (ht->capacity > INT_MAX / 2)\` before doubling.\r
[4] Normalize negative keys in C:\r
    In C, \`-3 % 4\` evaluates to \`-3\` (negative index -> out-of-bounds crash!).\r
    Always use: \`int r = key % m; return (r < 0) ? r + m : r;\`\r
[5] Duplicate key updates must NOT increment ht->size:\r
    Updating an existing key keeps n unchanged and must not trigger a rehash.\r
[6] Tombstones in Open Addressing:\r
    If using Open Addressing with DELETED tombstones, monitor BOTH active keys\r
    AND tombstones (effective load = (n + tombstones) / m), because tombstones\r
    lengthen probe chains even when n shrinks! A rehash clears all tombstones.\r
[7] Cleanup:\r
    Free every Node in every bucket, free(ht->buckets), set ht->buckets = NULL,\r
    then free(ht).\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,W=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic: Load Factor Management: Monitoring alpha = n/m, dynamic array doubling,\r
 *        and full table rehashing in C\r
 * Module: Hash Tables, Collision Resolution & Hash Functions\r
 * ============================================================================\r
 */\r
\r
#include <limits.h>\r
#include <stdbool.h>\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define INITIAL_CAPACITY 4\r
#define MAX_LOAD_FACTOR 0.75\r
\r
typedef struct Node {\r
    int key;\r
    int value;\r
    struct Node *next;\r
} Node;\r
\r
typedef struct {\r
    Node **buckets;\r
    int capacity;         /* m: number of buckets */\r
    int size;             /* n: number of stored key-value pairs */\r
    double maxLoadFactor; /* threshold for alpha = n / m */\r
    int rehashCount;\r
} HashTable;\r
\r
/* Normalize modulo so negative keys also map into [0, capacity - 1]. */\r
static int hashIndex(int key, int capacity) {\r
    int rem = key % capacity;\r
    return (rem < 0) ? (rem + capacity) : rem;\r
}\r
\r
static double currentLoadFactor(const HashTable *ht) {\r
    if (!ht || ht->capacity <= 0) {\r
        return 0.0;\r
    }\r
    return (double)ht->size / (double)ht->capacity;\r
}\r
\r
static HashTable *ht_create(int initialCapacity, double maxLoadFactor) {\r
    if (initialCapacity <= 0 || maxLoadFactor <= 0.0) {\r
        return NULL;\r
    }\r
\r
    HashTable *ht = (HashTable *)malloc(sizeof(*ht));\r
    if (!ht) {\r
        return NULL;\r
    }\r
\r
    ht->buckets = (Node **)calloc((size_t)initialCapacity, sizeof(Node *));\r
    if (!ht->buckets) {\r
        free(ht);\r
        return NULL;\r
    }\r
\r
    ht->capacity = initialCapacity;\r
    ht->size = 0;\r
    ht->maxLoadFactor = maxLoadFactor;\r
    ht->rehashCount = 0;\r
    return ht;\r
}\r
\r
/* Rehash every existing Node into a fresh bucket array of size newCapacity.\r
 * Reuses existing Node structs in-place (no per-node malloc/free during rehash).\r
 */\r
static bool ht_rehash(HashTable *ht, int newCapacity) {\r
    if (!ht || newCapacity <= ht->capacity) {\r
        return false;\r
    }\r
\r
    Node **newBuckets = (Node **)calloc((size_t)newCapacity, sizeof(Node *));\r
    if (!newBuckets) {\r
        fprintf(stderr, "[OOM] Rehash to m=%d failed; keeping old table (m=%d).\\n",\r
                newCapacity, ht->capacity);\r
        return false;\r
    }\r
\r
    int oldCapacity = ht->capacity;\r
    printf("\\n--- FULL REHASH #%d: m = %d -> %d ---\\n",\r
           ht->rehashCount + 1, oldCapacity, newCapacity);\r
\r
    for (int i = 0; i < oldCapacity; i++) {\r
        Node *curr = ht->buckets[i];\r
        while (curr != NULL) {\r
            Node *nextNode = curr->next; /* Save chain link before relinking */\r
            int newIdx = hashIndex(curr->key, newCapacity);\r
\r
            curr->next = newBuckets[newIdx];\r
            newBuckets[newIdx] = curr;\r
\r
            printf("  [MOVE] key=%3d : bucket[%d] (mod %2d) -> bucket[%2d] (mod %2d) [%s]\\n",\r
                   curr->key, i, oldCapacity, newIdx, newCapacity,\r
                   (i == newIdx) ? "STAYED" : "MOVED");\r
\r
            curr = nextNode;\r
        }\r
    }\r
\r
    free(ht->buckets);\r
    ht->buckets = newBuckets;\r
    ht->capacity = newCapacity;\r
    ht->rehashCount++;\r
\r
    printf("--- REHASH COMPLETE: n=%d, m=%d, alpha=%.3f ---\\n\\n",\r
           ht->size, ht->capacity, currentLoadFactor(ht));\r
    return true;\r
}\r
\r
static bool ht_insert(HashTable *ht, int key, int value) {\r
    if (!ht || !ht->buckets) {\r
        return false;\r
    }\r
\r
    int idx = hashIndex(key, ht->capacity);\r
    Node *curr = ht->buckets[idx];\r
\r
    /* Duplicate key check: update value without changing size or triggering rehash */\r
    while (curr != NULL) {\r
        if (curr->key == key) {\r
            curr->value = value;\r
            printf("[UPDATE] key=%3d at bucket[%d] -> val=%d (n=%d, m=%d, alpha=%.3f)\\n",\r
                   key, idx, value, ht->size, ht->capacity, currentLoadFactor(ht));\r
            return true;\r
        }\r
        curr = curr->next;\r
    }\r
\r
    Node *newNode = (Node *)malloc(sizeof(*newNode));\r
    if (!newNode) {\r
        return false;\r
    }\r
    newNode->key = key;\r
    newNode->value = value;\r
    newNode->next = ht->buckets[idx];\r
    ht->buckets[idx] = newNode;\r
    ht->size++;\r
\r
    double alpha = currentLoadFactor(ht);\r
    printf("[INSERT] key=%3d val=%3d -> bucket[%d] | n=%d, m=%d, alpha=%.3f\\n",\r
           key, value, idx, ht->size, ht->capacity, alpha);\r
\r
    if (alpha >= ht->maxLoadFactor) {\r
        if (ht->capacity > INT_MAX / 2) {\r
            fprintf(stderr, "[WARN] Capacity overflow guard hit; skipping resize.\\n");\r
            return true;\r
        }\r
        printf("[THRESHOLD] alpha=%.3f >= %.2f -> triggering 2x resize (%d -> %d)\\n",\r
               alpha, ht->maxLoadFactor, ht->capacity, ht->capacity * 2);\r
        ht_rehash(ht, ht->capacity * 2);\r
    }\r
\r
    return true;\r
}\r
\r
static bool ht_search(const HashTable *ht, int key, int *outValue) {\r
    if (!ht || !ht->buckets) {\r
        return false;\r
    }\r
    int idx = hashIndex(key, ht->capacity);\r
    Node *curr = ht->buckets[idx];\r
    while (curr != NULL) {\r
        if (curr->key == key) {\r
            if (outValue) {\r
                *outValue = curr->value;\r
            }\r
            return true;\r
        }\r
        curr = curr->next;\r
    }\r
    return false;\r
}\r
\r
static bool ht_delete(HashTable *ht, int key) {\r
    if (!ht || !ht->buckets) {\r
        return false;\r
    }\r
    int idx = hashIndex(key, ht->capacity);\r
    Node *curr = ht->buckets[idx];\r
    Node *prev = NULL;\r
\r
    while (curr != NULL) {\r
        if (curr->key == key) {\r
            if (prev) {\r
                prev->next = curr->next;\r
            } else {\r
                ht->buckets[idx] = curr->next;\r
            }\r
            free(curr);\r
            ht->size--;\r
            printf("[DELETE] key=%3d removed from bucket[%d] | n=%d, m=%d, alpha=%.3f\\n",\r
                   key, idx, ht->size, ht->capacity, currentLoadFactor(ht));\r
            return true;\r
        }\r
        prev = curr;\r
        curr = curr->next;\r
    }\r
    return false;\r
}\r
\r
static void ht_print(const HashTable *ht) {\r
    if (!ht) {\r
        return;\r
    }\r
    printf("=== Hash Table State (n=%d, m=%d, alpha=%.3f, rehashes=%d) ===\\n",\r
           ht->size, ht->capacity, currentLoadFactor(ht), ht->rehashCount);\r
    for (int i = 0; i < ht->capacity; i++) {\r
        printf("  Bucket[%2d]: ", i);\r
        Node *curr = ht->buckets[i];\r
        if (!curr) {\r
            printf("EMPTY\\n");\r
            continue;\r
        }\r
        while (curr != NULL) {\r
            printf("(%d:%d) -> ", curr->key, curr->value);\r
            curr = curr->next;\r
        }\r
        printf("NULL\\n");\r
    }\r
    printf("\\n");\r
}\r
\r
static void ht_destroy(HashTable *ht) {\r
    if (!ht) {\r
        return;\r
    }\r
    if (ht->buckets) {\r
        for (int i = 0; i < ht->capacity; i++) {\r
            Node *curr = ht->buckets[i];\r
            while (curr != NULL) {\r
                Node *nextNode = curr->next;\r
                free(curr);\r
                curr = nextNode;\r
            }\r
            ht->buckets[i] = NULL;\r
        }\r
        free(ht->buckets);\r
        ht->buckets = NULL;\r
    }\r
    ht->capacity = 0;\r
    ht->size = 0;\r
    free(ht);\r
}\r
\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("   CODER & ACCOTAX - LOAD FACTOR & DYNAMIC REHASHING IN C        \\n");\r
    printf("   Mentor: Sukanta Hui · Barrackpore Lab Demonstration           \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    HashTable *ht = ht_create(INITIAL_CAPACITY, MAX_LOAD_FACTOR);\r
    if (!ht) {\r
        fprintf(stderr, "Failed to allocate HashTable.\\n");\r
        return EXIT_FAILURE;\r
    }\r
\r
    int demoKeys[] = {5, 9, 13, 14, 21, 6, -3};\r
    int count = (int)(sizeof(demoKeys) / sizeof(demoKeys[0]));\r
\r
    for (int i = 0; i < count; i++) {\r
        ht_insert(ht, demoKeys[i], (i + 1) * 100);\r
    }\r
\r
    printf("\\n");\r
    /* Updating existing key must not increase n or trigger a rehash */\r
    ht_insert(ht, 9, 999);\r
\r
    /* Searching and deleting */\r
    int foundVal = 0;\r
    if (ht_search(ht, 5, &foundVal)) {\r
        printf("[SEARCH] key=  5 found -> val=%d\\n", foundVal);\r
    }\r
    if (!ht_search(ht, 404, &foundVal)) {\r
        printf("[SEARCH] key=404 not found\\n");\r
    }\r
\r
    ht_delete(ht, 13);\r
    printf("\\n");\r
    ht_print(ht);\r
\r
    ht_destroy(ht);\r
    ht = NULL;\r
    printf("[CLEANUP] All heap nodes and bucket array freed cleanly.\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,S=.75,C=[5,9,13,14,21,6,-3];function z(m,a){const x=m%a;return x<0?x+a:x}function E(m){return Array.from({length:m},()=>[])}function he(){const m=i.useRef([]),[a,x]=i.useState(4),[y,N]=i.useState(()=>E(4)),[d,w]=i.useState(0),[B,M]=i.useState(0),[T,O]=i.useState(""),[R,g]=i.useState(null),[r,f]=i.useState(null),[D,H]=i.useState(0),[$,F]=i.useState(["Initialized empty hash table with m = 4 buckets and threshold alpha = 0.75."]);i.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.08});return m.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const l=t=>{t&&!m.current.includes(t)&&m.current.push(t)},v=t=>{F(n=>[t,...n].slice(0,6))},L=t=>{const n=Number.parseInt(t,10);if(Number.isNaN(n))return;const s=z(n,a);if(y[s].includes(n)){g(n),f(null),v(`[UPDATE] Key ${n} already exists in bucket[${s}]. n stays ${d}; alpha remains ${(d/a).toFixed(2)}.`);return}const o=d+1,b=o/a,j=y.map((h,c)=>c===s?[n,...h]:[...h]);if(b>=S){const h=a,c=h*2,_=E(c),q=[];for(let u=0;u<h;u++)for(const A of j[u]){const I=z(A,c);_[I].push(A),q.push({key:A,oldIdx:u,newIdx:I,moved:u!==I})}x(c),N(_),w(o),M(u=>u+1),g(n),f({triggerKey:n,oldM:h,newM:c,triggerAlpha:b,newAlpha:o/c,migrations:q}),v(`[REHASH #${B+1}] Inserted ${n} -> bucket[${s}] (mod ${h}), alpha hit ${b.toFixed(2)} >= ${S.toFixed(2)}. Resized m: ${h} -> ${c} (new alpha = ${(o/c).toFixed(3)}).`)}else N(j),w(o),g(n),f(null),v(`[INSERT] Key ${n} -> bucket[${s}] (${n} mod ${a} = ${s}) | n=${o}, m=${a}, alpha=${b.toFixed(2)}`)},P=t=>{t.preventDefault(),T.trim()!==""&&(L(T.trim()),O(""))},K=()=>{const t=C[D%C.length];L(t),H(n=>n+1)},Y=t=>{const n=z(t,a);if(!y[n].includes(t))return;const s=y.map((o,b)=>b===n?o.filter(j=>j!==t):o),p=d-1;N(s),w(p),f(null),R===t&&g(null),v(`[DELETE] Removed key ${t} from bucket[${n}]. n=${p}, m=${a}, alpha=${(p/a).toFixed(2)} (no shrink needed).`)},V=()=>{x(4),N(E(4)),w(0),M(0),O(""),g(null),f(null),H(0),F(["Table reset to initial capacity m = 4 buckets, n = 0, threshold alpha = 0.75."])},k=d/a,G=Math.min(100,Math.round(k*100)),X=Math.ceil(a*S),U=Math.max(0,X-d);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚖️"}),e.jsx("span",{children:"DSA Segment 2 · Topic 3"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Load Factor Management: Monitoring α = n/m, Dynamic Array Doubling, and Full Table Rehashing in C"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why a fixed-size hash table slows down under crowding, why simply calling"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"realloc()"})," breaks lookups, and how doubling capacity with full rehashing keeps average lookup at"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"}),"."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-203"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Plain-English Analogy & Classroom Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor Sukanta Hui with Swadeep, Tuhina, Abhronila & Debangshu"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🎒"})," Plain-English Analogy: The Growing Cubby Rack"]}),e.jsxs("p",{children:["Imagine a busy coaching center locker room with"," ",e.jsx("strong",{className:"text-sky-300",children:"m = 4 numbered cubbies (0, 1, 2, 3)"}),". Every student places their bag in cubby"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"roll_no % 4"}),". When only 1 or 2 bags are stored (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"α = 0.25 or 0.50"}),"), grabbing your bag takes one glance."]}),e.jsxs("p",{children:["Once 3 bags sit in 4 cubbies (",e.jsx("code",{className:"text-amber-300 font-mono",children:"α = 3/4 = 0.75"}),"), collisions pile up and students waste time digging through stacks. So the caretaker brings in a"," ",e.jsx("strong",{className:"text-emerald-300",children:"double-sized 8-cubby rack (m = 8)"}),". Crucially, you cannot just tape cubbies 4–7 onto the end and leave old bags where they are—because Roll #5 belonged in cubby"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"5 % 4 = 1"})," yesterday, whereas today on the 8-cubby rack,"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"5 % 8 = 5"}),"! Every existing bag must be re-tagged and placed under"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"mod 8"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, in C we already know ',e.jsx("code",{className:"font-mono text-cyan-300",children:"realloc()"})," grows a dynamic array. Why can't we just call ",e.jsx("code",{className:"font-mono text-amber-300",children:"realloc(buckets, 2 * m)"}),' and memset the new half to NULL?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Great trap to catch early, Swadeep! Suppose key 5 was placed at ',e.jsx("code",{className:"font-mono",children:"5 % 4 = 1"}),". After doubling m to 8, ",e.jsx("code",{className:"font-mono",children:"ht_search(5)"})," looks at ",e.jsx("code",{className:"font-mono",children:"5 % 8 = 5"}),'. If key 5 is still sitting in bucket 1, search checks empty bucket 5 and falsely says ‘Not Found’!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"Oh! So every single existing key has to be re-hashed with the new modulus ',e.jsx("code",{className:"font-mono",children:"newM"}),"—some keys stay put (like ",e.jsx("code",{className:"font-mono",children:"9 % 4 = 1"})," and ",e.jsx("code",{className:"font-mono",children:"9 % 8 = 1"}),"), while others jump to ",e.jsx("code",{className:"font-mono",children:"oldIdx + oldM"})," (like ",e.jsx("code",{className:"font-mono",children:"5: 1 → 5"}),')!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Wait—if rehashing visits all ',e.jsx("code",{className:"font-mono",children:"n"})," keys, doesn't that ruin our ",e.jsx("code",{className:"font-mono",children:"O(1)"}),' insert speed?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Only for that one rare resize step! Because we ',e.jsx("strong",{children:"double"})," m each time (4 → 8 → 16 → 32), the gaps between rehashes also double. Summing all node moves for N inserts gives ",e.jsx("code",{className:"font-mono",children:"4 + 8 + ... + N < 2N"}),"—so averaged over N inserts, each insert still pays ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1) amortized"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsxs("em",{children:[`"And in C, during rehash we shouldn't `,e.jsx("code",{className:"font-mono",children:"malloc"})," brand-new nodes—we just save ",e.jsx("code",{className:"font-mono",children:"curr->next"}),", relink the existing heap ",e.jsx("code",{className:"font-mono",children:"Node*"})," into ",e.jsx("code",{className:"font-mono",children:"newBuckets[newIdx]"}),", and ",e.jsx("code",{className:"font-mono",children:"free()"}),' only the old bucket pointer array!"']})]})]})]})]})]})}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive Load Factor (α = n / m) & Rehash Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Start at m = 4 · Watch α climb toward 0.75 · Observe automatic 2× resize & mod newM key migration"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Keys (n): ",e.jsx("strong",{className:"text-white",children:d})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Buckets (m): ",e.jsx("strong",{className:"text-white",children:a})]}),e.jsxs("div",{className:`px-3 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${k>=.5?"border-amber-500/60 text-amber-300":"border-emerald-500/50 text-emerald-300"}`,children:["α = n/m: ",e.jsx("strong",{className:"text-white",children:k.toFixed(3)})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-300",children:["Rehashes: ",e.jsx("strong",{className:"text-white",children:B})]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"text-slate-300",children:["Load Factor Gauge: ",e.jsxs("strong",{className:"text-cyan-300",children:[d," / ",a," = ",k.toFixed(3)]})]}),e.jsxs("span",{className:"text-amber-300",children:["Threshold = 0.75 (",U," insert",U===1?"":"s"," until next 2× resize to m = ",a*2,")"]})]}),e.jsxs("div",{className:"relative h-4 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:[e.jsx("div",{className:`h-full transition-all duration-300 rounded-full ${k>=.5?"bg-gradient-to-r from-cyan-500 to-amber-400":"bg-gradient-to-r from-emerald-500 to-cyan-400"}`,style:{width:`${G}%`}}),e.jsx("div",{className:"absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]",style:{left:"75%"},title:"Threshold alpha = 0.75"})]}),e.jsxs("div",{className:"flex justify-between text-[10px] font-mono text-slate-500",children:[e.jsx("span",{children:"0.00 (Empty)"}),e.jsx("span",{children:"0.50 (Healthy)"}),e.jsx("span",{className:"text-amber-400 font-bold",children:"0.75 (Auto-Rehash Trigger)"}),e.jsx("span",{children:"1.00"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("form",{onSubmit:P,className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:T,onChange:t=>O(t.target.value),placeholder:"Enter int key",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-400 font-mono w-32"}),e.jsx("button",{type:"submit",className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 cursor-pointer",children:"+ Insert Key"})]}),e.jsxs("button",{type:"button",onClick:K,className:"px-4 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition-all cursor-pointer",children:["Step Preset (Next: ",C[D%C.length],")"]}),e.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:[5,9,13,14,21].map(t=>e.jsxs("button",{type:"button",onClick:()=>L(t),className:"px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-sky-300 transition-colors cursor-pointer",title:`Insert key ${t}`,children:["+",t]},t))}),e.jsx("button",{type:"button",onClick:V,className:"ml-auto px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 transition-colors cursor-pointer",children:"Reset (m = 4)"})]}),r&&e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/50 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-sm font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"}),e.jsxs("span",{children:["Rehash Triggered by Key ",r.triggerKey,": m doubled"," ",r.oldM," → ",r.newM," (α dropped"," ",r.triggerAlpha.toFixed(2)," →"," ",r.newAlpha.toFixed(3),")"]})]}),e.jsxs("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/40",children:["All ",r.migrations.length," keys re-indexed under mod ",r.newM]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2",children:r.migrations.map(t=>e.jsxs("div",{className:`px-3 py-2 rounded-lg border font-mono text-xs flex items-center justify-between ${t.moved?"bg-slate-950/90 border-amber-500/50 text-amber-200":"bg-slate-950/90 border-emerald-500/40 text-emerald-200"}`,children:[e.jsxs("span",{children:["key ",e.jsx("strong",{children:t.key}),": ",t.oldIdx," → ",t.newIdx]}),e.jsx("span",{className:`text-[10px] px-1.5 py-0.5 rounded font-bold ${t.moved?"bg-amber-500/20 text-amber-300":"bg-emerald-500/20 text-emerald-300"}`,children:t.moved?"MOVED":"STAYED"})]},t.key))}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Why did some keys move while others stayed? Under"," ",e.jsxs("code",{className:"font-mono text-cyan-300",children:["mod ",r.oldM]}),", keys in bucket"," ",e.jsx("code",{className:"font-mono",children:"i"})," satisfy"," ",e.jsxs("code",{className:"font-mono",children:["k = q × ",r.oldM," + i"]}),". When capacity doubles to"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:r.newM}),", even quotients"," ",e.jsx("code",{className:"font-mono",children:"q"})," stay at ",e.jsx("code",{className:"font-mono",children:"i"}),", while odd quotients"," ",e.jsx("code",{className:"font-mono",children:"q"})," jump to ",e.jsxs("code",{className:"font-mono",children:["i + ",r.oldM]}),"!"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider",children:[e.jsxs("span",{children:["Heap Bucket Array: ",e.jsxs("code",{className:"text-cyan-400 normal-case",children:["Node *buckets[",a,"]"]})]}),e.jsx("span",{className:"font-mono text-[11px] text-slate-500 normal-case",children:"Click × on a key pill to delete and test α drop"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:y.map((t,n)=>e.jsxs("div",{className:`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all ${t.length>1?"bg-slate-900/90 border-amber-500/40":t.length===1?"bg-slate-900/80 border-cyan-500/30":"bg-slate-950/60 border-slate-800/80"}`,children:[e.jsxs("div",{className:"shrink-0 w-20 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-center font-mono text-xs text-sky-300",children:["[",n,"]"]}),e.jsx("div",{className:"flex flex-wrap items-center gap-1.5 min-h-[28px]",children:t.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-600",children:"NULL"}):t.map((s,p)=>{const o=s===R;return e.jsxs(Q.Fragment,{children:[e.jsxs("span",{className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${o?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-800 border-slate-700 text-slate-200"}`,title:`hashIndex(${s}, ${a}) = ${n}`,children:[e.jsx("span",{children:s}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["(",s,"%",a,"=",n,")"]}),e.jsx("button",{type:"button",onClick:()=>Y(s),className:"text-slate-400 hover:text-rose-400 font-bold cursor-pointer","aria-label":`Delete key ${s}`,children:"×"})]}),p<t.length-1&&e.jsx("span",{className:"text-cyan-600 text-xs font-mono",children:"→"})]},s)})})]},n))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1.5 font-mono text-xs",children:[e.jsx("div",{className:"text-[11px] uppercase tracking-wider text-slate-500",children:"Execution Trace Log"}),$.map((t,n)=>e.jsx("div",{className:n===0?t.startsWith("[REHASH")?"text-amber-300 font-semibold":"text-cyan-300 font-semibold":"text-slate-500",children:t},n))]})]})}),e.jsxs("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics: Load Factor, Doubling & Rehashing"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Monitoring α = n / m"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["The load factor ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"α = n / m"})," measures average keys per bucket. In Separate Chaining, expected search time is"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1 + α)"}),". In Open Addressing, probes blow up near"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"1 / (1 - α)"})," as"," ",e.jsx("code",{className:"font-mono",children:"α → 1.0"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Always cast in C: ",e.jsx("code",{className:"font-mono text-slate-300",children:"(double)ht->size / ht->capacity"})," (integer ",e.jsx("code",{className:"font-mono",children:"3 / 4"})," truncates to ",e.jsx("code",{className:"font-mono",children:"0"}),"!)."]}),e.jsxs("li",{children:["Typical threshold: ",e.jsx("code",{className:"font-mono text-amber-300",children:"0.75"})," (or ",e.jsx("code",{className:"font-mono",children:"0.50–0.70"})," for Open Addressing)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Why Modulo Shifts on Resize"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Hash placement depends directly on ",e.jsx("code",{className:"font-mono text-sky-300",children:"m"}),". Doubling"," ",e.jsx("code",{className:"font-mono",children:"m → 2m"})," splits every old bucket ",e.jsx("code",{className:"font-mono",children:"i"})," into two new buckets:"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"i"})," and"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"i + m"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("code",{className:"font-mono text-slate-300",children:"9 % 4 = 1"})," and ",e.jsx("code",{className:"font-mono text-emerald-300",children:"9 % 8 = 1"})," (stays)."]}),e.jsxs("li",{children:[e.jsx("code",{className:"font-mono text-slate-300",children:"5 % 4 = 1"})," but ",e.jsx("code",{className:"font-mono text-amber-300",children:"5 % 8 = 5"})," (moves to ",e.jsx("code",{className:"font-mono",children:"1 + 4"}),")."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Why 2× Doubling Gives O(1) Amortized"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Growing linearly (e.g., ",e.jsx("code",{className:"font-mono",children:"+4"})," slots each time) causes"," ",e.jsx("code",{className:"font-mono",children:"Θ(N²)"})," total rehash work across ",e.jsx("code",{className:"font-mono",children:"N"})," inserts. Geometric doubling (",e.jsx("code",{className:"font-mono",children:"m → 2m"}),") spaces rehashes exponentially farther apart."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Total relocations for N inserts: ",e.jsx("code",{className:"font-mono text-emerald-300",children:"4 + 8 + 16 + ... + N < 2N"}),"."]}),e.jsxs("li",{children:["Total ",e.jsx("code",{className:"font-mono",children:"O(N)"})," rehash work ÷ ",e.jsx("code",{className:"font-mono",children:"N"})," inserts = ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1) amortized"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Zero-Leak Node Relinking in C"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["During ",e.jsx("code",{className:"font-mono text-cyan-300",children:"ht_rehash()"}),", allocate only the new pointer array with"," ",e.jsx("code",{className:"font-mono",children:"calloc(newM, sizeof(Node *))"}),", then detach and relink existing"," ",e.jsx("code",{className:"font-mono",children:"Node*"})," structs without calling ",e.jsx("code",{className:"font-mono",children:"malloc"})," per node."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Always save ",e.jsx("code",{className:"font-mono text-slate-300",children:"Node *nextNode = curr->next;"})," before modifying ",e.jsx("code",{className:"font-mono",children:"curr->next"}),"."]}),e.jsxs("li",{children:["Free old ",e.jsx("code",{className:"font-mono",children:"ht->buckets"})," only after migrating every chain."]})]})]})]})]}),e.jsxs("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Corner Cases & Production Pitfalls in C"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"1. Negative Keys in C Modulo (-3 % 4 == -3)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["In C, ",e.jsx("code",{className:"font-mono",children:"-3 % 4"})," returns ",e.jsx("code",{className:"font-mono text-rose-400",children:"-3"}),", causing an out-of-bounds read at ",e.jsx("code",{className:"font-mono",children:"buckets[-3]"}),". Normalize with"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"int r = key % m; return (r < 0) ? r + m : r;"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"2. Duplicate Key Updates Must Not Increment n"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Updating an existing key overwrites ",e.jsx("code",{className:"font-mono",children:"curr->value"})," in place. Because no new entry is added, ",e.jsx("code",{className:"font-mono",children:"ht->size"})," stays constant and must not trigger a rehash."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"3. OOM Guard & Capacity Overflow (INT_MAX / 2)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["If ",e.jsx("code",{className:"font-mono",children:"calloc()"})," returns ",e.jsx("code",{className:"font-mono",children:"NULL"}),", keep the old ",e.jsx("code",{className:"font-mono",children:"ht->buckets"})," intact instead of crashing or leaking data. Guard"," ",e.jsx("code",{className:"font-mono",children:"ht->capacity > INT_MAX / 2"})," before doubling."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"4. Tombstone Bloat & Shrink Hysteresis"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["In Open Addressing, ",e.jsx("code",{className:"font-mono",children:"DELETED"})," tombstones count toward probe load ",e.jsx("code",{className:"font-mono",children:"(n + tombstones) / m"})," until a rehash clears them. If shrinking on delete, only halve near"," ",e.jsx("code",{className:"font-mono",children:"α < 0.25"})," to avoid double/halve thrashing."]})]})]})]}),e.jsxs("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity Summary (Bounded α < 0.75)"]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300 font-mono uppercase text-xs border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-3",children:"Operation"}),e.jsx("th",{className:"px-4 py-3",children:"Average / Amortized"}),e.jsx("th",{className:"px-4 py-3",children:"Worst Case"}),e.jsx("th",{className:"px-4 py-3",children:"Notes"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Insert (no rehash)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-emerald-300",children:"O(1) expected"}),e.jsx("td",{className:"px-4 py-3 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"px-4 py-3",children:"O(n) only if all keys collide into one chain"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Insert (with 2× rehash)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-emerald-300",children:"O(1) amortized"}),e.jsx("td",{className:"px-4 py-3 font-mono text-amber-300",children:"O(n + m)"}),e.jsx("td",{className:"px-4 py-3",children:"Single resize step visits m buckets & n nodes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Search / Delete"}),e.jsx("td",{className:"px-4 py-3 font-mono text-emerald-300",children:"O(1 + α) = O(1)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"px-4 py-3",children:"Keeping α < 0.75 bounds average chain < 1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Auxiliary Space"}),e.jsx("td",{className:"px-4 py-3 font-mono text-cyan-300",children:"O(n + m)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-cyan-300",children:"O(n + m)"}),e.jsx("td",{className:"px-4 py-3",children:"During rehash: temporary O(2m) pointer array"})]})]})]})})]}),e.jsxs("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(te,{code:W,initialCode:W,title:"LoadFactorManagementMonitoringDemo.c"})]}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{title:"Load Factor & Rehashing Mastery Quiz",subtitle:"25 concept and C-implementation questions to test your grasp of alpha = n/m and dynamic resizing",questions:ne})}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{content:ae,title:"DSA Topic 3 Note: Load Factor Management & Dynamic Rehashing in C"})}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{topicName:"Load Factor Management & Rehashing in C",note:"Never forget why a hash table needs full rehashing instead of realloc(): changing m changes every key's modulo bucket! Monitor alpha = n/m, double m geometrically for O(1) amortized inserts, and relink existing heap nodes cleanly with zero leaks."})})]})]})}export{he as default};
