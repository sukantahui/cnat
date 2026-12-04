import{b as d,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as P}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as B}from"./FAQTemplate-16IfroqC.js";import{P as z}from"./PlainTextPrint-C6NaUtnE.js";import{E as H}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const _=[{id:1,question:"Which ordering principle defines the Queue Abstract Data Type (ADT)?",options:["FIFO (First-In, First-Out) — elements leave in the exact order they arrived","LIFO (Last-In, First-Out) — the newest element leaves first","Priority-only — the largest integer always leaves first","Random Access — any middle index is removed directly"],answer:"FIFO (First-In, First-Out) — elements leave in the exact order they arrived",explanation:"A Queue inserts at the rear (`enqueue`) and removes from the front (`dequeue`), ensuring the earliest inserted item is served first (FIFO)."},{id:2,question:"In a naive non-shifting Linear Array Queue of capacity MAX = 5 (indices 0..4), suppose `front = 2` and `rear = 4`. What happens when you call `enqueue(60)`?",options:["It reports Overflow (False Full) because `rear == MAX - 1`, even though slots 0 and 1 are empty","It automatically wraps `rear` to index 0 and stores 60","It shifts indices 2..4 down to 0..2 and stores 60 at index 3","It overwrites index 4 with 60 without warning"],answer:"It reports Overflow (False Full) because `rear == MAX - 1`, even though slots 0 and 1 are empty",explanation:"A naive linear queue checks `rear == MAX - 1`. Since `rear` is 4, it falsely declares the queue full even though two slots at the front (0 and 1) are unused."},{id:3,question:"What name is given to the problem where a linear array queue rejects new insertions while empty slots still exist before `front`?",options:["Rightward Drift (False Full)","Stack Underflow","Pointer Inversion","Hash Collision"],answer:"Rightward Drift (False Full)",explanation:"Because both `front` and `rear` only increment rightward in a non-shifting linear queue, vacated slots below `front` become unreachable, causing a 'False Full' state."},{id:4,question:"If you fix linear queue drift by shifting all remaining elements one position left on every `dequeue()`, what is the time complexity of `dequeue()` for N elements?",options:["O(N) — up to N - 1 elements must be copied each time","O(1) — shifting happens in constant time","O(log N) — binary shifting cuts copies in half","O(N^2) — every dequeue scans the array twice"],answer:"O(N) — up to N - 1 elements must be copied each time",explanation:"Shifting elements `arr[1..rear]` one index left after removing `arr[0]` requires moving up to N - 1 items per dequeue, degrading `dequeue()` from O(1) to O(N)."},{id:5,question:"Why is shifting on `dequeue()` called 'The Shifting Dilemma' in array-based queues?",options:["Without shifting you waste vacated front space; with shifting you lose O(1) dequeue performance","Shifting corrupts the integer values stored in the array","C arrays do not allow reading index `i + 1` inside a loop","Shifting forces `enqueue()` to run in O(N) time instead of O(1)"],answer:"Without shifting you waste vacated front space; with shifting you lose O(1) dequeue performance",explanation:"In a straight linear array, you seem forced to choose between wasting space (no shifting) and wasting O(N) time (shifting). Circular modulo indexing solves both in O(1)!"},{id:6,question:"In a Circular Queue of capacity `MAX = 5` (indices 0..4), if `rear = 4`, what does `(rear + 1) % MAX` evaluate to?",options:["0","5","4","1"],answer:"0",explanation:"`(4 + 1) % 5 = 5 % 5 = 0`. The modulo operator wraps `rear` seamlessly from the end of the array back to index 0."},{id:7,question:"In a Circular Queue with sentinel initialization (`front = -1`, `rear = -1`), what is the exact condition for `isFull()` when capacity is `MAX`?",options:["front != -1 && (rear + 1) % MAX == front","rear == MAX - 1","front == 0 && rear == MAX - 1","front == rear"],answer:"front != -1 && (rear + 1) % MAX == front",explanation:"A circular queue is full whenever the next slot after `rear` (modulo MAX) collides with `front`. Checking `rear == MAX - 1` would wrongly block wrap-around."},{id:8,question:"With `MAX = 5`, `front = 2`, and `rear = 4` in a Circular Queue, how many elements are currently stored and is the queue full?",options:["3 elements (at slots 2, 3, 4); NOT full because `(4 + 1) % 5 = 0 != 2`","5 elements; FULL because `rear == MAX - 1`","2 elements; NOT full","3 elements; FULL because `front > 0`"],answer:"3 elements (at slots 2, 3, 4); NOT full because `(4 + 1) % 5 = 0 != 2`",explanation:"Slots 2, 3, and 4 hold 3 elements, while slots 0 and 1 are empty. Since `(4 + 1) % 5 = 0` is not equal to `front` (2), 2 more items can still be enqueued!"},{id:9,question:"Continuing from `MAX = 5`, `front = 2`, `rear = 4`, you call `enqueue(60)` and then `enqueue(70)` on the Circular Queue. Where are 60 and 70 stored?",options:["60 at slot 0 and 70 at slot 1, leaving `front = 2` and `rear = 1`","60 at slot 5 and 70 at slot 6","60 at slot 0, and `enqueue(70)` fails with Overflow","60 at slot 1 and 70 at slot 0"],answer:"60 at slot 0 and 70 at slot 1, leaving `front = 2` and `rear = 1`",explanation:"First `(4 + 1) % 5 = 0` stores 60 at index 0 (`rear = 0`). Next `(0 + 1) % 5 = 1` stores 70 at index 1 (`rear = 1`). Now all 5 slots (2, 3, 4, 0, 1) are full!"},{id:10,question:"In the state `MAX = 5`, `front = 2`, `rear = 1` (all 5 slots occupied), what does `(rear + 1) % MAX == front` evaluate to?",options:["(1 + 1) % 5 == 2 -> True (TRUE FULL)","(1 + 1) % 5 == 2 -> False","(2 + 1) % 5 == 1 -> False","Overflow is impossible when `rear < front`"],answer:"(1 + 1) % 5 == 2 -> True (TRUE FULL)",explanation:"When `rear = 1` and `front = 2`, `(1 + 1) % 5 = 2 == front`. All 5 slots are genuinely occupied, so this is a True Full condition."},{id:11,question:"During `dequeue()` in a sentinel-based Circular Queue (`front = -1, rear = -1` when empty), what must you do when `front == rear` before removal?",options:["Return `arr[front]` and reset both `front = -1` and `rear = -1`","Increment `front = (front + 1) % MAX` and leave `rear` unchanged","Decrement `rear` by 1","Report Underflow because `front == rear` means empty"],answer:"Return `arr[front]` and reset both `front = -1` and `rear = -1`",explanation:"When `front == rear` (and not `-1`), there is exactly ONE element left in the queue. Removing it makes the queue empty, so both indices must reset to `-1`."},{id:12,question:"In a Circular Queue (`MAX = 5`), if `front = 4` and there are 3 elements (`4, 0, 1`), how does `front` update when you `dequeue()` one element?",options:["front = (front + 1) % 5 = 0","front = front + 1 = 5","front = (front - 1) % 5 = 3","front resets to -1"],answer:"front = (front + 1) % 5 = 0",explanation:"Just like `rear`, `front` also wraps around using `(front + 1) % MAX`. From index 4, `(4 + 1) % 5` moves `front` to index 0."},{id:13,question:"When `front = 3`, `rear = 1`, and `MAX = 5` in a non-empty Circular Queue, why does the naive formula `rear - front + 1` fail to give the element count?",options:["It produces `1 - 3 + 1 = -1` (negative) because `rear` has wrapped ahead of `front`","It always returns `MAX`","It skips slot 0 in the count","Integer division rounds it to 0"],answer:"It produces `1 - 3 + 1 = -1` (negative) because `rear` has wrapped ahead of `front`",explanation:"When `rear < front`, `rear - front + 1` becomes negative. The correct wrap-safe formula for a non-empty circular queue is `(rear - front + MAX) % MAX + 1`."},{id:14,question:"Using `(rear - front + MAX) % MAX + 1`, how many elements are in a Circular Queue with `MAX = 5`, `front = 3`, and `rear = 1`?",options:["4 elements (slots 3, 4, 0, 1)","2 elements (slots 1, 3)","3 elements (slots 3, 4, 0)","5 elements (slots 0..4)"],answer:"4 elements (slots 3, 4, 0, 1)",explanation:"`(1 - 3 + 5) % 5 + 1 = 3 % 5 + 1 = 3 + 1 = 4`. Indeed, slots 3, 4, 0, and 1 hold 4 items."},{id:15,question:"What happens if you enqueue into an EMPTY Circular Queue (`front == -1, rear == -1`) and forget the `if (front == -1)` check, running `rear = (rear + 1) % MAX` directly?",options:["`rear` becomes `(-1 + 1) % MAX = 0`, but `front` stays `-1`, corrupting `isEmpty()` and `dequeue()`","Both `front` and `rear` automatically become 0","The program fails to compile","It writes to `arr[-1]`"],answer:"`rear` becomes `(-1 + 1) % MAX = 0`, but `front` stays `-1`, corrupting `isEmpty()` and `dequeue()`",explanation:"If `front` remains `-1` after inserting the first item, `isEmpty()` (`front == -1`) will still return true and `dequeue()` will fail!"},{id:16,question:"In the alternative 'Sacrifice 1 Slot' Circular Queue convention (`front = 0, rear = 0` initially, empty when `front == rear`, full when `(rear + 1) % MAX == front`), how many items can a size-5 array hold?",options:["4 items (`MAX - 1`), because 1 slot is kept empty to distinguish Full from Empty","5 items (`MAX`), using all 5 slots","3 items (`MAX - 2`)","6 items (`MAX + 1`)"],answer:"4 items (`MAX - 1`), because 1 slot is kept empty to distinguish Full from Empty",explanation:"If all 5 slots were filled starting from `front = 0, rear = 0`, `rear` would equal `front` again, making Full indistinguishable from Empty without a sentinel or size counter."},{id:17,question:"How can you avoid BOTH the `-1` sentinel checks AND sacrificing a slot in a Circular Queue?",options:["Maintain an explicit `int size` (or `count`) counter initialized to 0","Allocate an array of size `MAX / 2`","Sort the array after every `enqueue()`","Use a `float` index instead of `int`"],answer:"Maintain an explicit `int size` (or `count`) counter initialized to 0",explanation:"Tracking `size` (increment on enqueue, decrement on dequeue) makes `isEmpty()` simply `size == 0` and `isFull()` simply `size == MAX`, using all `MAX` slots cleanly."},{id:18,question:"What is the time complexity of `enqueue()`, `dequeue()`, and `peek()` in a Circular Array Queue?",options:["O(1) for all three operations","O(1) for `enqueue()` and `peek()`, O(N) for `dequeue()`","O(N) for `enqueue()`, O(1) for `dequeue()` and `peek()`","O(log N) for all three operations"],answer:"O(1) for all three operations",explanation:"Each operation performs only a constant number of index arithmetic steps (`(idx + 1) % MAX`) and array accesses—no loops or shifting."},{id:19,question:"What is the correct way to print all elements of a non-empty Circular Queue from oldest (`front`) to newest (`rear`)?",options:["Start at `i = front`, print `arr[i]`, stop if `i == rear`, else advance `i = (i + 1) % MAX`","Loop `for (i = 0; i <= rear; i++)`","Loop `for (i = front; i <= rear; i++)`","Loop `for (i = rear; i >= front; i--)`"],answer:"Start at `i = front`, print `arr[i]`, stop if `i == rear`, else advance `i = (i + 1) % MAX`",explanation:"Because `rear` may have wrapped behind `front` (`rear < front`), a standard `i <= rear` loop misses everything or prints nothing. Always step circularly with `(i + 1) % MAX`."},{id:20,question:"If `MAX` is a power of 2 (e.g., `MAX = 8`), which bitwise expression is equivalent to `(rear + 1) % 8` for non-negative `rear`?",options:["(rear + 1) & (MAX - 1), i.e., `(rear + 1) & 7`","(rear + 1) | MAX","(rear + 1) ^ MAX","rear >> 1"],answer:"(rear + 1) & (MAX - 1), i.e., `(rear + 1) & 7`",explanation:"When `MAX` is a power of 2, `x % MAX` equals `x & (MAX - 1)`. High-performance kernel and embedded ring buffers often use bitmasks for this reason."},{id:21,question:"In C, why should you call `free(q->data)` BEFORE `free(q)` when destroying a dynamically allocated CircularQueue struct?",options:["Because freeing `q` first causes a use-after-free when reading `q->data`, or leaks `q->data` if skipped","Because `free(q)` automatically deletes `q->data` too","Because `free()` only works on `int*` pointers","The order does not matter at all in C"],answer:"Because freeing `q` first causes a use-after-free when reading `q->data`, or leaks `q->data` if skipped",explanation:"Once `free(q)` runs, accessing `q->data` is undefined behavior (use-after-free). Always free inner owned allocations (`q->data`) before freeing the outer struct (`q`)."},{id:22,question:"What does `peek()` (also called `frontElement()`) do on a Queue, and what happens if the queue is empty?",options:["Returns `arr[front]` without modifying `front` or `rear`; reports Underflow/error if empty","Removes and returns `arr[front]`","Returns `arr[rear]` and decrements `rear`","Clears the queue and returns 0"],answer:"Returns `arr[front]` without modifying `front` or `rear`; reports Underflow/error if empty",explanation:"`peek()` inspects the next item to be served without removing it. Calling it on an empty queue (`front == -1`) is an invalid/underflow access."},{id:23,question:"In a Circular Queue with `MAX = 6`, starting empty (`front = -1, rear = -1`), you perform: Enqueue(1), Enqueue(2), Enqueue(3), Dequeue(), Enqueue(4), Enqueue(5), Enqueue(6), Dequeue(). What are `(front, rear)` now?",options:["front = 2, rear = 5","front = 1, rear = 5","front = 2, rear = 0","front = 0, rear = 4"],answer:"front = 2, rear = 5",explanation:"Trace: Enq 1(0,0), Enq 2(0,1), Enq 3(0,2), Deq->1(1,2), Enq 4(1,3), Enq 5(1,4), Enq 6(1,5), Deq->2(2,5). Notice `rear` reaches 5 and `front` is 2."},{id:24,question:"Continuing from Question 23 (`MAX = 6`, `front = 2`, `rear = 5`), if you now call `Enqueue(7)` and `Enqueue(8)`, what are `(front, rear)`?",options:["front = 2, rear = 1","front = 2, rear = 0","Overflow on `Enqueue(7)`","front = 0, rear = 1"],answer:"front = 2, rear = 1",explanation:"From `rear = 5`: `Enqueue(7)` sets `rear = (5 + 1) % 6 = 0`. `Enqueue(8)` sets `rear = (0 + 1) % 6 = 1`. Both succeed because slots 0 and 1 were free!"},{id:25,question:"Which real-world system directly relies on a fixed-size Circular Queue (ring buffer) with O(1) wrap-around?",options:["Keyboard input buffers, OS Round-Robin schedulers, and audio/network packet ring buffers","Recursive backtracking in a maze (uses a Stack)","Undo/Redo history in a text editor (uses Stacks)","Binary Search on a sorted static file"],answer:"Keyboard input buffers, OS Round-Robin schedulers, and audio/network packet ring buffers",explanation:"Ring buffers are ubiquitous in hardware I/O, OS scheduling, and streaming audio/network queues because they provide predictable O(1) speed with zero dynamic heap churn."}],V=`================================================================================\r
DSA MODULE 001_003 - TOPIC 2: QUEUE ADT & THE SHIFTING DILEMMA\r
Why Linear Array Queues Waste Space & How Circular Queue Modulo Math Solves It\r
Course: DSA-C-101 | Mentor: Sukanta Hui | Coder & AccoTax (Barrackpore Lab)\r
================================================================================\r
\r
1. MENTAL MODEL: THE 5-CHAIR BENCH VS. THE 5-SEAT ROUND TABLE\r
--------------------------------------------------------------------------------\r
A Queue follows FIFO (First-In, First-Out):\r
  - enqueue(x) : Insert at the BACK (rear)\r
  - dequeue()  : Remove from the FRONT (front)\r
  - peek()     : Inspect the item at front without removing it\r
\r
Imagine a ticket counter with 5 chairs numbered [0][1][2][3][4]:\r
  * Naive Linear Bench:\r
    1) People sit in chairs 0, 1, 2 -> front = 0, rear = 2.\r
    2) Two people get served and leave -> front = 2, rear = 2.\r
       Chairs [0] and [1] are NOW EMPTY!\r
    3) Two more people arrive -> rear moves to 3, then 4.\r
       Array state: [ _ ][ _ ][30][40][50]   (front = 2, rear = 4)\r
    4) One more person arrives!\r
       Linear Queue checks: (rear == MAX - 1) -> (4 == 4) -> "QUEUE FULL!"\r
       Even though chairs [0] and [1] are sitting completely empty!\r
       This bug is called RIGHTWARD DRIFT or FALSE FULL.\r
\r
2. THE SHIFTING DILEMMA: WHY "JUST SHIFT EVERYTHING LEFT" FAILS\r
--------------------------------------------------------------------------------\r
If we try to fix Linear Drift by shifting every element left by 1 slot on each\r
dequeue() so front always stays at index 0:\r
  - After removing arr[0]:\r
      for (i = 0; i < rear; i++) arr[i] = arr[i + 1];\r
      rear--;\r
  - Space is recovered, BUT every single dequeue() now takes O(N) time!\r
  - If MAX = 1,000,000, removing 1 customer forces 999,999 array copies.\r
  - That breaks the Queue ADT promise of O(1) enqueue AND O(1) dequeue.\r
\r
3. THE CIRCULAR QUEUE SOLUTION: MODULO WRAP-AROUND MATH\r
--------------------------------------------------------------------------------\r
Instead of moving the DATA left (O(N)), bend the indices into a RING using\r
modulo arithmetic (%) so rear and front wrap from index (MAX - 1) back to 0!\r
\r
  Index progression for MAX = 5:\r
    0 -> 1 -> 2 -> 3 -> 4 -> (4 + 1) % 5 = 0 -> 1 -> ...\r
\r
  Core Formulas (Sentinel Convention: front = -1, rear = -1 when empty):\r
    * isEmpty() : front == -1\r
    * isFull()  : front != -1 && (rear + 1) % MAX == front\r
    * Enqueue(x):\r
        if (isFull()) -> Overflow (TRUE FULL: all MAX slots occupied)\r
        if (isEmpty()) { front = 0; rear = 0; }\r
        else { rear = (rear + 1) % MAX; }\r
        arr[rear] = x;\r
    * Dequeue():\r
        if (isEmpty()) -> Underflow\r
        val = arr[front];\r
        if (front == rear) { front = -1; rear = -1; } // Last item removed!\r
        else { front = (front + 1) % MAX; }\r
        return val;\r
\r
  Number of elements currently in Circular Queue (when non-empty):\r
    count = (rear - front + MAX) % MAX + 1\r
\r
4. ALTERNATIVE CONVENTIONS YOU WILL SEE IN TEXTBOOKS & EXAMS\r
--------------------------------------------------------------------------------\r
  Convention A (Used Above - Sentinel -1):\r
    - Empty: front == -1\r
    - Full : (rear + 1) % MAX == front\r
    - Usable capacity: MAX items (e.g., 5 items in 5 slots)\r
\r
  Convention B (Sacrifice 1 Slot):\r
    - Starts at front = 0, rear = 0\r
    - Empty: front == rear\r
    - Full : (rear + 1) % MAX == front\r
    - Usable capacity: MAX - 1 items (1 slot stays empty to tell full vs empty)\r
\r
  Convention C (Explicit \`count\` / \`size\` Variable):\r
    - Maintain int size = 0 alongside front = 0, rear = -1 (or rear = 0)\r
    - Empty: size == 0\r
    - Full : size == MAX\r
    - Usable capacity: MAX items, very clean when extra int is allowed.\r
\r
5. CORNER CASES & BEGINNER TRAPS\r
--------------------------------------------------------------------------------\r
  [TRAP 1] Checking \`rear == MAX - 1\` inside a Circular Queue:\r
           WRONG! That prevents wrap-around and recreates False Full.\r
           Always check \`(rear + 1) % MAX == front\`.\r
\r
  [TRAP 2] Forgetting \`if (front == rear) { front = -1; rear = -1; }\` on dequeue:\r
           If you just do \`front = (front + 1) % MAX\` on the last item, front\r
           passes rear and \`isEmpty()\` (\`front == -1\`) never becomes true again!\r
\r
  [TRAP 3] Computing length as \`rear - front + 1\`:\r
           When rear has wrapped (e.g., front = 3, rear = 1, MAX = 5),\r
           \`1 - 3 + 1 = -1\` (NEGATIVE!). Always add MAX before modulo:\r
           \`(rear - front + MAX) % MAX + 1 = (1 - 3 + 5) % 5 + 1 = 4 items\`.\r
\r
  [TRAP 4] Traversing from \`0\` to \`rear\`:\r
           After wrapping, front might be at index 3 and rear at index 1.\r
           Always start at \`i = front\` and advance with \`i = (i + 1) % MAX\`\r
           until \`i == rear\`.\r
\r
6. COMPLEXITY COMPARISON TABLE\r
--------------------------------------------------------------------------------\r
+------------------------------+-----------+-----------+-------+---------------+\r
| Queue Implementation         | enqueue() | dequeue() | peek()| Space Waste?  |\r
+------------------------------+-----------+-----------+-------+---------------+\r
| Linear Array (No Shifting)   | O(1)      | O(1)      | O(1)  | YES (Drift!)  |\r
| Linear Array (Shift on Deq)  | O(1)      | O(N)      | O(1)  | No            |\r
| Circular Array (Modulo)      | O(1)      | O(1)      | O(1)  | NO (0 waste!) |\r
| Singly Linked List (head+tail| O(1)      | O(1)      | O(1)  | Extra pointer |\r
+------------------------------+-----------+-----------+-------+---------------+\r
\r
7. REAL-WORLD APPLICATIONS OF CIRCULAR BUFFERS\r
--------------------------------------------------------------------------------\r
  - OS CPU Round-Robin Scheduling queues\r
  - Keyboard / UART / Network packet ring buffers\r
  - Audio & video streaming jitter buffers\r
  - Producer-Consumer bounded buffers in multithreaded systems\r
================================================================================\r
`,T=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
#define MAX 5\r
\r
/* ---------- 1. Naive Linear Array Queue (Demonstrates False-Full Drift) ---------- */\r
typedef struct {\r
    int *data;\r
    int capacity;\r
    int front;\r
    int rear;\r
} LinearQueue;\r
\r
LinearQueue *createLinearQueue(int capacity) {\r
    LinearQueue *q = (LinearQueue *)malloc(sizeof(LinearQueue));\r
    if (q == NULL) {\r
        fprintf(stderr, "Memory allocation failed for LinearQueue.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    q->data = (int *)malloc((size_t)capacity * sizeof(int));\r
    if (q->data == NULL) {\r
        free(q);\r
        fprintf(stderr, "Memory allocation failed for LinearQueue buffer.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    q->capacity = capacity;\r
    q->front = -1;\r
    q->rear = -1;\r
    return q;\r
}\r
\r
bool linearEnqueue(LinearQueue *q, int val) {\r
    if (q->rear == q->capacity - 1) {\r
        printf("  [Linear]   Enqueue(%d) -> OVERFLOW! rear == %d (False Full if front > 0; front=%d)\\n",\r
               val, q->rear, q->front);\r
        return false;\r
    }\r
    if (q->front == -1) {\r
        q->front = 0;\r
        q->rear = 0;\r
    } else {\r
        q->rear++;\r
    }\r
    q->data[q->rear] = val;\r
    printf("  [Linear]   Enqueue(%d) -> stored at index %d (front=%d, rear=%d)\\n",\r
           val, q->rear, q->front, q->rear);\r
    return true;\r
}\r
\r
bool linearDequeue(LinearQueue *q, int *outVal) {\r
    if (q->front == -1) {\r
        printf("  [Linear]   Dequeue() -> UNDERFLOW (empty)\\n");\r
        return false;\r
    }\r
    *outVal = q->data[q->front];\r
    if (q->front == q->rear) {\r
        q->front = -1;\r
        q->rear = -1;\r
    } else {\r
        q->front++;\r
    }\r
    printf("  [Linear]   Dequeue() -> removed %d (now front=%d, rear=%d)\\n",\r
           *outVal, q->front, q->rear);\r
    return true;\r
}\r
\r
void freeLinearQueue(LinearQueue *q) {\r
    if (q != NULL) {\r
        free(q->data);\r
        free(q);\r
    }\r
}\r
\r
/* ---------- 2. Circular Queue (Solves Drift Using (rear + 1) % capacity) ---------- */\r
typedef struct {\r
    int *data;\r
    int capacity;\r
    int front;\r
    int rear;\r
} CircularQueue;\r
\r
CircularQueue *createCircularQueue(int capacity) {\r
    CircularQueue *cq = (CircularQueue *)malloc(sizeof(CircularQueue));\r
    if (cq == NULL) {\r
        fprintf(stderr, "Memory allocation failed for CircularQueue.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    cq->data = (int *)malloc((size_t)capacity * sizeof(int));\r
    if (cq->data == NULL) {\r
        free(cq);\r
        fprintf(stderr, "Memory allocation failed for CircularQueue buffer.\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    cq->capacity = capacity;\r
    cq->front = -1;\r
    cq->rear = -1;\r
    return cq;\r
}\r
\r
bool isCircularEmpty(const CircularQueue *cq) {\r
    return cq->front == -1;\r
}\r
\r
bool isCircularFull(const CircularQueue *cq) {\r
    return cq->front != -1 && ((cq->rear + 1) % cq->capacity == cq->front);\r
}\r
\r
bool circularEnqueue(CircularQueue *cq, int val) {\r
    if (isCircularFull(cq)) {\r
        printf("  [Circular] Enqueue(%d) -> TRUE FULL! (%d + 1) %% %d == %d == front\\n",\r
               val, cq->rear, cq->capacity, cq->front);\r
        return false;\r
    }\r
    if (isCircularEmpty(cq)) {\r
        cq->front = 0;\r
        cq->rear = 0;\r
    } else {\r
        cq->rear = (cq->rear + 1) % cq->capacity;\r
    }\r
    cq->data[cq->rear] = val;\r
    printf("  [Circular] Enqueue(%d) -> stored at index %d (front=%d, rear=%d)\\n",\r
           val, cq->rear, cq->front, cq->rear);\r
    return true;\r
}\r
\r
bool circularDequeue(CircularQueue *cq, int *outVal) {\r
    if (isCircularEmpty(cq)) {\r
        printf("  [Circular] Dequeue() -> UNDERFLOW (empty)\\n");\r
        return false;\r
    }\r
    *outVal = cq->data[cq->front];\r
    if (cq->front == cq->rear) {\r
        cq->front = -1;\r
        cq->rear = -1;\r
    } else {\r
        cq->front = (cq->front + 1) % cq->capacity;\r
    }\r
    printf("  [Circular] Dequeue() -> removed %d (now front=%d, rear=%d)\\n",\r
           *outVal, cq->front, cq->rear);\r
    return true;\r
}\r
\r
void printCircularState(const CircularQueue *cq) {\r
    printf("  Circular Queue (front=%d, rear=%d): ", cq->front, cq->rear);\r
    if (isCircularEmpty(cq)) {\r
        printf("[EMPTY]\\n");\r
        return;\r
    }\r
    int i = cq->front;\r
    printf("[");\r
    while (true) {\r
        printf("%d (slot %d)", cq->data[i], i);\r
        if (i == cq->rear) {\r
            break;\r
        }\r
        printf(" -> ");\r
        i = (i + 1) % cq->capacity;\r
    }\r
    printf("]\\n");\r
}\r
\r
void freeCircularQueue(CircularQueue *cq) {\r
    if (cq != NULL) {\r
        free(cq->data);\r
        free(cq);\r
    }\r
}\r
\r
int main(void) {\r
    LinearQueue *lq = createLinearQueue(MAX);\r
    CircularQueue *cq = createCircularQueue(MAX);\r
    int removed = 0;\r
\r
    printf("=== Phase 1: Enqueue 10, 20, 30 into both (MAX = %d) ===\\n", MAX);\r
    int batch1[] = {10, 20, 30};\r
    for (int i = 0; i < 3; i++) {\r
        linearEnqueue(lq, batch1[i]);\r
        circularEnqueue(cq, batch1[i]);\r
    }\r
\r
    printf("\\n=== Phase 2: Dequeue twice (slots 0 and 1 become free) ===\\n");\r
    for (int i = 0; i < 2; i++) {\r
        linearDequeue(lq, &removed);\r
        circularDequeue(cq, &removed);\r
    }\r
\r
    printf("\\n=== Phase 3: Enqueue 40, 50 (rear reaches index 4 = MAX - 1) ===\\n");\r
    linearEnqueue(lq, 40);\r
    circularEnqueue(cq, 40);\r
    linearEnqueue(lq, 50);\r
    circularEnqueue(cq, 50);\r
\r
    printf("\\n=== Phase 4: Enqueue 60 and 70 (Linear hits FALSE FULL, Circular WRAPS!) ===\\n");\r
    linearEnqueue(lq, 60);\r
    circularEnqueue(cq, 60);\r
    linearEnqueue(lq, 70);\r
    circularEnqueue(cq, 70);\r
\r
    printf("\\n=== Phase 5: Enqueue 80 when all 5 slots are truly occupied ===\\n");\r
    circularEnqueue(cq, 80);\r
\r
    printf("\\n=== Final Circular Traversal ===\\n");\r
    printCircularState(cq);\r
\r
    printf("\\n=== Phase 6: Drain Circular Queue completely ===\\n");\r
    while (circularDequeue(cq, &removed)) {\r
        /* Drain all items to verify front == rear reset to -1 */\r
    }\r
    printCircularState(cq);\r
\r
    freeLinearQueue(lq);\r
    freeCircularQueue(cq);\r
    return 0;\r
}\r
`,i=5,X=[null,null,null,null,null];function ne(){const F=d.useRef([]),[v,y]=d.useState([10,20,null,null,null]),[o,g]=d.useState(0),[f,A]=d.useState(1),[E,x]=d.useState("active"),[q,N]=d.useState([10,20,null,null,null]),[t,j]=d.useState(0),[c,M]=d.useState(1),[w,b]=d.useState("active"),[S,L]=d.useState("30"),[R,m]=d.useState("Linear Queue ready with [10, 20] at slots 0..1 (front = 0, rear = 1)."),[I,h]=d.useState("Circular Queue ready with [10, 20] at slots 0..1 (front = 0, rear = 1).");d.useEffect(()=>{const r=new IntersectionObserver(n=>{n.forEach(a=>{a.isIntersecting&&a.target.classList.add("is-visible")})},{threshold:.08});return F.current.forEach(n=>{n&&r.observe(n)}),()=>r.disconnect()},[]);const p=r=>{r&&!F.current.includes(r)&&F.current.push(r)},O=t===-1?0:(c-t+i)%i+1,k=o===-1?0:f-o+1,C=o>0?o:0,D=()=>{const r=S.trim()!==""?parseInt(S,10):Math.floor(Math.random()*89+10);if(isNaN(r)){m("Enter a valid integer value to enqueue."),h("Enter a valid integer value to enqueue.");return}if(f===i-1)o>0?(x("false_full"),m(`BLOCKED (FALSE FULL)! rear == ${i-1}, so Linear Queue refuses ${r} — even though ${C} slot(s) before front (${o}) sit empty!`)):(x("true_full"),m(`OVERFLOW (TRUE FULL): front = 0, rear = ${i-1}. All 5 slots are occupied, cannot enqueue ${r}.`));else{const a=[...v];let l=o,s=f;o===-1?(l=0,s=0):s=f+1,a[s]=r,y(a),g(l),A(s),x("active"),m(`Enqueued ${r} at slot ${s} (rear moved ${f} → ${s}).`)}if(t!==-1&&(c+1)%i===t)b("true_full"),h(`TRUE FULL (5/5 occupied)! (${c} + 1) % ${i} == ${t} == front. No wasted slots anywhere.`);else{const a=[...q];let l=t,s=c,u=!1;t===-1?(l=0,s=0):(s=(c+1)%i,u=c===i-1&&s===0),a[s]=r,N(a),j(l),M(s),b(u?"wrapped":"active"),h(u?`WRAPPED AROUND! (${c} + 1) % ${i} = 0 ≠ front (${l}). Stored ${r} in recycled slot 0!`:t===-1?`Enqueued ${r} into empty ring: front = 0, rear = 0.`:`Enqueued ${r} at slot ${s} via (${c} + 1) % ${i} = ${s}.`)}L(String(r+10<=99?r+10:Math.floor(Math.random()*89+10)))},Q=()=>{if(o===-1)x("underflow"),m("UNDERFLOW: Linear Queue is empty (front == -1).");else{const r=v[o],n=[...v];if(n[o]=null,o===f)y(n),g(-1),A(-1),x("active"),m(`Dequeued ${r} (last item). Reset front = -1, rear = -1.`);else{const a=o+1;y(n),g(a),x("active"),m(`Dequeued ${r} from slot ${o}. front drifted right (${o} → ${a}); slot ${o} is now stranded!`)}}if(t===-1)b("underflow"),h("UNDERFLOW: Circular Queue is empty (front == -1).");else{const r=q[t],n=[...q];if(n[t]=null,t===c)N(n),j(-1),M(-1),b("active"),h(`Dequeued ${r} (front == rear). Reset front = -1, rear = -1.`);else{const a=(t+1)%i,l=t===i-1&&a===0;N(n),j(a),b(l?"wrapped":"active"),h(l?`Dequeued ${r} from slot ${t}. front WRAPPED (${t} + 1) % ${i} = 0!`:`Dequeued ${r} from slot ${t}. front = (${t} + 1) % ${i} = ${a}. Slot ${t} stays reusable!`)}}},U=()=>{const r=[null,null,30,40,50];y(r),g(2),A(4),x("active"),N(r),j(2),M(4),b("active"),L("60"),m("Drift Trap Loaded: slots 0 & 1 are empty (front = 2, rear = 4). Now click Enqueue (+) to insert 60!"),h("Drift Trap Loaded: slots 0 & 1 are free (front = 2, rear = 4). Click Enqueue (+) to watch (4 + 1) % 5 wrap to slot 0!")},W=()=>{y([...X]),g(-1),A(-1),x("active"),N([...X]),j(-1),M(-1),b("active"),L("10"),m("Both queues cleared (front = -1, rear = -1)."),h("Both queues cleared (front = -1, rear = -1).")},$=[0,1,2,3,4].map(r=>{const n=(-90+r*72)*(Math.PI/180);return{idx:r,cx:110+74*Math.cos(n),cy:110+74*Math.sin(n)}});return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🔄"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 2"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Queue ADT & The Shifting Dilemma: Why Linear Array Queues Waste Space & How Circular Queue Modulo Math ((rear + 1) % MAX) Solves It"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Discover why a straight-line array queue gets trapped in a “false-full” dead end, why shifting elements left breaks O(1) speed, and how bending indices into a modulo ring fixes everything cleanly."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🪑"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The 5-Chair Bench vs. The 5-Seat Round Table"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. The Straight Bench Trap (Rightward Drift)"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine 5 numbered waiting chairs (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"0..4"}),") at a ticket window. Customers sit at ",e.jsx("code",{className:"text-amber-300 font-mono",children:"rear"})," and leave from ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"front"}),". Once customers in chairs ",e.jsx("code",{className:"font-mono",children:"0"})," and ",e.jsx("code",{className:"font-mono",children:"1"})," leave and ",e.jsx("code",{className:"font-mono",children:"rear"})," reaches chair ",e.jsx("code",{className:"font-mono",children:"4"}),", a naive straight bench yells ",e.jsx("strong",{children:"“FULL!”"})," even though chairs ",e.jsx("code",{className:"font-mono",children:"0"})," and ",e.jsx("code",{className:"font-mono",children:"1"})," are empty!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-rose-400 font-bold",children:"2. The Shifting Dilemma (O(N) Penalty)"}),e.jsxs("p",{className:"leading-relaxed",children:["“Why not make everyone slide one chair left whenever someone leaves?” That recovers the empty space, ",e.jsx("strong",{children:"but"})," now every single ",e.jsx("code",{className:"text-rose-300 font-mono",children:"dequeue()"})," forces up to ",e.jsx("code",{className:"font-mono",children:"N - 1"})," array shifts! For 1 million items, removing 1 item copies 999,999 elements—destroying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"})," speed."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. The Round Table Fix ((rear + 1) % MAX)"}),e.jsxs("p",{className:"leading-relaxed",children:["Instead of shifting people, ",e.jsx("strong",{children:"bend the 5 chairs into a circle"}),"! Chair ",e.jsx("code",{className:"font-mono",children:"4"})," sits right next to chair ",e.jsx("code",{className:"font-mono",children:"0"}),". Using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(rear + 1) % 5"}),", after ",e.jsx("code",{className:"font-mono",children:"4"})," comes ",e.jsx("code",{className:"font-mono",children:"(4 + 1) % 5 = 0"}),". Zero shifting, zero wasted slots, and strictly ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"O(1)"}),"!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, my 5-element array queue only holds 2 numbers right now at indices 3 and 4, yet ",e.jsx("code",{className:"text-rose-300 font-mono",children:"enqueue()"})," says Queue Overflow!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“That is ",e.jsx("strong",{children:"Rightward Drift"})," (a False Full). Your linear check ",e.jsx("code",{className:"font-mono",children:"rear == MAX - 1"})," only looks at the right wall. It completely forgot that indices 0, 1, and 2 were already vacated by ",e.jsx("code",{className:"font-mono",children:"dequeue()"}),"!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Can't I just write a ",e.jsx("code",{className:"font-mono",children:"for"})," loop inside ",e.jsx("code",{className:"font-mono",children:"dequeue()"})," to shift ",e.jsx("code",{className:"font-mono",children:"arr[i] = arr[i + 1]"})," so ",e.jsx("code",{className:"font-mono",children:"front"})," stays at 0?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Tuhina:"})," ",e.jsxs("em",{children:["“Wait—if we do that, ",e.jsx("code",{className:"font-mono",children:"dequeue()"})," becomes ",e.jsx("code",{className:"text-rose-300 font-mono",children:"O(N)"})," instead of ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"}),"! Imagine shifting 50,000 print jobs every time one page prints!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“Aha! So instead of moving the data backward, we move the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"rear"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"front"})," pointers forward around a circle with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(index + 1) % MAX"}),"!”"]})]})]})]})]})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧪"})," Linear Queue Drift vs. Circular Queue Modulo Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Run the exact same ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Enqueue"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Dequeue"})," actions on both 5-slot arrays (",e.jsx("code",{className:"font-mono",children:"0..4"}),") side by side."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-300",children:["MAX = ",e.jsx("strong",{className:"text-white",children:"5"})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-rose-300",children:["Linear Used: ",e.jsxs("strong",{className:"text-white",children:[k,"/5"]})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300",children:["Circular Used: ",e.jsxs("strong",{className:"text-white",children:[O,"/5"]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800",children:[e.jsx("input",{type:"number",value:S,onChange:r=>L(r.target.value),placeholder:"Val",className:"bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-24"}),e.jsx("button",{onClick:D,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"+ Enqueue Both"}),e.jsx("button",{onClick:Q,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"− Dequeue Both"}),e.jsx("button",{onClick:U,className:"px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-600/70 font-semibold text-xs sm:text-sm transition",children:"⚡ Load False-Full Trap (front=2, rear=4)"}),e.jsx("button",{onClick:W,className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-700 transition ml-auto",children:"Reset Both"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:`rounded-2xl border p-5 space-y-4 transition-colors ${E==="false_full"?"bg-rose-950/20 border-rose-500/70":"bg-slate-950/90 border-slate-800"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-rose-300",children:"1. Linear Array Queue (No Wrap)"}),e.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Full check: ",e.jsx("code",{className:"text-rose-300",children:"rear == 4"})," · Next: ",e.jsx("code",{className:"text-slate-300",children:"rear + 1"})]})]}),e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${E==="false_full"?"bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse":E==="true_full"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-700 text-slate-300"}`,children:E==="false_full"?`FALSE FULL! (${C} wasted)`:f===i-1&&o>0?`AT WALL (${C} wasted)`:f===i-1&&o===0?"FULL (5/5)":o===-1?"EMPTY":"ACTIVE"})]}),e.jsx("div",{className:"grid grid-cols-5 gap-2 pt-2",children:v.map((r,n)=>{const a=n===o,l=n===f,s=o>0&&n<o,u=r!==null;return e.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[e.jsxs("div",{className:"h-5 flex items-center justify-center gap-1",children:[a&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold",children:"F"}),l&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold",children:"R"})]}),e.jsx("div",{className:`w-full h-16 rounded-xl border flex flex-col items-center justify-center transition-all ${s?"bg-rose-950/30 border-rose-500/40 border-dashed":u?"bg-slate-900 border-sky-500/50 shadow":"bg-slate-900/40 border-slate-800"}`,children:e.jsx("span",{className:`text-sm sm:text-base font-bold font-mono ${s?"text-rose-400/80 text-[10px]":u?"text-white":"text-slate-600"}`,children:s?"WASTED":u?r:"—"})}),e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["[",n,"]"]})]},n)})}),e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono bg-slate-900/80 rounded-lg px-3 py-2 border border-slate-800",children:[e.jsxs("span",{className:"text-emerald-300",children:["front = ",o]}),e.jsxs("span",{className:"text-cyan-300",children:["rear = ",f]}),e.jsxs("span",{className:"text-rose-300",children:["wasted = ",C]})]}),e.jsx("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-rose-200 min-h-[54px] flex items-center",children:R})]}),e.jsxs("div",{className:`rounded-2xl border p-5 space-y-4 transition-colors ${w==="wrapped"?"bg-emerald-950/20 border-emerald-500/70":"bg-slate-950/90 border-slate-800"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-emerald-300",children:"2. Circular Queue (Modulo Ring)"}),e.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Full check: ",e.jsx("code",{className:"text-emerald-300",children:"(rear + 1) % 5 == front"})]})]}),e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${w==="wrapped"?"bg-emerald-500/20 border-emerald-400 text-emerald-300":w==="true_full"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-700 text-slate-300"}`,children:w==="wrapped"?"WRAPPED AROUND!":O===i?"TRUE FULL (5/5)":t===-1?"EMPTY":`ACTIVE (${O}/5)`})]}),e.jsx("div",{className:"grid grid-cols-5 gap-2 pt-2",children:q.map((r,n)=>{const a=n===t,l=n===c,s=r!==null,u=w==="wrapped"&&l&&n===0;return e.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[e.jsxs("div",{className:"h-5 flex items-center justify-center gap-1",children:[a&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold",children:"F"}),l&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold",children:"R"})]}),e.jsx("div",{className:`w-full h-16 rounded-xl border flex flex-col items-center justify-center transition-all ${u?"bg-emerald-950/60 border-emerald-400 shadow-lg shadow-emerald-950/80 scale-105":s?"bg-slate-900 border-emerald-500/50 shadow":"bg-slate-900/40 border-slate-800"}`,children:e.jsx("span",{className:`text-sm sm:text-base font-bold font-mono ${s?"text-white":"text-slate-600"}`,children:s?r:"—"})}),e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["[",n,"]"]})]},n)})}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-slate-900/70 rounded-xl p-3 border border-slate-800",children:[e.jsxs("div",{className:"sm:col-span-7 space-y-1.5 text-xs font-mono",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-emerald-300",children:["front = ",t]}),e.jsxs("span",{className:"text-cyan-300",children:["rear = ",c]})]}),e.jsxs("div",{className:"text-slate-300",children:["Next enqueue slot:"," ",e.jsx("span",{className:"text-amber-300 font-bold",children:t===-1?"0 (first item)":`(${c} + 1) % 5 = ${(c+1)%i}`})]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:t===-1?"Ring is empty.":(c+1)%i===t?`(${c} + 1) % 5 == front (${t}) → True Full!`:`Slot ${(c+1)%i} != front (${t}) → Space available!`})]}),e.jsx("div",{className:"sm:col-span-5 flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 220 220",className:"w-32 h-32",children:[e.jsx("circle",{cx:"110",cy:"110",r:"74",fill:"none",stroke:"#1e293b",strokeWidth:"2",strokeDasharray:"5 4"}),e.jsx("text",{x:"110",y:"106",textAnchor:"middle",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:"Ring Buffer"}),e.jsx("text",{x:"110",y:"122",textAnchor:"middle",fill:"#34d399",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",children:"% 5"}),$.map(r=>{const n=q[r.idx],a=r.idx===t,l=r.idx===c,s=a&&l?"#a78bfa":a?"#34d399":l?"#22d3ee":n!==null?"#0284c7":"#334155",u=n!==null?"#0f172a":"#020617";return e.jsxs("g",{children:[e.jsx("circle",{cx:r.cx,cy:r.cy,r:"20",fill:u,stroke:s,strokeWidth:a||l?"3":"1.5"}),e.jsx("text",{x:r.cx,y:r.cy+3,textAnchor:"middle",fill:n!==null?"#f8fafc":"#475569",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",children:n!==null?n:`[${r.idx}]`}),(a||l)&&e.jsx("text",{x:r.cx,y:r.cy-24,textAnchor:"middle",fill:a?"#34d399":"#22d3ee",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",children:a&&l?"F,R":a?"F":"R"})]},r.idx)})]})})]}),e.jsx("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-emerald-200 min-h-[54px] flex items-center",children:I})]})]})]})}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Common Mistakes"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Circular Enqueue & Dequeue Logic"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["With sentinel initialization (",e.jsx("code",{className:"font-mono text-emerald-300",children:"front = -1, rear = -1"}),"), all ",e.jsx("code",{className:"font-mono",children:"MAX"})," slots remain usable. Both indices advance via ",e.jsx("code",{className:"font-mono text-amber-300",children:"(idx + 1) % MAX"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"// Full: (rear + 1) % MAX == front"}),e.jsx("div",{children:"// Enqueue advance: rear = (rear + 1) % MAX;"}),e.jsx("div",{children:"// Dequeue advance: front = (front + 1) % MAX;"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Three Ways to Distinguish Empty vs. Full"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Sentinel ",e.jsx("code",{className:"font-mono text-cyan-300",children:"-1"})," (Used Here):"]})," Empty when ",e.jsx("code",{className:"font-mono",children:"front == -1"}),"; holds all ",e.jsx("code",{className:"font-mono",children:"MAX"})," items."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Sacrifice 1 Slot:"})," Start at ",e.jsx("code",{className:"font-mono",children:"front = 0, rear = 0"}),"; Empty is ",e.jsx("code",{className:"font-mono",children:"front == rear"}),", holds ",e.jsx("code",{className:"font-mono",children:"MAX - 1"})," items."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Explicit ",e.jsx("code",{className:"font-mono text-emerald-300",children:"size"})," Counter:"]})," Empty is ",e.jsx("code",{className:"font-mono",children:"size == 0"}),", Full is ",e.jsx("code",{className:"font-mono",children:"size == MAX"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Wrap-Safe Count & Traversal"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Once ",e.jsx("code",{className:"font-mono",children:"rear"})," wraps before ",e.jsx("code",{className:"font-mono",children:"front"})," (e.g., ",e.jsx("code",{className:"font-mono",children:"front = 3, rear = 1"}),"), ",e.jsx("code",{className:"font-mono text-rose-300",children:"rear - front + 1"})," gives a negative number! Always add ",e.jsx("code",{className:"font-mono",children:"MAX"})," first:"]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300",children:"count = (rear - front + MAX) % MAX + 1;"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Checking ",e.jsx("code",{className:"font-mono text-rose-300",children:"rear == MAX - 1"}),":"]})," Disables wrap-around and recreates False Full."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting ",e.jsx("code",{className:"font-mono text-rose-300",children:"front == rear"})," reset:"]})," Removing the last item must reset both indices to ",e.jsx("code",{className:"font-mono",children:"-1"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Printing ",e.jsx("code",{className:"font-mono text-rose-300",children:"for (i = front; i <= rear; i++)"}),":"]})," Misses wrapped items; walk with ",e.jsx("code",{className:"font-mono",children:"i = (i + 1) % MAX"})," instead."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300 mb-4",children:"⏱️ Complexity & Space Efficiency Summary"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-400",children:[e.jsx("th",{className:"py-2.5 pr-4",children:"Implementation"}),e.jsx("th",{className:"py-2.5 pr-4",children:"enqueue()"}),e.jsx("th",{className:"py-2.5 pr-4",children:"dequeue()"}),e.jsx("th",{className:"py-2.5 pr-4",children:"peek()"}),e.jsx("th",{className:"py-2.5",children:"Space Behavior"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"Linear Array (No Shift)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 text-rose-400",children:"Wastes slots (False Full)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"Linear Array (Shift on Dequeue)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 text-slate-300",children:"Reuses slots, slow dequeue"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300 font-bold",children:"Circular Array (Modulo)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 text-emerald-300 font-bold",children:"Zero wasted slots"})]})]})]})]})]}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation (Linear Drift vs. Circular Modulo)"]}),e.jsx(H,{code:T,initialCode:T,title:"circular_queue_demo.c"})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(B,{questions:_})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(z,{content:V,title:"DSA Topic Note: Queue ADT, The Shifting Dilemma & Circular Queue Modulo Math"})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(P,{})})]})]})}export{ne as default};
