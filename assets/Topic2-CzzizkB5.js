import{b as N,j as e,R as X}from"./vendor-react-core-B-R9HE-Z.js";import{T as Z}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as V}from"./FAQTemplate-16IfroqC.js";import{P as J}from"./PlainTextPrint-C6NaUtnE.js";import{E as ee}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const se=[{id:1,question:"In Open Addressing, where are colliding keys stored when their primary home slot h1(k) is already occupied?",options:["Inside another empty slot within the same fixed-size hash table array using a deterministic probe sequence","Inside a dynamically allocated linked list attached to the colliding bucket","In an external binary search tree stored outside the hash table","They are discarded if the home slot is occupied"],answer:"Inside another empty slot within the same fixed-size hash table array using a deterministic probe sequence",explanation:"Open Addressing stores every element directly in the table array itself (no external chains or next pointers). On a collision, a probe sequence h(k, 0), h(k, 1), ..., h(k, M-1) searches for an available slot."},{id:2,question:"What is the theoretical maximum load factor (alpha = n / M) possible in an Open Addressing hash table?",options:["1.0 (100% full), because at most M keys can fit in M array slots","2.0, because each slot can hold two colliding keys","Unbounded (can exceed 5.0 like Separate Chaining)","0.25, because three-quarters of the array must remain reserved for pointers"],answer:"1.0 (100% full), because at most M keys can fit in M array slots",explanation:"Since all keys reside inside the M slots of the array, the number of stored keys n can never exceed M, meaning alpha <= 1.0."},{id:3,question:"Which probe formula defines Linear Probing for a table of size M?",options:["h(k, i) = (h1(k) + i) mod M","h(k, i) = (h1(k) + i^2) mod M","h(k, i) = (h1(k) + i * h2(k)) mod M","h(k, i) = (h1(k) * i) mod M"],answer:"h(k, i) = (h1(k) + i) mod M",explanation:"Linear Probing steps forward sequentially by 1 slot at each collision (wrapping around modulo M): h1(k), h1(k)+1, h1(k)+2, and so on."},{id:4,question:"What phenomenon causes Linear Probing performance to degrade sharply as contiguous blocks of occupied slots grow and merge?",options:["Primary Clustering","Secondary Clustering","Pointer Chasing Overhead","Stack Overflow"],answer:"Primary Clustering",explanation:"In Linear Probing, any key that hashes anywhere inside a contiguous run of occupied slots must walk to the end of that run and extend it by 1, making long runs grow even faster."},{id:5,question:"Given M = 11 and h1(k) = k mod 11, suppose 22, 33, and 44 are inserted in order using Linear Probing. At which slot is 44 placed?",options:["Slot 2","Slot 0","Slot 4","Slot 9"],answer:"Slot 2",explanation:"All three keys have h1(k) = 0. Key 22 takes slot 0. Key 33 probes 0 (full) -> 1 (empty), placed at 1. Key 44 probes 0 -> 1 -> 2, placed at slot 2."},{id:6,question:"Why does Linear Probing often outperform Double Hashing on modern CPUs at low load factors (alpha < 0.5)?",options:["Adjacent slot probes hit the same 64-byte L1 CPU cache line (high spatial locality)","Linear Probing never encounters collisions when alpha < 0.5","Linear Probing avoids computing any modulo operations","Linear Probing uses O(1) extra heap pointers per slot"],answer:"Adjacent slot probes hit the same 64-byte L1 CPU cache line (high spatial locality)",explanation:"Because Linear Probing checks slots [idx], [idx+1], [idx+2] sequentially in contiguous memory, multiple probes frequently reside within a single 64-byte L1 cache line (~1ns access) rather than causing cache misses."},{id:7,question:"Which probe formula represents standard Quadratic Probing with c1 = 0 and c2 = 1?",options:["h(k, i) = (h1(k) + i^2) mod M","h(k, i) = (h1(k) + 2*i) mod M","h(k, i) = (h1(k) + i * h2(k)) mod M","h(k, i) = (h1(k)^2 + i) mod M"],answer:"h(k, i) = (h1(k) + i^2) mod M",explanation:"With c1 = 0 and c2 = 1, Quadratic Probing checks h1(k) + 0, + 1, + 4, + 9, + 16, ... (mod M), jumping over adjacent runs to avoid Primary Clustering."},{id:8,question:"Using M = 11 and Quadratic Probing h(k, i) = (k mod 11 + i^2) mod 11, where is 55 placed after 22, 33, and 44 have already been inserted?",options:["Slot 9","Slot 3","Slot 5","Slot 4"],answer:"Slot 9",explanation:"22 takes 0 (i=0). 33 takes 1 (0 + 1^2 = 1). 44 takes 4 (0 + 2^2 = 4). Then 55 probes 0, 1, 4, and for i=3 lands at (0 + 3^2) mod 11 = 9."},{id:9,question:"What clustering issue still affects Quadratic Probing even though it eliminates Primary Clustering?",options:["Secondary Clustering: keys sharing the same initial home slot h1(k) follow the exact same probe sequence","Tertiary Clustering: keys with different hash values always collide at slot 0","Heap Fragmentation: every probe allocates a separate heap block","Chain Skew: linked lists grow unequally across buckets"],answer:"Secondary Clustering: keys sharing the same initial home slot h1(k) follow the exact same probe sequence",explanation:"Because the quadratic offset (c1*i + c2*i^2) depends only on step i and not on key k, any two keys with h1(k1) == h1(k2) walk along the exact same sequence of slots."},{id:10,question:"For Quadratic Probing h(k, i) = (h1(k) + i^2) mod M with prime M, what condition guarantees finding an empty slot during insertion?",options:["The table must be at most half full (alpha < 0.5, i.e., n <= M / 2)","The table can be up to 99% full (alpha < 0.99)","M must be an even composite number","Keys must be inserted in strictly sorted order"],answer:"The table must be at most half full (alpha < 0.5, i.e., n <= M / 2)",explanation:"The squares i^2 mod M for prime M only produce (M + 1)/2 distinct residues (quadratic residues plus 0). Once more than half the table is occupied, an empty slot might never be reached by (h1(k) + i^2) mod M."},{id:11,question:"Which special variant of Quadratic Probing is guaranteed to visit every single slot of a table whose size M is a power of 2 (M = 2^p)?",options:["Triangular number probing: h(k, i) = (h1(k) + i*(i + 1)/2) mod M","Pure square probing: h(k, i) = (h1(k) + i^2) mod M","Even-step probing: h(k, i) = (h1(k) + 2*i^2) mod M","Constant probing: h(k, i) = (h1(k) + 4) mod M"],answer:"Triangular number probing: h(k, i) = (h1(k) + i*(i + 1)/2) mod M",explanation:"Choosing c1 = 1/2 and c2 = 1/2 yields triangular offsets 0, 1, 3, 6, 10, ..., which form a permutation of {0, 1, ..., 2^p - 1} modulo any power of 2."},{id:12,question:"What is the probe sequence formula for Double Hashing?",options:["h(k, i) = (h1(k) + i * h2(k)) mod M","h(k, i) = (h1(k) + h2(k)^i) mod M","h(k, i) = (h1(k) * h2(k) + i) mod M","h(k, i) = (h1(k) + i^2 * h2(k)) mod M"],answer:"h(k, i) = (h1(k) + i * h2(k)) mod M",explanation:"Double Hashing uses a second hash function h2(k) as the key-dependent step size, so each step advances by h2(k) modulo M."},{id:13,question:"What catastrophic bug occurs if the secondary hash function h2(k) ever returns 0 in Double Hashing?",options:["The probe index stays stuck at h1(k) for every step i, causing an infinite loop or premature insertion failure","The hash table automatically resizes to zero bytes","It turns Double Hashing into Quadratic Probing","It forces all keys to be placed at slot M - 1"],answer:"The probe index stays stuck at h1(k) for every step i, causing an infinite loop or premature insertion failure",explanation:"If h2(k) = 0, then (h1(k) + i * 0) mod M equals h1(k) for all i = 0, 1, 2, ..., so no other slot is ever examined."},{id:14,question:"What mathematical relationship between h2(k) and table size M guarantees that Double Hashing probes all M slots before repeating?",options:["gcd(h2(k), M) = 1 (h2(k) and M are coprime)","h2(k) must be a multiple of M","h2(k) must always equal 2","M must be divisible by h2(k)"],answer:"gcd(h2(k), M) = 1 (h2(k) and M are coprime)",explanation:"By modular arithmetic, adding step s = h2(k) repeatedly modulo M visits all M residues if and only if gcd(s, M) = 1. Choosing M prime and 1 <= h2(k) < M automatically satisfies this."},{id:15,question:"Why is h2(k) = R - (k mod R) with a prime R < M (such as M = 11, R = 7) a classic choice for Double Hashing?",options:["It always produces a value in [1, R], so h2(k) is never 0 and is guaranteed coprime to prime M","It guarantees h2(k) is always an even number","It makes Double Hashing identical to Linear Probing","It eliminates the need to compute h1(k)"],answer:"It always produces a value in [1, R], so h2(k) is never 0 and is guaranteed coprime to prime M",explanation:"Since 0 <= (k mod R) <= R - 1, subtracting from R gives a step size in {1, 2, ..., R}. Because R < M and M is prime, every output is non-zero and coprime to M."},{id:16,question:"Using M = 11, h1(k) = k mod 11, and h2(k) = 7 - (k mod 7), suppose slot 0 is occupied by 22. Which slot does key 33 probe immediately after colliding at slot 0?",options:["Slot 2","Slot 1","Slot 5","Slot 7"],answer:"Slot 2",explanation:"For k = 33: h1(33) = 33 mod 11 = 0 (occupied). Then h2(33) = 7 - (33 mod 7) = 7 - 5 = 2. For i = 1, h(33, 1) = (0 + 1 * 2) mod 11 = 2."},{id:17,question:"Why does Double Hashing eliminate both Primary Clustering and Secondary Clustering?",options:["Different keys with the same home slot h1(k) almost always receive different step sizes h2(k), giving M^2 distinct probe sequences instead of M","It stores keys in separate linked lists when a collision occurs","It sorts the hash table array after every insertion","It probes only even indices in the array"],answer:"Different keys with the same home slot h1(k) almost always receive different step sizes h2(k), giving M^2 distinct probe sequences instead of M",explanation:"Linear and Quadratic Probing provide only M possible probe sequences (determined solely by h1(k)). Double Hashing selects both starting slot h1(k) and stride h2(k), closely approximating uniform hashing."},{id:18,question:"Why is simply setting a slot back to SLOT_EMPTY dangerous when deleting a key from an Open Addressing table?",options:["It creates a false empty gap that prematurely terminates searchKey() for keys placed further along the same probe chain","It causes the C free() function to fail on program exit","It changes the value of M at runtime","It doubles the load factor immediately"],answer:"It creates a false empty gap that prematurely terminates searchKey() for keys placed further along the same probe chain",explanation:"Search stops when it encounters SLOT_EMPTY. Removing an intermediate key by marking it EMPTY breaks reachability for any key inserted past that slot."},{id:19,question:"When using Tombstones (SLOT_DELETED) during insertion in Open Addressing, why must insertKey() keep probing past the first tombstone until it reaches SLOT_EMPTY (or finds the key)?",options:["To verify that the key being inserted does not already exist further down the probe sequence before reusing the tombstone","Because tombstones cannot store integer keys in C","To count the total number of elements in the heap","Because Quadratic Probing cannot stop at SLOT_EMPTY"],answer:"To verify that the key being inserted does not already exist further down the probe sequence before reusing the tombstone",explanation:"If you stopped immediately at the first tombstone and inserted k, a duplicate copy of k sitting further down the probe sequence would violate set uniqueness. Recording firstDeletedIdx and continuing until SLOT_EMPTY prevents duplicates."},{id:20,question:"In C, if a signed integer key can be negative (e.g., -15) and M = 11, why is `int h1 = key % M;` unsafe without adjustment?",options:["In C, the % operator preserves the sign of the dividend, producing -4 instead of +7 and causing an out-of-bounds negative array index","In C, % automatically converts negative integers to floating-point numbers","The compiler rejects % on negative integers with a syntax error","Negative keys always cause division by zero"],answer:"In C, the % operator preserves the sign of the dividend, producing -4 instead of +7 and causing an out-of-bounds negative array index",explanation:"In C99/C11, -15 % 11 evaluates to -4. Indexing slots[-4] causes undefined behavior / memory corruption. Using `int rem = key % M; return (rem < 0) ? (rem + M) : rem;` guarantees a valid index in [0, M-1]."},{id:21,question:"In C, why is `(h1 + (long long)i * i) % M` safer than `(h1 + i * i) % M` for large table capacities M?",options:["Casting to long long prevents signed 32-bit integer overflow when computing i * i before the modulo reduction","long long forces the array to live on the stack instead of the heap","It automatically enables Double Hashing","It cuts memory usage in half"],answer:"Casting to long long prevents signed 32-bit integer overflow when computing i * i before the modulo reduction",explanation:"If i exceeds 46,340 (sqrt of 2^31 - 1), 32-bit signed `i * i` triggers signed integer overflow (undefined behavior in C). Using 64-bit `long long` avoids overflow before taking `% M`."},{id:22,question:"Under uniform hashing assumptions (approximated by Double Hashing), what is the expected number of probes for an unsuccessful search at load factor alpha < 1?",options:["1 / (1 - alpha)","alpha / 2","log2(M)","1 / alpha"],answer:"1 / (1 - alpha)",explanation:"Each probe hits an occupied slot with probability ~alpha, so the expected probes follow a geometric distribution with mean 1 / (1 - alpha). At alpha = 0.5, expected unsuccessful probes ~2; at alpha = 0.9, ~10."},{id:23,question:"How does Linear Probing expected probe count behave compared to Double Hashing as load factor alpha approaches 0.9?",options:["Linear Probing degrades much worse (~1 / (1 - alpha)^2, ~50 probes for unsuccessful search) due to Primary Clustering, whereas Double Hashing stays near 1 / (1 - alpha) (~10 probes)","Linear Probing becomes O(1) while Double Hashing becomes O(N)","Both require exactly 1 probe regardless of load factor","Double Hashing fails completely whenever alpha > 0.5"],answer:"Linear Probing degrades much worse (~1 / (1 - alpha)^2, ~50 probes for unsuccessful search) due to Primary Clustering, whereas Double Hashing stays near 1 / (1 - alpha) (~10 probes)",explanation:"Knuth proved that Linear Probing unsuccessful search takes ~(1 + 1/(1 - alpha)^2)/2 probes. At alpha = 0.9, that is ~50.5 probes vs ~10 probes for Double Hashing."},{id:24,question:"When initializing a dynamically allocated Open Addressing slot array in C where SLOT_EMPTY = 0, what is a key advantage of `calloc(capacity, sizeof(*slots))` over `malloc`?",options:["calloc zero-initializes all bytes, automatically setting every slot state to SLOT_EMPTY (0) in one OS-optimized operation","calloc automatically frees the memory when main() returns","calloc doubles the array capacity whenever alpha > 0.7","calloc stores elements in CPU registers rather than RAM"],answer:"calloc zero-initializes all bytes, automatically setting every slot state to SLOT_EMPTY (0) in one OS-optimized operation",explanation:"If SLOT_EMPTY is enum value 0, calloc guarantees every slot starts cleanly as SLOT_EMPTY without risking uninitialized garbage states."},{id:25,question:"What happens to Open Addressing search performance if many keys are inserted and deleted repeatedly without ever rehashing, even though the active element count stays small?",options:["Accumulated Tombstones (SLOT_DELETED) keep probe chains long because search cannot stop at tombstones, requiring periodic rehashing to purge them","The table shrinks automatically after each deletion","Linear Probing automatically converts into Separate Chaining","Tombstones speed up search by acting like SLOT_EMPTY"],answer:"Accumulated Tombstones (SLOT_DELETED) keep probe chains long because search cannot stop at tombstones, requiring periodic rehashing to purge them",explanation:"Tombstones occupy slots that search must traverse past. When `(occupied + deleted) / M` exceeds the load threshold, rehashing into a fresh table clears all tombstones and restores O(1) expected probes."}],te=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Segment 2 · Module: Hash Tables, Collision Resolution & Hash Functions\r
Topic 2: Open Addressing Techniques - Linear Probing (Primary Clustering),\r
         Quadratic Probing, and Double Hashing\r
Educator: Sukanta Hui · Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. WHAT IS OPEN ADDRESSING?\r
--------------------------------------------------------------------------------\r
In Separate Chaining, each slot in the hash table points to an external linked\r
list. In OPEN ADDRESSING (also called Closed Hashing), ALL keys live directly\r
inside the single fixed-size array of M slots. No pointers, no malloc per node!\r
\r
Because every key must fit inside the array:\r
  - Load factor: alpha = n / M  (must ALWAYS satisfy 0 <= alpha <= 1.0)\r
  - Recommended practical ceiling: alpha <= 0.70 (or <= 0.50 for pure i^2\r
    Quadratic Probing) before triggering a rehash into a larger prime table.\r
\r
When key k hashes to home slot h1(k) and finds it already occupied, Open\r
Addressing follows a deterministic PROBE SEQUENCE:\r
  h(k, 0), h(k, 1), h(k, 2), ..., h(k, M-1)\r
until it finds an empty slot (for insertion) or matches key k / hits EMPTY\r
(for search).\r
\r
\r
2. TECHNIQUE 1: LINEAR PROBING & PRIMARY CLUSTERING\r
--------------------------------------------------------------------------------\r
Formula:\r
  h(k, i) = (h1(k) + i) mod M      for i = 0, 1, 2, ..., M-1\r
\r
How it works:\r
  If slot h1(k) is taken, check h1(k)+1, then h1(k)+2, wrapping around mod M.\r
\r
Hardware Advantage (Why systems engineers still use it):\r
  Sequential probes [idx], [idx+1], [idx+2] sit inside the SAME 64-byte CPU\r
  L1 cache line (~1ns access vs ~100ns main RAM fetch). At low load factor\r
  (alpha < 0.50), Linear Probing is often faster in real wall-clock time than\r
  Double Hashing or Chaining!\r
\r
The Trap -> PRIMARY CLUSTERING:\r
  As keys collide, they form contiguous blocks ("runs") of occupied slots.\r
  Suppose slots [0, 1, 2, 3] are occupied (a run of length 4).\r
  Now ANY key whose h1(k) lands at 0, 1, 2, OR 3 must walk past the end and\r
  land at slot 4 — making the run length 5!\r
  Even worse, if another run sits at [5, 6], filling slot 4 MERGES both runs\r
  into a giant 7-slot cluster [0..6].\r
  Result: Longer clusters have a higher probability of being hit, so they grow\r
  faster than short clusters ("the rich get richer").\r
\r
\r
3. TECHNIQUE 2: QUADRATIC PROBING & SECONDARY CLUSTERING\r
--------------------------------------------------------------------------------\r
Formula:\r
  h(k, i) = (h1(k) + c1 * i + c2 * i^2) mod M\r
\r
Common choices:\r
  (A) Pure Squares (c1 = 0, c2 = 1):\r
      h(k, i) = (h1(k) + i^2) mod M   => offsets: +0, +1, +4, +9, +16, ...\r
      WARNING: With prime M, i^2 mod M produces only (M + 1)/2 distinct\r
      residues! Guaranteed to find a slot ONLY when alpha < 0.5 (table <= half\r
      full). At M = 11, offsets mod 11 are {0, 1, 4, 9, 5, 3} — only 6 slots!\r
\r
  (B) Triangular Numbers (c1 = 1/2, c2 = 1/2, M = 2^p):\r
      h(k, i) = (h1(k) + i*(i + 1)/2) mod M => offsets: +0, +1, +3, +6, +10...\r
      Visits ALL M slots when M is a power of 2.\r
\r
Pros & Cons:\r
  [+] Eliminates PRIMARY Clustering: keys with different home slots jump at\r
      widely spaced offsets rather than piling into adjacent runs.\r
  [-] Suffers from SECONDARY Clustering: any two keys with the SAME h1(k)\r
      follow the exact same probe sequence (because i^2 depends only on i,\r
      not on key k).\r
  [-] Poorer CPU cache locality once i >= 3 (jumps cross cache line boundaries).\r
\r
\r
4. TECHNIQUE 3: DOUBLE HASHING (GOLD STANDARD OF PROBING)\r
--------------------------------------------------------------------------------\r
Formula:\r
  h(k, i) = (h1(k) + i * h2(k)) mod M\r
\r
Classic Choice for Prime M (e.g., M = 11, R = 7):\r
  h1(k) = k mod M\r
  h2(k) = R - (k mod R)     where R is a prime strictly less than M.\r
\r
Two Non-Negotiable Rules for h2(k):\r
  1. h2(k) MUST NEVER BE 0!\r
     If h2(k) == 0, then (h1(k) + i * 0) mod M == h1(k) forever -> infinite loop!\r
     Using R - (k mod R) guarantees 1 <= h2(k) <= R, so 0 is impossible.\r
  2. gcd(h2(k), M) MUST EQUAL 1 (coprime to table size M)!\r
     If M is prime and 1 <= h2(k) < M, gcd(h2(k), M) is ALWAYS 1, ensuring\r
     every single one of the M slots is visited before the sequence repeats.\r
\r
Why Double Hashing Wins mathematically:\r
  Two keys colliding at the same h1(k) almost always get DIFFERENT h2(k) step\r
  sizes! That creates M * (M - 1) distinct probe sequences instead of just M,\r
  eliminating BOTH Primary and Secondary Clustering.\r
\r
\r
5. WORKED COMPARISON TRACE (M = 11, R = 7)\r
--------------------------------------------------------------------------------\r
Keys inserted in order: [22, 33, 44, 55, 12, 23, 34]\r
Note: h1(22,33,44,55) = 0;  h1(12,23,34) = 1.\r
\r
  Linear Probing (h1 + i) mod 11:\r
    22 -> [0]                            (1 probe)\r
    33 -> [0]->[1]                       (2 probes)\r
    44 -> [0]->[1]->[2]                  (3 probes)\r
    55 -> [0]->[1]->[2]->[3]             (4 probes)\r
    12 -> [1]->[2]->[3]->[4]             (4 probes)  <- hits 22..55 cluster!\r
    23 -> [1]->[2]->[3]->[4]->[5]        (5 probes)\r
    34 -> [1]->[2]->[3]->[4]->[5]->[6]   (6 probes)\r
    Total = 25 probes (avg 3.57) | Contiguous Cluster [0..6] = 7 slots!\r
\r
  Quadratic Probing (h1 + i^2) mod 11:\r
    22 -> [0]                            (1 probe)\r
    33 -> [0]->[1]                       (2 probes)\r
    44 -> [0]->[1]->[4]                  (3 probes)\r
    55 -> [0]->[1]->[4]->[9]             (4 probes)\r
    12 -> [1]->[2]                       (2 probes)\r
    23 -> [1]->[2]->[5]                  (3 probes)\r
    34 -> [1]->[2]->[5]->[10]            (4 probes)\r
    Total = 19 probes (avg 2.71) | Cluster broken into smaller gaps!\r
\r
  Double Hashing (h1 + i * (7 - k%7)) mod 11:\r
    22 (h2=6) -> [0]                     (1 probe)\r
    33 (h2=2) -> [0]->[2]                (2 probes)\r
    44 (h2=5) -> [0]->[5]                (2 probes)\r
    55 (h2=1) -> [0]->[1]                (2 probes)\r
    12 (h2=2) -> [1]->[3]                (2 probes)\r
    23 (h2=5) -> [1]->[6]                (2 probes)\r
    34 (h2=1) -> [1]->[2]->[3]->[4]      (4 probes)\r
    Total = 15 probes (avg 2.14) | Minimal collisions!\r
\r
\r
6. EXPECTED PROBES & COMPLEXITY SUMMARY (alpha = n / M < 1)\r
--------------------------------------------------------------------------------\r
Technique            Unsuccessful Search       Successful Search      Space\r
--------------------------------------------------------------------------------\r
Linear Probing       ~ 0.5*(1 + 1/(1-a)^2)     ~ 0.5*(1 + 1/(1-a))    O(M)\r
Quadratic Probing    Better than Linear,       Better than Linear,    O(M)\r
                     suffers secondary clust.  half-table cap (i^2)\r
Double Hashing       ~ 1 / (1 - alpha)         ~ (1/a)*ln(1/(1-a))    O(M)\r
Worst-Case (any)     O(n) / O(M)               O(n) / O(M)            O(M)\r
\r
\r
7. CRITICAL C ENGINEERING INVARIANTS & CORNER CASES\r
--------------------------------------------------------------------------------\r
[1] Negative Keys in C:\r
    \`-15 % 11\` in C evaluates to \`-4\`! Always normalize:\r
      int rem = key % M;\r
      return (rem < 0) ? (rem + M) : rem;\r
\r
[2] Integer Overflow in Quadratic / Double Offsets:\r
    For large M, \`i * i\` or \`i * h2\` can overflow 32-bit \`int\`. Cast to\r
    \`long long\` before taking \`% M\`:\r
      (int)((h1 + (long long)i * i) % M)\r
\r
[3] Tombstones (SLOT_DELETED) Preview:\r
    Never mark a deleted slot back to SLOT_EMPTY directly — that breaks search\r
    chains for keys placed after it! Mark it SLOT_DELETED (tombstone).\r
    During insert(), record the FIRST tombstone seen, keep scanning until\r
    SLOT_EMPTY (to avoid inserting duplicates), then place at the tombstone.\r
\r
[4] Heap Cleanup Discipline:\r
    Always allocate slots with \`calloc(capacity, sizeof(*ht->slots))\` so all\r
    initial states are cleanly \`SLOT_EMPTY\` (0), check for NULL, and free\r
    \`ht->slots\` before freeing \`ht\`, setting pointers to \`NULL\`.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,O=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic: Open Addressing Techniques - Linear Probing, Quadratic Probing,\r
 *        and Double Hashing (M = 11 Prime Table Demonstration)\r
 * Module: Hash Tables, Collision Resolution & Hash Functions\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
#define TABLE_SIZE 11\r
#define DOUBLE_HASH_PRIME 7\r
\r
typedef enum {\r
    PROBE_LINEAR = 0,\r
    PROBE_QUADRATIC = 1,\r
    PROBE_DOUBLE = 2\r
} ProbeMode;\r
\r
typedef enum {\r
    SLOT_EMPTY = 0,\r
    SLOT_OCCUPIED = 1,\r
    SLOT_DELETED = 2\r
} SlotState;\r
\r
typedef struct {\r
    int key;\r
    SlotState state;\r
} HashSlot;\r
\r
typedef struct {\r
    HashSlot *slots;\r
    int capacity;\r
    int size;\r
    ProbeMode mode;\r
    int totalProbes;\r
} OpenHashTable;\r
\r
static const char *modeName(ProbeMode mode) {\r
    switch (mode) {\r
        case PROBE_LINEAR:    return "Linear Probing";\r
        case PROBE_QUADRATIC: return "Quadratic Probing";\r
        case PROBE_DOUBLE:    return "Double Hashing";\r
        default:              return "Unknown";\r
    }\r
}\r
\r
static int primaryHash(int key, int capacity) {\r
    int rem = key % capacity;\r
    return (rem < 0) ? (rem + capacity) : rem;\r
}\r
\r
static int secondaryHash(int key) {\r
    int rem = key % DOUBLE_HASH_PRIME;\r
    if (rem < 0) {\r
        rem += DOUBLE_HASH_PRIME;\r
    }\r
    return DOUBLE_HASH_PRIME - rem; /* Always in [1, DOUBLE_HASH_PRIME] */\r
}\r
\r
static int computeProbeIndex(int key, int step, int capacity, ProbeMode mode) {\r
    int h1 = primaryHash(key, capacity);\r
    if (mode == PROBE_LINEAR) {\r
        return (h1 + step) % capacity;\r
    } else if (mode == PROBE_QUADRATIC) {\r
        /* c1 = 0, c2 = 1 => h(k, i) = (h1(k) + i^2) mod M */\r
        long long offset = (long long)step * (long long)step;\r
        return (int)((h1 + offset) % capacity);\r
    } else {\r
        int h2 = secondaryHash(key);\r
        long long offset = (long long)step * (long long)h2;\r
        return (int)((h1 + offset) % capacity);\r
    }\r
}\r
\r
static OpenHashTable *createHashTable(int capacity, ProbeMode mode) {\r
    OpenHashTable *ht = (OpenHashTable *)malloc(sizeof(*ht));\r
    if (!ht) {\r
        fprintf(stderr, "Memory allocation failed for OpenHashTable.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    ht->slots = (HashSlot *)calloc((size_t)capacity, sizeof(*ht->slots));\r
    if (!ht->slots) {\r
        free(ht);\r
        fprintf(stderr, "Memory allocation failed for HashSlot array.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    ht->capacity = capacity;\r
    ht->size = 0;\r
    ht->mode = mode;\r
    ht->totalProbes = 0;\r
    return ht;\r
}\r
\r
static void destroyHashTable(OpenHashTable **htPtr) {\r
    if (!htPtr || !*htPtr) {\r
        return;\r
    }\r
    free((*htPtr)->slots);\r
    (*htPtr)->slots = NULL;\r
    free(*htPtr);\r
    *htPtr = NULL;\r
}\r
\r
static bool insertKey(OpenHashTable *ht, int key, int *probesUsed) {\r
    if (!ht) {\r
        return false;\r
    }\r
\r
    int firstDeletedIdx = -1;\r
    int probes = 0;\r
\r
    printf("  Insert %-3d | h1=%2d", key, primaryHash(key, ht->capacity));\r
    if (ht->mode == PROBE_DOUBLE) {\r
        printf(", h2=%d", secondaryHash(key));\r
    }\r
    printf(" | path: ");\r
\r
    for (int i = 0; i < ht->capacity; i++) {\r
        int idx = computeProbeIndex(key, i, ht->capacity, ht->mode);\r
        probes++;\r
        printf("[%d]", idx);\r
\r
        SlotState st = ht->slots[idx].state;\r
        if (st == SLOT_OCCUPIED && ht->slots[idx].key == key) {\r
            printf(" -> duplicate key ignored (%d probes)\\n", probes);\r
            ht->totalProbes += probes;\r
            if (probesUsed) *probesUsed = probes;\r
            return true;\r
        }\r
\r
        if (st == SLOT_DELETED && firstDeletedIdx == -1) {\r
            firstDeletedIdx = idx;\r
            printf("(tomb) ");\r
            continue;\r
        }\r
\r
        if (st == SLOT_EMPTY) {\r
            int target = (firstDeletedIdx != -1) ? firstDeletedIdx : idx;\r
            ht->slots[target].key = key;\r
            ht->slots[target].state = SLOT_OCCUPIED;\r
            ht->size++;\r
            ht->totalProbes += probes;\r
            if (probesUsed) *probesUsed = probes;\r
            printf(" -> placed at [%d] (%d probe%s)\\n", target, probes, probes == 1 ? "" : "s");\r
            return true;\r
        }\r
\r
        printf("->");\r
    }\r
\r
    if (firstDeletedIdx != -1) {\r
        ht->slots[firstDeletedIdx].key = key;\r
        ht->slots[firstDeletedIdx].state = SLOT_OCCUPIED;\r
        ht->size++;\r
        ht->totalProbes += probes;\r
        if (probesUsed) *probesUsed = probes;\r
        printf(" -> recycled tombstone [%d] (%d probes)\\n", firstDeletedIdx, probes);\r
        return true;\r
    }\r
\r
    ht->totalProbes += probes;\r
    if (probesUsed) *probesUsed = probes;\r
    printf(" -> FAILED (no reachable empty slot in %d probes)\\n", probes);\r
    return false;\r
}\r
\r
static int searchKey(const OpenHashTable *ht, int key, int *probesUsed) {\r
    if (!ht) {\r
        return -1;\r
    }\r
    int probes = 0;\r
    for (int i = 0; i < ht->capacity; i++) {\r
        int idx = computeProbeIndex(key, i, ht->capacity, ht->mode);\r
        probes++;\r
        if (ht->slots[idx].state == SLOT_EMPTY) {\r
            if (probesUsed) *probesUsed = probes;\r
            return -1;\r
        }\r
        if (ht->slots[idx].state == SLOT_OCCUPIED && ht->slots[idx].key == key) {\r
            if (probesUsed) *probesUsed = probes;\r
            return idx;\r
        }\r
    }\r
    if (probesUsed) *probesUsed = probes;\r
    return -1;\r
}\r
\r
static int maxContiguousCluster(const OpenHashTable *ht) {\r
    int maxRun = 0;\r
    for (int start = 0; start < ht->capacity; start++) {\r
        if (ht->slots[start].state != SLOT_OCCUPIED) {\r
            continue;\r
        }\r
        int run = 0;\r
        for (int offset = 0; offset < ht->capacity; offset++) {\r
            int idx = (start + offset) % ht->capacity;\r
            if (ht->slots[idx].state == SLOT_OCCUPIED) {\r
                run++;\r
            } else {\r
                break;\r
            }\r
        }\r
        if (run > maxRun) {\r
            maxRun = run;\r
        }\r
    }\r
    return maxRun;\r
}\r
\r
static void printTable(const OpenHashTable *ht) {\r
    printf("  Slot Index : ");\r
    for (int i = 0; i < ht->capacity; i++) {\r
        printf(" %2d ", i);\r
    }\r
    printf("\\n  Key Value  : ");\r
    for (int i = 0; i < ht->capacity; i++) {\r
        if (ht->slots[i].state == SLOT_OCCUPIED) {\r
            printf(" %2d ", ht->slots[i].key);\r
        } else if (ht->slots[i].state == SLOT_DELETED) {\r
            printf("  X ");\r
        } else {\r
            printf("  . ");\r
        }\r
    }\r
    printf("\\n");\r
}\r
\r
static void runSimulation(ProbeMode mode, const int *keys, int count) {\r
    OpenHashTable *ht = createHashTable(TABLE_SIZE, mode);\r
\r
    printf("-----------------------------------------------------------------\\n");\r
    printf("MODE: %s (M = %d)\\n", modeName(mode), TABLE_SIZE);\r
    printf("-----------------------------------------------------------------\\n");\r
\r
    int inserted = 0;\r
    for (int i = 0; i < count; i++) {\r
        int probes = 0;\r
        if (insertKey(ht, keys[i], &probes)) {\r
            inserted++;\r
        }\r
    }\r
\r
    printf("\\nFinal Table Snapshot:\\n");\r
    printTable(ht);\r
\r
    int maxCluster = maxContiguousCluster(ht);\r
    double loadFactor = (double)ht->size / (double)ht->capacity;\r
    double avgProbes = (double)ht->totalProbes / (double)count;\r
\r
    printf("  Load Factor (alpha)      : %d/%d = %.2f\\n", ht->size, ht->capacity, loadFactor);\r
    printf("  Inserted / Attempted     : %d / %d\\n", inserted, count);\r
    printf("  Total Probes             : %d (avg %.2f probes/insert)\\n", ht->totalProbes, avgProbes);\r
    printf("  Max Contiguous Cluster   : %d slot(s)\\n", maxCluster);\r
\r
    int searchTargets[] = {44, 34, 99};\r
    int searchCount = (int)(sizeof(searchTargets) / sizeof(searchTargets[0]));\r
    printf("  Search Verification      :\\n");\r
    for (int i = 0; i < searchCount; i++) {\r
        int p = 0;\r
        int foundIdx = searchKey(ht, searchTargets[i], &p);\r
        if (foundIdx != -1) {\r
            printf("    Key %2d -> FOUND at slot [%d] (%d probe%s)\\n",\r
                   searchTargets[i], foundIdx, p, p == 1 ? "" : "s");\r
        } else {\r
            printf("    Key %2d -> NOT FOUND (%d probe%s)\\n",\r
                   searchTargets[i], p, p == 1 ? "" : "s");\r
        }\r
    }\r
    printf("\\n");\r
\r
    destroyHashTable(&ht);\r
}\r
\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("     CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C         \\n");\r
    printf("     Mentor: Sukanta Hui - Barrackpore Lab Demonstration         \\n");\r
    printf("=================================================================\\n\\n");\r
\r
    /* Keys chosen to provoke collisions at h1=0 (22,33,44,55) and h1=1 (12,23,34) */\r
    const int clusterKeys[] = {22, 33, 44, 55, 12, 23, 34};\r
    int n = (int)(sizeof(clusterKeys) / sizeof(clusterKeys[0]));\r
\r
    runSimulation(PROBE_LINEAR, clusterKeys, n);\r
    runSimulation(PROBE_QUADRATIC, clusterKeys, n);\r
    runSimulation(PROBE_DOUBLE, clusterKeys, n);\r
\r
    return 0;\r
}\r
`,i=11,D=7,T={linear:{id:"linear",label:"Linear Probing",formula:"h(k, i) = (h1(k) + i) mod 11",accent:"cyan",summary:"Sequential +1 stride. Great L1 cache locality, vulnerable to Primary Clustering."},quadratic:{id:"quadratic",label:"Quadratic Probing",formula:"h(k, i) = (h1(k) + i²) mod 11",accent:"sky",summary:"Square +1, +4, +9 leaps break Primary Clustering, but share Secondary Clustering and a 6-slot reach cap for identical h1(k)."},double:{id:"double",label:"Double Hashing",formula:"h(k, i) = (h1(k) + i · h2(k)) mod 11,  h2(k) = 7 − (k mod 7)",accent:"emerald",summary:"Key-dependent stride eliminates both Primary and Secondary Clustering."}};function H(d,n){const m=d%n;return m<0?m+n:m}function P(d){return H(d,i)}function L(d){return D-H(d,D)}function U(d,n,m){const l=P(d);if(m==="linear")return(l+n)%i;if(m==="quadratic")return(l+n*n)%i;const k=L(d);return(l+n*k)%i}function E(d,n){const m=Array(i).fill(null),l=[];let k=0,g=0;for(const b of d){const r=P(b),a=L(b),c=[];let h=-1,w=-1;for(let p=0;p<i;p++){const x=U(b,p,n),o=m[x];if(o===b){c.push({step:p,index:x,status:"duplicate",existingKey:o}),w=x;break}if(o===null){c.push({step:p,index:x,status:"placed",existingKey:null}),m[x]=b,h=x;break}c.push({step:p,index:x,status:"collision",existingKey:o})}k+=c.length,h===-1&&w===-1&&(g+=1),l.push({key:b,h1:r,h2:a,path:c,placedAt:h,duplicateAt:w,failed:h===-1&&w===-1,probes:c.length})}return{slots:m,history:l,totalProbes:k,failedCount:g}}function R(d,n,m){const l=P(n),k=L(n),g=[];let b=-1;for(let r=0;r<i;r++){const a=U(n,r,m),c=d[a];if(c===null){g.push({step:r,index:a,status:"empty-stop",existingKey:null});break}if(c===n){g.push({step:r,index:a,status:"found",existingKey:c}),b=a;break}g.push({step:r,index:a,status:"collision",existingKey:c})}return{key:n,h1:l,h2:k,path:g,foundAt:b,probes:g.length}}function ne(d){const n=Array(i).fill(!1),m=[],l=Array(i).fill(0);if(d.filter(r=>r!==null).length===i){for(let r=0;r<i;r++)l[r]=i;return{maxCluster:i,clusterCount:1,slotRunLength:l,runs:[{indices:[...Array(i).keys()],length:i}]}}for(let r=0;r<i;r++){if(d[r]===null||n[r])continue;let a=r;for(;d[(a-1+i)%i]!==null;)a=(a-1+i)%i;const c=[];let h=a;for(;d[h]!==null&&!n[h];)n[h]=!0,c.push(h),h=(h+1)%i;for(const w of c)l[w]=c.length;m.push({indices:c,length:c.length})}const g=m.reduce((r,a)=>Math.max(r,a.length),0),b=m.filter(r=>r.length>=2).length;return{maxCluster:g,clusterCount:b,slotRunLength:l,runs:m}}function he(){const d=N.useRef([]),[n,m]=N.useState("linear"),[l,k]=N.useState([22,33,44,55,12,23,34]),[g,b]=N.useState(""),[r,a]=N.useState(null),[c,h]=N.useState(99),[w,p]=N.useState("Cluster Demo loaded across M = 11 slots. Switch between Linear, Quadratic, and Double Hashing to watch probe paths and Primary Clustering change live.");N.useEffect(()=>{const s=new IntersectionObserver(t=>{t.forEach(f=>{f.isIntersecting&&f.target.classList.add("is-visible")})},{threshold:.08});return d.current.forEach(t=>{t&&s.observe(t)}),()=>s.disconnect()},[]);const x=s=>{s&&!d.current.includes(s)&&d.current.push(s)},o=N.useMemo(()=>E(l,n),[l,n]),j=N.useMemo(()=>ne(o.slots),[o.slots]),u=N.useMemo(()=>r||(o.history.length>0?{type:"insert",...o.history[o.history.length-1]}:null),[r,o.history]),S=N.useMemo(()=>u?u.path.slice(0,c+1):[],[u,c]),q=s=>{m(s),a(null),h(99);const t=E(l,s);p(`Switched to ${T[s].label}: ${l.length} keys re-simulated in ${t.totalProbes} total probes (${t.failedCount} failed).`)},I=()=>{const s=g.trim()!==""?parseInt(g,10):Math.floor(Math.random()*88+11);if(Number.isNaN(s)){p("Please enter a valid integer key (positive, zero, or negative).");return}if(o.slots.every(v=>v!==null)&&!o.slots.includes(s)){p("Table is 100% full (alpha = 1.00). In Open Addressing, no new key can fit without rehashing.");return}if(l.includes(s)){const v=R(o.slots,s,n);a({type:"search",...v}),h(v.path.length-1),p(`Key ${s} is already in slot [${v.foundAt}]. Highlighted its ${v.probes}-probe lookup path.`),b("");return}const t=[...l,s],f=E(t,n),y=f.history[f.history.length-1];k(t),a({type:"insert",...y}),h(y.path.length-1),y.failed?p(`Insertion FAILED for key ${s} under ${T[n].label}! After ${y.probes} probes, the reachable subset of slots was full.`):p(`Inserted ${s} (h1=${y.h1}${n==="double"?`, h2=${y.h2}`:""}) into slot [${y.placedAt}] using ${y.probes} probe${y.probes===1?"":"s"}.`),b("")},B=()=>{const s=parseInt(g,10);if(Number.isNaN(s)){p("Enter an integer key in the input box to trace its lookup sequence.");return}const t=R(o.slots,s,n);a({type:"search",...t}),h(t.path.length-1),t.foundAt!==-1?p(`Search HIT: Key ${s} found at slot [${t.foundAt}] in ${t.probes} probe${t.probes===1?"":"s"}.`):p(`Search MISS: Key ${s} not found — stopped at EMPTY slot after ${t.probes} probe${t.probes===1?"":"s"}.`)},_=()=>{k([22,33,44,55,12,23,34]),a(null),h(99),p("Loaded Cluster Preset [22, 33, 44, 55, 12, 23, 34]: first 4 keys share h1=0, next 3 share h1=1. Compare Linear Clustering vs Quadratic vs Double Hashing!")},K=()=>{const s=[0,11,22,33,44,55,66];m("quadratic"),k(s),a(null),h(99),p("Quadratic Half-Table Trap loaded! All 7 keys share h1=0. Since i² mod 11 only hits 6 residues {0,1,4,9,5,3}, key 66 FAILS even with 5 empty slots!")},z=()=>{k([]),a(null),h(0),b(""),p("Hash table cleared (M = 11 empty slots, alpha = 0.00). Insert keys to build a new trace.")},W=s=>{a({type:"insert",...s}),h(s.path.length-1),p(`Inspecting probe path for key ${s.key}: ${s.path.map(t=>`[${t.index}]`).join(" → ")} (${s.probes} probe${s.probes===1?"":"s"}).`)},Q=()=>{!u||u.path.length===0||h(s=>s>=u.path.length-1?0:s+1)},A=o.slots.filter(s=>s!==null).length,F=(A/i).toFixed(2),$=l.length>0?(o.totalProbes/l.length).toFixed(2):"0.00";return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 2"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Open Addressing Techniques: Linear Probing (Primary Clustering), Quadratic Probing, and Double Hashing"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Zero linked lists, zero per-node pointers—every key lives directly inside a single contiguous array. Learn how probe sequences resolve collisions, why Linear Probing builds traffic jams, and how Double Hashing spreads keys cleanly."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-202"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🅿️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The 11-Bay Apartment Parking Lot Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," Plain-English Analogy: Parking Without Overflow Lanes"]}),e.jsxs("p",{children:["In Separate Chaining, if two guests arrive for parking bay ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"#0"}),", you stack extra cars onto a side street (a linked list). In ",e.jsx("strong",{className:"text-white",children:"Open Addressing"}),", there is no side street—just an ",e.jsx("strong",{className:"text-cyan-300",children:"11-bay garage"})," (slots ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0..10"}),"). Every car must park inside one of those 11 bays by following a deterministic fallback rule:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-cyan-800/50 space-y-1",children:[e.jsx("div",{className:"font-bold text-cyan-300",children:"1. Linear Probing (+1, +2, +3)"}),e.jsxs("p",{className:"text-slate-400",children:["Bay #0 full? Try #1, then #2, then #3. Soon cars pile up bumper-to-bumper—creating a long ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Primary Cluster"})," that slows down everyone arriving near that block."]})]}),e.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-sky-800/50 space-y-1",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"2. Quadratic Probing (+1, +4, +9)"}),e.jsxs("p",{className:"text-slate-400",children:["Instead of creeping next door, leap over the crowd by ",e.jsx("code",{className:"font-mono text-sky-200",children:"i²"})," bays! Great for dodging local jams, though cars assigned to the exact same bay still trace identical leaps (",e.jsx("span",{className:"text-sky-300 font-semibold",children:"Secondary Clustering"}),")."]})]}),e.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-emerald-800/50 space-y-1",children:[e.jsx("div",{className:"font-bold text-emerald-300",children:"3. Double Hashing (+i · h2(k))"}),e.jsxs("p",{className:"text-slate-400",children:["Each car carries its own personal stride number ",e.jsx("code",{className:"font-mono text-emerald-200",children:"h2(k)"}),"! Two cars both assigned to bay #0 immediately scatter along completely different paths."]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, why does Linear Probing feel fast when the table is mostly empty, yet suddenly freeze up once it crosses 70% full?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Great catch, Swadeep! At low load factor, checking [idx], [idx+1], [idx+2] hits the same 64-byte CPU L1 cache line—almost free! But once adjacent occupied slots merge into a long run, Primary Clustering feeds on itself: a 5-slot block is 5 times more likely to get hit than a single slot, so big clusters swallow smaller ones exponentially."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsx("em",{children:'"So Quadratic Probing fixes that with +i², right? Wait—when I tried inserting 7 multiples of 11 into an 11-slot table using (h1 + i²) mod 11, the 7th insertion failed even though 5 slots were still empty!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly! Modulo 11, the squares i² only ever produce 6 distinct remainders: 0, 1, 4, 9, 5, and 3. Pure Quadratic Probing only guarantees a slot when the table is under 50% full (alpha < 0.5)."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsx("em",{children:'"Then Double Hashing solves both problems! We just compute h1(k) + i * h2(k), right?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Debangshu:"})," ",e.jsx("em",{children:'"Careful, Abhronila! Yesterday I wrote h2(k) = k mod 7, and when k = 14, h2(14) became 0—my C loop spun forever on slot 3! Using h2(k) = 7 - (k mod 7) keeps the stride between 1 and 7, never zero and always coprime to 11."'})]})]})]})]})]})}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Open Addressing Probing Simulator (M = 11 Slots)"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:T[n].formula})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["α = ",e.jsxs("strong",{className:"text-white",children:[A,"/",i," (",F,")"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-400",children:["Max Cluster: ",e.jsx("strong",{className:"text-white",children:j.maxCluster})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Total Probes: ",e.jsx("strong",{className:"text-white",children:o.totalProbes})," ",e.jsxs("span",{className:"text-slate-400",children:["(avg ",$,")"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:Object.values(T).map(s=>{const t=n===s.id;return e.jsx("button",{type:"button",onClick:()=>q(s.id),className:`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${t?"bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-950/60":"bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"}`,children:s.label},s.id)})}),e.jsx("p",{className:"text-xs text-slate-400",children:T[n].summary})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[e.jsx("span",{className:"font-semibold text-slate-400 uppercase tracking-wider",children:"Contiguous Hash Table Array (M = 11, Prime):"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] font-mono",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-amber-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-amber-500/40 border border-amber-400 inline-block"}),"Probe Collision"]}),e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-emerald-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-emerald-500/40 border border-emerald-400 inline-block"}),"Placed / Found"]}),e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-rose-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-rose-500/30 border border-rose-500/80 inline-block"}),"Cluster Run (≥ 2 adjacent)"]})]})]}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-2 p-4 bg-slate-950/90 rounded-xl border border-slate-800",children:o.slots.map((s,t)=>{const f=S.find(G=>G.index===t),y=j.slotRunLength[t],v=s!==null&&y>=2,Y=u&&u.h1===t;let M="bg-slate-900/90 border-slate-800 text-slate-400",C=null;return f?f.status==="placed"||f.status==="found"||f.status==="duplicate"?(M="bg-emerald-950/80 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-950/80 scale-[1.03]",C=`i=${f.step} ✓`):f.status==="empty-stop"?(M="bg-rose-950/60 border-rose-400 text-rose-200",C=`i=${f.step} ✕`):(M="bg-amber-950/70 border-amber-400 text-amber-200 shadow-md shadow-amber-950/60",C=`i=${f.step} ↻`):v?M="bg-rose-950/25 border-rose-500/50 text-slate-100":s!==null&&(M="bg-slate-800/80 border-cyan-700/50 text-cyan-100"),e.jsxs("div",{className:`relative flex flex-col items-center justify-between p-2.5 rounded-xl border transition-all duration-300 min-h-[96px] ${M}`,children:[e.jsxs("div",{className:"w-full flex items-center justify-between text-[10px] font-mono",children:[e.jsxs("span",{className:"text-slate-400",children:["[",t,"]"]}),Y&&e.jsx("span",{className:"px-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-[9px]",children:"h1"})]}),e.jsx("div",{className:"text-lg font-extrabold font-mono my-1",children:s!==null?s:e.jsx("span",{className:"text-slate-600 text-sm",children:"·"})}),e.jsx("div",{className:"h-4 flex items-center justify-center",children:C?e.jsx("span",{className:"text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/80",children:C}):v?e.jsxs("span",{className:"text-[9px] font-mono text-rose-300/90",children:["run:",y]}):s!==null?e.jsxs("span",{className:"text-[9px] font-mono text-slate-500",children:["h1=",P(s)]}):e.jsx("span",{className:"text-[9px] font-mono text-slate-600",children:"empty"})})]},t)})}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-semibold text-slate-300",children:"Primary Clustering Gauge:"}),j.maxCluster>=5?e.jsxs("span",{className:"px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-700/60 font-mono",children:["Severe Jam (",j.maxCluster," contiguous slots)"]}):j.maxCluster>=3?e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-700/60 font-mono",children:["Moderate Run (",j.maxCluster," contiguous slots)"]}):e.jsxs("span",{className:"px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 font-mono",children:["Well-Dispersed (max run ",j.maxCluster,")"]})]}),e.jsxs("div",{className:"font-mono text-slate-400",children:[j.clusterCount," multi-slot cluster",j.clusterCount===1?"":"s"," ·"," ",o.failedCount>0?e.jsxs("span",{className:"text-rose-400 font-bold",children:[o.failedCount," failed insert(s)"]}):e.jsx("span",{className:"text-emerald-400",children:"All insertions succeeded"})]})]})]}),u&&e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-xs font-mono text-sky-300",children:[e.jsx("strong",{children:u.type==="search"?"SEARCH TRACE":"INSERT TRACE"})," ","for key ",e.jsx("strong",{className:"text-white",children:u.key})," ·"," ",e.jsxs("span",{children:["h1 = ",u.h1]}),n==="double"&&e.jsxs("span",{children:[", h2 = ",u.h2]})]}),e.jsxs("button",{type:"button",onClick:Q,className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono text-cyan-300 transition",children:["⏭️ Step Probe (",Math.min(c+1,u.path.length),"/",u.path.length,")"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 font-mono text-xs",children:[S.map((s,t)=>{const f=s.status==="placed"||s.status==="found"||s.status==="duplicate"?"bg-emerald-950/80 border-emerald-500/60 text-emerald-300":s.status==="empty-stop"?"bg-rose-950/80 border-rose-500/60 text-rose-300":"bg-amber-950/70 border-amber-500/50 text-amber-300",y=s.status==="placed"?"EMPTY → PLACED":s.status==="found"?"MATCH → FOUND":s.status==="duplicate"?"EXISTS":s.status==="empty-stop"?"EMPTY → MISS":`held by ${s.existingKey}`;return e.jsxs(X.Fragment,{children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-lg border ${f}`,children:["i=",s.step,": [",s.index,"] (",y,")"]}),t<S.length-1&&e.jsx("span",{className:"text-slate-500",children:"→"})]},t)}),u.failed&&c>=u.path.length-1&&e.jsx("span",{className:"px-2.5 py-1 rounded-lg border bg-rose-950 border-rose-500 text-rose-200 font-bold",children:"FAILED (cycle exhausted)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[e.jsx("input",{type:"number",value:g,onChange:s=>b(s.target.value),onKeyDown:s=>{s.key==="Enter"&&I()},placeholder:"Key (e.g. 66)",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-32"}),e.jsxs("button",{type:"button",onClick:I,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Key"]}),e.jsxs("button",{type:"button",onClick:B,className:"px-4 py-2 rounded-xl bg-sky-900/70 hover:bg-sky-800 text-sky-200 font-semibold text-xs sm:text-sm transition-all border border-sky-700/70 flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Search Key"]}),e.jsx("button",{type:"button",onClick:_,className:"px-3.5 py-2 rounded-xl bg-amber-950/60 hover:bg-amber-900/70 text-amber-300 font-semibold text-xs sm:text-sm transition-all border border-amber-700/50",children:"Cluster Preset"}),e.jsx("button",{type:"button",onClick:K,className:"px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 text-rose-300 font-semibold text-xs sm:text-sm transition-all border border-rose-700/50",children:"Quadratic 50% Trap"}),e.jsx("button",{type:"button",onClick:z,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition-all border border-slate-800",children:"Clear"})]}),o.history.length>0&&e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Insertion Log (click any key chip to inspect its exact probe sequence):"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:o.history.map((s,t)=>e.jsxs("button",{type:"button",onClick:()=>W(s),className:`px-2.5 py-1 rounded-lg border text-xs font-mono transition ${s.failed?"bg-rose-950/70 border-rose-600 text-rose-200":u&&u.key===s.key&&u.type==="insert"?"bg-cyan-950 border-cyan-400 text-cyan-200":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[s.key," ",e.jsxs("span",{className:"text-slate-500",children:["(",s.failed?"FAIL":`${s.probes}p → [${s.placedAt}]`,")"]})]},`${s.key}-${t}`))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:w})]})]})}),e.jsxs("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Mechanics of the Three Probing Strategies"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Linear Probing & Primary Clustering"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Formula: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"h(k, i) = (h1(k) + i) mod M"}),". On collision, the table scans sequentially (+1 step at a time)."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Primary Clustering:"})," Any key hashing into an occupied run of length ",e.jsx("code",{className:"font-mono",children:"L"})," must traverse to the end and extend the run to ",e.jsx("code",{className:"font-mono",children:"L + 1"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"CPU Cache Friendliness:"})," Because probes sit side-by-side in RAM, sequential checks often hit a single 64-byte L1 cache line (~1ns)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Full-Table Reach:"})," Since ",e.jsx("code",{className:"font-mono",children:"gcd(1, M) = 1"}),", Linear Probing always visits all ",e.jsx("code",{className:"font-mono",children:"M"})," slots before failing."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Quadratic Probing & Secondary Clustering"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Formula: ",e.jsx("code",{className:"font-mono text-sky-300",children:"h(k, i) = (h1(k) + c1·i + c2·i²) mod M"})," (commonly ",e.jsx("code",{className:"font-mono text-sky-300",children:"c1 = 0, c2 = 1"}),")."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Breaks Primary Clustering:"})," Offsets ",e.jsx("code",{className:"font-mono",children:"+1, +4, +9, +16"})," leap out of local runs instead of stacking adjacent elements."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Secondary Clustering:"})," Two keys with identical ",e.jsx("code",{className:"font-mono",children:"h1(k)"})," still follow the exact same sequence because ",e.jsx("code",{className:"font-mono",children:"i²"})," ignores ",e.jsx("code",{className:"font-mono",children:"k"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Half-Table Theorem:"})," With prime ",e.jsx("code",{className:"font-mono",children:"M"})," and pure ",e.jsx("code",{className:"font-mono",children:"i²"}),", only ",e.jsx("code",{className:"font-mono",children:"(M + 1) / 2"})," slots are guaranteed reachable—keep ",e.jsx("code",{className:"font-mono",children:"α < 0.5"})," (or use triangular offsets ",e.jsx("code",{className:"font-mono",children:"i(i+1)/2"})," with ",e.jsx("code",{className:"font-mono",children:"M = 2^p"}),")."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Double Hashing (Near-Uniform Probing)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Formula: ",e.jsx("code",{className:"font-mono text-emerald-300",children:"h(k, i) = (h1(k) + i · h2(k)) mod M"}),", using ",e.jsx("code",{className:"font-mono text-emerald-300",children:"h2(k) = R − (k mod R)"})," with prime ",e.jsx("code",{className:"font-mono",children:"R < M"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Rule 1 (Never Zero):"})," ",e.jsx("code",{className:"font-mono",children:"h2(k)"})," must never be ",e.jsx("code",{className:"font-mono",children:"0"}),", or ",e.jsx("code",{className:"font-mono",children:"i · 0"})," freezes at ",e.jsx("code",{className:"font-mono",children:"h1(k)"})," forever."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Rule 2 (Coprime Stride):"})," ",e.jsx("code",{className:"font-mono",children:"gcd(h2(k), M) = 1"})," ensures all ",e.jsx("code",{className:"font-mono",children:"M"})," slots are visited before cycling."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Eliminates Both Clusterings:"})," Provides ",e.jsx("code",{className:"font-mono",children:"M(M − 1)"})," distinct probe paths instead of ",e.jsx("code",{className:"font-mono",children:"M"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Critical Corner Cases & C Safety Rules"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Negative Keys in C:"})," ",e.jsx("code",{className:"font-mono",children:"-15 % 11"})," yields ",e.jsx("code",{className:"font-mono",children:"-4"})," in C! Always normalize with ",e.jsx("code",{className:"font-mono",children:"(rem < 0) ? rem + M : rem"})," to avoid negative array indexing."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"32-bit Overflow in i²:"})," When ",e.jsx("code",{className:"font-mono",children:"i > 46340"}),", ",e.jsx("code",{className:"font-mono",children:"i * i"})," overflows signed ",e.jsx("code",{className:"font-mono",children:"int"}),". Cast to ",e.jsx("code",{className:"font-mono",children:"long long"})," before ",e.jsx("code",{className:"font-mono",children:"% M"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Naive Deletion Breaks Search:"})," Never reset a deleted slot directly to ",e.jsx("code",{className:"font-mono",children:"SLOT_EMPTY"}),"; mark it ",e.jsx("code",{className:"font-mono",children:"SLOT_DELETED"})," (tombstone) so downstream probe chains stay intact."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Zero-Leak Heap Discipline:"})," Allocate with ",e.jsx("code",{className:"font-mono",children:"calloc"}),", validate non-NULL, and free ",e.jsx("code",{className:"font-mono",children:"slots"})," before freeing the table struct."]})]})]})]})]}),e.jsxs("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Expected Probe Count & Complexity Summary"]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl",children:e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-950/90 text-cyan-300 border-b border-slate-800 font-mono",children:[e.jsx("th",{className:"p-3.5",children:"Probing Technique"}),e.jsx("th",{className:"p-3.5",children:"Successful Search (Avg)"}),e.jsx("th",{className:"p-3.5",children:"Unsuccessful Search (Avg)"}),e.jsx("th",{className:"p-3.5",children:"Clustering Risk"}),e.jsx("th",{className:"p-3.5",children:"Recommended α Ceiling"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/80 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/90",children:[e.jsx("td",{className:"p-3.5 font-semibold text-cyan-300",children:"Linear Probing"}),e.jsx("td",{className:"p-3.5 font-mono",children:"½(1 + 1 / (1 − α))"}),e.jsx("td",{className:"p-3.5 font-mono",children:"½(1 + 1 / (1 − α)²)"}),e.jsx("td",{className:"p-3.5 text-rose-300",children:"Primary Clustering"}),e.jsx("td",{className:"p-3.5 font-mono",children:"α ≤ 0.50 – 0.65"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/90",children:[e.jsx("td",{className:"p-3.5 font-semibold text-sky-300",children:"Quadratic Probing"}),e.jsx("td",{className:"p-3.5 font-mono",children:"Better than Linear"}),e.jsx("td",{className:"p-3.5 font-mono",children:"Better than Linear"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"Secondary Clustering"}),e.jsx("td",{className:"p-3.5 font-mono",children:"α < 0.50 (pure i²)"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/90",children:[e.jsx("td",{className:"p-3.5 font-semibold text-emerald-300",children:"Double Hashing"}),e.jsx("td",{className:"p-3.5 font-mono",children:"(1 / α) · ln(1 / (1 − α))"}),e.jsx("td",{className:"p-3.5 font-mono",children:"1 / (1 − α)"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"None (Near-Uniform)"}),e.jsx("td",{className:"p-3.5 font-mono",children:"α ≤ 0.70 – 0.80"})]})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Space Complexity: O(M) contiguous heap array · Worst-Case Time (all open addressing at α → 1): O(M)."})]}),e.jsxs("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Compiles cleanly with ",e.jsx("code",{className:"font-mono text-cyan-300",children:"gcc -Wall -Wextra -Werror"}),", runs all three probing techniques over the identical collision-heavy dataset on ",e.jsx("code",{className:"font-mono text-cyan-300",children:"M = 11"}),", measures max contiguous cluster length, and frees all heap allocations cleanly."]}),e.jsx(ee,{code:O,initialCode:O,title:"OpenAddressingTechniquesLinearDemo.c"})]}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(V,{title:"Open Addressing Mastery Quiz & Review",subtitle:"25 concept-check questions on Linear Probing, Primary Clustering, Quadratic Probing, and Double Hashing",questions:se})}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{content:te,title:"DSA Topic Note: Open Addressing Techniques (Linear, Quadratic, Double Hashing)"})}),e.jsx("section",{ref:x,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{topicName:"Open Addressing: Linear, Quadratic & Double Hashing",note:"When building hash tables in C, always ask two questions first: What is my load factor ceiling, and what happens to my probe stride if a key collides? Test Linear Probing at α=0.5 vs α=0.9 in the simulator above—seeing Primary Clustering grow right in front of you makes Knuth's formulas unforgettable."})})]})]})}export{he as default};
