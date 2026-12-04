import{b as c,j as e,R as ae}from"./vendor-react-core-B-R9HE-Z.js";import{T as re}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as oe}from"./FAQTemplate-16IfroqC.js";import{P as ie}from"./PlainTextPrint-C6NaUtnE.js";import{E as le}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const ce=[{id:1,question:"Why does a C compiler store declared variable identifiers in a hash-backed symbol table rather than an unsorted array?",options:["Hash-backed lookup resolves identifier metadata in O(L) average time instead of scanning O(N) entries with strcmp on every token","Arrays in C cannot hold struct pointers or string literals","Hash tables automatically convert C source code directly into machine opcodes","An unsorted array uses 100 times more bytes per character than a linked node"],answer:"Hash-backed lookup resolves identifier metadata in O(L) average time instead of scanning O(N) entries with strcmp on every token",explanation:"In a large program with thousands of variables, scanning an unsorted array requires O(N) string comparisons per lookup. A hash table with bounded load factor inspects only ~1 node on average, taking O(L) time for a key of length L."},{id:2,question:"In Dan Bernstein's DJB2 hash function, what arithmetic operation is performed inside the character loop?",options:["hash = ((hash << 5) + hash) + c, which is mathematically equivalent to hash * 33 + c","hash = ((hash << 3) - hash) ^ c, which multiplies by 7 and XORs the character","hash = hash + (c * 5381), ignoring previous bit positions","hash = (hash >> 5) + c, shifting bits toward the right on every byte"],answer:"hash = ((hash << 5) + hash) + c, which is mathematically equivalent to hash * 33 + c",explanation:"Left-shifting hash by 5 multiplies it by 32, and adding hash yields 32*hash + hash = 33*hash. Adding the byte c mixes each new character across higher bits quickly."},{id:3,question:"What initial seed value does the classic DJB2 string hash algorithm use before scanning the first character?",options:["5381","0","2166136261","65535"],answer:"5381",explanation:"DJB2 initializes the accumulator to 5381 (an odd prime chosen empirically by Dan Bernstein). Note that 2166136261 is the 32-bit FNV-1a offset basis, not DJB2."},{id:4,question:"Why must the hash accumulator in DJB2 be an unsigned integer type such as `uint32_t` or `unsigned long` rather than signed `int`?",options:["Unsigned integer overflow wraps predictably modulo 2^W in C, whereas signed integer overflow is Undefined Behavior","Signed integers cannot store numbers larger than 5381 in C99","The `<<` bit-shift operator is forbidden on unsigned types in C","Unsigned integers automatically execute on the GPU instead of the CPU"],answer:"Unsigned integer overflow wraps predictably modulo 2^W in C, whereas signed integer overflow is Undefined Behavior",explanation:"Because multiplying by 33 rapidly overflows 32 bits on strings longer than ~6 characters, using unsigned types guarantees well-defined wraparound arithmetic and avoids negative bucket indices."},{id:5,question:"Why should each character `*str` be cast to `(unsigned char)` before adding it into `hash` in DJB2?",options:["To prevent bytes >= 128 from sign-extending into negative `int` values on platforms where plain `char` is signed","To convert lowercase identifier letters automatically into uppercase ASCII","Because `const char *` cannot be incremented with `++` in C","To double the byte width of every ASCII letter from 1 byte to 2 bytes"],answer:"To prevent bytes >= 128 from sign-extending into negative `int` values on platforms where plain `char` is signed",explanation:"If plain `char` is signed, a byte like 0xE0 becomes -32 when promoted, subtracting from `hash` or causing inconsistent hashes across architectures. Casting to `(unsigned char)` guarantees values in 0..255."},{id:6,question:"What serious bug occurs if `sym_put` sets `node->name = key;` without deep-copying the string onto the heap?",options:["Pointer aliasing: if the caller modifies or pops its local `char buf[64]` stack buffer, the symbol table's stored key silently mutates or becomes a dangling pointer","The C compiler refuses to compile any assignment between two `char *` pointers","DJB2 immediately returns 0 for every string that lives on the stack","The `buckets` array shrinks back to capacity 0"],answer:"Pointer aliasing: if the caller modifies or pops its local `char buf[64]` stack buffer, the symbol table's stored key silently mutates or becomes a dangling pointer",explanation:"A symbol table outlives individual parser token buffers. Deep copying via `malloc(strlen(s) + 1)` and `memcpy` gives each `SymbolNode` independent heap ownership of its strings."},{id:7,question:"Why is `calloc(capacity, sizeof(SymbolNode *))` preferred over `malloc(capacity * sizeof(SymbolNode *))` when allocating the bucket array?",options:["`calloc` zero-initializes every bucket pointer to NULL, preventing lookups from dereferencing uninitialized garbage addresses","`calloc` automatically runs `djb2_hash` on all buckets during allocation","`malloc` can only allocate arrays of `int`, never arrays of pointers","`calloc` frees itself automatically when the function returns"],answer:"`calloc` zero-initializes every bucket pointer to NULL, preventing lookups from dereferencing uninitialized garbage addresses",explanation:"An empty bucket must hold `NULL` so `while (curr)` terminates cleanly. `malloc` leaves indeterminate bytes in the pointer array unless explicitly zeroed."},{id:8,question:"Two distinct identifiers `total` and `ptr` hash to the same bucket index 3. How does `sym_get` distinguish them during lookup?",options:["It walks the chain at `buckets[3]` and compares keys with `strcmp(curr->name, name) == 0`","It assumes the first node in `buckets[3]` is always the right symbol","It checks `curr->name == name` using pointer address equality","It overwrites `total` with `ptr` so only one key ever exists in bucket 3"],answer:"It walks the chain at `buckets[3]` and compares keys with `strcmp(curr->name, name) == 0`",explanation:"Different strings can map to the same modulo bucket (a collision). `strcmp` verifies exact character-by-character content equality; comparing pointers with `==` only checks memory addresses and fails on separate string buffers."},{id:9,question:"Why does comparing `if (curr->name == name)` fail in a C string dictionary even when both strings contain `'count'`?",options:["`==` compares the heap/stack memory addresses of the two `char *` pointers rather than the characters stored at those addresses","`==` is only valid for `double` and `float` types in C","`curr->name` is stored in reverse byte order inside `SymbolNode`","`name` is automatically freed by `djb2_hash` before the comparison"],answer:"`==` compares the heap/stack memory addresses of the two `char *` pointers rather than the characters stored at those addresses",explanation:"Because `curr->name` is a heap-allocated deep copy and the query `name` is usually a separate literal or stack buffer, their pointer addresses differ even when their string contents match."},{id:10,question:"What happens in `sym_put` when an identifier like `count` is inserted a second time with updated type or scope metadata?",options:["The existing `SymbolNode` in the bucket chain is matched via `strcmp` and its metadata fields are updated in-place without allocating a duplicate node","A second `SymbolNode` with the exact same `name` is always appended to the tail of the chain","The entire hash table is cleared and recreated from scratch","Both the old and new nodes are deleted to resolve the duplicate key"],answer:"The existing `SymbolNode` in the bucket chain is matched via `strcmp` and its metadata fields are updated in-place without allocating a duplicate node",explanation:"A dictionary/symbol table enforces unique keys per table. Updating in-place keeps `count` accurate and avoids duplicate entries on lookup."},{id:11,question:"When updating `curr->type` and `curr->scope` in-place inside `sym_put`, why should you allocate the new strings BEFORE freeing `curr->type` and `curr->scope`?",options:["If `malloc` fails (returns NULL), the existing node metadata remains intact instead of leaving dangling freed pointers inside the table","Because C forbids calling `free()` before `malloc()` inside the same function","`dup_string` reads from `curr->type` to compute the length of the new string","Freeing after allocation doubles the speed of `strcmp`"],answer:"If `malloc` fails (returns NULL), the existing node metadata remains intact instead of leaving dangling freed pointers inside the table",explanation:"Allocating new resources before releasing old ones provides strong exception/error safety: on out-of-memory, `sym_put` returns `false` without corrupting the live `SymbolNode`."},{id:12,question:"Why is Separate Chaining often preferred over Open Addressing (linear probing) for a dynamic C string symbol table?",options:["Separate chaining avoids primary clustering, handles deletions without tombstone markers, and allows nodes to stay valid at stable heap addresses during rehash","Separate chaining never requires dynamic memory allocation (`malloc` or `calloc`)","Open addressing cannot store strings longer than 4 characters","Separate chaining guarantees zero collisions for all possible identifier names"],answer:"Separate chaining avoids primary clustering, handles deletions without tombstone markers, and allows nodes to stay valid at stable heap addresses during rehash",explanation:"In compilers, AST nodes or IR builders often hold `const SymbolNode *` pointers; in separate chaining, rehashing only relinks bucket pointers while each `SymbolNode` stays at the same heap address."},{id:13,question:"What is the purpose of caching `uint32_t raw_hash` directly inside each `SymbolNode` struct?",options:["During `sym_rehash()`, the new bucket index is computed directly as `node->raw_hash % new_capacity` without re-scanning every character of `node->name`","It replaces the need to store `node->name` in the struct","It prevents `strcmp` from ever being called during `sym_get`","It compresses `node->type` and `node->scope` into a single 32-bit integer"],answer:"During `sym_rehash()`, the new bucket index is computed directly as `node->raw_hash % new_capacity` without re-scanning every character of `node->name`",explanation:"Caching the unreduced 32-bit DJB2 hash turns rehashing into pure pointer relinking with integer modulo, avoiding O(N * L) string re-hashing."},{id:14,question:"In `sym_rehash(st, new_capacity)`, why must you save `SymbolNode *next_node = curr->next;` BEFORE relinking `curr` into `new_buckets[new_idx]`?",options:["Overwriting `curr->next = new_buckets[new_idx]` destroys the link to the remaining nodes in the old bucket chain","`new_buckets` automatically sorts all nodes alphabetically only if `next_node` is saved","C compilers throw a syntax error if `curr->next` appears on both sides of `=`","Saving `next_node` frees the old string automatically"],answer:"Overwriting `curr->next = new_buckets[new_idx]` destroys the link to the remaining nodes in the old bucket chain",explanation:"Once `curr->next` is reassigned to point into the new bucket list, the old chain tail would be lost forever unless cached in `next_node` beforehand."},{id:15,question:"In integer arithmetic, how does `(st->count + 1) * 4 > st->capacity * 3` test whether the load factor exceeds 0.75 without floating-point math?",options:["Cross-multiplying `(count + 1) / capacity > 3 / 4` yields `(count + 1) * 4 > capacity * 3` cleanly in exact integer arithmetic","Multiplying by 4 converts bytes into 32-bit words before hashing","It checks whether there are at least 4 collisions in bucket 3","It doubles the capacity every time `count` is divisible by 3"],answer:"Cross-multiplying `(count + 1) / capacity > 3 / 4` yields `(count + 1) * 4 > capacity * 3` cleanly in exact integer arithmetic",explanation:"Avoiding `double` arithmetic in hot insert paths keeps load-factor checks fast and exact (assuming `capacity` does not overflow `size_t`)."},{id:16,question:"When deleting the FIRST node in a bucket chain inside `sym_delete`, what pointer must be updated?",options:["`st->buckets[idx]` must be updated to point to `curr->next` because `prev` is `NULL`","`st->buckets[0]` is always set to `NULL` regardless of which bucket matched","`curr->next` is set to point back to `st->buckets[idx]`","Only `st->count` is decremented; `st->buckets[idx]` updates automatically on `free(curr)`"],answer:"`st->buckets[idx]` must be updated to point to `curr->next` because `prev` is `NULL`",explanation:"When deleting the head of a bucket chain, there is no predecessor node (`prev == NULL`), so the bucket slot itself (`st->buckets[idx]`) must advance to `curr->next`."},{id:17,question:"In `free_symbol_node(SymbolNode *node)`, what happens if a student calls `free(node)` BEFORE calling `free(node->name)`?",options:["Undefined Behavior (Use-After-Free) when later reading `node->name`, or a permanent heap memory leak if `free(node->name)` is skipped","C's garbage collector automatically frees `node->name`, `node->type`, and `node->scope` together","The OS merges `node->name` back into the `buckets` array","`free(node)` recursively frees every pointer member inside the struct"],answer:"Undefined Behavior (Use-After-Free) when later reading `node->name`, or a permanent heap memory leak if `free(node->name)` is skipped",explanation:"C has no automatic deep free. Once `free(node)` executes, dereferencing `node->name` is invalid memory access; therefore child string pointers must always be freed before the parent struct."},{id:18,question:'Why is `djb2_hash("")` (an empty C string) valid and safe in our `djb2_hash` function, and what value does it return?',options:["The `while` loop terminates immediately upon reading `'\\0'`, returning the initial seed `5381`","It causes a division-by-zero crash inside `djb2_hash`","It reads 1 byte past the stack frame and returns `-1`",'It returns `0` because `strlen("") * 33` equals `0`'],answer:"The `while` loop terminates immediately upon reading `'\\0'`, returning the initial seed `5381`",explanation:"An empty string is a valid 1-byte null-terminated string `{'\\0'}`. The loop condition fails on the first character and cleanly returns `5381u` (mapped to `5381 % capacity`)."},{id:19,question:"What happens if `sym_get(st, NULL, &probes)` is called without an early `if (!st || !name) return NULL;` guard?",options:["Passing `NULL` to `strcmp` triggers an immediate Segmentation Fault (SIGSEGV) when dereferencing address `0x0`","`strcmp` safely returns `-1` when given a `NULL` pointer","`djb2_hash(NULL)` hashes the string `'NULL'` automatically","The table resizes itself to capacity 0"],answer:"Passing `NULL` to `strcmp` triggers an immediate Segmentation Fault (SIGSEGV) when dereferencing address `0x0`",explanation:"Standard library `strcmp` assumes both arguments are valid non-null pointers. Defensive NULL checks at API entry points prevent crashes on malformed inputs."},{id:20,question:"What is the expected lookup time complexity of `sym_get` for an identifier of length L when load factor alpha = N / M is kept <= 0.75?",options:["O(L) average time, because hashing scans L characters once and the expected chain length is bounded by a small constant (< 1)","O(1) strictly independent of key length L even for 10-megabyte strings","O(N log N) because chains are binary-searched on every lookup","O(M^2) because every empty bucket must be checked"],answer:"O(L) average time, because hashing scans L characters once and the expected chain length is bounded by a small constant (< 1)",explanation:"Unlike fixed-size integer keys, string keys require scanning L characters both in `djb2_hash` and `strcmp`. With bounded load factor, the number of nodes inspected is O(1), making total average work O(L)."},{id:21,question:"In the worst case where an adversarial input forces all N distinct identifiers into the exact same bucket, what is the lookup time complexity?",options:["O(N * L), because all N nodes in that single bucket chain may need an O(L) `strcmp` comparison","O(log N), because separate chaining auto-balances into an AVL tree in C","O(L / N), because collisions divide the work across threads","O(1), because DJB2 resolves all collisions inside CPU registers"],answer:"O(N * L), because all N nodes in that single bucket chain may need an O(L) `strcmp` comparison",explanation:"If all N keys collide into one linked list, `sym_get` degrades to a linear linked-list scan of N nodes, each costing up to O(L) for `strcmp`."},{id:22,question:"Why is choosing a prime table capacity such as 7, 17, or 37 generally better than a power of two (like 8 or 16) when indexing with `% capacity`?",options:["Modulo by a power of two uses only the lowest k bits of the hash, whereas a prime modulus mixes information across all bits and reduces collisions on patterned keys","C compilers prohibit using `%` with even divisors on `uint32_t`","Prime capacities use half as many bytes per `SymbolNode *` pointer","Power-of-two arrays cannot be allocated with `calloc`"],answer:"Modulo by a power of two uses only the lowest k bits of the hash, whereas a prime modulus mixes information across all bits and reduces collisions on patterned keys",explanation:"For example, `% 16` is identical to `& 15`, discarding the upper 28 bits of the hash. A prime capacity ensures upper bits influence the final remainder."},{id:23,question:"In a real multi-block C compiler, how can a symbol table support variable shadowing (e.g., an inner `for_loop` declaring its own `idx` alongside an outer `idx`)?",options:["Either key entries by the compound pair `(name, scope)` or maintain a stack of per-scope `SymbolTable` instances searched from innermost to outermost","Delete the outer variable permanently whenever an inner block opens","Hash only the data type (`int`) instead of the variable name","Force all variables in the entire C program to share one global scope"],answer:"Either key entries by the compound pair `(name, scope)` or maintain a stack of per-scope `SymbolTable` instances searched from innermost to outermost",explanation:"A scope stack (or compound `(name, scope)` key) preserves outer bindings while letting inner blocks shadow the same identifier name, and cleanly pops the inner table at `}`."},{id:24,question:"If a single-key SymbolTable inserts 500 identifiers and updates `count` 200 times in-place, how many `SymbolNode` structs exist in memory (assuming no deletions)?",options:["500 nodes, because in-place updates overwrite metadata on existing nodes rather than allocating new nodes","700 nodes, because every `sym_put` allocates a brand-new `SymbolNode`","300 nodes, because updates cancel out earlier insertions","1024 nodes, rounded up to the nearest power of two"],answer:"500 nodes, because in-place updates overwrite metadata on existing nodes rather than allocating new nodes",explanation:"Updating an existing symbol updates `type`, `scope`, and `line_no` inside the matched `SymbolNode`, keeping `st->count` at 500."},{id:25,question:"What is the exact memory teardown responsibility of `sym_destroy(SymbolTable *st)`?",options:["Walk every bucket `0..capacity-1`, free each node's `name`, `type`, `scope`, and node struct, then free `st->buckets`, and finally free `st`","Call `free(st)` once; the C runtime automatically traverses and frees `st->buckets` and every `SymbolNode`","Free only `st->buckets[0]` because all buckets share one contiguous linked list","Set `st->count = 0` without calling `free()` so the OS reuses the pointers"],answer:"Walk every bucket `0..capacity-1`, free each node's `name`, `type`, `scope`, and node struct, then free `st->buckets`, and finally free `st`",explanation:"Every `malloc`/`calloc` must be paired with a matching `free` in bottom-up ownership order (strings -> node -> bucket array -> table struct) for zero Valgrind/ASan leaks."}],de='================================================================================\r\nCODER & ACCOTAX - PRINTABLE STUDY NOTE\r\nSegment 2 · Module 002_003: Hash Tables, Collision Resolution & Hash Functions\r\nTopic 5: Example & Discussion: Building a High-Speed String Dictionary / Symbol Table in C\r\nEducator: Sukanta Hui · Barrackpore, West Bengal, India\r\n================================================================================\r\n\r\n1. WHY COMPILERS & INTERPRETERS NEED A STRING HASH TABLE\r\n--------------------------------------------------------------------------------\r\nDuring lexical analysis and semantic checking, a C compiler encounters thousands\r\nof identifier tokens (e.g., `count`, `total`, `idx`, `maxVal`, `ptr`). For every\r\nreference, the compiler must verify:\r\n  * Was this identifier declared?\r\n  * What is its data type (`int`, `double`, `char *`, `size_t`)?\r\n  * Which lexical scope (`global`, `main()`, `for_loop`, `helper()`) owns it?\r\n  * On which source line was it declared?\r\n\r\nIf identifiers were stored in an unsorted array or singly linked list, every\r\nlookup would require O(N) string comparisons (`strcmp`), turning a 10,000-line\r\ncompile into millions of wasted character checks. A hash-backed Symbol Table\r\nresolves lookups in O(L) average time, where L is the identifier string length.\r\n\r\n2. THE DJB2 STRING HASH FUNCTION (DAN BERNSTEIN)\r\n--------------------------------------------------------------------------------\r\nStandard C implementation:\r\n\r\n    uint32_t djb2_hash(const char *str) {\r\n        uint32_t hash = 5381u;\r\n        unsigned char c;\r\n        while ((c = (unsigned char)(*str++)) != \'\\0\') {\r\n            hash = ((hash << 5) + hash) + (uint32_t)c; /* hash * 33 + c */\r\n        }\r\n        return hash;\r\n    }\r\n\r\nKey Design Reasons:\r\n  1. Seed 5381: Empirical prime-like initial state that avoids trivial zero-\r\n     multiplication traps on leading null/low bytes.\r\n  2. Multiplier 33: Computed as `(hash << 5) + hash` (one left shift by 5 plus\r\n     one addition). Modern CPUs execute shift + add faster than hardware\r\n     integer multiply on older/embedded pipelines, while delivering strong\r\n     avalanche dispersion across short ASCII identifier names.\r\n  3. Unsigned `uint32_t` arithmetic: Unsigned overflow in C is strictly well-\r\n     defined modulo 2^32. Signed integer overflow (`int`) is Undefined Behavior!\r\n  4. `(unsigned char)` cast: On platforms where plain `char` is signed (-128 to\r\n     127), bytes >= 128 sign-extend to negative values and subtract from `hash`\r\n     unless cast to `unsigned char` first.\r\n\r\n3. SEPARATE CHAINING ARCHITECTURE & STRING OWNERSHIP IN C\r\n--------------------------------------------------------------------------------\r\nData Structures:\r\n\r\n    typedef struct SymbolNode {\r\n        char *name;              /* Deep-copied heap key (never raw alias!) */\r\n        char *type;              /* Deep-copied metadata: "int", "double"   */\r\n        char *scope;             /* Deep-copied metadata: "global", "main()"*/\r\n        int line_no;             /* Source declaration line number          */\r\n        uint32_t raw_hash;       /* Cached DJB2 hash for O(1) bucket rehash */\r\n        struct SymbolNode *next; /* Next colliding node in bucket chain     */\r\n    } SymbolNode;\r\n\r\n    typedef struct SymbolTable {\r\n        SymbolNode **buckets;    /* calloc\'d array of M head pointers       */\r\n        size_t capacity;         /* Current bucket count M (ideally prime)  */\r\n        size_t count;            /* Active symbol count N                   */\r\n    } SymbolTable;\r\n\r\nCRITICAL OWNERSHIP RULE (Deep Copy vs Pointer Aliasing):\r\n  Never assign `node->name = input_buffer;` directly!\r\n  If the caller reuses or pops `input_buffer` from the stack, `node->name`\r\n  becomes a dangling pointer or silently mutates! Always allocate a dedicated\r\n  heap copy (`malloc(strlen(s) + 1)` + `memcpy`) inside `dup_string()`.\r\n\r\n4. CORE OPERATIONS WALKTHROUGH\r\n--------------------------------------------------------------------------------\r\n  [A] INSERT OR UPDATE (`sym_put`)\r\n      1. Compute `raw_hash = djb2_hash(name)` and `idx = raw_hash % capacity`.\r\n      2. Walk `buckets[idx]` comparing `strcmp(curr->name, name) == 0`.\r\n      3. If matched: allocate new `type` and `scope` strings FIRST; only after\r\n         allocation succeeds, free old strings and overwrite metadata in-place.\r\n         (No duplicate node created!)\r\n      4. If not matched: check load factor `(count + 1) / capacity > 0.75`.\r\n         If exceeded, trigger `sym_rehash()` and recompute `idx`.\r\n      5. Allocate `SymbolNode`, deep-copy strings, cache `raw_hash`, and link\r\n         at the head of `buckets[idx]` in O(1) pointer steps.\r\n\r\n  [B] LOOKUP (`sym_get`)\r\n      1. Compute `idx = djb2_hash(name) % capacity`.\r\n      2. Walk only the short chain at `buckets[idx]`, checking `strcmp`.\r\n      3. Return `const SymbolNode *` on hit, or `NULL` on miss.\r\n\r\n  [C] DELETE (`sym_delete`)\r\n      1. Track `prev` and `curr` while walking `buckets[idx]`.\r\n      2. Unlink `curr`:\r\n         - If `prev == NULL` (head node): `buckets[idx] = curr->next;`\r\n         - Else (middle/tail): `prev->next = curr->next;`\r\n      3. Free `curr->name`, `curr->type`, `curr->scope` BEFORE calling `free(curr)`.\r\n      4. Unlike Open Addressing, Separate Chaining needs NO tombstone markers!\r\n\r\n  [D] REHASHING (`sym_rehash`)\r\n      * Trigger when load factor alpha = N / M exceeds 0.75.\r\n      * Allocate `new_buckets` with `calloc(new_cap, sizeof(SymbolNode *))`.\r\n      * Move existing `SymbolNode *` pointers directly using cached\r\n        `curr->raw_hash % new_cap` — zero string copies, zero re-hashing!\r\n\r\n5. ASYMPTOTIC COMPLEXITY SUMMARY (L = key string length, N = entries, M = buckets)\r\n--------------------------------------------------------------------------------\r\nOperation        Average Time     Worst-Case Time   Auxiliary Space\r\n--------------------------------------------------------------------------------\r\ndjb2_hash(key)   O(L)             O(L)              O(1)\r\nsym_put()        O(L) amortized   O(N * L)          O(L) per new entry\r\nsym_get()        O(L)             O(N * L)          O(1)\r\nsym_delete()     O(L)             O(N * L)          O(1)\r\nsym_rehash()     O(N + M_new)     O(N + M_new)      O(M_new) pointer array\r\nsym_destroy()    O(N + M)         O(N + M)          O(1)\r\n--------------------------------------------------------------------------------\r\n\r\n6. COMMON BUGS & CORNER CASES TO WATCH OUT FOR\r\n--------------------------------------------------------------------------------\r\n[!] Bug 1: Freeing `node` before `node->name` -> Use-After-Free crash or leak.\r\n[!] Bug 2: Using `malloc` instead of `calloc` for `buckets` -> garbage pointers\r\n           in empty slots cause instant SIGSEGV on first lookup.\r\n[!] Bug 3: Checking `if (curr->name == name)` (pointer equality) instead of\r\n           `strcmp(curr->name, name) == 0` (string content equality).\r\n[!] Bug 4: Replacing old `curr->type` via `free(curr->type)` before confirming\r\n           the new `dup_string()` succeeded (leaves dangling pointer on OOM).\r\n[!] Bug 5: Passing `NULL` into `djb2_hash` or `strcmp` without null guards.\r\n[!] Corner Case: Empty string `""` is valid in C; `djb2_hash("")` returns `5381`.\r\n[!] Corner Case: Lexical shadowing across scopes requires either a compound key\r\n    `(name, scope)` or a stack of per-scope symbol tables (`inner -> outer`).\r\n\r\n================================================================================\r\nCoder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r\n================================================================================\r\n',$=`/**\r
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
`,he=["int","double","char *","size_t","bool","float"],me=["global","main()","for_loop","helper()"],pe=[7,11,17],ue=[{name:"count",type:"int",scope:"main()",lineNo:12},{name:"total",type:"double",scope:"main()",lineNo:13},{name:"idx",type:"size_t",scope:"for_loop",lineNo:18},{name:"ptr",type:"char *",scope:"main()",lineNo:21},{name:"maxVal",type:"int",scope:"global",lineNo:4},{name:"flag",type:"bool",scope:"helper()",lineNo:35},{name:"sum",type:"double",scope:"main()",lineNo:14},{name:"len",type:"size_t",scope:"helper()",lineNo:36}],xe=[{name:"count",type:"int",scope:"main()",lineNo:12},{name:"total",type:"double",scope:"main()",lineNo:13},{name:"idx",type:"size_t",scope:"for_loop",lineNo:18},{name:"ptr",type:"char *",scope:"main()",lineNo:21},{name:"maxVal",type:"int",scope:"global",lineNo:4}];function O(f){let a=5381;const w=[],m=new TextEncoder().encode(f||"");for(let j=0;j<m.length;j++){const L=m[j],C=a;a=Math.imul(a,33)+L>>>0,w.push({index:j,ch:f[j]??`0x${L.toString(16)}`,ascii:L,prevHash:C,nextHash:a})}return{rawHash:a>>>0,steps:w}}function J(f){const a=Array.from({length:f},()=>[]);for(const w of xe){const{rawHash:d}=O(w.name),m=d%f;a[m].unshift({...w,rawHash:d})}return a}function ke(){const f=c.useRef([]),[a,w]=c.useState(7),[d,m]=c.useState(()=>J(7)),[j,L]=c.useState("flag"),[C,E]=c.useState("bool"),[A,D]=c.useState("helper()"),[H,U]=c.useState("35"),[B,g]=c.useState(3),[V,u]=c.useState("ptr"),[G,N]=c.useState([]),[k,h]=c.useState("READY"),[Y,_]=c.useState(0),[K,P]=c.useState(["Initialized SymbolTable with M = 7 buckets (calloc). Notice 'total' and 'ptr' both map to bucket[3] via DJB2 % 7."]);c.useEffect(()=>{const n=new IntersectionObserver(t=>{t.forEach(r=>{r.isIntersecting&&r.target.classList.add("is-visible")})},{threshold:.08});return f.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[]);const v=n=>{n&&!f.current.includes(n)&&f.current.push(n)},i=j.trim(),T=c.useMemo(()=>O(i),[i]),z=i?T.rawHash%a:null,I=c.useMemo(()=>{let n=0,t=0,r=0;for(const s of d)n+=s.length,s.length>t&&(t=s.length),s.length>0&&r++;const o=n/a;return{totalEntries:n,maxChain:t,nonEmptyBuckets:r,loadFactor:o}},[d,a]),p=n=>{P(t=>[n,...t].slice(0,5))},X=()=>{if(!i){h("MISS"),p("[ERROR] sym_put(st, NULL/empty): Identifier name cannot be empty.");return}const n=parseInt(H,10),t=Number.isNaN(n)||n<1?1:n,{rawHash:r}=O(i),o=r%a,s=d[o],l=s.findIndex(y=>y.name===i),x=[];if(l!==-1){for(let S=0;S<=l;S++)x.push(s[S].name);const y=d.map((S,te)=>te!==o?S:S.map((F,se)=>se===l?{...F,type:C,scope:A,lineNo:t}:F));m(y),g(o),u(i),N(x),h("UPDATE"),_(l+1),p(`sym_put("${i}") -> djb2=${r}, bucket[${o}], strcmp matched node #${l+1} -> UPDATED in-place (${C}, ${A}, L${t}).`);return}for(let y=0;y<s.length;y++)x.push(s[y].name);const b={name:i,type:C,scope:A,lineNo:t,rawHash:r},R=d.map((y,S)=>S===o?[b,...y]:y);m(R),g(o),u(i),N(x),h("INSERT"),_(s.length+1);const M=s.length>0?` (collision chain now length ${s.length+1})`:" (bucket was empty)";p(`sym_put("${i}") -> djb2=${r}, bucket[${o}]${M} -> malloc(SymbolNode) linked at head.`)},Q=()=>{if(!i){h("MISS"),p("[ERROR] sym_get(st, empty): Enter an identifier name to look up.");return}const{rawHash:n}=O(i),t=n%a,r=d[t],o=[];let s=null;for(let l=0;l<r.length;l++)if(o.push(r[l].name),r[l].name===i){s=r[l];break}g(t),N(o),_(o.length),s?(u(s.name),h("HIT"),E(s.type),D(s.scope),U(String(s.lineNo)),p(`sym_get("${i}") -> djb2=${n}, bucket[${t}] -> HIT after ${o.length} strcmp probe(s): ${s.type} (${s.scope}, L${s.lineNo}).`)):(u(""),h("MISS"),p(`sym_get("${i}") -> djb2=${n}, bucket[${t}] -> MISS after scanning ${o.length} node(s).`))},Z=()=>{if(!i){h("MISS"),p("[ERROR] sym_delete(st, empty): Enter an identifier name to delete.");return}const{rawHash:n}=O(i),t=n%a,r=d[t],o=r.findIndex(b=>b.name===i);if(o===-1){g(t),u(""),N(r.map(b=>b.name)),h("MISS"),_(r.length),p(`sym_delete("${i}") -> bucket[${t}] -> NOT FOUND after ${r.length} probe(s).`);return}const s=r.slice(0,o+1).map(b=>b.name),l=d.map((b,R)=>R===t?b.filter(M=>M.name!==i):b),x=o===0?`buckets[${t}] = curr->next`:"prev->next = curr->next";m(l),g(t),u(""),N(s),h("DELETE"),_(o+1),p(`sym_delete("${i}") -> unlinked (${x}) -> freed name/type/scope & SymbolNode.`)},W=n=>{if(n===a)return;const t=Array.from({length:n},()=>[]);let r=0;for(const o of d)for(let s=o.length-1;s>=0;s--){const l=o[s],x=l.rawHash%n;t[x].unshift(l),r++}w(n),m(t),g(i?T.rawHash%n:null),u(""),N([]),h("REHASH"),_(0),p(`sym_rehash(st, ${n}) -> redistributed ${r} existing SymbolNodes via cached node->raw_hash % ${n} (0 string reallocations!).`)},q=n=>{L(n.name),E(n.type),D(n.scope),U(String(n.lineNo));const{rawHash:t}=O(n.name);g(t%a),u(""),N([])},ee=()=>{w(7),m(J(7)),L("flag"),E("bool"),D("helper()"),U("35"),g(3),u("ptr"),N([]),h("READY"),_(0),P(["Reset SymbolTable to 5 C declarations across M = 7 buckets. Click 'Insert / Update' to add 'flag', or try Lookup/Rehash!"])},ne=()=>{m(Array.from({length:a},()=>[])),g(null),u(""),N([]),h("READY"),_(0),p(`sym_destroy() + sym_create(${a}): All heap SymbolNodes freed; ${a} NULL buckets ready.`)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 002_003 · Topic 5"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Building a High-Speed String Dictionary / Symbol Table in C"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["How do C compilers track thousands of variable names, data types, and scopes without slowing to a crawl? Let's design a leak-free ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"SymbolTable"})," powered by the"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"DJB2"})," string hash,"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Separate Chaining"}),", and deep-copied string ownership."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-205"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🗂️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Compiler's Labeled Cubby Cabinet"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Analogy & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Why Scanning Lists Fails"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine a compiler reading 10,000 lines of C code. If it kept variables like"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"count"}),","," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"total"}),", and"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"idx"})," in one long list, checking every variable reference would mean comparing thousands of names one by one."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. The DJB2 Barcode Stamp"}),e.jsxs("p",{className:"leading-relaxed",children:["Instead of searching blindly, we feed each identifier through ",e.jsx("code",{className:"text-sky-300 font-mono",children:"djb2_hash"}),": start at"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"5381"}),", then for every character compute"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"hash * 33 + c"}),". Modulo table size ",e.jsx("code",{className:"font-mono",children:"M"})," instantly names the exact cubby drawer!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Laminated Namecards in Drawers"}),e.jsxs("p",{className:"leading-relaxed",children:["If ",e.jsx("code",{className:"font-mono text-sky-300",children:"total"})," and ",e.jsx("code",{className:"font-mono text-amber-300",children:"ptr"})," both land in Drawer #3, they hang together on a tiny linked chain (",e.jsx("code",{className:"font-mono",children:"SymbolNode"}),"). Each card owns its own copied name, type, and scope so temporary input buffers never corrupt the cabinet."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3.5",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:[`"Sir, when building our symbol table in C, why can't `,e.jsx("code",{className:"font-mono text-rose-300",children:"sym_put"})," just assign ",e.jsx("code",{className:"font-mono text-rose-300",children:"node->name = token_buf;"})," instead of calling ",e.jsx("code",{className:"font-mono text-cyan-300",children:"malloc"})," and ",e.jsx("code",{className:"font-mono text-cyan-300",children:"memcpy"}),' for every string?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Think about what the lexer does on the very next word, Swadeep! It reuses that same ',e.jsx("code",{className:"font-mono",children:"char token_buf[64]"})," stack buffer to read the next identifier. If ",e.jsx("code",{className:"font-mono",children:"node->name"}),' only stored an alias pointer, every old symbol in your table would magically rename itself—or turn into a dangling pointer once that function returns!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:[`"Makes sense! And why does Dan Bernstein's DJB2 multiply by `,e.jsx("code",{className:"font-mono text-amber-300",children:"33"})," using ",e.jsx("code",{className:"font-mono text-cyan-300",children:"((hash << 5) + hash) + c"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Because ',e.jsx("code",{className:"font-mono",children:"hash << 5"})," is ",e.jsx("code",{className:"font-mono",children:"hash * 32"}),", plus ",e.jsx("code",{className:"font-mono",children:"hash"})," gives ",e.jsx("code",{className:"font-mono",children:"33 * hash"})," using just one bit-shift and one addition! Starting at ",e.jsx("code",{className:"font-mono",children:"5381"})," with multiplier ",e.jsx("code",{className:"font-mono",children:"33"})," spreads short C identifiers like ",e.jsx("code",{className:"font-mono",children:"idx"}),", ",e.jsx("code",{className:"font-mono",children:"i"}),", and ",e.jsx("code",{className:"font-mono",children:"sum"}),' surprisingly evenly."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Wait Sir, what if someone passes a string with an accented byte like ',e.jsx("code",{className:"font-mono",children:"0xE9"}),"? On GCC Windows/Linux, ",e.jsx("code",{className:"font-mono",children:"char"}),` is signed—won't adding a negative value mess up the hash?"`]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Sharp eye, Abhronila! Always cast ',e.jsx("code",{className:"font-mono text-emerald-300",children:"(unsigned char)(*str++)"})," before adding to ",e.jsx("code",{className:"font-mono text-emerald-300",children:"uint32_t hash"}),". That keeps every byte cleanly in ",e.jsx("code",{className:"font-mono",children:"0..255"}),' and guarantees unsigned wraparound modulo 2³² instead of signed overflow Undefined Behavior."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Debangshu:"})," ",e.jsx("em",{children:'"Why did we pick Separate Chaining over Linear Probing here, and what happens when the table fills up?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"With Separate Chaining, deleting a temporary loop variable never leaves tombstone clutter, and compiler AST nodes can safely hold pointers to ',e.jsx("code",{className:"font-mono",children:"SymbolNode"})," even during ",e.jsx("code",{className:"font-mono",children:"sym_rehash()"}),"! Best of all, because each node caches ",e.jsx("code",{className:"font-mono text-sky-300",children:"raw_hash"}),', resizing at load factor α > 0.75 just relinks pointers without re-scanning strings."']})]})]})]})]})}),e.jsx("section",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Compiler Symbol Table Lookup Playground"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Insert, update, look up, or delete C variable names with"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"type"})," &"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"scope"})," metadata using"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"DJB2 + Separate Chaining"}),"."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Entries (N): ",e.jsx("strong",{className:"text-white",children:I.totalEntries})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-400",children:["Buckets (M): ",e.jsx("strong",{className:"text-white",children:a})]}),e.jsxs("span",{className:`px-2.5 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${I.loadFactor>.75?"border-amber-500/60 text-amber-300":"border-slate-800 text-emerald-400"}`,children:["Load α: ",e.jsx("strong",{className:"text-white",children:I.loadFactor.toFixed(2)})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-purple-300",children:["Max Chain: ",e.jsx("strong",{className:"text-white",children:I.maxChain})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300",children:["Last Probes: ",e.jsx("strong",{className:"text-white",children:Y})]})]})]}),I.loadFactor>.75&&e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200",children:[e.jsxs("span",{children:["⚠️ Load factor ",e.jsxs("strong",{children:["α = ",I.loadFactor.toFixed(2)]})," exceeded ",e.jsx("strong",{children:"0.75"}),"! Chains are lengthening—trigger a rehash to distribute entries across more prime buckets."]}),a<17&&e.jsxs("button",{onClick:()=>W(a===7?11:17),className:"px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono transition",children:["Rehash M → ",a===7?11:17]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("span",{className:"text-[11px] font-mono text-slate-400 mr-1",children:"Quick Variables:"}),ue.map(n=>e.jsx("button",{onClick:()=>q(n),className:`px-2.5 py-1 rounded-md font-mono text-xs border transition ${i===n.name?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-900 border-slate-800 text-slate-300 hover:border-cyan-500/50"}`,children:n.name},n.name))]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"text-[11px] font-mono text-slate-400 mr-1",children:"Table Size M:"}),pe.map(n=>e.jsx("button",{onClick:()=>W(n),className:`px-2.5 py-1 rounded-md font-mono text-xs font-bold border transition ${a===n?"bg-sky-500 text-slate-950 border-sky-400":"bg-slate-900 text-slate-300 border-slate-800 hover:border-sky-500/50"}`,children:n},n))]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Identifier Key"}),e.jsx("input",{type:"text",value:j,onChange:n=>L(n.target.value),placeholder:"e.g. count",className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-cyan-300 focus:outline-none focus:border-cyan-400"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"C Type Metadata"}),e.jsx("select",{value:C,onChange:n=>E(n.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-sky-300 focus:outline-none focus:border-sky-400",children:he.map(n=>e.jsx("option",{value:n,children:n},n))})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Lexical Scope"}),e.jsx("select",{value:A,onChange:n=>D(n.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-emerald-300 focus:outline-none focus:border-emerald-400",children:me.map(n=>e.jsx("option",{value:n,children:n},n))})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-[11px] font-mono text-slate-400 uppercase",children:"Source Line #"}),e.jsx("input",{type:"number",min:"1",max:"9999",value:H,onChange:n=>U(n.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-amber-300 focus:outline-none focus:border-amber-400"})]}),e.jsxs("div",{className:"sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-2.5 pt-2",children:[e.jsx("button",{onClick:X,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/60",children:"➕ Insert / Update (sym_put)"}),e.jsx("button",{onClick:Q,className:"px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition shadow-md shadow-emerald-950/60",children:"🔍 Lookup (sym_get)"}),e.jsx("button",{onClick:Z,className:"px-4 py-2 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm transition",children:"🗑️ Delete (sym_delete)"}),e.jsx("button",{onClick:ee,className:"ml-auto px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition",children:"Reset Sample"}),e.jsx("button",{onClick:ne,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-semibold text-xs border border-slate-800 transition",children:"Clear All"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:["Live DJB2 Hash Trace for"," ",e.jsxs("span",{className:"text-cyan-300 font-bold",children:['"',i||"",'"']})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300",children:["seed = ",e.jsx("strong",{className:"text-amber-300",children:"5381"})]}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-sky-300",children:["raw_hash = ",e.jsx("strong",{className:"text-white",children:T.rawHash})]}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300",children:[T.rawHash," % ",a," ="," ",e.jsxs("strong",{className:"text-white",children:["bucket[",z!==null?z:5381%a,"]"]})]})]})]}),T.steps.length===0?e.jsxs("div",{className:"text-xs font-mono text-slate-400 bg-slate-900/70 border border-slate-800 rounded-lg p-3",children:['Empty string "": loop skips 0 bytes and returns initial DJB2 seed ',e.jsx("strong",{className:"text-amber-300",children:"5381"})," (bucket[",5381%a,"])."]}):e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:T.steps.map(n=>e.jsxs("div",{className:"px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono space-y-0.5",children:[e.jsxs("div",{className:"text-cyan-300 font-bold",children:["'",n.ch,"' ",e.jsxs("span",{className:"text-slate-400",children:["(",n.ascii,")"]})]}),e.jsxs("div",{className:"text-slate-400",children:[n.prevHash," * 33 + ",n.ascii]}),e.jsxs("div",{className:"text-emerald-300 font-semibold",children:["→ ",n.nextHash]})]},n.index))})]}),e.jsxs("div",{className:"space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("span",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:["Bucket Array (",e.jsx("code",{className:"text-cyan-300",children:"SymbolNode **buckets"}),") — click any node card to inspect/edit"]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Status:"," ",e.jsx("strong",{className:k==="HIT"||k==="INSERT"?"text-emerald-400":k==="UPDATE"||k==="REHASH"?"text-amber-300":k==="MISS"||k==="DELETE"?"text-rose-400":"text-cyan-300",children:k})]})]}),e.jsx("div",{className:"space-y-2 bg-slate-950/90 border border-slate-800 rounded-xl p-4",children:d.map((n,t)=>{const r=t===B||t===z,o=t===B;return e.jsxs("div",{className:`flex flex-col sm:flex-row sm:items-center gap-2.5 p-2.5 rounded-xl border transition-all ${o?"bg-cyan-950/25 border-cyan-500/60 shadow-md shadow-cyan-950/30":r?"bg-slate-900/90 border-sky-500/40":"bg-slate-900/50 border-slate-800/80"}`,children:[e.jsxs("div",{className:`shrink-0 w-28 px-2.5 py-1.5 rounded-lg border font-mono text-xs flex items-center justify-between ${o?"bg-cyan-500/15 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{children:["buckets[",t,"]"]}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["(",n.length,")"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-slate-500 font-mono text-xs select-none",children:"→"}),n.length===0?e.jsx("span",{className:"px-2 py-1 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-500",children:"NULL"}):n.map(s=>{const l=t===B&&s.name===V,x=t===B&&G.includes(s.name);return e.jsxs(ae.Fragment,{children:[e.jsxs("button",{type:"button",onClick:()=>q(s),className:`text-left px-3 py-1.5 rounded-lg border font-mono text-xs transition-all cursor-pointer ${l?k==="UPDATE"?"bg-amber-950/60 border-amber-400 text-amber-100 shadow-lg scale-[1.02]":"bg-emerald-950/60 border-emerald-400 text-emerald-100 shadow-lg scale-[1.02]":x?"bg-sky-950/50 border-sky-500/60 text-sky-200":"bg-slate-950 border-slate-700/80 text-slate-200 hover:border-cyan-500/60"}`,children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-bold text-cyan-300",children:s.name}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-sky-950/70 border border-sky-700/50 text-sky-300 text-[10px]",children:s.type}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-700/50 text-emerald-300 text-[10px]",children:s.scope}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["L",s.lineNo]})]}),e.jsxs("div",{className:"text-[10px] text-slate-500 mt-0.5",children:["raw_hash: ",s.rawHash]})]}),e.jsx("span",{className:"text-cyan-600 font-mono text-xs select-none",children:"→"})]},s.name)}),n.length>0&&e.jsx("span",{className:"px-2 py-1 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-500",children:"NULL"})]})]},t)})})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase tracking-wider text-slate-400",children:"C Execution Trace Log (latest on top)"}),e.jsx("div",{className:"space-y-1 font-mono text-xs",children:K.map((n,t)=>e.jsxs("div",{className:t===0?"text-cyan-300":"text-slate-400",children:[t===0?"▶ ":"• ",n]},t))})]})]})}),e.jsxs("section",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Architecture, Memory Ownership & Corner Cases"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," DJB2 Shift-Add Mechanics"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Initializing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"uint32_t hash = 5381u;"})," and computing"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"((hash << 5) + hash) + c"})," multiplies"," ",e.jsx("code",{className:"font-mono",children:"hash"})," by 33 on every character without slow division or heavy cryptographic rounds."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Unsigned ",e.jsx("code",{className:"text-slate-200 font-mono",children:"uint32_t"})," guarantees well-defined wraparound mod 2³²."]}),e.jsxs("li",{children:["Prime-like seed ",e.jsx("code",{className:"text-slate-200 font-mono",children:"5381"})," separates short strings like"," ",e.jsx("code",{className:"font-mono",children:'"a"'})," and ",e.jsx("code",{className:"font-mono",children:'"aa"'}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Deep-Copy Ownership (",e.jsx("code",{className:"font-mono text-base",children:"dup_string"}),")"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A ",e.jsx("code",{className:"text-sky-300 font-mono",children:"SymbolNode"})," must never borrow a parser's temporary buffer. Each node allocates independent heap copies of"," ",e.jsx("code",{className:"font-mono",children:"name"}),", ",e.jsx("code",{className:"font-mono",children:"type"}),", and ",e.jsx("code",{className:"font-mono",children:"scope"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Check ",e.jsx("code",{className:"text-slate-200 font-mono",children:"!name || !type || !scope"})," before linking into buckets."]}),e.jsxs("li",{children:["On in-place updates, allocate new metadata strings ",e.jsx("em",{children:"before"})," calling ",e.jsx("code",{className:"font-mono",children:"free()"})," on the old ones."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Content Equality vs Pointer Equality"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Hash collisions mean two distinct strings can land in the same bucket. We verify an exact match using"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"strcmp(curr->name, name) == 0"}),"—never"," ",e.jsx("code",{className:"text-rose-300 font-mono",children:"curr->name == name"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("code",{className:"font-mono",children:"=="})," compares memory addresses, which always differ between caller buffers and heap copies."]}),e.jsxs("li",{children:[e.jsx("code",{className:"font-mono",children:"sym_put"})," updates existing nodes in-place instead of creating duplicates."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Zero-Copy Rehash via Cached ",e.jsx("code",{className:"font-mono text-base",children:"raw_hash"})]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{className:"font-mono",children:"(count + 1) * 4 > capacity * 3"})," (load α > 0.75),"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"sym_rehash"})," allocates a larger ",e.jsx("code",{className:"font-mono",children:"calloc"})," bucket array and moves existing nodes via"," ",e.jsx("code",{className:"font-mono",children:"curr->raw_hash % new_capacity"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsx("li",{children:"Zero re-hashing of string characters and zero string reallocations!"}),e.jsxs("li",{children:["Save ",e.jsx("code",{className:"font-mono",children:"next_node = curr->next"})," before moving ",e.jsx("code",{className:"font-mono",children:"curr"})," into the new chain."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Corner Cases & C Implementation Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-rose-400",children:"Trap 1: Signed char Sign-Extension"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Without ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(unsigned char)"}),", bytes ≥ 128 become negative values (-128..-1), corrupting the hash accumulator differently across CPUs."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-rose-400",children:"Trap 2: Freeing Parent Before Child Strings"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"free(node)"})," before ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"free(node->name)"})," causes Use-After-Free or leaks 3 heap blocks per symbol."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-amber-300",children:'Corner Case: Empty String "" vs NULL'}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["An empty string ",e.jsx("code",{className:"font-mono",children:'""'})," is valid C memory (hashing to ",e.jsx("code",{className:"font-mono",children:"5381"}),"), whereas passing ",e.jsx("code",{className:"font-mono",children:"NULL"})," must return early before touching ",e.jsx("code",{className:"font-mono",children:"strcmp"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"Corner Case: Variable Shadowing Across Scopes"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["If an inner ",e.jsx("code",{className:"font-mono",children:"for"})," loop re-declares ",e.jsx("code",{className:"font-mono",children:"idx"}),", a production compiler uses either a stack of per-scope symbol tables or a compound key ",e.jsx("code",{className:"font-mono",children:"(name, scope)"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Asymptotic Complexity Summary (L = key length, N = symbols, M = buckets)"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2.5 px-3",children:"Operation"}),e.jsx("th",{className:"py-2.5 px-3",children:"Average Time"}),e.jsx("th",{className:"py-2.5 px-3",children:"Worst-Case Time"}),e.jsx("th",{className:"py-2.5 px-3",children:"Auxiliary Space"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"djb2_hash(name)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_put(st, name, meta)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L) amortized"}),e.jsx("td",{className:"py-2.5 px-3 text-amber-300",children:"O(N · L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(L) per new entry"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_get(st, name)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3 text-amber-300",children:"O(N · L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_delete(st, name)"}),e.jsx("td",{className:"py-2.5 px-3 text-emerald-300",children:"O(L)"}),e.jsx("td",{className:"py-2.5 px-3 text-amber-300",children:"O(N · L)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_rehash(st, M_new)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M_new)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M_new)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(M_new) pointer array"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 px-3 text-cyan-300",children:"sym_destroy(st)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M)"}),e.jsx("td",{className:"py-2.5 px-3 text-sky-300",children:"O(N + M)"}),e.jsx("td",{className:"py-2.5 px-3",children:"O(1)"})]})]})]})})]})]}),e.jsxs("section",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Complete Leak-Free C Symbol Table Implementation"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Compiles cleanly with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror"}),". Includes DJB2 hashing, deep-copied metadata, automatic rehashing at α > 0.75, in-place updates, deletion, and full heap teardown."]}),e.jsx(le,{code:$,initialCode:$,title:"ExampleDiscussionBuildingAHighDemo.c"})]}),e.jsx("section",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(oe,{title:"Topic 5 Assessment: String Dictionary & Symbol Table in C (25 MCQs)",questions:ce})}),e.jsx("section",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ie,{content:de,filename:"topic5_symbol_table_note.txt",title:"Printable Study Note: Building a High-Speed String Dictionary / Symbol Table in C"})}),e.jsx("section",{ref:v,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(re,{})})]})]})}export{ke as default};
