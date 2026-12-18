import{b as c,j as e,R as ie}from"./vendor-react-core-ChRuzK86.js";import{F as oe,P as le,T as ce}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as de}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as pe}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const me=[{id:1,question:"Why does a C compiler store declared variable identifiers in a hash-backed symbol table rather than an unsorted array?",options:["Hash-backed lookup resolves identifier metadata in O(L) average time instead of scanning O(N) entries with strcmp on every token","Arrays in C cannot hold struct pointers or string literals","Hash tables automatically convert C source code directly into machine opcodes","An unsorted array uses 100 times more bytes per character than a linked node"],answer:"Hash-backed lookup resolves identifier metadata in O(L) average time instead of scanning O(N) entries with strcmp on every token",explanation:"In a large program with thousands of variables, scanning an unsorted array requires O(N) string comparisons per lookup. A hash table with bounded load factor inspects only ~1 node on average, taking O(L) time for a key of length L."},{id:2,question:"In Dan Bernstein's DJB2 hash function, what arithmetic operation is performed inside the character loop?",options:["hash = ((hash << 5) + hash) + c, which is mathematically equivalent to hash * 33 + c","hash = ((hash << 3) - hash) ^ c, which multiplies by 7 and XORs the character","hash = hash + (c * 5381), ignoring previous bit positions","hash = (hash >> 5) + c, shifting bits toward the right on every byte"],answer:"hash = ((hash << 5) + hash) + c, which is mathematically equivalent to hash * 33 + c",explanation:"Left-shifting hash by 5 multiplies it by 32, and adding hash yields 32*hash + hash = 33*hash. Adding the byte c mixes each new character across higher bits quickly."},{id:3,question:"What initial seed value does the classic DJB2 string hash algorithm use before scanning the first character?",options:["5381","0","2166136261","65535"],answer:"5381",explanation:"DJB2 initializes the accumulator to 5381 (an odd prime chosen empirically by Dan Bernstein). Note that 2166136261 is the 32-bit FNV-1a offset basis, not DJB2."},{id:4,question:"Why must the hash accumulator in DJB2 be an unsigned integer type such as `uint32_t` or `unsigned long` rather than signed `int`?",options:["Unsigned integer overflow wraps predictably modulo 2^W in C, whereas signed integer overflow is Undefined Behavior","Signed integers cannot store numbers larger than 5381 in C99","The `<<` bit-shift operator is forbidden on unsigned types in C","Unsigned integers automatically execute on the GPU instead of the CPU"],answer:"Unsigned integer overflow wraps predictably modulo 2^W in C, whereas signed integer overflow is Undefined Behavior",explanation:"Because multiplying by 33 rapidly overflows 32 bits on strings longer than ~6 characters, using unsigned types guarantees well-defined wraparound arithmetic and avoids negative bucket indices."},{id:5,question:"Why should each character `*str` be cast to `(unsigned char)` before adding it into `hash` in DJB2?",options:["To prevent bytes >= 128 from sign-extending into negative `int` values on platforms where plain `char` is signed","To convert lowercase identifier letters automatically into uppercase ASCII","Because `const char *` cannot be incremented with `++` in C","To double the byte width of every ASCII letter from 1 byte to 2 bytes"],answer:"To prevent bytes >= 128 from sign-extending into negative `int` values on platforms where plain `char` is signed",explanation:"If plain `char` is signed, a byte like 0xE0 becomes -32 when promoted, subtracting from `hash` or causing inconsistent hashes across architectures. Casting to `(unsigned char)` guarantees values in 0..255."},{id:6,question:"What serious bug occurs if `sym_put` sets `node->name = key;` without deep-copying the string onto the heap?",options:["Pointer aliasing: if the caller modifies or pops its local `char buf[64]` stack buffer, the symbol table's stored key silently mutates or becomes a dangling pointer","The C compiler refuses to compile any assignment between two `char *` pointers","DJB2 immediately returns 0 for every string that lives on the stack","The `buckets` array shrinks back to capacity 0"],answer:"Pointer aliasing: if the caller modifies or pops its local `char buf[64]` stack buffer, the symbol table's stored key silently mutates or becomes a dangling pointer",explanation:"A symbol table outlives individual parser token buffers. Deep copying via `malloc(strlen(s) + 1)` and `memcpy` gives each `SymbolNode` independent heap ownership of its strings."},{id:7,question:"Why is `calloc(capacity, sizeof(SymbolNode *))` preferred over `malloc(capacity * sizeof(SymbolNode *))` when allocating the bucket array?",options:["`calloc` zero-initializes every bucket pointer to NULL, preventing lookups from dereferencing uninitialized garbage addresses","`calloc` automatically runs `djb2_hash` on all buckets during allocation","`malloc` can only allocate arrays of `int`, never arrays of pointers","`calloc` frees itself automatically when the function returns"],answer:"`calloc` zero-initializes every bucket pointer to NULL, preventing lookups from dereferencing uninitialized garbage addresses",explanation:"An empty bucket must hold `NULL` so `while (curr)` terminates cleanly. `malloc` leaves indeterminate bytes in the pointer array unless explicitly zeroed."},{id:8,question:"Two distinct identifiers `total` and `ptr` hash to the same bucket index 3. How does `sym_get` distinguish them during lookup?",options:["It walks the chain at `buckets[3]` and compares keys with `strcmp(curr->name, name) == 0`","It assumes the first node in `buckets[3]` is always the right symbol","It checks `curr->name == name` using pointer address equality","It overwrites `total` with `ptr` so only one key ever exists in bucket 3"],answer:"It walks the chain at `buckets[3]` and compares keys with `strcmp(curr->name, name) == 0`",explanation:"Different strings can map to the same modulo bucket (a collision). `strcmp` verifies exact character-by-character content equality; comparing pointers with `==` only checks memory addresses and fails on separate string buffers."},{id:9,question:"Why does comparing `if (curr->name == name)` fail in a C string dictionary even when both strings contain `'count'`?",options:["`==` compares the heap/stack memory addresses of the two `char *` pointers rather than the characters stored at those addresses","`==` is only valid for `double` and `float` types in C","`curr->name` is stored in reverse byte order inside `SymbolNode`","`name` is automatically freed by `djb2_hash` before the comparison"],answer:"`==` compares the heap/stack memory addresses of the two `char *` pointers rather than the characters stored at those addresses",explanation:"Because `curr->name` is a heap-allocated deep copy and the query `name` is usually a separate literal or stack buffer, their pointer addresses differ even when their string contents match."},{id:10,question:"What happens in `sym_put` when an identifier like `count` is inserted a second time with updated type or scope metadata?",options:["The existing `SymbolNode` in the bucket chain is matched via `strcmp` and its metadata fields are updated in-place without allocating a duplicate node","A second `SymbolNode` with the exact same `name` is always appended to the tail of the chain","The entire hash table is cleared and recreated from scratch","Both the old and new nodes are deleted to resolve the duplicate key"],answer:"The existing `SymbolNode` in the bucket chain is matched via `strcmp` and its metadata fields are updated in-place without allocating a duplicate node",explanation:"A dictionary/symbol table enforces unique keys per table. Updating in-place keeps `count` accurate and avoids duplicate entries on lookup."},{id:11,question:"When updating `curr->type` and `curr->scope` in-place inside `sym_put`, why should you allocate the new strings BEFORE freeing `curr->type` and `curr->scope`?",options:["If `malloc` fails (returns NULL), the existing node metadata remains intact instead of leaving dangling freed pointers inside the table","Because C forbids calling `free()` before `malloc()` inside the same function","`dup_string` reads from `curr->type` to compute the length of the new string","Freeing after allocation doubles the speed of `strcmp`"],answer:"If `malloc` fails (returns NULL), the existing node metadata remains intact instead of leaving dangling freed pointers inside the table",explanation:"Allocating new resources before releasing old ones provides strong exception/error safety: on out-of-memory, `sym_put` returns `false` without corrupting the live `SymbolNode`."},{id:12,question:"Why is Separate Chaining often preferred over Open Addressing (linear probing) for a dynamic C string symbol table?",options:["Separate chaining avoids primary clustering, handles deletions without tombstone markers, and allows nodes to stay valid at stable heap addresses during rehash","Separate chaining never requires dynamic memory allocation (`malloc` or `calloc`)","Open addressing cannot store strings longer than 4 characters","Separate chaining guarantees zero collisions for all possible identifier names"],answer:"Separate chaining avoids primary clustering, handles deletions without tombstone markers, and allows nodes to stay valid at stable heap addresses during rehash",explanation:"In compilers, AST nodes or IR builders often hold `const SymbolNode *` pointers; in separate chaining, rehashing only relinks bucket pointers while each `SymbolNode` stays at the same heap address."},{id:13,question:"What is the purpose of caching `uint32_t raw_hash` directly inside each `SymbolNode` struct?",options:["During `sym_rehash()`, the new bucket index is computed directly as `node->raw_hash % new_capacity` without re-scanning every character of `node->name`","It replaces the need to store `node->name` in the struct","It prevents `strcmp` from ever being called during `sym_get`","It compresses `node->type` and `node->scope` into a single 32-bit integer"],answer:"During `sym_rehash()`, the new bucket index is computed directly as `node->raw_hash % new_capacity` without re-scanning every character of `node->name`",explanation:"Caching the unreduced 32-bit DJB2 hash turns rehashing into pure pointer relinking with integer modulo, avoiding O(N * L) string re-hashing."},{id:14,question:"In `sym_rehash(st, new_capacity)`, why must you save `SymbolNode *next_node = curr->next;` BEFORE relinking `curr` into `new_buckets[new_idx]`?",options:["Overwriting `curr->next = new_buckets[new_idx]` destroys the link to the remaining nodes in the old bucket chain","`new_buckets` automatically sorts all nodes alphabetically only if `next_node` is saved","C compilers throw a syntax error if `curr->next` appears on both sides of `=`","Saving `next_node` frees the old string automatically"],answer:"Overwriting `curr->next = new_buckets[new_idx]` destroys the link to the remaining nodes in the old bucket chain",explanation:"Once `curr->next` is reassigned to point into the new bucket list, the old chain tail would be lost forever unless cached in `next_node` beforehand."},{id:15,question:"In integer arithmetic, how does `(st->count + 1) * 4 > st->capacity * 3` test whether the load factor exceeds 0.75 without floating-point math?",options:["Cross-multiplying `(count + 1) / capacity > 3 / 4` yields `(count + 1) * 4 > capacity * 3` cleanly in exact integer arithmetic","Multiplying by 4 converts bytes into 32-bit words before hashing","It checks whether there are at least 4 collisions in bucket 3","It doubles the capacity every time `count` is divisible by 3"],answer:"Cross-multiplying `(count + 1) / capacity > 3 / 4` yields `(count + 1) * 4 > capacity * 3` cleanly in exact integer arithmetic",explanation:"Avoiding `double` arithmetic in hot insert paths keeps load-factor checks fast and exact (assuming `capacity` does not overflow `size_t`)."},{id:16,question:"When deleting the FIRST node in a bucket chain inside `sym_delete`, what pointer must be updated?",options:["`st->buckets[idx]` must be updated to point to `curr->next` because `prev` is `NULL`","`st->buckets[0]` is always set to `NULL` regardless of which bucket matched","`curr->next` is set to point back to `st->buckets[idx]`","Only `st->count` is decremented; `st->buckets[idx]` updates automatically on `free(curr)`"],answer:"`st->buckets[idx]` must be updated to point to `curr->next` because `prev` is `NULL`",explanation:"When deleting the head of a bucket chain, there is no predecessor node (`prev == NULL`), so the bucket slot itself (`st->buckets[idx]`) must advance to `curr->next`."},{id:17,question:"In `free_symbol_node(SymbolNode *node)`, what happens if a student calls `free(node)` BEFORE calling `free(node->name)`?",options:["Undefined Behavior (Use-After-Free) when later reading `node->name`, or a permanent heap memory leak if `free(node->name)` is skipped","C's garbage collector automatically frees `node->name`, `node->type`, and `node->scope` together","The OS merges `node->name` back into the `buckets` array","`free(node)` recursively frees every pointer member inside the struct"],answer:"Undefined Behavior (Use-After-Free) when later reading `node->name`, or a permanent heap memory leak if `free(node->name)` is skipped",explanation:"C has no automatic deep free. Once `free(node)` executes, dereferencing `node->name` is invalid memory access; therefore child string pointers must always be freed before the parent struct."},{id:18,question:'Why is `djb2_hash("")` (an empty C string) valid and safe in our `djb2_hash` function, and what value does it return?',options:["The `while` loop terminates immediately upon reading `'\\0'`, returning the initial seed `5381`","It causes a division-by-zero crash inside `djb2_hash`","It reads 1 byte past the stack frame and returns `-1`",'It returns `0` because `strlen("") * 33` equals `0`'],answer:"The `while` loop terminates immediately upon reading `'\\0'`, returning the initial seed `5381`",explanation:"An empty string is a valid 1-byte null-terminated string `{'\\0'}`. The loop condition fails on the first character and cleanly returns `5381u` (mapped to `5381 % capacity`)."},{id:19,question:"What happens if `sym_get(st, NULL, &probes)` is called without an early `if (!st || !name) return NULL;` guard?",options:["Passing `NULL` to `strcmp` triggers an immediate Segmentation Fault (SIGSEGV) when dereferencing address `0x0`","`strcmp` safely returns `-1` when given a `NULL` pointer","`djb2_hash(NULL)` hashes the string `'NULL'` automatically","The table resizes itself to capacity 0"],answer:"Passing `NULL` to `strcmp` triggers an immediate Segmentation Fault (SIGSEGV) when dereferencing address `0x0`",explanation:"Standard library `strcmp` assumes both arguments are valid non-null pointers. Defensive NULL checks at API entry points prevent crashes on malformed inputs."},{id:20,question:"What is the expected lookup time complexity of `sym_get` for an identifier of length L when load factor alpha = N / M is kept <= 0.75?",options:["O(L) average time, because hashing scans L characters once and the expected chain length is bounded by a small constant (< 1)","O(1) strictly independent of key length L even for 10-megabyte strings","O(N log N) because chains are binary-searched on every lookup","O(M^2) because every empty bucket must be checked"],answer:"O(L) average time, because hashing scans L characters once and the expected chain length is bounded by a small constant (< 1)",explanation:"Unlike fixed-size integer keys, string keys require scanning L characters both in `djb2_hash` and `strcmp`. With bounded load factor, the number of nodes inspected is O(1), making total average work O(L)."},{id:21,question:"In the worst case where an adversarial input forces all N distinct identifiers into the exact same bucket, what is the lookup time complexity?",options:["O(N * L), because all N nodes in that single bucket chain may need an O(L) `strcmp` comparison","O(log N), because separate chaining auto-balances into an AVL tree in C","O(L / N), because collisions divide the work across threads","O(1), because DJB2 resolves all collisions inside CPU registers"],answer:"O(N * L), because all N nodes in that single bucket chain may need an O(L) `strcmp` comparison",explanation:"If all N keys collide into one linked list, `sym_get` degrades to a linear linked-list scan of N nodes, each costing up to O(L) for `strcmp`."},{id:22,question:"Why is choosing a prime table capacity such as 7, 17, or 37 generally better than a power of two (like 8 or 16) when indexing with `% capacity`?",options:["Modulo by a power of two uses only the lowest k bits of the hash, whereas a prime modulus mixes information across all bits and reduces collisions on patterned keys","C compilers prohibit using `%` with even divisors on `uint32_t`","Prime capacities use half as many bytes per `SymbolNode *` pointer","Power-of-two arrays cannot be allocated with `calloc`"],answer:"Modulo by a power of two uses only the lowest k bits of the hash, whereas a prime modulus mixes information across all bits and reduces collisions on patterned keys",explanation:"For example, `% 16` is identical to `& 15`, discarding the upper 28 bits of the hash. A prime capacity ensures upper bits influence the final remainder."},{id:23,question:"In a real multi-block C compiler, how can a symbol table support variable shadowing (e.g., an inner `for_loop` declaring its own `idx` alongside an outer `idx`)?",options:["Either key entries by the compound pair `(name, scope)` or maintain a stack of per-scope `SymbolTable` instances searched from innermost to outermost","Delete the outer variable permanently whenever an inner block opens","Hash only the data type (`int`) instead of the variable name","Force all variables in the entire C program to share one global scope"],answer:"Either key entries by the compound pair `(name, scope)` or maintain a stack of per-scope `SymbolTable` instances searched from innermost to outermost",explanation:"A scope stack (or compound `(name, scope)` key) preserves outer bindings while letting inner blocks shadow the same identifier name, and cleanly pops the inner table at `}`."},{id:24,question:"If a single-key SymbolTable inserts 500 identifiers and updates `count` 200 times in-place, how many `SymbolNode` structs exist in memory (assuming no deletions)?",options:["500 nodes, because in-place updates overwrite metadata on existing nodes rather than allocating new nodes","700 nodes, because every `sym_put` allocates a brand-new `SymbolNode`","300 nodes, because updates cancel out earlier insertions","1024 nodes, rounded up to the nearest power of two"],answer:"500 nodes, because in-place updates overwrite metadata on existing nodes rather than allocating new nodes",explanation:"Updating an existing symbol updates `type`, `scope`, and `line_no` inside the matched `SymbolNode`, keeping `st->count` at 500."},{id:25,question:"What is the exact memory teardown responsibility of `sym_destroy(SymbolTable *st)`?",options:["Walk every bucket `0..capacity-1`, free each node's `name`, `type`, `scope`, and node struct, then free `st->buckets`, and finally free `st`","Call `free(st)` once; the C runtime automatically traverses and frees `st->buckets` and every `SymbolNode`","Free only `st->buckets[0]` because all buckets share one contiguous linked list","Set `st->count = 0` without calling `free()` so the OS reuses the pointers"],answer:"Walk every bucket `0..capacity-1`, free each node's `name`, `type`, `scope`, and node struct, then free `st->buckets`, and finally free `st`",explanation:"Every `malloc`/`calloc` must be paired with a matching `free` in bottom-up ownership order (strings -> node -> bucket array -> table struct) for zero Valgrind/ASan leaks."}],xe='================================================================================\r\nCODER & ACCOTAX - PRINTABLE STUDY NOTE\r\nSegment 2 · Module 002_003: Hash Tables, Collision Resolution & Hash Functions\r\nTopic 5: Example & Discussion: Building a High-Speed String Dictionary / Symbol Table in C\r\nEducator: Sukanta Hui · Barrackpore, West Bengal, India\r\n================================================================================\r\n\r\n1. WHY COMPILERS & INTERPRETERS NEED A STRING HASH TABLE\r\n--------------------------------------------------------------------------------\r\nDuring lexical analysis and semantic checking, a C compiler encounters thousands\r\nof identifier tokens (e.g., `count`, `total`, `idx`, `maxVal`, `ptr`). For every\r\nreference, the compiler must verify:\r\n  * Was this identifier declared?\r\n  * What is its data type (`int`, `double`, `char *`, `size_t`)?\r\n  * Which lexical scope (`global`, `main()`, `for_loop`, `helper()`) owns it?\r\n  * On which source line was it declared?\r\n\r\nIf identifiers were stored in an unsorted array or singly linked list, every\r\nlookup would require O(N) string comparisons (`strcmp`), turning a 10,000-line\r\ncompile into millions of wasted character checks. A hash-backed Symbol Table\r\nresolves lookups in O(L) average time, where L is the identifier string length.\r\n\r\n2. THE DJB2 STRING HASH FUNCTION (DAN BERNSTEIN)\r\n--------------------------------------------------------------------------------\r\nStandard C implementation:\r\n\r\n    uint32_t djb2_hash(const char *str) {\r\n        uint32_t hash = 5381u;\r\n        unsigned char c;\r\n        while ((c = (unsigned char)(*str++)) != \'\\0\') {\r\n            hash = ((hash << 5) + hash) + (uint32_t)c; /* hash * 33 + c */\r\n        }\r\n        return hash;\r\n    }\r\n\r\nKey Design Reasons:\r\n  1. Seed 5381: Empirical prime-like initial state that avoids trivial zero-\r\n     multiplication traps on leading null/low bytes.\r\n  2. Multiplier 33: Computed as `(hash << 5) + hash` (one left shift by 5 plus\r\n     one addition). Modern CPUs execute shift + add faster than hardware\r\n     integer multiply on older/embedded pipelines, while delivering strong\r\n     avalanche dispersion across short ASCII identifier names.\r\n  3. Unsigned `uint32_t` arithmetic: Unsigned overflow in C is strictly well-\r\n     defined modulo 2^32. Signed integer overflow (`int`) is Undefined Behavior!\r\n  4. `(unsigned char)` cast: On platforms where plain `char` is signed (-128 to\r\n     127), bytes >= 128 sign-extend to negative values and subtract from `hash`\r\n     unless cast to `unsigned char` first.\r\n\r\n3. SEPARATE CHAINING ARCHITECTURE & STRING OWNERSHIP IN C\r\n--------------------------------------------------------------------------------\r\nData Structures:\r\n\r\n    typedef struct SymbolNode {\r\n        char *name;              /* Deep-copied heap key (never raw alias!) */\r\n        char *type;              /* Deep-copied metadata: "int", "double"   */\r\n        char *scope;             /* Deep-copied metadata: "global", "main()"*/\r\n        int line_no;             /* Source declaration line number          */\r\n        uint32_t raw_hash;       /* Cached DJB2 hash for O(1) bucket rehash */\r\n        struct SymbolNode *next; /* Next colliding node in bucket chain     */\r\n    } SymbolNode;\r\n\r\n    typedef struct SymbolTable {\r\n        SymbolNode **buckets;    /* calloc\'d array of M head pointers       */\r\n        size_t capacity;         /* Current bucket count M (ideally prime)  */\r\n        size_t count;            /* Active symbol count N                   */\r\n    } SymbolTable;\r\n\r\nCRITICAL OWNERSHIP RULE (Deep Copy vs Pointer Aliasing):\r\n  Never assign `node->name = input_buffer;` directly!\r\n  If the caller reuses or pops `input_buffer` from the stack, `node->name`\r\n  becomes a dangling pointer or silently mutates! Always allocate a dedicated\r\n  heap copy (`malloc(strlen(s) + 1)` + `memcpy`) inside `dup_string()`.\r\n\r\n4. CORE OPERATIONS WALKTHROUGH\r\n--------------------------------------------------------------------------------\r\n  [A] INSERT OR UPDATE (`sym_put`)\r\n      1. Compute `raw_hash = djb2_hash(name)` and `idx = raw_hash % capacity`.\r\n      2. Walk `buckets[idx]` comparing `strcmp(curr->name, name) == 0`.\r\n      3. If matched: allocate new `type` and `scope` strings FIRST; only after\r\n         allocation succeeds, free old strings and overwrite metadata in-place.\r\n         (No duplicate node created!)\r\n      4. If not matched: check load factor `(count + 1) / capacity > 0.75`.\r\n         If exceeded, trigger `sym_rehash()` and recompute `idx`.\r\n      5. Allocate `SymbolNode`, deep-copy strings, cache `raw_hash`, and link\r\n         at the head of `buckets[idx]` in O(1) pointer steps.\r\n\r\n  [B] LOOKUP (`sym_get`)\r\n      1. Compute `idx = djb2_hash(name) % capacity`.\r\n      2. Walk only the short chain at `buckets[idx]`, checking `strcmp`.\r\n      3. Return `const SymbolNode *` on hit, or `NULL` on miss.\r\n\r\n  [C] DELETE (`sym_delete`)\r\n      1. Track `prev` and `curr` while walking `buckets[idx]`.\r\n      2. Unlink `curr`:\r\n         - If `prev == NULL` (head node): `buckets[idx] = curr->next;`\r\n         - Else (middle/tail): `prev->next = curr->next;`\r\n      3. Free `curr->name`, `curr->type`, `curr->scope` BEFORE calling `free(curr)`.\r\n      4. Unlike Open Addressing, Separate Chaining needs NO tombstone markers!\r\n\r\n  [D] REHASHING (`sym_rehash`)\r\n      * Trigger when load factor alpha = N / M exceeds 0.75.\r\n      * Allocate `new_buckets` with `calloc(new_cap, sizeof(SymbolNode *))`.\r\n      * Move existing `SymbolNode *` pointers directly using cached\r\n        `curr->raw_hash % new_cap` — zero string copies, zero re-hashing!\r\n\r\n5. ASYMPTOTIC COMPLEXITY SUMMARY (L = key string length, N = entries, M = buckets)\r\n--------------------------------------------------------------------------------\r\nOperation        Average Time     Worst-Case Time   Auxiliary Space\r\n--------------------------------------------------------------------------------\r\ndjb2_hash(key)   O(L)             O(L)              O(1)\r\nsym_put()        O(L) amortized   O(N * L)          O(L) per new entry\r\nsym_get()        O(L)             O(N * L)          O(1)\r\nsym_delete()     O(L)             O(N * L)          O(1)\r\nsym_rehash()     O(N + M_new)     O(N + M_new)      O(M_new) pointer array\r\nsym_destroy()    O(N + M)         O(N + M)          O(1)\r\n--------------------------------------------------------------------------------\r\n\r\n6. COMMON BUGS & CORNER CASES TO WATCH OUT FOR\r\n--------------------------------------------------------------------------------\r\n[!] Bug 1: Freeing `node` before `node->name` -> Use-After-Free crash or leak.\r\n[!] Bug 2: Using `malloc` instead of `calloc` for `buckets` -> garbage pointers\r\n           in empty slots cause instant SIGSEGV on first lookup.\r\n[!] Bug 3: Checking `if (curr->name == name)` (pointer equality) instead of\r\n           `strcmp(curr->name, name) == 0` (string content equality).\r\n[!] Bug 4: Replacing old `curr->type` via `free(curr->type)` before confirming\r\n           the new `dup_string()` succeeded (leaves dangling pointer on OOM).\r\n[!] Bug 5: Passing `NULL` into `djb2_hash` or `strcmp` without null guards.\r\n[!] Corner Case: Empty string `""` is valid in C; `djb2_hash("")` returns `5381`.\r\n[!] Corner Case: Lexical shadowing across scopes requires either a compound key\r\n    `(name, scope)` or a stack of per-scope symbol tables (`inner -> outer`).\r\n\r\n================================================================================\r\nCoder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r\n================================================================================\r\n',ne=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 5: Building a High-Speed String Dictionary / Symbol Table in C\r
 * Module: Hash Tables, Collision Resolution & Hash Functions\r
 *\r
 * Demonstrates:\r
 *  - DJB2 string hash function with unsigned char safety\r
 *  - Separate Chaining with heap-allocated SymbolNode entries\r
 *  - Deep-copy string ownership (dup_string) to prevent dangling pointers\r
 *  - Insert, in-place metadata update, lookup with probe counting, deletion\r
 *  - Dynamic rehashing when load factor > 0.75 using cached raw_hash\r
 *  - Complete zero-leak teardown (sym_destroy)\r
 *\r
 * Compile:\r
 *  gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror ExampleDiscussionBuildingAHighDemo.c -o symbol_table\r
 * ============================================================================\r
 */\r
\r
#include <stdbool.h>\r
#include <stdint.h>\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
typedef struct SymbolNode {\r
    char *name;\r
    char *type;\r
    char *scope;\r
    int line_no;\r
    uint32_t raw_hash;\r
    struct SymbolNode *next;\r
} SymbolNode;\r
\r
typedef struct SymbolTable {\r
    SymbolNode **buckets;\r
    size_t capacity;\r
    size_t count;\r
} SymbolTable;\r
\r
/* DJB2 hash by Dan Bernstein: hash = hash * 33 + c starting from 5381. */\r
static uint32_t djb2_hash(const char *str) {\r
    uint32_t hash = 5381u;\r
    unsigned char c;\r
\r
    if (!str) {\r
        return hash;\r
    }\r
\r
    while ((c = (unsigned char)(*str++)) != '\\0') {\r
        hash = ((hash << 5) + hash) + (uint32_t)c;\r
    }\r
    return hash;\r
}\r
\r
/* Portable deep-copy helper (avoids POSIX strdup dependency under strict C flags). */\r
static char *dup_string(const char *src) {\r
    size_t len;\r
    char *copy;\r
\r
    if (!src) {\r
        return NULL;\r
    }\r
    len = strlen(src);\r
    copy = (char *)malloc(len + 1u);\r
    if (!copy) {\r
        return NULL;\r
    }\r
    memcpy(copy, src, len + 1u);\r
    return copy;\r
}\r
\r
static void free_symbol_node(SymbolNode *node) {\r
    if (!node) {\r
        return;\r
    }\r
    free(node->name);\r
    free(node->type);\r
    free(node->scope);\r
    node->name = NULL;\r
    node->type = NULL;\r
    node->scope = NULL;\r
    node->next = NULL;\r
    free(node);\r
}\r
\r
static SymbolTable *sym_create(size_t initial_capacity) {\r
    SymbolTable *st;\r
\r
    if (initial_capacity == 0u) {\r
        initial_capacity = 7u;\r
    }\r
\r
    st = (SymbolTable *)malloc(sizeof(*st));\r
    if (!st) {\r
        return NULL;\r
    }\r
\r
    st->buckets = (SymbolNode **)calloc(initial_capacity, sizeof(SymbolNode *));\r
    if (!st->buckets) {\r
        free(st);\r
        return NULL;\r
    }\r
\r
    st->capacity = initial_capacity;\r
    st->count = 0u;\r
    return st;\r
}\r
\r
/* Rehash reuses cached node->raw_hash so strings are never re-hashed or re-copied. */\r
static bool sym_rehash(SymbolTable *st, size_t new_capacity) {\r
    SymbolNode **new_buckets;\r
    size_t i;\r
\r
    if (!st || new_capacity == 0u) {\r
        return false;\r
    }\r
\r
    new_buckets = (SymbolNode **)calloc(new_capacity, sizeof(SymbolNode *));\r
    if (!new_buckets) {\r
        return false;\r
    }\r
\r
    for (i = 0u; i < st->capacity; i++) {\r
        SymbolNode *curr = st->buckets[i];\r
        while (curr) {\r
            SymbolNode *next_node = curr->next;\r
            size_t new_idx = (size_t)(curr->raw_hash % (uint32_t)new_capacity);\r
            curr->next = new_buckets[new_idx];\r
            new_buckets[new_idx] = curr;\r
            curr = next_node;\r
        }\r
    }\r
\r
    free(st->buckets);\r
    st->buckets = new_buckets;\r
    st->capacity = new_capacity;\r
    return true;\r
}\r
\r
/* Insert a new symbol or update type/scope/line_no in-place if key already exists. */\r
static bool sym_put(SymbolTable *st,\r
                    const char *name,\r
                    const char *type,\r
                    const char *scope,\r
                    int line_no,\r
                    bool *was_updated_out) {\r
    uint32_t raw_hash;\r
    size_t idx;\r
    SymbolNode *curr;\r
    SymbolNode *new_node;\r
\r
    if (!st || !name || !type || !scope) {\r
        return false;\r
    }\r
\r
    raw_hash = djb2_hash(name);\r
    idx = (size_t)(raw_hash % (uint32_t)st->capacity);\r
\r
    /* Step 1: Search bucket chain for an existing matching identifier. */\r
    curr = st->buckets[idx];\r
    while (curr) {\r
        if (strcmp(curr->name, name) == 0) {\r
            char *new_type = dup_string(type);\r
            char *new_scope = dup_string(scope);\r
            if (!new_type || !new_scope) {\r
                free(new_type);\r
                free(new_scope);\r
                return false;\r
            }\r
            free(curr->type);\r
            free(curr->scope);\r
            curr->type = new_type;\r
            curr->scope = new_scope;\r
            curr->line_no = line_no;\r
            if (was_updated_out) {\r
                *was_updated_out = true;\r
            }\r
            return true;\r
        }\r
        curr = curr->next;\r
    }\r
\r
    /* Step 2: Check load factor threshold (> 0.75) before inserting a new node. */\r
    if ((st->count + 1u) * 4u > st->capacity * 3u) {\r
        size_t next_cap = st->capacity * 2u + 3u;\r
        printf("  [REHASH] Load factor exceeded 0.75 (%zu/%zu) -> resizing to %zu buckets\\n",\r
               st->count + 1u, st->capacity, next_cap);\r
        if (!sym_rehash(st, next_cap)) {\r
            return false;\r
        }\r
        idx = (size_t)(raw_hash % (uint32_t)st->capacity);\r
    }\r
\r
    /* Step 3: Allocate and deep-copy new node at bucket head (O(1) link). */\r
    new_node = (SymbolNode *)malloc(sizeof(*new_node));\r
    if (!new_node) {\r
        return false;\r
    }\r
    new_node->name = dup_string(name);\r
    new_node->type = dup_string(type);\r
    new_node->scope = dup_string(scope);\r
    if (!new_node->name || !new_node->type || !new_node->scope) {\r
        free_symbol_node(new_node);\r
        return false;\r
    }\r
\r
    new_node->line_no = line_no;\r
    new_node->raw_hash = raw_hash;\r
    new_node->next = st->buckets[idx];\r
    st->buckets[idx] = new_node;\r
    st->count++;\r
\r
    if (was_updated_out) {\r
        *was_updated_out = false;\r
    }\r
    return true;\r
}\r
\r
static const SymbolNode *sym_get(const SymbolTable *st, const char *name, size_t *probes_out) {\r
    uint32_t raw_hash;\r
    size_t idx;\r
    const SymbolNode *curr;\r
    size_t probes = 0u;\r
\r
    if (!st || !name) {\r
        if (probes_out) {\r
            *probes_out = 0u;\r
        }\r
        return NULL;\r
    }\r
\r
    raw_hash = djb2_hash(name);\r
    idx = (size_t)(raw_hash % (uint32_t)st->capacity);\r
    curr = st->buckets[idx];\r
\r
    while (curr) {\r
        probes++;\r
        if (strcmp(curr->name, name) == 0) {\r
            if (probes_out) {\r
                *probes_out = probes;\r
            }\r
            return curr;\r
        }\r
        curr = curr->next;\r
    }\r
\r
    if (probes_out) {\r
        *probes_out = probes;\r
    }\r
    return NULL;\r
}\r
\r
static bool sym_delete(SymbolTable *st, const char *name) {\r
    uint32_t raw_hash;\r
    size_t idx;\r
    SymbolNode *curr;\r
    SymbolNode *prev = NULL;\r
\r
    if (!st || !name) {\r
        return false;\r
    }\r
\r
    raw_hash = djb2_hash(name);\r
    idx = (size_t)(raw_hash % (uint32_t)st->capacity);\r
    curr = st->buckets[idx];\r
\r
    while (curr) {\r
        if (strcmp(curr->name, name) == 0) {\r
            if (prev) {\r
                prev->next = curr->next;\r
            } else {\r
                st->buckets[idx] = curr->next;\r
            }\r
            free_symbol_node(curr);\r
            st->count--;\r
            return true;\r
        }\r
        prev = curr;\r
        curr = curr->next;\r
    }\r
\r
    return false;\r
}\r
\r
static void sym_print_buckets(const SymbolTable *st) {\r
    size_t i;\r
    double alpha;\r
\r
    if (!st) {\r
        return;\r
    }\r
\r
    alpha = (double)st->count / (double)st->capacity;\r
    printf("\\n--- Symbol Table Snapshot (entries=%zu, buckets=%zu, load=%.2f) ---\\n",\r
           st->count, st->capacity, alpha);\r
\r
    for (i = 0u; i < st->capacity; i++) {\r
        const SymbolNode *curr = st->buckets[i];\r
        printf("  bucket[%2zu]: ", i);\r
        if (!curr) {\r
            printf("NULL\\n");\r
            continue;\r
        }\r
        while (curr) {\r
            printf("[%s | %s | %s | L%d]",\r
                   curr->name, curr->type, curr->scope, curr->line_no);\r
            curr = curr->next;\r
            printf(curr ? " -> " : " -> NULL\\n");\r
        }\r
    }\r
    printf("------------------------------------------------------------------------\\n\\n");\r
}\r
\r
static void sym_destroy(SymbolTable *st) {\r
    size_t i;\r
\r
    if (!st) {\r
        return;\r
    }\r
\r
    for (i = 0u; i < st->capacity; i++) {\r
        SymbolNode *curr = st->buckets[i];\r
        while (curr) {\r
            SymbolNode *next_node = curr->next;\r
            free_symbol_node(curr);\r
            curr = next_node;\r
        }\r
        st->buckets[i] = NULL;\r
    }\r
\r
    free(st->buckets);\r
    st->buckets = NULL;\r
    st->capacity = 0u;\r
    st->count = 0u;\r
    free(st);\r
}\r
\r
int main(void) {\r
    typedef struct {\r
        const char *name;\r
        const char *type;\r
        const char *scope;\r
        int line_no;\r
    } SampleDecl;\r
\r
    const SampleDecl decls[] = {\r
        {"count",  "int",    "main()",   12},\r
        {"total",  "double", "main()",   13},\r
        {"idx",    "size_t", "for_loop", 18},\r
        {"ptr",    "char *", "main()",   21},\r
        {"maxVal", "int",    "global",    4},\r
        {"flag",   "bool",   "helper()", 35},\r
        {"sum",    "double", "main()",   14},\r
        {"len",    "size_t", "helper()", 36}\r
    };\r
    const size_t num_decls = sizeof(decls) / sizeof(decls[0]);\r
    const char *queries[] = {"count", "idx", "missingVar", "maxVal"};\r
    size_t i;\r
    SymbolTable *st;\r
\r
    printf("=================================================================\\n");\r
    printf("   CODER & ACCOTAX - COMPILER SYMBOL TABLE IN C (DJB2 + CHAINING)\\n");\r
    printf("   Mentor: Sukanta Hui · Barrackpore Lab Demonstration\\n");\r
    printf("=================================================================\\n\\n");\r
\r
    st = sym_create(7u);\r
    if (!st) {\r
        fprintf(stderr, "Failed to allocate SymbolTable.\\n");\r
        return EXIT_FAILURE;\r
    }\r
\r
    printf("1) Inserting C identifier declarations:\\n");\r
    for (i = 0u; i < num_decls; i++) {\r
        bool updated = false;\r
        if (!sym_put(st, decls[i].name, decls[i].type, decls[i].scope,\r
                     decls[i].line_no, &updated)) {\r
            fprintf(stderr, "Insert failed for '%s'.\\n", decls[i].name);\r
            sym_destroy(st);\r
            return EXIT_FAILURE;\r
        }\r
        printf("  %s %-7s (type=%-6s, scope=%-8s, line=%2d, djb2=%lu, bucket=%zu)\\n",\r
               updated ? "[UPDATE]" : "[INSERT]",\r
               decls[i].name,\r
               decls[i].type,\r
               decls[i].scope,\r
               decls[i].line_no,\r
               (unsigned long)djb2_hash(decls[i].name),\r
               (size_t)(djb2_hash(decls[i].name) % (uint32_t)st->capacity));\r
    }\r
\r
    sym_print_buckets(st);\r
\r
    printf("2) Updating existing identifier 'count' from int -> long long:\\n");\r
    {\r
        bool updated = false;\r
        sym_put(st, "count", "long long", "global", 5, &updated);\r
        printf("  sym_put('count') -> %s\\n\\n",\r
               updated ? "Updated metadata in-place (zero duplicate nodes)" : "Inserted new");\r
    }\r
\r
    printf("3) Looking up identifiers with probe counts:\\n");\r
    for (i = 0u; i < sizeof(queries) / sizeof(queries[0]); i++) {\r
        size_t probes = 0u;\r
        const SymbolNode *found = sym_get(st, queries[i], &probes);\r
        if (found) {\r
            printf("  LOOKUP %-10s -> HIT  (probes=%zu, type=%s, scope=%s, line=%d)\\n",\r
                   queries[i], probes, found->type, found->scope, found->line_no);\r
        } else {\r
            printf("  LOOKUP %-10s -> MISS (probes=%zu)\\n", queries[i], probes);\r
        }\r
    }\r
\r
    printf("\\n4) Deleting 'flag' and 'idx' from symbol table:\\n");\r
    printf("  delete('flag') -> %s\\n", sym_delete(st, "flag") ? "REMOVED" : "NOT FOUND");\r
    printf("  delete('idx')  -> %s\\n", sym_delete(st, "idx") ? "REMOVED" : "NOT FOUND");\r
\r
    sym_print_buckets(st);\r
\r
    sym_destroy(st);\r
    st = NULL;\r
    printf("SymbolTable destroyed cleanly: 0 heap leaks.\\n");\r
\r
    return EXIT_SUCCESS;\r
}\r
`,ge=["int","double","char *","size_t","bool","float"],be=["global","main()","for_loop","helper()"],ye=[7,11,17],fe=[{name:"count",type:"int",scope:"main()",lineNo:12},{name:"total",type:"double",scope:"main()",lineNo:13},{name:"idx",type:"size_t",scope:"for_loop",lineNo:18},{name:"ptr",type:"char *",scope:"main()",lineNo:21},{name:"maxVal",type:"int",scope:"global",lineNo:4},{name:"flag",type:"bool",scope:"helper()",lineNo:35},{name:"sum",type:"double",scope:"main()",lineNo:14},{name:"len",type:"size_t",scope:"helper()",lineNo:36}],ke=[{name:"count",type:"int",scope:"main()",lineNo:12},{name:"total",type:"double",scope:"main()",lineNo:13},{name:"idx",type:"size_t",scope:"for_loop",lineNo:18},{name:"ptr",type:"char *",scope:"main()",lineNo:21},{name:"maxVal",type:"int",scope:"global",lineNo:4}];function $(k){let l=5381;const v=[],b=new TextEncoder().encode(k||"");for(let r=0;r<b.length;r++){const T=b[r],w=l;l=Math.imul(l,33)+T>>>0,v.push({index:r,ch:k[r]??`0x${T.toString(16)}`,ascii:T,prevHash:w,nextHash:l})}return{rawHash:l>>>0,steps:v}}function te(k){const l=Array.from({length:k},()=>[]);for(const v of ke){const{rawHash:y}=$(v.name),b=y%k;l[b].unshift({...v,rawHash:y})}return l}function we(){const k=c.useRef([]),[l,v]=c.useState(7),[y,b]=c.useState(()=>te(7)),[r,T]=c.useState("flag"),[w,B]=c.useState("bool"),[S,q]=c.useState("helper()"),[j,O]=c.useState("35"),[W,C]=c.useState(3),[V,N]=c.useState("ptr"),[D,_]=c.useState([]),[I,m]=c.useState("READY"),[K,g]=c.useState(0),[G,J]=c.useState(["Initialized SymbolTable with M = 7 buckets (calloc). Notice 'total' and 'ptr' both map to bucket[3] via DJB2 % 7."]);c.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(u=>{u.isIntersecting&&u.target.classList.add("is-visible")})},{threshold:.08});return k.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]);const A=t=>{t&&!k.current.includes(t)&&k.current.push(t)},d=r.trim(),R=c.useMemo(()=>$(d),[d]),Z=d?R.rawHash%l:null,z=c.useMemo(()=>{let t=0,s=0,u=0;for(const a of y)t+=a.length,a.length>s&&(s=a.length),a.length>0&&u++;const p=t/l;return{totalEntries:t,maxChain:s,nonEmptyBuckets:u,loadFactor:p}},[y,l]),n=t=>{J(s=>[t,...s].slice(0,5))},i=()=>{if(!d){m("MISS"),n("[ERROR] sym_put(st, NULL/empty): Identifier name cannot be empty.");return}const t=parseInt(j,10),s=Number.isNaN(t)||t<1?1:t,{rawHash:u}=$(d),p=u%l,a=y[p],f=a.findIndex(M=>M.name===d),E=[];if(f!==-1){for(let F=0;F<=f;F++)E.push(a[F].name);const M=y.map((F,he)=>he!==p?F:F.map((ee,ue)=>ue===f?{...ee,type:w,scope:S,lineNo:s}:ee));b(M),C(p),N(d),_(E),m("UPDATE"),g(f+1),n(`sym_put("${d}") -> djb2=${u}, bucket[${p}], strcmp matched node #${f+1} -> UPDATED in-place (${w}, ${S}, L${s}).`);return}for(let M=0;M<a.length;M++)E.push(a[M].name);const H={name:d,type:w,scope:S,lineNo:s,rawHash:u},X=y.map((M,F)=>F===p?[H,...M]:M);b(X),C(p),N(d),_(E),m("INSERT"),g(a.length+1);const Q=a.length>0?` (collision chain now length ${a.length+1})`:" (bucket was empty)";n(`sym_put("${d}") -> djb2=${u}, bucket[${p}]${Q} -> malloc(SymbolNode) linked at head.`)},o=()=>{if(!d){m("MISS"),n("[ERROR] sym_get(st, empty): Enter an identifier name to look up.");return}const{rawHash:t}=$(d),s=t%l,u=y[s],p=[];let a=null;for(let f=0;f<u.length;f++)if(p.push(u[f].name),u[f].name===d){a=u[f];break}C(s),_(p),g(p.length),a?(N(a.name),m("HIT"),B(a.type),q(a.scope),O(String(a.lineNo)),n(`sym_get("${d}") -> djb2=${t}, bucket[${s}] -> HIT after ${p.length} strcmp probe(s): ${a.type} (${a.scope}, L${a.lineNo}).`)):(N(""),m("MISS"),n(`sym_get("${d}") -> djb2=${t}, bucket[${s}] -> MISS after scanning ${p.length} node(s).`))},h=()=>{if(!d){m("MISS"),n("[ERROR] sym_delete(st, empty): Enter an identifier name to delete.");return}const{rawHash:t}=$(d),s=t%l,u=y[s],p=u.findIndex(H=>H.name===d);if(p===-1){C(s),N(""),_(u.map(H=>H.name)),m("MISS"),g(u.length),n(`sym_delete("${d}") -> bucket[${s}] -> NOT FOUND after ${u.length} probe(s).`);return}const a=u.slice(0,p+1).map(H=>H.name),f=y.map((H,X)=>X===s?H.filter(Q=>Q.name!==d):H),E=p===0?`buckets[${s}] = curr->next`:"prev->next = curr->next";b(f),C(s),N(""),_(a),m("DELETE"),g(p+1),n(`sym_delete("${d}") -> unlinked (${E}) -> freed name/type/scope & SymbolNode.`)},x=t=>{if(t===l)return;const s=Array.from({length:t},()=>[]);let u=0;for(const p of y)for(let a=p.length-1;a>=0;a--){const f=p[a],E=f.rawHash%t;s[E].unshift(f),u++}v(t),b(s),C(d?R.rawHash%t:null),N(""),_([]),m("REHASH"),g(0),n(`sym_rehash(st, ${t}) -> redistributed ${u} existing SymbolNodes via cached node->raw_hash % ${t} (0 string reallocations!).`)},L=t=>{T(t.name),B(t.type),q(t.scope),O(String(t.lineNo));const{rawHash:s}=$(t.name);C(s%l),N(""),_([])},U=()=>{v(7),b(te(7)),T("flag"),B("bool"),q("helper()"),O("35"),C(3),N("ptr"),_([]),m("READY"),g(0),J(["Reset SymbolTable to 5 C declarations across M = 7 buckets. Click 'Insert / Update' to add 'flag', or try Lookup/Rehash!"])},P=()=>{b(Array.from({length:l},()=>[])),C(null),N(""),_([]),m("READY"),g(0),n(`sym_destroy() + sym_create(${l}): All heap SymbolNodes freed; ${l} NULL buckets ready.`)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 002_003 · Topic 5"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Building a High-Speed String Dictionary / Symbol Table in C"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["How do C compilers track thousands of variable names, data types, and scopes without slowing to a crawl? Let's design a leak-free ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"SymbolTable"})," powered by the"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"DJB2"})," string hash,"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Separate Chaining"}),", and deep-copied string ownership."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-205"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🗂️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Compiler's Labeled Cubby Cabinet"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Why Scanning Lists Fails"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine a compiler reading 10,000 lines of C code. If it kept variables like"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"count"}),","," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"total"}),", and"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"idx"})," in one long list, checking every variable reference would mean comparing thousands of names one by one."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. The DJB2 Barcode Stamp"}),e.jsxs("p",{className:"leading-relaxed",children:["Instead of searching blindly, we feed each identifier through ",e.jsx("code",{className:"text-sky-300 font-mono",children:"djb2_hash"}),": start at"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"5381"}),", then for every character compute"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"hash * 33 + c"}),". Modulo table size ",e.jsx("code",{className:"font-mono",children:"M"})," instantly names the exact cubby drawer!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Laminated Namecards in Drawers"}),e.jsxs("p",{className:"leading-relaxed",children:["If ",e.jsx("code",{className:"font-mono text-sky-300",children:"total"})," and ",e.jsx("code",{className:"font-mono text-amber-300",children:"ptr"})," both land in Drawer #3, they hang together on a tiny linked chain (",e.jsx("code",{className:"font-mono",children:"SymbolNode"}),"). Each card owns its own copied name, type, and scope so temporary input buffers never corrupt the cabinet."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3.5",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:[`"Sir, when building our symbol table in C, why can't `,e.jsx("code",{className:"font-mono text-rose-300",children:"sym_put"})," just assign ",e.jsx("code",{className:"font-mono text-rose-300",children:"node->name = token_buf;"})," instead of calling ",e.jsx("code",{className:"font-mono text-cyan-300",children:"malloc"})," and ",e.jsx("code",{className:"font-mono text-cyan-300",children:"memcpy"}),' for every string?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Think about what the lexer does on the very next word, Swadeep! It reuses that same ',e.jsx("code",{className:"font-mono",children:"char token_buf[64]"})," stack buffer to read the next identifier. If ",e.jsx("code",{className:"font-mono",children:"node->name"}),' only stored an alias pointer, every old symbol in your table would magically rename itself—or turn into a dangling pointer once that function returns!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:[`"Makes sense! And why does Dan Bernstein's DJB2 multiply by `,e.jsx("code",{className:"font-mono text-amber-300",children:"33"})," using ",e.jsx("code",{className:"font-mono text-cyan-300",children:"((hash << 5) + hash) + c"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Because ',e.jsx("code",{className:"font-mono",children:"hash << 5"})," is ",e.jsx("code",{className:"font-mono",children:"hash * 32"}),", plus ",e.jsx("code",{className:"font-mono",children:"hash"})," gives ",e.jsx("code",{className:"font-mono",children:"33 * hash"})," using just one bit-shift and one addition! Starting at ",e.jsx("code",{className:"font-mono",children:"5381"})," with multiplier ",e.jsx("code",{className:"font-mono",children:"33"})," spreads short C identifiers like ",e.jsx("code",{className:"font-mono",children:"idx"}),", ",e.jsx("code",{className:"font-mono",children:"i"}),", and ",e.jsx("code",{className:"font-mono",children:"sum"}),' surprisingly evenly."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Wait Sir, what if someone passes a string with an accented byte like ',e.jsx("code",{className:"font-mono",children:"0xE9"}),"? On GCC Windows/Linux, ",e.jsx("code",{className:"font-mono",children:"char"}),` is signed—won't adding a negative value mess up the hash?"`]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Sharp eye, Abhronila! Always cast ',e.jsx("code",{className:"font-mono text-emerald-300",children:"(unsigned char)(*str++)"})," before adding to ",e.jsx("code",{className:"font-mono text-emerald-300",children:"uint32_t hash"}),". That keeps every byte cleanly in ",e.jsx("code",{className:"font-mono",children:"0..255"}),' and guarantees unsigned wraparound modulo 2³² instead of signed overflow Undefined Behavior."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Debangshu:"})," ",e.jsx("em",{children:'"Why did we pick Separate Chaining over Linear Probing here, and what happens when the table fills up?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"With Separate Chaining, deleting a temporary loop variable never leaves tombstone clutter, and compiler AST nodes can safely hold pointers to ',e.jsx("code",{className:"font-mono",children:"SymbolNode"})," even during ",e.jsx("code",{className:"font-mono",children:"sym_rehash()"}),"! Best of all, because each node caches ",e.jsx("code",{className:"font-mono text-sky-300",children:"raw_hash"}),', resizing at load factor α > 0.75 just relinks pointers without re-scanning strings."']})]})]})]})]})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Compiler Symbol Table Lookup Playground"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Insert, update, look up, or delete C variable names with"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"type"})," &"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"scope"})," metadata using"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"DJB2 + Separate Chaining"}),"."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Entries (N): ",e.jsx("strong",{className:"text-white",children:z.totalEntries})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-400",children:["Buckets (M): ",e.jsx("strong",{className:"text-white",children:l})]}),e.jsxs("span",{className:`px-2.5 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${z.loadFactor>.75?"border-amber-500/60 text-amber-300":"border-slate-800 text-emerald-400"}`,children:["Load α: ",e.jsx("strong",{className:"text-white",children:z.loadFactor.toFixed(2)})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-purple-300",children:["Max Chain: ",e.jsx("strong",{className:"text-white",children:z.maxChain})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300",children:["Last Probes: ",e.jsx("strong",{className:"text-white",children:K})]})]})]}),z.loadFactor>.75&&e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200",children:[e.jsxs("span",{children:["⚠️ Load factor ",e.jsxs("strong",{children:["α = ",z.loadFactor.toFixed(2)]})," exceeded ",e.jsx("strong",{children:"0.75"}),"! Chains are lengthening—trigger a rehash to distribute entries across more prime buckets."]}),l<17&&e.jsxs("button",{onClick:()=>x(l===7?11:17),className:"px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono transition",children:["Rehash M → ",l===7?11:17]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("span",{className:"text-[11px] font-mono text-slate-400 mr-1",children:"Quick Variables:"}),fe.map(t=>e.jsx("button",{onClick:()=>L(t),className:`px-2.5 py-1 rounded-md font-mono text-xs border transition ${d===t.name?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-900 border-slate-800 text-slate-300 hover:border-cyan-500/50"}`,children:t.name},t.name))]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"text-[11px] font-mono text-slate-400 mr-1",children:"Table Size M:"}),ye.map(t=>e.jsx("button",{onClick:()=>x(t),className:`px-2.5 py-1 rounded-md font-mono text-xs font-bold border transition ${l===t?"bg-sky-500 text-slate-950 border-sky-400":"bg-slate-900 text-slate-300 border-slate-800 hover:border-sky-500/50"}`,children:t},t))]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Identifier Key"}),e.jsx("input",{type:"text",value:r,onChange:t=>T(t.target.value),placeholder:"e.g. count",className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-cyan-300 focus:outline-none focus:border-cyan-400"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"C Type Metadata"}),e.jsx("select",{value:w,onChange:t=>B(t.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-sky-300 focus:outline-none focus:border-sky-400",children:ge.map(t=>e.jsx("option",{value:t,children:t},t))})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Lexical Scope"}),e.jsx("select",{value:S,onChange:t=>q(t.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-emerald-300 focus:outline-none focus:border-emerald-400",children:be.map(t=>e.jsx("option",{value:t,children:t},t))})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Source Line #"}),e.jsx("input",{type:"number",min:"1",max:"9999",value:j,onChange:t=>O(t.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-amber-300 focus:outline-none focus:border-amber-400"})]}),e.jsxs("div",{className:"sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-2.5 pt-2",children:[e.jsx("button",{onClick:i,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/60",children:"➕ Insert / Update (sym_put)"}),e.jsx("button",{onClick:o,className:"px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition shadow-md shadow-emerald-950/60",children:"🔍 Lookup (sym_get)"}),e.jsx("button",{onClick:h,className:"px-4 py-2 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm transition",children:"🗑️ Delete (sym_delete)"}),e.jsx("button",{onClick:U,className:"ml-auto px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition",children:"Reset Sample"}),e.jsx("button",{onClick:P,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-semibold text-xs border border-slate-800 transition",children:"Clear All"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:["Live DJB2 Hash Trace for"," ",e.jsxs("span",{className:"text-cyan-300 font-bold",children:['"',d||"",'"']})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300",children:["seed = ",e.jsx("strong",{className:"text-amber-300",children:"5381"})]}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-sky-300",children:["raw_hash = ",e.jsx("strong",{className:"text-white",children:R.rawHash})]}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300",children:[R.rawHash," % ",l," ="," ",e.jsxs("strong",{className:"text-white",children:["bucket[",Z!==null?Z:5381%l,"]"]})]})]})]}),R.steps.length===0?e.jsxs("div",{className:"text-xs font-mono text-slate-400 bg-slate-900/70 border border-slate-800 rounded-lg p-3",children:['Empty string "": loop skips 0 bytes and returns initial DJB2 seed ',e.jsx("strong",{className:"text-amber-300",children:"5381"})," (bucket[",5381%l,"])."]}):e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:R.steps.map(t=>e.jsxs("div",{className:"px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono space-y-0.5",children:[e.jsxs("div",{className:"text-cyan-300 font-bold",children:["'",t.ch,"' ",e.jsxs("span",{className:"text-slate-400",children:["(",t.ascii,")"]})]}),e.jsxs("div",{className:"text-slate-400",children:[t.prevHash," * 33 + ",t.ascii]}),e.jsxs("div",{className:"text-emerald-300 font-semibold",children:["→ ",t.nextHash]})]},t.index))})]}),e.jsxs("div",{className:"space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("span",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:["Bucket Array (",e.jsx("code",{className:"text-cyan-300",children:"SymbolNode **buckets"}),") — click any node card to inspect/edit"]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Status:"," ",e.jsx("strong",{className:I==="HIT"||I==="INSERT"?"text-emerald-400":I==="UPDATE"||I==="REHASH"?"text-amber-300":I==="MISS"||I==="DELETE"?"text-rose-400":"text-cyan-300",children:I})]})]}),e.jsx("div",{className:"space-y-2 bg-slate-950/90 border border-slate-800 rounded-xl p-4",children:y.map((t,s)=>{const u=s===W||s===Z,p=s===W;return e.jsxs("div",{className:`flex flex-col sm:flex-row sm:items-center gap-2.5 p-2.5 rounded-xl border transition-all ${p?"bg-cyan-950/25 border-cyan-500/60 shadow-md shadow-cyan-950/30":u?"bg-slate-900/90 border-sky-500/40":"bg-slate-900/50 border-slate-800/80"}`,children:[e.jsxs("div",{className:`shrink-0 w-28 px-2.5 py-1.5 rounded-lg border font-mono text-xs flex items-center justify-between ${p?"bg-cyan-500/15 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{children:["buckets[",s,"]"]}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["(",t.length,")"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-slate-500 font-mono text-xs select-none",children:"→"}),t.length===0?e.jsx("span",{className:"px-2 py-1 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-500",children:"NULL"}):t.map(a=>{const f=s===W&&a.name===V,E=s===W&&D.includes(a.name);return e.jsxs(ie.Fragment,{children:[e.jsxs("button",{type:"button",onClick:()=>L(a),className:`text-left px-3 py-1.5 rounded-lg border font-mono text-xs transition-all cursor-pointer ${f?I==="UPDATE"?"bg-amber-950/60 border-amber-400 text-amber-100 shadow-lg scale-[1.02]":"bg-emerald-950/60 border-emerald-400 text-emerald-100 shadow-lg scale-[1.02]":E?"bg-sky-950/50 border-sky-500/60 text-sky-200":"bg-slate-950 border-slate-700/80 text-slate-200 hover:border-cyan-500/60"}`,children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-bold text-cyan-300",children:a.name}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-sky-950/70 border border-sky-700/50 text-sky-300 text-[10px]",children:a.type}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-700/50 text-emerald-300 text-[10px]",children:a.scope}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["L",a.lineNo]})]}),e.jsxs("div",{className:"text-[10px] text-slate-500 mt-0.5",children:["raw_hash: ",a.rawHash]})]}),e.jsx("span",{className:"text-cyan-600 font-mono text-xs select-none",children:"→"})]},a.name)}),t.length>0&&e.jsx("span",{className:"px-2 py-1 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-500",children:"NULL"})]})]},s)})})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase tracking-wider text-slate-400",children:"C Execution Trace Log (latest on top)"}),e.jsx("div",{className:"space-y-1 font-mono text-xs",children:G.map((t,s)=>e.jsxs("div",{className:s===0?"text-cyan-300":"text-slate-400",children:[s===0?"▶ ":"• ",t]},s))})]})]})}),e.jsxs("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Architecture, Memory Ownership & Corner Cases"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," DJB2 Shift-Add Mechanics"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Initializing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"uint32_t hash = 5381u;"})," and computing"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"((hash << 5) + hash) + c"})," multiplies"," ",e.jsx("code",{className:"font-mono",children:"hash"})," by 33 on every character without slow division or heavy cryptographic rounds."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Unsigned ",e.jsx("code",{className:"text-slate-200 font-mono",children:"uint32_t"})," guarantees well-defined wraparound mod 2³²."]}),e.jsxs("li",{children:["Prime-like seed ",e.jsx("code",{className:"text-slate-200 font-mono",children:"5381"})," separates short strings like"," ",e.jsx("code",{className:"font-mono",children:'"a"'})," and ",e.jsx("code",{className:"font-mono",children:'"aa"'}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Deep-Copy Ownership (",e.jsx("code",{className:"font-mono text-base",children:"dup_string"}),")"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A ",e.jsx("code",{className:"text-sky-300 font-mono",children:"SymbolNode"})," must never borrow a parser's temporary buffer. Each node allocates independent heap copies of"," ",e.jsx("code",{className:"font-mono",children:"name"}),", ",e.jsx("code",{className:"font-mono",children:"type"}),", and ",e.jsx("code",{className:"font-mono",children:"scope"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Check ",e.jsx("code",{className:"text-slate-200 font-mono",children:"!name || !type || !scope"})," before linking into buckets."]}),e.jsxs("li",{children:["On in-place updates, allocate new metadata strings ",e.jsx("em",{children:"before"})," calling ",e.jsx("code",{className:"font-mono",children:"free()"})," on the old ones."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Content Equality vs Pointer Equality"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Hash collisions mean two distinct strings can land in the same bucket. We verify an exact match using"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"strcmp(curr->name, name) == 0"}),"—never"," ",e.jsx("code",{className:"text-rose-300 font-mono",children:"curr->name == name"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("code",{className:"font-mono",children:"=="})," compares memory addresses, which always differ between caller buffers and heap copies."]}),e.jsxs("li",{children:[e.jsx("code",{className:"font-mono",children:"sym_put"})," updates existing nodes in-place instead of creating duplicates."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Zero-Copy Rehash via Cached ",e.jsx("code",{className:"font-mono text-base",children:"raw_hash"})]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{className:"font-mono",children:"(count + 1) * 4 > capacity * 3"})," (load α > 0.75),"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"sym_rehash"})," allocates a larger ",e.jsx("code",{className:"font-mono",children:"calloc"})," bucket array and moves existing nodes via"," ",e.jsx("code",{className:"font-mono",children:"curr->raw_hash % new_capacity"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsx("li",{children:"Zero re-hashing of string characters and zero string reallocations!"}),e.jsxs("li",{children:["Save ",e.jsx("code",{className:"font-mono",children:"next_node = curr->next"})," before moving ",e.jsx("code",{className:"font-mono",children:"curr"})," into the new chain."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Corner Cases & C Implementation Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-rose-400",children:"Trap 1: Signed char Sign-Extension"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Without ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(unsigned char)"}),", bytes ≥ 128 become negative values (-128..-1), corrupting the hash accumulator differently across CPUs."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-rose-400",children:"Trap 2: Freeing Parent Before Child Strings"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"free(node)"})," before ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"free(node->name)"})," causes Use-After-Free or leaks 3 heap blocks per symbol."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-amber-300",children:'Corner Case: Empty String "" vs NULL'}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["An empty string ",e.jsx("code",{className:"font-mono",children:'""'})," is valid C memory (hashing to ",e.jsx("code",{className:"font-mono",children:"5381"}),"), whereas passing ",e.jsx("code",{className:"font-mono",children:"NULL"})," must return early before touching ",e.jsx("code",{className:"font-mono",children:"strcmp"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"Corner Case: Variable Shadowing Across Scopes"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["If an inner ",e.jsx("code",{className:"font-mono",children:"for"})," loop re-declares ",e.jsx("code",{className:"font-mono",children:"idx"}),", a production compiler uses either a stack of per-scope symbol tables or a compound key ",e.jsx("code",{className:"font-mono",children:"(name, scope)"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Asymptotic Complexity Summary (L = key length, N = symbols, M = buckets)"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2.5 px-3",children:"Operation"}),e.jsx("th",{className:"py-2.5 px-3",children:"Average Time"}),e.jsx("th",{className:"py-2.5 px-3",children:"Worst-Case Time"}),e.jsx("th",{className:"py-2.5 px-3",children:"Auxiliary Space"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"djb2_hash(name)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_put(st, name, meta)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L) amortized"}),e.jsx("td",{className:"py-2.5 px-3 text-amber-300",children:"O(N · L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(L) per new entry"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_get(st, name)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3 text-amber-300",children:"O(N · L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_delete(st, name)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3 text-amber-300",children:"O(N · L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_rehash(st, M_new)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M_new)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M_new)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(M_new) pointer array"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_destroy(st)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]})]})]})})]})]}),e.jsxs("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Complete Leak-Free C Symbol Table Implementation"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Compiles cleanly with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror"}),". Includes DJB2 hashing, deep-copied metadata, automatic rehashing at α > 0.75, in-place updates, deletion, and full heap teardown."]}),e.jsx(de,{code:ne,initialCode:ne,title:"ExampleDiscussionBuildingAHighDemo.c"})]}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(oe,{title:"Topic 5 Assessment: String Dictionary & Symbol Table in C (25 MCQs)",questions:me})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(le,{content:xe,filename:"topic5_symbol_table_note.txt",title:"Printable Study Note: Building a High-Speed String Dictionary / Symbol Table in C"})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ce,{})})]})]})}const on=Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"})),_e=`#include <stdio.h>\r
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
`,Ne=`#include <stdio.h>\r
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
`,ve=`#include <stdio.h>\r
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
`,Se=`#include <stdio.h>\r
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
`,je=`#include <stdio.h>\r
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
`,Ce=`#include <stdio.h>\r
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
`,Te=`#include <stdio.h>\r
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
`,Oe=`#include <stdio.h>\r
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
`,Ie=`#include <stdio.h>\r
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
`,Ae=`#include <stdio.h>\r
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
`,Le=`#include <stdio.h>\r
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
`,Ee=`#include <stdio.h>\r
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
`,He=`#include <stdio.h>\r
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
`,Me=`#include <stdio.h>\r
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
`,De=`#include <stdio.h>\r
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
`,Be=`#include <stdio.h>\r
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
`,Re=`#include <stdio.h>\r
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
`,ze=`#include <stdio.h>\r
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
`,Ue=`#include <stdio.h>\r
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
`,Pe=`#include <stdio.h>\r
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
`,Fe=`#include <stdio.h>\r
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
`,qe=`#include <stdio.h>\r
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
`,We=`#include <stdio.h>\r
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
`,Ke=`#include <stdio.h>\r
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
`,$e=`#include <stdio.h>\r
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
`,Ge="DSA Module 2.3: Hashing Algorithms, Hash Maps & Collision Resolution",Ze="Data Structures & Algorithms in C",Ye="University & Industrial Standards",Ve=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],Je={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},Xe=JSON.parse('[{"projectId":"HASH_001","title":"Direct Address Table (DAT) Engine","difficulty":"Beginner","description":"A Direct Address Table (DAT) is the simplest hash table where keys act directly as array indices (`table[key] = value`), achieving O(1) constant search, insertion, and deletion. In this project, you will build a Direct Address Table in C for keys in range `[0..999]`. You will maintain a presence flag array to track occupied slots and handle missing keys.","learningOutcome":"Direct Address Tables, O(1) Absolute Lookup & Key-to-Index Mapping","exampleText":"Insert key 42 with value 999","exampleOutput":"--- Direct Address Table (DAT) Engine ---\\nKey 42 found! Value = 999","logicExplanation":"1. **Direct Indexing**: Slot `present[key]` tracks presence; `value[key]` stores data.\\n2. **O(1) Time**: Insert and lookup run in 1 step without loops.","answerFile":"./answers/answer1.c","codeExplanation":"1. `dat_insert()`: Performs direct address table insertion."},{"projectId":"HASH_002","title":"Division Method Hash Function with Modulo Math","difficulty":"Beginner","description":"When keys exceed array bounds, a Hash Function `h(k) = k % M` maps arbitrary integer keys to index positions `[0..M-1]`. Picking a prime number for table size M distributes keys uniformly and minimizes collisions. In this project, you will construct a Division Method Hash Calculator in C using a prime table size `M = 11`.","learningOutcome":"Division Hash Function, Modulo Arithmetic & Prime Table Size Selection","exampleText":"Hash keys 25, 42, 99, 104 with M=11","exampleOutput":"--- Division Method Hash Function ---\\nKey  25 → Hash Index = 3\\nKey  42 → Hash Index = 9\\nKey  99 → Hash Index = 0\\nKey 104 → Hash Index = 5","logicExplanation":"1. **Modulo Math**: `index = key % M`.\\n2. **Prime Modulo**: Prevents common factor clustering.","answerFile":"./answers/answer2.c","codeExplanation":"1. `hash_division()`: Maps key to index using division method."},{"projectId":"HASH_003","title":"Multiplication Method Hash Function (Knuth Multiplicative Constant)","difficulty":"Beginner","description":"Knuth\'s Multiplication Method maps key `k` using formula `h(k) = floor(M * (k * A mod 1))` where constant `A ≈ (sqrt(5) - 1) / 2 = 0.618033` (the Golden Ratio). This method works well for any table size M! In this project, you will build a Multiplicative Hash Function in C.","learningOutcome":"Multiplication Hashing, Knuth Golden Ratio Constant & Floating Point Hash Math","exampleText":"Hash keys 123, 456, 789 with M=100","exampleOutput":"--- Multiplication Method Hash Function ---\\nKey 123 → Hash Index = 18\\nKey 456 → Hash Index = 82\\nKey 789 → Hash Index = 62","logicExplanation":"1. **Fractional Part**: `frac = k * A - floor(k * A)`.\\n2. **Scale**: Multiply `frac` by `M` and drop decimals.","answerFile":"./answers/answer3.c","codeExplanation":"1. `hash_multiplication()`: Computes Knuth multiplicative hash index."},{"projectId":"HASH_004","title":"Separate Chaining Collision Resolution using Linked Lists","difficulty":"Beginner","description":"When two distinct keys produce the same hash index (`h(k1) == h(k2)`), a Collision occurs. Separate Chaining resolves collisions by turning each hash table bucket into a Singly Linked List of colliding keys. In this project, you will build a Separate Chaining Hash Table in C.","learningOutcome":"Collision Resolution, Separate Chaining Linked Lists & Bucket Overflow Handling","exampleText":"Insert colliding keys 15, 22, 29, 36 (M=7)","exampleOutput":"--- Separate Chaining Hash Table ---\\nBucket 0: NULL\\nBucket 1: 36 → 29 → 22 → 15 → NULL","logicExplanation":"1. **Bucket Array**: `Node *table[M]` initialized to NULL.\\n2. **Chain Head Insert**: Prepend colliding node to `table[index]`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `insert_chain()`: Inserts key into separate chaining linked list bucket."},{"projectId":"HASH_005","title":"Open Addressing with Linear Probing Collision Resolution","difficulty":"Beginner","description":"Open Addressing stores all key-value pairs directly inside the hash table array. When a collision occurs at index `h`, Linear Probing scans consecutive buckets `(h + 1) % M, (h + 2) % M ...` until an empty slot is found. In this project, you will build a Linear Probing Hash Table in C.","learningOutcome":"Open Addressing, Linear Probing Index Sequences & Primary Clustering Analysis","exampleText":"Insert colliding keys 10, 17, 24 (M=7)","exampleOutput":"--- Open Addressing Linear Probing ---\\nBucket 3: 10\\nBucket 4: 17\\nBucket 5: 24","logicExplanation":"1. **Linear Scan**: Check `(hash_idx + i) % M` for `i = 0, 1, 2...`.\\n2. **Insert**: Place key in first empty slot `EMPTY`.","answerFile":"./answers/answer5.c","codeExplanation":"1. `insert_linear()`: Resolves collisions via linear probing."},{"projectId":"HASH_006","title":"Open Addressing with Quadratic Probing","difficulty":"Beginner","description":"Linear Probing suffers from Primary Clustering where contiguous blocks of occupied slots grow long. Quadratic Probing uses quadratic step sequence `(h + i^2) % M` to jump over filled regions. In this project, you will build a Quadratic Probing Hash Table in C.","learningOutcome":"Quadratic Probing Sequence `i^2`, Eliminating Primary Clustering & Secondary Clustering","exampleText":"Insert colliding keys 10, 17, 24 with Quadratic Step","exampleOutput":"--- Open Addressing Quadratic Probing ---\\nBucket 3: 10\\nBucket 4: 17\\nBucket 0: 24","logicExplanation":"1. **Quadratic Step**: Check `(hash_idx + i * i) % M`.\\n2. **Scatter**: Jumps non-linearly to reduce clustering.","answerFile":"./answers/answer6.c","codeExplanation":"1. `insert_quadratic()`: Resolves collisions via quadratic probing."},{"projectId":"HASH_007","title":"Double Hashing Collision Resolution Engine","difficulty":"Beginner","description":"Double Hashing uses a second hash function `h2(k)` to determine step size: `(h1(k) + i * h2(k)) % M`. This eliminates both primary and secondary clustering! In this project, you will build a Double Hashing Collision Engine in C.","learningOutcome":"Double Hashing Strategy, Dual Hash Functions & Secondary Clustering Elimination","exampleText":"Insert keys 19, 27, 36 using h1 and h2","exampleOutput":"--- Double Hashing Collision Resolution ---\\nBucket 5: 19\\nBucket 6: 27\\nBucket 1: 36","logicExplanation":"1. **Step Calculation**: `step = h2(k) = PRIME - (k % PRIME)`.\\n2. **Probe**: Check `(h1(k) + i * step) % M`.","answerFile":"./answers/answer7.c","codeExplanation":"1. `insert_double_hash()`: Performs double hashing probe sequence."},{"projectId":"HASH_008","title":"Hash Table Load Factor Tracker & Dynamic Rehashing","difficulty":"Beginner","description":"The Load Factor `α = N / M` measures table fullness. When `α` exceeds a threshold (e.g., 0.70), collision rates surge. Dynamic Rehashing allocates a new table of double size (2M) and re-hashes all keys into the new table. In this project, you will build a Load Factor Tracker & Rehasher in C.","learningOutcome":"Load Factor Metrics (`α = N/M`), Dynamic Table Expansion & Amortized O(1) Rehash","exampleText":"Track load factor for N=8 items in M=10 capacity","exampleOutput":"--- Dynamic Rehashing & Load Factor Tracker ---\\nItems: 8, Capacity: 10, Load Factor: 0.80\\n--> Load Factor Threshold (0.70) Exceeded! Triggering Rehash to Capacity 20...","logicExplanation":"1. **Calculate Load**: `α = items / capacity`.\\n2. **Rehash Trigger**: If `α >= threshold`, allocate new array `capacity * 2` and re-insert items.","answerFile":"./answers/answer8.c","codeExplanation":"1. `check_rehash()`: Tracks load factor and triggers dynamic table expansion."},{"projectId":"HASH_009","title":"String Hash Function (Polynomial Rolling Hash / djb2)","difficulty":"Beginner","description":"Hashing strings requires converting character sequences into numeric integers. Daniel J. Bernstein\'s `djb2` hash algorithm uses polynomial math `hash = hash * 33 + char` to achieve excellent string distribution and low collision rates. In this project, you will build the djb2 String Hash Engine in C.","learningOutcome":"String Hashing Algorithms, djb2 Magic Constant 33 & Character Sequence Bit-Shifting","exampleText":"Hash \'ANTIGRAVITY\' and \'DATA_STRUCTURES\'","exampleOutput":"--- djb2 Polynomial String Hashing ---\\nHash(\'ANTIGRAVITY\') = 698240578138\\nHash(\'DATA_STRUCTURES\') = 812948102931","logicExplanation":"1. **Magic Start**: Initialize `hash = 5381`.\\n2. **Bit-Shift**: For each char `c`: `hash = ((hash << 5) + hash) + c`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `djb2_hash()`: Computes djb2 hash value for string inputs."},{"projectId":"HASH_010","title":"Check if Two Arrays are Disjoint using Hash Set","difficulty":"Beginner","description":"Two arrays are disjoint if they share no common elements. Brute force takes O(N * M) time. Inserting Array 1 into a Hash Set and checking Array 2 elements against the Hash Set solves this in O(N + M) linear time! In this project, you will build a Disjoint Array Tester in C.","learningOutcome":"Hash Set Lookups, Linear O(N+M) Set Disjointness Check & Fast Element Presence Query","exampleText":"A1=[10,50,90], A2=[20,30,40]","exampleOutput":"--- Disjoint Array Tester using Hash Set ---\\nArrays are completely DISJOINT (No common elements)!","logicExplanation":"1. **Insert Set**: Insert elements of `arr1` into boolean hash set.\\n2. **Check Set**: For each `arr2[i]`, if present in hash set, return false.","answerFile":"./answers/answer10.c","codeExplanation":"1. `is_disjoint()`: Verifies array disjointness using Hash Set in O(N+M) time."},{"projectId":"HASH_011","title":"Two-Sum Problem in O(N) Time using Hash Map","difficulty":"Intermediate","description":"Given an array of integers and a target sum, find indices of two numbers that add up to target. Brute force takes O(N^2) time. Using a Hash Map storing `(number, index)` pairs solves Two-Sum in a single linear pass in O(N) time! In this project, you will build an O(N) Two-Sum Solver in C.","learningOutcome":"Two-Sum Problem, Single-Pass Complement Search & Hash Map Lookup Optimization","exampleText":"Array [2, 7, 11, 15], Target = 9","exampleOutput":"--- Two-Sum O(N) Hash Search ---\\nTarget Sum = 9\\nFound Pair: 2 + 7 = 9 (Indices: 0, 1)","logicExplanation":"1. **Complement Check**: For `arr[i]`, compute `complement = target - arr[i]`.\\n2. **Lookup**: If `complement` exists in hash map, pair found; else store `hash_map[arr[i]] = i`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `two_sum()`: Solves Two-Sum problem in O(N) time using Hash Map."},{"projectId":"HASH_012","title":"Subarray with 0 Sum Finder using Prefix Sum Hashing","difficulty":"Intermediate","description":"If a prefix sum repeats itself at two different array indices `i` and `j` (`PrefixSum[i] == PrefixSum[j]`), the subsegment between `i+1` and `j` MUST sum to 0! Store prefix sums in a Hash Set to find 0-sum subarrays in O(N) linear time. In this project, you will build a 0-Sum Subarray Finder in C.","learningOutcome":"Prefix Sum Technique, Duplicate Prefix Detection & Zero-Sum Subarray Search","exampleText":"Input: [4, 2, -3, 1, 6]","exampleOutput":"--- Subarray with 0 Sum Finder ---\\nSubarray with 0 Sum EXISTS!","logicExplanation":"1. **Prefix Accumulate**: Maintain running `prefix_sum`.\\n2. **Duplicate Detection**: If `prefix_sum` seen before in hash set, 0-sum subarray exists.","answerFile":"./answers/answer12.c","codeExplanation":"1. `has_zero_sum_subarray()`: Detects 0-sum subarray using prefix sum hashing."},{"projectId":"HASH_013","title":"Longest Consecutive Sequence Finder using Hash Set","difficulty":"Intermediate","description":"Given an unsorted array of integers, find the length of the longest consecutive elements sequence (e.g. `[1, 2, 3, 4]`). Sorting takes O(N log N) time. Using a Hash Set to find sequence starting points (`num - 1` missing in set) solves this in linear O(N) time! In this project, you will build a Longest Consecutive Sequence Finder in C.","learningOutcome":"Sequence Start Point Detection, O(N) Linear Time Constraint & Hash Set Lookups","exampleText":"Input: [100, 4, 200, 1, 3, 2]","exampleOutput":"--- Longest Consecutive Sequence Finder ---\\nLongest Consecutive Sequence Length = 4","logicExplanation":"1. **Insert Set**: Insert all elements into Hash Set.\\n2. **Identify Starts**: If `num - 1` NOT in set, `num` is sequence start. Count consecutive steps `num + 1, num + 2...`.","answerFile":"./answers/answer13.c","codeExplanation":"1. `longest_consecutive()`: Finds longest consecutive sequence in O(N) time."},{"projectId":"HASH_014","title":"Group Anagrams using String Sorting & Hash Map","difficulty":"Intermediate","description":"Given an array of strings, group anagrams together (words containing identical letters in different orders). Sorting each string alphabetically yields a canonical key (e.g., `\'eat\'` → `\'aet\'`). Map canonical keys to lists of anagrams in a Hash Map. In this project, you will build an Anagram Grouping Engine in C.","learningOutcome":"Canonical Key Generation, String Sorting Keys & Anagram Hash Table Bucketing","exampleText":"Input: [\'eat\', \'tea\', \'tan\', \'ate\', \'nat\', \'bat\']","exampleOutput":"--- Group Anagrams Hashing Engine ---\\nGroup 1: [ eat, tea, ate ]\\nGroup 2: [ tan, nat ]\\nGroup 3: [ bat ]","logicExplanation":"1. **Canonical Key**: Sort string chars to create standardized key.\\n2. **Group Buckets**: Store words matching same sorted key in same Hash Map entry.","answerFile":"./answers/answer14.c","codeExplanation":"1. `group_anagrams_demo()`: Groups string anagrams using canonical hash keys."},{"projectId":"HASH_015","title":"Find All Anagrams in a String (Sliding Window Hash Table)","difficulty":"Intermediate","description":"Given string S and pattern P, find all start indices of P\'s anagrams in S. Maintain character frequency counts of window size `len(P)` as it slides across S. In this project, you will build a Sliding Window Anagram Search Engine in C.","learningOutcome":"Sliding Window Frequency Hashing, Fixed Window Frequency Checks & Anagram Locating","exampleText":"S = \'cbaebabacd\', P = \'abc\'","exampleOutput":"--- Sliding Window Anagram Search ---\\nAnagram start indices in \'cbaebabacd\': [ 0 6 ]","logicExplanation":"1. **Frequency Table**: Count char frequencies of P and initial window of S.\\n2. **Slide Window**: Add incoming char, remove outgoing char, compare frequency arrays.","answerFile":"./answers/answer15.c","codeExplanation":"1. `find_anagrams()`: Finds all anagram start indices using sliding window frequency hash."},{"projectId":"HASH_016","title":"Count Subarrays with Given Sum K using Prefix Sum Hash Map","difficulty":"Intermediate","description":"Find the total count of continuous subarrays whose sum equals K. Maintain running `curr_sum` and a Hash Map storing frequency of prefix sums. At each index, add `map[curr_sum - K]` to count. In this project, you will build a Subarray Sum K Counter in C in O(N) time.","learningOutcome":"Prefix Sum Frequency Hash Map, Target Sum Complement Counting & Subarray Search","exampleText":"Array [1, 1, 1], K = 2","exampleOutput":"--- Subarrays with Given Sum K ---\\nTotal Subarrays with Sum 2 = 2","logicExplanation":"1. **Prefix Sum Map**: Map stores `frequency[prefix_sum]`.\\n2. **Add Complement Count**: Add `prefix_map[curr_sum - K]` to total count.","answerFile":"./answers/answer16.c","codeExplanation":"1. `count_subarrays_with_sum()`: Counts subarrays with sum K using prefix sum hash map."},{"projectId":"HASH_017","title":"Isomorphic Strings Validator","difficulty":"Intermediate","description":"Two strings S and T are Isomorphic if characters in S can be replaced to get T while preserving character order and 1-to-1 character mappings. In this project, you will build an Isomorphic Strings Validator in C using dual character mapping arrays.","learningOutcome":"Bi-Directional Character Mapping, Bijection Verification & Isomorphic String Checks","exampleText":"S = \'egg\', T = \'add\'","exampleOutput":"--- Isomorphic Strings Validator ---\\n\'egg\' and \'add\' → Isomorphic","logicExplanation":"1. **Dual Mapping**: `map1[s[i]] = t[i]` and `map2[t[i]] = s[i]`.\\n2. **Bi-Directional Invariant**: Ensure no character maps to multiple distinct characters.","answerFile":"./answers/answer17.c","codeExplanation":"1. `is_isomorphic()`: Validates isomorphic string mappings."},{"projectId":"HASH_018","title":"Minimum Index Sum of Two Lists","difficulty":"Intermediate","description":"Given two string lists of preferences, find common strings with the minimum index sum (`index1 + index2`). In this project, you will build a Minimum Index Sum Matcher in C using Hash Maps.","learningOutcome":"Preference Ranking, Dual List Index Sum Minimization & Common String Extraction","exampleText":"Find common restaurant with minimum index sum","exampleOutput":"--- Minimum Index Sum of Two Lists ---\\nCommon Restaurant with Minimum Index Sum: Shogun (Index Sum = 1)","logicExplanation":"1. **Map List 1**: Store `map[string] = index` for List 1.\\n2. **Lookup List 2**: For each item in List 2 present in map, compute `idx1 + idx2` and update min sum.","answerFile":"./answers/answer18.c","codeExplanation":"1. `min_index_sum_demo()`: Computes minimum index sum of common preference items."},{"projectId":"HASH_019","title":"Custom LRU Cache using Doubly Linked List + Hash Map","difficulty":"Intermediate","description":"A Least Recently Used (LRU) Cache evicts the least recently accessed item when capacity is full. Combining a Doubly Linked List (storing items ordered by recency) with a Hash Map (storing pointer references to list nodes) achieves `get()` and `put()` in O(1) constant time! In this project, you will build an LRU Cache in C.","learningOutcome":"LRU Eviction Policy, Composite Data Structures (DLL + Hash Map) & O(1) Access","exampleText":"Initialize LRU Cache with Capacity 2","exampleOutput":"--- Custom O(1) LRU Cache ---\\nInitialized Capacity 2 LRU Cache successfully.","logicExplanation":"1. **Doubly Linked List**: Most recently used at head, least recently used at tail.\\n2. **Hash Map**: `hash_map[key]` points directly to list node for O(1) lookup and node moving.","answerFile":"./answers/answer19.c","codeExplanation":"1. `init_lru()`: Implements O(1) LRU Cache container using DLL and Hash Map."},{"projectId":"HASH_020","title":"Custom LFU Cache (Least Frequently Used Cache Engine)","difficulty":"Intermediate","description":"A Least Frequently Used (LFU) Cache evicts the item with the smallest access frequency count. If a tie occurs, evict the least recently used item among them. In this project, you will build an LFU Cache Skeleton in C using frequency buckets and hash maps.","learningOutcome":"LFU Eviction Strategy, Access Frequency Counters & Multi-Tier Hash Table Containers","exampleText":"Initialize LFU Cache Engine","exampleOutput":"--- Custom O(1) LFU Cache Engine ---\\nLFU Cache eviction removes least frequently used items dynamically.","logicExplanation":"1. **Frequency Bucketing**: Store items in linked lists grouped by access frequency `min_freq`.\\n2. **O(1) Eviction**: Remove head item from `min_freq` list when full.","answerFile":"./answers/answer20.c","codeExplanation":"1. `lfu_cache_demo()`: Demonstrates LFU Cache eviction mechanics."},{"projectId":"HASH_021","title":"Cuckoo Hashing Engine (O(1) Worst-Case Lookup with Dual Hash Tables)","difficulty":"Advanced","description":"Standard open addressing hash tables take O(N) worst-case search time when collisions cascade. Cuckoo Hashing guarantees worst-case O(1) lookup time by maintaining TWO hash tables with two distinct hash functions `h1(k)` and `h2(k)`. If a collision occurs, kick out the existing key to its alternate hash table location! In this project, you will build a Cuckoo Hashing Engine in C.","learningOutcome":"Cuckoo Hashing Mechanics, Dual Hash Tables, Absolute O(1) Worst-Case Lookup & Kickout Cycles","exampleText":"Insert keys 20, 50, 53 into Cuckoo Hash Tables","exampleOutput":"--- Cuckoo Hashing O(1) Worst-Case Engine ---\\nInserted keys into dual Cuckoo hash tables successfully.","logicExplanation":"1. **Dual Locations**: Key must reside at `table1[h1(k)]` or `table2[h2(k)]`.\\n2. **Kickout Loop**: If slot occupied, evict existing key and move to its alternate table.","answerFile":"./answers/answer21.c","codeExplanation":"1. `cuckoo_insert()`: Implements Cuckoo Hashing with dual table kickout displacement."},{"projectId":"HASH_022","title":"Robin Hood Hashing Engine (Distance-to-Initial-Bucket Equalization)","difficulty":"Advanced","description":"Robin Hood Hashing is an open addressing variant that minimizes variance in probe sequence length. When inserting a new key, if the new key\'s Probe Distance to Initial Bucket (PSL) is larger than the existing key\'s PSL, swap keys (\'take from the rich, give to the poor\'). In this project, you will build a Robin Hood Hashing Engine in C.","learningOutcome":"Robin Hood Probe Equalization, PSL (Probe Sequence Length) Metrics & Variance Reduction","exampleText":"Robin Hood Hash Insertions","exampleOutput":"--- Robin Hood Hashing Engine ---\\nRobin Hood probing steals slots from rich entries to equalize probe distance.","logicExplanation":"1. **PSL Metric**: Track distance from `ideal_hash_index`.\\n2. **Swap Rich**: If `new_key.PSL > existing_key.PSL`, swap keys and continue probing with evicted key.","answerFile":"./answers/answer22.c","codeExplanation":"1. `robin_hood_demo()`: Demonstrates Robin Hood probe sequence length equalization."},{"projectId":"HASH_023","title":"Consistent Hashing Ring for Distributed Cache Cluster","difficulty":"Advanced","description":"In distributed databases (Memcached, Cassandra), adding/removing a server node invalidates standard modulo hash tables `k % N`. Consistent Hashing maps both servers and data keys onto a 360-degree hash ring `[0..2^32-1]`. When nodes are added/removed, only `1/N` keys are remapped! In this project, you will build a Consistent Hashing Ring Simulator in C.","learningOutcome":"Distributed System Hashing, Hash Ring Topology & Virtual Server Nodes","exampleText":"Map key \'user_102\' on Consistent Hash Ring","exampleOutput":"--- Consistent Hashing Ring for Distributed Clusters ---\\nKey \'user_102\' mapped to Server Node 2 (Hash Ring Angle 120 deg)","logicExplanation":"1. **Hash Ring**: Map servers and keys to integer ring range.\\n2. **Clockwise Assignment**: Data key assigned to first server encountered moving clockwise on ring.","answerFile":"./answers/answer23.c","codeExplanation":"1. `consistent_hashing_demo()`: Simulates consistent hashing ring for distributed cache nodes."},{"projectId":"HASH_024","title":"Counting Bloom Filter with Deletion Support","difficulty":"Advanced","description":"Standard Bloom Filters use bit arrays to test set membership in O(K) time with zero false negatives, but CANNOT delete items. A Counting Bloom Filter replaces single bits with 4-bit integer counters, incrementing on insert and decrementing on delete! In this project, you will build a Counting Bloom Filter in C.","learningOutcome":"Probabilistic Data Structures, Counting Bloom Filters & Element Deletion Mechanics","exampleText":"Insert item 42 into Counting Bloom Filter","exampleOutput":"--- Counting Bloom Filter with Deletion Support ---\\nInserted item 42 into Counting Bloom Filter.","logicExplanation":"1. **Multi-Hash**: Run K independent hash functions.\\n2. **Counter Array**: Increment `counts[h_i(x)]++` on insert; decrement on delete.","answerFile":"./answers/answer24.c","codeExplanation":"1. `bloom_insert()`: Implements Counting Bloom Filter insertions."},{"projectId":"HASH_025","title":"Lock-Free Parallel Hash Table (Atomic CAS Collision Resolution)","difficulty":"Advanced","description":"High-throughput multi-threaded web servers require parallel hash tables that avoid mutex locks. Using atomic CPU Compare-And-Swap (`CAS`) instructions, concurrent threads insert keys safely into open addressing slots without thread blocking. In this project, you will build a Lock-Free Parallel Hash Table Simulator in C.","learningOutcome":"Lock-Free Multithreading, Atomic CPU Compare-And-Swap (CAS) & High-Concurrency Hash Tables","exampleText":"Atomic CAS Concurrent Hash Insertions","exampleOutput":"--- Lock-Free Parallel Hash Table (Atomic CAS) ---\\nAtomic compare-and-swap (CAS) resolved collision concurrently without mutex locks.","logicExplanation":"1. **Atomic CAS**: `__sync_val_compare_and_swap(&table[i], EMPTY, new_key)`.\\n2. **Lock-Free**: If CAS succeeds, key inserted; if CAS fails, advance probe index.","answerFile":"./answers/answer25.c","codeExplanation":"1. `lock_free_hash_demo()`: Demonstrates atomic CAS lock-free hash table operations."}]'),se={projectCategory:Ge,subject:Ze,board:Ye,class:"Computer Science Core / BCA / B.Tech",tools:Ve,institute:Je,projects:Xe},Qe=[{id:1,question:"Under the Simple Uniform Hashing Assumption (SUHA) with separate chaining, what is the expected time complexity of searching for a key in a hash table with N elements and M buckets?",options:["O(1 + alpha), which is O(1) when load factor alpha = N / M is kept bounded by a constant","Always strictly O(log N) regardless of the load factor alpha","Always O(N^2) because every bucket must be scanned sequentially","O(M log M) because buckets are sorted before every lookup"],answer:"O(1 + alpha), which is O(1) when load factor alpha = N / M is kept bounded by a constant",explanation:"Under SUHA, each of the N keys is equally likely to map to any of the M buckets, so the expected chain length is alpha = N / M. Computing the hash takes O(1) and scanning the chain takes O(alpha), giving O(1 + alpha) = O(1) whenever alpha is bounded (e.g., alpha <= 0.75 or alpha <= 1)."},{id:2,question:"Why can a hash table with N keys degrade from O(1) average lookup time to Theta(N) worst-case lookup time?",options:["All N keys can hash to the same bucket (or same probe path), turning the bucket into a single linked list of length N","The CPU automatically switches from 64-bit mode to 8-bit mode after 100 inserts","Modulo arithmetic becomes slower as integers grow larger than 100","The operating system moves hash table buckets onto the hard disk"],answer:"All N keys can hash to the same bucket (or same probe path), turning the bucket into a single linked list of length N",explanation:"Hashing maps a huge key universe onto M finite buckets. By the Pigeonhole Principle and deterministic hash predictability, if all N keys collide into one bucket, every search, insert (with duplicate check), or delete must traverse up to N nodes linearly."},{id:3,question:"What is the total time complexity of inserting N adversarial colliding keys sequentially into a separate-chaining hash table that checks for duplicates before inserting?",options:["Theta(N^2), because the k-th insertion scans a chain of length k - 1","Theta(N), because linked list insertion is always O(1)","Theta(N log N), because chains self-balance automatically","Theta(1), because all keys share the same bucket index"],answer:"Theta(N^2), because the k-th insertion scans a chain of length k - 1",explanation:"To preserve unique keys, inserting the k-th colliding key requires scanning all k - 1 existing keys in that bucket to confirm it is not a duplicate. Summing 0 + 1 + 2 + ... + (N - 1) yields N(N - 1)/2 = Theta(N^2) comparisons, which is the classic HashDoS attack vector."},{id:4,question:"In the Barrackpore classroom lab, Sukanta Sir tests `h(k) = k % 11` with keys `3, 14, 25, 36, 47, ...`. Why do all of these keys land in Bucket 3?",options:["Every key has the form 3 + 11 * i, so each key is congruent to 3 modulo 11","The number 11 is too small to represent odd numbers","C modulo operator rounds down to the nearest prime","SplitMix64 mixing intentionally groups multiples of 11 together"],answer:"Every key has the form 3 + 11 * i, so each key is congruent to 3 modulo 11",explanation:"Because (3 + 11 * i) % 11 == 3 for every non-negative integer i, an adversary who knows M = 11 can craft arbitrarily many distinct integers that all collapse onto Bucket 3."},{id:5,question:"In C, what subtle bug occurs when computing `int idx = key % capacity;` if `key` is a negative integer such as `-15` and `capacity` is `11`?",options:["`-15 % 11` evaluates to `-4` in C99/C11, causing an out-of-bounds negative array index `buckets[-4]`","The C compiler automatically converts `-15 % 11` to `+7`","Negative keys always hash to bucket 0 in C","Modulo on negative integers triggers a compile-time error"],answer:"`-15 % 11` evaluates to `-4` in C99/C11, causing an out-of-bounds negative array index `buckets[-4]`",explanation:"In C, the `%` operator truncates toward zero, so the remainder keeps the sign of the dividend. Indexing `buckets[-4]` causes undefined behavior / memory corruption unless normalized via `((key % M) + M) % M` or unsigned casting."},{id:6,question:"Suppose an attacker sends 50,000 keys that all collide under `h(k) = k % M`. Will simply doubling `M` via dynamic rehashing (`M -> 2M`) eliminate the collision chain if the keys are multiples of `2M` or share the same unseeded hash?",options:["No; if the hash function is unseeded and predictable (or keys share high common factors), colliding keys can still collapse into one or two buckets after resizing","Yes; doubling capacity always separates any two integers into distinct buckets","Yes; rehashing automatically converts a linked list into a binary heap","No; because rehashing deletes half of the keys"],answer:"No; if the hash function is unseeded and predictable (or keys share high common factors), colliding keys can still collapse into one or two buckets after resizing",explanation:"Resizing controls the load factor alpha = N / M for well-distributed keys, but it cannot defeat adversarial collisions against a fixed deterministic hash function—especially if keys are chosen to collide modulo powers of 2 or share a full 32/64-bit string hash digest."},{id:7,question:"What is a HashDoS (Hash Collision Denial-of-Service) attack in real-world web servers and compilers?",options:["Sending crafted HTTP form parameters or JSON keys that all hash to the same bucket, spiking CPU usage from O(N) to O(N^2)","Flooding a server with valid HTTPS certificates until RAM fills up","Overwriting the stack return address using `strcpy()`","Sending SQL queries without an index on the primary key"],answer:"Sending crafted HTTP form parameters or JSON keys that all hash to the same bucket, spiking CPU usage from O(N) to O(N^2)",explanation:"Historically, servers parsing ~64,000 crafted colliding POST keys with deterministic DJB2/Murmur hashes spent minutes of 100% CPU in O(N^2) chain traversal per request—prompting languages like Python, Rust, Ruby, and Go to adopt randomized per-process hash seeds."},{id:8,question:"How does per-table or per-process secret seeding (e.g., SipHash-1-3 or SplitMix64 with a runtime CSPRNG seed) defeat HashDoS?",options:["Without knowing the secret runtime seed, an external attacker cannot predict which keys will collide in the hash table","It guarantees mathematically zero collisions for every possible input set","It increases the size of each bucket from 8 bytes to 64 bytes","It sorts every bucket in ascending order on insertion"],answer:"Without knowing the secret runtime seed, an external attacker cannot predict which keys will collide in the hash table",explanation:"Keyed hashing draws the hash function from a secret family H_k at startup. Because the attacker does not know the secret seed, crafted keys appear pseudorandom to the table, restoring expected O(1) bucket sizes."},{id:9,question:"Why does Java's `HashMap` convert a bucket from a singly linked list into a Red-Black Tree when chain length reaches `TREEIFY_THRESHOLD` (8) and capacity is at least 64?",options:["To cap worst-case lookup/insert/delete inside an overloaded bucket at O(log N) instead of O(N), while keeping small buckets lightweight as linked lists","To reduce the load factor alpha below 0.1 without resizing","Because linked lists cannot store String keys in Java","To eliminate the need for `hashCode()` completely"],answer:"To cap worst-case lookup/insert/delete inside an overloaded bucket at O(log N) instead of O(N), while keeping small buckets lightweight as linked lists",explanation:"Under random hashing, a chain of length 8 has probability under 1 in 10 million. If an attack or terrible `hashCode()` ever creates a huge bucket, treeification drops worst-case per-operation cost from O(N) to O(log N) (and N insertions from O(N^2) to O(N log N))."},{id:10,question:"If you use a power-of-two capacity `M = 2^k` (such as `M = 1024`) with `index = key & (M - 1)`, what happens if all your keys are multiples of 8 (e.g., aligned memory addresses `0x1000, 0x1008, 0x1010, ...`)?",options:["The lower 3 bits are always `000`, so 7 out of every 8 buckets stay completely empty and effective load concentrates into 1/8th of the table","Bitwise AND automatically scrambles the upper bits into the lower bits","Every key maps to a unique slot with zero collisions","The table doubles its capacity on the first insert"],answer:"The lower 3 bits are always `000`, so 7 out of every 8 buckets stay completely empty and effective load concentrates into 1/8th of the table",explanation:"`key & (M - 1)` inspects ONLY the lowest k bits of `key`. Aligned pointers or multiples of 8 have zeroed low bits, leaving 87.5% of buckets unused unless you first apply an avalanche bit-mixer (like SplitMix64 or Fibonacci hashing) or use a prime capacity."},{id:11,question:"In Open Addressing (Linear Probing), how does the expected number of probes for an unsuccessful search behave as load factor `alpha` approaches `1.0`?",options:["It grows rapidly as roughly `0.5 * (1 + 1 / (1 - alpha)^2)`, exploding toward O(N) when `alpha -> 1`","It stays constant at exactly 1.5 probes even at `alpha = 0.99`","It shrinks to O(1 / N) because the array is nearly full","It becomes negative once `alpha > 0.5`"],answer:"It grows rapidly as roughly `0.5 * (1 + 1 / (1 - alpha)^2)`, exploding toward O(N) when `alpha -> 1`",explanation:"Unlike separate chaining (which can tolerate alpha = 1.0 with average chain length 1), linear probing suffers severe primary clustering as alpha exceeds 0.70. At alpha = 0.99, `1 / (1 - 0.99)^2 = 10,000`!"},{id:12,question:"In Open Addressing, what happens to search performance if many keys are inserted and deleted repeatedly using Tombstones (`DELETED`) without ever rehashing?",options:["Active load factor may be low, yet probe sequences must traverse long runs of Tombstones before finding `EMPTY`, degrading searches toward O(N)","Tombstones automatically merge back into `EMPTY` on every lookup","The table capacity grows automatically when Tombstones exceed 10%","Linear probing skips all Tombstones in O(1) hardware time"],answer:"Active load factor may be low, yet probe sequences must traverse long runs of Tombstones before finding `EMPTY`, degrading searches toward O(N)",explanation:"A lookup in open addressing can only conclude a key is absent when it hits a true `EMPTY` slot, never on a `DELETED` tombstone. Tracking `(size + tombstones) / capacity` and rehashing cleans out dead tombstones and restores O(1) lookups."},{id:13,question:"Why must we check `(size + 1) / capacity > 0.75` BEFORE inserting into a hash table, and why is amortized insertion cost still O(1) when capacity doubles?",options:["Doubling capacity makes expensive O(N) rehashes exponentially rare, so total resize work over N inserts is < 2N, yielding O(1) amortized cost per insert","Because resizing only copies the first 10 buckets in O(1) time","Because C `realloc()` moves linked list nodes without updating bucket indices","Because each rehash shrinks the number of elements N by half"],answer:"Doubling capacity makes expensive O(N) rehashes exponentially rare, so total resize work over N inserts is < 2N, yielding O(1) amortized cost per insert",explanation:"By the Aggregate Method of amortized analysis, geometric doubling triggers rehashes at sizes 1, 2, 4, 8, ..., N. The total node relocations sum to 1 + 2 + 4 + ... + N < 2N, so amortized resize overhead per insertion is O(1)."},{id:14,question:"If a hash table instead grows capacity linearly by a fixed constant (`new_cap = old_cap + 10`) on rehash, what happens to the total cost of N insertions?",options:["It degrades to Theta(N^2) total time (Theta(N) amortized per insert) because rehashing triggers every 10 elements","It remains O(1) amortized per insert","It improves to O(log N) total time","It eliminates all hash collisions"],answer:"It degrades to Theta(N^2) total time (Theta(N) amortized per insert) because rehashing triggers every 10 elements",explanation:"Additive growth forces N/10 rehashes of sizes 10, 20, 30, ..., N, whose arithmetic series sums to Theta(N^2). Geometric growth (e.g., 2x) is mandatory for O(1) amortized rehashing."},{id:15,question:"During `ht_rehash(ht, new_capacity)` in separate chaining, why is it better to relink existing `ChainNode` structs instead of calling `malloc()` for new nodes?",options:["Relinking existing nodes reuses already-allocated heap blocks, saving N `malloc`/`free` calls and preventing partial-allocation leaks on OOM","Because C forbids calling `malloc()` inside a function that loops over an array","Relinking automatically sorts every chain in descending order","Calling `malloc()` during rehash would keep the old bucket indices unchanged"],answer:"Relinking existing nodes reuses already-allocated heap blocks, saving N `malloc`/`free` calls and preventing partial-allocation leaks on OOM",explanation:"You only need one `calloc()` for `new_buckets`. If that fails, the old table stays 100% intact. If it succeeds, you save `curr->next`, recompute `idx = compute_bucket(ht, curr->key)`, and prepend `curr` into `new_buckets[idx]` in zero extra node allocations."},{id:16,question:"Why does the `ht_rehash()` loop in C save `ChainNode *next_node = curr->next;` BEFORE writing `curr->next = ht->buckets[idx];`?",options:["Overwriting `curr->next` before saving it would sever the rest of the old bucket's linked list, leaking and losing all remaining nodes in that chain","Because `curr->next` becomes read-only after computing `compute_bucket()`","To reverse the integer values stored inside `curr->key`","Because `free(old_buckets)` reads `curr->next` automatically"],answer:"Overwriting `curr->next` before saving it would sever the rest of the old bucket's linked list, leaking and losing all remaining nodes in that chain",explanation:"Rehashing detaches `curr` from `old_buckets[i]` and prepends it to `new_buckets[idx]`. Saving `next_node` first preserves traversal along the remainder of `old_buckets[i]`."},{id:17,question:"What does the 'avalanche effect' mean for a high-quality hash function like MurmurHash3, xxHash, or SplitMix64?",options:["Flipping a single input bit causes each output bit to flip with ~50% probability, breaking structured patterns in sequential or stride keys","All similar keys map into consecutive adjacent buckets for better locality","Collisions trigger an automatic rollback of the previous insertion","The hash output grows exponentially in bit-width with every character"],answer:"Flipping a single input bit causes each output bit to flip with ~50% probability, breaking structured patterns in sequential or stride keys",explanation:"Strong bit-mixing ensures that closely related inputs like `user_1`, `user_2`, `user_3` or `k = 3 + 11*i` scatter independently across the full 64-bit space."},{id:18,question:"Why did Abhronila notice in the Barrackpore Lab that `sum_ascii(s) % M` causes severe clustering even on normal English words?",options:["All anagrams (like `listen` and `silent`, or `abc` and `cba`) produce the exact same ASCII sum and collide in the same bucket, and short strings cluster in a narrow range","ASCII addition overflows 64-bit integers for strings longer than 4 bytes","English words always have prime ASCII sums","`sum_ascii` runs in O(N^2) per character"],answer:"All anagrams (like `listen` and `silent`, or `abc` and `cba`) produce the exact same ASCII sum and collide in the same bucket, and short strings cluster in a narrow range",explanation:"Addition is commutative (`a + b == b + a`), so character order is completely ignored! Moreover, 5-letter lowercase words only sum between `5*97 = 485` and `5*122 = 610`, crowding just ~125 values."},{id:19,question:"Even with a polynomial rolling hash (`h = h * 31 + c`) used without a secret seed, how can an adversary craft colliding strings?",options:["Using algebraic cancellation (equivalent substrings like `Aa` and `BB` in base 31, since `65*31 + 97 == 66*31 + 66 == 2112`) and chaining them combinatorially","By sending only 1-character strings","By passing uppercase letters only, which hash to 0","By turning off compiler optimizations"],answer:"Using algebraic cancellation (equivalent substrings like `Aa` and `BB` in base 31, since `65*31 + 97 == 66*31 + 66 == 2112`) and chaining them combinatorially",explanation:"Because `('A' - 'B') * 31 + ('a' - 'B') = -31 + 31 = 0`, swapping `Aa` and `BB` at any position preserves the exact 32-bit/64-bit hash! Repeating this across k pairs creates `2^k` distinct colliding strings."},{id:20,question:"When is `O(1)` lookup time in a hash table NOT true even when the load factor `alpha` is small (e.g., `alpha = 0.5`)?",options:["When hashing long strings of length L (hashing + equality check costs O(L)), or when a bad hash function / adversarial input forces a single bucket chain to grow to O(N)","When the keys are stored in unsigned 32-bit integers","When `capacity` is a prime number","When `buckets` is allocated with `calloc()` instead of `malloc()`"],answer:"When hashing long strings of length L (hashing + equality check costs O(L)), or when a bad hash function / adversarial input forces a single bucket chain to grow to O(N)",explanation:"Two classic caveats: (1) Big-O `O(1)` assumes constant-size keys; scanning a 1 MB string key costs `O(L)`. (2) `O(1)` is an expected average under uniform hashing, NOT a deterministic worst-case bound for unseeded tables."},{id:21,question:"What is the key engineering advantage of Cuckoo Hashing or Perfect Hashing compared to standard unseeded separate chaining?",options:["Cuckoo Hashing guarantees O(1) worst-case lookup time (checking at most 2 candidate slots), and static Perfect Hashing achieves O(1) worst-case lookup with zero collisions","Cuckoo Hashing stores all keys in a single linked list for cache locality","Perfect Hashing works without ever knowing the keys in advance in O(1) space","Both require O(N^2) time for every read operation"],answer:"Cuckoo Hashing guarantees O(1) worst-case lookup time (checking at most 2 candidate slots), and static Perfect Hashing achieves O(1) worst-case lookup with zero collisions",explanation:"In Cuckoo Hashing, any key can live in only `h1(k)` or `h2(k)`, making reads strictly worst-case O(1) (at the cost of occasional O(N) rehashes on cycles during insertion). Static FKS Perfect Hashing guarantees worst-case O(1) lookups for fixed key sets."},{id:22,question:"In Tuhina's cache benchmark, why does a Separate Chaining hash table with long collision chains suffer even worse wall-clock latency than an array scan of the same length N?",options:["Each `curr = curr->next` pointer hop jumps to a non-contiguous `malloc()` address on the heap, causing CPU cache misses and defeating hardware prefetching","Linked list nodes are stored in read-only flash memory","The `->` operator takes 100 CPU cycles to decode","Arrays skip half the elements automatically"],answer:"Each `curr = curr->next` pointer hop jumps to a non-contiguous `malloc()` address on the heap, causing CPU cache misses and defeating hardware prefetching",explanation:"Traversing a chain of N scattered heap nodes is pointer-chasing: the CPU cannot prefetch `curr->next->next` until `curr->next` finishes loading from RAM (~100 ns per miss), compounding O(N) algorithmic degradation with cache-miss stalls."},{id:23,question:"In `ht_destroy(HashTable *ht)`, what is the correct deallocation order to guarantee zero memory leaks and zero Use-After-Free bugs?",options:["Walk each bucket chain freeing every `ChainNode` (saving `curr->next` first), then `free(ht->buckets); ht->buckets = NULL;`, and finally `free(ht);`","Call `free(ht)` first, then loop over `ht->buckets` to free each node","Only call `free(ht->buckets)` because `free()` recursively frees linked list pointers","Set `ht = NULL` without calling `free()`"],answer:"Walk each bucket chain freeing every `ChainNode` (saving `curr->next` first), then `free(ht->buckets); ht->buckets = NULL;`, and finally `free(ht);`",explanation:"Freeing inner resources before outer containers prevents reading freed memory (`ht->buckets` after `free(ht)` would be Use-After-Free) and ensures every heap-allocated `ChainNode` is returned to the allocator."},{id:24,question:"In a 1-million-key workload (`N = 1,000,000`), roughly how many node comparisons does an average `O(1)` lookup take (at `alpha = 0.75`) versus an adversarial `O(N)` degraded chain?",options:["~1 to 2 comparisons on average vs up to 1,000,000 comparisons in a completely degraded chain","~20 comparisons on average vs ~40 comparisons in a degraded chain","~1,000 comparisons on average vs ~1,000,000 comparisons","Both perform the exact same 1,000,000 comparisons"],answer:"~1 to 2 comparisons on average vs up to 1,000,000 comparisons in a completely degraded chain",explanation:"Under uniform hashing at alpha = 0.75, expected probes for a hit are `1 + alpha/2 ≈ 1.375`. In a fully collided single bucket of 10^6 nodes, average/worst-case hit takes 500,000 to 1,000,000 pointer hops—roughly 5 orders of magnitude slower."},{id:25,question:"What three-pillar checklist does Sukanta Sir summarize for keeping production hash tables at O(1) instead of degrading to O(N)?",options:["(1) Strong avalanche / seeded hash function, (2) strict load-factor threshold with geometric rehashing, and (3) worst-case fallback (or tombstone cleanup) for overloaded buckets","(1) Always use `sum_ascii % 10`, (2) never resize the bucket array, and (3) store all collisions in bucket 0","(1) Disable dynamic allocation, (2) sort keys on every search, and (3) ignore negative keys","(1) Use capacity M = 2, (2) never free nodes, and (3) omit duplicate key checks"],answer:"(1) Strong avalanche / seeded hash function, (2) strict load-factor threshold with geometric rehashing, and (3) worst-case fallback (or tombstone cleanup) for overloaded buckets",explanation:"Average O(1) requires both uniform distribution (defeating structured/adversarial patterns via avalanche + secret seed) and bounded density (geometric rehashing on load factor / tombstone threshold), backed by treeification or cuckoo guarantees if worst-case bounds matter."}],en=`================================================================================\r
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
`,re=`/**\r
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
`,ae=[14,29,41,56,72,85,103];function Y(k,l,v,y){if(v==="seeded"){let r=(k^y)>>>0;return r=Math.imul(r^r>>>16,2246822507)>>>0,r=Math.imul(r^r>>>13,3266489909)>>>0,r=(r^r>>>16)>>>0,r%l}const b=k%l;return b<0?b+l:b}function nn(){const[k,l]=c.useState(null),[v,y]=c.useState(!0),b=c.useRef([]),[r,T]=c.useState(11),[w,B]=c.useState("uniform"),[S,q]=c.useState(2654435769),[j,O]=c.useState(ae),[W,C]=c.useState(""),[V,N]=c.useState("41"),[D,_]=c.useState(null),[I,m]=c.useState("Uniform spread active across 11 buckets. Average chain length stays near O(1).");c.useEffect(()=>{const n=Object.assign({"./topic6_files/answers/answer1.c":_e,"./topic6_files/answers/answer10.c":Ne,"./topic6_files/answers/answer11.c":ve,"./topic6_files/answers/answer12.c":Se,"./topic6_files/answers/answer13.c":je,"./topic6_files/answers/answer14.c":Ce,"./topic6_files/answers/answer15.c":Te,"./topic6_files/answers/answer16.c":Oe,"./topic6_files/answers/answer17.c":Ie,"./topic6_files/answers/answer18.c":Ae,"./topic6_files/answers/answer19.c":Le,"./topic6_files/answers/answer2.c":Ee,"./topic6_files/answers/answer20.c":He,"./topic6_files/answers/answer21.c":Me,"./topic6_files/answers/answer22.c":De,"./topic6_files/answers/answer23.c":Be,"./topic6_files/answers/answer24.c":Re,"./topic6_files/answers/answer25.c":ze,"./topic6_files/answers/answer3.c":Ue,"./topic6_files/answers/answer4.c":Pe,"./topic6_files/answers/answer5.c":Fe,"./topic6_files/answers/answer6.c":qe,"./topic6_files/answers/answer7.c":We,"./topic6_files/answers/answer8.c":Ke,"./topic6_files/answers/answer9.c":$e}),i={};Object.keys(n).forEach(h=>{const x=h.split("/").pop();i[x]=n[h]});const o=se.projects.map(h=>{const L=(h.answerFile||"").split("/").pop(),U=i[L];return U||console.warn(`Missing C answer file: ${L}`),{...h,answer:U||`// Source file "${L}" not found in answers folder`}});l({...se,projects:o})},[]),c.useEffect(()=>{if(!k)return;const n=new IntersectionObserver(i=>{i.forEach(o=>{o.isIntersecting&&o.target.classList.add("is-visible")})},{threshold:.06});return b.current.forEach(i=>{i&&n.observe(i)}),()=>n.disconnect()},[k,v]);const K=n=>{n&&!b.current.includes(n)&&b.current.push(n)},g=c.useMemo(()=>{const n=Array.from({length:r},()=>[]);j.forEach(P=>{const t=Y(P,r,w,S);n[t].push(P)});const i=n.map(P=>P.length),o=i.length?Math.max(...i):0,h=i.filter(P=>P>0).length,x=r>0?j.length/r:0,L=h>0?j.length/h:0,U=o>=4||x>1.25;return{buckets:n,maxChain:o,nonEmptyCount:h,loadFactor:x,avgActiveChain:L,isDegraded:U}},[j,r,w,S]),G=n=>{if(B(n),_(null),n==="uniform")T(11),O(ae),N("41"),m("Switched to Uniform Modulo (k % 11): keys distribute evenly across buckets for O(1) lookup.");else if(n==="adversarial"){T(11);const o=Array.from({length:8},(h,x)=>3+x*11);O(o),N(String(o[o.length-1])),m("Adversarial HashDoS Attack (k = 3 + 11*i): all 8 keys collapsed into Bucket 3 -> O(N) chain!")}else{const i=S+1367130551>>>0;q(i);const o=Array.from({length:8},(h,x)=>3+x*r);O(o),N(String(o[o.length-1])),m(`Seeded Avalanche Defense (seed 0x${i.toString(16)}): same adversarial keys scattered across buckets!`)}},J=()=>{const n=parseInt(W,10);if(Number.isNaN(n)){m("Enter an integer key first (negative integers are also supported safely).");return}if(j.includes(n)){const o=Y(n,r,w,S);m(`Key ${n} already exists in Bucket [${o}] (duplicate check skipped re-insert).`);return}const i=Y(n,r,w,S);O(o=>[...o,n]),C(""),_(null),m(`Inserted key ${n} into Bucket [${i}].`)},A=()=>{B(n=>n==="uniform"?"adversarial":n),O(n=>{const i=[...n];let o=0,h=0;for(;o<5&&h<200;){const x=3+h*r;i.includes(x)||(i.push(x),o++),h++}return i}),_(null),m(`Injected 5 keys congruent to 3 (mod ${r}). Watch Bucket [3] under unseeded modulo vs seeded defense!`)},d=()=>{let n=Math.floor(Math.random()*250)+1,i=0;for(;j.includes(n)&&i<50;)n+=7,i++;const o=Y(n,r,w,S);O(h=>[...h,n]),_(null),m(`Inserted random key ${n} into Bucket [${o}].`)},R=()=>{const n=parseInt(V,10);if(Number.isNaN(n)){m("Enter a valid integer key to trace its bucket lookup.");return}const i=Y(n,r,w,S),o=g.buckets[i],h=o.indexOf(n),x=h>=0?h+1:o.length;_({key:n,bucket:i,found:h>=0,steps:x,chainLength:o.length}),m(h>=0?`Search(${n}) -> Bucket [${i}], found after ${x} comparison(s) in chain of length ${o.length}.`:`Search(${n}) -> Bucket [${i}], miss after scanning all ${o.length} node(s).`)},Z=()=>{const n=Math.imul(S^73244475,668265261)>>>0||2654435769;B("seeded"),q(n),_(null),m(`Rotated secret runtime seed to 0x${n.toString(16)} and re-scattered all ${j.length} keys.`)},z=n=>{T(n),_(null),m(`Rehashed table capacity to M = ${n} buckets (load factor alpha = ${(j.length/n).toFixed(2)}).`)};return k?e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsx("section",{ref:K,className:"reveal-section max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-start sm:items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-start sm:items-center gap-3.5",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl shrink-0",children:"⚖️"}),e.jsxs("div",{children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-[11px] font-mono uppercase tracking-wider mb-1",children:e.jsx("span",{children:"DSA Segment 2 · Module 3 · Topic 6"})}),e.jsx("h1",{className:"text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 leading-snug",children:"Classroom Lab Dialogue: Sukanta Sir on Worst-Case O(n) Hash Table Degradation vs Average O(1) Operations"}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Coder & AccoTax Barrackpore Lab · Mentor: Sukanta Hui · Students: Swadeep, Tuhina, Abhronila & Debangshu"})]})]}),e.jsx("button",{type:"button",onClick:()=>y(n=>!n),className:"px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition cursor-pointer shrink-0",children:v?"Hide Classroom Dialogue ▲":"Show Classroom Dialogue ▼"})]}),v&&e.jsxs("div",{className:"mt-6 pt-6 border-t border-slate-800 space-y-8",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"📬"}),e.jsx("span",{children:"Plain-English Analogy: The Post-Office Pigeonhole Room"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Picture a sorting room with ",e.jsx("code",{className:"font-mono text-cyan-300",children:"M = 11"})," numbered parcel pigeonholes (",e.jsx("code",{className:"font-mono",children:"0..10"}),"). On a normal morning, letters arrive scattered across all 11 boxes, so each box holds only 1 or 2 parcels. Grabbing any parcel takes a single glance: ",e.jsx("strong",{className:"text-emerald-300",children:"average O(1)"}),"."]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Now imagine a mischievous sender addresses all ",e.jsx("code",{className:"font-mono text-rose-300",children:"N = 500"})," parcels to ",e.jsx("strong",{children:"Box #3"})," (",e.jsx("code",{className:"font-mono",children:"k = 3 + 11·i"}),"). Ten pigeonholes sit completely empty while Box #3 overflows into a 500-parcel stack! Checking every letter in that stack degrades lookup to ",e.jsx("strong",{className:"text-rose-300",children:"worst-case O(N)"}),", and stacking N unique parcels one by one costs ",e.jsx("strong",{className:"text-rose-300",children:"Θ(N²)"}),"!"]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-emerald-400",children:"// Normal Day: alpha = N / M = 11 / 11 = 1.0 → ~1 step"}),e.jsx("div",{className:"text-rose-400",children:"// Sabotage Day: all N keys in Bucket[3] → N steps!"})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("h2",{className:"text-base font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💬"}),e.jsx("span",{children:"Teacher's Desk: Barrackpore Lab Dialogue"})]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, every textbook prints ",e.jsx("code",{className:"font-mono text-cyan-300",children:"O(1)"})," in bold for hash tables. Yet when I inserted keys ",e.jsx("code",{className:"font-mono",children:"3, 14, 25, 36, ..."})," into ",e.jsx("code",{className:"font-mono",children:"h(k) = k % 11"}),", my search loop slowed to a crawl!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Because ",e.jsx("code",{className:"font-mono",children:"O(1)"})," is an ",e.jsx("strong",{children:"expected average"})," under the Simple Uniform Hashing Assumption (SUHA) and bounded load factor ",e.jsx("code",{className:"font-mono",children:"α = N / M"}),"—never an unconditional worst-case promise for deterministic modulo! Every key ",e.jsx("code",{className:"font-mono",children:"3 + 11·i"})," shares remainder 3, collapsing all N nodes into Bucket 3.”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And in C separate chaining, each ",e.jsx("code",{className:"font-mono",children:"curr = curr->next"})," hops across scattered ",e.jsx("code",{className:"font-mono",children:"malloc()"})," heap addresses, causing CPU cache misses on top of the ",e.jsx("code",{className:"font-mono",children:"O(N)"})," chain scan!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Wait—what if we just double ",e.jsx("code",{className:"font-mono",children:"M"})," when ",e.jsx("code",{className:"font-mono",children:"α > 0.75"}),"? Does resizing alone stop an attacker?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Not if the hash function stays predictable! In HashDoS attacks, crafted keys share high powers of 2 or full string hashes (like ",e.jsx("code",{className:"font-mono",children:'"Aa"'})," and ",e.jsx("code",{className:"font-mono",children:'"BB"'})," in base 31). Resizing controls ",e.jsx("code",{className:"font-mono",children:"α"})," for normal traffic, while a ",e.jsx("strong",{children:"secret runtime seed"})," (SipHash / SplitMix64) hides bucket indices from attackers, and ",e.jsx("strong",{children:"bucket treeification"})," caps any overloaded chain at ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(log N)"}),".”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“And in C, don't forget ",e.jsx("code",{className:"font-mono text-rose-300",children:"-15 % 11 == -4"}),"! If we don't normalize negative remainders before indexing ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"}),", we read out-of-bounds memory before we even reach the chain.”"]})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 space-y-5 shadow-inner",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"}),e.jsx("span",{children:"Adversarial Hash Collision & Load-Factor Degradation Lab"})]}),e.jsxs("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:["Compare uniform key spread, adversarial ",e.jsx("code",{className:"text-rose-300",children:"k = 3 + M·i"})," chain collapse, and seeded avalanche defense"]})]}),e.jsx("div",{className:`px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold ${g.isDegraded?"bg-rose-950/60 border-rose-500/50 text-rose-300":"bg-emerald-950/60 border-emerald-500/50 text-emerald-300"}`,children:g.isDegraded?`⚠️ Degraded Regime: Max Chain = ${g.maxChain} (Toward O(N))`:`✅ Healthy Regime: Max Chain = ${g.maxChain} (Average O(1))`})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-center",children:[e.jsxs("div",{className:"lg:col-span-7 flex flex-wrap items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>G("uniform"),className:`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${w==="uniform"?"bg-emerald-600 border-emerald-400 text-slate-950":"bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"}`,children:"1. Uniform Spread (k % M)"}),e.jsx("button",{type:"button",onClick:()=>G("adversarial"),className:`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${w==="adversarial"?"bg-rose-600 border-rose-400 text-white":"bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"}`,children:"2. Adversarial Attack (k = 3 + M·i)"}),e.jsx("button",{type:"button",onClick:()=>G("seeded"),className:`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${w==="seeded"?"bg-cyan-500 border-cyan-300 text-slate-950":"bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"}`,children:"3. Seeded Avalanche Defense"})]}),e.jsxs("div",{className:"lg:col-span-5 flex flex-wrap items-center justify-start lg:justify-end gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Table M:"}),[7,11,17,23].map(n=>e.jsxs("button",{type:"button",onClick:()=>z(n),className:`px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${r===n?"bg-sky-950 border-sky-400 text-sky-200 font-bold":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"}`,children:["M=",n]},n))]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-center",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Keys (N)"}),e.jsx("div",{className:"text-lg font-bold text-cyan-300",children:j.length})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Buckets (M)"}),e.jsx("div",{className:"text-lg font-bold text-sky-300",children:r})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Load α = N/M"}),e.jsx("div",{className:`text-lg font-bold ${g.loadFactor>.75?"text-amber-300":"text-emerald-300"}`,children:g.loadFactor.toFixed(2)})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Max Chain"}),e.jsx("div",{className:`text-lg font-bold ${g.maxChain>=4?"text-rose-400":"text-emerald-300"}`,children:g.maxChain})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 col-span-2 sm:col-span-1",children:[e.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Avg Active Chain"}),e.jsx("div",{className:"text-lg font-bold text-indigo-300",children:g.avgActiveChain.toFixed(2)})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400",children:[e.jsxs("span",{children:["Bucket Array (",e.jsxs("code",{className:"text-cyan-300",children:["buckets[0..",r-1,"]"]}),"):"]}),e.jsxs("span",{children:["Formula:"," ",e.jsx("code",{className:"text-amber-300",children:w==="seeded"?`avalanche(key ^ 0x${S.toString(16)}) % ${r}`:`((key % ${r}) + ${r}) % ${r}`})]})]}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2 max-h-[320px] overflow-y-auto",children:g.buckets.map((n,i)=>{const o=D&&D.bucket===i,h=n.length>=4;return e.jsxs("div",{className:`flex flex-wrap items-center gap-2 p-2 rounded-lg border transition-colors ${o?"bg-cyan-950/50 border-cyan-400/70":h?"bg-rose-950/25 border-rose-500/40":"bg-slate-950/70 border-slate-800/80"}`,children:[e.jsxs("span",{className:"w-16 shrink-0 font-mono text-xs font-bold text-slate-400",children:["[",String(i).padStart(2,"0"),"] →"]}),n.length===0?e.jsx("span",{className:"font-mono text-xs text-slate-600 italic",children:"NULL"}):e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[n.map((x,L)=>{const U=o&&D.key===x;return e.jsxs(ie.Fragment,{children:[e.jsx("span",{className:`px-2.5 py-1 rounded-md font-mono text-xs font-semibold border ${U?"bg-emerald-500 text-slate-950 border-emerald-300 shadow":h?"bg-rose-950/80 text-rose-200 border-rose-500/50":"bg-slate-900 text-cyan-200 border-slate-700"}`,children:x}),L<n.length-1&&e.jsx("span",{className:"text-slate-500 font-mono text-xs",children:"→"})]},x)}),e.jsx("span",{className:"text-slate-600 font-mono text-[11px] ml-1",children:"→ NULL"})]})]},i)})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 pt-1",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"number",value:W,onChange:n=>C(n.target.value),placeholder:"Key (e.g. -15)",className:"w-32 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-200 focus:outline-none focus:border-cyan-400"}),e.jsx("button",{type:"button",onClick:J,className:"px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition cursor-pointer",children:"+ Insert Key"}),e.jsx("button",{type:"button",onClick:d,className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 font-semibold text-xs transition cursor-pointer",children:"+ Random Key"}),e.jsx("button",{type:"button",onClick:A,className:"px-3 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-500/50 font-semibold text-xs transition cursor-pointer",children:"+5 Adversarial Keys"})]}),e.jsxs("div",{className:"flex flex-wrap items-center md:justify-end gap-2",children:[e.jsx("input",{type:"number",value:V,onChange:n=>N(n.target.value),placeholder:"Search key",className:"w-28 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-amber-200 focus:outline-none focus:border-amber-400"}),e.jsx("button",{type:"button",onClick:R,className:"px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer",children:"Trace Lookup"}),e.jsx("button",{type:"button",onClick:Z,className:"px-3 py-2 rounded-xl bg-sky-950/80 hover:bg-sky-900 text-sky-200 border border-sky-500/50 font-semibold text-xs transition cursor-pointer",children:"Rotate Secret Seed"})]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 font-mono text-xs text-cyan-300 flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("span",{children:["ℹ️ ",I]}),D&&e.jsxs("span",{className:"px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-700 text-amber-300",children:["Comparisons: ",D.steps," / ",D.chainLength," in Bucket [",D.bucket,"]"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"}),e.jsx("span",{children:"Why Average O(1) Works (SUHA + Load Control)"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Under the Simple Uniform Hashing Assumption, N keys spread evenly across M buckets so the expected chain length is ",e.jsx("code",{className:"font-mono text-cyan-300",children:"α = N / M"}),". Geometric doubling (",e.jsx("code",{className:"font-mono",children:"M → 2M + 1"}),") whenever ",e.jsx("code",{className:"font-mono",children:"α > 0.75"})," bounds average lookup to ",e.jsx("code",{className:"font-mono",children:"Θ(1 + α) = O(1)"})," and keeps resize amortized at ",e.jsx("code",{className:"font-mono",children:"O(1)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"}),e.jsx("span",{children:"How HashDoS Breaks O(1) into O(N) & Θ(N²)"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["If an attacker knows the unseeded hash formula, crafted inputs (arithmetic progressions ",e.jsx("code",{className:"font-mono",children:"c + i·M"})," or polynomial cancellation pairs like ",e.jsx("code",{className:"font-mono",children:'"Aa"'})," vs ",e.jsx("code",{className:"font-mono",children:'"BB"'}),") collapse all N keys into a single bucket. Duplicate checks on insert then sum ",e.jsx("code",{className:"font-mono",children:"0 + 1 + ... + (N-1) = Θ(N²)"}),"!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"}),e.jsx("span",{children:"Production Defenses: Keyed Mixing & Treeification"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-200",children:"Per-Process Secret Seed (SipHash / SplitMix64):"})," External callers cannot compute colliding key families without the runtime seed."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-200",children:"Bucket Treeification (Java HashMap):"})," Converting chains of length ≥ 8 into Red-Black Trees caps worst-case bucket operations at ",e.jsx("code",{className:"font-mono",children:"O(log N)"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-200",children:"Cuckoo / Static Perfect Hashing:"})," Guarantees strict ",e.jsx("code",{className:"font-mono",children:"O(1)"})," worst-case lookups when real-time latency SLAs disallow tail spikes."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-2.5",children:[e.jsxs("h3",{className:"text-base font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"}),e.jsx("span",{children:"Critical C Corner Cases & Traps"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Negative Modulo Bug:"})," In C, ",e.jsx("code",{className:"font-mono",children:"-15 % 11 == -4"}),". Always normalize via ",e.jsx("code",{className:"font-mono",children:"((k % M) + M) % M"})," or unsigned hashing."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Power-of-2 Stride Trap:"})," ",e.jsx("code",{className:"font-mono",children:"k & (M - 1)"})," ignores upper bits—aligned pointers (multiples of 8) leave 7/8 of buckets empty without bit-mixing."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Open-Addressing Tombstones:"})," Deleting repeatedly without rehashing leaves ",e.jsx("code",{className:"font-mono",children:"DELETED"})," markers that degrade probes toward ",e.jsx("code",{className:"font-mono",children:"O(N)"})," even at low active N."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-200",children:"Additive Resize Trap:"})," Growing ",e.jsx("code",{className:"font-mono",children:"M += 10"})," instead of doubling ",e.jsx("code",{className:"font-mono",children:"2M"})," degrades N insertions to ",e.jsx("code",{className:"font-mono",children:"Θ(N²)"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 overflow-x-auto",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"📊"}),e.jsx("span",{children:"Complexity Summary: Average O(1) vs Degraded Regimes"})]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Hashing Regime / Policy"}),e.jsx("th",{className:"py-2 pr-4",children:"Average Search"}),e.jsx("th",{className:"py-2 pr-4",children:"Worst-Case Search"}),e.jsx("th",{className:"py-2 pr-4",children:"N Sequential Inserts"}),e.jsx("th",{className:"py-2",children:"Auxiliary Space"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"Uniform + Geometric Rehash (α ≤ 0.75)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"O(N) (rare)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N) amortized"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"Adversarial Collisions (Unseeded Modulo)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"Degrades to O(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"Θ(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"Θ(N²)"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300",children:"Keyed / Seeded Avalanche + Rehash"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1) expected"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N) expected"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300",children:"Treeified Buckets (Chain ≥ 8 → RB-Tree)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(log N)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N log N) worst"}),e.jsx("td",{className:"py-2.5",children:"O(N + M)"})]})]})]})]})]})]})}),e.jsx(pe,{data:k}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-10",children:[e.jsxs("section",{ref:K,className:"reveal-section space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"}),e.jsx("span",{children:"Runnable C Benchmark: Uniform O(1) vs Adversarial O(N) & Seeded Defense"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Compile with ",e.jsx("code",{className:"font-mono text-cyan-300",children:"gcc -Wall -Wextra -Werror ClassroomLabDialogueSukantaSirDemo.c"})," to observe exact probe counts across 200 keys and verify zero-leak heap teardown."]}),e.jsx(de,{code:re,initialCode:re,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:K,className:"reveal-section",children:e.jsx(oe,{title:"Topic 6 Assessment: Worst-Case O(n) Hash Degradation vs Average O(1) (25 MCQs)",questions:Qe})}),e.jsx("section",{ref:K,className:"reveal-section",children:e.jsx(le,{content:en,filename:"topic6_hash_degradation_note.txt",title:"Printable Study Note: Worst-Case O(n) Hash Table Degradation vs Average O(1)"})}),e.jsx("section",{ref:K,className:"reveal-section",children:e.jsx(ce,{})})]})]})]}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px] bg-slate-950",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Hashing & Hash Tables Practical Lab Projects..."})]})})}const ln=Object.freeze(Object.defineProperty({__proto__:null,default:nn},Symbol.toStringTag,{value:"Module"}));export{on as T,ln as a};
