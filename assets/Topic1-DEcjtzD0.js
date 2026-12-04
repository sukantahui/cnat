import{b as h,j as e,R as Z}from"./vendor-react-core-B-R9HE-Z.js";import{T as Q}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ee}from"./FAQTemplate-16IfroqC.js";import{P as te}from"./PlainTextPrint-C6NaUtnE.js";import{E as ne}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const se=[{id:1,question:"In a Separate Chaining hash table implemented in C, what is the exact type of the dynamic bucket array field inside struct HashTable?",options:["Node **buckets, representing a heap-allocated array of M head pointers (each of type Node *)","Node *buckets, representing a single contiguous array of inline Node structs","Node buckets[7], which prevents resizing at runtime","void *buckets, which stores raw integers directly without pointers"],answer:"Node **buckets, representing a heap-allocated array of M head pointers (each of type Node *)",explanation:"Each slot in the bucket array stores a head pointer (Node *) to the first collided node in that bucket's linked list. Dynamically allocating an array of M Node * pointers yields a pointer-to-pointer (Node **)."},{id:2,question:"Why is calloc(capacity, sizeof(Node *)) preferred over malloc(capacity * sizeof(Node *)) when creating the bucket array?",options:["calloc() zero-initializes every bucket pointer to NULL (0x0), preventing wild garbage pointer dereferences on the first insert or search","calloc() automatically allocates all linked list nodes in advance","calloc() prevents hash collisions by sorting keys inside RAM","calloc() allocates buckets on the CPU stack instead of the heap"],answer:"calloc() zero-initializes every bucket pointer to NULL (0x0), preventing wild garbage pointer dereferences on the first insert or search",explanation:"malloc() leaves indeterminate garbage bytes in the bucket array. If an empty bucket is checked with while (curr != NULL), a garbage pointer causes an immediate SIGSEGV. calloc() zeroes all bytes so every empty bucket begins safely as NULL."},{id:3,question:"On a 64-bit system (8-byte pointers, 4-byte ints), what is sizeof(struct Node) for struct Node { int key; int value; struct Node *next; }?",options:["16 bytes with 0 padding bytes, because key (4B) + value (4B) = 8B aligns the 8-byte next pointer naturally","24 bytes because every struct field is padded to 8 bytes","12 bytes because pointers are 4 bytes on 64-bit systems","32 bytes due to mandatory cache-line alignment"],answer:"16 bytes with 0 padding bytes, because key (4B) + value (4B) = 8B aligns the 8-byte next pointer naturally",explanation:"Ordering two 4-byte ints consecutively consumes offsets 0..7, leaving offset 8 cleanly aligned on an 8-byte boundary for struct Node *next (offsets 8..15). Total size is 16 bytes with zero wasted alignment padding."},{id:4,question:"If a programmer instead writes struct Node { int key; struct Node *next; int value; } on a 64-bit machine, what happens to memory consumption?",options:["The compiler inserts 4 bytes of padding after key and 4 bytes of tail padding after value, inflating each node from 16 bytes to 24 bytes","The compiler automatically reorders struct fields to save memory","The struct shrinks to 12 bytes","The program fails to compile with an alignment error"],answer:"The compiler inserts 4 bytes of padding after key and 4 bytes of tail padding after value, inflating each node from 16 bytes to 24 bytes",explanation:"C forbids compiler reordering of struct members. Putting an 8-byte pointer between two 4-byte ints forces 4B internal padding before next and 4B tail padding so arrays/allocations stay 8-byte aligned, wasting 8 bytes per node."},{id:5,question:"How does Separate Chaining differ from Open Addressing in terms of CPU cache locality?",options:["Separate Chaining suffers pointer-chasing cache misses across scattered heap-allocated Node blocks whenever a bucket chain has length > 1","Separate Chaining guarantees 100% L1 cache hits because all chain nodes sit in one contiguous array","Open Addressing uses more heap pointers per element than Separate Chaining","Both have identical memory layouts in physical RAM"],answer:"Separate Chaining suffers pointer-chasing cache misses across scattered heap-allocated Node blocks whenever a bucket chain has length > 1",explanation:"While the bucket array buckets[0..M-1] is contiguous, each malloc(sizeof(Node)) returns an independent heap chunk that may reside far apart in RAM, causing L1/L2 cache misses during chain traversal."},{id:6,question:"Suppose M = 7 and h(k) = k % 7. If keys 10, 17, 24, and 31 are inserted sequentially using O(1) head insertion, what is the resulting chain in Bucket[3]?",options:["Bucket[3] -> [31] -> [24] -> [17] -> [10] -> NULL","Bucket[3] -> [10] -> [17] -> [24] -> [31] -> NULL","Bucket[3] -> [10] -> [31] -> NULL (middle keys are overwritten)","Keys 17, 24, and 31 are placed in Buckets 4, 5, and 6 respectively"],answer:"Bucket[3] -> [31] -> [24] -> [17] -> [10] -> NULL",explanation:"10%7=3, 17%7=3, 24%7=3, 31%7=3. With head insertion (new_node->next = buckets[idx]; buckets[idx] = new_node;), each newly arriving key becomes the new head of Bucket[3] in O(1) time."},{id:7,question:"Why must ht_insert() still scan the target bucket's linked list even when using O(1) head insertion?",options:["To check whether the key already exists in that bucket so its value can be updated in-place instead of inserting a duplicate key","To count the total number of buckets in the entire hash table","To sort the linked list in ascending order after every insertion","To find the tail pointer because head insertion cannot link to NULL"],answer:"To check whether the key already exists in that bucket so its value can be updated in-place instead of inserting a duplicate key",explanation:"A dictionary/map must preserve key uniqueness. Scanning the bucket chain (which has average length alpha) ensures duplicate keys update the existing node rather than leaking stale duplicates behind the head."},{id:8,question:"When deleting the FIRST node (head) of Bucket[idx] in Separate Chaining, which pointer update is required?",options:["Update ht->buckets[idx] = curr->next before calling free(curr)","Set curr->next = NULL and leave ht->buckets[idx] untouched","Call free(ht->buckets) and reallocate the bucket array","Set prev->next = curr->next when prev is NULL"],answer:"Update ht->buckets[idx] = curr->next before calling free(curr)",explanation:"When deleting the head node (prev == NULL), there is no preceding Node struct; the bucket slot ht->buckets[idx] itself holds the head pointer and must be reassigned to curr->next prior to free(curr)."},{id:9,question:"Why does deleting a node in Separate Chaining NOT require tombstone markers (unlike Linear Probing)?",options:["Because each bucket's linked list is independent; relinking prev->next = curr->next (or updating buckets[idx]) cleanly removes the node without breaking any other key's lookup path","Because Separate Chaining forbids deleting keys once inserted","Because deleted keys are moved to Bucket[0]","Because Separate Chaining never experiences hash collisions"],answer:"Because each bucket's linked list is independent; relinking prev->next = curr->next (or updating buckets[idx]) cleanly removes the node without breaking any other key's lookup path",explanation:"In Open Addressing, keys share a single array and form probe chains across slots, so clearing a slot breaks downstream lookups. In Separate Chaining, relinking pointers removes the node immediately and frees its heap memory."},{id:10,question:"What happens if we swap the two pointer assignment lines during head insertion: ht->buckets[idx] = new_node; followed by new_node->next = ht->buckets[idx];?",options:["new_node->next points to new_node itself (a self-loop), and the entire existing chain in Bucket[idx] is permanently leaked","The insertion works identically in reverse order","The compiler automatically swaps the two statements back","The bucket pointer automatically becomes NULL"],answer:"new_node->next points to new_node itself (a self-loop), and the entire existing chain in Bucket[idx] is permanently leaked",explanation:"Overwriting ht->buckets[idx] before saving it into new_node->next loses the address of the old head and creates an infinite cycle (new_node->next == new_node), hanging future searches and leaking the old chain."},{id:11,question:"In C, why is `int idx = key % capacity;` dangerous when key can be negative (for example, key = -4, capacity = 7)?",options:["In C99/C11, (-4) % 7 evaluates to -4, causing an out-of-bounds negative array access ht->buckets[-4] and potential memory corruption or SIGSEGV","In C, negative modulo always returns 0","The % operator refuses to compile on signed int types","Negative keys automatically wrap around to capacity - 1"],answer:"In C99/C11, (-4) % 7 evaluates to -4, causing an out-of-bounds negative array access ht->buckets[-4] and potential memory corruption or SIGSEGV",explanation:"C truncates division toward zero, so the remainder keeps the dividend's sign. Indexing buckets[-4] reads memory before the heap array. Normalizing with `if (idx < 0) idx += capacity;` safely maps -4 into bucket 3."},{id:12,question:"What bug occurs inside ht_destroy() if a student writes `free(curr); curr = curr->next;`?",options:["Use-After-Free (Undefined Behavior): reading curr->next accesses heap memory already returned to the allocator","A compile-time syntax error in GCC","Automatic double-free protection by the C standard library","The loop terminates early without error"],answer:"Use-After-Free (Undefined Behavior): reading curr->next accesses heap memory already returned to the allocator",explanation:"Once free(curr) executes, the allocator may immediately overwrite the chunk's metadata/payload. You must cache `Node *next_node = curr->next;` before calling `free(curr);`."},{id:13,question:"What is the correct bottom-up deallocation order in ht_destroy(HashTable **ht_ref) to guarantee zero memory leaks and zero dangling pointers?",options:["Free every Node in every bucket chain, then free(ht->buckets), then free(ht), and finally set *ht_ref = NULL","free(ht) first, then free(ht->buckets), then loop over buckets[i] to free nodes","Only call free(ht->buckets) because the OS frees linked nodes automatically","Only call free(ht) and rely on Garbage Collection"],answer:"Free every Node in every bucket chain, then free(ht->buckets), then free(ht), and finally set *ht_ref = NULL",explanation:"Freeing the outer HashTable or buckets array first loses the pointers needed to reach and free the inner linked-list nodes (or triggers Use-After-Free when reading ht->capacity / ht->buckets[i]). Bottom-up cleanup avoids all leaks."},{id:14,question:"Why should ht_destroy() accept `HashTable **ht_ref` instead of `HashTable *ht`?",options:["Passing a pointer-to-pointer allows ht_destroy() to set the caller's pointer variable to NULL after freeing, preventing Use-After-Free bugs","Because C forbids passing single pointers to free()","Because HashTable * cannot be checked against NULL","To double the size of the bucket array during cleanup"],answer:"Passing a pointer-to-pointer allows ht_destroy() to set the caller's pointer variable to NULL after freeing, preventing Use-After-Free bugs",explanation:"In C, arguments are passed by value. Setting `ht = NULL` inside a function taking `HashTable *ht` only clears the local copy, leaving the caller's variable dangling. Using `HashTable **` neutralizes the caller's pointer directly."},{id:15,question:"What happens if ht_create() successfully allocates `ht` with malloc(), but the subsequent `calloc()` for `ht->buckets` returns NULL?",options:["ht_create() must call free(ht) before returning NULL, otherwise the HashTable struct itself leaks on the out-of-memory error path","ht_create() can still return ht safely with buckets == NULL","The OS automatically frees ht when calloc fails","The C compiler converts calloc into a stack array"],answer:"ht_create() must call free(ht) before returning NULL, otherwise the HashTable struct itself leaks on the out-of-memory error path",explanation:"Partial allocation failures are a classic source of leaks in systems code. Every constructor performing multiple allocations must unwind earlier allocations if a later allocation fails."},{id:16,question:"In Separate Chaining with n elements and M buckets, what is the load factor alpha (α), and can α exceed 1.0?",options:["α = n / M, and yes, α can exceed 1.0 because each bucket's linked list grows dynamically beyond 1 element","α = M / n, and α is always strictly less than 1.0","α = n - M, and insertion fails once n equals M","α = n * M, representing total bytes allocated"],answer:"α = n / M, and yes, α can exceed 1.0 because each bucket's linked list grows dynamically beyond 1 element",explanation:"Unlike Open Addressing (where alpha <= 1.0 because each slot holds at most one item), Separate Chaining places collided items in linked lists, allowing n > M and alpha > 1.0 (though performance degrades linearly with alpha)."},{id:17,question:"Under the Simple Uniform Hashing Assumption (SUHA), what is the expected average-case time complexity of search, insert, and delete in Separate Chaining?",options:["O(1 + alpha), which simplifies to O(1) when the number of buckets M scales proportionally to n (alpha = O(1))","O(log n) for search and O(n) for insert","Always O(n) regardless of bucket count M","O(M * n) for every operation"],answer:"O(1 + alpha), which simplifies to O(1) when the number of buckets M scales proportionally to n (alpha = O(1))",explanation:"Computing the hash takes O(1) and the expected length of each bucket chain is alpha = n / M. Checking the chain therefore takes Theta(1 + alpha) expected time, which is O(1) when alpha is bounded by a constant."},{id:18,question:"What is the worst-case time complexity of searching or deleting a key in a Separate Chaining hash table of n elements?",options:["O(n), occurring if all n keys collide into the exact same bucket forming a single linked list of length n","O(1), because hash tables never degrade below constant time","O(log n), because chains are balanced binary trees by default","O(n^2) for a single search operation"],answer:"O(n), occurring if all n keys collide into the exact same bucket forming a single linked list of length n",explanation:"If a poor hash function or adversarial input maps all n keys to the same bucket index (e.g., all multiples of 7 with M = 7), the hash table degenerates into a single unsorted linked list requiring O(n) traversal."},{id:19,question:"What is the total auxiliary space complexity of a Separate Chaining hash table storing n key-value pairs across M buckets?",options:["O(M + n), because it stores M bucket pointers plus n heap-allocated linked-list nodes","O(1), regardless of n and M","O(n^2), because every node points to every other node","O(M log n) due to bucket tree metadata"],answer:"O(M + n), because it stores M bucket pointers plus n heap-allocated linked-list nodes",explanation:"Memory usage equals M * sizeof(Node *) bytes for the bucket array plus n * sizeof(Node) bytes for the active nodes (ignoring allocator header overhead), giving O(M + n) space complexity."},{id:20,question:"If you insert n keys into a Separate Chaining table with M = 7 without rehashing and n grows to 7,000, what happens to lookup latency?",options:["Average chain length becomes alpha = 1000, so lookups traverse ~500-1000 scattered heap nodes on average, degrading from O(1) toward O(n)","The table rejects insertions after the 7th key","Lookup speed stays identical at 1 CPU cycle","The C runtime automatically doubles M to 14,000"],answer:"Average chain length becomes alpha = 1000, so lookups traverse ~500-1000 scattered heap nodes on average, degrading from O(1) toward O(n)",explanation:"Without periodic rehashing to increase M as n grows, alpha = n / M increases linearly. Every lookup pays both linear list traversal and repeated pointer-chasing cache misses."},{id:21,question:"Why is choosing a prime bucket count such as M = 7, 13, or 101 strongly recommended with division hashing h(k) = k % M?",options:["A prime M has no shared factors with common key strides (like multiples of 2, 4, or 10), preventing keys from clustering into a small subset of buckets","Prime numbers make the % CPU instruction execute 10x faster than powers of 2","C's calloc() only accepts prime numbers","Prime capacities guarantee zero collisions for any input set"],answer:"A prime M has no shared factors with common key strides (like multiples of 2, 4, or 10), preventing keys from clustering into a small subset of buckets",explanation:"If M = 8 and all memory-aligned keys are multiples of 4, then k % 8 can only ever produce 0 or 4, leaving 6 buckets permanently empty. A prime M distributes patterned keys across all buckets."},{id:22,question:"When storing string keys (`char *key`) inside a Separate Chaining `Node` in C, what additional cleanup step is mandatory inside both `ht_delete()` and `ht_destroy()`?",options:["Call free(curr->key) before calling free(curr), assuming each node owns a heap-duplicated copy of its string key","Cast curr->key to (int) and ignore it","Only free(curr) because C automatically frees nested char * pointers","Overwrite curr->key[0] with '\\0' without freeing"],answer:"Call free(curr->key) before calling free(curr), assuming each node owns a heap-duplicated copy of its string key",explanation:"C does not cascade free() to nested heap pointers. If each Node owns a malloc'd string buffer for its key, failing to free(curr->key) prior to free(curr) leaks the string buffer on every deletion and teardown."},{id:23,question:"How do production runtimes like Java's HashMap (Java 8+) mitigate worst-case O(n) collision chains in Separate Chaining?",options:["Once a single bucket's chain length reaches a threshold (e.g., 8 nodes), the bucket converts its linked list into a balanced Red-Black Tree, bounding worst-case bucket lookup to O(log n)","They drop any new key once a bucket reaches 8 items","They switch the entire table to Linear Probing at runtime","They allocate a separate thread for every bucket"],answer:"Once a single bucket's chain length reaches a threshold (e.g., 8 nodes), the bucket converts its linked list into a balanced Red-Black Tree, bounding worst-case bucket lookup to O(log n)",explanation:"Treeifying overly long collision chains prevents HashDoS (hash flooding) attacks from degrading lookups to O(n), while keeping normal short buckets lightweight as simple linked lists."},{id:24,question:"In Separate Chaining, when is it strictly safer than Open Addressing in real-world C systems?",options:["When deletion frequency is high, key sizes are large or variable, or load factor α may temporarily exceed 0.8-1.0 without immediate resizing","When total memory is so tight that even one 8-byte pointer per node cannot be spared","When keys are guaranteed to be dense consecutive integers 0..N-1","When heap allocation (malloc/free) is completely unavailable in the environment"],answer:"When deletion frequency is high, key sizes are large or variable, or load factor α may temporarily exceed 0.8-1.0 without immediate resizing",explanation:"Separate Chaining handles heavy deletions without tombstone accumulation, tolerates alpha > 1 gracefully without full-table overflow, and keeps bucket headers compact."},{id:25,question:"Why does GCC's `malloc(sizeof(*new_node))` idiom reduce maintenance bugs in C hash table implementations?",options:["sizeof(*new_node) automatically tracks the pointed-to struct type even if the variable type changes, avoiding under-allocation from writing sizeof(new_node) (which is only 8 bytes)","sizeof(*new_node) forces malloc to return zero-initialized memory","sizeof(*new_node) eliminates the need for checking if malloc returned NULL","sizeof(*new_node) doubles the allocated buffer size as a safety margin"],answer:"sizeof(*new_node) automatically tracks the pointed-to struct type even if the variable type changes, avoiding under-allocation from writing sizeof(new_node) (which is only 8 bytes)",explanation:"Writing `malloc(sizeof(ptr))` allocates only 8 bytes (pointer size) instead of 16 bytes (Node size), triggering heap buffer overflow on `ptr->next = ...`. `sizeof(*ptr)` always matches the exact struct size."}],ae=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject : Data Structures & Algorithms in C (Course Code: DSA-C-201)\r
Module  : 002_003 - Hash Tables, Collision Resolution & Hash Functions\r
Topic 1 : Separate Chaining Mechanics: Dynamic Bucket Array, Linked List\r
          Collision Chaining, and Memory Cleanup\r
Mentor  : Sukanta Hui (Barrackpore Lab, West Bengal, India)\r
================================================================================\r
\r
1. INTUITION & MENTAL MODEL\r
--------------------------------------------------------------------------------\r
Imagine a library with M = 7 numbered shelves (Buckets 0 through 6).\r
Instead of forcing every book onto one crowded shelf slot, each shelf holds\r
a hanging ring (a \`Node *\` head pointer). When two books map to the same shelf\r
number (a Hash Collision), we simply clip the new book onto the chain hanging\r
from that shelf's ring!\r
\r
Key Insight:\r
  * The bucket array \`buckets[0..M-1]\` is a single contiguous block in RAM.\r
  * Each colliding key gets its own heap-allocated \`Node\`, chained together\r
    as a singly linked list starting at \`buckets[idx]\`.\r
  * Unlike Open Addressing, a bucket NEVER "fills up" when n > M.\r
\r
\r
2. C DATA STRUCTURES & 64-BIT MEMORY LAYOUT\r
--------------------------------------------------------------------------------\r
  typedef struct Node {\r
      int key;            // Offset 0..3   (4 bytes)\r
      int value;          // Offset 4..7   (4 bytes)\r
      struct Node *next;  // Offset 8..15  (8 bytes on 64-bit)\r
  } Node;                 // Total = 16 bytes (0 padding bytes!)\r
\r
  typedef struct HashTable {\r
      int capacity;       // M = number of buckets\r
      int count;          // n = total stored key-value pairs\r
      Node **buckets;     // Heap array of M pointers: M * sizeof(Node *)\r
  } HashTable;\r
\r
WARNING ON STRUCT PADDING:\r
  Never place \`struct Node *next\` between \`int key\` and \`int value\`!\r
  { int key; Node *next; int value; } wastes 8 bytes of alignment padding\r
  per node (24 bytes instead of 16 bytes on 64-bit systems).\r
\r
VISUAL RAM ARCHITECTURE (M = 7):\r
  HashTable (Stack ptr -> Heap header)\r
    +-------------------+\r
    | capacity = 7      |\r
    | count    = 4      |\r
    | buckets  = 0x6010 +---> [0] NULL\r
    +-------------------+     [1] NULL\r
                              [2] NULL\r
                              [3] 0x7100 ---> [24:300 | next:0x7080]\r
                                                   |\r
                                                   v\r
                                              [17:200 | next:0x7020]\r
                                                   |\r
                                                   v\r
                                              [10:100 | next:NULL]\r
                              [4] NULL\r
                              [5] 0x7140 ---> [5:50 | next:NULL]\r
                              [6] NULL\r
\r
\r
3. NEGATIVE-SAFE HASHING & DYNAMIC BUCKET ALLOCATION\r
--------------------------------------------------------------------------------\r
  1) Bucket Array Allocation:\r
     Always use \`calloc((size_t)capacity, sizeof(*ht->buckets))\`.\r
     \`calloc\` guarantees every slot starts as NULL (0x0). Using \`malloc\` leaves\r
     garbage addresses in empty buckets, causing instant SIGSEGV on traversal.\r
\r
  2) Negative-Safe Modulo:\r
     In C, \`(-4) % 7\` evaluates to \`-4\` (negative index -> out-of-bounds!).\r
     Safe formula:\r
       int idx = key % capacity;\r
       if (idx < 0) idx += capacity;   // Maps -4 cleanly to Bucket[3]\r
\r
\r
4. CORE OPERATIONS & POINTER INVARIANTS\r
--------------------------------------------------------------------------------\r
A. INSERT (or Update Duplicate Key) - Expected O(1 + alpha)\r
   Step 1: Compute \`idx = hash_key(key, ht->capacity)\`.\r
   Step 2: Scan \`ht->buckets[idx]\` to check if \`key\` already exists.\r
           If found, overwrite \`curr->value = value\` and return (no duplicate).\r
   Step 3: Allocate \`Node *new_node = malloc(sizeof(*new_node))\` (check NULL!).\r
   Step 4: Prepend at head in O(1) — ORDER MATTERS:\r
           new_node->next = ht->buckets[idx];   // MUST come first!\r
           ht->buckets[idx] = new_node;         // Update bucket head second!\r
           ht->count++;\r
\r
   TRAP: Swapping Step 4's two lines creates a self-loop (\`new_node->next =\r
   new_node\`) and leaks the entire existing chain!\r
\r
B. SEARCH - Expected O(1 + alpha), Worst O(n)\r
   Step 1: Compute \`idx = hash_key(key, ht->capacity)\`.\r
   Step 2: Walk \`curr = ht->buckets[idx]\` while \`curr != NULL\`.\r
   Step 3: If \`curr->key == key\`, return match; else \`curr = curr->next\`.\r
\r
C. DELETE - Expected O(1 + alpha), Worst O(n)\r
   No Tombstones Required! Simply unlink and \`free(curr)\`:\r
   Case 1 (Head Node, \`prev == NULL\`):\r
     ht->buckets[idx] = curr->next;\r
     free(curr);\r
   Case 2 (Middle or Tail Node, \`prev != NULL\`):\r
     prev->next = curr->next;\r
     free(curr);\r
   Case 3 (Empty Bucket or Key Missing):\r
     Loop ends cleanly; return 0 (no-op).\r
\r
\r
5. DETERMINISTIC BOTTOM-UP MEMORY CLEANUP (\`ht_destroy\`)\r
--------------------------------------------------------------------------------\r
To achieve zero leaks under Valgrind / AddressSanitizer:\r
  1. For each bucket \`i = 0 .. capacity - 1\`:\r
       Node *curr = ht->buckets[i];\r
       while (curr != NULL) {\r
           Node *next_node = curr->next;  // Save BEFORE free(curr)!\r
           free(curr);\r
           curr = next_node;\r
       }\r
       ht->buckets[i] = NULL;\r
  2. \`free(ht->buckets); ht->buckets = NULL;\`\r
  3. \`free(ht); *ht_ref = NULL;\`  // Neutralize caller's pointer via HashTable**\r
\r
CRITICAL TRAP (Use-After-Free):\r
  Writing \`free(curr); curr = curr->next;\` reads freed heap memory (UB/crash).\r
  Always cache \`curr->next\` before calling \`free(curr)\`.\r
\r
\r
6. LOAD FACTOR & ASYMPTOTIC COMPLEXITY SUMMARY\r
--------------------------------------------------------------------------------\r
  Load Factor:  alpha = n / M\r
  Note: In Separate Chaining, alpha CAN exceed 1.0 (unlike Open Addressing).\r
        For best performance, rehash (double M to next prime) when alpha > 0.75.\r
\r
  +------------------+--------------------+------------------+-----------------+\r
  | Operation        | Average (SUHA)     | Worst Case       | Auxiliary Space |\r
  +------------------+--------------------+------------------+-----------------+\r
  | ht_create(M)     | O(M)               | O(M)             | O(M)            |\r
  | ht_insert(k, v)  | O(1 + alpha) ~O(1) | O(n) [1 bucket]  | O(1) per node   |\r
  | ht_search(k)     | O(1 + alpha) ~O(1) | O(n) [1 bucket]  | O(1)            |\r
  | ht_delete(k)     | O(1 + alpha) ~O(1) | O(n) [1 bucket]  | O(1)            |\r
  | ht_destroy()     | O(M + n)           | O(M + n)         | O(1)            |\r
  +------------------+--------------------+------------------+-----------------+\r
  Total Space Complexity: O(M + n) = M * sizeof(Node*) + n * sizeof(Node).\r
\r
\r
7. DEFENSIVE C ENGINEERING CHECKLIST\r
--------------------------------------------------------------------------------\r
  [x] Use \`calloc\` for \`buckets\` so every head pointer starts as \`NULL\`.\r
  [x] Use \`malloc(sizeof(*new_node))\` instead of \`sizeof(new_node)\`.\r
  [x] Check \`malloc\`/\`calloc\` return for \`NULL\` and unwind partial allocations.\r
  [x] Normalize negative keys in modulo hashing (\`if (idx < 0) idx += M;\`).\r
  [x] Choose prime M (e.g., 7, 13, 101) to prevent stride clustering.\r
  [x] Save \`curr->next\` before \`free(curr)\` and accept \`HashTable **\` in destroy.\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,z=`/*\r
 * Separate Chaining Hash Table in C (M = 7 Buckets)\r
 * Coder & AccoTax - Barrackpore Lab (DSA-C-201)\r
 *\r
 * Demonstrates:\r
 *   1. Dynamic bucket array allocation via calloc(capacity, sizeof(Node *))\r
 *   2. Linked-list collision chaining with O(1) head insertion\r
 *   3. In-place value update on duplicate keys & negative-safe modulo hashing\r
 *   4. Safe node deletion (head, middle, tail, and non-existent key cases)\r
 *   5. Complete bottom-up memory cleanup via HashTable ** to prevent dangling pointers\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct Node {\r
    int key;\r
    int value;\r
    struct Node *next; /* 8 bytes on 64-bit; ordered after two 4-byte ints => 0 padding bytes */\r
} Node;\r
\r
typedef struct HashTable {\r
    int capacity;\r
    int count;\r
    Node **buckets; /* Heap-allocated array of M bucket head pointers */\r
} HashTable;\r
\r
/* Negative-safe modulo hash: maps any signed int cleanly into [0, capacity - 1] */\r
static int hash_key(int key, int capacity) {\r
    int idx = key % capacity;\r
    if (idx < 0) {\r
        idx += capacity;\r
    }\r
    return idx;\r
}\r
\r
/* Allocate HashTable wrapper + zero-initialized dynamic bucket array */\r
HashTable *ht_create(int capacity) {\r
    if (capacity <= 0) {\r
        fprintf(stderr, "[ERROR] Bucket capacity must be positive.\\n");\r
        return NULL;\r
    }\r
\r
    HashTable *ht = malloc(sizeof(*ht));\r
    if (ht == NULL) {\r
        fprintf(stderr, "[ERROR] Failed to allocate HashTable header.\\n");\r
        return NULL;\r
    }\r
\r
    ht->capacity = capacity;\r
    ht->count = 0;\r
\r
    /* calloc sets every bucket pointer to NULL (0x0) automatically */\r
    ht->buckets = calloc((size_t)capacity, sizeof(*ht->buckets));\r
    if (ht->buckets == NULL) {\r
        fprintf(stderr, "[ERROR] Failed to allocate %d bucket pointers.\\n", capacity);\r
        free(ht);\r
        return NULL;\r
    }\r
\r
    return ht;\r
}\r
\r
/* Insert (key, value) or update value if key already exists in the chain */\r
int ht_insert(HashTable *ht, int key, int value) {\r
    if (ht == NULL || ht->buckets == NULL) {\r
        return 0;\r
    }\r
\r
    int idx = hash_key(key, ht->capacity);\r
    Node *curr = ht->buckets[idx];\r
    int chain_pos = 0;\r
\r
    /* Step 1: Scan bucket chain for existing key to prevent duplicates */\r
    while (curr != NULL) {\r
        if (curr->key == key) {\r
            curr->value = value;\r
            printf("[UPDATE] Key %d in bucket[%d] updated to value %d (scanned %d node(s))\\n",\r
                   key, idx, value, chain_pos + 1);\r
            return 1;\r
        }\r
        curr = curr->next;\r
        chain_pos++;\r
    }\r
\r
    /* Step 2: Allocate new node on heap */\r
    Node *new_node = malloc(sizeof(*new_node));\r
    if (new_node == NULL) {\r
        fprintf(stderr, "[ERROR] malloc failed while inserting key %d.\\n", key);\r
        return 0;\r
    }\r
\r
    new_node->key = key;\r
    new_node->value = value;\r
\r
    /* Step 3: O(1) head insertion (prepend before existing chain head) */\r
    int collided = (ht->buckets[idx] != NULL);\r
    new_node->next = ht->buckets[idx];\r
    ht->buckets[idx] = new_node;\r
    ht->count++;\r
\r
    if (collided) {\r
        printf("[COLLISION -> CHAINED] Key %d hashed to bucket[%d]; prepended at head (chain len = %d)\\n",\r
               key, idx, chain_pos + 1);\r
    } else {\r
        printf("[INSERT] Key %d -> Value %d placed in empty bucket[%d]\\n",\r
               key, value, idx);\r
    }\r
    return 1;\r
}\r
\r
/* Search for key in its hashed bucket chain; stores result in *out_value */\r
int ht_search(const HashTable *ht, int key, int *out_value) {\r
    if (ht == NULL || ht->buckets == NULL) {\r
        return 0;\r
    }\r
\r
    int idx = hash_key(key, ht->capacity);\r
    const Node *curr = ht->buckets[idx];\r
    int hops = 0;\r
\r
    while (curr != NULL) {\r
        hops++;\r
        if (curr->key == key) {\r
            if (out_value != NULL) {\r
                *out_value = curr->value;\r
            }\r
            printf("[SEARCH HIT] Key %d found in bucket[%d] -> Value %d (%d hop(s))\\n",\r
                   key, idx, curr->value, hops);\r
            return 1;\r
        }\r
        curr = curr->next;\r
    }\r
\r
    printf("[SEARCH MISS] Key %d not found in bucket[%d] (checked %d node(s))\\n",\r
           key, idx, hops);\r
    return 0;\r
}\r
\r
/* Delete key from its bucket chain while preserving downstream links */\r
int ht_delete(HashTable *ht, int key) {\r
    if (ht == NULL || ht->buckets == NULL) {\r
        return 0;\r
    }\r
\r
    int idx = hash_key(key, ht->capacity);\r
    Node *curr = ht->buckets[idx];\r
    Node *prev = NULL;\r
\r
    while (curr != NULL) {\r
        if (curr->key == key) {\r
            if (prev == NULL) {\r
                /* Removing the head node of bucket[idx] */\r
                ht->buckets[idx] = curr->next;\r
            } else {\r
                /* Bypassing middle or tail node */\r
                prev->next = curr->next;\r
            }\r
            free(curr);\r
            ht->count--;\r
            printf("[DELETE] Removed key %d from bucket[%d] (remaining items = %d)\\n",\r
                   key, idx, ht->count);\r
            return 1;\r
        }\r
        prev = curr;\r
        curr = curr->next;\r
    }\r
\r
    printf("[DELETE MISS] Key %d does not exist in bucket[%d]\\n", key, idx);\r
    return 0;\r
}\r
\r
/* Print visual state of all M buckets and compute load factor alpha = n / M */\r
void ht_print(const HashTable *ht) {\r
    if (ht == NULL) {\r
        printf("[NULL TABLE]\\n");\r
        return;\r
    }\r
\r
    double alpha = (double)ht->count / (double)ht->capacity;\r
    printf("\\n--- Separate Chaining Table (M=%d, n=%d, alpha=%.2f, sizeof(Node)=%luB) ---\\n",\r
           ht->capacity, ht->count, alpha, (unsigned long)sizeof(Node));\r
\r
    for (int i = 0; i < ht->capacity; i++) {\r
        int len = 0;\r
        const Node *curr = ht->buckets[i];\r
        printf("Bucket[%d]: ", i);\r
        while (curr != NULL) {\r
            printf("[%d:%d] -> ", curr->key, curr->value);\r
            curr = curr->next;\r
            len++;\r
        }\r
        printf("NULL  (len=%d)\\n", len);\r
    }\r
    printf("------------------------------------------------------------------------\\n\\n");\r
}\r
\r
/* Bottom-up cleanup: free every chain node, then bucket array, then struct, then NULL caller ptr */\r
void ht_destroy(HashTable **ht_ref) {\r
    if (ht_ref == NULL || *ht_ref == NULL) {\r
        return;\r
    }\r
\r
    HashTable *ht = *ht_ref;\r
    int freed_nodes = 0;\r
\r
    if (ht->buckets != NULL) {\r
        for (int i = 0; i < ht->capacity; i++) {\r
            Node *curr = ht->buckets[i];\r
            while (curr != NULL) {\r
                Node *next_node = curr->next; /* Cache next BEFORE free(curr)! */\r
                free(curr);\r
                curr = next_node;\r
                freed_nodes++;\r
            }\r
            ht->buckets[i] = NULL;\r
        }\r
        free(ht->buckets);\r
        ht->buckets = NULL;\r
    }\r
\r
    free(ht);\r
    *ht_ref = NULL; /* Neutralize caller pointer against dangling Use-After-Free */\r
    printf("[CLEANUP] Freed %d chain node(s), bucket array, and table header. Pointer set to NULL.\\n",\r
           freed_nodes);\r
}\r
\r
int main(void) {\r
    printf("=== Separate Chaining Hash Table Demo (M = 7) ===\\n\\n");\r
\r
    HashTable *table = ht_create(7);\r
    if (table == NULL) {\r
        return EXIT_FAILURE;\r
    }\r
\r
    /* Keys 10, 17, 24, 31 all satisfy key % 7 == 3 (deliberate collision chain!) */\r
    ht_insert(table, 10, 100);\r
    ht_insert(table, 17, 200);\r
    ht_insert(table, 24, 300);\r
    ht_insert(table, 31, 400);\r
\r
    /* Additional buckets + negative key (-4 % 7 -> bucket 3) */\r
    ht_insert(table, 7, 70);\r
    ht_insert(table, 14, 140);\r
    ht_insert(table, 5, 50);\r
    ht_insert(table, -4, 999);\r
\r
    /* Duplicate key update test */\r
    ht_insert(table, 17, 250);\r
\r
    ht_print(table);\r
\r
    /* Search tests */\r
    int val = 0;\r
    ht_search(table, 17, &val);\r
    ht_search(table, 99, &val);\r
\r
    /* Deletion tests: middle node (24), head node (-4), and missing node (88) */\r
    printf("\\n");\r
    ht_delete(table, 24);\r
    ht_delete(table, -4);\r
    ht_delete(table, 88);\r
\r
    ht_print(table);\r
\r
    /* Full deterministic heap cleanup */\r
    ht_destroy(&table);\r
    printf("Post-destroy check: table == %s\\n", (table == NULL) ? "NULL (Safe)" : "DANGLING!");\r
\r
    return 0;\r
}\r
`,k=7,L=m=>{const l=m%k;return l<0?l+k:l},H=()=>{const m=Array.from({length:k},()=>[]);return m[3]=[{key:10,value:100,addr:"0x7a10"},{key:17,value:200,addr:"0x7a30"}],m[0]=[{key:7,value:70,addr:"0x7a50"}],m[5]=[{key:5,value:50,addr:"0x7a70"}],m};function xe(){const m=h.useRef([]),[l,g]=h.useState(H),[j,O]=h.useState("24"),[C,T]=h.useState("240"),[N,B]=h.useState("append"),[R,_]=h.useState(31376),[F,y]=h.useState(3),[$,p]=h.useState(17),[S,d]=h.useState("info"),[D,c]=h.useState("Table initialized with M = 7 buckets via calloc(7, sizeof(Node *)). Keys 10 and 17 collide in Bucket[3]."),[v,P]=h.useState("use_after_free");h.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.08});return m.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const u=t=>{t&&!m.current.includes(t)&&m.current.push(t)},b=h.useMemo(()=>{const t=l.map(i=>i.length),n=t.reduce((i,x)=>i+x,0),s=Math.max(...t,0),a=n/k,r=t.filter(i=>i===0).length,o=k*8+n*16;return{lengths:t,totalItems:n,maxChain:s,loadFactor:a,emptyBuckets:r,heapBytes:o}},[l]),A=parseInt(j,10),I=Number.isNaN(A)?null:L(A),E=()=>{const t=`0x${R.toString(16)}`;return _(n=>n+32),t},W=()=>{const t=parseInt(j,10);if(Number.isNaN(t)){d("miss"),c("Enter a valid integer key before inserting.");return}const n=C.trim()!==""&&!Number.isNaN(parseInt(C,10))?parseInt(C,10):t*10,s=L(t),a=l[s],r=a.findIndex(f=>f.key===t);if(r!==-1){const f=l.map((U,J)=>J===s?U.map(M=>M.key===t?{...M,value:n}:M):U);g(f),y(s),p(t),d("insert"),c(`h(${t}) = ${s}. Key ${t} already existed at node[${r}] in Bucket[${s}] — updated value to ${n} in-place (no duplicate node).`);return}const o=E(),i={key:t,value:n,addr:o},x=a.length>0,w=l.map((f,U)=>U!==s?f:N==="append"?[...f,i]:[i,...f]);g(w),y(s),p(t),d("insert"),c(x?`COLLISION at Bucket[${s}] (h(${t}) = ${s}): malloc(16B) at ${o}. ${N==="append"?`Appended [${t}:${n}] to tail`:`Prepended [${t}:${n}] as new head (O(1) C idiom)`}. Chain length is now ${a.length+1}.`:`INSERT into empty Bucket[${s}] (h(${t}) = ${s}): malloc(16B) at ${o}, buckets[${s}] now points to [${t}:${n}].`)},q=()=>{const t=parseInt(j,10);if(Number.isNaN(t)){d("miss"),c("Enter a valid integer key to search.");return}const n=L(t),s=l[n],a=s.findIndex(r=>r.key===t);if(y(n),a!==-1){const r=s[a];p(t),d("hit"),c(`SEARCH HIT in Bucket[${n}] after ${a+1} pointer hop(s): Key ${r.key} -> Value ${r.value} at heap address ${r.addr}.`)}else p(null),d("miss"),c(`SEARCH MISS in Bucket[${n}]: Traversed ${s.length} node(s) until NULL sentinel. Key ${t} is not in the table.`)},G=()=>{const t=parseInt(j,10);if(Number.isNaN(t)){d("miss"),c("Enter a valid integer key to delete.");return}const n=L(t),s=l[n],a=s.findIndex(x=>x.key===t);if(y(n),a===-1){p(null),d("miss"),c(`DELETE MISS: Key ${t} was not found in Bucket[${n}] (checked ${s.length} node(s)). No memory freed.`);return}const r=s[a],o=l.map((x,w)=>w===n?x.filter(f=>f.key!==t):x);g(o),p(null),d("delete");const i=a===0?`Updated buckets[${n}] = ${s.length>1?s[1].addr:"NULL"} (head bypass)`:`Updated prev->next = ${a+1<s.length?s[a+1].addr:"NULL"} (mid/tail bypass)`;c(`DELETE & free(${r.addr}): Removed [${r.key}:${r.value}] from Bucket[${n}]. ${i}. No tombstone needed!`)},K=()=>{const t=[10,17,24,31];let n=31488;const s=t.map(r=>{const o={key:r,value:r*10,addr:`0x${n.toString(16)}`};return n+=32,o}),a=Array.from({length:k},()=>[]);a[3]=N==="append"?s:[...s].reverse(),a[0]=[{key:14,value:140,addr:`0x${n.toString(16)}`}],a[5]=[{key:19,value:190,addr:`0x${(n+32).toString(16)}`}],g(a),_(n+64),y(3),p(31),d("insert"),c("Loaded collision chain in Bucket[3]: keys 10, 17, 24, 31 all satisfy key % 7 == 3 (chain length = 4).")},V=()=>{O("-4"),T("999");const t=L(-4),n=E();if(!l[t].some(a=>a.key===-4)){const a={key:-4,value:999,addr:n};g(r=>r.map((o,i)=>i===t?N==="append"?[...o,a]:[a,...o]:o))}y(t),p(-4),d("insert"),c("Negative-safe hash: (-4) % 7 = -4 in C, normalized via (-4 + 7) = 3. Safely routed key -4 to Bucket[3] without negative index crash!")},Y=()=>{const t=b.totalItems;g(Array.from({length:k},()=>[])),y(null),p(null),d("delete"),c(`ht_destroy(&table): Freed ${t} linked-list node(s) across 7 buckets, reset all buckets[i] = NULL.`)},X=()=>{g(H()),O("24"),T("240"),_(31376),y(3),p(17),d("info"),c("Reset to starter table (M = 7, n = 4). Try inserting 24 or 31 to watch Bucket[3] grow.")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🔗"}),e.jsx("span",{children:"DSA Segment 2 · Module 002_003 · Topic 1"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Separate Chaining Mechanics: Dynamic bucket array, linked list collision chaining, and memory cleanup"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"When two keys hash to the same index, Separate Chaining hangs a dynamic singly linked list off each bucket pointer—allowing unlimited collisions without full-table overflow, tombstone clutter, or wasted stack arrays."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-201"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Analogy & Classroom Lab Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Debugging Session"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"📬"})," Plain-English Analogy: The 7-Slot Post Office Rack with Hanging Clipboards"]}),e.jsxs("p",{children:["Picture a post office sorting rack with"," ",e.jsx("strong",{className:"text-cyan-300",children:"7 numbered hooks (Buckets 0 to 6)"}),". Each hook does not hold a single letter directly—instead, it holds a"," ",e.jsx("strong",{className:"text-emerald-300",children:"clip"})," (a"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"Node *"})," pointer) that starts empty (",e.jsx("code",{className:"font-mono text-rose-300",children:"NULL"}),")."]}),e.jsxs("p",{children:["Suppose letters ",e.jsx("code",{className:"font-mono text-amber-300",children:"10"}),","," ",e.jsx("code",{className:"font-mono text-amber-300",children:"17"}),", and"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"24"})," all belong on Hook"," ",e.jsx("strong",{className:"text-cyan-300",children:"3"})," because"," ",e.jsx("code",{className:"font-mono text-slate-200",children:"key % 7 == 3"}),". Instead of shoving letter 17 into Hook 4 (which would steal someone else's slot), we"," ",e.jsx("strong",{className:"text-sky-300",children:"chain"})," letter 17 and letter 24 onto a vertical string hanging right beneath Hook 3. Every hook can grow its own private chain independently—and removing a letter just unclips one link without disturbing any other hook!"]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, my program crashes with SIGSEGV on the very first search! I wrote'," ",e.jsx("code",{className:"font-mono text-rose-300",children:"ht->buckets = malloc(M * sizeof(Node *));"})," ","and checked ",e.jsx("code",{className:"font-mono",children:"while (curr != NULL)"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Aha! ',e.jsx("code",{className:"font-mono text-rose-300",children:"malloc()"})," hands you raw heap bytes full of leftover garbage. Those empty buckets do NOT contain ",e.jsx("code",{className:"font-mono",children:"NULL"}),"—they hold random non-zero addresses, so ",e.jsx("code",{className:"font-mono",children:"curr != NULL"})," passes and dereferences garbage! Always allocate the bucket array with"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"calloc(M, sizeof(*ht->buckets))"})," ","so every bucket starts cleanly at ",e.jsx("code",{className:"font-mono",children:"0x0"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"Sir, I fixed ',e.jsx("code",{className:"font-mono",children:"calloc"}),", yet inserting a second key into Bucket[3] made ",e.jsx("code",{className:"font-mono",children:"ht_search()"})," ","spin forever! Look at my two lines:"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"ht->buckets[idx] = node; node->next = ht->buckets[idx];"}),'"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Classic pointer-order trap, Tuhina! By overwriting'," ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"})," first,"," ",e.jsx("code",{className:"font-mono",children:"node->next"})," ended up pointing to"," ",e.jsx("code",{className:"font-mono",children:"node"})," itself—an infinite self-loop while leaking the old chain! Always link"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"node->next = ht->buckets[idx]"})," ","BEFORE updating ",e.jsx("code",{className:"font-mono",children:"ht->buckets[idx] = node"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"What about negative keys like ',e.jsx("code",{className:"font-mono",children:"-4"}),"? In C, ",e.jsx("code",{className:"font-mono",children:"-4 % 7"})," equals"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"-4"}),", which reads"," ",e.jsx("code",{className:"font-mono",children:"buckets[-4]"}),' before the array!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Spot on, Abhronila! Always normalize with'," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"if (idx < 0) idx += capacity;"})," ","so ",e.jsx("code",{className:"font-mono",children:"-4"}),' lands safely in Bucket[3]. And Debangshu, how do we tear down the table without leaks?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsxs("em",{children:['"Bottom-up! Walk each bucket, cache'," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"Node *next = curr->next"})," ","before ",e.jsx("code",{className:"font-mono",children:"free(curr)"})," so we avoid Use-After-Free, then ",e.jsx("code",{className:"font-mono",children:"free(ht->buckets)"}),", then ",e.jsx("code",{className:"font-mono",children:"free(ht)"}),", and pass"," ",e.jsx("code",{className:"font-mono",children:"HashTable **"})," so we set the caller's pointer to ",e.jsx("code",{className:"font-mono",children:"NULL"}),'."']})]})]})]})]})]})}),e.jsx("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Separate Chaining Bucket Visualizer (M = 7 Buckets)"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Hash Function: h(key) = ((key % 7) + 7) % 7 · Live Collision Chaining & Chain-Length Inspector"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Items (n): ",e.jsx("strong",{className:"text-white",children:b.totalItems})]}),e.jsxs("div",{className:`px-3 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${b.loadFactor>1?"border-amber-500/60 text-amber-300":b.loadFactor>.75?"border-sky-500/60 text-sky-300":"border-emerald-500/50 text-emerald-300"}`,children:["Load Factor α = n/7:"," ",e.jsx("strong",{className:"text-white",children:b.loadFactor.toFixed(2)})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Max Chain: ",e.jsx("strong",{className:"text-white",children:b.maxChain})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Heap (64-bit): ",e.jsxs("strong",{className:"text-white",children:[b.heapBytes,"B"]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("label",{htmlFor:"sc-key-input",className:"text-xs font-mono text-slate-400",children:"Key:"}),e.jsx("input",{id:"sc-key-input",type:"number",value:j,onChange:t=>O(t.target.value),placeholder:"e.g. 24",className:"bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-cyan-300 focus:outline-none focus:border-cyan-400 font-mono w-24"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("label",{htmlFor:"sc-val-input",className:"text-xs font-mono text-slate-400",children:"Value:"}),e.jsx("input",{id:"sc-val-input",type:"number",value:C,onChange:t=>T(t.target.value),placeholder:"auto",className:"bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-sky-300 focus:outline-none focus:border-sky-400 font-mono w-24"})]}),I!==null&&e.jsxs("div",{className:"px-2.5 py-1 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-xs font-mono text-cyan-300",children:["h(",A,") → Bucket[",I,"]"]}),e.jsxs("div",{className:"ml-auto flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:()=>B("append"),className:`px-2.5 py-1 rounded-md transition-all ${N==="append"?"bg-cyan-500 text-slate-950 font-bold":"text-slate-400 hover:text-white"}`,children:"Append Tail"}),e.jsx("button",{type:"button",onClick:()=>B("prepend"),className:`px-2.5 py-1 rounded-md transition-all ${N==="prepend"?"bg-emerald-500 text-slate-950 font-bold":"text-slate-400 hover:text-white"}`,children:"Prepend Head O(1)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("button",{type:"button",onClick:W,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert / Update Key"]}),e.jsxs("button",{type:"button",onClick:q,className:"px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-sky-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Search Key"]}),e.jsxs("button",{type:"button",onClick:G,className:"px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-700/70 font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5",children:[e.jsx("span",{children:"🗑️"})," Delete & free()"]}),e.jsx("span",{className:"h-5 w-px bg-slate-800 mx-1 hidden sm:inline-block"}),e.jsx("button",{type:"button",onClick:K,className:"px-3 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/70 text-amber-300 border border-amber-700/50 text-xs font-mono transition-all",children:"⚡ Collide Bucket[3] (10,17,24,31)"}),e.jsx("button",{type:"button",onClick:V,className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-mono transition-all",children:"➖ Test Negative Key (-4)"}),e.jsx("button",{type:"button",onClick:Y,className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 text-xs font-mono transition-all",children:"🧹 ht_destroy()"}),e.jsx("button",{type:"button",onClick:X,className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs font-mono transition-all",children:"Reset"})]})]}),e.jsxs("div",{className:"space-y-2.5",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400 uppercase tracking-wider px-1",children:[e.jsx("span",{children:"Dynamic Bucket Array: Node *buckets[0..6]"}),e.jsx("span",{children:"Linked List Collision Chains (Heap Nodes)"})]}),e.jsx("div",{className:"space-y-2",children:l.map((t,n)=>{const s=F===n,a=t.length,r=a===0?"bg-slate-900 border-slate-800 text-slate-500":a===1?"bg-emerald-950/70 border-emerald-700/50 text-emerald-300":a===2?"bg-sky-950/70 border-sky-700/50 text-sky-300":"bg-amber-950/80 border-amber-600/60 text-amber-300";return e.jsxs("div",{className:`flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${s?"bg-slate-950 border-cyan-500/70 shadow-lg shadow-cyan-950/40":"bg-slate-950/70 border-slate-800/80 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between sm:justify-start gap-2.5 min-w-[205px] shrink-0",children:[e.jsxs("div",{className:`px-3 py-2 rounded-lg border font-mono text-xs flex items-center gap-2 ${s?"bg-cyan-950/80 border-cyan-400 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{className:"font-bold",children:["buckets[",n,"]"]}),e.jsx("span",{className:"text-[10px] text-slate-400",children:t.length>0?t[0].addr:"0x0"})]}),e.jsxs("span",{className:`px-2 py-1 rounded-md border font-mono text-[11px] font-semibold ${r}`,children:["len=",a]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 flex-1",children:[e.jsx("span",{className:"text-cyan-500 font-bold select-none",children:"→"}),t.map((o,i)=>{const x=s&&$===o.key,w=x&&S==="hit"?"border-emerald-400 bg-emerald-950/60 ring-2 ring-emerald-400/50 scale-[1.03]":x&&S==="insert"?"border-cyan-400 bg-cyan-950/70 ring-2 ring-cyan-400/50 scale-[1.03]":"border-slate-700 bg-slate-900 hover:border-slate-600";return e.jsxs(Z.Fragment,{children:[e.jsxs("div",{className:`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-200 ${w}`,children:[e.jsxs("div",{className:"flex flex-col font-mono leading-tight",children:[e.jsxs("span",{className:"text-[9px] text-slate-400",children:[o.addr," · node[",i,"]"]}),e.jsxs("span",{className:"text-xs sm:text-sm font-bold text-white",children:["key:"," ",e.jsx("span",{className:"text-cyan-300",children:o.key}),e.jsx("span",{className:"text-slate-500 mx-1",children:"|"}),"val:"," ",e.jsx("span",{className:"text-emerald-300",children:o.value})]})]}),e.jsxs("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-sky-300",children:["next:"," ",i+1<t.length?t[i+1].addr:"NULL"]})]}),e.jsx("span",{className:"text-cyan-500/80 font-bold select-none",children:"→"})]},`${n}-${o.key}`)}),e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-rose-400 font-semibold",children:"NULL"})]})]},n)})})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-300 font-semibold",children:"📊 Bucket Chain-Length Inspector (Distribution Balance)"}),e.jsxs("span",{className:"text-slate-400",children:["Empty Buckets: ",e.jsxs("strong",{className:"text-white",children:[b.emptyBuckets,"/7"]})," · Target α ≤ 0.75 before rehashing"]})]}),e.jsx("div",{className:"grid grid-cols-7 gap-2 pt-1",children:b.lengths.map((t,n)=>e.jsxs("div",{className:"flex flex-col items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-lg p-2",children:[e.jsx("div",{className:"w-full h-14 flex items-end justify-center",children:e.jsx("div",{className:`w-full max-w-[28px] rounded-t transition-all duration-300 ${t===0?"bg-slate-800 h-1":t===1?"bg-emerald-500/80":t===2?"bg-sky-500/80":"bg-amber-500/90"}`,style:{height:t===0?"4px":`${Math.min(100,Math.round(t/Math.max(b.maxChain,4)*100))}%`}})}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-300 font-bold",children:["[",n,"]: ",t]})]},n))})]}),e.jsxs("div",{className:`border rounded-xl p-3.5 font-mono text-xs flex items-center gap-2.5 ${S==="miss"?"bg-rose-950/30 border-rose-800/60 text-rose-300":S==="delete"?"bg-amber-950/30 border-amber-800/60 text-amber-300":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{className:"text-base",children:"💻"}),e.jsx("span",{className:"leading-relaxed",children:D})]})]})}),e.jsxs("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Under the Hood: C Memory Architecture & Pointer Mechanics"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Dynamic Bucket Array & Struct Padding"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("code",{className:"font-mono text-cyan-300",children:"HashTable"})," stores a heap pointer"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"Node **buckets"})," allocated via"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"calloc(M, sizeof(*ht->buckets))"}),". Every slot holds an 8-byte pointer (64-bit) initialized to"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"NULL"}),", so empty buckets cost only 1 pointer instead of a full struct."]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"struct Node { int key; int value; struct Node *next; };"}),e.jsx("div",{children:"Offset 0..3 (4B): key | Offset 4..7 (4B): value"}),e.jsx("div",{children:"Offset 8..15 (8B): next → Total 16B on 64-bit (0B padding!)"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Collision Chaining & Duplicate Guard"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Before allocating a new node, ",e.jsx("code",{className:"font-mono",children:"ht_insert()"})," walks"," ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"})," to check whether"," ",e.jsx("code",{className:"font-mono",children:"key"})," already exists. If found, it updates"," ",e.jsx("code",{className:"font-mono",children:"curr->value"})," in-place. Otherwise it allocates"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"malloc(sizeof(*new_node))"})," and prepends at head in ",e.jsx("code",{className:"font-mono",children:"O(1)"})," pointer steps."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Line 1: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"new_node->next = ht->buckets[idx];"})]}),e.jsxs("li",{children:["Line 2: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"ht->buckets[idx] = new_node;"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Tombstone-Free Deletion & Unlinking"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Unlike Open Addressing (which relies on Tombstone markers to avoid breaking linear probe chains), Separate Chaining unlinks and frees the target node immediately because each bucket's chain is self-contained."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Head node (",e.jsx("code",{className:"font-mono",children:"prev == NULL"}),"):"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"ht->buckets[idx] = curr->next"})]}),e.jsxs("li",{children:["Middle or tail (",e.jsx("code",{className:"font-mono",children:"prev != NULL"}),"):"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"prev->next = curr->next"})]}),e.jsxs("li",{children:["Reclaim memory immediately via ",e.jsx("code",{className:"font-mono",children:"free(curr)"})," and decrement"," ",e.jsx("code",{className:"font-mono",children:"ht->count"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Deterministic Bottom-Up Cleanup"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["C has no garbage collector. Calling ",e.jsx("code",{className:"font-mono",children:"free(ht)"})," ","alone leaks the bucket array and every chained ",e.jsx("code",{className:"font-mono",children:"Node"}),". Always destroy from the innermost heap allocations outward, passing"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"HashTable **ht_ref"})," so the caller's pointer is set to ",e.jsx("code",{className:"font-mono",children:"NULL"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Step 1: Free every node in every bucket (saving ",e.jsx("code",{className:"font-mono",children:"curr->next"})," first)."]}),e.jsxs("li",{children:["Step 2: ",e.jsx("code",{className:"font-mono",children:"free(ht->buckets)"}),", then ",e.jsx("code",{className:"font-mono",children:"free(ht)"}),"."]}),e.jsxs("li",{children:["Step 3: ",e.jsx("code",{className:"font-mono",children:"*ht_ref = NULL"})," to block Use-After-Free."]})]})]})]})]}),e.jsxs("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-5",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Corner Cases & 5 Classic Separate Chaining Bugs in C"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:"Inspect the exact code patterns that trigger SIGSEGV, infinite loops, and Valgrind leaks"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"use_after_free",label:"1. Use-After-Free in Destroy"},{id:"self_loop",label:"2. Swapped Head Insert"},{id:"negative_mod",label:"3. Negative Key Modulo"},{id:"malloc_buckets",label:"4. Uninitialized Buckets"},{id:"partial_oom",label:"5. Partial OOM Leak"}].map(t=>e.jsx("button",{type:"button",onClick:()=>P(t.id),className:`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${v===t.id?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-950":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:t.label},t.id))}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[v==="use_after_free"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 1: Reading ",e.jsx("code",{className:"font-mono",children:"curr->next"})," After"," ",e.jsx("code",{className:"font-mono",children:"free(curr)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Use-After-Free"}),e.jsx("p",{className:"text-slate-400",children:"while (curr != NULL) {"}),e.jsx("p",{className:"pl-4 text-rose-400",children:"free(curr);"}),e.jsx("p",{className:"pl-4 text-rose-400",children:"curr = curr->next; // Reads freed memory!"}),e.jsx("p",{className:"text-slate-400",children:"}"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Cache Next Pointer First"}),e.jsx("p",{className:"text-slate-400",children:"while (curr != NULL) {"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"Node *next = curr->next;"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"free(curr);"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"curr = next;"}),e.jsx("p",{className:"text-slate-400",children:"}"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Once ",e.jsx("code",{className:"font-mono text-rose-300",children:"free(curr)"})," runs, the heap allocator may immediately overwrite the chunk's first bytes with free-list metadata. Caching ",e.jsx("code",{className:"font-mono text-emerald-300",children:"curr->next"})," ","before freeing guarantees deterministic traversal."]})]}),v==="self_loop"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-rose-400",children:"Trap 2: Reversed Pointer Assignment During Head Insertion"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Self-Loop & Chain Leak"}),e.jsx("p",{className:"text-rose-400",children:"ht->buckets[idx] = new_node;"}),e.jsx("p",{className:"text-rose-400",children:"new_node->next = ht->buckets[idx];"}),e.jsx("p",{className:"text-slate-500",children:"// new_node->next == new_node forever!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Link Before Reassigning Head"}),e.jsx("p",{className:"text-emerald-400",children:"new_node->next = ht->buckets[idx];"}),e.jsx("p",{className:"text-emerald-400",children:"ht->buckets[idx] = new_node;"}),e.jsx("p",{className:"text-slate-500",children:"// Old chain safely preserved downstream"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Overwriting ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"})," first drops the only pointer to the existing chain (memory leak) and wires"," ",e.jsx("code",{className:"font-mono",children:"new_node"})," to itself (infinite loop on search)."]})]}),v==="negative_mod"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 3: Negative Array Index from Signed ",e.jsx("code",{className:"font-mono",children:"key % M"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Out-of-Bounds Negative Index"}),e.jsx("p",{className:"text-rose-400",children:"int idx = key % capacity;"}),e.jsx("p",{className:"text-slate-500",children:"// For key = -4, idx == -4 -> buckets[-4]!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Normalize Remainder"}),e.jsx("p",{className:"text-emerald-400",children:"int idx = key % capacity;"}),e.jsx("p",{className:"text-emerald-400",children:"if (idx < 0) idx += capacity;"}),e.jsx("p",{className:"text-slate-500",children:"// -4 + 7 == 3 -> valid index [0..6]"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In C99/C11, integer division truncates toward zero, so"," ",e.jsx("code",{className:"font-mono",children:"%"})," preserves the dividend's negative sign. Adding ",e.jsx("code",{className:"font-mono",children:"capacity"})," when"," ",e.jsx("code",{className:"font-mono",children:"idx < 0"})," keeps every bucket index within"," ",e.jsx("code",{className:"font-mono",children:"[0, capacity - 1]"}),"."]})]}),v==="malloc_buckets"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 4: Allocating Bucket Pointers with ",e.jsx("code",{className:"font-mono",children:"malloc()"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Uninitialized Wild Pointers"}),e.jsx("p",{className:"text-rose-400",children:"ht->buckets = malloc(M * sizeof(Node *));"}),e.jsx("p",{className:"text-slate-500",children:"// Empty slots hold garbage addresses!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Zero-Initialize with calloc()"}),e.jsx("p",{className:"text-emerald-400",children:"ht->buckets = calloc(M, sizeof(*ht->buckets));"}),e.jsx("p",{className:"text-slate-500",children:"// Every bucket head is guaranteed NULL (0x0)"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["An uninitialized bucket pointer looks non-NULL to"," ",e.jsx("code",{className:"font-mono",children:"while (curr != NULL)"}),", immediately dereferencing garbage memory and crashing with ",e.jsx("code",{className:"font-mono",children:"SIGSEGV"}),"."]})]}),v==="partial_oom"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 5: Leaking ",e.jsx("code",{className:"font-mono",children:"ht"})," When"," ",e.jsx("code",{className:"font-mono",children:"calloc(buckets)"})," Fails"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Leaks HashTable Header on OOM"}),e.jsx("p",{className:"text-slate-400",children:"HashTable *ht = malloc(sizeof(*ht));"}),e.jsx("p",{className:"text-slate-400",children:"ht->buckets = calloc(M, sizeof(*ht->buckets));"}),e.jsx("p",{className:"text-rose-400",children:"if (!ht->buckets) return NULL; // ht leaked!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Unwind Prior Allocation"}),e.jsx("p",{className:"text-slate-400",children:"if (!ht->buckets) {"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"free(ht);"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"return NULL;"}),e.jsx("p",{className:"text-slate-400",children:"}"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Whenever a constructor performs two sequential heap allocations, failure in the second allocation must free the first allocation before returning"," ",e.jsx("code",{className:"font-mono",children:"NULL"}),"."]})]})]})]}),e.jsxs("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-5",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📈"})," Asymptotic Complexity & Load Factor Summary"]}),e.jsx("div",{className:"overflow-x-auto bg-slate-900/80 border border-slate-800 rounded-2xl",children:e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 bg-slate-950/70 text-cyan-300 font-mono",children:[e.jsx("th",{className:"p-4",children:"Operation"}),e.jsx("th",{className:"p-4",children:"Average Case (SUHA)"}),e.jsx("th",{className:"p-4",children:"Worst Case (All Collide)"}),e.jsx("th",{className:"p-4",children:"Auxiliary Space"}),e.jsx("th",{className:"p-4",children:"Notes"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/80 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_create(M)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Zero-initializes M bucket pointers via calloc"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_insert(k, v)"}),e.jsx("td",{className:"p-4 font-mono text-emerald-300",children:"O(1 + α) ≈ O(1)"}),e.jsx("td",{className:"p-4 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1) per node"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Duplicate check scans bucket chain; head prepend is O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_search(k)"}),e.jsx("td",{className:"p-4 font-mono text-emerald-300",children:"O(1 + α) ≈ O(1)"}),e.jsx("td",{className:"p-4 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Pointer chasing across scattered heap nodes can miss L1 cache"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_delete(k)"}),e.jsx("td",{className:"p-4 font-mono text-emerald-300",children:"O(1 + α) ≈ O(1)"}),e.jsx("td",{className:"p-4 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Relinks pointers & calls free(); no tombstones needed"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_destroy(&ht)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M + n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M + n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Visits all M buckets and frees all n heap nodes + header"})]})]})]})}),e.jsxs("div",{className:"bg-slate-900/70 border border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-slate-300 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("span",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Total Space Complexity:"})," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(M + n)"})," — M bucket pointers (8B each on 64-bit) plus n heap nodes (16B each on 64-bit)."]}),e.jsx("span",{className:"font-mono text-amber-300",children:"Load Factor α = n / M (can exceed 1.0; rehash when α > 0.75)"})]})]}),e.jsxs("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:"Dynamic bucket array (M = 7), negative-safe modulo, O(1) head chaining, safe delete, and zero-leak cleanup"})]}),e.jsx(ne,{code:z,initialCode:z,title:"separate_chaining_demo.c"})]}),e.jsx("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{questions:se})}),e.jsx("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(te,{content:ae,title:"DSA Topic Note: Separate Chaining Mechanics (Dynamic Bucket Array, Collision Chaining & Memory Cleanup)"})}),e.jsx("section",{ref:u,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Q,{topicName:"Separate Chaining Mechanics in C"})})]})]})}export{xe as default};
