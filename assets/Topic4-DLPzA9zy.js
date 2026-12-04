import{b as g,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as W}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as q}from"./FAQTemplate-16IfroqC.js";import{P as K}from"./PlainTextPrint-C6NaUtnE.js";import{E as G}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const Q=[{id:1,question:"Why does setting a deleted slot directly to EMPTY break lookup correctness in a linear-probing hash table?",options:["Search stops as soon as it sees EMPTY, prematurely terminating the probe chain before reaching colliding keys stored further down","EMPTY slots automatically trigger a full table memory reallocation","The hash function returns a different modulo value after deletion","Linear probing only works when the table is 100% full"],answer:"Search stops as soon as it sees EMPTY, prematurely terminating the probe chain before reaching colliding keys stored further down",explanation:"In linear probing, a key pushed past its home index due to a collision relies on every earlier slot in its probe chain remaining non-EMPTY. Wiping a slot to EMPTY severs that chain and causes false-negative lookups."},{id:2,question:"Suppose M = 8, h(k) = k % 8. We insert 10 (slot 2) and then 18 (collides at slot 2, placed at slot 3). If key 10 is naively deleted by marking slot 2 as EMPTY, what happens on search(18)?",options:["It probes slot 2, sees EMPTY, and falsely returns NOT FOUND even though 18 is still at slot 3","It jumps directly to slot 3 and finds 18 in 1 probe","It overwrites slot 3 with 10","It enters an infinite loop at slot 2"],answer:"It probes slot 2, sees EMPTY, and falsely returns NOT FOUND even though 18 is still at slot 3",explanation:"Search(18) hashes to 18 % 8 = 2. Seeing EMPTY at slot 2 signals that no collision chain ever passed through slot 2, so the search stops and misses 18 sitting at slot 3."},{id:3,question:"What are the three distinct slot states required by the Tombstone Deletion Pattern in open addressing?",options:["EMPTY (never used), OCCUPIED (active entry), and DELETED / TOMBSTONE (previously occupied, now deleted)","READ, WRITE, and EXECUTE","HEAD, TAIL, and NULL","LOCKED, UNLOCKED, and SHARED"],answer:"EMPTY (never used), OCCUPIED (active entry), and DELETED / TOMBSTONE (previously occupied, now deleted)",explanation:"Separating 'never used' (EMPTY) from 'used then removed' (DELETED/TOMBSTONE) allows search to stop at EMPTY while continuing past DELETED slots."},{id:4,question:"During a lookup (search) operation in a linear-probing table with tombstones, what should the algorithm do when it encounters a TOMBSTONE (SLOT_DELETED) slot?",options:["Treat it as a bridge and keep probing to the next slot in the probe sequence","Stop immediately and return NOT FOUND","Convert the TOMBSTONE back to EMPTY immediately","Reset the probe counter back to index 0"],answer:"Treat it as a bridge and keep probing to the next slot in the probe sequence",explanation:"A tombstone means another key may have collided at this slot earlier and been placed further down the probe sequence, so search must continue probing past it."},{id:5,question:"During a delete(key) operation using tombstones, what happens if the probe sequence encounters an existing TOMBSTONE before finding the target key?",options:["It skips over the existing TOMBSTONE and continues probing until it finds the key or hits EMPTY","It deletes the TOMBSTONE again and returns true","It stops immediately and reports key not found","It shifts the entire array one index to the left"],answer:"It skips over the existing TOMBSTONE and continues probing until it finds the key or hits EMPTY",explanation:"Delete begins with the exact same lookup rule as search: it must step past OCCUPIED non-matches and TOMBSTONE slots until it either finds the target key or reaches EMPTY."},{id:6,question:"Why is it a critical bug for insert(key, val) to stop and write immediately at the first TOMBSTONE slot it encounters without probing further?",options:["The same key might already exist further down the probe chain, which would create duplicate copies of the key in the table","Tombstone slots are read-only in C memory","Writing to a tombstone slot always causes integer overflow","It deletes the next OCCUPIED slot automatically"],answer:"The same key might already exist further down the probe chain, which would create duplicate copies of the key in the table",explanation:"If key 18 sits at slot 3 and slot 2 is a tombstone, inserting 18 again must update slot 3 rather than placing a second copy of 18 into slot 2. Insert must remember the first tombstone and continue probing until EMPTY (or key match)."},{id:7,question:"What is the correct insertion algorithm when a TOMBSTONE is encountered before an EMPTY slot?",options:["Record the index of the first TOMBSTONE seen, keep probing until key match (update) or EMPTY, then insert into that first TOMBSTONE if key was not found","Ignore all tombstones and always insert into the EMPTY slot","Record the last TOMBSTONE seen and stop as soon as two tombstones are passed","Rehash the table on every single insertion"],answer:"Record the index of the first TOMBSTONE seen, keep probing until key match (update) or EMPTY, then insert into that first TOMBSTONE if key was not found",explanation:"Tracking the first tombstone lets you place a genuinely new key as close to its home slot as possible while still verifying no duplicate exists further down the chain."},{id:8,question:"When a new key is inserted into a TOMBSTONE slot, how must the table counters be updated?",options:["Increment live size by 1 and decrement tombstone count by 1","Increment both live size and tombstone count by 1","Keep both counters unchanged","Decrement live size by 1 and set capacity to 0"],answer:"Increment live size by 1 and decrement tombstone count by 1",explanation:"Reusing a TOMBSTONE converts a deleted slot into an OCCUPIED slot, so tombstones decreases by 1 and active size increases by 1."},{id:9,question:"What is 'tombstone pollution' (or tombstone accumulation) in an open-addressed hash table?",options:["Repeated insertions and deletions leave many SLOT_DELETED markers that lengthen probe chains even when the number of live keys is small","Heap memory leaks caused by calling malloc without free","Compiler warnings from unused enum constants","Hash collisions caused by prime table capacities"],answer:"Repeated insertions and deletions leave many SLOT_DELETED markers that lengthen probe chains even when the number of live keys is small",explanation:"Because searches must probe past tombstones, a table with 15% live keys and 70% tombstones behaves almost as slowly as an 85%-full table."},{id:10,question:"Which load-factor metric accurately reflects probe length and should trigger rehashing in a tombstone-based hash table?",options:["Effective load factor (size + tombstones) / capacity","Live-only load factor size / capacity","Tombstone-only ratio tombstones / size","Capacity divided by sizeof(int)"],answer:"Effective load factor (size + tombstones) / capacity",explanation:"Both OCCUPIED and DELETED slots force probes to keep moving. Measuring (size + tombstones) / capacity ensures rehashing happens before probe lengths degrade."},{id:11,question:"What happens if every EMPTY slot in a hash table gets replaced by OCCUPIED or TOMBSTONE slots and a search loop only terminates on SLOT_EMPTY?",options:["An unsuccessful search loops infinitely around the table unless bounded by at most capacity steps","The CPU automatically breaks out of the while loop","Search finishes in O(1) time by jumping to index -1","The operating system clears the tombstones automatically"],answer:"An unsuccessful search loops infinitely around the table unless bounded by at most capacity steps",explanation:"If zero EMPTY slots remain, a `while (slot != EMPTY)` loop has no stopping condition when a key is absent. Always bound probing with `for (step = 0; step < capacity; step++)`."},{id:12,question:"If (size + tombstones) / capacity exceeds the 0.70 threshold purely because tombstones accumulated while live size is still small (e.g., size < capacity / 2), what is the smartest rehash capacity choice?",options:["Rehash into a fresh table of the same capacity (no doubling needed) to purge all tombstones","Shrink the capacity to 1 slot","Leave the tombstones in place and disable insertions","Convert the table into a binary search tree"],answer:"Rehash into a fresh table of the same capacity (no doubling needed) to purge all tombstones",explanation:"Rehashing only live OCCUPIED entries into a fresh table of the same size resets tombstones to 0 without wasting extra RAM on unnecessary capacity doubling."},{id:13,question:"What happens to TOMBSTONE slots during a full table rehash?",options:["They are skipped and discarded; only OCCUPIED entries are re-inserted into a clean table of EMPTY slots","They are copied into the new table at the same indices","They are converted into OCCUPIED entries with key 0","They are moved to a separate linked list"],answer:"They are skipped and discarded; only OCCUPIED entries are re-inserted into a clean table of EMPTY slots",explanation:"Rehashing rebuilds probe chains from scratch using only live keys, which cleanly purges all tombstones and restores short lookup chains."},{id:14,question:"Why is an explicit `SlotState` enum (`SLOT_EMPTY`, `SLOT_OCCUPIED`, `SLOT_DELETED`) generally safer in C than sentinel key values like `-1` and `-2`?",options:["An explicit enum allows every possible integer—including 0, -1, and -2—to be stored as a valid user key without collisions","Enums execute arithmetic twice as fast as integers","Sentinel values cannot be compared with == in C","Enums eliminate the need to allocate an array"],answer:"An explicit enum allows every possible integer—including 0, -1, and -2—to be stored as a valid user key without collisions",explanation:"Using magic sentinel keys fails whenever valid application data happens to equal -1 or -2. An explicit state field keeps the entire key domain intact."},{id:15,question:"In C, why should hash index calculation for signed `int` keys normalize negative remainders using `((key % M) + M) % M` (or `if (r < 0) r += M`)?",options:["Because C's `%` operator can return a negative remainder for negative keys, which would cause an out-of-bounds array index","Because C forbids applying `%` to prime capacities","Because adding M converts linear probing into quadratic probing","Because negative keys always hash to tombstones"],answer:"Because C's `%` operator can return a negative remainder for negative keys, which would cause an out-of-bounds array index",explanation:"In C99/C11, `-10 % 8` evaluates to `-2`. Indexing `slots[-2]` is undefined behavior (buffer underflow); adding `M` normalizes it to valid index `6`."},{id:16,question:"Does the Tombstone Deletion Pattern also work for Quadratic Probing and Double Hashing, or only Linear Probing?",options:["It works uniformly for Linear Probing, Quadratic Probing, and Double Hashing","It works only for Linear Probing because Quadratic Probing never collides","It works only for Separate Chaining linked lists","It fails on Double Hashing unless M is a power of 2"],answer:"It works uniformly for Linear Probing, Quadratic Probing, and Double Hashing",explanation:"Any open-addressing probe sequence `h(k, i)` relies on non-EMPTY markers to preserve downstream probe paths, making tombstones a universal open-addressing deletion technique."},{id:17,question:"What is the main alternative to Tombstone deletion in Linear Probing that avoids leaving any deleted markers behind?",options:["Backward-Shift Deletion, which shifts subsequent displaced keys backward into the vacated slot when valid","Forward-Shift Deletion, which moves keys toward the end of RAM","Lazy Garbage Collection via signal handlers","Converting the array into a doubly linked list on every delete"],answer:"Backward-Shift Deletion, which shifts subsequent displaced keys backward into the vacated slot when valid",explanation:"Backward-shift deletion closes the hole immediately by shifting displaced keys that can legally move backward, avoiding tombstones—but it is specific to linear probing and does not generalize easily to double hashing."},{id:18,question:"In a table of size M = 8, keys 2, 10, 18 all have h(k) = 2 and sit at slots 2, 3, 4. Key 10 (slot 3) is deleted with a TOMBSTONE. How many probes does search(18) take?",options:["3 probes (slot 2 -> slot 3 TOMBSTONE -> slot 4 FOUND)","1 probe (slot 4 directly)","2 probes (slot 2 -> stops at slot 3)","8 probes (full scan)"],answer:"3 probes (slot 2 -> slot 3 TOMBSTONE -> slot 4 FOUND)",explanation:"Search(18) starts at h(18) = 2 (sees key 2), probes slot 3 (sees TOMBSTONE, continues), and checks slot 4 where it finds 18 on the 3rd probe."},{id:19,question:"How does Separate Chaining handle deletion compared to Open Addressing?",options:["Separate Chaining simply unlinks and frees the node from the bucket's linked list without needing tombstones","Separate Chaining requires two tombstones per deleted node","Separate Chaining forbids deletion completely","Separate Chaining must rehash the entire table on every delete"],answer:"Separate Chaining simply unlinks and frees the node from the bucket's linked list without needing tombstones",explanation:"In Separate Chaining, colliding keys share an explicit linked list rather than borrowing neighboring array slots, so unlinking one node never breaks access to later nodes."},{id:20,question:"In `ht_destroy(HashTable **ht_ref)`, why should `ht->slots` be freed BEFORE freeing `ht` itself?",options:["Freeing `ht` first would make `ht->slots` a use-after-free read or leak the slots array pointer","The C compiler refuses to free structs containing pointers","`free(ht)` automatically frees every nested heap pointer recursively","Freeing `slots` first compacts the CPU cache"],answer:"Freeing `ht` first would make `ht->slots` a use-after-free read or leak the slots array pointer",explanation:"C's `free()` is shallow—it only releases the struct block, not heap arrays pointed to inside it. Always free inner owned buffers (`ht->slots`) before freeing the outer struct (`ht`)."},{id:21,question:"If a hash table uses linear probing with effective load factor alpha_eff = (n + t) / M kept strictly below 0.70, what is the expected average-case time complexity of delete(k)?",options:["O(1) expected time","O(M log M) expected time","O(M^2) expected time","O(2^M) expected time"],answer:"O(1) expected time",explanation:"With bounded effective load factor below 0.70, expected probe chain length is a small constant (~2.5-3.3 probes), giving O(1) expected time for search, insert, and tombstone delete."},{id:22,question:"What happens in the C `ht_insert` function if a key already exists in the table at slot 5 and a TOMBSTONE sits at slot 2 along the same probe path?",options:["It updates the value at slot 5 in-place and leaves the TOMBSTONE at slot 2 untouched","It deletes slot 5 and moves the key to slot 2","It writes a duplicate copy into slot 2 and keeps slot 5","It returns false because a tombstone was seen"],answer:"It updates the value at slot 5 in-place and leaves the TOMBSTONE at slot 2 untouched",explanation:"Updating an existing key in-place preserves key uniqueness and avoids extra slot mutations."},{id:23,question:"Suppose `ht_rehash` allocates `new_slots` with `malloc` and `malloc` returns `NULL`. What must `ht_rehash` do to keep the hash table safe?",options:["Return `false` immediately without freeing `old_slots` or overwriting `ht->slots`, preserving existing data","Free `old_slots` anyway and set `ht->slots = NULL`","Continue writing entries into address 0x0","Increment `ht->capacity` without allocating memory"],answer:"Return `false` immediately without freeing `old_slots` or overwriting `ht->slots`, preserving existing data",explanation:"Checking allocation success before mutating `ht->slots` guarantees strong exception-style safety in C: no data loss and no NULL dereference on out-of-memory."},{id:24,question:"Why does Open Addressing with Tombstones still outperform Separate Chaining on modern CPUs for read-heavy workloads when tombstones are periodically purged?",options:["Linear probing scans contiguous array slots inside a single 64-byte CPU cache line, avoiding pointer-chasing cache misses","Open Addressing never experiences any hash collisions","Separate Chaining cannot store integer keys","Tombstones compress memory by 90%"],answer:"Linear probing scans contiguous array slots inside a single 64-byte CPU cache line, avoiding pointer-chasing cache misses",explanation:"Contiguous `HashSlot` arrays enjoy hardware spatial locality: probing slots 2, 3, and 4 often hits the exact same L1 cache line already fetched from RAM."},{id:25,question:"During a `search` operation, when can you safely conclude that a key is definitely NOT in the hash table?",options:["The first time the probe sequence encounters a SLOT_EMPTY slot (or after probing all M slots without finding it)","The first time the probe sequence encounters a SLOT_DELETED tombstone","Whenever the key's home slot holds a different OCCUPIED key","Only after rehashing the entire table"],answer:"The first time the probe sequence encounters a SLOT_EMPTY slot (or after probing all M slots without finding it)",explanation:"Because inserts never skip over a SLOT_EMPTY slot, hitting SLOT_EMPTY proves the key could never have been placed further down the probe chain."}],V=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Segment 2 · Module: Hash Tables, Collision Resolution & Hash Functions\r
Topic 4: Tombstone Deletion Pattern\r
         Preserving Linear Probe Lookup Chains While Marking Deleted Slots\r
Educator: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. WHY NAIVE DELETION BREAKS OPEN ADDRESSING\r
--------------------------------------------------------------------------------\r
In Open Addressing (Linear Probing, Quadratic Probing, Double Hashing), all keys\r
live directly inside one flat array of size M. When two keys collide at home\r
index h(k), the later key is placed in the next available probe slot:\r
\r
  Example (M = 8, h(k) = k % 8):\r
    1. Insert 10 -> h(10) = 2 -> placed at Slot [2]\r
    2. Insert 18 -> h(18) = 2 (collision!) -> probes to Slot [3]\r
    3. Insert 26 -> h(26) = 2 (collision!) -> probes past [2],[3] to Slot [4]\r
\r
  Table:\r
    [0] EMPTY | [1] EMPTY | [2] OCC:10 | [3] OCC:18 | [4] OCC:26 | [5..7] EMPTY\r
\r
  NOW DELETE KEY 10 (NAIVE BUG):\r
    If delete(10) simply sets Slot [2] back to EMPTY:\r
      [2] EMPTY | [3] OCC:18 | [4] OCC:26\r
\r
    Then search(18) computes h(18) = 2, checks Slot [2], sees EMPTY, and\r
    STOPS IMMEDIATELY -> returns "NOT FOUND" even though 18 is at Slot [3]!\r
    Every key pushed past Slot [2] becomes an invisible "ghost" (false negative).\r
\r
\r
2. THE THREE-STATE SLOT MACHINE (TOMBSTONE PATTERN)\r
--------------------------------------------------------------------------------\r
To preserve probe chains without shifting elements, every slot must carry one\r
of THREE distinct states instead of a boolean occupied/free flag:\r
\r
  State Enum (C):\r
    typedef enum {\r
        SLOT_EMPTY    = 0,  /* Never occupied since last rehash */\r
        SLOT_OCCUPIED = 1,  /* Holds an active (key, value) pair */\r
        SLOT_DELETED  = 2   /* TOMBSTONE: occupied earlier, now deleted */\r
    } SlotState;\r
\r
  Behavior Table Across Operations:\r
  +---------------+------------------------+------------------------+------------------------+\r
  | Slot State    | SEARCH(k)              | DELETE(k)              | INSERT(k, v)           |\r
  +---------------+------------------------+------------------------+------------------------+\r
  | SLOT_EMPTY    | STOP -> Not Found      | STOP -> Not Found      | Insert at first_tomb   |\r
  |               |                        |                        | (or here if none seen) |\r
  +---------------+------------------------+------------------------+------------------------+\r
  | SLOT_OCCUPIED | If key==k: FOUND!      | If key==k: set         | If key==k: update val! |\r
  |               | Else: keep probing     | SLOT_DELETED; size--   | Else: keep probing     |\r
  +---------------+------------------------+------------------------+------------------------+\r
  | SLOT_DELETED  | KEEP PROBING!          | KEEP PROBING!          | Record first_tombstone |\r
  | (TOMBSTONE)   | (Bridge over the gap)  | (Do NOT stop here)     | AND keep probing!      |\r
  +---------------+------------------------+------------------------+------------------------+\r
\r
\r
3. THE DUPLICATE-KEY TRAP ON TOMBSTONE REUSE\r
--------------------------------------------------------------------------------\r
Beginner Mistake:\r
  "When inserting key k, if I hit a SLOT_DELETED tombstone, stop and write k\r
   into the tombstone immediately!"\r
\r
Why That Fails:\r
  Suppose Slot [2] = TOMBSTONE (was 10), Slot [3] = OCCUPIED (18).\r
  Now we call insert(18, new_val):\r
    - If you overwrite Slot [2] immediately, 18 now exists TWICE in the table\r
      (at Slot [2] AND Slot [3]), corrupting uniqueness and size counts!\r
\r
Correct Rule:\r
  1. Remember \`first_tombstone = idx\` the FIRST time you pass a SLOT_DELETED.\r
  2. KEEP PROBING until you either:\r
     a) Find \`slot->key == key\` at a later OCCUPIED slot -> update in-place!\r
     b) Hit \`SLOT_EMPTY\` (or finish all M slots) -> now you know \`key\` is NOT\r
        already in the table. Place \`(key, value)\` into \`first_tombstone\`\r
        (decrementing \`tombstones++\` -> \`tombstones--\`, \`size++\`), or into the\r
        \`SLOT_EMPTY\` slot if no tombstone was passed.\r
\r
\r
4. TOMBSTONE POLLUTION & EFFECTIVE LOAD FACTOR\r
--------------------------------------------------------------------------------\r
Tombstones fix correctness, but they do NOT shrink probe chains:\r
  - Search still walks across every SLOT_DELETED along the chain.\r
  - Worse, after many insertions and deletions, a table with only 10% live\r
    keys can have 70% TOMBSTONES -> almost every lookup scans huge clusters!\r
  - If a table reaches 100% (OCCUPIED + DELETED) with ZERO SLOT_EMPTY left,\r
    an unsuccessful search must probe all M slots (O(M) worst case!).\r
\r
Solution: Track BOTH counts (\`size\` = n, \`tombstones\` = t):\r
  - True Load Factor:       alpha_live      = n / M\r
  - Effective Load Factor:  alpha_effective = (n + t) / M\r
\r
Rehash Trigger Rule:\r
  Rehash whenever \`(n + t) / M >= 0.70\` (even if \`n / M\` is small!).\r
  - If \`n\` is large (say \`n >= M / 2\`), double capacity (\`2 * M\`).\r
  - If \`n\` is small and tombstones caused the trigger, rehash at the SAME\r
    capacity \`M\` (or next prime) simply to purge all \`SLOT_DELETED\` markers!\r
  During rehashing, only \`SLOT_OCCUPIED\` entries are re-inserted into a fresh\r
  table of \`SLOT_EMPTY\` slots, resetting \`tombstones = 0\`.\r
\r
\r
5. SENTINEL VALUES VS EXPLICIT STATE ENUM IN C\r
--------------------------------------------------------------------------------\r
Why avoid magic integer sentinels like \`key == -1\` (EMPTY) and \`key == -2\` (DELETED)?\r
  - Magic sentinels forbid storing legitimate negative keys (-1 or -2).\r
  - An explicit \`SlotState\` enum (\`SLOT_EMPTY\`, \`SLOT_OCCUPIED\`, \`SLOT_DELETED\`)\r
    allows the full 32-bit \`int\` range (including 0, -1, INT_MIN) as valid keys.\r
  - Ordering struct fields \`{ int key; int value; SlotState state; }\` keeps the\r
    slot compact (12 bytes on typical 32/64-bit targets, zero heap pointer chasing).\r
\r
\r
6. ALTERNATIVE: BACKWARD-SHIFT DELETION (NO TOMBSTONES)\r
--------------------------------------------------------------------------------\r
For Linear Probing specifically (not Double Hashing), Robin Hood / Backward-Shift\r
deletion shifts downstream displaced keys backward to close the hole instead of\r
leaving a tombstone.\r
  - Pros: Zero tombstone accumulation; lookup chains stay minimal without rehash.\r
  - Cons: Trickier modular wrap-around arithmetic; does NOT generalize cleanly\r
    to Quadratic Probing or Double Hashing.\r
  - Tombstones work uniformly across Linear Probing, Quadratic Probing, and\r
    Double Hashing!\r
\r
\r
7. COMPLEXITY SUMMARY (OPEN ADDRESSING WITH TOMBSTONES)\r
--------------------------------------------------------------------------------\r
Let alpha_eff = (n + t) / M < 1:\r
\r
  Operation              Average Case (bounded alpha_eff)    Worst Case\r
  ------------------------------------------------------------------------\r
  Search (Hit / Miss)    O(1 / (1 - alpha_eff)) = O(1)       O(M)\r
  Insert (w/ Reuse)      O(1) amortized (w/ rehash)          O(M)\r
  Delete (Tombstone)     O(1 / (1 - alpha_eff)) = O(1)       O(M)\r
  Rehash (Purge)         O(M) when triggered                 O(M)\r
  Auxiliary Space        O(M) contiguous slot array          O(M)\r
\r
\r
8. MEMORY SAFETY CHECKLIST IN C\r
--------------------------------------------------------------------------------\r
[x] Check malloc() return for NULL before initializing slots.\r
[x] Check loop step count \`step < ht->capacity\` so a full-tombstone table\r
    never enters an infinite \`while\` loop when searching for \`SLOT_EMPTY\`!\r
[x] Use \`((key % M) + M) % M\` for negative keys (C \`%\` preserves negative sign).\r
[x] Free \`old_slots\` after copying live entries during \`ht_rehash()\`.\r
[x] Neutralize pointers on teardown: \`free(ht->slots); free(ht); *ht_ref = NULL;\`\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,U=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic: Tombstone Deletion Pattern: Preserving linear probe lookup chains\r
 *        while marking deleted slots\r
 * Module: Hash Tables, Collision Resolution & Hash Functions\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
#include <stddef.h>\r
\r
typedef enum {\r
    SLOT_EMPTY = 0,     /* Never used; terminates search probes immediately */\r
    SLOT_OCCUPIED = 1,  /* Holds an active key-value entry */\r
    SLOT_DELETED = 2    /* Tombstone: key removed, keep probing past it! */\r
} SlotState;\r
\r
typedef struct {\r
    int key;\r
    int value;\r
    SlotState state;\r
} HashSlot;\r
\r
typedef struct {\r
    HashSlot *slots;\r
    size_t capacity;\r
    size_t size;        /* Active OCCUPIED entries (n) */\r
    size_t tombstones;  /* Active DELETED markers (t) */\r
} HashTable;\r
\r
static size_t hash_index(int key, size_t capacity) {\r
    long long m = (long long)capacity;\r
    long long r = (long long)key % m;\r
    if (r < 0) {\r
        r += m;\r
    }\r
    return (size_t)r;\r
}\r
\r
static HashTable *ht_create(size_t capacity) {\r
    size_t i;\r
    HashTable *ht;\r
\r
    if (capacity == 0) {\r
        return NULL;\r
    }\r
\r
    ht = (HashTable *)malloc(sizeof(*ht));\r
    if (!ht) {\r
        return NULL;\r
    }\r
\r
    ht->slots = (HashSlot *)malloc(capacity * sizeof(*ht->slots));\r
    if (!ht->slots) {\r
        free(ht);\r
        return NULL;\r
    }\r
\r
    ht->capacity = capacity;\r
    ht->size = 0;\r
    ht->tombstones = 0;\r
\r
    for (i = 0; i < capacity; i++) {\r
        ht->slots[i].key = 0;\r
        ht->slots[i].value = 0;\r
        ht->slots[i].state = SLOT_EMPTY;\r
    }\r
\r
    return ht;\r
}\r
\r
static void ht_destroy(HashTable **ht_ref) {\r
    if (!ht_ref || !(*ht_ref)) {\r
        return;\r
    }\r
    free((*ht_ref)->slots);\r
    (*ht_ref)->slots = NULL;\r
    free(*ht_ref);\r
    *ht_ref = NULL;\r
}\r
\r
static bool ht_rehash(HashTable *ht, size_t new_capacity);\r
\r
/*\r
 * Insert or update key -> value using Linear Probing + Tombstone Reuse.\r
 * Critical invariant: Even after finding a SLOT_DELETED tombstone, keep probing\r
 * until SLOT_EMPTY (or full cycle) to guarantee the key is not already present\r
 * further down the probe chain!\r
 */\r
static bool ht_insert(HashTable *ht, int key, int value) {\r
    size_t home;\r
    size_t step;\r
    size_t first_tombstone;\r
    bool has_tombstone = false;\r
\r
    if (!ht || ht->capacity == 0) {\r
        return false;\r
    }\r
\r
    /* Rehash when effective load (size + tombstones) / capacity >= 0.70 */\r
    if ((ht->size + ht->tombstones + 1) * 10 >= ht->capacity * 7) {\r
        size_t next_cap = (ht->size * 2 >= ht->capacity) ? (ht->capacity * 2) : ht->capacity;\r
        if (!ht_rehash(ht, next_cap)) {\r
            return false;\r
        }\r
    }\r
\r
    home = hash_index(key, ht->capacity);\r
    first_tombstone = ht->capacity;\r
\r
    for (step = 0; step < ht->capacity; step++) {\r
        size_t idx = (home + step) % ht->capacity;\r
        HashSlot *slot = &ht->slots[idx];\r
\r
        if (slot->state == SLOT_OCCUPIED) {\r
            if (slot->key == key) {\r
                /* Update existing key in-place without creating duplicate */\r
                slot->value = value;\r
                return true;\r
            }\r
        } else if (slot->state == SLOT_DELETED) {\r
            if (!has_tombstone) {\r
                first_tombstone = idx;\r
                has_tombstone = true;\r
            }\r
        } else { /* SLOT_EMPTY */\r
            size_t target = has_tombstone ? first_tombstone : idx;\r
            if (has_tombstone) {\r
                ht->tombstones--;\r
            }\r
            ht->slots[target].key = key;\r
            ht->slots[target].value = value;\r
            ht->slots[target].state = SLOT_OCCUPIED;\r
            ht->size++;\r
            return true;\r
        }\r
    }\r
\r
    /* Table had no SLOT_EMPTY left (only OCCUPIED + DELETED); reuse tombstone if found */\r
    if (has_tombstone) {\r
        ht->tombstones--;\r
        ht->slots[first_tombstone].key = key;\r
        ht->slots[first_tombstone].value = value;\r
        ht->slots[first_tombstone].state = SLOT_OCCUPIED;\r
        ht->size++;\r
        return true;\r
    }\r
\r
    return false;\r
}\r
\r
static bool ht_rehash(HashTable *ht, size_t new_capacity) {\r
    HashSlot *old_slots;\r
    size_t old_capacity;\r
    size_t i;\r
    HashSlot *new_slots;\r
\r
    if (!ht || new_capacity == 0) {\r
        return false;\r
    }\r
\r
    new_slots = (HashSlot *)malloc(new_capacity * sizeof(*new_slots));\r
    if (!new_slots) {\r
        return false;\r
    }\r
\r
    for (i = 0; i < new_capacity; i++) {\r
        new_slots[i].key = 0;\r
        new_slots[i].value = 0;\r
        new_slots[i].state = SLOT_EMPTY;\r
    }\r
\r
    old_slots = ht->slots;\r
    old_capacity = ht->capacity;\r
\r
    ht->slots = new_slots;\r
    ht->capacity = new_capacity;\r
    ht->size = 0;\r
    ht->tombstones = 0;\r
\r
    /* Re-insert only OCCUPIED slots; tombstones are permanently purged! */\r
    for (i = 0; i < old_capacity; i++) {\r
        if (old_slots[i].state == SLOT_OCCUPIED) {\r
            size_t home = hash_index(old_slots[i].key, new_capacity);\r
            size_t step;\r
            for (step = 0; step < new_capacity; step++) {\r
                size_t idx = (home + step) % new_capacity;\r
                if (ht->slots[idx].state == SLOT_EMPTY) {\r
                    ht->slots[idx].key = old_slots[i].key;\r
                    ht->slots[idx].value = old_slots[i].value;\r
                    ht->slots[idx].state = SLOT_OCCUPIED;\r
                    ht->size++;\r
                    break;\r
                }\r
            }\r
        }\r
    }\r
\r
    free(old_slots);\r
    return true;\r
}\r
\r
/*\r
 * Search for key:\r
 * - SLOT_OCCUPIED with matching key -> FOUND\r
 * - SLOT_DELETED (TOMBSTONE) -> KEEP PROBING!\r
 * - SLOT_EMPTY -> STOP immediately (NOT FOUND)\r
 */\r
static bool ht_search(const HashTable *ht, int key, int *out_value, size_t *out_probes) {\r
    size_t home;\r
    size_t step;\r
\r
    if (!ht || ht->capacity == 0) {\r
        return false;\r
    }\r
\r
    home = hash_index(key, ht->capacity);\r
\r
    for (step = 0; step < ht->capacity; step++) {\r
        size_t idx = (home + step) % ht->capacity;\r
        const HashSlot *slot = &ht->slots[idx];\r
\r
        if (slot->state == SLOT_EMPTY) {\r
            if (out_probes) {\r
                *out_probes = step + 1;\r
            }\r
            return false;\r
        }\r
        if (slot->state == SLOT_OCCUPIED && slot->key == key) {\r
            if (out_value) {\r
                *out_value = slot->value;\r
            }\r
            if (out_probes) {\r
                *out_probes = step + 1;\r
            }\r
            return true;\r
        }\r
        /* SLOT_DELETED or non-matching OCCUPIED: continue probing */\r
    }\r
\r
    if (out_probes) {\r
        *out_probes = ht->capacity;\r
    }\r
    return false;\r
}\r
\r
/*\r
 * Delete key using Tombstone marker (SLOT_DELETED) so downstream probe chains\r
 * remain intact.\r
 */\r
static bool ht_delete_tombstone(HashTable *ht, int key) {\r
    size_t home;\r
    size_t step;\r
\r
    if (!ht || ht->capacity == 0) {\r
        return false;\r
    }\r
\r
    home = hash_index(key, ht->capacity);\r
\r
    for (step = 0; step < ht->capacity; step++) {\r
        size_t idx = (home + step) % ht->capacity;\r
        HashSlot *slot = &ht->slots[idx];\r
\r
        if (slot->state == SLOT_EMPTY) {\r
            return false;\r
        }\r
        if (slot->state == SLOT_OCCUPIED && slot->key == key) {\r
            slot->state = SLOT_DELETED;\r
            slot->key = 0;\r
            slot->value = 0;\r
            ht->size--;\r
            ht->tombstones++;\r
            return true;\r
        }\r
    }\r
\r
    return false;\r
}\r
\r
/*\r
 * Deliberately buggy Naive Delete (sets slot to SLOT_EMPTY) to demonstrate\r
 * how wiping a deleted slot severs linear probe chains.\r
 */\r
static bool ht_delete_naive_buggy(HashTable *ht, int key) {\r
    size_t home;\r
    size_t step;\r
\r
    if (!ht || ht->capacity == 0) {\r
        return false;\r
    }\r
\r
    home = hash_index(key, ht->capacity);\r
\r
    for (step = 0; step < ht->capacity; step++) {\r
        size_t idx = (home + step) % ht->capacity;\r
        HashSlot *slot = &ht->slots[idx];\r
\r
        if (slot->state == SLOT_EMPTY) {\r
            return false;\r
        }\r
        if (slot->state == SLOT_OCCUPIED && slot->key == key) {\r
            slot->state = SLOT_EMPTY;\r
            slot->key = 0;\r
            slot->value = 0;\r
            ht->size--;\r
            return true;\r
        }\r
    }\r
\r
    return false;\r
}\r
\r
static void ht_print_table(const HashTable *ht, const char *label) {\r
    size_t i;\r
    printf("--- %s (cap=%zu, size=%zu, tombstones=%zu) ---\\n",\r
           label, ht->capacity, ht->size, ht->tombstones);\r
    for (i = 0; i < ht->capacity; i++) {\r
        const HashSlot *s = &ht->slots[i];\r
        if (s->state == SLOT_EMPTY) {\r
            printf("  [%zu] EMPTY\\n", i);\r
        } else if (s->state == SLOT_DELETED) {\r
            printf("  [%zu] TOMBSTONE (DELETED)\\n", i);\r
        } else {\r
            printf("  [%zu] OCCUPIED  key=%d  val=%d\\n", i, s->key, s->value);\r
        }\r
    }\r
    printf("\\n");\r
}\r
\r
int main(void) {\r
    HashTable *naive_ht;\r
    HashTable *tomb_ht;\r
    int val = 0;\r
    size_t probes = 0;\r
    bool found;\r
\r
    printf("=================================================================\\n");\r
    printf("   CODER & ACCOTAX - TOMBSTONE DELETION PATTERN DEMO (C)         \\n");\r
    printf("   Mentor: Sukanta Hui | Barrackpore Lab                         \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    /* 1. Demonstrate why Naive EMPTY Deletion breaks probe chains */\r
    naive_ht = ht_create(8);\r
    if (!naive_ht) {\r
        fprintf(stderr, "Allocation failed.\\n");\r
        return EXIT_FAILURE;\r
    }\r
\r
    /* 10 % 8 == 2 (slot 2), 18 % 8 == 2 -> probes to slot 3 */\r
    ht_insert(naive_ht, 10, 100);\r
    ht_insert(naive_ht, 18, 180);\r
    ht_print_table(naive_ht, "Phase 1A: Colliding keys 10 & 18 inserted (M=8)");\r
\r
    ht_delete_naive_buggy(naive_ht, 10);\r
    ht_print_table(naive_ht, "Phase 1B: Naive EMPTY delete of key 10 (slot 2)");\r
\r
    found = ht_search(naive_ht, 18, &val, &probes);\r
    printf("Naive Search(18): %s after %zu probe(s) -> %s\\n\\n",\r
           found ? "FOUND" : "NOT FOUND",\r
           probes,\r
           found ? "OK" : "BROKEN CHAIN BUG! (18 is still at slot 3!)");\r
\r
    /* 2. Demonstrate Tombstone Deletion Pattern preserving lookup chain */\r
    tomb_ht = ht_create(8);\r
    if (!tomb_ht) {\r
        ht_destroy(&naive_ht);\r
        fprintf(stderr, "Allocation failed.\\n");\r
        return EXIT_FAILURE;\r
    }\r
\r
    ht_insert(tomb_ht, 10, 100);\r
    ht_insert(tomb_ht, 18, 180);\r
    ht_insert(tomb_ht, 26, 260); /* 26 % 8 == 2 -> probes to slot 4 */\r
    ht_print_table(tomb_ht, "Phase 2A: Keys 10, 18, 26 collide at slot 2");\r
\r
    ht_delete_tombstone(tomb_ht, 10);\r
    ht_print_table(tomb_ht, "Phase 2B: Tombstone delete of key 10 (slot 2 = DELETED)");\r
\r
    found = ht_search(tomb_ht, 18, &val, &probes);\r
    printf("Tombstone Search(18): %s (val=%d) in %zu probe(s)\\n",\r
           found ? "FOUND" : "NOT FOUND", val, probes);\r
\r
    found = ht_search(tomb_ht, 26, &val, &probes);\r
    printf("Tombstone Search(26): %s (val=%d) in %zu probe(s)\\n\\n",\r
           found ? "FOUND" : "NOT FOUND", val, probes);\r
\r
    /* 3. Demonstrate duplicate-safe Tombstone reuse + Rehash cleanup */\r
    printf("Inserting key 18 again with updated value 999 (must NOT duplicate)...\\n");\r
    ht_insert(tomb_ht, 18, 999);\r
    printf("Inserting new key 34 (34 %% 8 == 2 -> reuses Tombstone at slot 2)...\\n");\r
    ht_insert(tomb_ht, 34, 340);\r
    ht_print_table(tomb_ht, "Phase 3A: Tombstone reused by 34, 18 updated in-place");\r
\r
    /* Trigger tombstone pollution & rehash cleanup */\r
    ht_delete_tombstone(tomb_ht, 34);\r
    ht_delete_tombstone(tomb_ht, 26);\r
    ht_insert(tomb_ht, 42, 420);\r
    ht_insert(tomb_ht, 50, 500);\r
    ht_insert(tomb_ht, 58, 580); /* Triggers rehash when (size+tombstones+1)/cap >= 0.7 */\r
    ht_print_table(tomb_ht, "Phase 3B: After rehash cleanup (all tombstones purged)");\r
\r
    ht_destroy(&naive_ht);\r
    ht_destroy(&tomb_ht);\r
    printf("All heap memory freed cleanly (naive_ht=NULL, tomb_ht=NULL).\\n");\r
\r
    return EXIT_SUCCESS;\r
}\r
`,l=8,S=u=>(u%l+l)%l;function A(){return Array.from({length:l},(u,d)=>({index:d,state:"EMPTY",key:null,home:null,wasDeleted:!1}))}function _(){const u=A();return u[2]={index:2,state:"OCCUPIED",key:10,home:2,wasDeleted:!1},u[3]={index:3,state:"OCCUPIED",key:18,home:2,wasDeleted:!1},u}function ae(){const u=g.useRef([]),[d,N]=g.useState(_),[h,P]=g.useState("TOMBSTONE"),[O,v]=g.useState("18"),[w,x]=g.useState([]),[C,k]=g.useState(null),[T,p]=g.useState({type:"info",text:"Slots 2 (key 10) and 3 (key 18) are pre-loaded with a collision at h(k) = k % 8 = 2. Try Step 2: Delete Slot 2!"});g.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(n=>{n.isIntersecting&&n.target.classList.add("is-visible")})},{threshold:.08});return u.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]);const f=t=>{t&&!u.current.includes(t)&&u.current.push(t)},M=(t,s,n)=>{const a=S(s),r=[];let o=-1,c=!1;for(let y=0;y<l;y++){const b=(a+y)%l,m=t[b];if(m.state==="EMPTY"){const i=t.some(E=>E.state==="OCCUPIED"&&E.key===s);c=i,r.push({idx:b,state:"EMPTY",action:i?"Hit EMPTY (wiped deleted slot!) → STOP prematurely! Chain broken!":"Hit EMPTY → STOP (key is not in table).",outcome:i?"broken":"stop"});break}if(m.state==="OCCUPIED"){if(m.key===s){o=b,r.push({idx:b,state:"OCCUPIED",action:`Slot [${b}] holds key ${m.key} == ${s} → FOUND!`,outcome:"found"});break}r.push({idx:b,state:"OCCUPIED",action:`Slot [${b}] holds key ${m.key} ≠ ${s} → keep probing`,outcome:"skip"})}else m.state==="TOMBSTONE"&&r.push({idx:b,state:"TOMBSTONE",action:`Slot [${b}] is TOMBSTONE (DELETED) → bridge across & keep probing!`,outcome:"bridge"})}x(r),k(s),p(o!==-1?{type:"success",text:`[${n}] Search(${s}) starting at h(${s})=${a}: FOUND at Slot [${o}] in ${r.length} probe(s)!`}:c?{type:"error",text:`[${n}] Search(${s}) FAILED at Slot [${r[r.length-1].idx}]! Naive EMPTY severed the probe chain—key ${s} is stranded further down!`}:{type:"warn",text:`[${n}] Search(${s}) starting at h(${s})=${a}: NOT FOUND after ${r.length} probe(s).`})},D=t=>{if(t===h)return;P(t);const s=d.map(n=>n.wasDeleted?t==="NAIVE_EMPTY"&&n.state==="TOMBSTONE"?{...n,state:"EMPTY"}:t==="TOMBSTONE"&&n.state==="EMPTY"?{...n,state:"TOMBSTONE"}:n:n);N(s),C!==null?M(s,C,t==="TOMBSTONE"?"TOMBSTONE Marker":"Naive EMPTY"):(x([]),p({type:t==="TOMBSTONE"?"info":"warn",text:t==="TOMBSTONE"?"Switched to TOMBSTONE Marker mode: deleted slots keep a DELETED marker so lookups continue probing.":"Switched to Naive EMPTY mode: deleted slots become raw EMPTY—watch what happens when you search past a deleted slot!"}))},z=()=>{const t=_();N(t),x([{idx:2,state:"OCCUPIED",action:"Insert 10: h(10) = 10 % 8 = 2 → Slot [2] is EMPTY → placed at [2]",outcome:"found"},{idx:3,state:"OCCUPIED",action:"Insert 18: h(18) = 18 % 8 = 2 → collision at [2] → probed to Slot [3]",outcome:"found"}]),k(null),v("18"),p({type:"info",text:"Step 1 Complete: Inserted 10 (Slot 2) and colliding key 18 (Slot 3). Both share home index h(k) = 2."})},I=t=>{const s=S(t),n=[];let a=-1;for(let r=0;r<l;r++){const o=(s+r)%l,c=d[o];if(c.state==="EMPTY"){n.push({idx:o,state:"EMPTY",action:`Slot [${o}] is EMPTY → STOP. Key ${t} not found.`,outcome:"stop"});break}if(c.state==="OCCUPIED"&&c.key===t){a=o,n.push({idx:o,state:h==="TOMBSTONE"?"TOMBSTONE":"EMPTY",action:h==="TOMBSTONE"?`Found ${t} at Slot [${o}] → marked TOMBSTONE (DELETED) to preserve chain!`:`Found ${t} at Slot [${o}] → wiped to Naive EMPTY (WARNING: chain broken!).`,outcome:h==="TOMBSTONE"?"bridge":"broken"});break}n.push({idx:o,state:c.state,action:`Slot [${o}] (${c.state==="TOMBSTONE"?"TOMBSTONE":`key=${c.key}`}) → keep probing`,outcome:"skip"})}if(a!==-1){const r=d.map((o,c)=>c===a?{...o,state:h==="TOMBSTONE"?"TOMBSTONE":"EMPTY",key:null,home:null,wasDeleted:!0}:o);N(r),x(n),k(null),p({type:h==="TOMBSTONE"?"warn":"error",text:h==="TOMBSTONE"?`Deleted key ${t} at Slot [${a}] → marked TOMBSTONE. Now search for 18 or toggle Naive EMPTY to compare!`:`Naively deleted key ${t} at Slot [${a}] → set to EMPTY! Now try Search(18) to see the broken lookup chain.`})}else x(n),p({type:"warn",text:`Delete(${t}): Key ${t} was not found along probe chain from h(${t}) = ${s}.`})},R=t=>{const s=parseInt(t,10);if(Number.isNaN(s))return;const n=S(s),a=[];let r=-1,o=-1,c=-1;for(let m=0;m<l;m++){const i=(n+m)%l,E=d[i];if(E.state==="OCCUPIED"){if(E.key===s){o=i,a.push({idx:i,state:"OCCUPIED",action:`Slot [${i}] already holds key ${s} → already present (duplicate prevented!).`,outcome:"found"});break}a.push({idx:i,state:"OCCUPIED",action:`Slot [${i}] occupied by ${E.key} → keep probing`,outcome:"skip"})}else if(E.state==="TOMBSTONE")r===-1?(r=i,a.push({idx:i,state:"TOMBSTONE",action:`Slot [${i}] is TOMBSTONE → remember [${i}] as reusable, KEEP probing for duplicates!`,outcome:"bridge"})):a.push({idx:i,state:"TOMBSTONE",action:`Slot [${i}] is TOMBSTONE → keep probing until EMPTY`,outcome:"bridge"});else{c=i,a.push({idx:i,state:"EMPTY",action:r!==-1?`Reached EMPTY at [${i}] → key ${s} confirmed absent! Reuse first tombstone [${r}].`:`Slot [${i}] is EMPTY → insert key ${s} at [${i}].`,outcome:"found"});break}}if(o!==-1){x(a),p({type:"info",text:`Insert(${s}): Key ${s} already exists at Slot [${o}]. Probing past tombstones prevented a duplicate!`});return}const y=r!==-1?r:c;if(y===-1){x(a),p({type:"error",text:`Insert(${s}) failed: Table is full (no EMPTY or TOMBSTONE slots available). Rehash needed!`});return}const b=d.map((m,i)=>i===y?{index:i,state:"OCCUPIED",key:s,home:n,wasDeleted:!1}:m);N(b),x(a),k(null),p({type:"success",text:r!==-1?`Insert(${s}): Reused TOMBSTONE at Slot [${y}] after verifying no duplicate existed up to EMPTY!`:`Insert(${s}): Placed at Slot [${y}] (h(${s}) = ${n}).`})},H=()=>{const t=d.filter(n=>n.state==="OCCUPIED"),s=A();t.forEach(n=>{const a=S(n.key);for(let r=0;r<l;r++){const o=(a+r)%l;if(s[o].state==="EMPTY"){s[o]={index:o,state:"OCCUPIED",key:n.key,home:a,wasDeleted:!1};break}}}),N(s),x([]),k(null),p({type:"success",text:`Rehash Purge Complete: Re-inserted ${t.length} live key(s) into clean EMPTY slots. All tombstones cleared (t = 0)!`})},$=()=>{N(_()),P("TOMBSTONE"),v("18"),x([]),k(null),p({type:"info",text:"Simulator reset: Slots 2 (key 10) and 3 (key 18) ready. Delete Slot 2, then test Search(18) in both modes!"})},j=d.filter(t=>t.state==="OCCUPIED").length,L=d.filter(t=>t.state==="TOMBSTONE").length,B=((j+L)/l).toFixed(2),F=(j/l).toFixed(2),Y=new Map;return w.forEach((t,s)=>{Y.set(t.idx,{order:s+1,outcome:t.outcome})}),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🪦"}),e.jsx("span",{children:"DSA Segment 2 · Topic 4"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 tracking-tight leading-tight",children:"Tombstone Deletion Pattern: Preserving linear probe lookup chains while marking deleted slots"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why simply erasing a deleted slot in an open-addressed hash table silently breaks future lookups—and how a three-state"," ",e.jsx("code",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-mono text-xs sm:text-sm",children:"EMPTY / OCCUPIED / DELETED"})," ","marker keeps probe chains intact without moving elements."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Module: Hash Tables & Collision Resolution"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax · Barrackpore Lab"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Lab Locker Analogy & Classroom Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor: Sukanta Hui · Students: Swadeep, Tuhina, Abhronila & Debangshu"})]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🗄️"})," Plain-English Analogy: The “Moved — Check Next Locker” Sticky Note"]}),e.jsxs("p",{children:["Imagine our Barrackpore lab has ",e.jsx("strong",{children:"8 lockers"})," numbered"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"0"})," through"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"7"}),", and every student's home locker is"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"roll % 8"}),"."]}),e.jsxs("ul",{className:"space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Swadeep (Roll 10)"})," computes"," ",e.jsx("code",{className:"font-mono text-cyan-200",children:"10 % 8 = 2"})," and takes ",e.jsx("strong",{children:"Locker 2"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Tuhina (Roll 18)"})," also computes"," ",e.jsx("code",{className:"font-mono text-emerald-200",children:"18 % 8 = 2"}),". Locker 2 is taken, so linear probing slides her one step right into ",e.jsx("strong",{children:"Locker 3"}),"."]}),e.jsxs("li",{children:["Later, Swadeep finishes his lab and vacates ",e.jsx("strong",{children:"Locker 2"}),". If the caretaker wipes Locker 2 completely blank (",e.jsx("strong",{className:"text-rose-400",children:"Naive EMPTY"}),"), anyone looking for Tuhina starts at Locker 2, sees a spotless unused locker, and walks away thinking Tuhina never arrived—completely missing her in Locker 3!"]}),e.jsxs("li",{children:["Instead, the caretaker tapes a bright amber"," ",e.jsx("strong",{className:"text-amber-300",children:"TOMBSTONE (“WAS OCCUPIED — KEEP CHECKING →”)"})," ","card on Locker 2. Now search walks past Locker 2 to find Tuhina in Locker 3, while a new student can still peel off the card and reuse Locker 2!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, in Separate Chaining we just unlinked a node and called free(). Why can't we just reset a deleted array slot to EMPTY in Linear Probing?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Because in Open Addressing, colliding keys borrow neighboring slots! Every EMPTY slot acts as a STOP sign during search. If you erase Slot 2 to EMPTY, you cut the bridge to Tuhina's key sitting at Slot 3.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsx("em",{children:"“So a TOMBSTONE says ‘this slot is free for a future insert, but do NOT stop searching here’. Wait—can insert() just overwrite the very first TOMBSTONE it hits?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“Careful! What if I try to insert key 18 again when Slot 2 is a TOMBSTONE and 18 is already sitting at Slot 3? If I stop at Slot 2, I'll insert a duplicate 18!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Brilliant catch, Abhronila! Remember the first tombstone index, keep probing until you either confirm the key isn't further down (by hitting EMPTY) or find and update the existing key in-place.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“And if we delete hundreds of keys, won't the table fill up with tombstones and slow down searches even when few live keys remain?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Spot on, Debangshu! That's tombstone pollution. We monitor the effective load factor (live + tombstones) / M, and once it hits ~0.70, we rehash only live entries into a clean table—purging every tombstone at once.”"})]})]})]})]})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Tombstone (DELETED vs EMPTY) Lookup-Chain Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 font-mono mt-1",children:["Table size M = ",l," · Hash h(k) = k % ",l," · Linear probing (home + step) % ",l]})]}),e.jsxs("div",{className:"flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{type:"button",onClick:()=>D("NAIVE_EMPTY"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${h==="NAIVE_EMPTY"?"bg-rose-600 text-white shadow-md":"text-slate-400 hover:text-slate-200"}`,children:"⚠️ Naive EMPTY"}),e.jsx("button",{type:"button",onClick:()=>D("TOMBSTONE"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${h==="TOMBSTONE"?"bg-amber-500 text-slate-950 shadow-md":"text-slate-400 hover:text-slate-200"}`,children:"🪦 TOMBSTONE Marker"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:"Guided Experiment: Watch How Deletion Mode Affects Slot 3"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"10 % 8 = 2 · 18 % 8 = 2 (collides → Slot 3)"})]}),e.jsxs("div",{className:"flex flex-wrap gap-2.5",children:[e.jsx("button",{type:"button",onClick:z,className:"px-3.5 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-600/60 text-cyan-200 text-xs font-semibold transition-all",children:"1. Insert 10 & 18 (Slots 2 & 3)"}),e.jsx("button",{type:"button",onClick:()=>I(10),className:"px-3.5 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/80 border border-amber-500/60 text-amber-200 text-xs font-semibold transition-all",children:"2. Delete Key 10 (Slot 2)"}),e.jsx("button",{type:"button",onClick:()=>M(d,18,h==="TOMBSTONE"?"TOMBSTONE Marker":"Naive EMPTY"),className:"px-3.5 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/60 text-emerald-200 text-xs font-semibold transition-all",children:"3. Search Key 18 (At Slot 3)"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"Live Keys (n)"}),e.jsx("div",{className:"text-lg font-bold text-cyan-300",children:j})]}),e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"Tombstones (t)"}),e.jsx("div",{className:"text-lg font-bold text-amber-300",children:L})]}),e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"True Load (n / 8)"}),e.jsx("div",{className:"text-lg font-bold text-emerald-300",children:F})]}),e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"Effective (n+t)/8"}),e.jsx("div",{className:`text-lg font-bold ${Number(B)>=.7?"text-rose-400":"text-sky-300"}`,children:B})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400",children:[e.jsx("span",{className:"font-semibold uppercase tracking-wider",children:"Contiguous HashSlot[8] Array"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 font-mono text-[11px]",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-slate-600 inline-block"})," EMPTY"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," OCCUPIED"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," TOMBSTONE"]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3",children:d.map(t=>{const s=Y.get(t.index);let n="bg-slate-950 border-slate-800 text-slate-400";t.state==="OCCUPIED"?n="bg-cyan-950/40 border-cyan-500/60 text-cyan-100":t.state==="TOMBSTONE"&&(n="bg-amber-950/40 border-amber-500/70 text-amber-200");let a="";return s&&(s.outcome==="found"?a="ring-2 ring-emerald-400 shadow-lg shadow-emerald-950/80":s.outcome==="broken"?a="ring-2 ring-rose-500 shadow-lg shadow-rose-950/80":s.outcome==="bridge"?a="ring-2 ring-amber-400 shadow-lg shadow-amber-950/60":a="ring-2 ring-sky-400"),e.jsxs("div",{className:`relative rounded-xl border p-3 flex flex-col items-center justify-between min-h-[118px] transition-all duration-300 ${n} ${a}`,children:[e.jsxs("div",{className:"w-full flex items-center justify-between text-[10px] font-mono",children:[e.jsxs("span",{className:"text-slate-400",children:["[",t.index,"]"]}),s&&e.jsxs("span",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-white font-bold",children:["#",s.order]})]}),e.jsx("div",{className:"my-1 text-center",children:t.state==="OCCUPIED"?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-xl font-extrabold text-white",children:t.key}),e.jsxs("div",{className:"text-[10px] font-mono text-cyan-300",children:["h=",t.home,t.home!==t.index?" (displaced)":" (home)"]})]}):t.state==="TOMBSTONE"?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-lg",children:"🪦"}),e.jsx("div",{className:"text-[10px] font-mono text-amber-300",children:"KEEP PROBING"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-sm font-mono text-slate-600",children:"—"}),t.wasDeleted&&h==="NAIVE_EMPTY"&&e.jsx("div",{className:"text-[9px] font-mono text-rose-400",children:"WIPED!"})]})}),e.jsx("span",{className:`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${t.state==="OCCUPIED"?"bg-cyan-500/20 text-cyan-300":t.state==="TOMBSTONE"?"bg-amber-500/20 text-amber-300":"bg-slate-900 text-slate-500"}`,children:t.state})]},t.index)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[e.jsx("input",{type:"number",value:O,onChange:t=>v(t.target.value),placeholder:"Key (e.g. 26)",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-200 focus:outline-none focus:border-cyan-400 font-mono w-32"}),e.jsx("button",{type:"button",onClick:()=>R(O),className:"px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"➕ Insert(k)"}),e.jsx("button",{type:"button",onClick:()=>{const t=parseInt(O,10);Number.isNaN(t)||M(d,t,h==="TOMBSTONE"?"TOMBSTONE Marker":"Naive EMPTY")},className:"px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"🔍 Search(k)"}),e.jsx("button",{type:"button",onClick:()=>{const t=parseInt(O,10);Number.isNaN(t)||I(t)},className:"px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"🗑️ Delete(k)"}),e.jsx("button",{type:"button",onClick:H,className:"px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-indigo-600/60 text-indigo-200 font-semibold text-xs sm:text-sm transition-all",children:"🧹 Rehash Purge"}),e.jsx("button",{type:"button",onClick:$,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs sm:text-sm transition-all",children:"Reset"})]}),e.jsxs("div",{className:`rounded-xl border p-3.5 font-mono text-xs flex items-start gap-2.5 ${T.type==="success"?"bg-emerald-950/40 border-emerald-500/50 text-emerald-200":T.type==="error"?"bg-rose-950/50 border-rose-500/60 text-rose-200":T.type==="warn"?"bg-amber-950/40 border-amber-500/50 text-amber-200":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{className:"text-sm shrink-0",children:T.type==="success"?"✅":T.type==="error"?"❌":T.type==="warn"?"⚠️":"ℹ️"}),e.jsx("span",{children:T.text})]}),w.length>0&&e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-400",children:"Step-by-Step Probe Trace"}),e.jsx("div",{className:"space-y-1.5 font-mono text-xs",children:w.map((t,s)=>e.jsxs("div",{className:`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border ${t.outcome==="found"?"bg-emerald-950/40 border-emerald-700/50 text-emerald-300":t.outcome==="broken"?"bg-rose-950/40 border-rose-700/60 text-rose-300":t.outcome==="bridge"?"bg-amber-950/30 border-amber-700/50 text-amber-300":"bg-slate-900 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{className:"font-bold shrink-0",children:["Probe ",s+1,":"]}),e.jsx("span",{children:t.action})]},`${t.idx}-${s}`))})]})]})}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics: How Each Operation Treats the 3 States"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Search(k): Bridge Over Tombstones"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Start at ",e.jsx("code",{className:"font-mono text-cyan-200",children:"home = h(k)"})," and probe up to"," ",e.jsx("code",{className:"font-mono text-cyan-200",children:"M"})," slots:"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED:"})," If"," ",e.jsx("code",{className:"font-mono",children:"slot.key == k"}),", return FOUND; otherwise advance."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"TOMBSTONE:"})," Treat as an occupied bridge—",e.jsx("strong",{children:"keep probing"}),"!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"EMPTY:"})," Stop immediately and return NOT FOUND."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Insert(k, v): Reuse Without Duplicates"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Never stop blindly at the first tombstone! Remember"," ",e.jsx("code",{className:"font-mono text-emerald-200",children:"first_tombstone"})," and keep scanning until"," ",e.jsx("code",{className:"font-mono text-slate-200",children:"EMPTY"}),":"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["If ",e.jsx("code",{className:"font-mono",children:"k"})," matches a later ",e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED"})," slot, update value in-place."]}),e.jsxs("li",{children:["Once ",e.jsx("strong",{className:"text-slate-200",children:"EMPTY"})," confirms ",e.jsx("code",{className:"font-mono",children:"k"})," is absent, write into"," ",e.jsx("code",{className:"font-mono",children:"first_tombstone"})," (decrementing"," ",e.jsx("code",{className:"font-mono",children:"tombstones--"}),") or into the ",e.jsx("code",{className:"font-mono",children:"EMPTY"})," slot."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Delete(k): Mark, Don't Wipe"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Probe using the exact same stopping rule as Search(k):"}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Step past non-matching ",e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED"})," and existing"," ",e.jsx("strong",{className:"text-amber-300",children:"TOMBSTONE"})," slots."]}),e.jsxs("li",{children:["When ",e.jsx("code",{className:"font-mono",children:"slot.key == k"}),", set"," ",e.jsx("code",{className:"font-mono",children:"state = SLOT_DELETED"}),","," ",e.jsx("code",{className:"font-mono",children:"size--"}),", and"," ",e.jsx("code",{className:"font-mono",children:"tombstones++"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Rehash Purge: Fighting Tombstone Pollution"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Both live keys and tombstones lengthen probe chains, so monitor effective load"," ",e.jsx("code",{className:"font-mono text-sky-200",children:"(size + tombstones) / M"}),":"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["When effective load reaches ",e.jsx("code",{className:"font-mono",children:"0.70"}),", allocate a fresh slot array."]}),e.jsxs("li",{children:["Re-insert only ",e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED"})," slots; tombstones vanish (",e.jsx("code",{className:"font-mono",children:"tombstones = 0"}),")."]})]})]})]})]}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Five Classic Tombstone Corner Cases & Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-amber-300",children:"1. Duplicate-Key Trap on Reuse"}),e.jsxs("p",{children:["Stopping ",e.jsx("code",{className:"font-mono",children:"insert(k)"})," at the first tombstone without scanning to"," ",e.jsx("code",{className:"font-mono",children:"EMPTY"})," creates two copies of ",e.jsx("code",{className:"font-mono",children:"k"})," if it already lived further down."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-rose-300",children:"2. Zero-EMPTY Infinite Loop"}),e.jsxs("p",{children:["If heavy churn replaces every ",e.jsx("code",{className:"font-mono",children:"EMPTY"})," slot with tombstones, an unbounded"," ",e.jsx("code",{className:"font-mono",children:"while (slot != EMPTY)"})," search loops forever! Always cap probes at"," ",e.jsx("code",{className:"font-mono",children:"step < capacity"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-cyan-300",children:"3. Magic Sentinel Key Collision (-1 / -2)"}),e.jsxs("p",{children:["Using ",e.jsx("code",{className:"font-mono",children:"key == -1"})," for EMPTY and ",e.jsx("code",{className:"font-mono",children:"-2"})," for DELETED breaks whenever user data contains"," ",e.jsx("code",{className:"font-mono",children:"-1"})," or ",e.jsx("code",{className:"font-mono",children:"-2"}),". Prefer an explicit ",e.jsx("code",{className:"font-mono",children:"SlotState"})," enum."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"4. Negative C Remainder Bug"}),e.jsxs("p",{children:["In C, ",e.jsx("code",{className:"font-mono",children:"-10 % 8 == -2"}),". Normalize with"," ",e.jsx("code",{className:"font-mono",children:"if (r < 0) r += capacity;"})," before indexing ",e.jsx("code",{className:"font-mono",children:"slots[r]"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Deletion Strategy Comparison & Complexity Summary"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-sky-300",children:[e.jsx("th",{className:"py-2.5 pr-4",children:"Strategy"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Avg Search / Delete"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Worst Case"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Chain Preserved?"}),e.jsx("th",{className:"py-2.5",children:"Works With"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-rose-300 font-bold",children:"Naive EMPTY"}),e.jsx("td",{className:"py-2.5 pr-4",children:"Broken!"}),e.jsx("td",{className:"py-2.5 pr-4",children:"False Negatives"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"No"}),e.jsx("td",{className:"py-2.5",children:"None (Buggy)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300 font-bold",children:"Tombstone (DELETED)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1) for α_eff < 0.7"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(M)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"py-2.5",children:"Linear, Quadratic, Double Hashing"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300 font-bold",children:"Backward-Shift"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1) (no tombstones)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(M)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"py-2.5",children:"Linear Probing only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-indigo-300 font-bold",children:"Separate Chaining"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1 + α)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"Yes (Unlink node)"}),e.jsx("td",{className:"py-2.5",children:"Bucket Linked Lists"})]})]})]})]})]}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation: Tombstones, Reuse & Rehash Purge"]}),e.jsx(G,{code:U,initialCode:U,title:"TombstoneDeletionPatternPreserDemo.c"})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(q,{title:"Tombstone Deletion Pattern — Mastery Check (25 Questions)",subtitle:"Test your grasp of EMPTY vs DELETED, duplicate-safe reuse, tombstone pollution, and C safety",questions:Q})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{content:V,title:"DSA Topic 4 Note: Tombstone Deletion Pattern"})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(W,{topicName:"Tombstone Deletion Pattern",note:"Never guess whether a slot is empty or deleted—make the three states (EMPTY, OCCUPIED, DELETED) explicit in your struct, guard every probe loop by capacity, and purge tombstones whenever (size + tombstones) / capacity crosses 0.70."})})]})]})}export{ae as default};
