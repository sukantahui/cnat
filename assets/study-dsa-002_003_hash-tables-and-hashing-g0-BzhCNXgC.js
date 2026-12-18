import{b as u,j as e,R as pe}from"./vendor-react-core-ChRuzK86.js";import{F as X,P as Z,T as ee}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as te}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";const Me=[{id:1,question:"Why should the hash accumulator in DJB2 be declared as `uint32_t` (or `unsigned long`) rather than a signed `int` in C?",options:["Unsigned integer overflow wraps cleanly modulo 2^32, whereas signed integer overflow is Undefined Behavior in C","Signed int variables cannot store numbers larger than 5381","The bit-shift operator << only compiles for unsigned variables","Unsigned integers automatically allocate heap memory for long strings"],answer:"Unsigned integer overflow wraps cleanly modulo 2^32, whereas signed integer overflow is Undefined Behavior in C",explanation:"In C99/C11, overflowing a signed `int` invokes Undefined Behavior (the compiler may optimize away wrap-around checks), whereas `uint32_t` arithmetic is guaranteed to wrap modulo 2^32 on every step of `hash * 33 + c`."},{id:2,question:"In the C implementation of DJB2, why is `*p` cast to `unsigned char` before adding it to `hash`?",options:["On platforms where `char` is signed, byte values 128..255 sign-extend to negative `int` values and corrupt the hash","Because `unsigned char` doubles the bit-width of each character to 16 bits","Because `const char *` pointers cannot be incremented without casting","To convert uppercase ASCII letters into lowercase letters automatically"],answer:"On platforms where `char` is signed, byte values 128..255 sign-extend to negative `int` values and corrupt the hash",explanation:"If `char` is signed, a UTF-8 byte such as `0xE9` evaluates to `-23`, which promotes to `0xFFFFFFE9` when added to `uint32_t`. Casting via `(const unsigned char *)` keeps byte values strictly in `0..255`."},{id:3,question:"What happens in C if a programmer implements the Division Method naively as `return key % table_size;` and receives `key = -17` with `table_size = 11`?",options:["C computes `-6`, causing an out-of-bounds negative array index read or SIGSEGV when indexing `buckets[-6]`","C automatically wraps `-17 % 11` to `+5` like Python does","The compiler refuses to compile `%` with a negative left operand","The modulo operator returns `0` whenever the left operand is negative"],answer:"C computes `-6`, causing an out-of-bounds negative array index read or SIGSEGV when indexing `buckets[-6]`",explanation:"C99/C11 defines `%` via truncation toward zero: `-17 / 11 == -1` and `-17 % 11 == -6`. Indexing `buckets[-6]` reads memory before the start of the array. Safe code normalizes with `((key % m) + m) % m`."},{id:4,question:"Why is choosing a power of two such as `M = 16` or `M = 64` dangerous for the Division Method `h(k) = k % M`?",options:["`k % 2^p` depends exclusively on the lowest `p` bits of `k`, ignoring all upper bits and causing massive collisions on aligned keys","The CPU hardware division unit cannot divide by powers of two","Powers of two require floating-point registers instead of integer ALU registers","It forces the hash table to allocate `2^32` bytes on the stack"],answer:"`k % 2^p` depends exclusively on the lowest `p` bits of `k`, ignoring all upper bits and causing massive collisions on aligned keys",explanation:"Computing `k % 16` is identical to `k & 15`, which discards bits 4..31. If integer keys are multiples of 16 (like `1008, 1024, 1040, 1056`), every single key lands in bucket `0`."},{id:5,question:"Which table size `M` is generally ideal when using the Division Method `h(k) = k % M`?",options:["A prime number that is not close to an exact power of 2 or power of 10","An even composite number ending in `0` such as `100` or `1000`","An exact power of 2 such as `1024`","Zero, so the modulo operator bypasses division"],answer:"A prime number that is not close to an exact power of 2 or power of 10",explanation:"A prime `M` shares no common factors with key step strides (such as multiples of 2, 4, 8, or 10), forcing all bits of the key to influence the remainder."},{id:6,question:"In Knuth's Multiplication Method `h(k) = floor(M * ((k * A) mod 1))`, what mathematical constant did Donald Knuth recommend for `A`?",options:["The golden ratio conjugate `(sqrt(5) - 1) / 2`, approximately `0.6180339887`","Euler's number `e`, approximately `2.7182818284`","Exactly `0.5000000000`","Pi divided by 2, approximately `1.5707963267`"],answer:"The golden ratio conjugate `(sqrt(5) - 1) / 2`, approximately `0.6180339887`",explanation:"Knuth proved that `A = (sqrt(5) - 1) / 2` distributes consecutive integer keys `k, k+1, k+2, ...` most uniformly across `[0, 1)` without forming large gaps."},{id:7,question:"Why does Knuth's Multiplication Method tolerate `M = 2^p` (a power of 2) cleanly while the Division Method fails on `M = 2^p`?",options:["Multiplication by `A` mixes all bits of `k` into the fractional part before multiplying by `M`, making `M` choice far less sensitive","Knuth's method automatically rounds `M` up to the nearest prime at runtime","Multiplication only hashes string keys and never hashes integers","Powers of two make the fractional part `(k * A) mod 1` equal to zero"],answer:"Multiplication by `A` mixes all bits of `k` into the fractional part before multiplying by `M`, making `M` choice far less sensitive",explanation:"Because `A` is an irrational multiplier, every bit of `k` contributes to the fractional bits right below the binary point, so choosing `M = 2^p` is completely safe and even unlocks fast bit-shifts."},{id:8,question:"How is Knuth's Multiplication Method implemented in pure 32-bit integer arithmetic without `double` when `M = 2^p`?",options:["`(uint32_t)(key * 2654435769u) >> (32 - p)`","`(key / 2654435769u) << p`","`(key & 2654435769u) % p`","`(key ^ 5381u) >> p`"],answer:"`(uint32_t)(key * 2654435769u) >> (32 - p)`",explanation:"`2654435769u` is `floor(2^32 * (sqrt(5) - 1) / 2)`. Multiplying modulo `2^32` keeps the fractional part in the 32-bit word, and right-shifting by `32 - p` extracts the top `p` bits as an index in `0 .. 2^p - 1`."},{id:9,question:"What initial seed value does Daniel J. Bernstein's DJB2 algorithm assign to `hash` before looping over the string?",options:["`5381`","`0`","`33`","`2166136261`"],answer:"`5381`",explanation:"DJB2 initializes `hash = 5381` (`0x1505`). Initializing to a non-zero odd constant ensures that leading null/zero-like inputs or empty strings do not collapse to `0` across steps."},{id:10,question:"Inside the DJB2 loop, why is `((hash << 5) + hash) + c` equivalent to `hash * 33 + c`?",options:["Left-shifting by 5 multiplies `hash` by `2^5 = 32`, and adding `hash` once more yields `32 * hash + hash = 33 * hash`","Left-shifting by 5 adds `32` to `hash`, and adding `hash` yields `33`","The `<< 5` operator rotates bits through the carry flag 33 times","It is only equivalent when `c` is a power of two"],answer:"Left-shifting by 5 multiplies `hash` by `2^5 = 32`, and adding `hash` once more yields `32 * hash + hash = 33 * hash`",explanation:"Historically, Bernstein wrote `(hash << 5) + hash` so older CPUs without fast single-cycle integer multipliers could compute `* 33` using one bit-shift and one addition."},{id:11,question:"If you replace DJB2 with a naive sum of ASCII codes (`hash += c`), what happens for the strings `cat` and `act`?",options:["Both produce the exact same hash (`99 + 97 + 116 = 312`), causing a guaranteed collision for every anagram pair","`act` produces a negative hash because `'a'` comes before `'c'`","The compiler detects the anagram at compile time and separates them","`cat` takes O(n^2) time while `act` takes O(1) time"],answer:"Both produce the exact same hash (`99 + 97 + 116 = 312`), causing a guaranteed collision for every anagram pair",explanation:"Addition alone is commutative (`a + b + c == c + a + b`). Multiplying the accumulator by `33` at every step weights earlier characters by higher powers of `33`, making DJB2 order-sensitive."},{id:12,question:"What is the exact value returned by `hash_djb2_raw(\"a\", 0)` (assuming ASCII `'a' = 97`)?",options:["`177670`","`5478`","`177573`","`5381`"],answer:"`177670`",explanation:"Starting from `5381`, one iteration computes `5381 * 33 + 97 = 177573 + 97 = 177670`."},{id:13,question:"What is the time complexity of computing the DJB2 hash of a C string of length `L` (excluding table lookup after hashing)?",options:["`O(L)` because each character is processed once in a single linear pass until the `\\0` terminator","`O(1)` regardless of whether the string has 5 bytes or 5 megabytes","`O(L log L)` due to bit-shift sorting","`O(L^2)` because `* 33` re-reads previous characters"],answer:"`O(L)` because each character is processed once in a single linear pass until the `\\0` terminator",explanation:"DJB2 performs one shift, two additions, and one pointer increment per byte until `*p == '\\0'`, so runtime scales linearly with string length `L` and uses `O(1)` auxiliary space."},{id:14,question:"What runtime fault occurs if `table_size == 0` is passed unguarded into `key % table_size` in C?",options:["Integer division by zero triggers a hardware exception (`SIGFPE` / arithmetic fault), crashing the process","The `%` operator safely returns `0` when the divisor is zero","The OS kernel automatically doubles `table_size` to `2`","It produces a `NULL` pointer dereference (`SIGSEGV`)"],answer:"Integer division by zero triggers a hardware exception (`SIGFPE` / arithmetic fault), crashing the process",explanation:"Hardware integer division instructions (`idiv`/`div`) raise a divide-by-zero fault (`SIGFPE` on POSIX) if the divisor is `0`. Production hash wrappers must guard `table_size == 0`."},{id:15,question:"What happens if `hash_djb2_raw(NULL, 0)` is called without an explicit `if (str == NULL)` guard?",options:["Dereferencing `*p` reads virtual address `0x0`, triggering an immediate Segmentation Fault (`SIGSEGV`)","The `while (*p)` loop treats `NULL` as an empty string and returns `5381`",'The C standard library converts `NULL` to `"null"` automatically',"It returns `-1` to signal an invalid string"],answer:"Dereferencing `*p` reads virtual address `0x0`, triggering an immediate Segmentation Fault (`SIGSEGV`)",explanation:"Virtual page `0x0` is unmapped by the OS MMU. Checking `*p != '\\0'` on a `NULL` pointer immediately crashes with `SIGSEGV` unless guarded."},{id:16,question:"Which fundamental invariant MUST every valid hash table hash function satisfy?",options:["Determinism: identical keys must always produce the exact same hash code across calls","Injectivity: two distinct keys may never produce the same hash code","Monotonicity: if `k1 < k2`, then `h(k1) < h(k2)` must hold","Reversibility: the original key must be uniquely recoverable from `h(k)`"],answer:"Determinism: identical keys must always produce the exact same hash code across calls",explanation:"Because the key space is larger than `M`, collisions are mathematically unavoidable (Pigeonhole Principle). However, if `h(k)` is not deterministic (e.g., incorporates `rand()` or memory addresses of different buffers), lookups fail completely."},{id:17,question:"Why does hashing a `char *` pointer address `(uintptr_t)str % M` instead of the characters inside `str` break string lookups in C?",options:['Two separate buffers holding identical text (`"Swadeep"` on stack vs heap) have different memory addresses, so lookups miss',"Pointer values cannot be cast to integers in C","Stack addresses are always divisible by prime numbers","The `%` operator only works on 8-bit values"],answer:'Two separate buffers holding identical text (`"Swadeep"` on stack vs heap) have different memory addresses, so lookups miss',explanation:"Value equality (`strcmp(a, b) == 0`) requires hashing the string's byte contents, not the pointer address where a particular copy happens to live."},{id:18,question:"When allocating a hash table bucket array of `M` pointers on the heap with `calloc(M, sizeof(Node *))`, what physical memory benefit do you get compared to `malloc`?",options:["All `M` contiguous pointer slots are zero-initialized to `NULL` in one step, preventing uninitialized garbage pointers","`calloc` stores the buckets inside CPU L1 registers instead of RAM","`calloc` automatically frees each node when `main()` returns","`calloc` removes the need to check if the returned pointer is `NULL`"],answer:"All `M` contiguous pointer slots are zero-initialized to `NULL` in one step, preventing uninitialized garbage pointers",explanation:"Zero-initializing bucket heads guarantees every empty bucket starts as `NULL` rather than garbage bytes, and allocating a contiguous array keeps bucket pointer indexing `O(1)` and cache-friendly."},{id:19,question:"Suppose you design a C struct `typedef struct { char tag; uint32_t hash; size_t bucket; } HashEntry;` on a 64-bit LP64 machine. What is the main memory layout concern?",options:["Compiler struct padding inserts 3 bytes after `char tag` to align `uint32_t hash` on a 4-byte boundary, inflating `sizeof(HashEntry)`","The compiler deletes `char tag` to save space","64-bit machines cannot place `uint32_t` and `size_t` in the same struct","Struct padding causes `hash` to lose its bottom 8 bits"],answer:"Compiler struct padding inserts 3 bytes after `char tag` to align `uint32_t hash` on a 4-byte boundary, inflating `sizeof(HashEntry)`",explanation:"CPUs align multi-byte fields to multiples of their size. Putting a 1-byte `char` before a 4-byte `uint32_t` creates 3 padding bytes; ordering fields largest-to-smallest minimizes wasted padding."},{id:20,question:"In Knuth's floating-point formula `floor(M * ((k * A) mod 1))`, what does `(x) mod 1` mean mathematically?",options:["The fractional part `x - floor(x)`, a real number in `[0, 1)`","The remainder of `x` divided by `2`","Rounding `x` up to the nearest integer","Multiplying `x` by `1.0`"],answer:"The fractional part `x - floor(x)`, a real number in `[0, 1)`",explanation:"For non-negative `x = k * A`, `x - floor(x)` strips the integer part and leaves a fraction in `[0, 1)`. Multiplying by `M` and taking `floor` maps it strictly into `{0, 1, ..., M - 1}`."},{id:21,question:"Suppose `k = 100`, `A = 0.6180339887`, and `M = 10`. Which bucket index does Knuth's Multiplication Method compute?",options:["`8`","`0`","`6`","`1`"],answer:"`8`",explanation:"`100 * 0.6180339887 = 61.80339887`. Its fractional part is `0.80339887`. Multiplying by `M = 10` gives `8.0339887`, and `floor(8.0339887) = 8`."},{id:22,question:'If a hash table reads `hash_djb2_bucket("", 13)` on an empty C string `""`, what happens?',options:["The `while (*p != '\\0')` loop executes 0 times and returns `5381 % 13 = 12` safely","It enters an infinite loop because there are no characters","It triggers a divide-by-zero exception","It always returns `0` for empty strings"],answer:"The `while (*p != '\\0')` loop executes 0 times and returns `5381 % 13 = 12` safely",explanation:"An empty C string starts with `'\\0'`, so the loop terminates immediately leaving `hash = 5381`. `5381 = 413 * 13 + 12`, so `5381 % 13 == 12`."},{id:23,question:"What does the Avalanche Effect measure in hash function engineering?",options:["Changing a single input bit or character flips roughly 50% of the output hash bits unpredictably","Memory usage doubles every time a collision happens","All keys with the same prefix land in consecutive buckets","The CPU L1 cache flushes after every modulo instruction"],answer:"Changing a single input bit or character flips roughly 50% of the output hash bits unpredictably",explanation:"Strong avalanche ensures closely related keys like `user_1` and `user_2` scatter into independent buckets instead of clustering side-by-side."},{id:24,question:"Why should DJB2 NOT be used for password storage or adversarial internet-facing hash tables without a secret key?",options:["DJB2 is fast and unkeyed, so attackers can precompute thousands of colliding strings (HashDoS) and lacks cryptographic preimage resistance","DJB2 cannot hash strings longer than 16 characters","DJB2 only runs on 32-bit Windows systems","DJB2 requires floating-point division that fails on passwords"],answer:"DJB2 is fast and unkeyed, so attackers can precompute thousands of colliding strings (HashDoS) and lacks cryptographic preimage resistance",explanation:"DJB2 is a non-cryptographic hash designed for fast in-memory hash tables. Public-facing servers defending against HashDoS use keyed hashes like SipHash-2-4, and password storage uses slow KDFs like Argon2id."},{id:25,question:"After measuring bucket collision statistics using `size_t *counts = calloc(M, sizeof(*counts))` in C, what cleanup sequence prevents both memory leaks and dangling pointers?",options:["`free(counts); counts = NULL;`","`counts = NULL; free(counts);`","`memset(counts, 0, M);` without calling `free`","`free(&counts);`"],answer:"`free(counts); counts = NULL;`",explanation:"Calling `counts = NULL` before `free(counts)` leaks the heap block because `free(NULL)` is a no-op! Always call `free(counts)` first, then neutralize `counts = NULL` to prevent Use-After-Free."}],Oe=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject : Data Structures & Algorithms in C\r
Module  : 002_003 - Hash Tables, Collision Resolution & Hash Functions\r
Topic 0 : Hash Function Design (Division, Multiplication & DJB2)\r
Mentor  : Sukanta Hui (Barrackpore Lab, West Bengal, India)\r
================================================================================\r
\r
1. WHAT MAKES A GOOD HASH FUNCTION?\r
--------------------------------------------------------------------------------\r
A hash function maps a large (or infinite) key space U to a fixed bucket\r
range {0, 1, 2, ..., M - 1}:\r
\r
   Key (int or string) ---> [ h(key) ] ---> Bucket Index in [0 .. M-1]\r
\r
Four Pillars of Hash Function Design:\r
  1) DETERMINISM : Same key MUST always produce the exact same bucket index.\r
  2) UNIFORMITY  : Keys should spread evenly across all M buckets.\r
  3) SPEED       : O(1) for fixed-width integers; O(L) for L-byte strings.\r
  4) AVALANCHE   : A 1-character or 1-bit change should scramble ~50% of bits.\r
\r
================================================================================\r
2. METHOD 1: DIVISION METHOD  |  h(k) = k mod M\r
================================================================================\r
Formula:\r
  h(k) = k mod M\r
\r
Table Size M Rule:\r
  * BEST  : Choose M as a PRIME number far from powers of 2 (2^p) or 10 (10^p).\r
  * AVOID : M = 2^p (e.g. 16, 64) -> only inspects the lowest p bits of k!\r
            M = 10^p (e.g. 100)   -> only inspects the last p decimal digits!\r
\r
C Negative Modulo Trap (CRITICAL!):\r
  In C99/C11, \`%\` truncates toward zero:\r
    -17 % 11 == -6   <-- INVALID negative index! Causes OOB read / SIGSEGV!\r
\r
  Safe C Normalization:\r
    long long rem = key % (long long)M;\r
    if (rem < 0) rem += (long long)M;\r
    return (size_t)rem;\r
\r
================================================================================\r
3. METHOD 2: KNUTH MULTIPLICATION METHOD\r
================================================================================\r
Floating-Point Formula:\r
  h(k) = floor( M * ( (k * A) mod 1 ) )\r
  where:\r
    * A = (sqrt(5) - 1) / 2  ~= 0.6180339887498949  (Golden Ratio conjugate)\r
    * (x mod 1) = x - floor(x)  (the fractional part in [0, 1))\r
\r
Step-by-Step Example (k = 100, M = 10, A = 0.6180339887):\r
  1) k * A       = 100 * 0.6180339887 = 61.80339887\r
  2) frac        = 61.80339887 - 61   = 0.80339887\r
  3) M * frac    = 10 * 0.80339887    = 8.0339887\r
  4) floor(...)  = 8\r
\r
Why Engineers Love Knuth Multiplication:\r
  * Works cleanly even when M = 2^p (Power of 2)!\r
  * Pure 32-bit Integer Bit-Shift Variant (when M = 2^p, zero float math):\r
      const uint32_t KNUTH_32 = 2654435769u; // floor(2^32 * 0.6180339887)\r
      size_t bucket = (size_t)((key * KNUTH_32) >> (32 - p));\r
\r
================================================================================\r
4. METHOD 3: DJB2 STRING HASHING ALGORITHM (Daniel J. Bernstein)\r
================================================================================\r
Algorithm (32-bit unsigned safe C version):\r
  uint32_t hash_djb2(const char *str) {\r
      if (str == NULL) return 0;\r
      uint32_t hash = 5381u;\r
      const unsigned char *p = (const unsigned char *)str;\r
      while (*p != '\\0') {\r
          hash = ((hash << 5) + hash) + *p;  // hash * 33 + c\r
          p++;\r
      }\r
      return hash;\r
  }\r
\r
Why 5381 and 33?\r
  * Seed 5381 : Non-zero odd prime starting state (empty string -> 5381).\r
  * Factor 33 : (hash << 5) + hash = 32*hash + hash = 33*hash.\r
                Fast shift+add on hardware and strong order sensitivity!\r
                Anagrams ("cat" vs "act") get completely different hashes:\r
                  DJB2("cat") = 193488125  -> mod 13 = 12\r
                  DJB2("act") = 193486013  -> mod 13 = 6\r
\r
Step-by-Step Trace for "CAT" ('C'=67, 'A'=65, 'T'=84):\r
  Init     : hash = 5381\r
  Step 'C' : (5381 * 33) + 67   = 177573 + 67     = 177640\r
  Step 'A' : (177640 * 33) + 65 = 5862120 + 65    = 5862185\r
  Step 'T' : (5862185 * 33) + 84= 193452105 + 84  = 193452189\r
\r
================================================================================\r
5. COMPLEXITY & COMPARISON SUMMARY\r
================================================================================\r
Method                Time      Space   Ideal M        Key Pitfall\r
--------------------------------------------------------------------------------\r
Division (k % M)      O(1)      O(1)    Prime != 2^p   Negative % in C; M = 2^p\r
Knuth Mult (float)    O(1)      O(1)    Any M (2^p OK) Float rounding on huge k\r
Knuth Mult (uint32)   O(1)      O(1)    M = 2^p        Requires M power of 2\r
DJB2 String Hash      O(L)      O(1)    Prime M        Signed char; unkeyed (DoS)\r
\r
================================================================================\r
6. C MEMORY SAFETY & CORNER CASE CHECKLIST\r
--------------------------------------------------------------------------------\r
[x] Guard table_size == 0 before every \`%\` operation (prevents SIGFPE).\r
[x] Normalize negative keys: ((k % M) + M) % M before indexing buckets[].\r
[x] Guard str == NULL in string hash functions (prevents SIGSEGV).\r
[x] Cast char to (unsigned char) before arithmetic (prevents sign extension).\r
[x] Use uint32_t / uint64_t for wrap-around math (never signed int overflow).\r
[x] Hash string CONTENTS, never pointer addresses \`(uintptr_t)str\`.\r
[x] Pair every calloc()/malloc() bucket array with free(ptr); ptr = NULL;.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,xe=`#include <math.h>\r
#include <stdint.h>\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
/*\r
 * Topic 0: Hash Function Design\r
 * Demonstrates:\r
 *   1. Division Method (safe signed-to-bucket mapping in C)\r
 *   2. Knuth Multiplication Method (Golden Ratio constant A & 32-bit fixed-point)\r
 *   3. DJB2 String Hashing Algorithm (with step-by-step arithmetic trace)\r
 *   4. Heap-allocated bucket distribution comparison (Prime M vs Power-of-2 M)\r
 */\r
\r
#define KNUTH_A 0.6180339887498949\r
#define KNUTH_FIXED_32 2654435769u /* floor(2^32 * (sqrt(5) - 1) / 2) */\r
\r
/* 1. Safe Division Method: handles negative keys without producing negative indices */\r
size_t hash_division(long long key, size_t table_size) {\r
    if (table_size == 0) {\r
        fprintf(stderr, "[ERROR] hash_division: table_size cannot be 0\\n");\r
        return 0;\r
    }\r
    long long m = (long long)table_size;\r
    long long rem = key % m;\r
    if (rem < 0) {\r
        rem += m;\r
    }\r
    return (size_t)rem;\r
}\r
\r
/* 2a. Knuth Multiplication Method (Floating-point formulation) */\r
size_t hash_multiplication_float(uint32_t key, size_t table_size) {\r
    if (table_size == 0) {\r
        fprintf(stderr, "[ERROR] hash_multiplication_float: table_size cannot be 0\\n");\r
        return 0;\r
    }\r
    double product = (double)key * KNUTH_A;\r
    double fractional = product - floor(product);\r
    return (size_t)floor((double)table_size * fractional);\r
}\r
\r
/* 2b. Knuth Fixed-Point Integer Method for power-of-two table size M = 2^p */\r
size_t hash_multiplication_pow2(uint32_t key, unsigned int p) {\r
    if (p == 0 || p >= 32) {\r
        return 0;\r
    }\r
    uint32_t product = key * KNUTH_FIXED_32; /* Well-defined mod 2^32 wraparound */\r
    return (size_t)(product >> (32u - p));\r
}\r
\r
/* 3. DJB2 String Hash (unsigned 32-bit arithmetic, safe for extended ASCII/UTF-8) */\r
uint32_t hash_djb2_raw(const char *str, int trace) {\r
    if (str == NULL) {\r
        return 0;\r
    }\r
\r
    uint32_t hash = 5381u;\r
    if (trace) {\r
        printf("  [DJB2 TRACE] Init: hash = 5381 (0x%08X)\\n", hash);\r
    }\r
\r
    const unsigned char *p = (const unsigned char *)str;\r
    size_t step = 0;\r
    while (*p != '\\0') {\r
        uint32_t c = (uint32_t)(*p);\r
        uint32_t shifted = hash << 5;          /* hash * 32 */\r
        uint32_t mult33 = shifted + hash;      /* hash * 33 */\r
        uint32_t next_hash = mult33 + c;       /* hash * 33 + c (mod 2^32) */\r
\r
        if (trace) {\r
            printf("  Step %zu ('%c' = %3u): (%u << 5) + %u + %u = %u (0x%08X)\\n",\r
                   step + 1,\r
                   (*p >= 32 && *p <= 126) ? *p : '?',\r
                   c, hash, hash, c, next_hash, next_hash);\r
        }\r
\r
        hash = next_hash;\r
        p++;\r
        step++;\r
    }\r
    return hash;\r
}\r
\r
size_t hash_djb2_bucket(const char *str, size_t table_size) {\r
    if (table_size == 0 || str == NULL) {\r
        return 0;\r
    }\r
    return (size_t)(hash_djb2_raw(str, 0) % (uint32_t)table_size);\r
}\r
\r
/* Helper to measure bucket distribution on heap-allocated count array */\r
void compare_integer_distribution(const int *keys, size_t count, size_t table_size, const char *label) {\r
    size_t *div_counts = (size_t *)calloc(table_size, sizeof(*div_counts));\r
    size_t *mul_counts = (size_t *)calloc(table_size, sizeof(*mul_counts));\r
\r
    if (div_counts == NULL || mul_counts == NULL) {\r
        fprintf(stderr, "[ERROR] Memory allocation failed\\n");\r
        free(div_counts);\r
        free(mul_counts);\r
        return;\r
    }\r
\r
    for (size_t i = 0; i < count; i++) {\r
        size_t d_idx = hash_division((long long)keys[i], table_size);\r
        size_t m_idx = hash_multiplication_float((uint32_t)keys[i], table_size);\r
        div_counts[d_idx]++;\r
        mul_counts[m_idx]++;\r
    }\r
\r
    size_t div_collisions = 0;\r
    size_t mul_collisions = 0;\r
    for (size_t b = 0; b < table_size; b++) {\r
        if (div_counts[b] > 1) div_collisions += (div_counts[b] - 1);\r
        if (mul_counts[b] > 1) mul_collisions += (mul_counts[b] - 1);\r
    }\r
\r
    printf("\\n[%s] Table Size M = %zu (for %zu keys):\\n", label, table_size, count);\r
    printf("  Division Method      -> Collisions: %zu\\n", div_collisions);\r
    printf("  Knuth Multiplication -> Collisions: %zu\\n", mul_collisions);\r
\r
    free(div_counts);\r
    div_counts = NULL;\r
    free(mul_counts);\r
    mul_counts = NULL;\r
}\r
\r
int main(void) {\r
    printf("=== Hash Function Design Demo (Division, Knuth Multiplication, DJB2) ===\\n\\n");\r
\r
    /* 1. Safe Division vs Negative Keys */\r
    int neg_key = -17;\r
    size_t m_prime = 11;\r
    printf("1) Negative Key Trap Check:\\n");\r
    printf("   Raw C remainder (-17 %% 11) = %d (INVALID array index!)\\n", neg_key % (int)m_prime);\r
    printf("   Safe hash_division(-17, 11) = %zu (VALID bucket index)\\n\\n",\r
           hash_division((long long)neg_key, m_prime));\r
\r
    /* 2. Knuth Multiplication Demo */\r
    uint32_t sample_id = 2048u;\r
    printf("2) Knuth Multiplication Method (key = %u):\\n", sample_id);\r
    printf("   Float formula (M = 16): bucket %zu\\n", hash_multiplication_float(sample_id, 16));\r
    printf("   Fixed-point shift (M = 2^4 = 16): bucket %zu\\n\\n", hash_multiplication_pow2(sample_id, 4));\r
\r
    /* 3. DJB2 Step-by-Step Arithmetic Trace & Anagram Sensitivity */\r
    printf("3) DJB2 String Hash Step-by-Step Trace for \\"Swadeep\\":\\n");\r
    uint32_t h_swadeep = hash_djb2_raw("Swadeep", 1);\r
    printf("   Final DJB2(\\"Swadeep\\") = %u -> Bucket (mod 13) = %zu\\n\\n",\r
           h_swadeep, (size_t)(h_swadeep % 13u));\r
\r
    printf("4) Order-Sensitivity Check (Anagrams \\"cat\\" vs \\"act\\" with M = 13):\\n");\r
    printf("   DJB2(\\"cat\\") = %10u -> Bucket [%zu]\\n",\r
           hash_djb2_raw("cat", 0), hash_djb2_bucket("cat", 13));\r
    printf("   DJB2(\\"act\\") = %10u -> Bucket [%zu]\\n",\r
           hash_djb2_raw("act", 0), hash_djb2_bucket("act", 13));\r
\r
    /* 5. Batch Collision Comparison: Power-of-2 M=16 vs Prime M=17 on aligned keys */\r
    int aligned_roll_ids[] = {1008, 1024, 1040, 1056, 1072, 1088, 1104, 1120};\r
    size_t key_count = sizeof(aligned_roll_ids) / sizeof(aligned_roll_ids[0]);\r
\r
    compare_integer_distribution(aligned_roll_ids, key_count, 16, "Aligned Keys with Power-of-2");\r
    compare_integer_distribution(aligned_roll_ids, key_count, 17, "Aligned Keys with Prime");\r
\r
    return 0;\r
}\r
`,Le=.6180339887498949,_e=.5,Ie=2654435769,De=[{label:"Swadeep",tag:"Name"},{label:"Tuhina",tag:"Name"},{label:"Abhronila",tag:"Name"},{label:"Debangshu",tag:"Name"},{label:"cat",tag:"Anagram"},{label:"act",tag:"Anagram"},{label:"1040",tag:"Aligned Int"},{label:"-17",tag:"Negative Int"}],Pe=[{value:7,note:"Prime"},{value:11,note:"Prime"},{value:13,note:"Prime"},{value:16,note:"2^4"},{value:17,note:"Prime"},{value:31,note:"Prime"},{value:32,note:"2^5"}],Ae=[1008,1024,1040,1056,1072,1088,1104,1120],Be=["Swadeep","Tuhina","Abhronila","Debangshu","Sukanta","cat","act","tac"];function be(l){if(l<2)return!1;if(l===2)return!0;if(l%2===0)return!1;for(let a=3;a*a<=l;a+=2)if(l%a===0)return!1;return!0}function V(l){return l<2||(l&l-1)!==0?null:Math.round(Math.log2(l))}function oe(l,a){const x=l%a;return x<0?x+a:x}function fe(l){const a=l.trim();if(/^-?\d+$/.test(a)){const M=Number.parseInt(a,10);if(Number.isSafeInteger(M))return{k:M,isDirectInteger:!0,derivationLabel:`Direct integer key k = ${M}`}}const x=new TextEncoder().encode(l);let o=0;for(let M=0;M<x.length;M+=1)o+=x[M]*(M+1);return{k:o,isDirectInteger:!1,derivationLabel:x.length===0?"Empty string -> fallback integer key k = 0":`Weighted ASCII sum k = ${o} (from ${x.length} byte${x.length>1?"s":""})`}}function ie(l,a){const x=new TextEncoder().encode(l);let o=5381;const M=[{index:0,charLabel:"INIT",byteVal:null,hexByte:"--",binByte:"--------",prevHash:null,shifted:null,mult33:null,nextHash:o,bucket:o%a}];for(let S=0;S<x.length;S+=1){const E=x[S],g=o,k=g<<5>>>0,O=k+g>>>0,j=O+E>>>0;let D=`? (0x${E.toString(16).toUpperCase()})`;E>=32&&E<=126&&(D=String.fromCharCode(E)),M.push({index:S+1,charLabel:D,byteVal:E,hexByte:`0x${E.toString(16).toUpperCase().padStart(2,"0")}`,binByte:E.toString(2).padStart(8,"0"),prevHash:g,shifted:k,mult33:O,nextHash:j,bucket:j%a}),o=j}return{finalHash:o,finalBucket:o%a,steps:M}}function Ue(){const l=u.useRef([]),[a,x]=u.useState("Swadeep"),[o,M]=u.useState(13),[S,E]=u.useState(!0),[g,k]=u.useState(0),[O,j]=u.useState(!1),[D,N]=u.useState("ints");u.useEffect(()=>{const d=new IntersectionObserver(T=>{T.forEach(L=>{L.isIntersecting&&L.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(T=>{T&&d.observe(T)}),()=>d.disconnect()},[]);const f=d=>{d&&!l.current.includes(d)&&l.current.push(d)},y=S?Le:_e,A=u.useMemo(()=>fe(a),[a]),b=u.useMemo(()=>ie(a,o),[a,o]);u.useEffect(()=>{k(b.steps.length-1),j(!1)},[a,o,b.steps.length]),u.useEffect(()=>{if(!O)return;const d=setInterval(()=>{k(T=>T>=b.steps.length-1?(j(!1),T):T+1)},850);return()=>clearInterval(d)},[O,b.steps.length]);const z=u.useMemo(()=>{const d=A.k,T=d%o,L=oe(d,o),s=Math.trunc(d/o);return{k:d,rawCMod:T,safeBucket:L,quotient:s,hadNegativeTrap:T<0}},[A.k,o]),I=u.useMemo(()=>{const d=Math.abs(A.k),T=d*y,L=T-Math.floor(T),s=o*L,h=Math.floor(s),w=V(o),t=w!==null?Math.imul(d>>>0,Ie)>>>0>>>32-w:null;return{absK:d,product:T,frac:L,scaled:s,bucket:h,pow2Exp:w,fixedBucket:t}},[A.k,y,o]),B=u.useMemo(()=>{const d=V(o);return be(o)?{label:"PRIME M (Ideal for Division)",badgeClass:"bg-emerald-950/80 border-emerald-500/40 text-emerald-300"}:d!==null?{label:`POWER OF 2 (2^${d} · Weak for Division, Fast for Knuth)`,badgeClass:"bg-amber-950/80 border-amber-500/40 text-amber-300"}:{label:"COMPOSITE M (Watch for factor clustering)",badgeClass:"bg-sky-950/80 border-sky-500/40 text-sky-300"}},[o]),R=u.useMemo(()=>{const d=L=>{const s=new Map;let h=0;return L.forEach(w=>{const t=s.get(w)||0;t>=1&&(h+=1),s.set(w,t+1)}),h};if(D==="ints"){const L=Ae.map(s=>({label:String(s),div:oe(s,o),mul:Math.floor(o*(s*y-Math.floor(s*y))),djb2:ie(String(s),o).finalBucket}));return{title:"Aligned Decimal/Binary IDs (step +16)",rows:L,divCollisions:d(L.map(s=>s.div)),mulCollisions:d(L.map(s=>s.mul)),djb2Collisions:d(L.map(s=>s.djb2))}}const T=Be.map(L=>{const s=fe(L).k;return{label:L,div:oe(s,o),mul:Math.floor(o*(s*y-Math.floor(s*y))),djb2:ie(L,o).finalBucket}});return{title:"Barrackpore Roster + Anagrams",rows:T,divCollisions:d(T.map(L=>L.div)),mulCollisions:d(T.map(L=>L.mul)),djb2Collisions:d(T.map(L=>L.djb2))}},[D,y,o]),_=b.steps[Math.min(g,b.steps.length-1)],H=()=>{k(0),j(!0)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"#️⃣"}),e.jsx("span",{children:"DSA Module 002_003 · Topic 0"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Hash Function Design: Division method, Multiplication method, and DJB2 string hashing algorithm"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Learn how raw integers and variable-length C strings map deterministically into fixed bucket indices"," ",e.jsx("code",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300 font-mono text-xs sm:text-sm",children:"0 .. M - 1"})," ","without negative-modulo crashes, bit-alignment clustering, or signed-char sign extension."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-203"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Mailroom Pigeonhole Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"📮"})," Plain-English Analogy: Instant Mailbox Routing"]}),e.jsxs("p",{children:["Imagine a hostel mailroom at Barrackpore with"," ",e.jsx("strong",{className:"text-cyan-200",children:"M numbered pigeonholes"})," (labeled"," ",e.jsx("code",{className:"text-sky-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded",children:"0"})," through"," ",e.jsx("code",{className:"text-sky-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded",children:"M - 1"}),") serving thousands of students. If letters were stacked in a single unsorted pile, finding Tuhina's parcel would force you to read every envelope one by one —"," ",e.jsx("strong",{className:"text-amber-300",children:"O(n)"})," work."]}),e.jsxs("p",{children:["Instead, a ",e.jsx("strong",{className:"text-emerald-300",children:"hash function"})," acts like an instant routing formula taped above the desk: feed in a roll number or student name, perform a tiny deterministic calculation, and it tells you the exact box number in ",e.jsx("strong",{className:"text-emerald-300",children:"O(1)"})," ","steps. The catch? A careless formula — like using only the last digit when every roll number ends in"," ",e.jsx("code",{className:"text-amber-300 font-mono text-xs",children:"0"})," — dumps everyone's mail into"," ",e.jsx("strong",{className:"text-amber-300",children:"Box #0"})," while Boxes #1–#9 sit dusty and empty."]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, I used ',e.jsx("code",{className:"text-cyan-300 font-mono",children:"key % 16"})," for student batch IDs"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"1008, 1024, 1040, 1056"}),", and every single one collided in bucket 0! Even worse, when I passed ",e.jsx("code",{className:"text-amber-300 font-mono",children:"-17"}),', my C program crashed!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Two classic traps in one minute, Swadeep! First,'," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"key % 16"})," is just"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"key & 15"})," — it throws away all upper bits. For the Division Method, choose a ",e.jsx("strong",{className:"text-emerald-300",children:"prime M"})," like"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"17"}),". Second, in C,"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"-17 % 11"})," evaluates to"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"-6"}),", so"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"buckets[-6]"})," reads out of bounds! Always normalize with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"((key % m) + m) % m"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"What if my table size MUST be a power of 2 like ',e.jsx("code",{className:"text-sky-300 font-mono",children:"M = 16"})," or"," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"64"}),` for fast bitmasking? Does Knuth's Multiplication Method save us?"`]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Yes! Multiplying by the golden ratio conjugate'," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"A ≈ 0.6180339887"})," mixes every bit of"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"k"})," into the fractional part before scaling by"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"M"}),". In 32-bit C,"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(k * 2654435769u) >> (32 - p)"}),' needs zero floating-point math and zero division instructions!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"And for names like ',e.jsx("code",{className:"text-cyan-300 font-mono",children:'"cat"'})," vs"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:'"act"'}),", summing ASCII codes gives"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"312"})," for both. Why does DJB2 start at"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"5381"})," and multiply by"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"33"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsxs("em",{children:['"Because ',e.jsx("code",{className:"text-cyan-300 font-mono",children:"hash * 33 + c"})," is"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"((hash << 5) + hash) + c"})," — one bit-shift and two adds! Earlier letters get multiplied by higher powers of 33, so"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"cat"'})," and"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"act"'})," land in completely different buckets. Just remember to cast each byte to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(unsigned char)"})," and store ",e.jsx("code",{className:"text-amber-300 font-mono",children:"hash"})," in"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"uint32_t"}),' so overflow wraps safely!"']})]})]})]})]})]})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive Hash Function Explorer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Type any string or integer, pick table size M, and trace Division, Knuth Multiplication & DJB2 live"})]}),e.jsxs("div",{className:`px-3 py-1.5 rounded-lg border text-xs font-mono ${B.badgeClass}`,children:["M = ",o," · ",B.label]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("label",{htmlFor:"hash-key-input",className:"text-xs font-semibold uppercase tracking-wider text-cyan-400",children:"1. Key Input (String or Integer)"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:A.derivationLabel})]}),e.jsx("input",{id:"hash-key-input",type:"text",value:a,maxLength:32,onChange:d=>x(d.target.value),placeholder:"Type e.g. Swadeep, 1040, -17, cat...",className:"w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2.5 text-base font-mono text-cyan-200 focus:outline-none transition-colors"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"Quick Presets:"}),De.map(d=>e.jsxs("button",{type:"button",onClick:()=>x(d.label),className:`px-2.5 py-1 rounded-lg text-xs font-mono border transition-all ${a===d.label?"bg-cyan-500/20 border-cyan-400 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[d.label," ",e.jsxs("span",{className:"text-[10px] text-slate-500",children:["(",d.tag,")"]})]},d.label))]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("label",{htmlFor:"table-size-slider",className:"text-xs font-semibold uppercase tracking-wider text-sky-400",children:["2. Table Size M = ",o]}),e.jsxs("button",{type:"button",onClick:()=>E(d=>!d),className:`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all ${S?"bg-emerald-950/70 border-emerald-500/50 text-emerald-300":"bg-amber-950/70 border-amber-500/50 text-amber-300"}`,children:["A = ",S?"0.618034 (Golden)":"0.500000 (Weak)"]})]}),e.jsx("input",{id:"table-size-slider",type:"range",min:2,max:64,value:o,onChange:d=>M(Number(d.target.value)),className:"w-full accent-cyan-400 cursor-pointer"}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:Pe.map(d=>e.jsxs("button",{type:"button",onClick:()=>M(d.value),className:`px-2.5 py-1 rounded-lg text-xs font-mono border transition-all ${o===d.value?"bg-sky-500/20 border-sky-400 text-sky-200":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:["M=",d.value," ",e.jsxs("span",{className:"text-[10px] text-slate-500",children:["(",d.note,")"]})]},d.value))})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/90 border border-cyan-500/30 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-cyan-300",children:"Division Method"}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700/60 text-cyan-200 font-mono text-xs font-bold",children:["Bucket [",z.safeBucket,"]"]})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 rounded-lg p-3 space-y-1 border border-slate-800",children:[e.jsx("div",{children:"h(k) = ((k % M) + M) % M"}),e.jsxs("div",{className:"text-slate-400",children:["k = ",z.k,", M = ",o]}),e.jsxs("div",{children:["quotient = ",z.quotient,", raw C rem ="," ",e.jsx("span",{className:z.hadNegativeTrap?"text-amber-300 font-bold":"text-cyan-300",children:z.rawCMod})]}),e.jsxs("div",{className:"text-cyan-300 font-semibold",children:["Normalized Bucket = ",z.safeBucket]})]}),z.hadNegativeTrap?e.jsxs("p",{className:"text-[11px] text-amber-300 leading-snug",children:["Negative key trap caught! Raw C remainder is ",z.rawCMod,"; adding M wraps safely to"," ",z.safeBucket,"."]}):e.jsx("p",{className:"text-[11px] text-slate-400 leading-snug",children:V(o)!==null?`Warning: M=${o} is 2^${V(o)}, so only the bottom ${V(o)} bits of k affect the bucket.`:be(o)?`M=${o} is prime: all bits of k contribute to the remainder.`:`M=${o} is composite: keys sharing factors with ${o} may cluster.`})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-emerald-500/30 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-300",children:"Knuth Multiplication"}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700/60 text-emerald-200 font-mono text-xs font-bold",children:["Bucket [",I.bucket,"]"]})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 rounded-lg p-3 space-y-1 border border-slate-800",children:[e.jsx("div",{children:"h(k) = floor(M * ((|k| * A) mod 1))"}),e.jsxs("div",{className:"text-slate-400",children:["|k| * A = ",I.product.toFixed(6)]}),e.jsxs("div",{children:["frac = ",I.frac.toFixed(6)]}),e.jsxs("div",{children:["M * frac = ",I.scaled.toFixed(4)," →"," ",e.jsxs("span",{className:"text-emerald-300 font-semibold",children:["Bucket ",I.bucket]})]})]}),e.jsx("p",{className:"text-[11px] text-slate-400 leading-snug",children:I.pow2Exp!==null?`Bit-shift fast path (M=2^${I.pow2Exp}): (|k| * 2654435769u) >> ${32-I.pow2Exp} = ${I.fixedBucket}.`:"Works for any M without needing M to be prime! Toggle A to 0.500000 to see clustering."})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-amber-500/30 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300",children:"DJB2 String Hash"}),e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950 border border-amber-700/60 text-amber-200 font-mono text-xs font-bold",children:["Bucket [",b.finalBucket,"]"]})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 rounded-lg p-3 space-y-1 border border-slate-800",children:[e.jsx("div",{children:"hash = 5381; hash = (hash << 5) + hash + c"}),e.jsxs("div",{className:"text-slate-400",children:["Bytes processed: ",b.steps.length-1," (uint32 wrap)"]}),e.jsxs("div",{children:["32-bit Hash ="," ",e.jsx("span",{className:"text-amber-300 font-semibold",children:b.finalHash})]}),e.jsxs("div",{children:["Hex = 0x",b.finalHash.toString(16).toUpperCase().padStart(8,"0")," → Bucket"," ",e.jsx("span",{className:"text-amber-300 font-semibold",children:b.finalBucket})]})]}),e.jsx("p",{className:"text-[11px] text-slate-400 leading-snug",children:'Order-sensitive: swapping two characters (e.g. "cat" vs "act") alters intermediate *33 weights.'})]})]}),e.jsxs("div",{className:"bg-slate-950/85 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm sm:text-base font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧮"})," Step-by-Step DJB2 Character Arithmetic"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Click any character cell or step through the uint32_t accumulator pipeline"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>{j(!1),k(d=>Math.max(0,d-1))},disabled:g===0,className:"px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors",children:"◀ Prev"}),e.jsx("button",{type:"button",onClick:()=>{j(!1),k(d=>Math.min(b.steps.length-1,d+1))},disabled:g>=b.steps.length-1,className:"px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 text-xs font-bold transition-colors",children:"Next Char ▶"}),e.jsx("button",{type:"button",onClick:O?()=>j(!1):H,className:"px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/50 text-cyan-300 text-xs font-semibold transition-colors",children:O?"⏸ Pause":"▶ Auto-Trace"}),e.jsx("button",{type:"button",onClick:()=>{j(!1),k(b.steps.length-1)},className:"px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-slate-200 transition-colors",children:"Final"})]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:b.steps.map((d,T)=>{const L=T===g;return e.jsxs("button",{type:"button",onClick:()=>{j(!1),k(T)},className:`flex flex-col items-center px-3 py-2 rounded-xl border font-mono transition-all ${L?"bg-amber-950/70 border-amber-400 text-amber-200 shadow-lg shadow-amber-950/50 scale-105":T<g?"bg-slate-900 border-slate-700 text-slate-300":"bg-slate-950 border-slate-800 text-slate-500"}`,children:[e.jsx("span",{className:"text-[10px] text-slate-400",children:T===0?"Seed":`i=${T-1}`}),e.jsx("span",{className:"text-sm font-bold",children:T===0?"5381":`'${d.charLabel}'`}),e.jsx("span",{className:"text-[10px] text-cyan-400",children:T===0?"0x1505":`${d.byteVal}`})]},T)})}),_&&e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2",children:_.index===0?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"Step 0 (Initialization): hash = 5381u (0x00001505)"}),e.jsxs("span",{className:"text-slate-400",children:["Empty string bucket = 5381 % ",o," = ",_.bucket]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2",children:[e.jsxs("span",{className:"text-amber-300 font-bold",children:["Step ",_.index,": Char '",_.charLabel,"' · ASCII ",_.byteVal," (",_.hexByte,") · Bin ",_.binByte]}),e.jsxs("span",{className:"text-cyan-300",children:["Running Bucket: ",_.nextHash," % ",o," = ",e.jsx("strong",{children:_.bucket})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-2.5",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"1. Left Shift (hash << 5)"}),e.jsxs("div",{className:"text-sky-300 font-bold mt-0.5",children:[_.prevHash," * 32 = ",_.shifted]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-2.5",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"2. Add Prev (+ hash)"}),e.jsxs("div",{className:"text-cyan-300 font-bold mt-0.5",children:["*33 = ",_.mult33]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-2.5",children:[e.jsxs("div",{className:"text-[10px] text-slate-400",children:["3. Add Byte (+ ",_.byteVal,")"]}),e.jsx("div",{className:"text-amber-300 font-bold mt-0.5",children:_.nextHash})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-2.5",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"4. 32-bit Hex State"}),e.jsxs("div",{className:"text-emerald-300 font-bold mt-0.5",children:["0x",_.nextHash.toString(16).toUpperCase().padStart(8,"0")]})]})]})]})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[e.jsxs("span",{className:"font-semibold uppercase tracking-wider text-slate-400",children:["Target Bucket Map (0 .. ",o-1,"):"]}),e.jsxs("div",{className:"flex items-center gap-3 font-mono text-[11px]",children:[e.jsxs("span",{className:"text-cyan-300",children:["■ DIV [",z.safeBucket,"]"]}),e.jsxs("span",{className:"text-emerald-300",children:["■ MUL [",I.bucket,"]"]}),e.jsxs("span",{className:"text-amber-300",children:["■ DJB2 [",b.finalBucket,"]"]})]})]}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-8 md:grid-cols-12 gap-1.5 bg-slate-950/80 p-3 rounded-xl border border-slate-800",children:Array.from({length:o},(d,T)=>{const L=T===z.safeBucket,s=T===I.bucket,h=T===b.finalBucket,w=L||s||h;return e.jsxs("div",{className:`rounded-lg border p-1.5 text-center font-mono transition-all ${w?"bg-slate-900 border-cyan-400/60 shadow-md":"bg-slate-950 border-slate-800/70 text-slate-500"}`,children:[e.jsxs("div",{className:"text-[10px] text-slate-400",children:["[",T,"]"]}),e.jsxs("div",{className:"flex justify-center gap-1 mt-1 min-h-[14px]",children:[L&&e.jsx("span",{className:"px-1 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-bold",children:"D"}),s&&e.jsx("span",{className:"px-1 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold",children:"K"}),h&&e.jsx("span",{className:"px-1 rounded bg-amber-500/20 text-amber-300 text-[9px] font-bold",children:"J"})]})]},T)})})]}),e.jsxs("div",{className:"bg-slate-950/85 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-bold text-sky-300",children:["🧪 Live Collision Stress Test at M = ",o,": ",R.title]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Compare M = 16 (Power of 2) vs M = 17 (Prime) to see Division clustering vanish!"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{type:"button",onClick:()=>N("ints"),className:`px-3 py-1 rounded-lg text-xs font-mono border ${D==="ints"?"bg-sky-500/20 border-sky-400 text-sky-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:"Aligned IDs"}),e.jsx("button",{type:"button",onClick:()=>N("names"),className:`px-3 py-1 rounded-lg text-xs font-mono border ${D==="names"?"bg-sky-500/20 border-sky-400 text-sky-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:"Student Names"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between",children:[e.jsx("span",{className:"text-cyan-300",children:"Division Collisions:"}),e.jsxs("span",{className:R.divCollisions>2?"text-amber-300 font-bold":"text-emerald-300 font-bold",children:[R.divCollisions," / ",R.rows.length]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between",children:[e.jsx("span",{className:"text-emerald-300",children:"Knuth Mult Collisions:"}),e.jsxs("span",{className:"text-emerald-300 font-bold",children:[R.mulCollisions," / ",R.rows.length]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between",children:[e.jsx("span",{className:"text-amber-300",children:"DJB2 Collisions:"}),e.jsxs("span",{className:"text-amber-300 font-bold",children:[R.djb2Collisions," / ",R.rows.length]})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsx("div",{className:"flex flex-wrap gap-2 text-[11px] font-mono",children:R.rows.map(d=>e.jsxs("div",{className:"px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300",children:[e.jsx("span",{className:"text-white font-semibold",children:d.label})," ",e.jsxs("span",{className:"text-cyan-400",children:["D:",d.div]})," ",e.jsxs("span",{className:"text-emerald-400",children:["K:",d.mul]})," ",e.jsxs("span",{className:"text-amber-400",children:["J:",d.djb2]})]},d.label))})})]})]})}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics Under the Hood"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Division Method (h(k) = k mod M)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Divides integer key ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"k"})," by table capacity"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"M"})," and keeps the remainder. Simplicity makes it fast, but every common divisor between key strides and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"M"})," ","causes severe bucket clustering."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Pick ",e.jsx("strong",{className:"text-emerald-300",children:"prime M"})," far from powers of 2 and 10 (e.g. 17, 31, 101, 1009)."]}),e.jsxs("li",{children:["Avoid ",e.jsx("code",{className:"text-amber-300 font-mono",children:"M = 2^p"}),": ",e.jsx("code",{className:"font-mono",children:"k % 16"})," ignores bits 4..31 completely!"]}),e.jsxs("li",{children:["Normalize negative C keys via ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"((k % M) + M) % M"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Knuth Multiplication Method"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Multiplies ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"k"})," by an irrational-like constant"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"A = (sqrt(5) - 1) / 2 ≈ 0.6180339887"}),", discards the integer part, and scales the fractional remainder by ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"M"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Table size ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"M"})," can safely be"," ",e.jsx("strong",{className:"text-emerald-300",children:"2^p"})," (ideal for dynamic array doubling)."]}),e.jsxs("li",{children:["Integer fast path: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(k * 2654435769u) >> (32 - p)"}),"."]}),e.jsx("li",{children:"Zero hardware division instructions — just one unsigned multiply and one right-shift."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," DJB2 String Hashing Algorithm"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Created by Daniel J. Bernstein, DJB2 starts at odd prime seed"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"5381"})," and iteratively folds every byte via"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"hash = hash * 33 + c"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Bit-shift trick: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"((hash << 5) + hash) + c"})," computes"," ",e.jsx("code",{className:"font-mono",children:"32*hash + hash + c"}),"."]}),e.jsx("li",{children:'Order-sensitive: earlier bytes scale by powers of 33, separating anagrams like "cat" and "act".'}),e.jsx("li",{children:"Non-cryptographic: ultra-fast for symbol tables, NOT meant for passwords or adversarial inputs without salting."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," C Memory & Unsigned Arithmetic Rules"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Correct hash math in C depends on strict integer promotion rules and contiguous heap bucket allocation with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"calloc"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Always use ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"uint32_t"})," / ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"uint64_t"}),": signed overflow is Undefined Behavior!"]}),e.jsxs("li",{children:["Cast ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(const unsigned char *)str"})," so bytes 128..255 do not sign-extend negative."]}),e.jsxs("li",{children:["Hash string contents, never the buffer's stack/heap address ",e.jsx("code",{className:"font-mono",children:"(uintptr_t)str"}),"."]})]})]})]})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-amber-500/30 rounded-2xl p-6 space-y-3",children:[e.jsxs("h2",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Corner Cases & Fault Traps"]}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2.5",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"M == 0 (SIGFPE):"})," Guard against"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"table_size == 0"})," before every"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"%"})," instruction."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"NULL String (SIGSEGV):"})," Return early if"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"str == NULL"})," before dereferencing"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"*p"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Negative Key %:"})," In C,"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"-17 % 11 == -6"}),"; indexing"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"buckets[-6]"})," corrupts memory."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:'Empty String "":'})," DJB2 executes 0 iterations and safely yields ",e.jsx("code",{className:"font-mono text-cyan-300",children:"5381 % M"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Heap Cleanup:"})," Pair"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"calloc"})," bucket diagnostics with"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"free(ptr); ptr = NULL;"}),"."]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h2",{className:"text-lg font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity & Method Comparison"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-3",children:"Method"}),e.jsx("th",{className:"py-2 pr-3",children:"Time"}),e.jsx("th",{className:"py-2 pr-3",children:"Aux Space"}),e.jsx("th",{className:"py-2 pr-3",children:"Best M"}),e.jsx("th",{className:"py-2",children:"Primary Key Type"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-3 text-cyan-300 font-semibold",children:"Division (k % M)"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-3 text-emerald-300",children:"Prime"}),e.jsx("td",{className:"py-2.5",children:"Fixed-width integer"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-3 text-emerald-300 font-semibold",children:"Knuth Mult (Float)"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-3 text-sky-300",children:"Any M"}),e.jsx("td",{className:"py-2.5",children:"Integer keys"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-3 text-emerald-300 font-semibold",children:"Knuth Mult (uint32)"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-3 text-amber-300",children:"2^p"}),e.jsx("td",{className:"py-2.5",children:"32-bit unsigned int"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-3 text-amber-300 font-semibold",children:"DJB2 String Hash"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(L)"}),e.jsx("td",{className:"py-2.5 pr-3",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-3 text-emerald-300",children:"Prime"}),e.jsx("td",{className:"py-2.5",children:"L-byte string / buffer"})]})]})]})}),e.jsxs("p",{className:"text-xs text-slate-400 pt-1",children:["Note: For strings of length ",e.jsx("code",{className:"font-mono text-cyan-300",children:"L"}),", hashing takes"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"O(L)"})," because every byte must be read at least once; for bounded short keys (e.g. usernames), this acts as practical ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1)"}),"."]})]})]})}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation: Division, Knuth & DJB2"]}),e.jsx(te,{code:xe,initialCode:xe,title:"hash_table_demo.c"})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(X,{questions:Me})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:Oe,title:"DSA Topic 0 Note: Hash Function Design (Division, Knuth Multiplication & DJB2)"})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Hash Function Design: Division, Multiplication & DJB2",note:"Always test your hash function with adversarial aligned inputs (multiples of 16 or 10) and negative integers before trusting a hash table in production C code."})})]})]})}const tt=Object.freeze(Object.defineProperty({__proto__:null,default:Ue},Symbol.toStringTag,{value:"Module"})),ze=[{id:1,question:"In a Separate Chaining hash table implemented in C, what is the exact type of the dynamic bucket array field inside struct HashTable?",options:["Node **buckets, representing a heap-allocated array of M head pointers (each of type Node *)","Node *buckets, representing a single contiguous array of inline Node structs","Node buckets[7], which prevents resizing at runtime","void *buckets, which stores raw integers directly without pointers"],answer:"Node **buckets, representing a heap-allocated array of M head pointers (each of type Node *)",explanation:"Each slot in the bucket array stores a head pointer (Node *) to the first collided node in that bucket's linked list. Dynamically allocating an array of M Node * pointers yields a pointer-to-pointer (Node **)."},{id:2,question:"Why is calloc(capacity, sizeof(Node *)) preferred over malloc(capacity * sizeof(Node *)) when creating the bucket array?",options:["calloc() zero-initializes every bucket pointer to NULL (0x0), preventing wild garbage pointer dereferences on the first insert or search","calloc() automatically allocates all linked list nodes in advance","calloc() prevents hash collisions by sorting keys inside RAM","calloc() allocates buckets on the CPU stack instead of the heap"],answer:"calloc() zero-initializes every bucket pointer to NULL (0x0), preventing wild garbage pointer dereferences on the first insert or search",explanation:"malloc() leaves indeterminate garbage bytes in the bucket array. If an empty bucket is checked with while (curr != NULL), a garbage pointer causes an immediate SIGSEGV. calloc() zeroes all bytes so every empty bucket begins safely as NULL."},{id:3,question:"On a 64-bit system (8-byte pointers, 4-byte ints), what is sizeof(struct Node) for struct Node { int key; int value; struct Node *next; }?",options:["16 bytes with 0 padding bytes, because key (4B) + value (4B) = 8B aligns the 8-byte next pointer naturally","24 bytes because every struct field is padded to 8 bytes","12 bytes because pointers are 4 bytes on 64-bit systems","32 bytes due to mandatory cache-line alignment"],answer:"16 bytes with 0 padding bytes, because key (4B) + value (4B) = 8B aligns the 8-byte next pointer naturally",explanation:"Ordering two 4-byte ints consecutively consumes offsets 0..7, leaving offset 8 cleanly aligned on an 8-byte boundary for struct Node *next (offsets 8..15). Total size is 16 bytes with zero wasted alignment padding."},{id:4,question:"If a programmer instead writes struct Node { int key; struct Node *next; int value; } on a 64-bit machine, what happens to memory consumption?",options:["The compiler inserts 4 bytes of padding after key and 4 bytes of tail padding after value, inflating each node from 16 bytes to 24 bytes","The compiler automatically reorders struct fields to save memory","The struct shrinks to 12 bytes","The program fails to compile with an alignment error"],answer:"The compiler inserts 4 bytes of padding after key and 4 bytes of tail padding after value, inflating each node from 16 bytes to 24 bytes",explanation:"C forbids compiler reordering of struct members. Putting an 8-byte pointer between two 4-byte ints forces 4B internal padding before next and 4B tail padding so arrays/allocations stay 8-byte aligned, wasting 8 bytes per node."},{id:5,question:"How does Separate Chaining differ from Open Addressing in terms of CPU cache locality?",options:["Separate Chaining suffers pointer-chasing cache misses across scattered heap-allocated Node blocks whenever a bucket chain has length > 1","Separate Chaining guarantees 100% L1 cache hits because all chain nodes sit in one contiguous array","Open Addressing uses more heap pointers per element than Separate Chaining","Both have identical memory layouts in physical RAM"],answer:"Separate Chaining suffers pointer-chasing cache misses across scattered heap-allocated Node blocks whenever a bucket chain has length > 1",explanation:"While the bucket array buckets[0..M-1] is contiguous, each malloc(sizeof(Node)) returns an independent heap chunk that may reside far apart in RAM, causing L1/L2 cache misses during chain traversal."},{id:6,question:"Suppose M = 7 and h(k) = k % 7. If keys 10, 17, 24, and 31 are inserted sequentially using O(1) head insertion, what is the resulting chain in Bucket[3]?",options:["Bucket[3] -> [31] -> [24] -> [17] -> [10] -> NULL","Bucket[3] -> [10] -> [17] -> [24] -> [31] -> NULL","Bucket[3] -> [10] -> [31] -> NULL (middle keys are overwritten)","Keys 17, 24, and 31 are placed in Buckets 4, 5, and 6 respectively"],answer:"Bucket[3] -> [31] -> [24] -> [17] -> [10] -> NULL",explanation:"10%7=3, 17%7=3, 24%7=3, 31%7=3. With head insertion (new_node->next = buckets[idx]; buckets[idx] = new_node;), each newly arriving key becomes the new head of Bucket[3] in O(1) time."},{id:7,question:"Why must ht_insert() still scan the target bucket's linked list even when using O(1) head insertion?",options:["To check whether the key already exists in that bucket so its value can be updated in-place instead of inserting a duplicate key","To count the total number of buckets in the entire hash table","To sort the linked list in ascending order after every insertion","To find the tail pointer because head insertion cannot link to NULL"],answer:"To check whether the key already exists in that bucket so its value can be updated in-place instead of inserting a duplicate key",explanation:"A dictionary/map must preserve key uniqueness. Scanning the bucket chain (which has average length alpha) ensures duplicate keys update the existing node rather than leaking stale duplicates behind the head."},{id:8,question:"When deleting the FIRST node (head) of Bucket[idx] in Separate Chaining, which pointer update is required?",options:["Update ht->buckets[idx] = curr->next before calling free(curr)","Set curr->next = NULL and leave ht->buckets[idx] untouched","Call free(ht->buckets) and reallocate the bucket array","Set prev->next = curr->next when prev is NULL"],answer:"Update ht->buckets[idx] = curr->next before calling free(curr)",explanation:"When deleting the head node (prev == NULL), there is no preceding Node struct; the bucket slot ht->buckets[idx] itself holds the head pointer and must be reassigned to curr->next prior to free(curr)."},{id:9,question:"Why does deleting a node in Separate Chaining NOT require tombstone markers (unlike Linear Probing)?",options:["Because each bucket's linked list is independent; relinking prev->next = curr->next (or updating buckets[idx]) cleanly removes the node without breaking any other key's lookup path","Because Separate Chaining forbids deleting keys once inserted","Because deleted keys are moved to Bucket[0]","Because Separate Chaining never experiences hash collisions"],answer:"Because each bucket's linked list is independent; relinking prev->next = curr->next (or updating buckets[idx]) cleanly removes the node without breaking any other key's lookup path",explanation:"In Open Addressing, keys share a single array and form probe chains across slots, so clearing a slot breaks downstream lookups. In Separate Chaining, relinking pointers removes the node immediately and frees its heap memory."},{id:10,question:"What happens if we swap the two pointer assignment lines during head insertion: ht->buckets[idx] = new_node; followed by new_node->next = ht->buckets[idx];?",options:["new_node->next points to new_node itself (a self-loop), and the entire existing chain in Bucket[idx] is permanently leaked","The insertion works identically in reverse order","The compiler automatically swaps the two statements back","The bucket pointer automatically becomes NULL"],answer:"new_node->next points to new_node itself (a self-loop), and the entire existing chain in Bucket[idx] is permanently leaked",explanation:"Overwriting ht->buckets[idx] before saving it into new_node->next loses the address of the old head and creates an infinite cycle (new_node->next == new_node), hanging future searches and leaking the old chain."},{id:11,question:"In C, why is `int idx = key % capacity;` dangerous when key can be negative (for example, key = -4, capacity = 7)?",options:["In C99/C11, (-4) % 7 evaluates to -4, causing an out-of-bounds negative array access ht->buckets[-4] and potential memory corruption or SIGSEGV","In C, negative modulo always returns 0","The % operator refuses to compile on signed int types","Negative keys automatically wrap around to capacity - 1"],answer:"In C99/C11, (-4) % 7 evaluates to -4, causing an out-of-bounds negative array access ht->buckets[-4] and potential memory corruption or SIGSEGV",explanation:"C truncates division toward zero, so the remainder keeps the dividend's sign. Indexing buckets[-4] reads memory before the heap array. Normalizing with `if (idx < 0) idx += capacity;` safely maps -4 into bucket 3."},{id:12,question:"What bug occurs inside ht_destroy() if a student writes `free(curr); curr = curr->next;`?",options:["Use-After-Free (Undefined Behavior): reading curr->next accesses heap memory already returned to the allocator","A compile-time syntax error in GCC","Automatic double-free protection by the C standard library","The loop terminates early without error"],answer:"Use-After-Free (Undefined Behavior): reading curr->next accesses heap memory already returned to the allocator",explanation:"Once free(curr) executes, the allocator may immediately overwrite the chunk's metadata/payload. You must cache `Node *next_node = curr->next;` before calling `free(curr);`."},{id:13,question:"What is the correct bottom-up deallocation order in ht_destroy(HashTable **ht_ref) to guarantee zero memory leaks and zero dangling pointers?",options:["Free every Node in every bucket chain, then free(ht->buckets), then free(ht), and finally set *ht_ref = NULL","free(ht) first, then free(ht->buckets), then loop over buckets[i] to free nodes","Only call free(ht->buckets) because the OS frees linked nodes automatically","Only call free(ht) and rely on Garbage Collection"],answer:"Free every Node in every bucket chain, then free(ht->buckets), then free(ht), and finally set *ht_ref = NULL",explanation:"Freeing the outer HashTable or buckets array first loses the pointers needed to reach and free the inner linked-list nodes (or triggers Use-After-Free when reading ht->capacity / ht->buckets[i]). Bottom-up cleanup avoids all leaks."},{id:14,question:"Why should ht_destroy() accept `HashTable **ht_ref` instead of `HashTable *ht`?",options:["Passing a pointer-to-pointer allows ht_destroy() to set the caller's pointer variable to NULL after freeing, preventing Use-After-Free bugs","Because C forbids passing single pointers to free()","Because HashTable * cannot be checked against NULL","To double the size of the bucket array during cleanup"],answer:"Passing a pointer-to-pointer allows ht_destroy() to set the caller's pointer variable to NULL after freeing, preventing Use-After-Free bugs",explanation:"In C, arguments are passed by value. Setting `ht = NULL` inside a function taking `HashTable *ht` only clears the local copy, leaving the caller's variable dangling. Using `HashTable **` neutralizes the caller's pointer directly."},{id:15,question:"What happens if ht_create() successfully allocates `ht` with malloc(), but the subsequent `calloc()` for `ht->buckets` returns NULL?",options:["ht_create() must call free(ht) before returning NULL, otherwise the HashTable struct itself leaks on the out-of-memory error path","ht_create() can still return ht safely with buckets == NULL","The OS automatically frees ht when calloc fails","The C compiler converts calloc into a stack array"],answer:"ht_create() must call free(ht) before returning NULL, otherwise the HashTable struct itself leaks on the out-of-memory error path",explanation:"Partial allocation failures are a classic source of leaks in systems code. Every constructor performing multiple allocations must unwind earlier allocations if a later allocation fails."},{id:16,question:"In Separate Chaining with n elements and M buckets, what is the load factor alpha (α), and can α exceed 1.0?",options:["α = n / M, and yes, α can exceed 1.0 because each bucket's linked list grows dynamically beyond 1 element","α = M / n, and α is always strictly less than 1.0","α = n - M, and insertion fails once n equals M","α = n * M, representing total bytes allocated"],answer:"α = n / M, and yes, α can exceed 1.0 because each bucket's linked list grows dynamically beyond 1 element",explanation:"Unlike Open Addressing (where alpha <= 1.0 because each slot holds at most one item), Separate Chaining places collided items in linked lists, allowing n > M and alpha > 1.0 (though performance degrades linearly with alpha)."},{id:17,question:"Under the Simple Uniform Hashing Assumption (SUHA), what is the expected average-case time complexity of search, insert, and delete in Separate Chaining?",options:["O(1 + alpha), which simplifies to O(1) when the number of buckets M scales proportionally to n (alpha = O(1))","O(log n) for search and O(n) for insert","Always O(n) regardless of bucket count M","O(M * n) for every operation"],answer:"O(1 + alpha), which simplifies to O(1) when the number of buckets M scales proportionally to n (alpha = O(1))",explanation:"Computing the hash takes O(1) and the expected length of each bucket chain is alpha = n / M. Checking the chain therefore takes Theta(1 + alpha) expected time, which is O(1) when alpha is bounded by a constant."},{id:18,question:"What is the worst-case time complexity of searching or deleting a key in a Separate Chaining hash table of n elements?",options:["O(n), occurring if all n keys collide into the exact same bucket forming a single linked list of length n","O(1), because hash tables never degrade below constant time","O(log n), because chains are balanced binary trees by default","O(n^2) for a single search operation"],answer:"O(n), occurring if all n keys collide into the exact same bucket forming a single linked list of length n",explanation:"If a poor hash function or adversarial input maps all n keys to the same bucket index (e.g., all multiples of 7 with M = 7), the hash table degenerates into a single unsorted linked list requiring O(n) traversal."},{id:19,question:"What is the total auxiliary space complexity of a Separate Chaining hash table storing n key-value pairs across M buckets?",options:["O(M + n), because it stores M bucket pointers plus n heap-allocated linked-list nodes","O(1), regardless of n and M","O(n^2), because every node points to every other node","O(M log n) due to bucket tree metadata"],answer:"O(M + n), because it stores M bucket pointers plus n heap-allocated linked-list nodes",explanation:"Memory usage equals M * sizeof(Node *) bytes for the bucket array plus n * sizeof(Node) bytes for the active nodes (ignoring allocator header overhead), giving O(M + n) space complexity."},{id:20,question:"If you insert n keys into a Separate Chaining table with M = 7 without rehashing and n grows to 7,000, what happens to lookup latency?",options:["Average chain length becomes alpha = 1000, so lookups traverse ~500-1000 scattered heap nodes on average, degrading from O(1) toward O(n)","The table rejects insertions after the 7th key","Lookup speed stays identical at 1 CPU cycle","The C runtime automatically doubles M to 14,000"],answer:"Average chain length becomes alpha = 1000, so lookups traverse ~500-1000 scattered heap nodes on average, degrading from O(1) toward O(n)",explanation:"Without periodic rehashing to increase M as n grows, alpha = n / M increases linearly. Every lookup pays both linear list traversal and repeated pointer-chasing cache misses."},{id:21,question:"Why is choosing a prime bucket count such as M = 7, 13, or 101 strongly recommended with division hashing h(k) = k % M?",options:["A prime M has no shared factors with common key strides (like multiples of 2, 4, or 10), preventing keys from clustering into a small subset of buckets","Prime numbers make the % CPU instruction execute 10x faster than powers of 2","C's calloc() only accepts prime numbers","Prime capacities guarantee zero collisions for any input set"],answer:"A prime M has no shared factors with common key strides (like multiples of 2, 4, or 10), preventing keys from clustering into a small subset of buckets",explanation:"If M = 8 and all memory-aligned keys are multiples of 4, then k % 8 can only ever produce 0 or 4, leaving 6 buckets permanently empty. A prime M distributes patterned keys across all buckets."},{id:22,question:"When storing string keys (`char *key`) inside a Separate Chaining `Node` in C, what additional cleanup step is mandatory inside both `ht_delete()` and `ht_destroy()`?",options:["Call free(curr->key) before calling free(curr), assuming each node owns a heap-duplicated copy of its string key","Cast curr->key to (int) and ignore it","Only free(curr) because C automatically frees nested char * pointers","Overwrite curr->key[0] with '\\0' without freeing"],answer:"Call free(curr->key) before calling free(curr), assuming each node owns a heap-duplicated copy of its string key",explanation:"C does not cascade free() to nested heap pointers. If each Node owns a malloc'd string buffer for its key, failing to free(curr->key) prior to free(curr) leaks the string buffer on every deletion and teardown."},{id:23,question:"How do production runtimes like Java's HashMap (Java 8+) mitigate worst-case O(n) collision chains in Separate Chaining?",options:["Once a single bucket's chain length reaches a threshold (e.g., 8 nodes), the bucket converts its linked list into a balanced Red-Black Tree, bounding worst-case bucket lookup to O(log n)","They drop any new key once a bucket reaches 8 items","They switch the entire table to Linear Probing at runtime","They allocate a separate thread for every bucket"],answer:"Once a single bucket's chain length reaches a threshold (e.g., 8 nodes), the bucket converts its linked list into a balanced Red-Black Tree, bounding worst-case bucket lookup to O(log n)",explanation:"Treeifying overly long collision chains prevents HashDoS (hash flooding) attacks from degrading lookups to O(n), while keeping normal short buckets lightweight as simple linked lists."},{id:24,question:"In Separate Chaining, when is it strictly safer than Open Addressing in real-world C systems?",options:["When deletion frequency is high, key sizes are large or variable, or load factor α may temporarily exceed 0.8-1.0 without immediate resizing","When total memory is so tight that even one 8-byte pointer per node cannot be spared","When keys are guaranteed to be dense consecutive integers 0..N-1","When heap allocation (malloc/free) is completely unavailable in the environment"],answer:"When deletion frequency is high, key sizes are large or variable, or load factor α may temporarily exceed 0.8-1.0 without immediate resizing",explanation:"Separate Chaining handles heavy deletions without tombstone accumulation, tolerates alpha > 1 gracefully without full-table overflow, and keeps bucket headers compact."},{id:25,question:"Why does GCC's `malloc(sizeof(*new_node))` idiom reduce maintenance bugs in C hash table implementations?",options:["sizeof(*new_node) automatically tracks the pointed-to struct type even if the variable type changes, avoiding under-allocation from writing sizeof(new_node) (which is only 8 bytes)","sizeof(*new_node) forces malloc to return zero-initialized memory","sizeof(*new_node) eliminates the need for checking if malloc returned NULL","sizeof(*new_node) doubles the allocated buffer size as a safety margin"],answer:"sizeof(*new_node) automatically tracks the pointed-to struct type even if the variable type changes, avoiding under-allocation from writing sizeof(new_node) (which is only 8 bytes)",explanation:"Writing `malloc(sizeof(ptr))` allocates only 8 bytes (pointer size) instead of 16 bytes (Node size), triggering heap buffer overflow on `ptr->next = ...`. `sizeof(*ptr)` always matches the exact struct size."}],Re=`================================================================================\r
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
`,ge=`/*\r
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
`,G=7,Q=l=>{const a=l%G;return a<0?a+G:a},ye=()=>{const l=Array.from({length:G},()=>[]);return l[3]=[{key:10,value:100,addr:"0x7a10"},{key:17,value:200,addr:"0x7a30"}],l[0]=[{key:7,value:70,addr:"0x7a50"}],l[5]=[{key:5,value:50,addr:"0x7a70"}],l};function He(){const l=u.useRef([]),[a,x]=u.useState(ye),[o,M]=u.useState("24"),[S,E]=u.useState("240"),[g,k]=u.useState("append"),[O,j]=u.useState(31376),[D,N]=u.useState(3),[f,y]=u.useState(17),[A,b]=u.useState("info"),[z,I]=u.useState("Table initialized with M = 7 buckets via calloc(7, sizeof(Node *)). Keys 10 and 17 collide in Bucket[3]."),[B,R]=u.useState("use_after_free");u.useEffect(()=>{const r=new IntersectionObserver(c=>{c.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(c=>{c&&r.observe(c)}),()=>r.disconnect()},[]);const _=r=>{r&&!l.current.includes(r)&&l.current.push(r)},H=u.useMemo(()=>{const r=a.map(F=>F.length),c=r.reduce((F,$)=>F+$,0),p=Math.max(...r,0),m=c/G,C=r.filter(F=>F===0).length,P=G*8+c*16;return{lengths:r,totalItems:c,maxChain:p,loadFactor:m,emptyBuckets:C,heapBytes:P}},[a]),d=parseInt(o,10),T=Number.isNaN(d)?null:Q(d),L=()=>{const r=`0x${O.toString(16)}`;return j(c=>c+32),r},s=()=>{const r=parseInt(o,10);if(Number.isNaN(r)){b("miss"),I("Enter a valid integer key before inserting.");return}const c=S.trim()!==""&&!Number.isNaN(parseInt(S,10))?parseInt(S,10):r*10,p=Q(r),m=a[p],C=m.findIndex(W=>W.key===r);if(C!==-1){const W=a.map((K,Ce)=>Ce===p?K.map(re=>re.key===r?{...re,value:c}:re):K);x(W),N(p),y(r),b("insert"),I(`h(${r}) = ${p}. Key ${r} already existed at node[${C}] in Bucket[${p}] — updated value to ${c} in-place (no duplicate node).`);return}const P=L(),F={key:r,value:c,addr:P},$=m.length>0,Y=a.map((W,K)=>K!==p?W:g==="append"?[...W,F]:[F,...W]);x(Y),N(p),y(r),b("insert"),I($?`COLLISION at Bucket[${p}] (h(${r}) = ${p}): malloc(16B) at ${P}. ${g==="append"?`Appended [${r}:${c}] to tail`:`Prepended [${r}:${c}] as new head (O(1) C idiom)`}. Chain length is now ${m.length+1}.`:`INSERT into empty Bucket[${p}] (h(${r}) = ${p}): malloc(16B) at ${P}, buckets[${p}] now points to [${r}:${c}].`)},h=()=>{const r=parseInt(o,10);if(Number.isNaN(r)){b("miss"),I("Enter a valid integer key to search.");return}const c=Q(r),p=a[c],m=p.findIndex(C=>C.key===r);if(N(c),m!==-1){const C=p[m];y(r),b("hit"),I(`SEARCH HIT in Bucket[${c}] after ${m+1} pointer hop(s): Key ${C.key} -> Value ${C.value} at heap address ${C.addr}.`)}else y(null),b("miss"),I(`SEARCH MISS in Bucket[${c}]: Traversed ${p.length} node(s) until NULL sentinel. Key ${r} is not in the table.`)},w=()=>{const r=parseInt(o,10);if(Number.isNaN(r)){b("miss"),I("Enter a valid integer key to delete.");return}const c=Q(r),p=a[c],m=p.findIndex($=>$.key===r);if(N(c),m===-1){y(null),b("miss"),I(`DELETE MISS: Key ${r} was not found in Bucket[${c}] (checked ${p.length} node(s)). No memory freed.`);return}const C=p[m],P=a.map(($,Y)=>Y===c?$.filter(W=>W.key!==r):$);x(P),y(null),b("delete");const F=m===0?`Updated buckets[${c}] = ${p.length>1?p[1].addr:"NULL"} (head bypass)`:`Updated prev->next = ${m+1<p.length?p[m+1].addr:"NULL"} (mid/tail bypass)`;I(`DELETE & free(${C.addr}): Removed [${C.key}:${C.value}] from Bucket[${c}]. ${F}. No tombstone needed!`)},t=()=>{const r=[10,17,24,31];let c=31488;const p=r.map(C=>{const P={key:C,value:C*10,addr:`0x${c.toString(16)}`};return c+=32,P}),m=Array.from({length:G},()=>[]);m[3]=g==="append"?p:[...p].reverse(),m[0]=[{key:14,value:140,addr:`0x${c.toString(16)}`}],m[5]=[{key:19,value:190,addr:`0x${(c+32).toString(16)}`}],x(m),j(c+64),N(3),y(31),b("insert"),I("Loaded collision chain in Bucket[3]: keys 10, 17, 24, 31 all satisfy key % 7 == 3 (chain length = 4).")},n=()=>{M("-4"),E("999");const r=Q(-4),c=L();if(!a[r].some(m=>m.key===-4)){const m={key:-4,value:999,addr:c};x(C=>C.map((P,F)=>F===r?g==="append"?[...P,m]:[m,...P]:P))}N(r),y(-4),b("insert"),I("Negative-safe hash: (-4) % 7 = -4 in C, normalized via (-4 + 7) = 3. Safely routed key -4 to Bucket[3] without negative index crash!")},i=()=>{const r=H.totalItems;x(Array.from({length:G},()=>[])),N(null),y(null),b("delete"),I(`ht_destroy(&table): Freed ${r} linked-list node(s) across 7 buckets, reset all buckets[i] = NULL.`)},v=()=>{x(ye()),M("24"),E("240"),j(31376),N(3),y(17),b("info"),I("Reset to starter table (M = 7, n = 4). Try inserting 24 or 31 to watch Bucket[3] grow.")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🔗"}),e.jsx("span",{children:"DSA Segment 2 · Module 002_003 · Topic 1"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Separate Chaining Mechanics: Dynamic bucket array, linked list collision chaining, and memory cleanup"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"When two keys hash to the same index, Separate Chaining hangs a dynamic singly linked list off each bucket pointer—allowing unlimited collisions without full-table overflow, tombstone clutter, or wasted stack arrays."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-201"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Analogy & Classroom Lab Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Debugging Session"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-amber-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"📬"})," Plain-English Analogy: The 7-Slot Post Office Rack with Hanging Clipboards"]}),e.jsxs("p",{children:["Picture a post office sorting rack with"," ",e.jsx("strong",{className:"text-cyan-300",children:"7 numbered hooks (Buckets 0 to 6)"}),". Each hook does not hold a single letter directly—instead, it holds a"," ",e.jsx("strong",{className:"text-emerald-300",children:"clip"})," (a"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"Node *"})," pointer) that starts empty (",e.jsx("code",{className:"font-mono text-rose-300",children:"NULL"}),")."]}),e.jsxs("p",{children:["Suppose letters ",e.jsx("code",{className:"font-mono text-amber-300",children:"10"}),","," ",e.jsx("code",{className:"font-mono text-amber-300",children:"17"}),", and"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"24"})," all belong on Hook"," ",e.jsx("strong",{className:"text-cyan-300",children:"3"})," because"," ",e.jsx("code",{className:"font-mono text-slate-200",children:"key % 7 == 3"}),". Instead of shoving letter 17 into Hook 4 (which would steal someone else's slot), we"," ",e.jsx("strong",{className:"text-sky-300",children:"chain"})," letter 17 and letter 24 onto a vertical string hanging right beneath Hook 3. Every hook can grow its own private chain independently—and removing a letter just unclips one link without disturbing any other hook!"]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, my program crashes with SIGSEGV on the very first search! I wrote'," ",e.jsx("code",{className:"font-mono text-rose-300",children:"ht->buckets = malloc(M * sizeof(Node *));"})," ","and checked ",e.jsx("code",{className:"font-mono",children:"while (curr != NULL)"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Aha! ',e.jsx("code",{className:"font-mono text-rose-300",children:"malloc()"})," hands you raw heap bytes full of leftover garbage. Those empty buckets do NOT contain ",e.jsx("code",{className:"font-mono",children:"NULL"}),"—they hold random non-zero addresses, so ",e.jsx("code",{className:"font-mono",children:"curr != NULL"})," passes and dereferences garbage! Always allocate the bucket array with"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"calloc(M, sizeof(*ht->buckets))"})," ","so every bucket starts cleanly at ",e.jsx("code",{className:"font-mono",children:"0x0"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"Sir, I fixed ',e.jsx("code",{className:"font-mono",children:"calloc"}),", yet inserting a second key into Bucket[3] made ",e.jsx("code",{className:"font-mono",children:"ht_search()"})," ","spin forever! Look at my two lines:"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"ht->buckets[idx] = node; node->next = ht->buckets[idx];"}),'"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Classic pointer-order trap, Tuhina! By overwriting'," ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"})," first,"," ",e.jsx("code",{className:"font-mono",children:"node->next"})," ended up pointing to"," ",e.jsx("code",{className:"font-mono",children:"node"})," itself—an infinite self-loop while leaking the old chain! Always link"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"node->next = ht->buckets[idx]"})," ","BEFORE updating ",e.jsx("code",{className:"font-mono",children:"ht->buckets[idx] = node"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"What about negative keys like ',e.jsx("code",{className:"font-mono",children:"-4"}),"? In C, ",e.jsx("code",{className:"font-mono",children:"-4 % 7"})," equals"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"-4"}),", which reads"," ",e.jsx("code",{className:"font-mono",children:"buckets[-4]"}),' before the array!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Spot on, Abhronila! Always normalize with'," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"if (idx < 0) idx += capacity;"})," ","so ",e.jsx("code",{className:"font-mono",children:"-4"}),' lands safely in Bucket[3]. And Debangshu, how do we tear down the table without leaks?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsxs("em",{children:['"Bottom-up! Walk each bucket, cache'," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"Node *next = curr->next"})," ","before ",e.jsx("code",{className:"font-mono",children:"free(curr)"})," so we avoid Use-After-Free, then ",e.jsx("code",{className:"font-mono",children:"free(ht->buckets)"}),", then ",e.jsx("code",{className:"font-mono",children:"free(ht)"}),", and pass"," ",e.jsx("code",{className:"font-mono",children:"HashTable **"})," so we set the caller's pointer to ",e.jsx("code",{className:"font-mono",children:"NULL"}),'."']})]})]})]})]})]})}),e.jsx("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Separate Chaining Bucket Visualizer (M = 7 Buckets)"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Hash Function: h(key) = ((key % 7) + 7) % 7 · Live Collision Chaining & Chain-Length Inspector"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Items (n): ",e.jsx("strong",{className:"text-white",children:H.totalItems})]}),e.jsxs("div",{className:`px-3 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${H.loadFactor>1?"border-amber-500/60 text-amber-300":H.loadFactor>.75?"border-sky-500/60 text-sky-300":"border-emerald-500/50 text-emerald-300"}`,children:["Load Factor α = n/7:"," ",e.jsx("strong",{className:"text-white",children:H.loadFactor.toFixed(2)})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Max Chain: ",e.jsx("strong",{className:"text-white",children:H.maxChain})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Heap (64-bit): ",e.jsxs("strong",{className:"text-white",children:[H.heapBytes,"B"]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("label",{htmlFor:"sc-key-input",className:"text-xs font-mono text-slate-400",children:"Key:"}),e.jsx("input",{id:"sc-key-input",type:"number",value:o,onChange:r=>M(r.target.value),placeholder:"e.g. 24",className:"bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-cyan-300 focus:outline-none focus:border-cyan-400 font-mono w-24"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("label",{htmlFor:"sc-val-input",className:"text-xs font-mono text-slate-400",children:"Value:"}),e.jsx("input",{id:"sc-val-input",type:"number",value:S,onChange:r=>E(r.target.value),placeholder:"auto",className:"bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-sky-300 focus:outline-none focus:border-sky-400 font-mono w-24"})]}),T!==null&&e.jsxs("div",{className:"px-2.5 py-1 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-xs font-mono text-cyan-300",children:["h(",d,") → Bucket[",T,"]"]}),e.jsxs("div",{className:"ml-auto flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs font-mono",children:[e.jsx("button",{type:"button",onClick:()=>k("append"),className:`px-2.5 py-1 rounded-md transition-all ${g==="append"?"bg-cyan-500 text-slate-950 font-bold":"text-slate-400 hover:text-white"}`,children:"Append Tail"}),e.jsx("button",{type:"button",onClick:()=>k("prepend"),className:`px-2.5 py-1 rounded-md transition-all ${g==="prepend"?"bg-emerald-500 text-slate-950 font-bold":"text-slate-400 hover:text-white"}`,children:"Prepend Head O(1)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("button",{type:"button",onClick:s,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert / Update Key"]}),e.jsxs("button",{type:"button",onClick:h,className:"px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-sky-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Search Key"]}),e.jsxs("button",{type:"button",onClick:w,className:"px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-700/70 font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5",children:[e.jsx("span",{children:"🗑️"})," Delete & free()"]}),e.jsx("span",{className:"h-5 w-px bg-slate-800 mx-1 hidden sm:inline-block"}),e.jsx("button",{type:"button",onClick:t,className:"px-3 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/70 text-amber-300 border border-amber-700/50 text-xs font-mono transition-all",children:"⚡ Collide Bucket[3] (10,17,24,31)"}),e.jsx("button",{type:"button",onClick:n,className:"px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-mono transition-all",children:"➖ Test Negative Key (-4)"}),e.jsx("button",{type:"button",onClick:i,className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 text-xs font-mono transition-all",children:"🧹 ht_destroy()"}),e.jsx("button",{type:"button",onClick:v,className:"px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs font-mono transition-all",children:"Reset"})]})]}),e.jsxs("div",{className:"space-y-2.5",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400 uppercase tracking-wider px-1",children:[e.jsx("span",{children:"Dynamic Bucket Array: Node *buckets[0..6]"}),e.jsx("span",{children:"Linked List Collision Chains (Heap Nodes)"})]}),e.jsx("div",{className:"space-y-2",children:a.map((r,c)=>{const p=D===c,m=r.length,C=m===0?"bg-slate-900 border-slate-800 text-slate-500":m===1?"bg-emerald-950/70 border-emerald-700/50 text-emerald-300":m===2?"bg-sky-950/70 border-sky-700/50 text-sky-300":"bg-amber-950/80 border-amber-600/60 text-amber-300";return e.jsxs("div",{className:`flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${p?"bg-slate-950 border-cyan-500/70 shadow-lg shadow-cyan-950/40":"bg-slate-950/70 border-slate-800/80 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between sm:justify-start gap-2.5 min-w-[205px] shrink-0",children:[e.jsxs("div",{className:`px-3 py-2 rounded-lg border font-mono text-xs flex items-center gap-2 ${p?"bg-cyan-950/80 border-cyan-400 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{className:"font-bold",children:["buckets[",c,"]"]}),e.jsx("span",{className:"text-[10px] text-slate-400",children:r.length>0?r[0].addr:"0x0"})]}),e.jsxs("span",{className:`px-2 py-1 rounded-md border font-mono text-[11px] font-semibold ${C}`,children:["len=",m]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 flex-1",children:[e.jsx("span",{className:"text-cyan-500 font-bold select-none",children:"→"}),r.map((P,F)=>{const $=p&&f===P.key,Y=$&&A==="hit"?"border-emerald-400 bg-emerald-950/60 ring-2 ring-emerald-400/50 scale-[1.03]":$&&A==="insert"?"border-cyan-400 bg-cyan-950/70 ring-2 ring-cyan-400/50 scale-[1.03]":"border-slate-700 bg-slate-900 hover:border-slate-600";return e.jsxs(pe.Fragment,{children:[e.jsxs("div",{className:`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-200 ${Y}`,children:[e.jsxs("div",{className:"flex flex-col font-mono leading-tight",children:[e.jsxs("span",{className:"text-[9px] text-slate-400",children:[P.addr," · node[",F,"]"]}),e.jsxs("span",{className:"text-xs sm:text-sm font-bold text-white",children:["key:"," ",e.jsx("span",{className:"text-cyan-300",children:P.key}),e.jsx("span",{className:"text-slate-500 mx-1",children:"|"}),"val:"," ",e.jsx("span",{className:"text-emerald-300",children:P.value})]})]}),e.jsxs("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-sky-300",children:["next:"," ",F+1<r.length?r[F+1].addr:"NULL"]})]}),e.jsx("span",{className:"text-cyan-500/80 font-bold select-none",children:"→"})]},`${c}-${P.key}`)}),e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-rose-400 font-semibold",children:"NULL"})]})]},c)})})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsx("span",{className:"text-slate-300 font-semibold",children:"📊 Bucket Chain-Length Inspector (Distribution Balance)"}),e.jsxs("span",{className:"text-slate-400",children:["Empty Buckets: ",e.jsxs("strong",{className:"text-white",children:[H.emptyBuckets,"/7"]})," · Target α ≤ 0.75 before rehashing"]})]}),e.jsx("div",{className:"grid grid-cols-7 gap-2 pt-1",children:H.lengths.map((r,c)=>e.jsxs("div",{className:"flex flex-col items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-lg p-2",children:[e.jsx("div",{className:"w-full h-14 flex items-end justify-center",children:e.jsx("div",{className:`w-full max-w-[28px] rounded-t transition-all duration-300 ${r===0?"bg-slate-800 h-1":r===1?"bg-emerald-500/80":r===2?"bg-sky-500/80":"bg-amber-500/90"}`,style:{height:r===0?"4px":`${Math.min(100,Math.round(r/Math.max(H.maxChain,4)*100))}%`}})}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-300 font-bold",children:["[",c,"]: ",r]})]},c))})]}),e.jsxs("div",{className:`border rounded-xl p-3.5 font-mono text-xs flex items-center gap-2.5 ${A==="miss"?"bg-rose-950/30 border-rose-800/60 text-rose-300":A==="delete"?"bg-amber-950/30 border-amber-800/60 text-amber-300":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{className:"text-base",children:"💻"}),e.jsx("span",{className:"leading-relaxed",children:z})]})]})}),e.jsxs("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Under the Hood: C Memory Architecture & Pointer Mechanics"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Dynamic Bucket Array & Struct Padding"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("code",{className:"font-mono text-cyan-300",children:"HashTable"})," stores a heap pointer"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"Node **buckets"})," allocated via"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"calloc(M, sizeof(*ht->buckets))"}),". Every slot holds an 8-byte pointer (64-bit) initialized to"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"NULL"}),", so empty buckets cost only 1 pointer instead of a full struct."]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"struct Node { int key; int value; struct Node *next; };"}),e.jsx("div",{children:"Offset 0..3 (4B): key | Offset 4..7 (4B): value"}),e.jsx("div",{children:"Offset 8..15 (8B): next → Total 16B on 64-bit (0B padding!)"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Collision Chaining & Duplicate Guard"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Before allocating a new node, ",e.jsx("code",{className:"font-mono",children:"ht_insert()"})," walks"," ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"})," to check whether"," ",e.jsx("code",{className:"font-mono",children:"key"})," already exists. If found, it updates"," ",e.jsx("code",{className:"font-mono",children:"curr->value"})," in-place. Otherwise it allocates"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"malloc(sizeof(*new_node))"})," and prepends at head in ",e.jsx("code",{className:"font-mono",children:"O(1)"})," pointer steps."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Line 1: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"new_node->next = ht->buckets[idx];"})]}),e.jsxs("li",{children:["Line 2: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"ht->buckets[idx] = new_node;"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Tombstone-Free Deletion & Unlinking"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Unlike Open Addressing (which relies on Tombstone markers to avoid breaking linear probe chains), Separate Chaining unlinks and frees the target node immediately because each bucket's chain is self-contained."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Head node (",e.jsx("code",{className:"font-mono",children:"prev == NULL"}),"):"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"ht->buckets[idx] = curr->next"})]}),e.jsxs("li",{children:["Middle or tail (",e.jsx("code",{className:"font-mono",children:"prev != NULL"}),"):"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"prev->next = curr->next"})]}),e.jsxs("li",{children:["Reclaim memory immediately via ",e.jsx("code",{className:"font-mono",children:"free(curr)"})," and decrement"," ",e.jsx("code",{className:"font-mono",children:"ht->count"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Deterministic Bottom-Up Cleanup"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["C has no garbage collector. Calling ",e.jsx("code",{className:"font-mono",children:"free(ht)"})," ","alone leaks the bucket array and every chained ",e.jsx("code",{className:"font-mono",children:"Node"}),". Always destroy from the innermost heap allocations outward, passing"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"HashTable **ht_ref"})," so the caller's pointer is set to ",e.jsx("code",{className:"font-mono",children:"NULL"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Step 1: Free every node in every bucket (saving ",e.jsx("code",{className:"font-mono",children:"curr->next"})," first)."]}),e.jsxs("li",{children:["Step 2: ",e.jsx("code",{className:"font-mono",children:"free(ht->buckets)"}),", then ",e.jsx("code",{className:"font-mono",children:"free(ht)"}),"."]}),e.jsxs("li",{children:["Step 3: ",e.jsx("code",{className:"font-mono",children:"*ht_ref = NULL"})," to block Use-After-Free."]})]})]})]})]}),e.jsxs("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-5",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Corner Cases & 5 Classic Separate Chaining Bugs in C"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:"Inspect the exact code patterns that trigger SIGSEGV, infinite loops, and Valgrind leaks"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"use_after_free",label:"1. Use-After-Free in Destroy"},{id:"self_loop",label:"2. Swapped Head Insert"},{id:"negative_mod",label:"3. Negative Key Modulo"},{id:"malloc_buckets",label:"4. Uninitialized Buckets"},{id:"partial_oom",label:"5. Partial OOM Leak"}].map(r=>e.jsx("button",{type:"button",onClick:()=>R(r.id),className:`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${B===r.id?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-950":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:r.label},r.id))}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[B==="use_after_free"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 1: Reading ",e.jsx("code",{className:"font-mono",children:"curr->next"})," After"," ",e.jsx("code",{className:"font-mono",children:"free(curr)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Use-After-Free"}),e.jsx("p",{className:"text-slate-400",children:"while (curr != NULL) {"}),e.jsx("p",{className:"pl-4 text-rose-400",children:"free(curr);"}),e.jsx("p",{className:"pl-4 text-rose-400",children:"curr = curr->next; // Reads freed memory!"}),e.jsx("p",{className:"text-slate-400",children:"}"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Cache Next Pointer First"}),e.jsx("p",{className:"text-slate-400",children:"while (curr != NULL) {"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"Node *next = curr->next;"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"free(curr);"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"curr = next;"}),e.jsx("p",{className:"text-slate-400",children:"}"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Once ",e.jsx("code",{className:"font-mono text-rose-300",children:"free(curr)"})," runs, the heap allocator may immediately overwrite the chunk's first bytes with free-list metadata. Caching ",e.jsx("code",{className:"font-mono text-emerald-300",children:"curr->next"})," ","before freeing guarantees deterministic traversal."]})]}),B==="self_loop"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-rose-400",children:"Trap 2: Reversed Pointer Assignment During Head Insertion"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Self-Loop & Chain Leak"}),e.jsx("p",{className:"text-rose-400",children:"ht->buckets[idx] = new_node;"}),e.jsx("p",{className:"text-rose-400",children:"new_node->next = ht->buckets[idx];"}),e.jsx("p",{className:"text-slate-500",children:"// new_node->next == new_node forever!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Link Before Reassigning Head"}),e.jsx("p",{className:"text-emerald-400",children:"new_node->next = ht->buckets[idx];"}),e.jsx("p",{className:"text-emerald-400",children:"ht->buckets[idx] = new_node;"}),e.jsx("p",{className:"text-slate-500",children:"// Old chain safely preserved downstream"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Overwriting ",e.jsx("code",{className:"font-mono",children:"buckets[idx]"})," first drops the only pointer to the existing chain (memory leak) and wires"," ",e.jsx("code",{className:"font-mono",children:"new_node"})," to itself (infinite loop on search)."]})]}),B==="negative_mod"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 3: Negative Array Index from Signed ",e.jsx("code",{className:"font-mono",children:"key % M"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Out-of-Bounds Negative Index"}),e.jsx("p",{className:"text-rose-400",children:"int idx = key % capacity;"}),e.jsx("p",{className:"text-slate-500",children:"// For key = -4, idx == -4 -> buckets[-4]!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Normalize Remainder"}),e.jsx("p",{className:"text-emerald-400",children:"int idx = key % capacity;"}),e.jsx("p",{className:"text-emerald-400",children:"if (idx < 0) idx += capacity;"}),e.jsx("p",{className:"text-slate-500",children:"// -4 + 7 == 3 -> valid index [0..6]"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In C99/C11, integer division truncates toward zero, so"," ",e.jsx("code",{className:"font-mono",children:"%"})," preserves the dividend's negative sign. Adding ",e.jsx("code",{className:"font-mono",children:"capacity"})," when"," ",e.jsx("code",{className:"font-mono",children:"idx < 0"})," keeps every bucket index within"," ",e.jsx("code",{className:"font-mono",children:"[0, capacity - 1]"}),"."]})]}),B==="malloc_buckets"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 4: Allocating Bucket Pointers with ",e.jsx("code",{className:"font-mono",children:"malloc()"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Uninitialized Wild Pointers"}),e.jsx("p",{className:"text-rose-400",children:"ht->buckets = malloc(M * sizeof(Node *));"}),e.jsx("p",{className:"text-slate-500",children:"// Empty slots hold garbage addresses!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Zero-Initialize with calloc()"}),e.jsx("p",{className:"text-emerald-400",children:"ht->buckets = calloc(M, sizeof(*ht->buckets));"}),e.jsx("p",{className:"text-slate-500",children:"// Every bucket head is guaranteed NULL (0x0)"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["An uninitialized bucket pointer looks non-NULL to"," ",e.jsx("code",{className:"font-mono",children:"while (curr != NULL)"}),", immediately dereferencing garbage memory and crashing with ",e.jsx("code",{className:"font-mono",children:"SIGSEGV"}),"."]})]}),B==="partial_oom"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400",children:["Trap 5: Leaking ",e.jsx("code",{className:"font-mono",children:"ht"})," When"," ",e.jsx("code",{className:"font-mono",children:"calloc(buckets)"})," Fails"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"// BUGGY: Leaks HashTable Header on OOM"}),e.jsx("p",{className:"text-slate-400",children:"HashTable *ht = malloc(sizeof(*ht));"}),e.jsx("p",{className:"text-slate-400",children:"ht->buckets = calloc(M, sizeof(*ht->buckets));"}),e.jsx("p",{className:"text-rose-400",children:"if (!ht->buckets) return NULL; // ht leaked!"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"// SAFE FIX: Unwind Prior Allocation"}),e.jsx("p",{className:"text-slate-400",children:"if (!ht->buckets) {"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"free(ht);"}),e.jsx("p",{className:"pl-4 text-emerald-400",children:"return NULL;"}),e.jsx("p",{className:"text-slate-400",children:"}"})]})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Whenever a constructor performs two sequential heap allocations, failure in the second allocation must free the first allocation before returning"," ",e.jsx("code",{className:"font-mono",children:"NULL"}),"."]})]})]})]}),e.jsxs("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-5",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📈"})," Asymptotic Complexity & Load Factor Summary"]}),e.jsx("div",{className:"overflow-x-auto bg-slate-900/80 border border-slate-800 rounded-2xl",children:e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 bg-slate-950/70 text-cyan-300 font-mono",children:[e.jsx("th",{className:"p-4",children:"Operation"}),e.jsx("th",{className:"p-4",children:"Average Case (SUHA)"}),e.jsx("th",{className:"p-4",children:"Worst Case (All Collide)"}),e.jsx("th",{className:"p-4",children:"Auxiliary Space"}),e.jsx("th",{className:"p-4",children:"Notes"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/80 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_create(M)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Zero-initializes M bucket pointers via calloc"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_insert(k, v)"}),e.jsx("td",{className:"p-4 font-mono text-emerald-300",children:"O(1 + α) ≈ O(1)"}),e.jsx("td",{className:"p-4 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1) per node"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Duplicate check scans bucket chain; head prepend is O(1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_search(k)"}),e.jsx("td",{className:"p-4 font-mono text-emerald-300",children:"O(1 + α) ≈ O(1)"}),e.jsx("td",{className:"p-4 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Pointer chasing across scattered heap nodes can miss L1 cache"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_delete(k)"}),e.jsx("td",{className:"p-4 font-mono text-emerald-300",children:"O(1 + α) ≈ O(1)"}),e.jsx("td",{className:"p-4 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Relinks pointers & calls free(); no tombstones needed"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-4 font-mono text-sky-300",children:"ht_destroy(&ht)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M + n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(M + n)"}),e.jsx("td",{className:"p-4 font-mono",children:"O(1)"}),e.jsx("td",{className:"p-4 text-slate-400",children:"Visits all M buckets and frees all n heap nodes + header"})]})]})]})}),e.jsxs("div",{className:"bg-slate-900/70 border border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-slate-300 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("span",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Total Space Complexity:"})," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(M + n)"})," — M bucket pointers (8B each on 64-bit) plus n heap nodes (16B each on 64-bit)."]}),e.jsx("span",{className:"font-mono text-amber-300",children:"Load Factor α = n / M (can exceed 1.0; rehash when α > 0.75)"})]})]}),e.jsxs("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:"Dynamic bucket array (M = 7), negative-safe modulo, O(1) head chaining, safe delete, and zero-leak cleanup"})]}),e.jsx(te,{code:ge,initialCode:ge,title:"separate_chaining_demo.c"})]}),e.jsx("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(X,{questions:ze})}),e.jsx("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:Re,title:"DSA Topic Note: Separate Chaining Mechanics (Dynamic Bucket Array, Collision Chaining & Memory Cleanup)"})}),e.jsx("section",{ref:_,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Separate Chaining Mechanics in C"})})]})]})}const st=Object.freeze(Object.defineProperty({__proto__:null,default:He},Symbol.toStringTag,{value:"Module"})),Fe=[{id:1,question:"In Open Addressing, where are colliding keys stored when their primary home slot h1(k) is already occupied?",options:["Inside another empty slot within the same fixed-size hash table array using a deterministic probe sequence","Inside a dynamically allocated linked list attached to the colliding bucket","In an external binary search tree stored outside the hash table","They are discarded if the home slot is occupied"],answer:"Inside another empty slot within the same fixed-size hash table array using a deterministic probe sequence",explanation:"Open Addressing stores every element directly in the table array itself (no external chains or next pointers). On a collision, a probe sequence h(k, 0), h(k, 1), ..., h(k, M-1) searches for an available slot."},{id:2,question:"What is the theoretical maximum load factor (alpha = n / M) possible in an Open Addressing hash table?",options:["1.0 (100% full), because at most M keys can fit in M array slots","2.0, because each slot can hold two colliding keys","Unbounded (can exceed 5.0 like Separate Chaining)","0.25, because three-quarters of the array must remain reserved for pointers"],answer:"1.0 (100% full), because at most M keys can fit in M array slots",explanation:"Since all keys reside inside the M slots of the array, the number of stored keys n can never exceed M, meaning alpha <= 1.0."},{id:3,question:"Which probe formula defines Linear Probing for a table of size M?",options:["h(k, i) = (h1(k) + i) mod M","h(k, i) = (h1(k) + i^2) mod M","h(k, i) = (h1(k) + i * h2(k)) mod M","h(k, i) = (h1(k) * i) mod M"],answer:"h(k, i) = (h1(k) + i) mod M",explanation:"Linear Probing steps forward sequentially by 1 slot at each collision (wrapping around modulo M): h1(k), h1(k)+1, h1(k)+2, and so on."},{id:4,question:"What phenomenon causes Linear Probing performance to degrade sharply as contiguous blocks of occupied slots grow and merge?",options:["Primary Clustering","Secondary Clustering","Pointer Chasing Overhead","Stack Overflow"],answer:"Primary Clustering",explanation:"In Linear Probing, any key that hashes anywhere inside a contiguous run of occupied slots must walk to the end of that run and extend it by 1, making long runs grow even faster."},{id:5,question:"Given M = 11 and h1(k) = k mod 11, suppose 22, 33, and 44 are inserted in order using Linear Probing. At which slot is 44 placed?",options:["Slot 2","Slot 0","Slot 4","Slot 9"],answer:"Slot 2",explanation:"All three keys have h1(k) = 0. Key 22 takes slot 0. Key 33 probes 0 (full) -> 1 (empty), placed at 1. Key 44 probes 0 -> 1 -> 2, placed at slot 2."},{id:6,question:"Why does Linear Probing often outperform Double Hashing on modern CPUs at low load factors (alpha < 0.5)?",options:["Adjacent slot probes hit the same 64-byte L1 CPU cache line (high spatial locality)","Linear Probing never encounters collisions when alpha < 0.5","Linear Probing avoids computing any modulo operations","Linear Probing uses O(1) extra heap pointers per slot"],answer:"Adjacent slot probes hit the same 64-byte L1 CPU cache line (high spatial locality)",explanation:"Because Linear Probing checks slots [idx], [idx+1], [idx+2] sequentially in contiguous memory, multiple probes frequently reside within a single 64-byte L1 cache line (~1ns access) rather than causing cache misses."},{id:7,question:"Which probe formula represents standard Quadratic Probing with c1 = 0 and c2 = 1?",options:["h(k, i) = (h1(k) + i^2) mod M","h(k, i) = (h1(k) + 2*i) mod M","h(k, i) = (h1(k) + i * h2(k)) mod M","h(k, i) = (h1(k)^2 + i) mod M"],answer:"h(k, i) = (h1(k) + i^2) mod M",explanation:"With c1 = 0 and c2 = 1, Quadratic Probing checks h1(k) + 0, + 1, + 4, + 9, + 16, ... (mod M), jumping over adjacent runs to avoid Primary Clustering."},{id:8,question:"Using M = 11 and Quadratic Probing h(k, i) = (k mod 11 + i^2) mod 11, where is 55 placed after 22, 33, and 44 have already been inserted?",options:["Slot 9","Slot 3","Slot 5","Slot 4"],answer:"Slot 9",explanation:"22 takes 0 (i=0). 33 takes 1 (0 + 1^2 = 1). 44 takes 4 (0 + 2^2 = 4). Then 55 probes 0, 1, 4, and for i=3 lands at (0 + 3^2) mod 11 = 9."},{id:9,question:"What clustering issue still affects Quadratic Probing even though it eliminates Primary Clustering?",options:["Secondary Clustering: keys sharing the same initial home slot h1(k) follow the exact same probe sequence","Tertiary Clustering: keys with different hash values always collide at slot 0","Heap Fragmentation: every probe allocates a separate heap block","Chain Skew: linked lists grow unequally across buckets"],answer:"Secondary Clustering: keys sharing the same initial home slot h1(k) follow the exact same probe sequence",explanation:"Because the quadratic offset (c1*i + c2*i^2) depends only on step i and not on key k, any two keys with h1(k1) == h1(k2) walk along the exact same sequence of slots."},{id:10,question:"For Quadratic Probing h(k, i) = (h1(k) + i^2) mod M with prime M, what condition guarantees finding an empty slot during insertion?",options:["The table must be at most half full (alpha < 0.5, i.e., n <= M / 2)","The table can be up to 99% full (alpha < 0.99)","M must be an even composite number","Keys must be inserted in strictly sorted order"],answer:"The table must be at most half full (alpha < 0.5, i.e., n <= M / 2)",explanation:"The squares i^2 mod M for prime M only produce (M + 1)/2 distinct residues (quadratic residues plus 0). Once more than half the table is occupied, an empty slot might never be reached by (h1(k) + i^2) mod M."},{id:11,question:"Which special variant of Quadratic Probing is guaranteed to visit every single slot of a table whose size M is a power of 2 (M = 2^p)?",options:["Triangular number probing: h(k, i) = (h1(k) + i*(i + 1)/2) mod M","Pure square probing: h(k, i) = (h1(k) + i^2) mod M","Even-step probing: h(k, i) = (h1(k) + 2*i^2) mod M","Constant probing: h(k, i) = (h1(k) + 4) mod M"],answer:"Triangular number probing: h(k, i) = (h1(k) + i*(i + 1)/2) mod M",explanation:"Choosing c1 = 1/2 and c2 = 1/2 yields triangular offsets 0, 1, 3, 6, 10, ..., which form a permutation of {0, 1, ..., 2^p - 1} modulo any power of 2."},{id:12,question:"What is the probe sequence formula for Double Hashing?",options:["h(k, i) = (h1(k) + i * h2(k)) mod M","h(k, i) = (h1(k) + h2(k)^i) mod M","h(k, i) = (h1(k) * h2(k) + i) mod M","h(k, i) = (h1(k) + i^2 * h2(k)) mod M"],answer:"h(k, i) = (h1(k) + i * h2(k)) mod M",explanation:"Double Hashing uses a second hash function h2(k) as the key-dependent step size, so each step advances by h2(k) modulo M."},{id:13,question:"What catastrophic bug occurs if the secondary hash function h2(k) ever returns 0 in Double Hashing?",options:["The probe index stays stuck at h1(k) for every step i, causing an infinite loop or premature insertion failure","The hash table automatically resizes to zero bytes","It turns Double Hashing into Quadratic Probing","It forces all keys to be placed at slot M - 1"],answer:"The probe index stays stuck at h1(k) for every step i, causing an infinite loop or premature insertion failure",explanation:"If h2(k) = 0, then (h1(k) + i * 0) mod M equals h1(k) for all i = 0, 1, 2, ..., so no other slot is ever examined."},{id:14,question:"What mathematical relationship between h2(k) and table size M guarantees that Double Hashing probes all M slots before repeating?",options:["gcd(h2(k), M) = 1 (h2(k) and M are coprime)","h2(k) must be a multiple of M","h2(k) must always equal 2","M must be divisible by h2(k)"],answer:"gcd(h2(k), M) = 1 (h2(k) and M are coprime)",explanation:"By modular arithmetic, adding step s = h2(k) repeatedly modulo M visits all M residues if and only if gcd(s, M) = 1. Choosing M prime and 1 <= h2(k) < M automatically satisfies this."},{id:15,question:"Why is h2(k) = R - (k mod R) with a prime R < M (such as M = 11, R = 7) a classic choice for Double Hashing?",options:["It always produces a value in [1, R], so h2(k) is never 0 and is guaranteed coprime to prime M","It guarantees h2(k) is always an even number","It makes Double Hashing identical to Linear Probing","It eliminates the need to compute h1(k)"],answer:"It always produces a value in [1, R], so h2(k) is never 0 and is guaranteed coprime to prime M",explanation:"Since 0 <= (k mod R) <= R - 1, subtracting from R gives a step size in {1, 2, ..., R}. Because R < M and M is prime, every output is non-zero and coprime to M."},{id:16,question:"Using M = 11, h1(k) = k mod 11, and h2(k) = 7 - (k mod 7), suppose slot 0 is occupied by 22. Which slot does key 33 probe immediately after colliding at slot 0?",options:["Slot 2","Slot 1","Slot 5","Slot 7"],answer:"Slot 2",explanation:"For k = 33: h1(33) = 33 mod 11 = 0 (occupied). Then h2(33) = 7 - (33 mod 7) = 7 - 5 = 2. For i = 1, h(33, 1) = (0 + 1 * 2) mod 11 = 2."},{id:17,question:"Why does Double Hashing eliminate both Primary Clustering and Secondary Clustering?",options:["Different keys with the same home slot h1(k) almost always receive different step sizes h2(k), giving M^2 distinct probe sequences instead of M","It stores keys in separate linked lists when a collision occurs","It sorts the hash table array after every insertion","It probes only even indices in the array"],answer:"Different keys with the same home slot h1(k) almost always receive different step sizes h2(k), giving M^2 distinct probe sequences instead of M",explanation:"Linear and Quadratic Probing provide only M possible probe sequences (determined solely by h1(k)). Double Hashing selects both starting slot h1(k) and stride h2(k), closely approximating uniform hashing."},{id:18,question:"Why is simply setting a slot back to SLOT_EMPTY dangerous when deleting a key from an Open Addressing table?",options:["It creates a false empty gap that prematurely terminates searchKey() for keys placed further along the same probe chain","It causes the C free() function to fail on program exit","It changes the value of M at runtime","It doubles the load factor immediately"],answer:"It creates a false empty gap that prematurely terminates searchKey() for keys placed further along the same probe chain",explanation:"Search stops when it encounters SLOT_EMPTY. Removing an intermediate key by marking it EMPTY breaks reachability for any key inserted past that slot."},{id:19,question:"When using Tombstones (SLOT_DELETED) during insertion in Open Addressing, why must insertKey() keep probing past the first tombstone until it reaches SLOT_EMPTY (or finds the key)?",options:["To verify that the key being inserted does not already exist further down the probe sequence before reusing the tombstone","Because tombstones cannot store integer keys in C","To count the total number of elements in the heap","Because Quadratic Probing cannot stop at SLOT_EMPTY"],answer:"To verify that the key being inserted does not already exist further down the probe sequence before reusing the tombstone",explanation:"If you stopped immediately at the first tombstone and inserted k, a duplicate copy of k sitting further down the probe sequence would violate set uniqueness. Recording firstDeletedIdx and continuing until SLOT_EMPTY prevents duplicates."},{id:20,question:"In C, if a signed integer key can be negative (e.g., -15) and M = 11, why is `int h1 = key % M;` unsafe without adjustment?",options:["In C, the % operator preserves the sign of the dividend, producing -4 instead of +7 and causing an out-of-bounds negative array index","In C, % automatically converts negative integers to floating-point numbers","The compiler rejects % on negative integers with a syntax error","Negative keys always cause division by zero"],answer:"In C, the % operator preserves the sign of the dividend, producing -4 instead of +7 and causing an out-of-bounds negative array index",explanation:"In C99/C11, -15 % 11 evaluates to -4. Indexing slots[-4] causes undefined behavior / memory corruption. Using `int rem = key % M; return (rem < 0) ? (rem + M) : rem;` guarantees a valid index in [0, M-1]."},{id:21,question:"In C, why is `(h1 + (long long)i * i) % M` safer than `(h1 + i * i) % M` for large table capacities M?",options:["Casting to long long prevents signed 32-bit integer overflow when computing i * i before the modulo reduction","long long forces the array to live on the stack instead of the heap","It automatically enables Double Hashing","It cuts memory usage in half"],answer:"Casting to long long prevents signed 32-bit integer overflow when computing i * i before the modulo reduction",explanation:"If i exceeds 46,340 (sqrt of 2^31 - 1), 32-bit signed `i * i` triggers signed integer overflow (undefined behavior in C). Using 64-bit `long long` avoids overflow before taking `% M`."},{id:22,question:"Under uniform hashing assumptions (approximated by Double Hashing), what is the expected number of probes for an unsuccessful search at load factor alpha < 1?",options:["1 / (1 - alpha)","alpha / 2","log2(M)","1 / alpha"],answer:"1 / (1 - alpha)",explanation:"Each probe hits an occupied slot with probability ~alpha, so the expected probes follow a geometric distribution with mean 1 / (1 - alpha). At alpha = 0.5, expected unsuccessful probes ~2; at alpha = 0.9, ~10."},{id:23,question:"How does Linear Probing expected probe count behave compared to Double Hashing as load factor alpha approaches 0.9?",options:["Linear Probing degrades much worse (~1 / (1 - alpha)^2, ~50 probes for unsuccessful search) due to Primary Clustering, whereas Double Hashing stays near 1 / (1 - alpha) (~10 probes)","Linear Probing becomes O(1) while Double Hashing becomes O(N)","Both require exactly 1 probe regardless of load factor","Double Hashing fails completely whenever alpha > 0.5"],answer:"Linear Probing degrades much worse (~1 / (1 - alpha)^2, ~50 probes for unsuccessful search) due to Primary Clustering, whereas Double Hashing stays near 1 / (1 - alpha) (~10 probes)",explanation:"Knuth proved that Linear Probing unsuccessful search takes ~(1 + 1/(1 - alpha)^2)/2 probes. At alpha = 0.9, that is ~50.5 probes vs ~10 probes for Double Hashing."},{id:24,question:"When initializing a dynamically allocated Open Addressing slot array in C where SLOT_EMPTY = 0, what is a key advantage of `calloc(capacity, sizeof(*slots))` over `malloc`?",options:["calloc zero-initializes all bytes, automatically setting every slot state to SLOT_EMPTY (0) in one OS-optimized operation","calloc automatically frees the memory when main() returns","calloc doubles the array capacity whenever alpha > 0.7","calloc stores elements in CPU registers rather than RAM"],answer:"calloc zero-initializes all bytes, automatically setting every slot state to SLOT_EMPTY (0) in one OS-optimized operation",explanation:"If SLOT_EMPTY is enum value 0, calloc guarantees every slot starts cleanly as SLOT_EMPTY without risking uninitialized garbage states."},{id:25,question:"What happens to Open Addressing search performance if many keys are inserted and deleted repeatedly without ever rehashing, even though the active element count stays small?",options:["Accumulated Tombstones (SLOT_DELETED) keep probe chains long because search cannot stop at tombstones, requiring periodic rehashing to purge them","The table shrinks automatically after each deletion","Linear Probing automatically converts into Separate Chaining","Tombstones speed up search by acting like SLOT_EMPTY"],answer:"Accumulated Tombstones (SLOT_DELETED) keep probe chains long because search cannot stop at tombstones, requiring periodic rehashing to purge them",explanation:"Tombstones occupy slots that search must traverse past. When `(occupied + deleted) / M` exceeds the load threshold, rehashing into a fresh table clears all tombstones and restores O(1) expected probes."}],qe=`================================================================================\r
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
`,ke=`/**\r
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
`,U=11,Ne=7,J={linear:{id:"linear",label:"Linear Probing",formula:"h(k, i) = (h1(k) + i) mod 11",accent:"cyan",summary:"Sequential +1 stride. Great L1 cache locality, vulnerable to Primary Clustering."},quadratic:{id:"quadratic",label:"Quadratic Probing",formula:"h(k, i) = (h1(k) + i²) mod 11",accent:"sky",summary:"Square +1, +4, +9 leaps break Primary Clustering, but share Secondary Clustering and a 6-slot reach cap for identical h1(k)."},double:{id:"double",label:"Double Hashing",formula:"h(k, i) = (h1(k) + i · h2(k)) mod 11,  h2(k) = 7 − (k mod 7)",accent:"emerald",summary:"Key-dependent stride eliminates both Primary and Secondary Clustering."}};function Te(l,a){const x=l%a;return x<0?x+a:x}function ae(l){return Te(l,U)}function ue(l){return Ne-Te(l,Ne)}function Se(l,a,x){const o=ae(l);if(x==="linear")return(o+a)%U;if(x==="quadratic")return(o+a*a)%U;const M=ue(l);return(o+a*M)%U}function le(l,a){const x=Array(U).fill(null),o=[];let M=0,S=0;for(const E of l){const g=ae(E),k=ue(E),O=[];let j=-1,D=-1;for(let N=0;N<U;N++){const f=Se(E,N,a),y=x[f];if(y===E){O.push({step:N,index:f,status:"duplicate",existingKey:y}),D=f;break}if(y===null){O.push({step:N,index:f,status:"placed",existingKey:null}),x[f]=E,j=f;break}O.push({step:N,index:f,status:"collision",existingKey:y})}M+=O.length,j===-1&&D===-1&&(S+=1),o.push({key:E,h1:g,h2:k,path:O,placedAt:j,duplicateAt:D,failed:j===-1&&D===-1,probes:O.length})}return{slots:x,history:o,totalProbes:M,failedCount:S}}function ve(l,a,x){const o=ae(a),M=ue(a),S=[];let E=-1;for(let g=0;g<U;g++){const k=Se(a,g,x),O=l[k];if(O===null){S.push({step:g,index:k,status:"empty-stop",existingKey:null});break}if(O===a){S.push({step:g,index:k,status:"found",existingKey:O}),E=k;break}S.push({step:g,index:k,status:"collision",existingKey:O})}return{key:a,h1:o,h2:M,path:S,foundAt:E,probes:S.length}}function $e(l){const a=Array(U).fill(!1),x=[],o=Array(U).fill(0);if(l.filter(g=>g!==null).length===U){for(let g=0;g<U;g++)o[g]=U;return{maxCluster:U,clusterCount:1,slotRunLength:o,runs:[{indices:[...Array(U).keys()],length:U}]}}for(let g=0;g<U;g++){if(l[g]===null||a[g])continue;let k=g;for(;l[(k-1+U)%U]!==null;)k=(k-1+U)%U;const O=[];let j=k;for(;l[j]!==null&&!a[j];)a[j]=!0,O.push(j),j=(j+1)%U;for(const D of O)o[D]=O.length;x.push({indices:O,length:O.length})}const S=x.reduce((g,k)=>Math.max(g,k.length),0),E=x.filter(g=>g.length>=2).length;return{maxCluster:S,clusterCount:E,slotRunLength:o,runs:x}}function Ye(){const l=u.useRef([]),[a,x]=u.useState("linear"),[o,M]=u.useState([22,33,44,55,12,23,34]),[S,E]=u.useState(""),[g,k]=u.useState(null),[O,j]=u.useState(99),[D,N]=u.useState("Cluster Demo loaded across M = 11 slots. Switch between Linear, Quadratic, and Double Hashing to watch probe paths and Primary Clustering change live.");u.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const f=t=>{t&&!l.current.includes(t)&&l.current.push(t)},y=u.useMemo(()=>le(o,a),[o,a]),A=u.useMemo(()=>$e(y.slots),[y.slots]),b=u.useMemo(()=>g||(y.history.length>0?{type:"insert",...y.history[y.history.length-1]}:null),[g,y.history]),z=u.useMemo(()=>b?b.path.slice(0,O+1):[],[b,O]),I=t=>{x(t),k(null),j(99);const n=le(o,t);N(`Switched to ${J[t].label}: ${o.length} keys re-simulated in ${n.totalProbes} total probes (${n.failedCount} failed).`)},B=()=>{const t=S.trim()!==""?parseInt(S,10):Math.floor(Math.random()*88+11);if(Number.isNaN(t)){N("Please enter a valid integer key (positive, zero, or negative).");return}if(y.slots.every(r=>r!==null)&&!y.slots.includes(t)){N("Table is 100% full (alpha = 1.00). In Open Addressing, no new key can fit without rehashing.");return}if(o.includes(t)){const r=ve(y.slots,t,a);k({type:"search",...r}),j(r.path.length-1),N(`Key ${t} is already in slot [${r.foundAt}]. Highlighted its ${r.probes}-probe lookup path.`),E("");return}const n=[...o,t],i=le(n,a),v=i.history[i.history.length-1];M(n),k({type:"insert",...v}),j(v.path.length-1),v.failed?N(`Insertion FAILED for key ${t} under ${J[a].label}! After ${v.probes} probes, the reachable subset of slots was full.`):N(`Inserted ${t} (h1=${v.h1}${a==="double"?`, h2=${v.h2}`:""}) into slot [${v.placedAt}] using ${v.probes} probe${v.probes===1?"":"s"}.`),E("")},R=()=>{const t=parseInt(S,10);if(Number.isNaN(t)){N("Enter an integer key in the input box to trace its lookup sequence.");return}const n=ve(y.slots,t,a);k({type:"search",...n}),j(n.path.length-1),n.foundAt!==-1?N(`Search HIT: Key ${t} found at slot [${n.foundAt}] in ${n.probes} probe${n.probes===1?"":"s"}.`):N(`Search MISS: Key ${t} not found — stopped at EMPTY slot after ${n.probes} probe${n.probes===1?"":"s"}.`)},_=()=>{M([22,33,44,55,12,23,34]),k(null),j(99),N("Loaded Cluster Preset [22, 33, 44, 55, 12, 23, 34]: first 4 keys share h1=0, next 3 share h1=1. Compare Linear Clustering vs Quadratic vs Double Hashing!")},H=()=>{const t=[0,11,22,33,44,55,66];x("quadratic"),M(t),k(null),j(99),N("Quadratic Half-Table Trap loaded! All 7 keys share h1=0. Since i² mod 11 only hits 6 residues {0,1,4,9,5,3}, key 66 FAILS even with 5 empty slots!")},d=()=>{M([]),k(null),j(0),E(""),N("Hash table cleared (M = 11 empty slots, alpha = 0.00). Insert keys to build a new trace.")},T=t=>{k({type:"insert",...t}),j(t.path.length-1),N(`Inspecting probe path for key ${t.key}: ${t.path.map(n=>`[${n.index}]`).join(" → ")} (${t.probes} probe${t.probes===1?"":"s"}).`)},L=()=>{!b||b.path.length===0||j(t=>t>=b.path.length-1?0:t+1)},s=y.slots.filter(t=>t!==null).length,h=(s/U).toFixed(2),w=o.length>0?(y.totalProbes/o.length).toFixed(2):"0.00";return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 2 · Topic 2"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Open Addressing Techniques: Linear Probing (Primary Clustering), Quadratic Probing, and Double Hashing"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Zero linked lists, zero per-node pointers—every key lives directly inside a single contiguous array. Learn how probe sequences resolve collisions, why Linear Probing builds traffic jams, and how Double Hashing spreads keys cleanly."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-202"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🅿️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The 11-Bay Apartment Parking Lot Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," Plain-English Analogy: Parking Without Overflow Lanes"]}),e.jsxs("p",{children:["In Separate Chaining, if two guests arrive for parking bay ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"#0"}),", you stack extra cars onto a side street (a linked list). In ",e.jsx("strong",{className:"text-white",children:"Open Addressing"}),", there is no side street—just an ",e.jsx("strong",{className:"text-cyan-300",children:"11-bay garage"})," (slots ",e.jsx("code",{className:"font-mono text-cyan-300",children:"0..10"}),"). Every car must park inside one of those 11 bays by following a deterministic fallback rule:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-cyan-800/50 space-y-1",children:[e.jsx("div",{className:"font-bold text-cyan-300",children:"1. Linear Probing (+1, +2, +3)"}),e.jsxs("p",{className:"text-slate-400",children:["Bay #0 full? Try #1, then #2, then #3. Soon cars pile up bumper-to-bumper—creating a long ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Primary Cluster"})," that slows down everyone arriving near that block."]})]}),e.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-sky-800/50 space-y-1",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"2. Quadratic Probing (+1, +4, +9)"}),e.jsxs("p",{className:"text-slate-400",children:["Instead of creeping next door, leap over the crowd by ",e.jsx("code",{className:"font-mono text-sky-200",children:"i²"})," bays! Great for dodging local jams, though cars assigned to the exact same bay still trace identical leaps (",e.jsx("span",{className:"text-sky-300 font-semibold",children:"Secondary Clustering"}),")."]})]}),e.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-emerald-800/50 space-y-1",children:[e.jsx("div",{className:"font-bold text-emerald-300",children:"3. Double Hashing (+i · h2(k))"}),e.jsxs("p",{className:"text-slate-400",children:["Each car carries its own personal stride number ",e.jsx("code",{className:"font-mono text-emerald-200",children:"h2(k)"}),"! Two cars both assigned to bay #0 immediately scatter along completely different paths."]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, why does Linear Probing feel fast when the table is mostly empty, yet suddenly freeze up once it crosses 70% full?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Great catch, Swadeep! At low load factor, checking [idx], [idx+1], [idx+2] hits the same 64-byte CPU L1 cache line—almost free! But once adjacent occupied slots merge into a long run, Primary Clustering feeds on itself: a 5-slot block is 5 times more likely to get hit than a single slot, so big clusters swallow smaller ones exponentially."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsx("em",{children:'"So Quadratic Probing fixes that with +i², right? Wait—when I tried inserting 7 multiples of 11 into an 11-slot table using (h1 + i²) mod 11, the 7th insertion failed even though 5 slots were still empty!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly! Modulo 11, the squares i² only ever produce 6 distinct remainders: 0, 1, 4, 9, 5, and 3. Pure Quadratic Probing only guarantees a slot when the table is under 50% full (alpha < 0.5)."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsx("em",{children:'"Then Double Hashing solves both problems! We just compute h1(k) + i * h2(k), right?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Debangshu:"})," ",e.jsx("em",{children:'"Careful, Abhronila! Yesterday I wrote h2(k) = k mod 7, and when k = 14, h2(14) became 0—my C loop spun forever on slot 3! Using h2(k) = 7 - (k mod 7) keeps the stride between 1 and 7, never zero and always coprime to 11."'})]})]})]})]})]})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Open Addressing Probing Simulator (M = 11 Slots)"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:J[a].formula})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["α = ",e.jsxs("strong",{className:"text-white",children:[s,"/",U," (",h,")"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-400",children:["Max Cluster: ",e.jsx("strong",{className:"text-white",children:A.maxCluster})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Total Probes: ",e.jsx("strong",{className:"text-white",children:y.totalProbes})," ",e.jsxs("span",{className:"text-slate-400",children:["(avg ",w,")"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:Object.values(J).map(t=>{const n=a===t.id;return e.jsx("button",{type:"button",onClick:()=>I(t.id),className:`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${n?"bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-950/60":"bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"}`,children:t.label},t.id)})}),e.jsx("p",{className:"text-xs text-slate-400",children:J[a].summary})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[e.jsx("span",{className:"font-semibold text-slate-400 uppercase tracking-wider",children:"Contiguous Hash Table Array (M = 11, Prime):"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] font-mono",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-amber-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-amber-500/40 border border-amber-400 inline-block"}),"Probe Collision"]}),e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-emerald-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-emerald-500/40 border border-emerald-400 inline-block"}),"Placed / Found"]}),e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-rose-300",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-rose-500/30 border border-rose-500/80 inline-block"}),"Cluster Run (≥ 2 adjacent)"]})]})]}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-2 p-4 bg-slate-950/90 rounded-xl border border-slate-800",children:y.slots.map((t,n)=>{const i=z.find(C=>C.index===n),v=A.slotRunLength[n],r=t!==null&&v>=2,c=b&&b.h1===n;let p="bg-slate-900/90 border-slate-800 text-slate-400",m=null;return i?i.status==="placed"||i.status==="found"||i.status==="duplicate"?(p="bg-emerald-950/80 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-950/80 scale-[1.03]",m=`i=${i.step} ✓`):i.status==="empty-stop"?(p="bg-rose-950/60 border-rose-400 text-rose-200",m=`i=${i.step} ✕`):(p="bg-amber-950/70 border-amber-400 text-amber-200 shadow-md shadow-amber-950/60",m=`i=${i.step} ↻`):r?p="bg-rose-950/25 border-rose-500/50 text-slate-100":t!==null&&(p="bg-slate-800/80 border-cyan-700/50 text-cyan-100"),e.jsxs("div",{className:`relative flex flex-col items-center justify-between p-2.5 rounded-xl border transition-all duration-300 min-h-[96px] ${p}`,children:[e.jsxs("div",{className:"w-full flex items-center justify-between text-[10px] font-mono",children:[e.jsxs("span",{className:"text-slate-400",children:["[",n,"]"]}),c&&e.jsx("span",{className:"px-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-[9px]",children:"h1"})]}),e.jsx("div",{className:"text-lg font-extrabold font-mono my-1",children:t!==null?t:e.jsx("span",{className:"text-slate-600 text-sm",children:"·"})}),e.jsx("div",{className:"h-4 flex items-center justify-center",children:m?e.jsx("span",{className:"text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/80",children:m}):r?e.jsxs("span",{className:"text-[9px] font-mono text-rose-300/90",children:["run:",v]}):t!==null?e.jsxs("span",{className:"text-[9px] font-mono text-slate-500",children:["h1=",ae(t)]}):e.jsx("span",{className:"text-[9px] font-mono text-slate-600",children:"empty"})})]},n)})}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-semibold text-slate-300",children:"Primary Clustering Gauge:"}),A.maxCluster>=5?e.jsxs("span",{className:"px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-700/60 font-mono",children:["Severe Jam (",A.maxCluster," contiguous slots)"]}):A.maxCluster>=3?e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-700/60 font-mono",children:["Moderate Run (",A.maxCluster," contiguous slots)"]}):e.jsxs("span",{className:"px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 font-mono",children:["Well-Dispersed (max run ",A.maxCluster,")"]})]}),e.jsxs("div",{className:"font-mono text-slate-400",children:[A.clusterCount," multi-slot cluster",A.clusterCount===1?"":"s"," ·"," ",y.failedCount>0?e.jsxs("span",{className:"text-rose-400 font-bold",children:[y.failedCount," failed insert(s)"]}):e.jsx("span",{className:"text-emerald-400",children:"All insertions succeeded"})]})]})]}),b&&e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-xs font-mono text-sky-300",children:[e.jsx("strong",{children:b.type==="search"?"SEARCH TRACE":"INSERT TRACE"})," ","for key ",e.jsx("strong",{className:"text-white",children:b.key})," ·"," ",e.jsxs("span",{children:["h1 = ",b.h1]}),a==="double"&&e.jsxs("span",{children:[", h2 = ",b.h2]})]}),e.jsxs("button",{type:"button",onClick:L,className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono text-cyan-300 transition",children:["⏭️ Step Probe (",Math.min(O+1,b.path.length),"/",b.path.length,")"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 font-mono text-xs",children:[z.map((t,n)=>{const i=t.status==="placed"||t.status==="found"||t.status==="duplicate"?"bg-emerald-950/80 border-emerald-500/60 text-emerald-300":t.status==="empty-stop"?"bg-rose-950/80 border-rose-500/60 text-rose-300":"bg-amber-950/70 border-amber-500/50 text-amber-300",v=t.status==="placed"?"EMPTY → PLACED":t.status==="found"?"MATCH → FOUND":t.status==="duplicate"?"EXISTS":t.status==="empty-stop"?"EMPTY → MISS":`held by ${t.existingKey}`;return e.jsxs(pe.Fragment,{children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-lg border ${i}`,children:["i=",t.step,": [",t.index,"] (",v,")"]}),n<z.length-1&&e.jsx("span",{className:"text-slate-500",children:"→"})]},n)}),b.failed&&O>=b.path.length-1&&e.jsx("span",{className:"px-2.5 py-1 rounded-lg border bg-rose-950 border-rose-500 text-rose-200 font-bold",children:"FAILED (cycle exhausted)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[e.jsx("input",{type:"number",value:S,onChange:t=>E(t.target.value),onKeyDown:t=>{t.key==="Enter"&&B()},placeholder:"Key (e.g. 66)",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-32"}),e.jsxs("button",{type:"button",onClick:B,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Key"]}),e.jsxs("button",{type:"button",onClick:R,className:"px-4 py-2 rounded-xl bg-sky-900/70 hover:bg-sky-800 text-sky-200 font-semibold text-xs sm:text-sm transition-all border border-sky-700/70 flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Search Key"]}),e.jsx("button",{type:"button",onClick:_,className:"px-3.5 py-2 rounded-xl bg-amber-950/60 hover:bg-amber-900/70 text-amber-300 font-semibold text-xs sm:text-sm transition-all border border-amber-700/50",children:"Cluster Preset"}),e.jsx("button",{type:"button",onClick:H,className:"px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 text-rose-300 font-semibold text-xs sm:text-sm transition-all border border-rose-700/50",children:"Quadratic 50% Trap"}),e.jsx("button",{type:"button",onClick:d,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition-all border border-slate-800",children:"Clear"})]}),y.history.length>0&&e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Insertion Log (click any key chip to inspect its exact probe sequence):"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:y.history.map((t,n)=>e.jsxs("button",{type:"button",onClick:()=>T(t),className:`px-2.5 py-1 rounded-lg border text-xs font-mono transition ${t.failed?"bg-rose-950/70 border-rose-600 text-rose-200":b&&b.key===t.key&&b.type==="insert"?"bg-cyan-950 border-cyan-400 text-cyan-200":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[t.key," ",e.jsxs("span",{className:"text-slate-500",children:["(",t.failed?"FAIL":`${t.probes}p → [${t.placedAt}]`,")"]})]},`${t.key}-${n}`))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:D})]})]})}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Mechanics of the Three Probing Strategies"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Linear Probing & Primary Clustering"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Formula: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"h(k, i) = (h1(k) + i) mod M"}),". On collision, the table scans sequentially (+1 step at a time)."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Primary Clustering:"})," Any key hashing into an occupied run of length ",e.jsx("code",{className:"font-mono",children:"L"})," must traverse to the end and extend the run to ",e.jsx("code",{className:"font-mono",children:"L + 1"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"CPU Cache Friendliness:"})," Because probes sit side-by-side in RAM, sequential checks often hit a single 64-byte L1 cache line (~1ns)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Full-Table Reach:"})," Since ",e.jsx("code",{className:"font-mono",children:"gcd(1, M) = 1"}),", Linear Probing always visits all ",e.jsx("code",{className:"font-mono",children:"M"})," slots before failing."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-sky-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Quadratic Probing & Secondary Clustering"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Formula: ",e.jsx("code",{className:"font-mono text-sky-300",children:"h(k, i) = (h1(k) + c1·i + c2·i²) mod M"})," (commonly ",e.jsx("code",{className:"font-mono text-sky-300",children:"c1 = 0, c2 = 1"}),")."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Breaks Primary Clustering:"})," Offsets ",e.jsx("code",{className:"font-mono",children:"+1, +4, +9, +16"})," leap out of local runs instead of stacking adjacent elements."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Secondary Clustering:"})," Two keys with identical ",e.jsx("code",{className:"font-mono",children:"h1(k)"})," still follow the exact same sequence because ",e.jsx("code",{className:"font-mono",children:"i²"})," ignores ",e.jsx("code",{className:"font-mono",children:"k"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Half-Table Theorem:"})," With prime ",e.jsx("code",{className:"font-mono",children:"M"})," and pure ",e.jsx("code",{className:"font-mono",children:"i²"}),", only ",e.jsx("code",{className:"font-mono",children:"(M + 1) / 2"})," slots are guaranteed reachable—keep ",e.jsx("code",{className:"font-mono",children:"α < 0.5"})," (or use triangular offsets ",e.jsx("code",{className:"font-mono",children:"i(i+1)/2"})," with ",e.jsx("code",{className:"font-mono",children:"M = 2^p"}),")."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Double Hashing (Near-Uniform Probing)"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Formula: ",e.jsx("code",{className:"font-mono text-emerald-300",children:"h(k, i) = (h1(k) + i · h2(k)) mod M"}),", using ",e.jsx("code",{className:"font-mono text-emerald-300",children:"h2(k) = R − (k mod R)"})," with prime ",e.jsx("code",{className:"font-mono",children:"R < M"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Rule 1 (Never Zero):"})," ",e.jsx("code",{className:"font-mono",children:"h2(k)"})," must never be ",e.jsx("code",{className:"font-mono",children:"0"}),", or ",e.jsx("code",{className:"font-mono",children:"i · 0"})," freezes at ",e.jsx("code",{className:"font-mono",children:"h1(k)"})," forever."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Rule 2 (Coprime Stride):"})," ",e.jsx("code",{className:"font-mono",children:"gcd(h2(k), M) = 1"})," ensures all ",e.jsx("code",{className:"font-mono",children:"M"})," slots are visited before cycling."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Eliminates Both Clusterings:"})," Provides ",e.jsx("code",{className:"font-mono",children:"M(M − 1)"})," distinct probe paths instead of ",e.jsx("code",{className:"font-mono",children:"M"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/20 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Critical Corner Cases & C Safety Rules"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Negative Keys in C:"})," ",e.jsx("code",{className:"font-mono",children:"-15 % 11"})," yields ",e.jsx("code",{className:"font-mono",children:"-4"})," in C! Always normalize with ",e.jsx("code",{className:"font-mono",children:"(rem < 0) ? rem + M : rem"})," to avoid negative array indexing."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"32-bit Overflow in i²:"})," When ",e.jsx("code",{className:"font-mono",children:"i > 46340"}),", ",e.jsx("code",{className:"font-mono",children:"i * i"})," overflows signed ",e.jsx("code",{className:"font-mono",children:"int"}),". Cast to ",e.jsx("code",{className:"font-mono",children:"long long"})," before ",e.jsx("code",{className:"font-mono",children:"% M"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Naive Deletion Breaks Search:"})," Never reset a deleted slot directly to ",e.jsx("code",{className:"font-mono",children:"SLOT_EMPTY"}),"; mark it ",e.jsx("code",{className:"font-mono",children:"SLOT_DELETED"})," (tombstone) so downstream probe chains stay intact."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Zero-Leak Heap Discipline:"})," Allocate with ",e.jsx("code",{className:"font-mono",children:"calloc"}),", validate non-NULL, and free ",e.jsx("code",{className:"font-mono",children:"slots"})," before freeing the table struct."]})]})]})]})]}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Expected Probe Count & Complexity Summary"]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl",children:e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-950/90 text-cyan-300 border-b border-slate-800 font-mono",children:[e.jsx("th",{className:"p-3.5",children:"Probing Technique"}),e.jsx("th",{className:"p-3.5",children:"Successful Search (Avg)"}),e.jsx("th",{className:"p-3.5",children:"Unsuccessful Search (Avg)"}),e.jsx("th",{className:"p-3.5",children:"Clustering Risk"}),e.jsx("th",{className:"p-3.5",children:"Recommended α Ceiling"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/80 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/90",children:[e.jsx("td",{className:"p-3.5 font-semibold text-cyan-300",children:"Linear Probing"}),e.jsx("td",{className:"p-3.5 font-mono",children:"½(1 + 1 / (1 − α))"}),e.jsx("td",{className:"p-3.5 font-mono",children:"½(1 + 1 / (1 − α)²)"}),e.jsx("td",{className:"p-3.5 text-rose-300",children:"Primary Clustering"}),e.jsx("td",{className:"p-3.5 font-mono",children:"α ≤ 0.50 – 0.65"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/90",children:[e.jsx("td",{className:"p-3.5 font-semibold text-sky-300",children:"Quadratic Probing"}),e.jsx("td",{className:"p-3.5 font-mono",children:"Better than Linear"}),e.jsx("td",{className:"p-3.5 font-mono",children:"Better than Linear"}),e.jsx("td",{className:"p-3.5 text-amber-300",children:"Secondary Clustering"}),e.jsx("td",{className:"p-3.5 font-mono",children:"α < 0.50 (pure i²)"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/90",children:[e.jsx("td",{className:"p-3.5 font-semibold text-emerald-300",children:"Double Hashing"}),e.jsx("td",{className:"p-3.5 font-mono",children:"(1 / α) · ln(1 / (1 − α))"}),e.jsx("td",{className:"p-3.5 font-mono",children:"1 / (1 − α)"}),e.jsx("td",{className:"p-3.5 text-emerald-300",children:"None (Near-Uniform)"}),e.jsx("td",{className:"p-3.5 font-mono",children:"α ≤ 0.70 – 0.80"})]})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Space Complexity: O(M) contiguous heap array · Worst-Case Time (all open addressing at α → 1): O(M)."})]}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Compiles cleanly with ",e.jsx("code",{className:"font-mono text-cyan-300",children:"gcc -Wall -Wextra -Werror"}),", runs all three probing techniques over the identical collision-heavy dataset on ",e.jsx("code",{className:"font-mono text-cyan-300",children:"M = 11"}),", measures max contiguous cluster length, and frees all heap allocations cleanly."]}),e.jsx(te,{code:ke,initialCode:ke,title:"OpenAddressingTechniquesLinearDemo.c"})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(X,{title:"Open Addressing Mastery Quiz & Review",subtitle:"25 concept-check questions on Linear Probing, Primary Clustering, Quadratic Probing, and Double Hashing",questions:Fe})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:qe,title:"DSA Topic Note: Open Addressing Techniques (Linear, Quadratic, Double Hashing)"})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Open Addressing: Linear, Quadratic & Double Hashing",note:"When building hash tables in C, always ask two questions first: What is my load factor ceiling, and what happens to my probe stride if a key collides? Test Linear Probing at α=0.5 vs α=0.9 in the simulator above—seeing Primary Clustering grow right in front of you makes Knuth's formulas unforgettable."})})]})]})}const nt=Object.freeze(Object.defineProperty({__proto__:null,default:Ye},Symbol.toStringTag,{value:"Module"})),We=[{id:1,question:"In hash table analysis, what does the load factor alpha = n / m represent?",options:["The ratio of stored elements (n) to total buckets or slots (m), measuring how crowded the table is","The maximum integer key value allowed in the table divided by sizeof(int)","The total heap bytes consumed by a single linked-list node","The number of CPU cache misses per collision"],answer:"The ratio of stored elements (n) to total buckets or slots (m), measuring how crowded the table is",explanation:"Load factor alpha = n / m tells us the average number of elements per bucket (in separate chaining) or the fraction of occupied slots (in open addressing)."},{id:2,question:"A hash table starts with capacity m = 4 and a resize threshold of alpha >= 0.75. After inserting 3 distinct keys, what is alpha and what happens next?",options:["alpha = 0.75, which meets the threshold and triggers a resize to m = 8 followed by a full rehash","alpha = 1.33, so the 3rd key is rejected and dropped","alpha = 0.25, so no resize is needed until 10 keys are inserted","alpha = 0.75, so the table shrinks to m = 2 to save RAM"],answer:"alpha = 0.75, which meets the threshold and triggers a resize to m = 8 followed by a full rehash",explanation:"With n = 3 and m = 4, alpha = 3 / 4 = 0.75. Reaching the 0.75 threshold doubles capacity from 4 to 8 and rehashes the 3 keys so alpha drops to 3 / 8 = 0.375."},{id:3,question:"Why does calling realloc(ht->buckets, 2 * m * sizeof(Node *)) WITHOUT rehashing corrupt a hash table?",options:["Because lookups now compute hash(key) % (2 * m), which points to new indices while old keys remain stranded at their old (key % m) indices","Because realloc always zeroes out the first half of the array","Because realloc cannot allocate more than 64 bytes on a 64-bit OS","Because the C compiler forbids using realloc on arrays of pointers"],answer:"Because lookups now compute hash(key) % (2 * m), which points to new indices while old keys remain stranded at their old (key % m) indices",explanation:"For example, key 5 maps to 5 % 4 = 1 before resize, but 5 % 8 = 5 after doubling. Without rehashing, searching for 5 checks bucket 5 and wrongly reports Not Found."},{id:4,question:"Suppose key = 5 and key = 9 are in a table of size m = 4 using h(k) = k % m. When the table doubles to newM = 8 and rehashes, where do 5 and 9 land?",options:["Key 5 moves from bucket 1 to bucket 5, while key 9 stays in bucket 1","Both key 5 and key 9 move to bucket 5","Both key 5 and key 9 stay in bucket 1","Key 5 stays in bucket 1, while key 9 moves to bucket 5"],answer:"Key 5 moves from bucket 1 to bucket 5, while key 9 stays in bucket 1",explanation:"Under mod 8, 5 % 8 = 5 (moved from 1 to 5) and 9 % 8 = 1 (stayed at 1). Doubling m splits each mod-4 bucket into two mod-8 buckets: idx and idx + 4."},{id:5,question:"When doubling capacity from m to 2m with h(k) = k % m, which two indices in the new table can keys from old bucket i possibly move to?",options:["Only index i or index i + m","Only index 0 or index 2m - 1","Any random index between 0 and 2m - 1","Only index 2i or index 2i + 1"],answer:"Only index i or index i + m",explanation:"If k % m == i, then k = q*m + i. If q is even, k % (2m) = i; if q is odd, k % (2m) = i + m. Every old bucket splits cleanly into at most two buckets."},{id:6,question:"In C, why is `int idx = key % ht->capacity;` dangerous if `key` can be negative (e.g., key = -3, capacity = 4)?",options:["In C, -3 % 4 evaluates to -3, causing an out-of-bounds negative array read ht->buckets[-3]","In C, the % operator converts negative integers to floating-point NaN","Negative keys automatically trigger an infinite rehash loop","The compiler refuses to compile % with a signed int operand"],answer:"In C, -3 % 4 evaluates to -3, causing an out-of-bounds negative array read ht->buckets[-3]",explanation:"C truncates division toward zero, so -3 % 4 == -3. Normalizing with `int r = key % m; return (r < 0) ? r + m : r;` guarantees an index in [0, m - 1]."},{id:7,question:"What is the time complexity of a single full table rehash on a separate-chaining hash table with n keys and old capacity m?",options:["O(n + m), because all m buckets are scanned and all n nodes are relocated into the new 2m-sized array","O(1), because doubling a pointer takes constant time","O(n^2), because every node must be compared against every other node","O(log n), because buckets are binary-searched during relocation"],answer:"O(n + m), because all m buckets are scanned and all n nodes are relocated into the new 2m-sized array",explanation:"Allocating and zeroing 2m buckets takes O(m) time, and visiting every bucket and relinking all n nodes takes O(m + n) total time."},{id:8,question:"Even though one rehash takes O(n + m) time, why is inserting N keys into a dynamically doubling hash table O(1) amortized per insertion?",options:["Because doubling capacity spreads O(N) total rehash work across N insertions (1 + 1/2 + 1/4 + ... < 2N), averaging O(1) work per insert","Because C compilers optimize away all rehash loops at -O2","Because once m reaches 16, rehashing stops permanently","Because linked-list nodes are stored on the stack instead of the heap"],answer:"Because doubling capacity spreads O(N) total rehash work across N insertions (1 + 1/2 + 1/4 + ... < 2N), averaging O(1) work per insert",explanation:"Geometric growth by 2x ensures the distance between consecutive rehashes doubles each time, forming a geometric series bounded by 2N total moves for N insertions."},{id:9,question:"What happens to the amortized insertion cost if a developer grows capacity by a fixed constant (+4 buckets) instead of doubling (2x) on every rehash?",options:["Total work across N insertions becomes Theta(N^2), degrading amortized insertion time to O(N)","Amortized insertion becomes O(log log N)","Memory usage drops to O(1) while time remains O(1)","Collisions drop to zero regardless of the hash function"],answer:"Total work across N insertions becomes Theta(N^2), degrading amortized insertion time to O(N)",explanation:"Growing linearly by +4 triggers rehashes every ~3 insertions, summing 4 + 8 + 12 + ... + N = Theta(N^2) work across N insertions, or O(N) per insert."},{id:10,question:"In a separate-chaining C hash table, what is the cleanest way to move nodes during ht_rehash()?",options:["Save curr->next, recompute newIdx = hashIndex(curr->key, newCap), and relink the existing Node* directly into newBuckets[newIdx]","Call malloc() for every node in the new table without freeing the old nodes","Convert all linked lists into a single sorted array before hashing","Use memcpy() on the old Node* array into the new Node* array"],answer:"Save curr->next, recompute newIdx = hashIndex(curr->key, newCap), and relink the existing Node* directly into newBuckets[newIdx]",explanation:"Reusing existing heap Node structs avoids redundant malloc/free overhead and prevents partial out-of-memory failures mid-rehash."},{id:11,question:"Why MUST `Node *nextNode = curr->next;` be saved BEFORE executing `curr->next = newBuckets[newIdx];` during rehashing?",options:["Because reassigning curr->next overwrites the link to the remaining nodes in the old bucket chain, losing and leaking them","Because C requires two pointers to every struct at all times","Because calloc() clears curr->next automatically","Because newBuckets[newIdx] is always equal to curr"],answer:"Because reassigning curr->next overwrites the link to the remaining nodes in the old bucket chain, losing and leaking them",explanation:"If you overwrite curr->next before saving the old successor, you sever the old bucket list and orphan all subsequent nodes in memory."},{id:12,question:"If `ht_insert(ht, key, newVal)` is called with a key that ALREADY exists in the table, what should happen to ht->size and rehashing?",options:["Update the existing node's value in-place, leave ht->size unchanged, and do NOT trigger a rehash","Increment ht->size and insert a duplicate node into the chain","Immediately halve the table capacity","Delete the old table and return NULL"],answer:"Update the existing node's value in-place, leave ht->size unchanged, and do NOT trigger a rehash",explanation:"Updating an existing key does not add a new entry (n remains unchanged), so alpha = n / m does not increase."},{id:13,question:"What is the key difference in load factor limits between Open Addressing and Separate Chaining?",options:["Open Addressing strictly requires alpha < 1.0 (and typically resizes around 0.50-0.75), whereas Separate Chaining can operate even at alpha >= 1.0","Separate Chaining crashes whenever alpha exceeds 0.50","Open Addressing supports alpha = 5.0 without collisions","Neither technique depends on alpha for lookup speed"],answer:"Open Addressing strictly requires alpha < 1.0 (and typically resizes around 0.50-0.75), whereas Separate Chaining can operate even at alpha >= 1.0",explanation:"Open addressing stores every item directly inside the m array slots, so n can never exceed m. Separate chaining stores linked lists per bucket, so n can exceed m (though longer chains slow down search)."},{id:14,question:"In an Open Addressing hash table that uses DELETED tombstones, why can lookup performance degrade even when active keys n are low?",options:["Because tombstones still occupy probe slots, making the effective load (n + tombstones) / m high until a rehash clears them","Because tombstones double the integer values of nearby keys","Because tombstones force the CPU to disable L1 cache","Because deleting a key reduces m by 1"],answer:"Because tombstones still occupy probe slots, making the effective load (n + tombstones) / m high until a rehash clears them",explanation:"Search probes must skip over DELETED tombstones rather than stopping. Tracking (active + tombstones) / m and rehashing clears out accumulated tombstones."},{id:15,question:"Why should ht_rehash() use `calloc((size_t)newCapacity, sizeof(Node *))` instead of uninitialized `malloc()`?",options:["calloc() zero-initializes every new bucket pointer to NULL, preventing garbage pointers from being dereferenced as linked-list heads","calloc() automatically hashes all keys for you","malloc() cannot allocate arrays of pointers in standard C","calloc() frees the old bucket array automatically"],answer:"calloc() zero-initializes every new bucket pointer to NULL, preventing garbage pointers from being dereferenced as linked-list heads",explanation:"Uninitialized malloc memory contains indeterminate garbage bits. Dereferencing an uninitialized bucket pointer as a Node* causes undefined behavior or SIGSEGV."},{id:16,question:"In `ht_rehash(ht, newCapacity)`, what should the function do if `calloc` for `newBuckets` returns NULL?",options:["Report failure, keep ht->buckets and ht->capacity intact without freeing the old table, and return false","Free ht->buckets immediately and set ht->capacity to newCapacity","Ignore the NULL pointer and write nodes into newBuckets[0]","Decrement ht->size to zero"],answer:"Report failure, keep ht->buckets and ht->capacity intact without freeing the old table, and return false",explanation:"Preserving the existing buckets pointer on allocation failure prevents data loss and avoids dereferencing NULL."},{id:17,question:"Before computing `ht->capacity * 2` in C, why do we check `if (ht->capacity > INT_MAX / 2)`?",options:["To prevent signed integer overflow (Undefined Behavior in C), which could wrap newCapacity negative and corrupt calloc()","Because hash tables cannot hold more than 256 buckets","Because INT_MAX / 2 is always a prime number","To make sure alpha stays above 1.0"],answer:"To prevent signed integer overflow (Undefined Behavior in C), which could wrap newCapacity negative and corrupt calloc()",explanation:"Signed integer overflow is undefined behavior in C and can turn capacity negative, causing negative array sizes or huge unsigned wraps in `(size_t)newCapacity`."},{id:18,question:"Why does standard C use `(double)ht->size / (double)ht->capacity` instead of `ht->size / ht->capacity` when computing alpha?",options:["Because integer division `3 / 4` truncates to `0` in C, which would never trigger a 0.75 threshold check","Because C forbids dividing two int variables","Because casting to double halves the memory usage of the struct","Because integer division rounds 3 / 4 up to 1"],answer:"Because integer division `3 / 4` truncates to `0` in C, which would never trigger a 0.75 threshold check",explanation:"In C, `3 / 4` evaluates to integer `0`. Casting at least one operand to `double` produces `0.75` accurately."},{id:19,question:"An alternative to floating-point division for checking `n / m >= 0.75` in C is integer cross-multiplication. Which condition is mathematically equivalent for positive m?",options:["ht->size * 4 >= ht->capacity * 3","ht->size * 3 >= ht->capacity * 4","ht->size + 3 >= ht->capacity + 4","ht->capacity / 4 >= ht->size / 3"],answer:"ht->size * 4 >= ht->capacity * 3",explanation:"Since m > 0, n / m >= 3 / 4 is equivalent to 4 * n >= 3 * m (provided multiplication does not overflow), avoiding floating-point arithmetic altogether."},{id:20,question:"In a Separate Chaining table with uniform hashing and load factor alpha = 0.75, what is the expected average number of node comparisons for a search?",options:["O(1), specifically around 1 + alpha (fewer than 2 comparisons on average)","O(n), because every bucket must be scanned","O(m), because capacity grows linearly","O(n log n), due to bucket sorting"],answer:"O(1), specifically around 1 + alpha (fewer than 2 comparisons on average)",explanation:"When alpha is bounded by a constant like 0.75, expected chain length is constant (0.75 nodes), so search runs in O(1) expected time."},{id:21,question:"What subtle disadvantage can arise when a hash table always doubles capacity through powers of two (4 -> 8 -> 16 -> 32) using simple `key % m`?",options:["k % (2^p) depends only on the lowest p bits of k, so keys sharing common low bits (like multiples of 8) cluster into the same buckets","Powers of two make calloc() twice as slow","Doubling guarantees alpha will exceed 1.0","Keys become read-only after the third resize"],answer:"k % (2^p) depends only on the lowest p bits of k, so keys sharing common low bits (like multiples of 8) cluster into the same buckets",explanation:"Modulo by a power of two discards upper bits. Production tables either use prime capacities on rehash or apply a bit-mixing hash function before masking with (m - 1)."},{id:22,question:"When is shrinking (halving m -> m / 2) typically triggered in a dynamically shrinking hash table, and why is 0.25 chosen instead of 0.50?",options:["When alpha drops below ~0.25, avoiding thrashing (repeated double-then-halve oscillations) right at a single boundary","When alpha reaches 0.90, to free buckets immediately","After every single ht_delete() call regardless of n","Only when n equals m"],answer:"When alpha drops below ~0.25, avoiding thrashing (repeated double-then-halve oscillations) right at a single boundary",explanation:"If you double at 0.75 and immediately halve at 0.375 or 0.50, alternating insert/delete around the threshold triggers O(n) resizes on every operation. Leaving hysteresis down to 0.25 (or 0.125) prevents thrashing."},{id:23,question:"In `ht_destroy(HashTable *ht)`, what is the mandatory cleanup order to ensure zero Valgrind memory leaks?",options:["Traverse every bucket 0..m-1 to free every linked Node, then free(ht->buckets) and set to NULL, and finally free(ht)","Call free(ht) first, then loop through ht->buckets","Call free(ht->buckets) first; the OS automatically frees every linked Node","Only set ht->size = 0 without calling free()"],answer:"Traverse every bucket 0..m-1 to free every linked Node, then free(ht->buckets) and set to NULL, and finally free(ht)",explanation:"Freeing ht->buckets before freeing the chained Nodes orphans every Node on the heap, causing a definite memory leak. Always free inner nodes bottom-up."},{id:24,question:"Why does `ht_rehash()` free the old `ht->buckets` array only AFTER the bucket migration loop finishes?",options:["Because the loop needs to read the head pointer of every old chain from ht->buckets[i] until all n nodes are moved","Because C forbids calling free() before a for-loop","Because freeing ht->buckets also frees all Node structs","Because newBuckets points inside ht->buckets"],answer:"Because the loop needs to read the head pointer of every old chain from ht->buckets[i] until all n nodes are moved",explanation:"ht->buckets holds the head pointers to all existing chains. Once every chain is traversed and relinked into newBuckets, ht->buckets is safely freed and replaced."},{id:25,question:"In Sukanta Sir's Barrackpore Lab summary, what is the golden rule of dynamic hash table sizing?",options:["Monitor alpha = n / m on every structural insertion, double geometrically (m -> 2m) at the threshold, and rehash every key under the new modulus","Pick a huge fixed array size like 10,000,000 once and never monitor alpha","Use realloc() on the bucket array without touching existing keys","Store all keys in bucket 0 until the program exits"],answer:"Monitor alpha = n / m on every structural insertion, double geometrically (m -> 2m) at the threshold, and rehash every key under the new modulus",explanation:"Monitoring alpha keeps chains/probes short (O(1) expected lookup), geometric doubling guarantees O(1) amortized insertion, and full rehashing preserves lookup correctness."}],Ke=`================================================================================\r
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
`,je=`/**\r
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
`,ce=.75,se=[5,9,13,14,21,6,-3];function de(l,a){const x=l%a;return x<0?x+a:x}function he(l){return Array.from({length:l},()=>[])}function Ge(){const l=u.useRef([]),[a,x]=u.useState(4),[o,M]=u.useState(()=>he(4)),[S,E]=u.useState(0),[g,k]=u.useState(0),[O,j]=u.useState(""),[D,N]=u.useState(null),[f,y]=u.useState(null),[A,b]=u.useState(0),[z,I]=u.useState(["Initialized empty hash table with m = 4 buckets and threshold alpha = 0.75."]);u.useEffect(()=>{const n=new IntersectionObserver(i=>{i.forEach(v=>{v.isIntersecting&&v.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(i=>{i&&n.observe(i)}),()=>n.disconnect()},[]);const B=n=>{n&&!l.current.includes(n)&&l.current.push(n)},R=n=>{I(i=>[n,...i].slice(0,6))},_=n=>{const i=Number.parseInt(n,10);if(Number.isNaN(i))return;const v=de(i,a);if(o[v].includes(i)){N(i),y(null),R(`[UPDATE] Key ${i} already exists in bucket[${v}]. n stays ${S}; alpha remains ${(S/a).toFixed(2)}.`);return}const c=S+1,p=c/a,m=o.map((C,P)=>P===v?[i,...C]:[...C]);if(p>=ce){const C=a,P=C*2,F=he(P),$=[];for(let Y=0;Y<C;Y++)for(const W of m[Y]){const K=de(W,P);F[K].push(W),$.push({key:W,oldIdx:Y,newIdx:K,moved:Y!==K})}x(P),M(F),E(c),k(Y=>Y+1),N(i),y({triggerKey:i,oldM:C,newM:P,triggerAlpha:p,newAlpha:c/P,migrations:$}),R(`[REHASH #${g+1}] Inserted ${i} -> bucket[${v}] (mod ${C}), alpha hit ${p.toFixed(2)} >= ${ce.toFixed(2)}. Resized m: ${C} -> ${P} (new alpha = ${(c/P).toFixed(3)}).`)}else M(m),E(c),N(i),y(null),R(`[INSERT] Key ${i} -> bucket[${v}] (${i} mod ${a} = ${v}) | n=${c}, m=${a}, alpha=${p.toFixed(2)}`)},H=n=>{n.preventDefault(),O.trim()!==""&&(_(O.trim()),j(""))},d=()=>{const n=se[A%se.length];_(n),b(i=>i+1)},T=n=>{const i=de(n,a);if(!o[i].includes(n))return;const v=o.map((c,p)=>p===i?c.filter(m=>m!==n):c),r=S-1;M(v),E(r),y(null),D===n&&N(null),R(`[DELETE] Removed key ${n} from bucket[${i}]. n=${r}, m=${a}, alpha=${(r/a).toFixed(2)} (no shrink needed).`)},L=()=>{x(4),M(he(4)),E(0),k(0),j(""),N(null),y(null),b(0),I(["Table reset to initial capacity m = 4 buckets, n = 0, threshold alpha = 0.75."])},s=S/a,h=Math.min(100,Math.round(s*100)),w=Math.ceil(a*ce),t=Math.max(0,w-S);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚖️"}),e.jsx("span",{children:"DSA Segment 2 · Topic 3"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Load Factor Management: Monitoring α = n/m, Dynamic Array Doubling, and Full Table Rehashing in C"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why a fixed-size hash table slows down under crowding, why simply calling"," ",e.jsx("code",{className:"text-amber-300 font-mono",children:"realloc()"})," breaks lookups, and how doubling capacity with full rehashing keeps average lookup at"," ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"}),"."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-203"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Plain-English Analogy & Classroom Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor Sukanta Hui with Swadeep, Tuhina, Abhronila & Debangshu"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🎒"})," Plain-English Analogy: The Growing Cubby Rack"]}),e.jsxs("p",{children:["Imagine a busy coaching center locker room with"," ",e.jsx("strong",{className:"text-sky-300",children:"m = 4 numbered cubbies (0, 1, 2, 3)"}),". Every student places their bag in cubby"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"roll_no % 4"}),". When only 1 or 2 bags are stored (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"α = 0.25 or 0.50"}),"), grabbing your bag takes one glance."]}),e.jsxs("p",{children:["Once 3 bags sit in 4 cubbies (",e.jsx("code",{className:"text-amber-300 font-mono",children:"α = 3/4 = 0.75"}),"), collisions pile up and students waste time digging through stacks. So the caretaker brings in a"," ",e.jsx("strong",{className:"text-emerald-300",children:"double-sized 8-cubby rack (m = 8)"}),". Crucially, you cannot just tape cubbies 4–7 onto the end and leave old bags where they are—because Roll #5 belonged in cubby"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"5 % 4 = 1"})," yesterday, whereas today on the 8-cubby rack,"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"5 % 8 = 5"}),"! Every existing bag must be re-tagged and placed under"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:"mod 8"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, in C we already know ',e.jsx("code",{className:"font-mono text-cyan-300",children:"realloc()"})," grows a dynamic array. Why can't we just call ",e.jsx("code",{className:"font-mono text-amber-300",children:"realloc(buckets, 2 * m)"}),' and memset the new half to NULL?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Great trap to catch early, Swadeep! Suppose key 5 was placed at ',e.jsx("code",{className:"font-mono",children:"5 % 4 = 1"}),". After doubling m to 8, ",e.jsx("code",{className:"font-mono",children:"ht_search(5)"})," looks at ",e.jsx("code",{className:"font-mono",children:"5 % 8 = 5"}),'. If key 5 is still sitting in bucket 1, search checks empty bucket 5 and falsely says ‘Not Found’!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"Oh! So every single existing key has to be re-hashed with the new modulus ',e.jsx("code",{className:"font-mono",children:"newM"}),"—some keys stay put (like ",e.jsx("code",{className:"font-mono",children:"9 % 4 = 1"})," and ",e.jsx("code",{className:"font-mono",children:"9 % 8 = 1"}),"), while others jump to ",e.jsx("code",{className:"font-mono",children:"oldIdx + oldM"})," (like ",e.jsx("code",{className:"font-mono",children:"5: 1 → 5"}),')!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Wait—if rehashing visits all ',e.jsx("code",{className:"font-mono",children:"n"})," keys, doesn't that ruin our ",e.jsx("code",{className:"font-mono",children:"O(1)"}),' insert speed?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Only for that one rare resize step! Because we ',e.jsx("strong",{children:"double"})," m each time (4 → 8 → 16 → 32), the gaps between rehashes also double. Summing all node moves for N inserts gives ",e.jsx("code",{className:"font-mono",children:"4 + 8 + ... + N < 2N"}),"—so averaged over N inserts, each insert still pays ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1) amortized"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsxs("em",{children:[`"And in C, during rehash we shouldn't `,e.jsx("code",{className:"font-mono",children:"malloc"})," brand-new nodes—we just save ",e.jsx("code",{className:"font-mono",children:"curr->next"}),", relink the existing heap ",e.jsx("code",{className:"font-mono",children:"Node*"})," into ",e.jsx("code",{className:"font-mono",children:"newBuckets[newIdx]"}),", and ",e.jsx("code",{className:"font-mono",children:"free()"}),' only the old bucket pointer array!"']})]})]})]})]})]})}),e.jsx("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive Load Factor (α = n / m) & Rehash Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Start at m = 4 · Watch α climb toward 0.75 · Observe automatic 2× resize & mod newM key migration"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Keys (n): ",e.jsx("strong",{className:"text-white",children:S})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Buckets (m): ",e.jsx("strong",{className:"text-white",children:a})]}),e.jsxs("div",{className:`px-3 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${s>=.5?"border-amber-500/60 text-amber-300":"border-emerald-500/50 text-emerald-300"}`,children:["α = n/m: ",e.jsx("strong",{className:"text-white",children:s.toFixed(3)})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-300",children:["Rehashes: ",e.jsx("strong",{className:"text-white",children:g})]})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"text-slate-300",children:["Load Factor Gauge: ",e.jsxs("strong",{className:"text-cyan-300",children:[S," / ",a," = ",s.toFixed(3)]})]}),e.jsxs("span",{className:"text-amber-300",children:["Threshold = 0.75 (",t," insert",t===1?"":"s"," until next 2× resize to m = ",a*2,")"]})]}),e.jsxs("div",{className:"relative h-4 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:[e.jsx("div",{className:`h-full transition-all duration-300 rounded-full ${s>=.5?"bg-gradient-to-r from-cyan-500 to-amber-400":"bg-gradient-to-r from-emerald-500 to-cyan-400"}`,style:{width:`${h}%`}}),e.jsx("div",{className:"absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]",style:{left:"75%"},title:"Threshold alpha = 0.75"})]}),e.jsxs("div",{className:"flex justify-between text-[10px] font-mono text-slate-500",children:[e.jsx("span",{children:"0.00 (Empty)"}),e.jsx("span",{children:"0.50 (Healthy)"}),e.jsx("span",{className:"text-amber-400 font-bold",children:"0.75 (Auto-Rehash Trigger)"}),e.jsx("span",{children:"1.00"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("form",{onSubmit:H,className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:O,onChange:n=>j(n.target.value),placeholder:"Enter int key",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-400 font-mono w-32"}),e.jsx("button",{type:"submit",className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 cursor-pointer",children:"+ Insert Key"})]}),e.jsxs("button",{type:"button",onClick:d,className:"px-4 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition-all cursor-pointer",children:["Step Preset (Next: ",se[A%se.length],")"]}),e.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:[5,9,13,14,21].map(n=>e.jsxs("button",{type:"button",onClick:()=>_(n),className:"px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-sky-300 transition-colors cursor-pointer",title:`Insert key ${n}`,children:["+",n]},n))}),e.jsx("button",{type:"button",onClick:L,className:"ml-auto px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 transition-colors cursor-pointer",children:"Reset (m = 4)"})]}),f&&e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/50 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-sm font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"}),e.jsxs("span",{children:["Rehash Triggered by Key ",f.triggerKey,": m doubled"," ",f.oldM," → ",f.newM," (α dropped"," ",f.triggerAlpha.toFixed(2)," →"," ",f.newAlpha.toFixed(3),")"]})]}),e.jsxs("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/40",children:["All ",f.migrations.length," keys re-indexed under mod ",f.newM]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2",children:f.migrations.map(n=>e.jsxs("div",{className:`px-3 py-2 rounded-lg border font-mono text-xs flex items-center justify-between ${n.moved?"bg-slate-950/90 border-amber-500/50 text-amber-200":"bg-slate-950/90 border-emerald-500/40 text-emerald-200"}`,children:[e.jsxs("span",{children:["key ",e.jsx("strong",{children:n.key}),": ",n.oldIdx," → ",n.newIdx]}),e.jsx("span",{className:`text-[10px] px-1.5 py-0.5 rounded font-bold ${n.moved?"bg-amber-500/20 text-amber-300":"bg-emerald-500/20 text-emerald-300"}`,children:n.moved?"MOVED":"STAYED"})]},n.key))}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Why did some keys move while others stayed? Under"," ",e.jsxs("code",{className:"font-mono text-cyan-300",children:["mod ",f.oldM]}),", keys in bucket"," ",e.jsx("code",{className:"font-mono",children:"i"})," satisfy"," ",e.jsxs("code",{className:"font-mono",children:["k = q × ",f.oldM," + i"]}),". When capacity doubles to"," ",e.jsx("code",{className:"font-mono text-cyan-300",children:f.newM}),", even quotients"," ",e.jsx("code",{className:"font-mono",children:"q"})," stay at ",e.jsx("code",{className:"font-mono",children:"i"}),", while odd quotients"," ",e.jsx("code",{className:"font-mono",children:"q"})," jump to ",e.jsxs("code",{className:"font-mono",children:["i + ",f.oldM]}),"!"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider",children:[e.jsxs("span",{children:["Heap Bucket Array: ",e.jsxs("code",{className:"text-cyan-400 normal-case",children:["Node *buckets[",a,"]"]})]}),e.jsx("span",{className:"font-mono text-[11px] text-slate-500 normal-case",children:"Click × on a key pill to delete and test α drop"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:o.map((n,i)=>e.jsxs("div",{className:`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all ${n.length>1?"bg-slate-900/90 border-amber-500/40":n.length===1?"bg-slate-900/80 border-cyan-500/30":"bg-slate-950/60 border-slate-800/80"}`,children:[e.jsxs("div",{className:"shrink-0 w-20 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-center font-mono text-xs text-sky-300",children:["[",i,"]"]}),e.jsx("div",{className:"flex flex-wrap items-center gap-1.5 min-h-[28px]",children:n.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-600",children:"NULL"}):n.map((v,r)=>{const c=v===D;return e.jsxs(pe.Fragment,{children:[e.jsxs("span",{className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${c?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-800 border-slate-700 text-slate-200"}`,title:`hashIndex(${v}, ${a}) = ${i}`,children:[e.jsx("span",{children:v}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["(",v,"%",a,"=",i,")"]}),e.jsx("button",{type:"button",onClick:()=>T(v),className:"text-slate-400 hover:text-rose-400 font-bold cursor-pointer","aria-label":`Delete key ${v}`,children:"×"})]}),r<n.length-1&&e.jsx("span",{className:"text-cyan-600 text-xs font-mono",children:"→"})]},v)})})]},i))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1.5 font-mono text-xs",children:[e.jsx("div",{className:"text-[11px] uppercase tracking-wider text-slate-500",children:"Execution Trace Log"}),z.map((n,i)=>e.jsx("div",{className:i===0?n.startsWith("[REHASH")?"text-amber-300 font-semibold":"text-cyan-300 font-semibold":"text-slate-500",children:n},i))]})]})}),e.jsxs("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics: Load Factor, Doubling & Rehashing"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Monitoring α = n / m"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["The load factor ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"α = n / m"})," measures average keys per bucket. In Separate Chaining, expected search time is"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1 + α)"}),". In Open Addressing, probes blow up near"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"1 / (1 - α)"})," as"," ",e.jsx("code",{className:"font-mono",children:"α → 1.0"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Always cast in C: ",e.jsx("code",{className:"font-mono text-slate-300",children:"(double)ht->size / ht->capacity"})," (integer ",e.jsx("code",{className:"font-mono",children:"3 / 4"})," truncates to ",e.jsx("code",{className:"font-mono",children:"0"}),"!)."]}),e.jsxs("li",{children:["Typical threshold: ",e.jsx("code",{className:"font-mono text-amber-300",children:"0.75"})," (or ",e.jsx("code",{className:"font-mono",children:"0.50–0.70"})," for Open Addressing)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Why Modulo Shifts on Resize"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Hash placement depends directly on ",e.jsx("code",{className:"font-mono text-sky-300",children:"m"}),". Doubling"," ",e.jsx("code",{className:"font-mono",children:"m → 2m"})," splits every old bucket ",e.jsx("code",{className:"font-mono",children:"i"})," into two new buckets:"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"i"})," and"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"i + m"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("code",{className:"font-mono text-slate-300",children:"9 % 4 = 1"})," and ",e.jsx("code",{className:"font-mono text-emerald-300",children:"9 % 8 = 1"})," (stays)."]}),e.jsxs("li",{children:[e.jsx("code",{className:"font-mono text-slate-300",children:"5 % 4 = 1"})," but ",e.jsx("code",{className:"font-mono text-amber-300",children:"5 % 8 = 5"})," (moves to ",e.jsx("code",{className:"font-mono",children:"1 + 4"}),")."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Why 2× Doubling Gives O(1) Amortized"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Growing linearly (e.g., ",e.jsx("code",{className:"font-mono",children:"+4"})," slots each time) causes"," ",e.jsx("code",{className:"font-mono",children:"Θ(N²)"})," total rehash work across ",e.jsx("code",{className:"font-mono",children:"N"})," inserts. Geometric doubling (",e.jsx("code",{className:"font-mono",children:"m → 2m"}),") spaces rehashes exponentially farther apart."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Total relocations for N inserts: ",e.jsx("code",{className:"font-mono text-emerald-300",children:"4 + 8 + 16 + ... + N < 2N"}),"."]}),e.jsxs("li",{children:["Total ",e.jsx("code",{className:"font-mono",children:"O(N)"})," rehash work ÷ ",e.jsx("code",{className:"font-mono",children:"N"})," inserts = ",e.jsx("code",{className:"font-mono text-emerald-300",children:"O(1) amortized"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Zero-Leak Node Relinking in C"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["During ",e.jsx("code",{className:"font-mono text-cyan-300",children:"ht_rehash()"}),", allocate only the new pointer array with"," ",e.jsx("code",{className:"font-mono",children:"calloc(newM, sizeof(Node *))"}),", then detach and relink existing"," ",e.jsx("code",{className:"font-mono",children:"Node*"})," structs without calling ",e.jsx("code",{className:"font-mono",children:"malloc"})," per node."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Always save ",e.jsx("code",{className:"font-mono text-slate-300",children:"Node *nextNode = curr->next;"})," before modifying ",e.jsx("code",{className:"font-mono",children:"curr->next"}),"."]}),e.jsxs("li",{children:["Free old ",e.jsx("code",{className:"font-mono",children:"ht->buckets"})," only after migrating every chain."]})]})]})]})]}),e.jsxs("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Corner Cases & Production Pitfalls in C"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"1. Negative Keys in C Modulo (-3 % 4 == -3)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["In C, ",e.jsx("code",{className:"font-mono",children:"-3 % 4"})," returns ",e.jsx("code",{className:"font-mono text-rose-400",children:"-3"}),", causing an out-of-bounds read at ",e.jsx("code",{className:"font-mono",children:"buckets[-3]"}),". Normalize with"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"int r = key % m; return (r < 0) ? r + m : r;"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"2. Duplicate Key Updates Must Not Increment n"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Updating an existing key overwrites ",e.jsx("code",{className:"font-mono",children:"curr->value"})," in place. Because no new entry is added, ",e.jsx("code",{className:"font-mono",children:"ht->size"})," stays constant and must not trigger a rehash."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"3. OOM Guard & Capacity Overflow (INT_MAX / 2)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["If ",e.jsx("code",{className:"font-mono",children:"calloc()"})," returns ",e.jsx("code",{className:"font-mono",children:"NULL"}),", keep the old ",e.jsx("code",{className:"font-mono",children:"ht->buckets"})," intact instead of crashing or leaking data. Guard"," ",e.jsx("code",{className:"font-mono",children:"ht->capacity > INT_MAX / 2"})," before doubling."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 font-mono",children:"4. Tombstone Bloat & Shrink Hysteresis"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["In Open Addressing, ",e.jsx("code",{className:"font-mono",children:"DELETED"})," tombstones count toward probe load ",e.jsx("code",{className:"font-mono",children:"(n + tombstones) / m"})," until a rehash clears them. If shrinking on delete, only halve near"," ",e.jsx("code",{className:"font-mono",children:"α < 0.25"})," to avoid double/halve thrashing."]})]})]})]}),e.jsxs("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Complexity Summary (Bounded α < 0.75)"]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-950 text-cyan-300 font-mono uppercase text-xs border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-3",children:"Operation"}),e.jsx("th",{className:"px-4 py-3",children:"Average / Amortized"}),e.jsx("th",{className:"px-4 py-3",children:"Worst Case"}),e.jsx("th",{className:"px-4 py-3",children:"Notes"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Insert (no rehash)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-emerald-300",children:"O(1) expected"}),e.jsx("td",{className:"px-4 py-3 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"px-4 py-3",children:"O(n) only if all keys collide into one chain"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Insert (with 2× rehash)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-emerald-300",children:"O(1) amortized"}),e.jsx("td",{className:"px-4 py-3 font-mono text-amber-300",children:"O(n + m)"}),e.jsx("td",{className:"px-4 py-3",children:"Single resize step visits m buckets & n nodes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Search / Delete"}),e.jsx("td",{className:"px-4 py-3 font-mono text-emerald-300",children:"O(1 + α) = O(1)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-amber-300",children:"O(n)"}),e.jsx("td",{className:"px-4 py-3",children:"Keeping α < 0.75 bounds average chain < 1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-4 py-3 font-semibold text-sky-300",children:"Auxiliary Space"}),e.jsx("td",{className:"px-4 py-3 font-mono text-cyan-300",children:"O(n + m)"}),e.jsx("td",{className:"px-4 py-3 font-mono text-cyan-300",children:"O(n + m)"}),e.jsx("td",{className:"px-4 py-3",children:"During rehash: temporary O(2m) pointer array"})]})]})]})})]}),e.jsxs("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(te,{code:je,initialCode:je,title:"LoadFactorManagementMonitoringDemo.c"})]}),e.jsx("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(X,{title:"Load Factor & Rehashing Mastery Quiz",subtitle:"25 concept and C-implementation questions to test your grasp of alpha = n/m and dynamic resizing",questions:We})}),e.jsx("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:Ke,title:"DSA Topic 3 Note: Load Factor Management & Dynamic Rehashing in C"})}),e.jsx("section",{ref:B,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Load Factor Management & Rehashing in C",note:"Never forget why a hash table needs full rehashing instead of realloc(): changing m changes every key's modulo bucket! Monitor alpha = n/m, double m geometrically for O(1) amortized inserts, and relink existing heap nodes cleanly with zero leaks."})})]})]})}const at=Object.freeze(Object.defineProperty({__proto__:null,default:Ge},Symbol.toStringTag,{value:"Module"})),Ve=[{id:1,question:"Why does setting a deleted slot directly to EMPTY break lookup correctness in a linear-probing hash table?",options:["Search stops as soon as it sees EMPTY, prematurely terminating the probe chain before reaching colliding keys stored further down","EMPTY slots automatically trigger a full table memory reallocation","The hash function returns a different modulo value after deletion","Linear probing only works when the table is 100% full"],answer:"Search stops as soon as it sees EMPTY, prematurely terminating the probe chain before reaching colliding keys stored further down",explanation:"In linear probing, a key pushed past its home index due to a collision relies on every earlier slot in its probe chain remaining non-EMPTY. Wiping a slot to EMPTY severs that chain and causes false-negative lookups."},{id:2,question:"Suppose M = 8, h(k) = k % 8. We insert 10 (slot 2) and then 18 (collides at slot 2, placed at slot 3). If key 10 is naively deleted by marking slot 2 as EMPTY, what happens on search(18)?",options:["It probes slot 2, sees EMPTY, and falsely returns NOT FOUND even though 18 is still at slot 3","It jumps directly to slot 3 and finds 18 in 1 probe","It overwrites slot 3 with 10","It enters an infinite loop at slot 2"],answer:"It probes slot 2, sees EMPTY, and falsely returns NOT FOUND even though 18 is still at slot 3",explanation:"Search(18) hashes to 18 % 8 = 2. Seeing EMPTY at slot 2 signals that no collision chain ever passed through slot 2, so the search stops and misses 18 sitting at slot 3."},{id:3,question:"What are the three distinct slot states required by the Tombstone Deletion Pattern in open addressing?",options:["EMPTY (never used), OCCUPIED (active entry), and DELETED / TOMBSTONE (previously occupied, now deleted)","READ, WRITE, and EXECUTE","HEAD, TAIL, and NULL","LOCKED, UNLOCKED, and SHARED"],answer:"EMPTY (never used), OCCUPIED (active entry), and DELETED / TOMBSTONE (previously occupied, now deleted)",explanation:"Separating 'never used' (EMPTY) from 'used then removed' (DELETED/TOMBSTONE) allows search to stop at EMPTY while continuing past DELETED slots."},{id:4,question:"During a lookup (search) operation in a linear-probing table with tombstones, what should the algorithm do when it encounters a TOMBSTONE (SLOT_DELETED) slot?",options:["Treat it as a bridge and keep probing to the next slot in the probe sequence","Stop immediately and return NOT FOUND","Convert the TOMBSTONE back to EMPTY immediately","Reset the probe counter back to index 0"],answer:"Treat it as a bridge and keep probing to the next slot in the probe sequence",explanation:"A tombstone means another key may have collided at this slot earlier and been placed further down the probe sequence, so search must continue probing past it."},{id:5,question:"During a delete(key) operation using tombstones, what happens if the probe sequence encounters an existing TOMBSTONE before finding the target key?",options:["It skips over the existing TOMBSTONE and continues probing until it finds the key or hits EMPTY","It deletes the TOMBSTONE again and returns true","It stops immediately and reports key not found","It shifts the entire array one index to the left"],answer:"It skips over the existing TOMBSTONE and continues probing until it finds the key or hits EMPTY",explanation:"Delete begins with the exact same lookup rule as search: it must step past OCCUPIED non-matches and TOMBSTONE slots until it either finds the target key or reaches EMPTY."},{id:6,question:"Why is it a critical bug for insert(key, val) to stop and write immediately at the first TOMBSTONE slot it encounters without probing further?",options:["The same key might already exist further down the probe chain, which would create duplicate copies of the key in the table","Tombstone slots are read-only in C memory","Writing to a tombstone slot always causes integer overflow","It deletes the next OCCUPIED slot automatically"],answer:"The same key might already exist further down the probe chain, which would create duplicate copies of the key in the table",explanation:"If key 18 sits at slot 3 and slot 2 is a tombstone, inserting 18 again must update slot 3 rather than placing a second copy of 18 into slot 2. Insert must remember the first tombstone and continue probing until EMPTY (or key match)."},{id:7,question:"What is the correct insertion algorithm when a TOMBSTONE is encountered before an EMPTY slot?",options:["Record the index of the first TOMBSTONE seen, keep probing until key match (update) or EMPTY, then insert into that first TOMBSTONE if key was not found","Ignore all tombstones and always insert into the EMPTY slot","Record the last TOMBSTONE seen and stop as soon as two tombstones are passed","Rehash the table on every single insertion"],answer:"Record the index of the first TOMBSTONE seen, keep probing until key match (update) or EMPTY, then insert into that first TOMBSTONE if key was not found",explanation:"Tracking the first tombstone lets you place a genuinely new key as close to its home slot as possible while still verifying no duplicate exists further down the chain."},{id:8,question:"When a new key is inserted into a TOMBSTONE slot, how must the table counters be updated?",options:["Increment live size by 1 and decrement tombstone count by 1","Increment both live size and tombstone count by 1","Keep both counters unchanged","Decrement live size by 1 and set capacity to 0"],answer:"Increment live size by 1 and decrement tombstone count by 1",explanation:"Reusing a TOMBSTONE converts a deleted slot into an OCCUPIED slot, so tombstones decreases by 1 and active size increases by 1."},{id:9,question:"What is 'tombstone pollution' (or tombstone accumulation) in an open-addressed hash table?",options:["Repeated insertions and deletions leave many SLOT_DELETED markers that lengthen probe chains even when the number of live keys is small","Heap memory leaks caused by calling malloc without free","Compiler warnings from unused enum constants","Hash collisions caused by prime table capacities"],answer:"Repeated insertions and deletions leave many SLOT_DELETED markers that lengthen probe chains even when the number of live keys is small",explanation:"Because searches must probe past tombstones, a table with 15% live keys and 70% tombstones behaves almost as slowly as an 85%-full table."},{id:10,question:"Which load-factor metric accurately reflects probe length and should trigger rehashing in a tombstone-based hash table?",options:["Effective load factor (size + tombstones) / capacity","Live-only load factor size / capacity","Tombstone-only ratio tombstones / size","Capacity divided by sizeof(int)"],answer:"Effective load factor (size + tombstones) / capacity",explanation:"Both OCCUPIED and DELETED slots force probes to keep moving. Measuring (size + tombstones) / capacity ensures rehashing happens before probe lengths degrade."},{id:11,question:"What happens if every EMPTY slot in a hash table gets replaced by OCCUPIED or TOMBSTONE slots and a search loop only terminates on SLOT_EMPTY?",options:["An unsuccessful search loops infinitely around the table unless bounded by at most capacity steps","The CPU automatically breaks out of the while loop","Search finishes in O(1) time by jumping to index -1","The operating system clears the tombstones automatically"],answer:"An unsuccessful search loops infinitely around the table unless bounded by at most capacity steps",explanation:"If zero EMPTY slots remain, a `while (slot != EMPTY)` loop has no stopping condition when a key is absent. Always bound probing with `for (step = 0; step < capacity; step++)`."},{id:12,question:"If (size + tombstones) / capacity exceeds the 0.70 threshold purely because tombstones accumulated while live size is still small (e.g., size < capacity / 2), what is the smartest rehash capacity choice?",options:["Rehash into a fresh table of the same capacity (no doubling needed) to purge all tombstones","Shrink the capacity to 1 slot","Leave the tombstones in place and disable insertions","Convert the table into a binary search tree"],answer:"Rehash into a fresh table of the same capacity (no doubling needed) to purge all tombstones",explanation:"Rehashing only live OCCUPIED entries into a fresh table of the same size resets tombstones to 0 without wasting extra RAM on unnecessary capacity doubling."},{id:13,question:"What happens to TOMBSTONE slots during a full table rehash?",options:["They are skipped and discarded; only OCCUPIED entries are re-inserted into a clean table of EMPTY slots","They are copied into the new table at the same indices","They are converted into OCCUPIED entries with key 0","They are moved to a separate linked list"],answer:"They are skipped and discarded; only OCCUPIED entries are re-inserted into a clean table of EMPTY slots",explanation:"Rehashing rebuilds probe chains from scratch using only live keys, which cleanly purges all tombstones and restores short lookup chains."},{id:14,question:"Why is an explicit `SlotState` enum (`SLOT_EMPTY`, `SLOT_OCCUPIED`, `SLOT_DELETED`) generally safer in C than sentinel key values like `-1` and `-2`?",options:["An explicit enum allows every possible integer—including 0, -1, and -2—to be stored as a valid user key without collisions","Enums execute arithmetic twice as fast as integers","Sentinel values cannot be compared with == in C","Enums eliminate the need to allocate an array"],answer:"An explicit enum allows every possible integer—including 0, -1, and -2—to be stored as a valid user key without collisions",explanation:"Using magic sentinel keys fails whenever valid application data happens to equal -1 or -2. An explicit state field keeps the entire key domain intact."},{id:15,question:"In C, why should hash index calculation for signed `int` keys normalize negative remainders using `((key % M) + M) % M` (or `if (r < 0) r += M`)?",options:["Because C's `%` operator can return a negative remainder for negative keys, which would cause an out-of-bounds array index","Because C forbids applying `%` to prime capacities","Because adding M converts linear probing into quadratic probing","Because negative keys always hash to tombstones"],answer:"Because C's `%` operator can return a negative remainder for negative keys, which would cause an out-of-bounds array index",explanation:"In C99/C11, `-10 % 8` evaluates to `-2`. Indexing `slots[-2]` is undefined behavior (buffer underflow); adding `M` normalizes it to valid index `6`."},{id:16,question:"Does the Tombstone Deletion Pattern also work for Quadratic Probing and Double Hashing, or only Linear Probing?",options:["It works uniformly for Linear Probing, Quadratic Probing, and Double Hashing","It works only for Linear Probing because Quadratic Probing never collides","It works only for Separate Chaining linked lists","It fails on Double Hashing unless M is a power of 2"],answer:"It works uniformly for Linear Probing, Quadratic Probing, and Double Hashing",explanation:"Any open-addressing probe sequence `h(k, i)` relies on non-EMPTY markers to preserve downstream probe paths, making tombstones a universal open-addressing deletion technique."},{id:17,question:"What is the main alternative to Tombstone deletion in Linear Probing that avoids leaving any deleted markers behind?",options:["Backward-Shift Deletion, which shifts subsequent displaced keys backward into the vacated slot when valid","Forward-Shift Deletion, which moves keys toward the end of RAM","Lazy Garbage Collection via signal handlers","Converting the array into a doubly linked list on every delete"],answer:"Backward-Shift Deletion, which shifts subsequent displaced keys backward into the vacated slot when valid",explanation:"Backward-shift deletion closes the hole immediately by shifting displaced keys that can legally move backward, avoiding tombstones—but it is specific to linear probing and does not generalize easily to double hashing."},{id:18,question:"In a table of size M = 8, keys 2, 10, 18 all have h(k) = 2 and sit at slots 2, 3, 4. Key 10 (slot 3) is deleted with a TOMBSTONE. How many probes does search(18) take?",options:["3 probes (slot 2 -> slot 3 TOMBSTONE -> slot 4 FOUND)","1 probe (slot 4 directly)","2 probes (slot 2 -> stops at slot 3)","8 probes (full scan)"],answer:"3 probes (slot 2 -> slot 3 TOMBSTONE -> slot 4 FOUND)",explanation:"Search(18) starts at h(18) = 2 (sees key 2), probes slot 3 (sees TOMBSTONE, continues), and checks slot 4 where it finds 18 on the 3rd probe."},{id:19,question:"How does Separate Chaining handle deletion compared to Open Addressing?",options:["Separate Chaining simply unlinks and frees the node from the bucket's linked list without needing tombstones","Separate Chaining requires two tombstones per deleted node","Separate Chaining forbids deletion completely","Separate Chaining must rehash the entire table on every delete"],answer:"Separate Chaining simply unlinks and frees the node from the bucket's linked list without needing tombstones",explanation:"In Separate Chaining, colliding keys share an explicit linked list rather than borrowing neighboring array slots, so unlinking one node never breaks access to later nodes."},{id:20,question:"In `ht_destroy(HashTable **ht_ref)`, why should `ht->slots` be freed BEFORE freeing `ht` itself?",options:["Freeing `ht` first would make `ht->slots` a use-after-free read or leak the slots array pointer","The C compiler refuses to free structs containing pointers","`free(ht)` automatically frees every nested heap pointer recursively","Freeing `slots` first compacts the CPU cache"],answer:"Freeing `ht` first would make `ht->slots` a use-after-free read or leak the slots array pointer",explanation:"C's `free()` is shallow—it only releases the struct block, not heap arrays pointed to inside it. Always free inner owned buffers (`ht->slots`) before freeing the outer struct (`ht`)."},{id:21,question:"If a hash table uses linear probing with effective load factor alpha_eff = (n + t) / M kept strictly below 0.70, what is the expected average-case time complexity of delete(k)?",options:["O(1) expected time","O(M log M) expected time","O(M^2) expected time","O(2^M) expected time"],answer:"O(1) expected time",explanation:"With bounded effective load factor below 0.70, expected probe chain length is a small constant (~2.5-3.3 probes), giving O(1) expected time for search, insert, and tombstone delete."},{id:22,question:"What happens in the C `ht_insert` function if a key already exists in the table at slot 5 and a TOMBSTONE sits at slot 2 along the same probe path?",options:["It updates the value at slot 5 in-place and leaves the TOMBSTONE at slot 2 untouched","It deletes slot 5 and moves the key to slot 2","It writes a duplicate copy into slot 2 and keeps slot 5","It returns false because a tombstone was seen"],answer:"It updates the value at slot 5 in-place and leaves the TOMBSTONE at slot 2 untouched",explanation:"Updating an existing key in-place preserves key uniqueness and avoids extra slot mutations."},{id:23,question:"Suppose `ht_rehash` allocates `new_slots` with `malloc` and `malloc` returns `NULL`. What must `ht_rehash` do to keep the hash table safe?",options:["Return `false` immediately without freeing `old_slots` or overwriting `ht->slots`, preserving existing data","Free `old_slots` anyway and set `ht->slots = NULL`","Continue writing entries into address 0x0","Increment `ht->capacity` without allocating memory"],answer:"Return `false` immediately without freeing `old_slots` or overwriting `ht->slots`, preserving existing data",explanation:"Checking allocation success before mutating `ht->slots` guarantees strong exception-style safety in C: no data loss and no NULL dereference on out-of-memory."},{id:24,question:"Why does Open Addressing with Tombstones still outperform Separate Chaining on modern CPUs for read-heavy workloads when tombstones are periodically purged?",options:["Linear probing scans contiguous array slots inside a single 64-byte CPU cache line, avoiding pointer-chasing cache misses","Open Addressing never experiences any hash collisions","Separate Chaining cannot store integer keys","Tombstones compress memory by 90%"],answer:"Linear probing scans contiguous array slots inside a single 64-byte CPU cache line, avoiding pointer-chasing cache misses",explanation:"Contiguous `HashSlot` arrays enjoy hardware spatial locality: probing slots 2, 3, and 4 often hits the exact same L1 cache line already fetched from RAM."},{id:25,question:"During a `search` operation, when can you safely conclude that a key is definitely NOT in the hash table?",options:["The first time the probe sequence encounters a SLOT_EMPTY slot (or after probing all M slots without finding it)","The first time the probe sequence encounters a SLOT_DELETED tombstone","Whenever the key's home slot holds a different OCCUPIED key","Only after rehashing the entire table"],answer:"The first time the probe sequence encounters a SLOT_EMPTY slot (or after probing all M slots without finding it)",explanation:"Because inserts never skip over a SLOT_EMPTY slot, hitting SLOT_EMPTY proves the key could never have been placed further down the probe chain."}],Qe=`================================================================================\r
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
`,we=`/**\r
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
`,q=8,ne=l=>(l%q+q)%q;function Ee(){return Array.from({length:q},(l,a)=>({index:a,state:"EMPTY",key:null,home:null,wasDeleted:!1}))}function me(){const l=Ee();return l[2]={index:2,state:"OCCUPIED",key:10,home:2,wasDeleted:!1},l[3]={index:3,state:"OCCUPIED",key:18,home:2,wasDeleted:!1},l}function Je(){const l=u.useRef([]),[a,x]=u.useState(me),[o,M]=u.useState("TOMBSTONE"),[S,E]=u.useState("18"),[g,k]=u.useState([]),[O,j]=u.useState(null),[D,N]=u.useState({type:"info",text:"Slots 2 (key 10) and 3 (key 18) are pre-loaded with a collision at h(k) = k % 8 = 2. Try Step 2: Delete Slot 2!"});u.useEffect(()=>{const s=new IntersectionObserver(h=>{h.forEach(w=>{w.isIntersecting&&w.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(h=>{h&&s.observe(h)}),()=>s.disconnect()},[]);const f=s=>{s&&!l.current.includes(s)&&l.current.push(s)},y=(s,h,w)=>{const t=ne(h),n=[];let i=-1,v=!1;for(let r=0;r<q;r++){const c=(t+r)%q,p=s[c];if(p.state==="EMPTY"){const m=s.some(C=>C.state==="OCCUPIED"&&C.key===h);v=m,n.push({idx:c,state:"EMPTY",action:m?"Hit EMPTY (wiped deleted slot!) → STOP prematurely! Chain broken!":"Hit EMPTY → STOP (key is not in table).",outcome:m?"broken":"stop"});break}if(p.state==="OCCUPIED"){if(p.key===h){i=c,n.push({idx:c,state:"OCCUPIED",action:`Slot [${c}] holds key ${p.key} == ${h} → FOUND!`,outcome:"found"});break}n.push({idx:c,state:"OCCUPIED",action:`Slot [${c}] holds key ${p.key} ≠ ${h} → keep probing`,outcome:"skip"})}else p.state==="TOMBSTONE"&&n.push({idx:c,state:"TOMBSTONE",action:`Slot [${c}] is TOMBSTONE (DELETED) → bridge across & keep probing!`,outcome:"bridge"})}k(n),j(h),N(i!==-1?{type:"success",text:`[${w}] Search(${h}) starting at h(${h})=${t}: FOUND at Slot [${i}] in ${n.length} probe(s)!`}:v?{type:"error",text:`[${w}] Search(${h}) FAILED at Slot [${n[n.length-1].idx}]! Naive EMPTY severed the probe chain—key ${h} is stranded further down!`}:{type:"warn",text:`[${w}] Search(${h}) starting at h(${h})=${t}: NOT FOUND after ${n.length} probe(s).`})},A=s=>{if(s===o)return;M(s);const h=a.map(w=>w.wasDeleted?s==="NAIVE_EMPTY"&&w.state==="TOMBSTONE"?{...w,state:"EMPTY"}:s==="TOMBSTONE"&&w.state==="EMPTY"?{...w,state:"TOMBSTONE"}:w:w);x(h),O!==null?y(h,O,s==="TOMBSTONE"?"TOMBSTONE Marker":"Naive EMPTY"):(k([]),N({type:s==="TOMBSTONE"?"info":"warn",text:s==="TOMBSTONE"?"Switched to TOMBSTONE Marker mode: deleted slots keep a DELETED marker so lookups continue probing.":"Switched to Naive EMPTY mode: deleted slots become raw EMPTY—watch what happens when you search past a deleted slot!"}))},b=()=>{const s=me();x(s),k([{idx:2,state:"OCCUPIED",action:"Insert 10: h(10) = 10 % 8 = 2 → Slot [2] is EMPTY → placed at [2]",outcome:"found"},{idx:3,state:"OCCUPIED",action:"Insert 18: h(18) = 18 % 8 = 2 → collision at [2] → probed to Slot [3]",outcome:"found"}]),j(null),E("18"),N({type:"info",text:"Step 1 Complete: Inserted 10 (Slot 2) and colliding key 18 (Slot 3). Both share home index h(k) = 2."})},z=s=>{const h=ne(s),w=[];let t=-1;for(let n=0;n<q;n++){const i=(h+n)%q,v=a[i];if(v.state==="EMPTY"){w.push({idx:i,state:"EMPTY",action:`Slot [${i}] is EMPTY → STOP. Key ${s} not found.`,outcome:"stop"});break}if(v.state==="OCCUPIED"&&v.key===s){t=i,w.push({idx:i,state:o==="TOMBSTONE"?"TOMBSTONE":"EMPTY",action:o==="TOMBSTONE"?`Found ${s} at Slot [${i}] → marked TOMBSTONE (DELETED) to preserve chain!`:`Found ${s} at Slot [${i}] → wiped to Naive EMPTY (WARNING: chain broken!).`,outcome:o==="TOMBSTONE"?"bridge":"broken"});break}w.push({idx:i,state:v.state,action:`Slot [${i}] (${v.state==="TOMBSTONE"?"TOMBSTONE":`key=${v.key}`}) → keep probing`,outcome:"skip"})}if(t!==-1){const n=a.map((i,v)=>v===t?{...i,state:o==="TOMBSTONE"?"TOMBSTONE":"EMPTY",key:null,home:null,wasDeleted:!0}:i);x(n),k(w),j(null),N({type:o==="TOMBSTONE"?"warn":"error",text:o==="TOMBSTONE"?`Deleted key ${s} at Slot [${t}] → marked TOMBSTONE. Now search for 18 or toggle Naive EMPTY to compare!`:`Naively deleted key ${s} at Slot [${t}] → set to EMPTY! Now try Search(18) to see the broken lookup chain.`})}else k(w),N({type:"warn",text:`Delete(${s}): Key ${s} was not found along probe chain from h(${s}) = ${h}.`})},I=s=>{const h=parseInt(s,10);if(Number.isNaN(h))return;const w=ne(h),t=[];let n=-1,i=-1,v=-1;for(let p=0;p<q;p++){const m=(w+p)%q,C=a[m];if(C.state==="OCCUPIED"){if(C.key===h){i=m,t.push({idx:m,state:"OCCUPIED",action:`Slot [${m}] already holds key ${h} → already present (duplicate prevented!).`,outcome:"found"});break}t.push({idx:m,state:"OCCUPIED",action:`Slot [${m}] occupied by ${C.key} → keep probing`,outcome:"skip"})}else if(C.state==="TOMBSTONE")n===-1?(n=m,t.push({idx:m,state:"TOMBSTONE",action:`Slot [${m}] is TOMBSTONE → remember [${m}] as reusable, KEEP probing for duplicates!`,outcome:"bridge"})):t.push({idx:m,state:"TOMBSTONE",action:`Slot [${m}] is TOMBSTONE → keep probing until EMPTY`,outcome:"bridge"});else{v=m,t.push({idx:m,state:"EMPTY",action:n!==-1?`Reached EMPTY at [${m}] → key ${h} confirmed absent! Reuse first tombstone [${n}].`:`Slot [${m}] is EMPTY → insert key ${h} at [${m}].`,outcome:"found"});break}}if(i!==-1){k(t),N({type:"info",text:`Insert(${h}): Key ${h} already exists at Slot [${i}]. Probing past tombstones prevented a duplicate!`});return}const r=n!==-1?n:v;if(r===-1){k(t),N({type:"error",text:`Insert(${h}) failed: Table is full (no EMPTY or TOMBSTONE slots available). Rehash needed!`});return}const c=a.map((p,m)=>m===r?{index:m,state:"OCCUPIED",key:h,home:w,wasDeleted:!1}:p);x(c),k(t),j(null),N({type:"success",text:n!==-1?`Insert(${h}): Reused TOMBSTONE at Slot [${r}] after verifying no duplicate existed up to EMPTY!`:`Insert(${h}): Placed at Slot [${r}] (h(${h}) = ${w}).`})},B=()=>{const s=a.filter(w=>w.state==="OCCUPIED"),h=Ee();s.forEach(w=>{const t=ne(w.key);for(let n=0;n<q;n++){const i=(t+n)%q;if(h[i].state==="EMPTY"){h[i]={index:i,state:"OCCUPIED",key:w.key,home:t,wasDeleted:!1};break}}}),x(h),k([]),j(null),N({type:"success",text:`Rehash Purge Complete: Re-inserted ${s.length} live key(s) into clean EMPTY slots. All tombstones cleared (t = 0)!`})},R=()=>{x(me()),M("TOMBSTONE"),E("18"),k([]),j(null),N({type:"info",text:"Simulator reset: Slots 2 (key 10) and 3 (key 18) ready. Delete Slot 2, then test Search(18) in both modes!"})},_=a.filter(s=>s.state==="OCCUPIED").length,H=a.filter(s=>s.state==="TOMBSTONE").length,d=((_+H)/q).toFixed(2),T=(_/q).toFixed(2),L=new Map;return g.forEach((s,h)=>{L.set(s.idx,{order:h+1,outcome:s.outcome})}),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🪦"}),e.jsx("span",{children:"DSA Segment 2 · Topic 4"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 tracking-tight leading-tight",children:"Tombstone Deletion Pattern: Preserving linear probe lookup chains while marking deleted slots"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why simply erasing a deleted slot in an open-addressed hash table silently breaks future lookups—and how a three-state"," ",e.jsx("code",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-mono text-xs sm:text-sm",children:"EMPTY / OCCUPIED / DELETED"})," ","marker keeps probe chains intact without moving elements."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Module: Hash Tables & Collision Resolution"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax · Barrackpore Lab"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Lab Locker Analogy & Classroom Dialogue"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mentor: Sukanta Hui · Students: Swadeep, Tuhina, Abhronila & Debangshu"})]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed",children:[e.jsxs("h3",{className:"text-amber-300 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"🗄️"})," Plain-English Analogy: The “Moved — Check Next Locker” Sticky Note"]}),e.jsxs("p",{children:["Imagine our Barrackpore lab has ",e.jsx("strong",{children:"8 lockers"})," numbered"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"0"})," through"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"7"}),", and every student's home locker is"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"roll % 8"}),"."]}),e.jsxs("ul",{className:"space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Swadeep (Roll 10)"})," computes"," ",e.jsx("code",{className:"font-mono text-cyan-200",children:"10 % 8 = 2"})," and takes ",e.jsx("strong",{children:"Locker 2"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"Tuhina (Roll 18)"})," also computes"," ",e.jsx("code",{className:"font-mono text-emerald-200",children:"18 % 8 = 2"}),". Locker 2 is taken, so linear probing slides her one step right into ",e.jsx("strong",{children:"Locker 3"}),"."]}),e.jsxs("li",{children:["Later, Swadeep finishes his lab and vacates ",e.jsx("strong",{children:"Locker 2"}),". If the caretaker wipes Locker 2 completely blank (",e.jsx("strong",{className:"text-rose-400",children:"Naive EMPTY"}),"), anyone looking for Tuhina starts at Locker 2, sees a spotless unused locker, and walks away thinking Tuhina never arrived—completely missing her in Locker 3!"]}),e.jsxs("li",{children:["Instead, the caretaker tapes a bright amber"," ",e.jsx("strong",{className:"text-amber-300",children:"TOMBSTONE (“WAS OCCUPIED — KEEP CHECKING →”)"})," ","card on Locker 2. Now search walks past Locker 2 to find Tuhina in Locker 3, while a new student can still peel off the card and reuse Locker 2!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:"“Sir, in Separate Chaining we just unlinked a node and called free(). Why can't we just reset a deleted array slot to EMPTY in Linear Probing?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Because in Open Addressing, colliding keys borrow neighboring slots! Every EMPTY slot acts as a STOP sign during search. If you erase Slot 2 to EMPTY, you cut the bridge to Tuhina's key sitting at Slot 3.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsx("em",{children:"“So a TOMBSTONE says ‘this slot is free for a future insert, but do NOT stop searching here’. Wait—can insert() just overwrite the very first TOMBSTONE it hits?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsx("em",{children:"“Careful! What if I try to insert key 18 again when Slot 2 is a TOMBSTONE and 18 is already sitting at Slot 3? If I stop at Slot 2, I'll insert a duplicate 18!”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Brilliant catch, Abhronila! Remember the first tombstone index, keep probing until you either confirm the key isn't further down (by hitting EMPTY) or find and update the existing key in-place.”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Debangshu:"})," ",e.jsx("em",{children:"“And if we delete hundreds of keys, won't the table fill up with tombstones and slow down searches even when few live keys remain?”"})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:"“Spot on, Debangshu! That's tombstone pollution. We monitor the effective load factor (live + tombstones) / M, and once it hits ~0.70, we rehash only live entries into a clean table—purging every tombstone at once.”"})]})]})]})]})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Tombstone (DELETED vs EMPTY) Lookup-Chain Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 font-mono mt-1",children:["Table size M = ",q," · Hash h(k) = k % ",q," · Linear probing (home + step) % ",q]})]}),e.jsxs("div",{className:"flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{type:"button",onClick:()=>A("NAIVE_EMPTY"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="NAIVE_EMPTY"?"bg-rose-600 text-white shadow-md":"text-slate-400 hover:text-slate-200"}`,children:"⚠️ Naive EMPTY"}),e.jsx("button",{type:"button",onClick:()=>A("TOMBSTONE"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="TOMBSTONE"?"bg-amber-500 text-slate-950 shadow-md":"text-slate-400 hover:text-slate-200"}`,children:"🪦 TOMBSTONE Marker"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:"Guided Experiment: Watch How Deletion Mode Affects Slot 3"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"10 % 8 = 2 · 18 % 8 = 2 (collides → Slot 3)"})]}),e.jsxs("div",{className:"flex flex-wrap gap-2.5",children:[e.jsx("button",{type:"button",onClick:b,className:"px-3.5 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-600/60 text-cyan-200 text-xs font-semibold transition-all",children:"1. Insert 10 & 18 (Slots 2 & 3)"}),e.jsx("button",{type:"button",onClick:()=>z(10),className:"px-3.5 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/80 border border-amber-500/60 text-amber-200 text-xs font-semibold transition-all",children:"2. Delete Key 10 (Slot 2)"}),e.jsx("button",{type:"button",onClick:()=>y(a,18,o==="TOMBSTONE"?"TOMBSTONE Marker":"Naive EMPTY"),className:"px-3.5 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/60 text-emerald-200 text-xs font-semibold transition-all",children:"3. Search Key 18 (At Slot 3)"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"Live Keys (n)"}),e.jsx("div",{className:"text-lg font-bold text-cyan-300",children:_})]}),e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"Tombstones (t)"}),e.jsx("div",{className:"text-lg font-bold text-amber-300",children:H})]}),e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"True Load (n / 8)"}),e.jsx("div",{className:"text-lg font-bold text-emerald-300",children:T})]}),e.jsxs("div",{className:"px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono",children:[e.jsx("div",{className:"text-slate-400",children:"Effective (n+t)/8"}),e.jsx("div",{className:`text-lg font-bold ${Number(d)>=.7?"text-rose-400":"text-sky-300"}`,children:d})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400",children:[e.jsx("span",{className:"font-semibold uppercase tracking-wider",children:"Contiguous HashSlot[8] Array"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 font-mono text-[11px]",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-slate-600 inline-block"})," EMPTY"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"})," OCCUPIED"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"})," TOMBSTONE"]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3",children:a.map(s=>{const h=L.get(s.index);let w="bg-slate-950 border-slate-800 text-slate-400";s.state==="OCCUPIED"?w="bg-cyan-950/40 border-cyan-500/60 text-cyan-100":s.state==="TOMBSTONE"&&(w="bg-amber-950/40 border-amber-500/70 text-amber-200");let t="";return h&&(h.outcome==="found"?t="ring-2 ring-emerald-400 shadow-lg shadow-emerald-950/80":h.outcome==="broken"?t="ring-2 ring-rose-500 shadow-lg shadow-rose-950/80":h.outcome==="bridge"?t="ring-2 ring-amber-400 shadow-lg shadow-amber-950/60":t="ring-2 ring-sky-400"),e.jsxs("div",{className:`relative rounded-xl border p-3 flex flex-col items-center justify-between min-h-[118px] transition-all duration-300 ${w} ${t}`,children:[e.jsxs("div",{className:"w-full flex items-center justify-between text-[10px] font-mono",children:[e.jsxs("span",{className:"text-slate-400",children:["[",s.index,"]"]}),h&&e.jsxs("span",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-white font-bold",children:["#",h.order]})]}),e.jsx("div",{className:"my-1 text-center",children:s.state==="OCCUPIED"?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-xl font-extrabold text-white",children:s.key}),e.jsxs("div",{className:"text-[10px] font-mono text-cyan-300",children:["h=",s.home,s.home!==s.index?" (displaced)":" (home)"]})]}):s.state==="TOMBSTONE"?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-lg",children:"🪦"}),e.jsx("div",{className:"text-[10px] font-mono text-amber-300",children:"KEEP PROBING"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-sm font-mono text-slate-600",children:"—"}),s.wasDeleted&&o==="NAIVE_EMPTY"&&e.jsx("div",{className:"text-[9px] font-mono text-rose-400",children:"WIPED!"})]})}),e.jsx("span",{className:`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${s.state==="OCCUPIED"?"bg-cyan-500/20 text-cyan-300":s.state==="TOMBSTONE"?"bg-amber-500/20 text-amber-300":"bg-slate-900 text-slate-500"}`,children:s.state})]},s.index)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[e.jsx("input",{type:"number",value:S,onChange:s=>E(s.target.value),placeholder:"Key (e.g. 26)",className:"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-200 focus:outline-none focus:border-cyan-400 font-mono w-32"}),e.jsx("button",{type:"button",onClick:()=>I(S),className:"px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"➕ Insert(k)"}),e.jsx("button",{type:"button",onClick:()=>{const s=parseInt(S,10);Number.isNaN(s)||y(a,s,o==="TOMBSTONE"?"TOMBSTONE Marker":"Naive EMPTY")},className:"px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"🔍 Search(k)"}),e.jsx("button",{type:"button",onClick:()=>{const s=parseInt(S,10);Number.isNaN(s)||z(s)},className:"px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-all",children:"🗑️ Delete(k)"}),e.jsx("button",{type:"button",onClick:B,className:"px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-indigo-600/60 text-indigo-200 font-semibold text-xs sm:text-sm transition-all",children:"🧹 Rehash Purge"}),e.jsx("button",{type:"button",onClick:R,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs sm:text-sm transition-all",children:"Reset"})]}),e.jsxs("div",{className:`rounded-xl border p-3.5 font-mono text-xs flex items-start gap-2.5 ${D.type==="success"?"bg-emerald-950/40 border-emerald-500/50 text-emerald-200":D.type==="error"?"bg-rose-950/50 border-rose-500/60 text-rose-200":D.type==="warn"?"bg-amber-950/40 border-amber-500/50 text-amber-200":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{className:"text-sm shrink-0",children:D.type==="success"?"✅":D.type==="error"?"❌":D.type==="warn"?"⚠️":"ℹ️"}),e.jsx("span",{children:D.text})]}),g.length>0&&e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-400",children:"Step-by-Step Probe Trace"}),e.jsx("div",{className:"space-y-1.5 font-mono text-xs",children:g.map((s,h)=>e.jsxs("div",{className:`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border ${s.outcome==="found"?"bg-emerald-950/40 border-emerald-700/50 text-emerald-300":s.outcome==="broken"?"bg-rose-950/40 border-rose-700/60 text-rose-300":s.outcome==="bridge"?"bg-amber-950/30 border-amber-700/50 text-amber-300":"bg-slate-900 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{className:"font-bold shrink-0",children:["Probe ",h+1,":"]}),e.jsx("span",{children:s.action})]},`${s.idx}-${h}`))})]})]})}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Mechanics: How Each Operation Treats the 3 States"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Search(k): Bridge Over Tombstones"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Start at ",e.jsx("code",{className:"font-mono text-cyan-200",children:"home = h(k)"})," and probe up to"," ",e.jsx("code",{className:"font-mono text-cyan-200",children:"M"})," slots:"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED:"})," If"," ",e.jsx("code",{className:"font-mono",children:"slot.key == k"}),", return FOUND; otherwise advance."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"TOMBSTONE:"})," Treat as an occupied bridge—",e.jsx("strong",{children:"keep probing"}),"!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"EMPTY:"})," Stop immediately and return NOT FOUND."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Insert(k, v): Reuse Without Duplicates"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Never stop blindly at the first tombstone! Remember"," ",e.jsx("code",{className:"font-mono text-emerald-200",children:"first_tombstone"})," and keep scanning until"," ",e.jsx("code",{className:"font-mono text-slate-200",children:"EMPTY"}),":"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["If ",e.jsx("code",{className:"font-mono",children:"k"})," matches a later ",e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED"})," slot, update value in-place."]}),e.jsxs("li",{children:["Once ",e.jsx("strong",{className:"text-slate-200",children:"EMPTY"})," confirms ",e.jsx("code",{className:"font-mono",children:"k"})," is absent, write into"," ",e.jsx("code",{className:"font-mono",children:"first_tombstone"})," (decrementing"," ",e.jsx("code",{className:"font-mono",children:"tombstones--"}),") or into the ",e.jsx("code",{className:"font-mono",children:"EMPTY"})," slot."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Delete(k): Mark, Don't Wipe"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Probe using the exact same stopping rule as Search(k):"}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["Step past non-matching ",e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED"})," and existing"," ",e.jsx("strong",{className:"text-amber-300",children:"TOMBSTONE"})," slots."]}),e.jsxs("li",{children:["When ",e.jsx("code",{className:"font-mono",children:"slot.key == k"}),", set"," ",e.jsx("code",{className:"font-mono",children:"state = SLOT_DELETED"}),","," ",e.jsx("code",{className:"font-mono",children:"size--"}),", and"," ",e.jsx("code",{className:"font-mono",children:"tombstones++"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Rehash Purge: Fighting Tombstone Pollution"]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Both live keys and tombstones lengthen probe chains, so monitor effective load"," ",e.jsx("code",{className:"font-mono text-sky-200",children:"(size + tombstones) / M"}),":"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-1.5 list-disc list-inside",children:[e.jsxs("li",{children:["When effective load reaches ",e.jsx("code",{className:"font-mono",children:"0.70"}),", allocate a fresh slot array."]}),e.jsxs("li",{children:["Re-insert only ",e.jsx("strong",{className:"text-cyan-300",children:"OCCUPIED"})," slots; tombstones vanish (",e.jsx("code",{className:"font-mono",children:"tombstones = 0"}),")."]})]})]})]})]}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Five Classic Tombstone Corner Cases & Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-amber-300",children:"1. Duplicate-Key Trap on Reuse"}),e.jsxs("p",{children:["Stopping ",e.jsx("code",{className:"font-mono",children:"insert(k)"})," at the first tombstone without scanning to"," ",e.jsx("code",{className:"font-mono",children:"EMPTY"})," creates two copies of ",e.jsx("code",{className:"font-mono",children:"k"})," if it already lived further down."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-rose-300",children:"2. Zero-EMPTY Infinite Loop"}),e.jsxs("p",{children:["If heavy churn replaces every ",e.jsx("code",{className:"font-mono",children:"EMPTY"})," slot with tombstones, an unbounded"," ",e.jsx("code",{className:"font-mono",children:"while (slot != EMPTY)"})," search loops forever! Always cap probes at"," ",e.jsx("code",{className:"font-mono",children:"step < capacity"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-cyan-300",children:"3. Magic Sentinel Key Collision (-1 / -2)"}),e.jsxs("p",{children:["Using ",e.jsx("code",{className:"font-mono",children:"key == -1"})," for EMPTY and ",e.jsx("code",{className:"font-mono",children:"-2"})," for DELETED breaks whenever user data contains"," ",e.jsx("code",{className:"font-mono",children:"-1"})," or ",e.jsx("code",{className:"font-mono",children:"-2"}),". Prefer an explicit ",e.jsx("code",{className:"font-mono",children:"SlotState"})," enum."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"4. Negative C Remainder Bug"}),e.jsxs("p",{children:["In C, ",e.jsx("code",{className:"font-mono",children:"-10 % 8 == -2"}),". Normalize with"," ",e.jsx("code",{className:"font-mono",children:"if (r < 0) r += capacity;"})," before indexing ",e.jsx("code",{className:"font-mono",children:"slots[r]"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Deletion Strategy Comparison & Complexity Summary"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-sky-300",children:[e.jsx("th",{className:"py-2.5 pr-4",children:"Strategy"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Avg Search / Delete"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Worst Case"}),e.jsx("th",{className:"py-2.5 pr-4",children:"Chain Preserved?"}),e.jsx("th",{className:"py-2.5",children:"Works With"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-rose-300 font-bold",children:"Naive EMPTY"}),e.jsx("td",{className:"py-2.5 pr-4",children:"Broken!"}),e.jsx("td",{className:"py-2.5 pr-4",children:"False Negatives"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"No"}),e.jsx("td",{className:"py-2.5",children:"None (Buggy)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300 font-bold",children:"Tombstone (DELETED)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1) for α_eff < 0.7"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(M)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"py-2.5",children:"Linear, Quadratic, Double Hashing"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300 font-bold",children:"Backward-Shift"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1) (no tombstones)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(M)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"Yes"}),e.jsx("td",{className:"py-2.5",children:"Linear Probing only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-indigo-300 font-bold",children:"Separate Chaining"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(1 + α)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-400",children:"Yes (Unlink node)"}),e.jsx("td",{className:"py-2.5",children:"Bucket Linked Lists"})]})]})]})]})]}),e.jsxs("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation: Tombstones, Reuse & Rehash Purge"]}),e.jsx(te,{code:we,initialCode:we,title:"TombstoneDeletionPatternPreserDemo.c"})]}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(X,{title:"Tombstone Deletion Pattern — Mastery Check (25 Questions)",subtitle:"Test your grasp of EMPTY vs DELETED, duplicate-safe reuse, tombstone pollution, and C safety",questions:Ve})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:Qe,title:"DSA Topic 4 Note: Tombstone Deletion Pattern"})}),e.jsx("section",{ref:f,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{topicName:"Tombstone Deletion Pattern",note:"Never guess whether a slot is empty or deleted—make the three states (EMPTY, OCCUPIED, DELETED) explicit in your struct, guard every probe loop by capacity, and purge tombstones whenever (size + tombstones) / capacity crosses 0.70."})})]})]})}const rt=Object.freeze(Object.defineProperty({__proto__:null,default:Je},Symbol.toStringTag,{value:"Module"}));export{tt as T,st as a,nt as b,at as c,rt as d};
