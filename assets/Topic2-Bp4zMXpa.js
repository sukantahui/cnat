import{b as r,j as e,R as $}from"./vendor-react-core-B-R9HE-Z.js";import{T as V}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as K}from"./FAQTemplate-16IfroqC.js";import{P as z}from"./PlainTextPrint-C6NaUtnE.js";import{E as X}from"./EditableCCodeBlock-D9fKez7r.js";import{c as Q,a1 as Z,d as J,S as ee,x as te,Z as se,c_ as ne,aq as ae,af as re,at as oe,b3 as le,ab as ie}from"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const de=[{id:1,question:"What are the pointer step speeds in Phase 1 of Floyd's Cycle-Finding Algorithm?",options:["`slow` moves 1 node per step (`slow = slow->next`), `fast` moves 2 nodes per step (`fast = fast->next->next`)","`slow` moves 1 node, `fast` moves 3 nodes per step","Both `slow` and `fast` move 2 nodes per step","`slow` moves backward while `fast` moves forward"],answer:"`slow` moves 1 node per step (`slow = slow->next`), `fast` moves 2 nodes per step (`fast = fast->next->next`)",explanation:"With speeds 1 and 2, the relative speed is 2 - 1 = 1 node per step, ensuring `fast` never jumps past `slow` without meeting."},{id:2,question:"Why is `fast` guaranteed to meet `slow` instead of jumping right over `slow` inside a cycle?",options:["Because their relative speed is 1 node per step, so the distance from `fast` to `slow` decreases by 1 each step until it hits 0","Because `fast` pauses whenever `slow` is 1 step ahead","Because cycles always have an even number of nodes","Because `head` blocks `fast` from moving"],answer:"Because their relative speed is 1 node per step, so the distance from `fast` to `slow` decreases by 1 each step until it hits 0",explanation:"If `fast` is 1 step behind `slow`, after one iteration `fast` moves +2 and `slow` moves +1, landing on the exact same node! If 2 steps behind, the gap becomes 1, then 0."},{id:3,question:"What is the exact `while` loop condition required in Phase 1 to avoid a `SIGSEGV` crash when there is NO cycle?",options:["`while (fast != NULL && fast->next != NULL)`","`while (slow != NULL && fast->next->next != NULL)`","`while (fast->next != NULL)`","`while (slow != fast)`"],answer:"`while (fast != NULL && fast->next != NULL)`",explanation:"Before evaluating `fast->next->next`, both `fast` and `fast->next` must be non-NULL. Short-circuit `&&` checks `fast != NULL` first."},{id:4,question:"What are the Time and Auxiliary Space complexities of Floyd's Cycle Detection compared to using a Hash Set of visited addresses?",options:["Floyd's uses O(N) time and O(1) space; a Hash Set uses O(N) time and O(N) extra space","Floyd's uses O(N^2) time and O(1) space","Floyd's uses O(N) time and O(N) space","Hash Set uses O(1) space"],answer:"Floyd's uses O(N) time and O(1) space; a Hash Set uses O(N) time and O(N) extra space",explanation:"Floyd's algorithm needs only two pointer variables (`O(1)` memory) regardless of whether the list has 10 nodes or 10 million nodes."},{id:5,question:"In Phase 2 (locating the cycle start node after `slow == fast`), what do you do?",options:["Reset one pointer (`entry`) to `head`, keep `slow` at the meeting point, and move BOTH 1 step at a time until `entry == slow`","Move `fast` backward to `head`","Keep `fast` moving at 2x speed from `head`","Return the meeting point directly—it is always the cycle start"],answer:"Reset one pointer (`entry`) to `head`, keep `slow` at the meeting point, and move BOTH 1 step at a time until `entry == slow`",explanation:"By `2(L + x) = L + x + kC`, we get `L = (k - 1)C + (C - x)`. Stepping 1-by-1 from `head` and from the meeting point makes them collide at the loop start!"},{id:6,question:"Does the Phase 1 meeting point of `slow` and `fast` ALWAYS equal the starting node of the loop?",options:["No! They can meet at ANY node inside the loop; Phase 2 is required to locate the loop start","Yes, they always meet at the loop start node","Yes, unless the list has an odd number of nodes","They meet at the node just before `head`"],answer:"No! They can meet at ANY node inside the loop; Phase 2 is required to locate the loop start",explanation:"Depending on the tail length `L` and loop length `C`, `slow` and `fast` can collide anywhere around the ring. Phase 2 pinpoints the entry node."},{id:7,question:"In Floyd's proof `2(L + x) = L + x + kC`, what do `L`, `x`, and `C` represent?",options:["`L` = distance from `head` to loop start, `x` = distance from loop start to meeting point, `C` = loop length","`L` = total list length, `x` = `head->data`, `C` = number of NULL pointers","`L` = loop length, `x` = fast speed, `C` = slow speed","`L` = number of laps, `x` = tail pointer, `C` = cache size"],answer:"`L` = distance from `head` to loop start, `x` = distance from loop start to meeting point, `C` = loop length",explanation:"When `slow` has walked `L + x` steps, `fast` has walked `2(L + x)` steps, which equals `L + x` plus `k` full laps of size `C`."},{id:8,question:"What happens in Phase 1 if the entire list is a single closed circle (`L = 0`, e.g., tail points back to `head`)?",options:["`slow` and `fast` meet back at `head` after `C` steps, and Phase 2 immediately sees `entry == slow == head`","Phase 1 enters an infinite loop without ever meeting","Phase 2 crashes because `L = 0`","`fast` hits `NULL` after 2 steps"],answer:"`slow` and `fast` meet back at `head` after `C` steps, and Phase 2 immediately sees `entry == slow == head`",explanation:"When `L = 0`, `C - x = 0` mod `C`, so they meet at `head`, and Phase 2 terminates in 0 iterations returning `head`."},{id:9,question:"Why should the comparison `if (slow == fast)` check pointer ADDRESSES rather than `slow->data == fast->data`?",options:["Two different nodes in a non-cyclic list can hold the same integer value; a true cycle means pointing to the exact same node address in memory","Comparing `->data` is illegal in C","Pointer comparison is O(N) while data comparison is O(1)","Nodes inside a cycle always have unique negative numbers"],answer:"Two different nodes in a non-cyclic list can hold the same integer value; a true cycle means pointing to the exact same node address in memory",explanation:"In `[10 -> 20 -> 10 -> NULL]`, values repeat, but memory addresses do not! `slow == fast` compares the virtual memory addresses."},{id:10,question:"Why should `if (slow == fast)` appear AFTER advancing `slow` and `fast` inside the `while` loop?",options:["Because both `slow` and `fast` start at `head`, so checking `slow == fast` before moving would falsely report a cycle on step 0","Because `head` is always `NULL` on step 0","Because `fast` moves first and `slow` moves after the `if`","Because C `while` loops cannot contain `if` at the top"],answer:"Because both `slow` and `fast` start at `head`, so checking `slow == fast` before moving would falsely report a cycle on step 0",explanation:"At initialization, `slow == fast == head` is trivially true. Move `slow` +1 and `fast` +2 first, then test `if (slow == fast)`."},{id:11,question:"Once you locate `loopStart`, how do you cleanly break the cycle in Phase 3?",options:["Walk `ptr = loopStart` until `ptr->next == loopStart`, then set `ptr->next = NULL;`","Set `loopStart->next = NULL;` immediately","Call `free(loopStart);` while the cycle still exists","Set `head = NULL;`"],answer:"Walk `ptr = loopStart` until `ptr->next == loopStart`, then set `ptr->next = NULL;`",explanation:"Setting `loopStart->next = NULL` would chop off the rest of the loop! You must find the node whose `next` loops back into `loopStart` and set THAT node's `next` to `NULL`."},{id:12,question:"What happens if you try to run standard `freeList(head)` on a linked list that STILL has a cycle?",options:["Undefined behavior / crash: `freeList` loops back to already-freed nodes and triggers a Double-Free / Use-After-Free heap corruption","`freeList` detects the cycle automatically and stops","Only the non-cyclic nodes are freed","`free()` returns `-1` when a node is freed twice"],answer:"Undefined behavior / crash: `freeList` loops back to already-freed nodes and triggers a Double-Free / Use-After-Free heap corruption",explanation:"You MUST break any cycle (`ptr->next = NULL`) before walking the list to `free()` its nodes."},{id:13,question:"How can you find the length `C` of the detected cycle once `slow == fast`?",options:["Keep `fast` fixed, advance `slow = slow->next` counting steps until `slow == fast` again","Subtract `head` address from `slow` address","Count nodes from `head` to `NULL`","Divide `L` by 2"],answer:"Keep `fast` fixed, advance `slow = slow->next` counting steps until `slow == fast` again",explanation:"Walking once around the ring from the meeting point back to itself counts the exact number of nodes `C` in the loop in `O(C)` time and `O(1)` space."},{id:14,question:"Can Floyd's algorithm work on a 1-node self-loop (`n1->next = n1`)?",options:["Yes: `fast != NULL && fast->next != NULL` is true, `slow` and `fast` both land on `n1`, and Phase 2 returns `n1`","No: a 1-node loop crashes `fast->next->next`","No: it reports no cycle","Yes, but only if `n1->data == 0`"],answer:"Yes: `fast != NULL && fast->next != NULL` is true, `slow` and `fast` both land on `n1`, and Phase 2 returns `n1`",explanation:"`n1->next` is `n1` (not `NULL`), and `n1->next->next` is also `n1`, so `slow == fast == n1` on step 1!"},{id:15,question:"What happens if `head == NULL` or `head->next == NULL` (0 or 1 non-cyclic node)?",options:["The `while (fast != NULL && fast->next != NULL)` condition is immediately false and returns `NULL` (no cycle)","`fast->next->next` executes once and crashes","It enters Phase 2 anyway","It returns `head` as the meeting point"],answer:"The `while (fast != NULL && fast->next != NULL)` condition is immediately false and returns `NULL` (no cycle)",explanation:"Both empty and single non-cyclic lists fail the `while` guard safely on the very first check."},{id:16,question:"Which classic array problem can also be solved in O(N) time and O(1) space using Floyd's Cycle-Finding Algorithm?",options:["Finding the duplicate number in an array of `N + 1` integers in range `[1, N]` (treating `nums[i]` as `next` index)","Sorting random floating-point numbers","Multiplying two sparse matrices","Computing the median of an unsorted stream"],answer:"Finding the duplicate number in an array of `N + 1` integers in range `[1, N]` (treating `nums[i]` as `next` index)",explanation:"Viewing `i -> nums[i]` as a linked chain creates a cycle whose entry point is the duplicate value!"},{id:17,question:"If `fast` moved 3 steps per turn instead of 2, could `fast` skip over `slow` without meeting on some cycles?",options:["On a small loop like length 2, relative speed 2 (`3 - 1`) can keep stepping past `slow` if they start at odd/even parity until parity aligns—Wait: in a 2-node loop with gap 1, `+2 mod 2 == 0` stays gap 1 forever!","No, any speed > 1 works identically","Speed 3 is always faster in Big-O notation","Speed 3 reduces memory usage to O(0)"],answer:"On a small loop like length 2, relative speed 2 (`3 - 1`) can keep stepping past `slow` if they start at odd/even parity until parity aligns—Wait: in a 2-node loop with gap 1, `+2 mod 2 == 0` stays gap 1 forever!",explanation:"Relative speed `2` on an even-length cycle (like `C = 2`) leaves `gcd(2, 2) = 2`, so if they enter with gap 1 they NEVER meet! Speed 2 vs 1 has `gcd(1, C) = 1`, which always meets."},{id:18,question:"Suppose `L = 4`, `C = 6`. At most how many iterations does Phase 1 take before `slow` and `fast` meet?",options:["At most `L + C` steps (`<= 10` iterations), which is strictly O(N)","Exactly `L * C = 24` iterations","O(N^2) iterations","Infinite iterations unless `L == C`"],answer:"At most `L + C` steps (`<= 10` iterations), which is strictly O(N)",explanation:"Once `slow` enters the loop after `L` steps, `fast` is already inside and closes the remaining gap (`< C`) by 1 per step, so total steps < `L + C`."},{id:19,question:"What common bug occurs if you write `Node *ptr = loopStart; while (ptr->next != loopStart)` and forget a NULL check in general code?",options:["If `loopStart` were somehow `NULL`, `ptr->next` would segfault—so always ensure `meeting != NULL` before Phase 2 and Phase 3","It reverses the loop","It skips the last node","Nothing—`ptr->next` is always valid even if `ptr == NULL`"],answer:"If `loopStart` were somehow `NULL`, `ptr->next` would segfault—so always ensure `meeting != NULL` before Phase 2 and Phase 3",explanation:"Only enter Phase 2 and Phase 3 when `detectMeetingPoint(head)` returned a non-NULL pointer."},{id:20,question:"In Phase 2, why shouldn't you reset `fast = head` and keep moving `fast` by 2 steps?",options:["Because Phase 2 relies on BOTH `entry` and `slow` moving at 1x speed so they cover equal distances `L` and `(k-1)C + (C-x)` simultaneously","Because `fast` is always `NULL` in Phase 2","Because moving by 2 steps causes a stack overflow","Because `head` cannot be assigned to `fast`"],answer:"Because Phase 2 relies on BOTH `entry` and `slow` moving at 1x speed so they cover equal distances `L` and `(k-1)C + (C-x)` simultaneously",explanation:"In Phase 2, both pointers advance 1 node per iteration (`entry = entry->next; slow = slow->next;`)."},{id:21,question:"If a linked list has a cycle, what happens when you call `printf` in a naive `while (curr != NULL)` loop?",options:["It prints nodes in an infinite loop until killed (or output buffer fills)","It automatically stops at the repeated node","It prints `NULL` after one lap","The compiler refuses to compile"],answer:"It prints nodes in an infinite loop until killed (or output buffer fills)",explanation:"Because no node in or after the cycle ever has `next == NULL`, `curr != NULL` stays true forever."},{id:22,question:"Can a Singly Linked List have a cycle that branches out to a second `NULL` tail at the same time?",options:["No! Each node has only ONE `next` pointer, so once execution enters a cycle, it can never branch out to `NULL`","Yes, every cycle still reaches `NULL` eventually","Yes, if `data` is negative","Only if `malloc()` was used twice"],answer:"No! Each node has only ONE `next` pointer, so once execution enters a cycle, it can never branch out to `NULL`",explanation:"Every node has out-degree at most 1. A linked list with a cycle always ends in a single closed loop (a 'rho' / 6-shape)."},{id:23,question:"What is another common name for Floyd's Cycle-Finding Algorithm?",options:["The Tortoise and Hare Algorithm","Dijkstra's Shortest Path","Kadane's Sliding Window","Kruskal's Union-Find"],answer:"The Tortoise and Hare Algorithm",explanation:"Inspired by Aesop's fable, `slow` is the Tortoise (1 step) and `fast` is the Hare (2 steps)."},{id:24,question:"In real-world systems, where are cycle-detection algorithms like Floyd's used?",options:["Detecting corrupted pointer chains, pseudo-random number generator period detection, and memory/resource graph cycle checks","Sorting floating-point arrays in `qsort()`","Compressing JPEG images","Allocating fixed-size stack frames"],answer:"Detecting corrupted pointer chains, pseudo-random number generator period detection, and memory/resource graph cycle checks",explanation:"Floyd originally invented the algorithm for detecting cycles in iterated mathematical functions and PRNG sequences using O(1) memory."},{id:25,question:"After breaking a loop with `ptr->next = NULL;`, how can you verify in O(N) time that the list is healthy again?",options:["Run `detectMeetingPoint(head)` (returns `NULL`) and traverse cleanly to `NULL`","Check if `head == NULL`","Call `free(head)` immediately without freeing the tail","Check `sizeof(head)`"],answer:"Run `detectMeetingPoint(head)` (returns `NULL`) and traverse cleanly to `NULL`",explanation:"Once the back-edge is set to `NULL`, `detectMeetingPoint(head)` returns `NULL` and normal traversal terminates cleanly."}],ce=`================================================================================\r
CODER & ACCOTAX - COMPREHENSIVE STUDY NOTE & GLOSSARY\r
Subject: Data Structures & Algorithms (Linked Lists)\r
Topic: Floyd's Cycle-Finding Algorithm (Tortoise & Hare)\r
Route: /dsa/topic/001_002_linked-list-structures/2\r
Mentor: Sukanta Hui (Barrackpore, North 24 Parganas, West Bengal)\r
Students: Swadeep, Tuhina, Abhronila, Debangshu\r
================================================================================\r
\r
--------------------------------------------------------------------------------\r
PART 1: EVERY TERM EXPLAINED IN SIMPLE WORDS (STUDENT VOCABULARY GUIDE)\r
--------------------------------------------------------------------------------\r
\r
1. LINKED LIST:\r
   • Simple Words: A chain of connected boxes (like a treasure hunt).\r
   • Real-World Metaphor: Each person holds a gift box and a slip of paper\r
     with the phone number of the next person in line.\r
   • In C: A sequence of dynamically allocated structures connected by pointers.\r
\r
2. NODE:\r
   • Simple Words: One single box in the chain.\r
   • Two compartments:\r
     1) \`data\`: The payload/value (e.g., integer 10, 20, 30).\r
     2) \`next\`: The address slip pointing to where the next node lives in RAM.\r
   • In C: \`typedef struct Node { int data; struct Node *next; } Node;\`\r
\r
3. POINTER (\`*\` and \`->next\`):\r
   • Simple Words: An address card / GPS coordinate.\r
   • A pointer does NOT store data; it stores the memory address of another node.\r
   • \`temp->next\` means: "Look at the address written on temp's card and go there."\r
\r
4. HEAD:\r
   • Simple Words: The starting gate. The very first node of the linked list.\r
   • If you lose the \`head\` pointer, the entire list becomes unreachable in RAM,\r
     causing a memory leak!\r
\r
5. NULL:\r
   • Simple Words: The dead-end sign.\r
   • In C, \`NULL\` represents address 0x0 (an invalid, empty address).\r
   • In a healthy linear list, the last node's \`next\` points to \`NULL\`, telling\r
     the program: "Stop here, the list is finished!"\r
\r
6. CYCLE / LOOP:\r
   • Simple Words: A trap where the chain bites its own tail.\r
   • What happens: Instead of pointing to \`NULL\`, the last node points back to\r
     an earlier node in the list.\r
   • Consequence: A standard \`while (temp != NULL)\` traversal will spin forever,\r
     locking up the CPU and freezing your application!\r
\r
7. FLOYD'S CYCLE-FINDING ALGORITHM:\r
   • Simple Words: A clever strategy invented by Robert W. Floyd that detects\r
     loops using two pointers moving at different speeds.\r
   • Nickname: The "Tortoise and Hare" (কচ্ছপ ও খরগোশ) algorithm.\r
   • Why it is famous: It uses almost ZERO extra memory (O(1) Auxiliary Space).\r
\r
8. SLOW POINTER (The Tortoise 🐢):\r
   • Simple Words: The slow, steady runner.\r
   • Advances exactly 1 node per iteration:\r
     \`slow = slow->next;\`\r
\r
9. FAST POINTER (The Hare 🐇):\r
   • Simple Words: The fast runner.\r
   • Advances exactly 2 nodes per iteration:\r
     \`fast = fast->next->next;\`\r
\r
10. RELATIVE SPEED:\r
    • Simple Words: The speed difference between the two runners.\r
    • Formula: \`Speed(Fast) - Speed(Slow) = 2 - 1 = 1 node per step\`.\r
    • Why this is crucial: Inside the circle, the Hare approaches the Tortoise\r
      by exactly 1 node every turn. Because the gap reduces by 1 on each step\r
      (e.g., 4 -> 3 -> 2 -> 1 -> 0), the Hare CANNOT leapfrog or miss the\r
      Tortoise! A collision is mathematically guaranteed.\r
\r
11. MEETING POINT / COLLISION NODE (M):\r
    • Simple Words: The exact node where \`slow == fast\` inside the loop.\r
    • Key Student Mistake: Students often think M is where the loop begins!\r
      NO! M is just the spot where the Hare caught up with the Tortoise.\r
      Phase 2 is required to pinpoint where the loop actually starts.\r
\r
12. LOOP START NODE / LOOP ENTRANCE (S):\r
    • Simple Words: The junction box where the straight path joins the circle.\r
    • This node has two incoming arrows: one from the straight list and one\r
      from the tail of the loop.\r
\r
13. LOOP REMOVAL / LOOP BREAKING:\r
    • Simple Words: Restoring a healthy list.\r
    • How: Find the tail node whose \`next\` loops back to S, and set its\r
      \`next = NULL\`. Now the list is safely linear again.\r
\r
14. AUXILIARY SPACE O(1):\r
    • Simple Words: Memory efficiency.\r
    • Floyd's algorithm requires only two pointer variables (about 16 bytes),\r
      regardless of whether the list has 5 nodes or 50,000,000 nodes!\r
    • Alternative (Hash Set): Storing addresses of 10 million nodes takes 80 MB\r
      of extra RAM (O(N) space).\r
\r
15. TIME COMPLEXITY O(N):\r
    • Simple Words: Linear execution time.\r
    • The Tortoise will be caught before it even completes one full lap around\r
      the loop. Total steps <= 2 * N.\r
\r
16. SEGMENTATION FAULT (SIGSEGV):\r
    • Simple Words: A fatal program crash caused by trying to read address NULL.\r
    • If \`fast == NULL\`, writing \`fast->next\` crashes immediately!\r
    • Safe Guard: ALWAYS write \`while (fast != NULL && fast->next != NULL)\`.\r
\r
--------------------------------------------------------------------------------\r
PART 2: THE 3 PHASES OF FLOYD'S ALGORITHM\r
--------------------------------------------------------------------------------\r
\r
PHASE 1: CYCLE DETECTION (Is there a loop?)\r
  1. Initialize \`slow = head\` and \`fast = head\`.\r
  2. In each iteration of the loop:\r
     • Advance \`slow = slow->next;\`\r
     • Advance \`fast = fast->next->next;\`\r
  3. If \`fast == NULL\` or \`fast->next == NULL\`:\r
     • The Hare reached the finish line! Return NULL (NO cycle).\r
  4. If \`slow == fast\`:\r
     • Collision! Return \`slow\` as the Meeting Point M.\r
\r
PHASE 2: FINDING THE LOOP START (Where does the loop begin?)\r
  1. Leave \`slow\` at the meeting point M.\r
  2. Reset a new pointer \`entry = head\`.\r
  3. Move BOTH \`entry\` and \`slow\` forward by 1 step at a time:\r
     • \`entry = entry->next;\`\r
     • \`slow = slow->next;\`\r
  4. The exact node where \`entry == slow\` is the LOOP START NODE S!\r
\r
PHASE 3: REMOVING THE LOOP (Fixing the list)\r
  1. Let \`loopStart = findCycleStart(head, meetingPoint)\`.\r
  2. Start a pointer \`ptr = loopStart\`.\r
  3. Traverse around the loop: \`while (ptr->next != loopStart) ptr = ptr->next;\`\r
  4. Set \`ptr->next = NULL;\`\r
  5. The cycle is eliminated! The list can now be safely printed or freed.\r
\r
--------------------------------------------------------------------------------\r
PART 3: THE MATHEMATICAL PROOF MADE SIMPLE (WHY PHASE 2 WORKS)\r
--------------------------------------------------------------------------------\r
\r
Let us break down the distances:\r
  • L = distance from \`head\` to loop start node S.\r
  • C = circumference (total number of nodes) of the loop.\r
  • x = distance from loop start S to meeting point M.\r
  • d = remaining distance inside the loop from M back to S (so d = C - x).\r
\r
When the Tortoise and Hare collide at M:\r
  • Distance traveled by Tortoise (\`slow\`):\r
      Dist(slow) = L + x\r
  • Distance traveled by Hare (\`fast\`):\r
      Dist(fast) = L + x + m * C    (where m >= 1 is the number of laps made)\r
\r
Because the Hare moves at EXACTLY twice the speed of the Tortoise:\r
      Dist(fast) = 2 * Dist(slow)\r
      L + x + m * C = 2 * (L + x)\r
      L + x + m * C = 2L + 2x\r
      m * C = L + x\r
      L = m * C - x\r
      L = (m - 1) * C + (C - x)\r
\r
Remember that \`d = C - x\` (the remaining distance from M to S)!\r
Therefore:\r
      L = (m - 1) * C + d\r
\r
WHAT DOES THIS EQUATION MEAN IN PLAIN ENGLISH?\r
It means:\r
  "The distance from the starting line (head) to the loop entrance (L) is\r
   EXACTLY EQUAL to the distance from the meeting point to the loop entrance (d),\r
   plus some number of full laps around the loop!"\r
\r
CONCRETE NUMERICAL EXAMPLE:\r
  Suppose:\r
    L = 3 nodes  (10 -> 20 -> 30 -> [40 is start])\r
    C = 5 nodes  ([40] -> 50 -> 60 -> 70 -> 80 -> [loops back to 40])\r
    x = 2 nodes  (Tortoise walks 3 steps to reach 40, plus 2 steps to 60)\r
  Meeting Point M = 60.\r
  Remaining distance from 60 back to 40:\r
    d = C - x = 5 - 2 = 3 nodes!\r
  Notice: L = 3 and d = 3!\r
  If Runner A starts at head (10) and Runner B starts at M (60), and both walk\r
  1 step at a time:\r
    • Step 1: Runner A is at 20, Runner B is at 70\r
    • Step 2: Runner A is at 30, Runner B is at 80\r
    • Step 3: Runner A is at 40, Runner B is at 40!\r
  COLLISION OCCURS AT EXACTLY NODE 40 (THE LOOP ENTRANCE)!\r
\r
--------------------------------------------------------------------------------\r
PART 4: COMMON STUDENT MISTAKES & EXAM TRAPS\r
--------------------------------------------------------------------------------\r
\r
1. MISTAKE: Checking \`slow->data == fast->data\` instead of \`slow == fast\`.\r
   • WHY IT FAILS: Two different nodes can contain the same number (e.g. 10).\r
     A cycle means both pointers hold the identical MEMORY ADDRESS.\r
\r
2. MISTAKE: Checking \`if (slow == fast)\` at the very beginning of the loop.\r
   • WHY IT FAILS: Both \`slow\` and \`fast\` start at \`head\`, so \`slow == fast\`\r
     is true on step 0! You must advance them FIRST, then compare.\r
\r
3. MISTAKE: Forgetting \`fast != NULL\` before checking \`fast->next != NULL\`.\r
   • WHY IT FAILS: If \`fast\` is \`NULL\`, evaluating \`fast->next\` causes a\r
     Segmentation Fault (SIGSEGV) crash!\r
\r
4. MISTAKE: Calling \`freeList(head)\` on a cyclic list without breaking the loop.\r
   • WHY IT FAILS: The \`free()\` function will loop indefinitely, attempting\r
     to free already-freed memory (Double-Free crash and heap corruption).\r
\r
--------------------------------------------------------------------------------\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
Mentor: Sukanta Hui · Data Structures & Algorithms Lab\r
================================================================================\r
`,R=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
/*\r
 * ============================================================================\r
 * FLOYD'S CYCLE-FINDING ALGORITHM (TORTOISE AND HARE)\r
 * Course: Data Structures & Algorithms\r
 * Center: Coder & AccoTax, Barrackpore\r
 * Mentor: Sukanta Hui\r
 * ============================================================================\r
 * This program demonstrates:\r
 * 1. Building a Linked List with a deliberate cycle (loop).\r
 * 2. Detecting whether a cycle exists using Slow and Fast pointers.\r
 * 3. Finding the exact starting node (entrance) of the loop.\r
 * 4. Removing (breaking) the loop to restore a healthy linear list.\r
 * 5. Safely traversing and printing the restored list.\r
 * ============================================================================\r
 */\r
\r
// Define the Node structure\r
typedef struct Node {\r
    int data;\r
    struct Node* next;\r
} Node;\r
\r
// Helper function to create a new heap-allocated node\r
Node* createNode(int data) {\r
    Node* newNode = (Node*)malloc(sizeof(Node));\r
    if (!newNode) {\r
        printf("Memory allocation failed!\\n");\r
        exit(1);\r
    }\r
    newNode->data = data;\r
    newNode->next = NULL;\r
    return newNode;\r
}\r
\r
/*\r
 * PHASE 1: CYCLE DETECTION\r
 * Returns the pointer to the meeting node if a cycle exists, or NULL if no cycle.\r
 * Slow moves 1 step: slow = slow->next\r
 * Fast moves 2 steps: fast = fast->next->next\r
 */\r
Node* detectCycle(Node* head) {\r
    if (head == NULL || head->next == NULL) {\r
        return NULL; // 0 or 1 node without loop\r
    }\r
\r
    Node* slow = head;\r
    Node* fast = head;\r
\r
    while (fast != NULL && fast->next != NULL) {\r
        slow = slow->next;          // Tortoise takes 1 step\r
        fast = fast->next->next;    // Hare takes 2 steps\r
\r
        // Did they collide?\r
        if (slow == fast) {\r
            return slow; // Meeting point found!\r
        }\r
    }\r
\r
    return NULL; // Fast reached NULL -> No cycle exists!\r
}\r
\r
/*\r
 * PHASE 2: FIND LOOP START NODE\r
 * Mathematical Invariant:\r
 * Distance(Head -> LoopStart) == Distance(MeetingPoint -> LoopStart)\r
 * Move ptr1 from head and ptr2 from meeting point at SAME speed (1 step each).\r
 * They will meet exactly at the Loop Start node!\r
 */\r
Node* findLoopStart(Node* head, Node* meetingPoint) {\r
    if (head == NULL || meetingPoint == NULL) return NULL;\r
\r
    Node* ptr1 = head;\r
    Node* ptr2 = meetingPoint;\r
\r
    while (ptr1 != ptr2) {\r
        ptr1 = ptr1->next;\r
        ptr2 = ptr2->next;\r
    }\r
\r
    return ptr1; // Both pointers now point to the Loop Start node!\r
}\r
\r
/*\r
 * PHASE 3: REMOVE (BREAK) THE LOOP\r
 * Find the last node in the loop whose 'next' points back to the Loop Start node.\r
 * Set its 'next' to NULL.\r
 */\r
void removeLoop(Node* head) {\r
    Node* meetingPoint = detectCycle(head);\r
    if (meetingPoint == NULL) {\r
        printf("No cycle detected. Nothing to remove.\\n");\r
        return;\r
    }\r
\r
    Node* loopStart = findLoopStart(head, meetingPoint);\r
    printf("-> Loop entrance identified at Node with value: [%d]\\n", loopStart->data);\r
\r
    // Traverse the loop to find the node pointing back to loopStart\r
    Node* temp = loopStart;\r
    while (temp->next != loopStart) {\r
        temp = temp->next;\r
    }\r
\r
    // Break the loop!\r
    temp->next = NULL;\r
    printf("-> Loop successfully broken! Node [%d]->next is now set to NULL.\\n", temp->data);\r
}\r
\r
// Safely print list (up to maxNodes to avoid hanging if a cycle exists)\r
void printListSafe(Node* head, int maxNodes) {\r
    Node* curr = head;\r
    int count = 0;\r
    while (curr != NULL && count < maxNodes) {\r
        printf("[%d] -> ", curr->data);\r
        curr = curr->next;\r
        count++;\r
    }\r
    if (curr == NULL) {\r
        printf("NULL\\n");\r
    } else {\r
        printf("... (Cycle detected, stopped to prevent infinite print!)\\n");\r
    }\r
}\r
\r
int main() {\r
    printf("====================================================================\\n");\r
    printf("     FLOYD'S CYCLE-FINDING ALGORITHM (TORTOISE AND HARE) IN C       \\n");\r
    printf("              Coder & AccoTax - Barrackpore Lab                     \\n");\r
    printf("====================================================================\\n\\n");\r
\r
    // 1. Construct a linear linked list: 10 -> 20 -> 30 -> 40 -> 50 -> 60 -> NULL\r
    Node* head = createNode(10);\r
    head->next = createNode(20);\r
    head->next->next = createNode(30);\r
    head->next->next->next = createNode(40);\r
    head->next->next->next->next = createNode(50);\r
    head->next->next->next->next->next = createNode(60);\r
\r
    printf("Step 1: Created healthy linear linked list:\\n");\r
    printListSafe(head, 20);\r
\r
    // 2. Deliberately create a cycle: Node 60 points back to Node 30\r
    // Straight path L = 10 -> 20 (length 2)\r
    // Loop nodes: 30 -> 40 -> 50 -> 60 -> (back to 30) (length 4)\r
    Node* loopEntrance = head->next->next; // Node 30\r
    head->next->next->next->next->next->next = loopEntrance; // 60 -> 30\r
\r
    printf("\\nStep 2: Created a loop: Node [60]->next now points back to Node [%d]!\\n", loopEntrance->data);\r
    printf("List inspection with loop guard:\\n");\r
    printListSafe(head, 10);\r
\r
    // 3. Phase 1: Detect cycle\r
    printf("\\nStep 3: Running Floyd's Cycle Detection...\\n");\r
    Node* meeting = detectCycle(head);\r
    if (meeting != NULL) {\r
        printf("-> CYCLE DETECTED! Tortoise and Hare collided at Node with value: [%d]\\n", meeting->data);\r
    } else {\r
        printf("-> No cycle detected.\\n");\r
    }\r
\r
    // 4. Phase 2 & 3: Find loop start and remove the loop\r
    printf("\\nStep 4: Locating loop entrance and breaking the cycle...\\n");\r
    removeLoop(head);\r
\r
    // 5. Verify the restored list\r
    printf("\\nStep 5: Printing restored linked list:\\n");\r
    printListSafe(head, 20);\r
\r
    // 6. Memory cleanup\r
    Node* curr = head;\r
    while (curr != NULL) {\r
        Node* nextNode = curr->next;\r
        free(curr);\r
        curr = nextNode;\r
    }\r
    printf("\\n-> All memory freed with zero leaks. Program completed successfully.\\n");\r
\r
    return 0;\r
}\r
`,l=[{idx:0,val:10,addr:"0x1000"},{idx:1,val:20,addr:"0x1018"},{idx:2,val:30,addr:"0x1030"},{idx:3,val:40,addr:"0x1048"},{idx:4,val:50,addr:"0x1060"}],k=[{id:"node",term:"Node (নোড)",category:"Core Basics",simpleExplanation:"An individual two-compartment storage box in computer memory.",realWorldAnalogy:"Like a single passenger coach in a train, or a locker with two shelves: the top shelf stores your item, the bottom shelf has the keycard to the next locker.",cSyntax:"typedef struct Node { int data; struct Node *next; } Node;",whyItMatters:"Everything in a linked list is built out of nodes connected one after another.",badge:"Building Block"},{id:"pointer",term:"Pointer (পয়েন্টার)",category:"Core Basics",simpleExplanation:"A memory address card that points to where another node lives in RAM.",realWorldAnalogy:"A slip of paper with your friend's home GPS coordinates written on it. It is not the house itself; it just tells you where to find the house.",cSyntax:"Node *next; // stores the address of the next node",whyItMatters:"Instead of sitting next to each other in RAM (like an array), linked list nodes can be anywhere in memory, held together purely by pointers.",badge:"Memory Address"},{id:"head",term:"Head Pointer (হেড পয়েন্টার)",category:"Core Basics",simpleExplanation:"The starting entrance gate of the linked list.",realWorldAnalogy:"The engine at the front of a train, or the first clue in a treasure hunt. If you lose this clue, you lose the whole hunt!",cSyntax:"Node *head = createNode(10);",whyItMatters:"If you lose the head pointer, you cannot access any node in the list, creating a permanent memory leak.",badge:"Starting Point"},{id:"null",term:"NULL (নাল)",category:"Core Basics",simpleExplanation:"The universal dead-end sign in C (memory address 0x0).",realWorldAnalogy:"A signpost reading 'END OF THE ROAD — NO MORE PATHS AHEAD'.",cSyntax:"node->next = NULL; // signals the end of the list",whyItMatters:"In a healthy linear list, the final node's next pointer points to NULL, telling loops when to safely stop.",badge:"Dead End"},{id:"cycle",term:"Cycle / Loop (সাইকেল বা লুপ)",category:"Cycle Anatomy",simpleExplanation:"A defect where the last node loops back to an earlier node instead of pointing to NULL.",realWorldAnalogy:"A circular roundabout with no exit road. A driver enters and spins in circles forever without ever reaching home.",cSyntax:"tail->next = loopStart; // creates an infinite cycle!",whyItMatters:"Traversing a cyclic list with while (curr != NULL) will lock your CPU in an infinite loop and freeze your application.",badge:"Defect"},{id:"floyd",term:"Floyd's Algorithm (Tortoise & Hare)",category:"The Two Runners",simpleExplanation:"A clever method that detects loops using two runners moving at different speeds without eating up extra RAM.",realWorldAnalogy:"Aesop's fable in computer science: a steady Tortoise and a sprinting Hare running on a closed track.",cSyntax:"slow = slow->next; fast = fast->next->next;",whyItMatters:"Invented by Turing Award winner Robert W. Floyd in 1967, it solves cycle detection in O(1) memory instead of O(N) memory.",badge:"Classic Algorithm"},{id:"slow",term:"Slow Pointer (Tortoise 🐢)",category:"The Two Runners",simpleExplanation:"The steady runner that moves forward by exactly 1 node per step.",realWorldAnalogy:"A walker taking 1 step per beat of a metronome.",cSyntax:"slow = slow->next; // moves 1 node forward",whyItMatters:"Guarantees that no nodes are skipped on the straight path or inside the loop.",badge:"Speed = 1x"},{id:"fast",term:"Fast Pointer (Hare 🐇)",category:"The Two Runners",simpleExplanation:"The fast runner that leaps forward by exactly 2 nodes per step.",realWorldAnalogy:"A runner taking 2 steps per beat of the metronome (double the speed of the walker).",cSyntax:"fast = fast->next->next; // moves 2 nodes forward",whyItMatters:"Runs around the loop and catches up to the slow pointer from behind.",badge:"Speed = 2x"},{id:"relative_speed",term:"Relative Speed (আপেক্ষিক গতিবেগ)",category:"The Two Runners",simpleExplanation:"The speed difference between the two runners: Speed(Fast) - Speed(Slow) = 2 - 1 = 1 node per step.",realWorldAnalogy:"If you walk at 1 m/s and someone chases you at 2 m/s, they close the distance between you by exactly 1 meter every single second.",cSyntax:"Gap reduces: ... 4 -> 3 -> 2 -> 1 -> 0 (collision!)",whyItMatters:"Because the gap shrinks by exactly 1 node each step, the Hare can NEVER hop over or miss the Tortoise inside a cycle!",badge:"Gap Closes by 1"},{id:"meeting_point",term:"Meeting Point (M) (সংঘর্ষ বিন্দু)",category:"Cycle Anatomy",simpleExplanation:"The exact node where slow == fast inside the loop.",realWorldAnalogy:"The point on a circular track where the faster runner catches up and tags the slower runner on the back.",cSyntax:"if (slow == fast) { /* Collision! Loop detected */ }",whyItMatters:"Proves beyond any doubt that a loop exists. However, it is usually NOT the start of the loop!",badge:"Collision Node"},{id:"loop_start",term:"Loop Start / Entrance (S) (লুপের প্রবেশদ্বার)",category:"Cycle Anatomy",simpleExplanation:"The junction node where the straight path joins into the circular ring.",realWorldAnalogy:"The entrance ramp of a highway interchange where traffic from the city merges into the circular ring road.",cSyntax:"while (entry != slow) { entry = entry->next; slow = slow->next; }",whyItMatters:"This node has two incoming pointers (one from the straight line, one from the tail of the loop). Phase 2 pinpoints this exact node.",badge:"Entrance Node"},{id:"loop_removal",term:"Loop Removal (লুপ অপসারণ)",category:"Cycle Anatomy",simpleExplanation:"Fixing the defect by finding the node that loops back and setting its next pointer to NULL.",realWorldAnalogy:"Snipping the circular track with wire cutters and laying it flat so it has a clear, safe finish line.",cSyntax:"lastInLoop->next = NULL; // List is now healthy!",whyItMatters:"Restores a standard linear linked list so you can safely print, count, or free() memory without infinite loops.",badge:"Remediation"},{id:"aux_space",term:"Auxiliary Space O(1) (মেমোরি সাশ্রয়)",category:"Safety & Complexity",simpleExplanation:"Using a tiny, fixed amount of extra memory (just 2 or 3 pointer variables), no matter how big the list is.",realWorldAnalogy:"Remembering two numbers in your head instead of carrying a giant encyclopedia around.",cSyntax:"Node *slow, *fast, *entry; // Only 24 bytes in RAM!",whyItMatters:"A Hash Table storing addresses of 10 million nodes takes 80 MB of extra RAM. Floyd's algorithm uses 0 extra bytes beyond 3 pointers.",badge:"O(1) Memory"},{id:"time_complexity",term:"Time Complexity O(N) (সময় জটিলতা)",category:"Safety & Complexity",simpleExplanation:"The total number of steps taken is directly proportional to the number of nodes (linear time).",realWorldAnalogy:"Running two laps around a stadium takes twice as long as one lap, but not 10,000 times as long.",cSyntax:"Total iterations <= 2 * N",whyItMatters:"The Tortoise is caught before it even finishes one full lap around the loop, making this algorithm ultra-fast.",badge:"Linear Time"},{id:"sigsegv",term:"Segmentation Fault (SIGSEGV)",category:"Safety & Complexity",simpleExplanation:"A fatal crash that happens when your C program tries to read from an invalid or NULL memory address.",realWorldAnalogy:"Trying to open a locker door that doesn't exist; the computer security guard immediately shuts down your program.",cSyntax:"while (fast != NULL && fast->next != NULL) // Mandatory guard!",whyItMatters:"If fast is NULL, writing fast->next crashes instantly. The short-circuit && operator protects your program.",badge:"Critical Guard"},{id:"double_free",term:"Double-Free Heap Corruption",category:"Safety & Complexity",simpleExplanation:"A severe crash that occurs when free() is called twice on the exact same memory address.",realWorldAnalogy:"Trying to return an already returned book to the library clerk and causing an error in their ledger.",cSyntax:"free(node); // must only be called ONCE per allocated node",whyItMatters:"If you call freeList() on a list with an unbroken cycle, the traversal will visit already-freed nodes and crash the operating system heap.",badge:"Memory Safety"}];function ge(){const v=r.useRef([]),[j,H]=r.useState("All"),[u,F]=r.useState(""),[E,W]=r.useState("floyd"),[o,I]=r.useState(2),[a,c]=r.useState("phase1"),[p,S]=r.useState(0),[N,T]=r.useState(0),[y,C]=r.useState(null),[w,A]=r.useState(0),[g,x]=r.useState(!1),m=r.useRef(null),[D,i]=r.useState("Phase 1 Ready: Both 🐢 slow and 🐇 fast start at Head [10]. Click 'Step Tortoise & Hare' or 'Auto Play'!");r.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(n=>{n.isIntersecting&&n.target.classList.add("is-visible")})},{threshold:.08});return v.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]);const d=t=>{t&&!v.current.includes(t)&&v.current.push(t)},b=t=>t===null||t===-1?-1:t<l.length-1?t+1:o!==null?o:-1,L=(t=o)=>{m.current&&clearInterval(m.current),x(!1),I(t),c("phase1"),S(0),T(0),C(null),A(0),i(t===null?"No-Cycle Mode: Tail [50] points to NULL. Watch fast safely reach NULL without crashing!":`Cycle Mode: Tail [50] loops back to [${l[t].val}]. Both runners start at Head [10].`)},O=()=>{if(a==="phase1"){const t=b(N);if(N===-1||t===-1){c("no_cycle"),x(!1),i("🐇 fast reached NULL! Safe termination: NO cycle exists in this linked list.");return}const s=b(p),n=b(t),h=w+1;S(s),T(n),A(h),n===-1?(c("no_cycle"),x(!1),i(`Step ${h}: 🐇 fast stepped onto NULL! The list terminated safely with NO cycle.`)):s===n?(c("met"),x(!1),i(`Step ${h}: 💥 COLLISION at [${l[s].val}]! slow == fast proves a cycle exists! Notice: this is the Meeting Point (M), which is NOT necessarily the Loop Start. Now click 'Start Phase 2'!`)):i(`Step ${h}: 🐢 slow moved +1 to [${l[s].val}], 🐇 fast sprinted +2 to [${l[n].val}]. Gap is closing by 1 node!`)}else if(a==="phase2"){if(y===p){c("found_start"),x(!1),i(`🎯 FOUND LOOP START at [${l[y].val}]! entry and slow collided at the exact cycle entrance!`);return}const t=b(y),s=b(p),n=w+1;C(t),S(s),A(n),t===s?(c("found_start"),x(!1),i(`Step ${n}: 🎯 entry == slow at [${l[t].val}]! That is the EXACT Loop Start Node (Entrance)! Now click 'Break Loop' to heal the list.`)):i(`Phase 2 Step ${n}: 📍 entry moved +1 to [${l[t].val}], 🐢 slow moved +1 to [${l[s].val}].`)}},B=()=>{c("phase2"),C(0),T(-1),p===0?(c("found_start"),i("📍 entry = Head [10] and 🐢 slow is already at [10]! Head itself is the Loop Start!")):i(`Phase 2 Initiated: 📍 entry placed at Head [10], 🐢 slow remains at Meeting Point [${l[p].val}]. Both move forward 1 step at a time!`)},q=()=>{I(null),c("broken"),x(!1),i("✂️ Phase 3 Complete: Loop Snipped! We walked around the loop to Node [50] (whose next pointed to loopStart) and set [50]->next = NULL. The list is now 100% linear and safe for free()!")};r.useEffect(()=>(g?m.current=setInterval(()=>{O()},1200):m.current&&clearInterval(m.current),()=>{m.current&&clearInterval(m.current)}),[g,a,p,N,y,w,o]);const Y=["All","Core Basics","The Two Runners","Cycle Anatomy","Safety & Complexity"],U=k.filter(t=>{const s=j==="All"||t.category===j,n=t.term.toLowerCase().includes(u.toLowerCase())||t.simpleExplanation.toLowerCase().includes(u.toLowerCase())||t.realWorldAnalogy.toLowerCase().includes(u.toLowerCase())||t.whyItMatters.toLowerCase().includes(u.toLowerCase());return s&&n}),f=k.find(t=>t.id===E)||k[5];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section { opacity: 0.99; transform: translateY(0); transition: opacity 0.4s ease-out, transform 0.4s ease-out; }
        .reveal-section.is-visible { opacity: 1; transform: translateY(0); }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 md:p-10 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-10 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx(Q,{className:"w-4 h-4 text-cyan-400"}),e.jsx("span",{children:"DSA Module 001_002 · Topic 2"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 tracking-tight leading-tight",children:"Floyd's Cycle-Finding Algorithm (Tortoise & Hare)"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["A comprehensive, beginner-friendly guide explaining ",e.jsx("strong",{className:"text-cyan-300",children:"every single term in simple words"}),", the intuitive mechanics of cycle detection, finding the loop entrance, and safe loop removal in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(1)"})," space."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-slate-400 pt-2",children:[e.jsxs("span",{className:"px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400 flex items-center gap-1.5",children:[e.jsx(Z,{className:"w-3.5 h-3.5"})," Course: DSA-C-102"]}),e.jsx("span",{className:"px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/40 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-300 font-bold text-lg sm:text-xl",children:[e.jsx(J,{className:"w-5 h-5 text-cyan-400"}),e.jsx("h2",{children:"Master the Vocabulary: Every Single Term Explained in Simple Words"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"New to linked lists or Floyd's algorithm? Read each term below with real-life metaphors and C code equivalents."})]}),e.jsxs("div",{className:"relative min-w-[240px]",children:[e.jsx(ee,{className:"w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"}),e.jsx("input",{type:"text",placeholder:"Search any term (e.g. pointer, relative speed)...",value:u,onChange:t=>F(t.target.value),className:"w-full bg-slate-950/80 border border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition"})]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:Y.map(t=>e.jsx("button",{onClick:()=>H(t),className:`px-3 py-1.5 rounded-xl text-xs font-medium transition ${j===t?"bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20":"bg-slate-950/70 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:t},t))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[e.jsxs("div",{className:"lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1",children:[U.map(t=>{const s=E===t.id;return e.jsxs("div",{onClick:()=>W(t.id),className:`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-left ${s?"bg-cyan-950/50 border-cyan-400 shadow-lg ring-1 ring-cyan-400":"bg-slate-950/70 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950"}`,children:[e.jsxs("div",{className:"flex items-center justify-between gap-1 mb-1.5",children:[e.jsx("span",{className:"font-bold text-xs sm:text-sm text-cyan-200 truncate",children:t.term}),e.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400 font-mono",children:t.badge})]}),e.jsx("p",{className:"text-xs text-slate-300 line-clamp-2 leading-relaxed",children:t.simpleExplanation})]},t.id)}),U.length===0&&e.jsxs("div",{className:"col-span-2 text-center py-10 text-slate-500 text-xs",children:['No terms match your search "',u,'". Try searching "pointer", "loop", or "speed".']})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 border border-cyan-500/40 rounded-2xl p-5 md:p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold",children:f.category}),e.jsxs("h3",{className:"text-lg sm:text-xl font-bold text-white flex items-center gap-2 mt-0.5",children:[e.jsx("span",{children:"📌"})," ",f.term]})]}),e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-700 text-cyan-300 text-xs font-mono font-semibold",children:f.badge})]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"💡"})," In Plain Simple Words:"]}),e.jsx("p",{className:"text-slate-200 bg-slate-900/80 p-3 rounded-xl border border-slate-800 leading-relaxed",children:f.simpleExplanation})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-bold text-emerald-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🌍"})," Real-World Metaphor:"]}),e.jsxs("p",{className:"text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed italic",children:['"',f.realWorldAnalogy,'"']})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-bold text-sky-300 flex items-center gap-1.5",children:[e.jsx(te,{className:"w-3.5 h-3.5"})," In C Code:"]}),e.jsx("pre",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800 text-cyan-300 font-mono text-xs overflow-x-auto",children:e.jsx("code",{children:f.cSyntax})})]}),e.jsxs("div",{className:"space-y-1 pt-1",children:[e.jsxs("span",{className:"text-xs font-bold text-indigo-300 flex items-center gap-1.5",children:[e.jsx(se,{className:"w-3.5 h-3.5"})," Why It Matters Here:"]}),e.jsx("p",{className:"text-slate-300 text-xs leading-relaxed",children:f.whyItMatters})]})]})]})]})]})}),e.jsx("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-xl text-cyan-400",children:"💬"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Barrackpore Lab Classroom Discussion: Unraveling the Mysteries"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Mentor Sukanta Hui clarifying common student doubts with Swadeep, Tuhina, and Abhronila."})]})]}),e.jsxs("div",{className:"space-y-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-300 font-bold",children:[e.jsx("span",{children:"🙋‍♂️"})," Swadeep:",e.jsx("span",{className:"text-xs font-normal text-slate-400",children:`"Sir, the Hare moves 2 steps while the Tortoise moves 1 step. Isn't it possible that the Hare leaps right OVER the Tortoise inside a loop and they never collide?"`})]}),e.jsxs("div",{className:"border-l-2 border-cyan-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5",children:[e.jsxs("span",{className:"font-bold text-cyan-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"👨‍🏫"})," Sukanta Sir:"]}),e.jsxs("p",{className:"leading-relaxed",children:['"Think about ',e.jsx("strong",{children:"Relative Speed"}),"! If you run at 2 meters/sec and Swadeep walks at 1 meter/sec, from Swadeep's perspective, you are closing the gap between you by exactly ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"2 - 1 = 1 meter"})," on every single second!"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["If the gap between them inside the loop starts at 5 nodes, the gap becomes 4 on the next step, then 3, then 2, then 1, and finally 0 (collision!). Because the gap decreases by ",e.jsx("strong",{children:"integers of 1"}),', it is mathematically impossible to skip past each other without hitting zero!"']})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-300 font-bold",children:[e.jsx("span",{children:"🙋‍♀️"})," Tuhina:",e.jsx("span",{className:"text-xs font-normal text-slate-400",children:`"Sir, when slow == fast in Phase 1, does that meeting point tell us where the loop began? Can't we just return that node as the loop entrance?"`})]}),e.jsxs("div",{className:"border-l-2 border-emerald-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5",children:[e.jsxs("span",{className:"font-bold text-emerald-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"👨‍🏫"})," Sukanta Sir:"]}),e.jsxs("p",{className:"leading-relaxed",children:['"NO, Tuhina! That is the ',e.jsx("strong",{children:"#1 most common mistake in interviews"}),". Think about it: the Tortoise takes time to walk down the straight tail (",e.jsx("code",{className:"text-amber-300 font-mono",children:"L"})," steps). By the time the Tortoise enters the circular loop, the fast Hare has already been spinning inside the loop for multiple laps!"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["They collide somewhere ",e.jsx("em",{children:"inside"})," the loop, not at the gate. That's why we need ",e.jsx("strong",{children:"Phase 2"}),": we reset an ",e.jsx("code",{className:"text-amber-300 font-mono",children:"entry"})," pointer back to ",e.jsx("code",{className:"font-mono",children:"head"}),' and walk both pointers 1 step at a time to find the exact gate where the cycle starts!"']})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-300 font-bold",children:[e.jsx("span",{children:"🙋‍♀️"})," Abhronila:",e.jsx("span",{className:"text-xs font-normal text-slate-400",children:`"Sir, why can't we just store visited node pointers in a Hash Table? If we see an address already in our set, that's our cycle!"`})]}),e.jsxs("div",{className:"border-l-2 border-indigo-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5",children:[e.jsxs("span",{className:"font-bold text-indigo-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"👨‍🏫"})," Sukanta Sir:"]}),e.jsxs("p",{className:"leading-relaxed",children:['"A Hash Table works, but it costs ',e.jsx("code",{className:"text-rose-400 font-mono",children:"O(N) Auxiliary Space"}),"! If your list has 50 million records (like in high-frequency trading or Linux kernel routing tables), storing 50 million 64-bit pointers takes 400 Megabytes of extra RAM!"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Floyd's algorithm uses ",e.jsx("strong",{children:"just TWO pointer variables"})," (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(1) space = 16 bytes"}),") and still runs in fast linear time ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"O(N)"}),'. That is the beauty of algorithmic elegance."']})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-300 font-bold",children:[e.jsx("span",{children:"🙋‍♂️"})," Debangshu:",e.jsx("span",{className:"text-xs font-normal text-slate-400",children:'"Sir, why do we write while (fast != NULL && fast->next != NULL) instead of just while (fast != NULL)?"'})]}),e.jsxs("div",{className:"border-l-2 border-amber-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5",children:[e.jsxs("span",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"👨‍🏫"})," Sukanta Sir:"]}),e.jsxs("p",{className:"leading-relaxed",children:['"Because ',e.jsx("code",{className:"text-cyan-300 font-mono",children:"fast->next->next"})," requires taking TWO jumps! If ",e.jsx("code",{className:"font-mono",children:"fast->next"})," is NULL (like when you are standing on the last node of an odd-length linear list), evaluating ",e.jsx("code",{className:"text-rose-400 font-mono",children:"NULL->next"})," will trigger an immediate ",e.jsx("strong",{children:"Segmentation Fault (SIGSEGV)"})," and crash your program! C's short-circuit ",e.jsx("code",{className:"font-mono text-cyan-300",children:"&&"}),' stops immediately if either condition is false."']})]})]})]})]})}),e.jsxs("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"text-center space-y-2",children:[e.jsx("h2",{className:"text-xl sm:text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-indigo-300",children:"The 3 Phases of Floyd's Cycle Algorithm"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto",children:"Every cycle problem is solved in three deliberate, easy-to-understand stages."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-5",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 space-y-3 relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold",children:"Phase 1"}),e.jsx("span",{className:"text-xl",children:"🏃"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Detection (Is there a cycle?)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Place 🐢 ",e.jsx("code",{className:"font-mono text-emerald-300",children:"slow"})," and 🐇 ",e.jsx("code",{className:"font-mono text-cyan-300",children:"fast"})," at ",e.jsx("code",{className:"font-mono",children:"head"}),". Move slow by 1, fast by 2."]}),e.jsxs("div",{className:"bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1",children:[e.jsxs("div",{children:["• If fast hits NULL: ",e.jsx("span",{className:"text-emerald-400",children:"NO cycle"})]}),e.jsxs("div",{children:["• If slow == fast: ",e.jsx("span",{className:"text-cyan-400",children:"Cycle confirmed (Node M)"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 space-y-3 relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-amber-950 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold",children:"Phase 2"}),e.jsx("span",{className:"text-xl",children:"🎯"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Localization (Where is the Loop Start?)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Keep 🐢 ",e.jsx("code",{className:"font-mono text-emerald-300",children:"slow"})," at meeting point M. Reset 📍 ",e.jsx("code",{className:"font-mono text-amber-300",children:"entry = head"}),". Move BOTH by 1 step!"]}),e.jsxs("div",{className:"bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1",children:[e.jsx("div",{children:"• entry = entry->next (1 step)"}),e.jsx("div",{children:"• slow = slow->next (1 step)"}),e.jsxs("div",{children:["• Where they meet = ",e.jsx("span",{className:"text-amber-400",children:"Loop Start S"}),"!"]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-2xl p-5 space-y-3 relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-rose-950 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold",children:"Phase 3"}),e.jsx("span",{className:"text-xl",children:"✂️"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Remediation (Break the Loop Safely)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Walk around the loop to find the tail node whose ",e.jsx("code",{className:"font-mono text-rose-300",children:"next == loopStart"}),", then set its ",e.jsx("code",{className:"font-mono text-emerald-400",children:"next = NULL"}),"."]}),e.jsxs("div",{className:"bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1",children:[e.jsx("div",{children:"• Find ptr where ptr->next == S"}),e.jsx("div",{children:"• Set ptr->next = NULL;"}),e.jsxs("div",{children:["• ",e.jsx("span",{className:"text-emerald-400",children:"List is cured & safe to free()!"})]})]})]})]})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/95 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive Step-by-Step Cycle Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Watch Tortoise 🐢 and Hare 🐇 race node-by-node. Choose a topology below:"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("button",{onClick:()=>L(2),className:`px-3 py-1.5 rounded-xl border transition ${o===2?"bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-md":"bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"Loop → Node [30] (Mid)"}),e.jsx("button",{onClick:()=>L(0),className:`px-3 py-1.5 rounded-xl border transition ${o===0?"bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-md":"bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"Loop → Head [10] (Full)"}),e.jsx("button",{onClick:()=>L(null),className:`px-3 py-1.5 rounded-xl border transition ${o===null?"bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md":"bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"}`,children:"No Loop (NULL Finish)"})]})]}),e.jsxs("div",{className:"p-5 md:p-6 bg-slate-950/95 rounded-2xl border border-slate-800/90 overflow-x-auto space-y-4",children:[e.jsxs("div",{className:"text-[11px] font-mono text-slate-400 flex items-center justify-between",children:[e.jsx("span",{children:"📍 Memory Chain (Track Length: 5 Nodes)"}),e.jsxs("span",{className:"text-cyan-400",children:["Step Count: ",w]})]}),e.jsxs("div",{className:"flex items-center gap-2 sm:gap-3 min-w-[620px] py-4",children:[l.map((t,s)=>{const n=p===s,h=N===s&&(a==="phase1"||a==="met"),P=y===s&&(a==="phase2"||a==="found_start"),M=o===s,G=a==="met"&&n&&h,_=a==="found_start"&&y===s;return e.jsxs($.Fragment,{children:[e.jsxs("div",{className:"flex flex-col items-center gap-1.5 flex-1 max-w-[130px]",children:[e.jsxs("div",{className:"h-7 flex items-center justify-center gap-1",children:[n&&e.jsx("span",{className:"px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold animate-pulse",children:"🐢 slow"}),h&&e.jsx("span",{className:"px-2 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold animate-pulse",children:"🐇 fast"}),P&&e.jsx("span",{className:"px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400 text-amber-300 text-[10px] font-mono font-bold animate-pulse",children:"📍 entry"})]}),e.jsxs("div",{className:`w-full px-3 py-2.5 rounded-2xl border text-center transition-all duration-300 shadow-md ${_?"border-amber-400 bg-amber-950/70 ring-2 ring-amber-400 scale-105":G?"border-rose-400 bg-rose-950/70 ring-2 ring-rose-400 scale-105":n&&h?"border-cyan-400 bg-cyan-950/60 scale-105":n||h||P?"border-cyan-500/50 bg-slate-900 scale-102":M&&o!==null?"border-amber-600/40 bg-amber-950/20":"border-slate-800 bg-slate-900/80"}`,children:[e.jsxs("div",{className:"text-[10px] font-mono flex items-center justify-between text-slate-400 mb-0.5",children:[e.jsx("span",{children:s===0?"HEAD":`Node ${s}`}),e.jsx("span",{className:"text-[9px] text-slate-500",children:t.addr})]}),e.jsx("div",{className:"text-xl font-extrabold text-white",children:t.val}),e.jsx("div",{className:"text-[9px] font-mono mt-1 text-slate-400",children:M&&o!==null?e.jsx("span",{className:"text-amber-300 font-bold",children:"★ GATE S"}):e.jsx("span",{children:"next →"})})]})]}),s<l.length-1&&e.jsx("span",{className:"text-cyan-500/80 font-bold text-lg select-none pb-4",children:"→"})]},t.idx)}),e.jsx("span",{className:"text-cyan-500 font-bold text-lg select-none pb-4",children:"→"}),e.jsx("div",{className:"pb-4",children:o!==null?e.jsxs("div",{className:"px-3 py-2 rounded-xl bg-amber-950/70 border border-amber-500/60 text-amber-300 font-mono text-xs font-bold shadow-md",children:["↩ Loops back to [",l[o].val,"]"]}):e.jsx("div",{className:"px-3 py-2 rounded-xl bg-slate-900 border border-rose-500/50 text-rose-400 font-mono text-xs font-bold shadow-md",children:"NULL (End)"})})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[(a==="phase1"||a==="phase2")&&e.jsxs("button",{onClick:O,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg flex items-center gap-1.5 cursor-pointer",children:[e.jsx(ne,{className:"w-4 h-4"}),e.jsx("span",{children:a==="phase1"?"Next Step: Tortoise (+1) & Hare (+2)":"Next Step: Entry (+1) & Slow (+1)"})]}),(a==="phase1"||a==="phase2")&&e.jsx("button",{onClick:()=>x(!g),className:`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer border ${g?"bg-amber-500 text-slate-950 border-amber-400":"bg-slate-900 text-slate-300 border-slate-700 hover:text-white"}`,children:g?e.jsxs(e.Fragment,{children:[e.jsx(ae,{className:"w-4 h-4"})," ",e.jsx("span",{children:"Pause"})]}):e.jsxs(e.Fragment,{children:[e.jsx(re,{className:"w-4 h-4"})," ",e.jsx("span",{children:"Auto Play"})]})}),a==="met"&&e.jsxs("button",{onClick:B,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg flex items-center gap-1.5 cursor-pointer animate-bounce",children:[e.jsx(oe,{className:"w-4 h-4"}),e.jsx("span",{children:"Start Phase 2: Find Loop Start Node"})]}),a==="found_start"&&o!==null&&e.jsxs("button",{onClick:q,className:"px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg flex items-center gap-1.5 cursor-pointer animate-pulse",children:[e.jsx(le,{className:"w-4 h-4"}),e.jsx("span",{children:"Phase 3: Break Loop ([50]->next = NULL)"})]})]}),e.jsxs("button",{onClick:()=>L(o),className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs sm:text-sm border border-slate-800 transition flex items-center gap-1.5 cursor-pointer",children:[e.jsx(ie,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Reset Simulation"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-cyan-500/40 rounded-2xl p-4 font-mono text-xs sm:text-sm text-cyan-200 flex items-start gap-3 shadow-inner",children:[e.jsx("span",{className:"text-lg",children:"📢"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"font-bold text-cyan-400",children:"Live Commentary:"}),e.jsx("p",{className:"leading-relaxed text-slate-200",children:D})]})]})]})}),e.jsxs("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"text-center space-y-2",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl md:text-3xl font-extrabold text-white flex items-center justify-center gap-2",children:[e.jsx("span",{children:"📐"})," The Mathematical Proof Made Crystal Clear (Why Phase 2 Works)"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto",children:"Students often find the algebra confusing. Here is the step-by-step breakdown using plain arithmetic and physical distances."})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-5",children:[e.jsxs("h3",{className:"text-base sm:text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Understand the 4 Variables"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"font-bold text-cyan-300 font-mono text-sm",children:"L"}),e.jsxs("div",{className:"text-slate-300 mt-1",children:["Distance (number of nodes) from ",e.jsx("code",{className:"font-mono text-cyan-400",children:"head"})," to the loop entrance node ",e.jsx("strong",{className:"text-amber-300",children:"S"}),"."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"font-bold text-emerald-300 font-mono text-sm",children:"C"}),e.jsx("div",{className:"text-slate-300 mt-1",children:"Total circumference (number of nodes) inside the circular loop."})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"font-bold text-rose-300 font-mono text-sm",children:"x"}),e.jsxs("div",{className:"text-slate-300 mt-1",children:["Distance from the loop entrance ",e.jsx("strong",{className:"text-amber-300",children:"S"})," to the meeting point ",e.jsx("strong",{className:"text-rose-300",children:"M"}),"."]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"font-bold text-indigo-300 font-mono text-sm",children:"d = C - x"}),e.jsxs("div",{className:"text-slate-300 mt-1",children:["Remaining distance from the meeting point ",e.jsx("strong",{className:"text-rose-300",children:"M"})," back to the loop entrance ",e.jsx("strong",{className:"text-amber-300",children:"S"}),"."]})]})]}),e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsx("h4",{className:"text-sm font-bold text-white",children:"The 4-Line Algebraic Derivation:"}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-xs sm:text-sm text-amber-200 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{children:"1. Distance(slow)"}),e.jsx("span",{className:"text-slate-400",children:"= L + x"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{children:"2. Distance(fast)"}),e.jsx("span",{className:"text-slate-400",children:"= L + x + m·C (m = full laps)"})]}),e.jsxs("div",{className:"flex items-center justify-between text-cyan-300",children:[e.jsx("span",{children:"3. Since fast = 2·slow"}),e.jsx("span",{children:"2·(L + x) = L + x + m·C"})]}),e.jsxs("div",{className:"border-t border-slate-800 pt-2 flex items-center justify-between text-emerald-300 font-bold",children:[e.jsx("span",{children:"4. Simplifying gives:"}),e.jsx("span",{className:"text-base text-emerald-400",children:"L = (m - 1)·C + (C - x)"})]})]})]}),e.jsxs("div",{className:"p-3.5 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-emerald-200 leading-relaxed",children:[e.jsx("strong",{children:"Plain English Meaning:"})," Walking ",e.jsx("code",{className:"font-mono text-cyan-300",children:"L"})," steps forward from ",e.jsx("code",{className:"font-mono",children:"head"})," lands on the EXACT same node as walking ",e.jsx("code",{className:"font-mono text-amber-300",children:"d = (C - x)"})," steps forward from the meeting point (plus some number of full laps around the loop)!"]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-4",children:[e.jsxs("h3",{className:"text-base sm:text-lg font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," Concrete Numerical Example"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Let us plug in real numbers so you can visualize the exact steps:"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsxs("div",{children:["• Tail Length ",e.jsx("span",{className:"text-cyan-300",children:"L = 3"})," (Nodes 10 → 20 → 30 → [40])"]}),e.jsxs("div",{children:["• Loop Length ",e.jsx("span",{className:"text-emerald-300",children:"C = 5"})," ([40] → 50 → 60 → 70 → 80 → [40])"]}),e.jsxs("div",{children:["• Meeting Point distance ",e.jsx("span",{className:"text-rose-300",children:"x = 2"})," (Slow meets at [60])"]}),e.jsx("div",{className:"text-amber-300 font-bold",children:"• Remaining distance d = C - x = 5 - 2 = 3 nodes!"})]}),e.jsxs("div",{className:"space-y-2 text-xs",children:[e.jsx("div",{className:"font-bold text-white",children:"Watch Both Walkers in Phase 2:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-cyan-400",children:"Start:"})," Runner 1 at Head [10], Runner 2 at M [60]"]}),e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-cyan-400",children:"Step 1:"})," Runner 1 at [20], Runner 2 at [70]"]}),e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-cyan-400",children:"Step 2:"})," Runner 1 at [30], Runner 2 at [80]"]}),e.jsxs("div",{className:"p-2.5 bg-emerald-950/60 rounded-lg border border-emerald-500/50 text-emerald-200 font-bold",children:[e.jsx("span",{children:"Step 3:"})," Runner 1 at [40], Runner 2 at [40]! 💥 COLLISION AT LOOP START [40]!"]})]})]}),e.jsx("p",{className:"text-[11px] text-slate-400 italic",children:"Because L = 3 and d = 3, taking 3 steps from both positions is guaranteed to collide right at Node 40 (the loop entrance)!"})]})]})]}),e.jsxs("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12 space-y-4",children:[e.jsx("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation with Zero Memory Leaks"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"A complete, production-grade C implementation covering all 3 phases and safe node memory deallocation."})]})}),e.jsx(X,{code:R,initialCode:R,title:"floyd_cycle_demo.c"})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(K,{questions:de})}),e.jsx("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(z,{content:ce,title:"DSA Topic 2 Study Note: Floyd's Cycle-Finding Algorithm & Glossary"})}),e.jsx("section",{ref:d,className:"reveal-section max-w-6xl mx-auto mb-12",children:e.jsx(V,{})})]})]})}export{ge as default};
