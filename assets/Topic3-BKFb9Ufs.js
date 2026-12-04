import{b as m,j as e,R as se}from"./vendor-react-core-B-R9HE-Z.js";import{T as oe}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ie}from"./FAQTemplate-16IfroqC.js";import{P as le}from"./PlainTextPrint-C6NaUtnE.js";import{E as de}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const ce=[{id:1,question:"What makes a Double-Ended Queue (Deque) different from a standard FIFO Queue?",options:["Elements can only be removed from the middle","Insertions and deletions are supported at both the front and the rear ends","Elements are automatically sorted by priority on insertion","It requires two separate stacks to store integers"],answer:"Insertions and deletions are supported at both the front and the rear ends",explanation:"A deque (double-ended queue) generalizes both stacks and queues by allowing O(1) push and pop operations at both ends (front and rear)."},{id:2,question:"Why is a circular array preferred over a plain linear array starting at index 0 for implementing a deque?",options:["A circular array eliminates the need for integer variables","A plain array requires O(N) shifting on push_front or pop_front, whereas a circular array does both in O(1)","A circular array automatically sorts negative numbers","A plain array cannot store more than 4 integers in C"],answer:"A plain array requires O(N) shifting on push_front or pop_front, whereas a circular array does both in O(1)",explanation:"In a plain array anchored at index 0, inserting or deleting at the front shifts every element. A circular array moves the front index modulo capacity in O(1) time."},{id:3,question:"In C, given a non-empty circular array deque of capacity N, what is the correct index update for push_front?",options:["front = (front + 1) % N","front = (front - 1) % N","front = (front - 1 + N) % N","front = (rear + 1) % N"],answer:"front = (front - 1 + N) % N",explanation:"Stepping backward from front = 0 gives -1. In C, -1 % N evaluates to -1, so adding N guarantees a non-negative wrap-around index N - 1."},{id:4,question:"If capacity N = 8 and currently front = 0, rear = 3, what does front become after one push_front operation?",options:["1","-1","7","4"],answer:"7",explanation:"Using front = (0 - 1 + 8) % 8 = 7 % 8 = 7. The front pointer wraps seamlessly from slot 0 to slot 7."},{id:5,question:"Why is writing front = (front - 1) % N dangerous in C when front == 0?",options:["The compiler automatically converts % into division","In C, (-1) % N evaluates to -1, causing an out-of-bounds negative array access","Modulo only works on floating-point numbers in C","It resets rear to 0 at the same time"],answer:"In C, (-1) % N evaluates to -1, causing an out-of-bounds negative array access",explanation:"C uses truncated division for %, so negative dividends produce negative remainders. Accessing data[-1] causes undefined behavior."},{id:6,question:"Given a non-empty circular deque of capacity N, what is the correct index update for push_rear?",options:["rear = (rear + 1) % N","rear = (rear - 1 + N) % N","rear = (front + 1) % N","rear = rear + N"],answer:"rear = (rear + 1) % N",explanation:"push_rear advances the rear pointer forward by one slot and wraps from N - 1 back to 0 using % N."},{id:7,question:"If capacity N = 6 and currently front = 2, rear = 5, what does rear become after push_rear?",options:["6","0","1","4"],answer:"0",explanation:"rear = (5 + 1) % 6 = 6 % 6 = 0. Rear wraps around to index 0 while front stays at index 2."},{id:8,question:"When popping from the rear of a circular deque with more than 1 element, how should rear be updated?",options:["rear = (rear + 1) % N","rear = (rear - 1 + N) % N","rear = front","rear = (rear + N) % 2"],answer:"rear = (rear - 1 + N) % N",explanation:"pop_rear steps rear one position backward. Adding N before % N ensures wrap-around from index 0 to index N - 1."},{id:9,question:"When popping from the front of a circular deque with more than 1 element, how should front be updated?",options:["front = (front - 1 + N) % N","front = (front + 1) % N","front = rear","front = 0"],answer:"front = (front + 1) % N",explanation:"pop_front discards the element at front and advances front clockwise (toward rear) using (front + 1) % N."},{id:10,question:"What must happen when pushing the very first element into an empty deque (where front == -1 and rear == -1)?",options:["Run front = (front - 1 + N) % N directly","Set both front = 0 and rear = 0 before storing the value","Set front = -1 and rear = 1","Trigger a resize immediately"],answer:"Set both front = 0 and rear = 0 before storing the value",explanation:"With sentinel -1, applying modulo directly would yield (-1 - 1 + N) % N = N - 2. Empty insertion must initialize front = 0 and rear = 0."},{id:11,question:"What should happen when popping the last remaining element (size == 1, or front == rear) from a circular deque?",options:["Increment rear by 1","Reset front = -1 and rear = -1 (and size = 0)","Leave front and rear unchanged so size becomes -1","Free the entire underlying array"],answer:"Reset front = -1 and rear = -1 (and size = 0)",explanation:"Resetting front and rear to -1 restores the canonical empty state so subsequent insertions work cleanly."},{id:12,question:"If you do NOT keep a size variable and use all N slots with sentinel -1 for empty, what condition detects a FULL circular deque?",options:["front == rear","(rear + 1) % N == front","rear == N - 1","front == 0"],answer:"(rear + 1) % N == front",explanation:"When advancing rear clockwise by one slot collides with front, every slot in the N-element ring is occupied."},{id:13,question:"Which advantage does tracking an explicit integer `size` field provide in a circular deque?",options:["It turns O(N) operations into O(N^2)","Empty (size == 0) and full (size == capacity) are unambiguous without wasting a sentinel slot","It removes the need to store a front index","It prevents integer overflow in the stored elements"],answer:"Empty (size == 0) and full (size == capacity) are unambiguous without wasting a sentinel slot",explanation:"With size tracked, full vs empty never collide at front == rear, all capacity slots are usable, and logical traversal is a simple loop i = 0 .. size - 1."},{id:14,question:"In a circular deque of capacity N with explicit `size`, how do you access the i-th logical element from the front (0 <= i < size)?",options:["data[i]","data[(front + i) % N]","data[(rear + i) % N]","data[(front - i) % N]"],answer:"data[(front + i) % N]",explanation:"Starting at front and stepping forward i positions modulo N visits every logical element from front (i=0) to rear (i=size-1) in O(1) random access."},{id:15,question:"Why is simply calling realloc(data, 2 * N * sizeof(int)) WITHOUT unwrapping wrong when a circular deque is wrapped (rear < front)?",options:["realloc() cannot double an integer array","Modulo 2*N arithmetic will see uninitialized gaps between rear and front, corrupting logical order","realloc() always zeroes out indices 0 to N-1","front automatically becomes negative after realloc()"],answer:"Modulo 2*N arithmetic will see uninitialized gaps between rear and front, corrupting logical order",explanation:"If front=2, rear=1 in N=4, doubling to N=8 leaves indices 4..7 uninitialized while (rear+1)%8 = 2 collides with front! You must unwrap elements into 0..size-1."},{id:16,question:"After correctly resizing and unwrapping a full circular deque of `size` elements into a new buffer of capacity `2 * N`, what are the new front and rear indices?",options:["front = 0, rear = size - 1","front = N, rear = 2 * N - 1","front = rear = 0","front = size - 1, rear = 0"],answer:"front = 0, rear = size - 1",explanation:"Unwrapping copies logical element i from (front + i) % N into new_data[i], placing the deque cleanly at [0 .. size - 1] with front = 0 and rear = size - 1."},{id:17,question:"Suppose capacity N = 4, front = 2, rear = 1, and data = [30, 40, 10, 20]. What is the logical order after unwrapping into a new array of capacity 8?",options:["[30, 40, 10, 20, _, _, _, _]","[10, 20, 30, 40, _, _, _, _]","[20, 10, 40, 30, _, _, _, _]","[_, _, _, _, 10, 20, 30, 40]"],answer:"[10, 20, 30, 40, _, _, _, _]",explanation:"Reading from front=2 modulo 4 gives indices 2 (10), 3 (20), 0 (30), 1 (40). Unwrapping places [10, 20, 30, 40] at indices 0..3."},{id:18,question:"What is the amortized time complexity of push_front and push_rear in a dynamic circular array deque that doubles capacity when full?",options:["O(N) amortized","O(log N) amortized","O(1) amortized","O(N^2) amortized"],answer:"O(1) amortized",explanation:"Resizing takes O(N) work, but because capacity doubles each time, N insertions happen between resizes, averaging out to O(1) per push."},{id:19,question:"How can a single Deque behave identically to a LIFO Stack?",options:["Use push_rear and pop_front","Use push_rear and pop_rear (or push_front and pop_front)","Use push_front and pop_rear","Only call peek_front"],answer:"Use push_rear and pop_rear (or push_front and pop_front)",explanation:"Inserting and removing from the same end produces Last-In, First-Out (LIFO) Stack behavior."},{id:20,question:"How can a single Deque behave identically to a standard FIFO Queue?",options:["Use push_rear and pop_rear","Use push_front and pop_front","Use push_rear and pop_front (or push_front and pop_rear)","Resize on every push"],answer:"Use push_rear and pop_front (or push_front and pop_rear)",explanation:"Inserting at one end and removing from the opposite end produces First-In, First-Out (FIFO) Queue behavior."},{id:21,question:"In an input-restricted deque, which operations are permitted?",options:["Insertion at both ends, deletion at only one end","Insertion at only one end, deletion at both ends","Insertion and deletion only at the front","Random insertion at the middle index"],answer:"Insertion at only one end, deletion at both ends",explanation:"An input-restricted deque allows push at only one end while supporting pop at both front and rear."},{id:22,question:"In an output-restricted deque, which operations are permitted?",options:["Deletion at only one end, insertion at both ends","Deletion at both ends, insertion at only one end","Neither front nor rear deletion is allowed","Only pop_rear is allowed and no push"],answer:"Deletion at only one end, insertion at both ends",explanation:"An output-restricted deque permits push at both ends while restricting pop to a single end."},{id:23,question:"Which classic algorithm relies on a monotonic deque to compute the maximum of every contiguous subarray of size K in O(N) total time?",options:["Binary Search","Sliding Window Maximum","Bubble Sort","Depth-First Search"],answer:"Sliding Window Maximum",explanation:"Sliding Window Maximum pops out-of-window indices from the front and smaller/dominated elements from the rear, keeping candidates monotonic in O(N) total time."},{id:24,question:"If capacity N = 5, front = 1, rear = 1, and size = 1, what happens if we call pop_rear()?",options:["rear becomes 0 and front stays 1","Both front and rear become -1 and size becomes 0","front becomes 2 and rear stays 1","Underflow occurs because size is 1"],answer:"Both front and rear become -1 and size becomes 0",explanation:"When size == 1, the single element is removed and both front and rear reset to -1 so the deque is properly marked empty."},{id:25,question:"In a work-stealing parallel scheduler, each worker thread maintains a deque of tasks. Which end does the owner thread use vs. a stealing thread?",options:["Both threads push and pop from the front simultaneously","The owner pushes/pops its local end (e.g., rear) like a stack, while idle thieves steal from the opposite end (front)","The owner only reads and never pushes tasks","Thieves always resize the deque before stealing"],answer:"The owner pushes/pops its local end (e.g., rear) like a stack, while idle thieves steal from the opposite end (front)",explanation:"Operating on opposite ends minimizes contention and improves cache locality for the owner while letting idle threads steal older tasks from the other end."}],pe=`================================================================================\r
DSA TOPIC 3: DOUBLE-ENDED QUEUE (DEQUE)\r
Circular Array Implementation & Dynamic Two-Way Buffer Mechanics\r
Course: DSA-C-101 | Coder & AccoTax (Barrackpore Lab) | Mentor: Sukanta Hui\r
================================================================================\r
\r
1. MENTAL MODEL: THE TWO-DOOR CIRCULAR SHUTTLE\r
--------------------------------------------------------------------------------\r
A Double-Ended Queue (Deque, pronounced "deck") generalizes both a Stack and a\r
Queue. You can insert AND remove items from BOTH ends in O(1) time:\r
\r
   Push Front ---> [  front  ...elements...  rear  ] <--- Push Rear\r
   Pop  Front <--- [                               ] ---> Pop  Rear\r
\r
Why NOT use a plain flat array starting at index 0?\r
- Pushing at index 0 in a flat array forces shifting all N elements right: O(N).\r
- Instead, we treat a contiguous array \`data[0 .. N-1]\` as a RING using modulo\r
  arithmetic! When \`front\` steps backward past 0, it wraps smoothly to \`N - 1\`.\r
  When \`rear\` steps forward past \`N - 1\`, it wraps smoothly back to \`0\`.\r
\r
\r
2. THE FOUR GOLDEN INDEX FORMULAS (CAPACITY = N)\r
--------------------------------------------------------------------------------\r
Assume \`front = -1\`, \`rear = -1\`, \`size = 0\` when empty:\r
\r
  Operation     | Empty Case (\`size == 0\`) | General Case (\`size > 0\`)\r
  --------------|--------------------------|------------------------------------\r
  push_front(x) | front = rear = 0         | front = (front - 1 + N) % N\r
  push_rear(x)  | front = rear = 0         | rear  = (rear + 1) % N\r
  pop_front()   | Underflow (error/false)  | front = (front + 1) % N  (if size==1 -> -1)\r
  pop_rear()    | Underflow (error/false)  | rear  = (rear - 1 + N) % N (if size==1 -> -1)\r
\r
CRITICAL C PITFALL — WHY "+ N" IS MANDATORY WHEN STEPPING BACKWARD:\r
In C, the \`%\` operator computes truncated remainder, NOT mathematical modulo!\r
  -1 % 8  evaluates to  -1   (ILLEGAL array index -> Out-of-bounds crash!)\r
  (-1 + 8) % 8  evaluates to  7   (VALID wrap-around to the last slot!)\r
\r
So ALWAYS write:\r
  front = (front - 1 + N) % N;   // for push_front\r
  rear  = (rear  - 1 + N) % N;   // for pop_rear\r
\r
\r
3. EMPTY VS FULL DETECTION (TWO APPROACHES)\r
--------------------------------------------------------------------------------\r
Approach A — Explicit \`size\` counter (Recommended for clarity & dynamic resize):\r
  - Empty : \`size == 0\`\r
  - Full  : \`size == capacity\`\r
  - Advantage: All \`capacity\` slots are usable; zero off-by-one ambiguity.\r
\r
Approach B — Pure pointer math (Sentinel \`-1\` or One-Slot-Wasted):\r
  - Full (all slots used, sentinel -1): \`(rear + 1) % N == front\`\r
  - Empty (sentinel -1): \`front == -1\`\r
  - Single-element check during pop: \`front == rear\` -> reset both to \`-1\`.\r
\r
\r
4. DYNAMIC TWO-WAY BUFFER RESIZING (UNWRAPPING THE RING)\r
--------------------------------------------------------------------------------\r
What happens when \`size == capacity\` and a new element arrives at EITHER end?\r
If you simply \`realloc()\` a larger buffer and leave wrapped elements in place,\r
the modulo indices \`(front - 1 + 2N) % 2N\` will point into uninitialized gaps!\r
\r
WRONG:\r
  Old (N=4, front=2, rear=1): [ 30, 40, 10, 20 ]\r
  Naive realloc(N=8):         [ 30, 40, 10, 20, ?, ?, ?, ? ]  <-- BROKEN!\r
  Next push_rear checks index (1+1)%8 = 2 and overwrites 10!\r
\r
RIGHT (Unwrap into logical Front -> Rear order):\r
  Allocate \`new_data\` of size \`new_cap = 2 * capacity\`.\r
  Copy \`i = 0 .. size - 1\`:\r
      new_data[i] = old_data[(front + i) % capacity];\r
  Free \`old_data\`, then set:\r
      data = new_data;\r
      capacity = new_cap;\r
      front = 0;\r
      rear  = size - 1;\r
\r
Result (N=8): [ 10, 20, 30, 40, _, _, _, _ ]  (front=0, rear=3)\r
Every push/pop remains O(1) amortized!\r
\r
\r
5. CORNER CASES TO ALWAYS CHECK\r
--------------------------------------------------------------------------------\r
1. First insertion into an empty deque:\r
   Both \`push_front\` and \`push_rear\` MUST set \`front = 0\` and \`rear = 0\` when\r
   \`size == 0\`, otherwise \`( -1 - 1 + N ) % N\` produces \`N - 2\`!\r
2. Deleting the last remaining element (\`size == 1\` or \`front == rear\`):\r
   Reset \`front = -1\` and \`rear = -1\` so the deque returns to a clean empty state.\r
3. Negative modulo in C:\r
   Never write \`(front - 1) % N\` in C; always add \`N\`: \`(front - 1 + N) % N\`.\r
4. Memory ownership on resize & destroy:\r
   Always \`free(old_data)\` after unwrapping, and check \`malloc\` return for NULL.\r
\r
\r
6. COMPLEXITY SUMMARY TABLE\r
--------------------------------------------------------------------------------\r
  Operation           | Circular Array (Fixed) | Dynamic Circular Array\r
  --------------------|------------------------|-------------------------\r
  push_front          | O(1) worst-case        | O(1) amortized (O(N) on resize)\r
  push_rear           | O(1) worst-case        | O(1) amortized (O(N) on resize)\r
  pop_front           | O(1) worst-case        | O(1) worst-case (or amortized if shrinking)\r
  pop_rear            | O(1) worst-case        | O(1) worst-case\r
  peek_front / rear   | O(1)                   | O(1)\r
  random access [i]   | O(1) via (front+i)%N   | O(1) via (front+i)%N\r
  Space complexity    | O(N)                   | O(N)\r
\r
\r
7. REAL-WORLD APPLICATIONS\r
--------------------------------------------------------------------------------\r
- Sliding Window Maximum / Minimum (Monotonic Deque in O(N))\r
- Work-Stealing Thread Schedulers (owner pushes/pops own end; thief steals other)\r
- Undo/Redo History Buffers with bounded capacity (evict oldest from opposite end)\r
- Palindrome Verification & Browser Navigation Buffers\r
- Replacing both Stack (push_rear + pop_rear) and Queue (push_rear + pop_front)\r
================================================================================\r
`,H=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef struct {\r
    int *data;\r
    int front;\r
    int rear;\r
    int size;\r
    int capacity;\r
} Deque;\r
\r
Deque *deque_create(int initial_cap) {\r
    if (initial_cap < 2) {\r
        initial_cap = 2;\r
    }\r
    Deque *dq = (Deque *)malloc(sizeof(Deque));\r
    if (!dq) {\r
        fprintf(stderr, "Failed to allocate Deque struct\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    dq->data = (int *)malloc((size_t)initial_cap * sizeof(int));\r
    if (!dq->data) {\r
        free(dq);\r
        fprintf(stderr, "Failed to allocate Deque buffer\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    dq->front = -1;\r
    dq->rear = -1;\r
    dq->size = 0;\r
    dq->capacity = initial_cap;\r
    return dq;\r
}\r
\r
bool deque_is_empty(const Deque *dq) {\r
    return dq->size == 0;\r
}\r
\r
bool deque_is_full(const Deque *dq) {\r
    return dq->size == dq->capacity;\r
}\r
\r
/*\r
 * Dynamic Two-Way Buffer Expansion:\r
 * Unwrap circular elements starting from \`front\` into indices [0 .. size-1]\r
 * of a newly allocated buffer of size \`new_cap\`.\r
 */\r
static void deque_resize(Deque *dq, int new_cap) {\r
    int *new_data = (int *)malloc((size_t)new_cap * sizeof(int));\r
    if (!new_data) {\r
        fprintf(stderr, "Resize allocation failed\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
\r
    for (int i = 0; i < dq->size; i++) {\r
        int physical_idx = (dq->front + i) % dq->capacity;\r
        new_data[i] = dq->data[physical_idx];\r
    }\r
\r
    free(dq->data);\r
    dq->data = new_data;\r
    dq->capacity = new_cap;\r
    if (dq->size == 0) {\r
        dq->front = -1;\r
        dq->rear = -1;\r
    } else {\r
        dq->front = 0;\r
        dq->rear = dq->size - 1;\r
    }\r
}\r
\r
void deque_push_front(Deque *dq, int val) {\r
    if (deque_is_full(dq)) {\r
        printf("[Resize] Buffer full (%d/%d) -> doubling capacity to %d\\n",\r
               dq->size, dq->capacity, dq->capacity * 2);\r
        deque_resize(dq, dq->capacity * 2);\r
    }\r
\r
    if (deque_is_empty(dq)) {\r
        dq->front = 0;\r
        dq->rear = 0;\r
    } else {\r
        /* Adding + capacity avoids negative modulo in C when front == 0 */\r
        dq->front = (dq->front - 1 + dq->capacity) % dq->capacity;\r
    }\r
\r
    dq->data[dq->front] = val;\r
    dq->size++;\r
}\r
\r
void deque_push_rear(Deque *dq, int val) {\r
    if (deque_is_full(dq)) {\r
        printf("[Resize] Buffer full (%d/%d) -> doubling capacity to %d\\n",\r
               dq->size, dq->capacity, dq->capacity * 2);\r
        deque_resize(dq, dq->capacity * 2);\r
    }\r
\r
    if (deque_is_empty(dq)) {\r
        dq->front = 0;\r
        dq->rear = 0;\r
    } else {\r
        dq->rear = (dq->rear + 1) % dq->capacity;\r
    }\r
\r
    dq->data[dq->rear] = val;\r
    dq->size++;\r
}\r
\r
bool deque_pop_front(Deque *dq, int *out) {\r
    if (deque_is_empty(dq)) {\r
        return false;\r
    }\r
\r
    *out = dq->data[dq->front];\r
    if (dq->size == 1) {\r
        dq->front = -1;\r
        dq->rear = -1;\r
    } else {\r
        dq->front = (dq->front + 1) % dq->capacity;\r
    }\r
    dq->size--;\r
    return true;\r
}\r
\r
bool deque_pop_rear(Deque *dq, int *out) {\r
    if (deque_is_empty(dq)) {\r
        return false;\r
    }\r
\r
    *out = dq->data[dq->rear];\r
    if (dq->size == 1) {\r
        dq->front = -1;\r
        dq->rear = -1;\r
    } else {\r
        dq->rear = (dq->rear - 1 + dq->capacity) % dq->capacity;\r
    }\r
    dq->size--;\r
    return true;\r
}\r
\r
bool deque_peek_front(const Deque *dq, int *out) {\r
    if (deque_is_empty(dq)) {\r
        return false;\r
    }\r
    *out = dq->data[dq->front];\r
    return true;\r
}\r
\r
bool deque_peek_rear(const Deque *dq, int *out) {\r
    if (deque_is_empty(dq)) {\r
        return false;\r
    }\r
    *out = dq->data[dq->rear];\r
    return true;\r
}\r
\r
void deque_print_state(const Deque *dq, const char *label) {\r
    printf("--- %s (size=%d, cap=%d, front=%d, rear=%d) ---\\n",\r
           label, dq->size, dq->capacity, dq->front, dq->rear);\r
    printf("Logical [Front -> Rear]: ");\r
    if (deque_is_empty(dq)) {\r
        printf("<empty>");\r
    } else {\r
        for (int i = 0; i < dq->size; i++) {\r
            int idx = (dq->front + i) % dq->capacity;\r
            printf("%d", dq->data[idx]);\r
            if (i + 1 < dq->size) {\r
                printf(" -> ");\r
            }\r
        }\r
    }\r
    printf("\\n\\n");\r
}\r
\r
void deque_destroy(Deque *dq) {\r
    if (!dq) return;\r
    free(dq->data);\r
    free(dq);\r
}\r
\r
int main(void) {\r
    Deque *dq = deque_create(4);\r
\r
    /* Start by pushing at rear, then push_front to trigger backward wrap-around */\r
    deque_push_rear(dq, 20);\r
    deque_push_rear(dq, 30);\r
    deque_print_state(dq, "After push_rear(20), push_rear(30)");\r
\r
    /* front was 0: (0 - 1 + 4) % 4 = 3 */\r
    deque_push_front(dq, 10);\r
    deque_print_state(dq, "After push_front(10) [wrapped front 0 -> 3]");\r
\r
    /* front was 3: (3 - 1 + 4) % 4 = 2 */\r
    deque_push_front(dq, 5);\r
    deque_print_state(dq, "After push_front(5) [buffer now 4/4 full]");\r
\r
    /* Pushing one more forces dynamic resize 4 -> 8 and unwrapping */\r
    deque_push_rear(dq, 40);\r
    deque_print_state(dq, "After push_rear(40) [resized & unwrapped]");\r
\r
    int val = 0;\r
    if (deque_pop_front(dq, &val)) {\r
        printf("Popped Front: %d\\n", val);\r
    }\r
    if (deque_pop_rear(dq, &val)) {\r
        printf("Popped Rear: %d\\n", val);\r
    }\r
    deque_print_state(dq, "After pop_front() and pop_rear()");\r
\r
    int f = 0, r = 0;\r
    if (deque_peek_front(dq, &f) && deque_peek_rear(dq, &r)) {\r
        printf("Current Peek -> Front: %d, Rear: %d\\n", f, r);\r
    }\r
\r
    deque_destroy(dq);\r
    return 0;\r
}\r
`,R=8,Y=()=>{const y=Array(R).fill(null);return y[0]=20,y[1]=35,y[2]=50,{buffer:y,capacity:R,front:0,rear:2,size:3,lastOpIdx:null}};function be(){const y=m.useRef([]),j=Y(),[u,p]=m.useState(j.buffer),[t,I]=m.useState(j.capacity),[o,x]=m.useState(j.front),[i,h]=m.useState(j.rear),[s,f]=m.useState(j.size),[E,c]=m.useState(j.lastOpIdx),[A,k]=m.useState(""),[Q,d]=m.useState("Ready at front = 0, rear = 2, N = 8. Click 'Push Front' to watch front wrap from 0 to 7!"),[G,l]=m.useState("Circular Deque initialized with [20, 35, 50] at indices 0..2. Try Push Front to see (0 - 1 + 8) % 8 = 7.");m.useEffect(()=>{const r=new IntersectionObserver(n=>{n.forEach(a=>{a.isIntersecting&&a.target.classList.add("is-visible")})},{threshold:.08});return y.current.forEach(n=>{n&&r.observe(n)}),()=>r.disconnect()},[]);const N=r=>{r&&!y.current.includes(r)&&y.current.push(r)},P=()=>{if(A.trim()!==""){const r=parseInt(A,10);if(!isNaN(r))return r}return Math.floor(Math.random()*89+10)},T=r=>s===0?!1:o<=i?r>=o&&r<=i:r>=o||r<=i,V=()=>{const r=[];for(let n=0;n<s;n++){const a=(o+n)%t;r.push({logicalIdx:n,physicalIdx:a,val:u[a]})}return r},X=()=>{if(s===t){d(`FULL! size (${s}) == N (${t}). Double capacity or pop first.`),l(`Buffer is full (${s}/${t}). Click "Double Capacity (Resize 2x)" to unwrap into a ${t*2}-slot buffer, or pop an element.`);return}const r=P(),n=[...u];if(s===0)n[0]=r,p(n),x(0),h(0),f(1),c(0),d("Empty deque: front = 0, rear = 0 (first element placed at slot 0)"),l(`Push Front (${r}) on empty deque: initialized front = 0, rear = 0.`);else{const a=(o-1+t)%t;n[a]=r,p(n),x(a),f(s+1),c(a),d(`front = (front - 1 + N) % N  →  (${o} - 1 + ${t}) % ${t} = ${a}`),l(o===0?`Wrap-around Push Front (${r})! Because front was 0, adding N (${t}) kept it non-negative and wrapped cleanly to slot ${a}.`:`Push Front (${r}): stepped backward to slot ${a} in O(1) without shifting any elements.`)}k("")},K=()=>{if(s===t){d(`FULL! size (${s}) == N (${t}). Double capacity or pop first.`),l(`Buffer is full (${s}/${t}). Click "Double Capacity (Resize 2x)" to unwrap into a ${t*2}-slot buffer, or pop an element.`);return}const r=P(),n=[...u];if(s===0)n[0]=r,p(n),x(0),h(0),f(1),c(0),d("Empty deque: front = 0, rear = 0 (first element placed at slot 0)"),l(`Push Rear (${r}) on empty deque: initialized front = 0, rear = 0.`);else{const a=(i+1)%t;n[a]=r,p(n),h(a),f(s+1),c(a),d(`rear = (rear + 1) % N  →  (${i} + 1) % ${t} = ${a}`),l(i===t-1?`Wrap-around Push Rear (${r})! Stepping past ${t-1} wrapped rear back to slot 0.`:`Push Rear (${r}): advanced rear to slot ${a} in O(1).`)}k("")},Z=()=>{if(s===0){d("UNDERFLOW! size == 0, nothing to pop from front."),l("Cannot Pop Front: the circular deque is currently empty."),c(null);return}const r=u[o],n=[...u];if(n[o]=null,s===1)p(n),x(-1),h(-1),f(0),c(null),d("size == 1: removed last item, reset front = -1, rear = -1"),l(`Pop Front (${r}): removed the final element and reset front = rear = -1.`);else{const a=(o+1)%t;p(n),x(a),f(s-1),c(o),d(`front = (front + 1) % N  →  (${o} + 1) % ${t} = ${a}`),l(o===t-1?`Pop Front (${r}): wrapped front from slot ${t-1} back to slot 0.`:`Pop Front (${r}): moved front forward from slot ${o} to slot ${a}.`)}},J=()=>{if(s===0){d("UNDERFLOW! size == 0, nothing to pop from rear."),l("Cannot Pop Rear: the circular deque is currently empty."),c(null);return}const r=u[i],n=[...u];if(n[i]=null,s===1)p(n),x(-1),h(-1),f(0),c(null),d("size == 1: removed last item, reset front = -1, rear = -1"),l(`Pop Rear (${r}): removed the final element and reset front = rear = -1.`);else{const a=(i-1+t)%t;p(n),h(a),f(s-1),c(i),d(`rear = (rear - 1 + N) % N  →  (${i} - 1 + ${t}) % ${t} = ${a}`),l(i===0?`Pop Rear (${r}): wrapped rear backward from slot 0 to slot ${a}.`:`Pop Rear (${r}): stepped rear backward from slot ${i} to slot ${a}.`)}},ee=()=>{if(t>=16){l("Simulator cap reached (N = 16) to keep all ring slots readable on screen.");return}const r=t*2,n=Array(r).fill(null);for(let a=0;a<s;a++)n[a]=u[(o+a)%t];p(n),I(r),x(s===0?-1:0),h(s===0?-1:s-1),c(null),d(`Resize ${t} → ${r}: unwrapped new_data[i] = old_data[(front + i) % ${t}] for i = 0..${Math.max(s-1,0)}`),l(s===0?`Doubled capacity to ${r} slots (buffer empty).`:`Resized to N = ${r} and unwrapped ${s} elements cleanly into indices 0..${s-1} (front = 0, rear = ${s-1}).`)},re=()=>{const r=Array(R).fill(null);r[6]=11,r[7]=22,r[0]=33,r[1]=44,p(r),I(R),x(6),h(1),f(4),c(null),d("Wrapped State Loaded: front = 6, rear = 1 (logical order: 11 → 22 → 33 → 44)"),l("Loaded wrapped deque where rear (1) sits behind front (6) in physical memory! Try Double Capacity or Pop Rear to observe wrap-around.")},ne=()=>{const r=Y();p(r.buffer),I(r.capacity),x(r.front),h(r.rear),f(r.size),c(null),k(""),d("Reset to front = 0, rear = 2, N = 8. Click 'Push Front' to watch front wrap from 0 to 7!"),l("Circular Deque reset to [20, 35, 50] at slots 0..2.")},C=V(),O=360,b=O/2,g=O/2,w=118,te=t===8?24:16,$=t===8?35:26,W=t===8?36:27;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🔁"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 3"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Double-Ended Queue (Deque): Circular Array Implementation & Dynamic Two-Way Buffer Mechanics"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Grow and shrink a contiguous array from ",e.jsx("strong",{children:"both"})," ends in O(1) time using wrap-around modulo arithmetic—and learn how to unwrap the ring cleanly when capacity doubles."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🚉"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Circular Two-Door Shuttle Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Two Doors, One Track"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine an 8-coach circular rail loop at Barrackpore depot. Passengers can board or exit at ",e.jsx("strong",{children:"both"})," the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"front"})," door and the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"rear"})," door—making a Deque both a Stack and a Queue in one structure."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Why Modulo Wraps Around"}),e.jsxs("p",{className:"leading-relaxed",children:["If coaches occupy slots ",e.jsx("code",{className:"font-mono text-sky-300",children:"0, 1, 2"})," and a VIP boards at the front, we never shove every coach right! We simply step ",e.jsx("code",{className:"font-mono text-amber-300",children:"front"})," backward around the ring from slot ",e.jsx("code",{className:"font-mono",children:"0"})," to slot ",e.jsx("code",{className:"font-mono",children:"7"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Unwrapping When Full"}),e.jsxs("p",{className:"leading-relaxed",children:["When all 8 coaches fill up, we lay down a 16-coach track and march passengers in order from ",e.jsx("code",{className:"font-mono text-cyan-300",children:"front"})," to ",e.jsx("code",{className:"font-mono text-emerald-300",children:"rear"})," into fresh slots ",e.jsx("code",{className:"font-mono",children:"0..7"})," before expanding again."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Sir, my ',e.jsx("code",{className:"text-rose-300 font-mono",children:"push_front"})," crashed with a segmentation fault as soon as ",e.jsx("code",{className:"font-mono",children:"front"})," reached ",e.jsx("code",{className:"font-mono",children:"0"}),". I wrote ",e.jsx("code",{className:"text-rose-300 font-mono",children:"front = (front - 1) % N"}),"—shouldn't ",e.jsx("code",{className:"font-mono",children:"-1 % 8"})," be ",e.jsx("code",{className:"font-mono",children:"7"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Classic C trap! In mathematics, modulo wraps to 7, but in C, the ',e.jsx("code",{className:"font-mono",children:"%"})," operator gives a truncated remainder—so ",e.jsx("code",{className:"text-rose-300 font-mono",children:"-1 % 8"})," evaluates to ",e.jsx("code",{className:"text-rose-300 font-mono",children:"-1"}),"! Always add ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"+ N"})," first: ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(front - 1 + N) % N"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Debangshu:"})," ",e.jsxs("em",{children:['"And what about when ',e.jsx("code",{className:"font-mono",children:"size == N"})," and we call ",e.jsx("code",{className:"font-mono",children:"realloc"}),' to double capacity?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Swadeep:"})," ",e.jsxs("em",{children:['"I tried raw ',e.jsx("code",{className:"font-mono",children:"realloc"})," yesterday and my data scrambled! Because when ",e.jsx("code",{className:"font-mono",children:"rear < front"}),", the wrapped tail sits before ",e.jsx("code",{className:"font-mono",children:"front"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"Exactly! So during resize we allocate ',e.jsx("code",{className:"font-mono",children:"2 * N"}),", copy ",e.jsx("code",{className:"font-mono",children:"old[(front + i) % N]"})," into ",e.jsx("code",{className:"font-mono",children:"new[i]"}),", and reset ",e.jsx("code",{className:"font-mono",children:"front = 0, rear = size - 1"}),'!"']})]})]})]})]})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🎡"})," Circular Array Deque Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Execute ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Push/Pop Front"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Push/Pop Rear"})," to observe wrap-around modulo index arithmetic and dynamic unwrapping."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300",children:["N: ",e.jsx("strong",{className:"text-white",children:t})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["front: ",e.jsx("strong",{className:"text-white",children:o})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400",children:["rear: ",e.jsx("strong",{className:"text-white",children:i})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-400",children:["size: ",e.jsxs("strong",{className:"text-white",children:[s,"/",t]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",children:[e.jsx("div",{className:"lg:col-span-6 flex justify-center bg-slate-950/90 border border-slate-800 rounded-2xl p-4",children:e.jsxs("svg",{viewBox:`0 0 ${O} ${O}`,className:"w-full max-w-[330px] h-auto select-none","aria-label":"Circular array deque ring diagram",children:[e.jsx("circle",{cx:b,cy:g,r:w,fill:"none",stroke:"#1e293b",strokeWidth:"2",strokeDasharray:"5 5"}),e.jsx("text",{x:b,y:g-14,textAnchor:"middle",className:"fill-slate-400 text-[11px] font-mono",children:"Circular Ring"}),e.jsx("text",{x:b,y:g+6,textAnchor:"middle",className:"fill-cyan-300 text-sm font-bold font-mono",children:s===0?"EMPTY":s===t?"FULL":`${s} / ${t} USED`}),e.jsx("text",{x:b,y:g+24,textAnchor:"middle",className:"fill-slate-400 text-[11px] font-mono",children:s>0&&i<o?"wrapped: rear < front":"contiguous or empty"}),u.map((r,n)=>{const a=-Math.PI/2+2*Math.PI*n/t,_=b+w*Math.cos(a),v=g+w*Math.sin(a),D=b+(w+$)*Math.cos(a),ae=g+(w+$)*Math.sin(a),L=b+(w-W)*Math.cos(a),M=g+(w-W)*Math.sin(a),U=T(n),B=E===n,q=s>0&&o===n,z=s>0&&i===n;let S="#0f172a",F="#334155";return U&&(S="#083344",F="#22d3ee"),B&&(S="#451a03",F="#f59e0b"),e.jsxs("g",{children:[e.jsx("circle",{cx:_,cy:v,r:te,fill:S,stroke:F,strokeWidth:B?"2.5":"1.8"}),e.jsx("text",{x:_,y:v+4,textAnchor:"middle",className:`font-mono font-bold ${t===8?"text-xs":"text-[10px]"} ${U?"fill-white":"fill-slate-600"}`,children:r!==null?r:"—"}),e.jsxs("text",{x:D,y:ae+4,textAnchor:"middle",className:"fill-slate-400 text-[10px] font-mono",children:["[",n,"]"]}),(q||z)&&e.jsxs("g",{children:[e.jsx("rect",{x:L-(q&&z?15:10),y:M-9,width:q&&z?30:20,height:18,rx:5,fill:q&&z?"#7c3aed":q?"#0891b2":"#059669"}),e.jsx("text",{x:L,y:M+4,textAnchor:"middle",className:"fill-white text-[10px] font-bold font-mono",children:q&&z?"F,R":q?"F":"R"})]})]},n)})]})}),e.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase tracking-wider text-amber-400",children:"Live Modulo Index Calculation"}),e.jsx("div",{className:"font-mono text-xs sm:text-sm text-amber-200 break-words",children:Q})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"Logical Order (Front → Rear)"}),e.jsxs("span",{className:"text-slate-500",children:["via (front + i) % ",t]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[38px]",children:C.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500 italic",children:"<empty deque>"}):C.map((r,n)=>e.jsxs(se.Fragment,{children:[e.jsxs("div",{className:"px-2.5 py-1 rounded-lg bg-cyan-950/70 border border-cyan-600/50 text-xs font-mono text-white flex items-center gap-1.5",children:[e.jsx("span",{children:r.val}),e.jsxs("span",{className:"text-[10px] text-cyan-300",children:["@",r.physicalIdx]})]}),n+1<C.length&&e.jsx("span",{className:"text-slate-500 font-mono text-xs",children:"→"})]},`${r.physicalIdx}-${n}`))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-xs font-mono text-sky-400 font-bold",children:["Physical Backing Array in C: ",e.jsxs("code",{className:"text-slate-300",children:["data[0..",t-1,"]"]})]}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-8 gap-1.5",children:u.map((r,n)=>{const a=T(n),_=s>0&&o===n,v=s>0&&i===n,D=E===n;return e.jsxs("div",{className:`rounded-lg p-1.5 text-center font-mono border transition ${D?"bg-amber-950/70 border-amber-500 text-amber-100":a?"bg-slate-900 border-cyan-700/60 text-white":"bg-slate-950 border-slate-800/80 text-slate-600"}`,children:[e.jsxs("div",{className:"text-[10px] text-slate-500",children:["[",n,"]"]}),e.jsx("div",{className:"text-xs font-bold",children:r!==null?r:"—"}),e.jsx("div",{className:"text-[9px] h-3",children:_&&v?e.jsx("span",{className:"text-purple-400 font-bold",children:"F,R"}):_?e.jsx("span",{className:"text-cyan-400 font-bold",children:"F"}):v?e.jsx("span",{className:"text-emerald-400 font-bold",children:"R"}):""})]},n)})})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-2",children:[e.jsx("input",{type:"number",value:A,onChange:r=>k(r.target.value),placeholder:"Value (opt)",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-200 focus:outline-none focus:border-cyan-500 font-mono w-32"}),e.jsx("button",{onClick:X,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"← Push Front"}),e.jsx("button",{onClick:K,className:"px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Push Rear →"}),e.jsx("button",{onClick:Z,className:"px-3.5 py-2 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 border border-sky-700 font-semibold text-xs sm:text-sm transition",children:"Pop Front"}),e.jsx("button",{onClick:J,className:"px-3.5 py-2 rounded-xl bg-rose-950 hover:bg-rose-900 text-rose-200 border border-rose-700 font-semibold text-xs sm:text-sm transition",children:"Pop Rear"}),e.jsx("button",{onClick:ee,disabled:t>=16,className:"px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Double Capacity (2x)"}),e.jsx("button",{onClick:re,className:"px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-700 font-semibold text-xs sm:text-sm transition",children:"Preset: Wrapped Ring"}),e.jsx("button",{onClick:ne,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset (N=8)"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:G})]})]})}),e.jsxs("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Common Mistakes"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Backward Wrap: Push Front & Pop Rear"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Stepping backward in C requires adding ",e.jsx("code",{className:"font-mono text-emerald-300",children:"N"})," before applying ",e.jsx("code",{className:"font-mono",children:"% N"})," so index ",e.jsx("code",{className:"font-mono",children:"0"})," wraps cleanly to ",e.jsx("code",{className:"font-mono",children:"N - 1"})," instead of ",e.jsx("code",{className:"font-mono text-rose-300",children:"-1"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300",children:["front = (front - 1 + N) % N; // push_front",e.jsx("br",{}),"rear  = (rear  - 1 + N) % N; // pop_rear"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Forward Wrap: Push Rear & Pop Front"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Moving clockwise simply adds ",e.jsx("code",{className:"font-mono",children:"1"})," modulo ",e.jsx("code",{className:"font-mono",children:"N"}),". When index ",e.jsx("code",{className:"font-mono",children:"N - 1"})," increments, ",e.jsx("code",{className:"font-mono",children:"N % N"})," lands back on ",e.jsx("code",{className:"font-mono",children:"0"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300",children:["rear  = (rear  + 1) % N; // push_rear",e.jsx("br",{}),"front = (front + 1) % N; // pop_front"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Dynamic Resize = Unwrap, Not Raw realloc()"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{className:"font-mono",children:"size == capacity"}),", allocate ",e.jsx("code",{className:"font-mono",children:"2 * capacity"}),", copy elements in logical order, free the old buffer, and reset ",e.jsx("code",{className:"font-mono",children:"front = 0"}),", ",e.jsx("code",{className:"font-mono",children:"rear = size - 1"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300",children:["for (int i = 0; i < size; i++)",e.jsx("br",{}),"  new_data[i] = old_data[(front + i) % cap];"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"C negative modulo:"})," Writing ",e.jsx("code",{className:"font-mono text-rose-300",children:"(front - 1) % N"})," yields ",e.jsx("code",{className:"font-mono",children:"-1"})," when ",e.jsx("code",{className:"font-mono",children:"front == 0"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Empty first insert:"})," Always set ",e.jsx("code",{className:"font-mono",children:"front = 0; rear = 0;"})," when ",e.jsx("code",{className:"font-mono",children:"size == 0"})," instead of applying modulo on ",e.jsx("code",{className:"font-mono",children:"-1"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Last-item pop:"})," When ",e.jsx("code",{className:"font-mono",children:"size == 1"}),", reset both ",e.jsx("code",{className:"font-mono",children:"front = -1"})," and ",e.jsx("code",{className:"font-mono",children:"rear = -1"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400 mb-3",children:"⏱️ Time & Space Complexity Summary"}),e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation"}),e.jsx("th",{className:"py-2 pr-4",children:"Fixed Circular Array"}),e.jsx("th",{className:"py-2 pr-4",children:"Dynamic Circular Array"}),e.jsx("th",{className:"py-2",children:"Notes"})]})}),e.jsxs("tbody",{className:"text-slate-200 divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"push_front / push_rear"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1) amortized"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"O(N) only on 2x resize & unwrap"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"pop_front / pop_rear"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"Single pointer increment/decrement mod N"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"peek_front / peek_rear"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"Direct array lookup at front or rear"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"Random access [i]"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"Via data[(front + i) % capacity]"})]})]})]})]})]}),e.jsxs("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(de,{code:H,initialCode:H,title:"deque_demo.c"})]}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ie,{questions:ce})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(le,{content:pe,title:"DSA Topic Note: Double-Ended Queue (Deque) — Circular Array & Dynamic Two-Way Buffer"})}),e.jsx("section",{ref:N,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(oe,{})})]})]})}export{be as default};
