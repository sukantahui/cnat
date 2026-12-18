import{b as g,j as e,R as ke}from"./vendor-react-core-ChRuzK86.js";import{F as K,P as Z,T as J}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as ee}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";const Ae=[{id:1,question:"Which ordering principle defines the Stack Abstract Data Type (ADT)?",options:["LIFO — Last-In, First-Out","FIFO — First-In, First-Out","Random Access by arbitrary index","Sorted priority order by key value"],answer:"LIFO — Last-In, First-Out",explanation:"A Stack allows insertion (Push) and removal (Pop) at only one end called the top, so the most recently pushed item is always the first one popped."},{id:2,question:"In a standard C fixed-array stack implementation, what initial value is assigned to `top` to represent an empty stack?",options:["-1","0","1","MAX_CAP"],answer:"-1",explanation:"Because C arrays are 0-indexed, `top = 0` means one element exists at `data[0]`. Setting `top = -1` unambiguously indicates zero elements."},{id:3,question:"For a fixed-capacity array stack of size `MAX_CAP` where `top` starts at `-1`, what condition detects Stack Overflow before a Push?",options:["top == MAX_CAP - 1","top == MAX_CAP","top == -1","top == 0"],answer:"top == MAX_CAP - 1",explanation:"Valid array indices run from `0` to `MAX_CAP - 1`. Once `top` reaches `MAX_CAP - 1`, every slot is occupied and pushing again would write out of bounds."},{id:4,question:"When `top` starts at `-1`, why must Push use pre-increment `data[++top] = x;` instead of post-increment `data[top++] = x;`?",options:["Post-increment writes to `data[-1]` on the first push, causing out-of-bounds memory corruption","Pre-increment is faster in assembly than post-increment","Post-increment skips index 0 and starts at index 1","Pre-increment automatically doubles the array capacity"],answer:"Post-increment writes to `data[-1]` on the first push, causing out-of-bounds memory corruption",explanation:"When `top` is `-1`, `data[top++]` evaluates `data[-1]` before incrementing `top` to `0`. `data[++top]` increments `top` to `0` first, then writes `data[0]`."},{id:5,question:"Which statement correctly pops and returns the top element of an array stack (after verifying `!isEmpty`)?",options:["return data[top--];","return data[--top];","return data[++top];","return data[top + 1];"],answer:"return data[top--];",explanation:"`top` holds the index of the current topmost element, so `data[top--]` reads `data[top]` first and then decrements `top` to point one slot lower."},{id:6,question:"What happens in memory inside `int data[MAX_CAP]` right after `popArray` executes `top--`?",options:["The integer remains in the array slot physically, but `top` moves down so the slot is logically inactive","C automatically zeros out `data[top + 1]`","The array shrinks by 4 bytes on the heap","The operating system immediately frees that array index"],answer:"The integer remains in the array slot physically, but `top` moves down so the slot is logically inactive",explanation:"Decrementing `top` is a logical deletion in O(1) time. The old value stays in the array slot until a future Push overwrites it."},{id:7,question:"If a fixed array stack currently has `top == 3` (using the `top = -1` convention), how many elements are inside the stack?",options:["4 elements (at indices 0, 1, 2, 3)","3 elements (at indices 1, 2, 3)","5 elements (at indices 0, 1, 2, 3, 4)","2 elements"],answer:"4 elements (at indices 0, 1, 2, 3)",explanation:"With `top` initialized at `-1`, the current number of stored items is always `top + 1`. So `3 + 1 = 4` elements."},{id:8,question:"What error condition occurs if you call `Pop()` or `Peek()` when `top == -1` (or `head == NULL`)?",options:["Stack Underflow","Stack Overflow","Segmentation alignment fault by design","Heap fragmentation"],answer:"Stack Underflow",explanation:"Attempting to inspect or remove an item from an empty stack is called Stack Underflow and must be guarded before accessing `data[top]` or `head->data`."},{id:9,question:"What does the `Peek()` (or `Top()`) operation do to the stack state?",options:["Returns the topmost element without modifying `top` or removing any node","Removes the topmost element and decrements `top`","Returns the bottommost element of the stack","Clears the entire stack after reading the top value"],answer:"Returns the topmost element without modifying `top` or removing any node",explanation:"`Peek()` is a read-only inspection of the top element: `data[top]` for arrays or `head->data` for linked lists, leaving the stack unchanged."},{id:10,question:"When implementing a Stack using a Singly Linked List, which end MUST serve as the Stack's TOP to guarantee O(1) Push and O(1) Pop?",options:["The `head` (front) of the linked list","The `tail` (end) of the linked list","The middle node of the linked list","Either end gives O(1) Pop without extra pointers"],answer:"The `head` (front) of the linked list",explanation:"Inserting and deleting at `head` only updates `head` and `newNode->next` in O(1). Deleting at the tail of a singly linked list requires an O(N) walk to find the predecessor."},{id:11,question:"In a Linked List Stack, what are the exact two pointer steps to Push `newNode` onto `head`?",options:["`newNode->next = head;` followed by `head = newNode;`","`head = newNode;` followed by `newNode->next = head;`","`head->next = newNode;` followed by `head = NULL;`","`newNode->next = NULL;` followed by `head->next = newNode;`"],answer:"`newNode->next = head;` followed by `head = newNode;`",explanation:"You must link `newNode->next` to the existing top (`head`) BEFORE moving `head` to `newNode`; otherwise the rest of the stack is lost and `newNode` points to itself."},{id:12,question:"What happens if `popLinked()` updates `head = head->next;` without saving `temp = head` and calling `free(temp)`?",options:["Every popped node becomes an unreachable memory leak on the heap","The compiler automatically frees the old head node","The stack converts into an array stack","The next `pushLinked()` reuses the exact same `StackNode` address"],answer:"Every popped node becomes an unreachable memory leak on the heap",explanation:"Once `head` moves forward, no pointer references the old top node, so failing to call `free(temp)` permanently leaks that heap allocation."},{id:13,question:"Can a Linked List Stack ever experience an Overflow condition in C?",options:["Yes, theoretically, when `malloc()` returns `NULL` because system heap memory is exhausted","No, `malloc()` always succeeds infinitely","Yes, whenever the stack reaches 100 nodes","Yes, whenever `head == NULL`"],answer:"Yes, theoretically, when `malloc()` returns `NULL` because system heap memory is exhausted",explanation:"Unlike a fixed array, a linked list stack has no predetermined `MAX_CAP`, but checking `if (newNode == NULL)` after `malloc()` guards against real heap exhaustion."},{id:14,question:"What is the worst-case time complexity of Push, Pop, and Peek in BOTH a fixed array stack and a head-based linked list stack?",options:["O(1) for all three operations in both implementations","O(N) for Push in linked list, O(1) in array","O(1) for Push, O(N) for Pop in linked list","O(log N) for Peek in both implementations"],answer:"O(1) for all three operations in both implementations",explanation:"Every stack operation touches only the single top index (`data[top]`) or the `head` pointer, taking constant O(1) time."},{id:15,question:"Suppose we push 10, 20, 30, then pop once, then push 40, then pop twice. What sequence of values is popped?",options:["30, 40, 20","10, 20, 40","30, 20, 40","40, 30, 20"],answer:"30, 40, 20",explanation:"Trace: Push 10,20,30 -> [10,20,30]. Pop -> 30 ([10,20]). Push 40 -> [10,20,40]. Pop -> 40 ([10,20]). Pop -> 20 ([10]). Popped order: 30, 40, 20."},{id:16,question:"Why does a Fixed Array Stack typically exhibit better CPU cache performance than a Linked List Stack?",options:["Array elements sit in contiguous memory addresses, maximizing spatial locality in CPU cache lines","Arrays use pointer chasing which pre-fetches random heap pages","Linked lists are stored on disk rather than RAM","Array indices bypass CPU registers completely"],answer:"Array elements sit in contiguous memory addresses, maximizing spatial locality in CPU cache lines",explanation:"Sequential elements in `data[]` lie side by side in memory, whereas `malloc()` nodes may be scattered across the heap with extra pointer overhead."},{id:17,question:"What is the main per-element memory overhead difference between an `int` Array Stack and an `int` Linked List Stack on a 64-bit system?",options:["Linked List Stack stores an extra 8-byte `next` pointer (plus allocator metadata) per element; Array Stack stores 0 pointer overhead per element","Array Stack stores two pointers per element","Both use the exact same bytes per pushed integer","Linked List Stack uses fewer bytes per element than `int data[]`"],answer:"Linked List Stack stores an extra 8-byte `next` pointer (plus allocator metadata) per element; Array Stack stores 0 pointer overhead per element",explanation:"Each `StackNode` requires `sizeof(int) + sizeof(StackNode*)` (typically 16 bytes with alignment on 64-bit) plus `malloc` header overhead, whereas an array stores raw 4-byte `int`s."},{id:18,question:"In our `ArrayStack` with `MAX_CAP = 4`, if we push 5, 15, 25, 35 and then attempt to push 45, what happens?",options:["Overflow guard triggers because `top == 3 == MAX_CAP - 1`, so 45 is rejected and the stack still holds [5, 15, 25, 35]","5 is silently overwritten by 45","45 overwrites 35 at `data[3]`","The fixed array automatically allocates a 5th slot"],answer:"Overflow guard triggers because `top == 3 == MAX_CAP - 1`, so 45 is rejected and the stack still holds [5, 15, 25, 35]",explanation:"Before incrementing `top`, `isArrayFull()` checks `top == MAX_CAP - 1` (`3 == 3`), blocks the push, and preserves the existing 4 items."},{id:19,question:"If you push characters 'A', 'B', 'C', 'D' onto a stack and then pop all four into a string, what string do you get?",options:["DCBA (exact reverse order)","ABCD (same order)","BCDA (shifted left)","ADBC (interleaved)"],answer:"DCBA (exact reverse order)",explanation:"Because a Stack is LIFO, pushing a sequence and popping it out reverses the sequence—one of the classic applications of a stack."},{id:20,question:"What happens in `popLinked()` right after the single remaining node (`head->next == NULL`) is popped?",options:["`head` becomes `NULL`, `size` becomes `0`, and the popped node is passed to `free()`","`head` becomes `-1`","`head` still points to the freed node forever","The stack triggers Overflow on the next push"],answer:"`head` becomes `NULL`, `size` becomes `0`, and the popped node is passed to `free()`",explanation:"Setting `head = temp->next` assigns `NULL` to `head`, cleanly returning the linked stack to its empty state after `free(temp)`."},{id:21,question:"Why should `isArrayEmpty` check `s->top == -1` instead of `s->top <= 0`?",options:["When `s->top == 0`, there is still 1 valid element sitting at `s->data[0]`!","`s->top` can never equal `0` in C","`<= 0` causes a compilation warning under `-Werror`","`s->top == 0` means the stack is full"],answer:"When `s->top == 0`, there is still 1 valid element sitting at `s->data[0]`!",explanation:"Using `top <= 0` would falsely treat a 1-element stack (`data[0]`) as empty and refuse to pop or peek the last item."},{id:22,question:"Which real-world runtime mechanism directly relies on the LIFO Stack architecture?",options:["Function Call Stack (storing activation frames and return addresses) and Undo history","CPU Round-Robin process scheduling queue","Network router packet FIFO buffering","Breadth-First Search (BFS) level-order traversal"],answer:"Function Call Stack (storing activation frames and return addresses) and Undo history",explanation:"Whenever a function calls another function, its stack frame is pushed; when it returns, the topmost frame is popped (LIFO). Queues handle FIFO scheduling and BFS."},{id:23,question:"In an Array Stack, how much memory is reserved immediately upon `ArrayStack arr;` declaration, even when `top == -1`?",options:["All `MAX_CAP * sizeof(int) + sizeof(int)` bytes are allocated upfront, whether empty or full","Zero bytes until the first `pushArray()` call","Only 4 bytes for `top`, growing by 4 bytes per push","Memory is allocated lazily on `peekArray()`"],answer:"All `MAX_CAP * sizeof(int) + sizeof(int)` bytes are allocated upfront, whether empty or full",explanation:"A fixed array reserves its full `MAX_CAP` capacity upfront. If `MAX_CAP` is 10,000 and only 5 items are pushed, 9,995 slots sit unused."},{id:24,question:"Why do `initArrayStack(ArrayStack *s)` and `pushArray(ArrayStack *s, int value)` take a pointer `ArrayStack *s` rather than `ArrayStack s` by value?",options:["C passes structs by value by default; passing by pointer lets the function modify the caller's `top` and `data[]`","C forbids passing structs to functions","Passing a pointer automatically turns the array into a linked list","Pointers skip the `top == -1` check"],answer:"C passes structs by value by default; passing by pointer lets the function modify the caller's `top` and `data[]`",explanation:"If passed by value, `pushArray` would only modify a temporary local copy of the struct, leaving the caller's stack untouched."},{id:25,question:"When should an engineer prefer a Linked List Stack over a Fixed Array Stack?",options:["When the maximum stack depth is unpredictable at compile time and wasting unused pre-allocated array slots is unacceptable","When maximum depth is tightly bounded and raw cache speed with zero heap allocations is critical","When random access to the middle of the stack in O(1) is required","When `free()` cannot be called in the target environment"],answer:"When the maximum stack depth is unpredictable at compile time and wasting unused pre-allocated array slots is unacceptable",explanation:"A Linked List Stack allocates nodes on demand (`malloc`/`free`) with no fixed `MAX_CAP` ceiling, whereas a Fixed Array Stack shines when depth is bounded and speed/cache locality matter."}],Se=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: Stacks, Queues & Priority Buffers (001_003)\r
Topic 0: Stack ADT Architecture — Array (top = -1) vs Dynamic Linked List\r
Mentor: Sukanta Hui (Barrackpore Lab, West Bengal)\r
================================================================================\r
\r
1. MENTAL MODEL: THE CAFETERIA PLATE DISPENSER (LIFO)\r
--------------------------------------------------------------------------------\r
A Stack is an Abstract Data Type (ADT) governed by one strict rule:\r
  LIFO = Last-In, First-Out.\r
\r
Think of a spring-loaded plate dispenser in the Barrackpore canteen:\r
  • You can only place a clean plate on the TOP (Push).\r
  • You can only take the TOPMOST plate off (Pop).\r
  • You can only look at the TOPMOST plate without lifting it (Peek / Top).\r
  • You NEVER pull a plate out from the middle or bottom directly.\r
\r
2. ARCHITECTURE A: FIXED ARRAY STACK (top = -1 CONVENTION)\r
--------------------------------------------------------------------------------\r
Memory layout: Contiguous block \`int data[MAX_CAP]\` + integer index \`top\`.\r
\r
Initial State:\r
  top = -1   (Empty! No valid index exists yet.)\r
\r
Guard Conditions:\r
  • Empty (Underflow guard): top == -1\r
  • Full  (Overflow guard):  top == MAX_CAP - 1\r
\r
Core Operations — All O(1) Time, O(1) Extra Space per call:\r
  1. Push(x):\r
     if (top == MAX_CAP - 1) -> OVERFLOW! Reject push.\r
     data[++top] = x;        // Pre-increment top FIRST, then write!\r
\r
  2. Pop():\r
     if (top == -1)          -> UNDERFLOW! Reject pop.\r
     return data[top--];     // Read data[top] FIRST, then decrement top!\r
\r
  3. Peek():\r
     if (top == -1)          -> Empty! Cannot peek.\r
     return data[top];       // Read without modifying top.\r
\r
Why \`top = -1\` instead of \`top = 0\`?\r
  With \`top = -1\`, \`top\` always holds the EXACT array index of the current\r
  topmost element (\`data[top]\`), and \`top + 1\` equals the current item count.\r
\r
3. ARCHITECTURE B: DYNAMIC LINKED LIST STACK (head POINTER)\r
--------------------------------------------------------------------------------\r
Memory layout: Non-contiguous heap nodes, each holding \`data\` + \`next\` pointer.\r
CRITICAL DESIGN INSIGHT:\r
  Which end of a Singly Linked List should be the Stack's TOP?\r
  ALWAYS the HEAD (\`head\`), NEVER the tail!\r
  Why? Because inserting & deleting at \`head\` are both O(1), whereas deleting\r
  at the tail of a singly linked list requires walking O(N) to find the\r
  second-to-last node!\r
\r
Initial State:\r
  head = NULL   (Empty stack)\r
\r
Core Operations — All O(1) Time:\r
  1. Push(x):\r
     Node *newNode = malloc(sizeof(Node));\r
     if (newNode == NULL)    -> Heap Exhausted (Theoretical Overflow).\r
     newNode->data = x;\r
     newNode->next = head;   // Step 1: Hook new node to old top\r
     head = newNode;         // Step 2: Move head to new top\r
\r
  2. Pop():\r
     if (head == NULL)       -> UNDERFLOW! Reject pop.\r
     Node *temp = head;      // Step 1: Save current top node\r
     int val = temp->data;\r
     head = head->next;      // Step 2: Advance head to the node below\r
     free(temp);             // Step 3: Free popped heap memory!\r
     return val;\r
\r
  3. Peek():\r
     if (head == NULL)       -> Empty!\r
     return head->data;\r
\r
4. COMMON BEGINNER TRAPS & CORNER CASES\r
--------------------------------------------------------------------------------\r
  • Trap 1 (Post-increment on Push): Writing \`data[top++] = x\` when \`top = -1\`\r
    tries to write at \`data[-1]\` -> out-of-bounds memory corruption!\r
  • Trap 2 (Forgetting Underflow/Overflow checks): Popping when \`top == -1\`\r
    reads garbage; pushing when \`top == MAX_CAP - 1\` causes buffer overflow.\r
  • Trap 3 (Using Tail as Top in Linked List): Making \`tail\` the top forces\r
    Pop() to traverse O(N) nodes to update \`tail\` to the previous node.\r
  • Trap 4 (Memory Leak on Pop): Moving \`head = head->next\` without \`free(temp)\`\r
    leaks every popped node on the heap.\r
  • Trap 5 (Dangling Pop Value in Array): Note that \`top--\` does NOT erase\r
    the old integer from \`data[]\`; it simply marks that slot logically inactive.\r
\r
5. ARRAY vs LINKED LIST STACK: COMPARISON & COMPLEXITY TABLE\r
--------------------------------------------------------------------------------\r
  Operation / Metric | Fixed Array Stack         | Linked List Stack (head)\r
  -------------------+---------------------------+---------------------------\r
  Push               | O(1) worst-case           | O(1) worst-case\r
  Pop                | O(1) worst-case           | O(1) worst-case\r
  Peek / Top         | O(1)                      | O(1)\r
  isEmpty            | O(1) (top == -1)          | O(1) (head == NULL)\r
  Capacity Limit     | Fixed MAX_CAP (Overflow!) | Grows dynamically (heap)\r
  Per-Element Space  | 0 pointer overhead        | +1 pointer (\`next\`) / node\r
  Cache Locality     | High (contiguous RAM)     | Lower (scattered heap)\r
  Free on Pop needed?| No                        | Yes (\`free(temp)\`)\r
================================================================================\r
`,he=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
#define MAX_CAP 4\r
\r
/* ============================================================================\r
 * PART 1: FIXED-CAPACITY ARRAY STACK (top starts at -1)\r
 * ============================================================================ */\r
typedef struct {\r
    int data[MAX_CAP];\r
    int top;\r
} ArrayStack;\r
\r
void initArrayStack(ArrayStack *s) {\r
    s->top = -1;\r
}\r
\r
bool isArrayEmpty(const ArrayStack *s) {\r
    return s->top == -1;\r
}\r
\r
bool isArrayFull(const ArrayStack *s) {\r
    return s->top == MAX_CAP - 1;\r
}\r
\r
bool pushArray(ArrayStack *s, int value) {\r
    if (isArrayFull(s)) {\r
        printf("[ArrayStack] OVERFLOW! Cannot push %d (top == %d, MAX_CAP == %d).\\n",\r
               value, s->top, MAX_CAP);\r
        return false;\r
    }\r
    s->data[++(s->top)] = value;\r
    printf("[ArrayStack] PUSH %d -> top is now %d\\n", value, s->top);\r
    return true;\r
}\r
\r
bool popArray(ArrayStack *s, int *outValue) {\r
    if (isArrayEmpty(s)) {\r
        printf("[ArrayStack] UNDERFLOW! Cannot pop because top == -1.\\n");\r
        return false;\r
    }\r
    *outValue = s->data[(s->top)--];\r
    printf("[ArrayStack] POP %d -> top is now %d\\n", *outValue, s->top);\r
    return true;\r
}\r
\r
bool peekArray(const ArrayStack *s, int *outValue) {\r
    if (isArrayEmpty(s)) {\r
        printf("[ArrayStack] PEEK failed: stack is empty (top == -1).\\n");\r
        return false;\r
    }\r
    *outValue = s->data[s->top];\r
    return true;\r
}\r
\r
void printArrayStack(const ArrayStack *s) {\r
    printf("  ArrayStack [top=%d]: ", s->top);\r
    if (isArrayEmpty(s)) {\r
        printf("(empty)\\n");\r
        return;\r
    }\r
    for (int i = 0; i <= s->top; i++) {\r
        printf("[%d]%s", s->data[i], (i == s->top) ? " <-- TOP" : " ");\r
    }\r
    printf("\\n");\r
}\r
\r
/* ============================================================================\r
 * PART 2: DYNAMIC LINKED LIST STACK (head pointer acts as TOP)\r
 * ============================================================================ */\r
typedef struct StackNode {\r
    int data;\r
    struct StackNode *next;\r
} StackNode;\r
\r
typedef struct {\r
    StackNode *head;\r
    int size;\r
} LinkedStack;\r
\r
void initLinkedStack(LinkedStack *s) {\r
    s->head = NULL;\r
    s->size = 0;\r
}\r
\r
bool isLinkedEmpty(const LinkedStack *s) {\r
    return s->head == NULL;\r
}\r
\r
bool pushLinked(LinkedStack *s, int value) {\r
    StackNode *newNode = (StackNode *)malloc(sizeof(StackNode));\r
    if (newNode == NULL) {\r
        printf("[LinkedStack] OVERFLOW (Heap Exhausted)! malloc failed for %d.\\n", value);\r
        return false;\r
    }\r
    newNode->data = value;\r
    newNode->next = s->head; /* Connect new node to old top FIRST */\r
    s->head = newNode;       /* Then move head to the new top */\r
    s->size++;\r
    printf("[LinkedStack] PUSH %d -> head now points to [%d] (size=%d)\\n",\r
           value, s->head->data, s->size);\r
    return true;\r
}\r
\r
bool popLinked(LinkedStack *s, int *outValue) {\r
    if (isLinkedEmpty(s)) {\r
        printf("[LinkedStack] UNDERFLOW! Cannot pop because head == NULL.\\n");\r
        return false;\r
    }\r
    StackNode *temp = s->head;\r
    *outValue = temp->data;\r
    s->head = temp->next;\r
    free(temp);\r
    s->size--;\r
    printf("[LinkedStack] POP %d -> freed node, new head is %s (size=%d)\\n",\r
           *outValue, s->head ? "active" : "NULL", s->size);\r
    return true;\r
}\r
\r
bool peekLinked(const LinkedStack *s, int *outValue) {\r
    if (isLinkedEmpty(s)) {\r
        printf("[LinkedStack] PEEK failed: stack is empty (head == NULL).\\n");\r
        return false;\r
    }\r
    *outValue = s->head->data;\r
    return true;\r
}\r
\r
void printLinkedStack(const LinkedStack *s) {\r
    printf("  LinkedStack [size=%d]: head -> ", s->size);\r
    const StackNode *curr = s->head;\r
    while (curr != NULL) {\r
        printf("[%d] -> ", curr->data);\r
        curr = curr->next;\r
    }\r
    printf("NULL\\n");\r
}\r
\r
void freeLinkedStack(LinkedStack *s) {\r
    int dummy = 0;\r
    while (!isLinkedEmpty(s)) {\r
        popLinked(s, &dummy);\r
    }\r
}\r
\r
/* ============================================================================\r
 * MAIN DRIVER: Side-by-Side LIFO Demo, Overflow/Underflow Guards & Cleanup\r
 * ============================================================================ */\r
int main(void) {\r
    printf("=== STACK ADT DEMO: ARRAY (top = -1) vs LINKED LIST (head) ===\\n\\n");\r
\r
    ArrayStack arr;\r
    initArrayStack(&arr);\r
\r
    int popped = 0;\r
    int topVal = 0;\r
\r
    printf("--- 1. Fixed Array Stack (MAX_CAP = %d) ---\\n", MAX_CAP);\r
    popArray(&arr, &popped); /* Underflow guard check */\r
\r
    pushArray(&arr, 10);\r
    pushArray(&arr, 20);\r
    pushArray(&arr, 30);\r
    pushArray(&arr, 40);\r
    printArrayStack(&arr);\r
\r
    pushArray(&arr, 50); /* Overflow guard check */\r
\r
    if (peekArray(&arr, &topVal)) {\r
        printf("[ArrayStack] PEEK top value = %d (stack unchanged)\\n", topVal);\r
    }\r
\r
    popArray(&arr, &popped);\r
    popArray(&arr, &popped);\r
    printArrayStack(&arr);\r
\r
    printf("\\n--- 2. Dynamic Linked List Stack (No Fixed Cap) ---\\n");\r
    LinkedStack lst;\r
    initLinkedStack(&lst);\r
\r
    popLinked(&lst, &popped); /* Underflow guard check */\r
\r
    pushLinked(&lst, 10);\r
    pushLinked(&lst, 20);\r
    pushLinked(&lst, 30);\r
    pushLinked(&lst, 40);\r
    pushLinked(&lst, 50); /* Grows beyond MAX_CAP seamlessly */\r
    printLinkedStack(&lst);\r
\r
    if (peekLinked(&lst, &topVal)) {\r
        printf("[LinkedStack] PEEK top value = %d (head unchanged)\\n", topVal);\r
    }\r
\r
    popLinked(&lst, &popped);\r
    printLinkedStack(&lst);\r
\r
    printf("\\n--- 3. Clean Up All Heap Nodes ---\\n");\r
    freeLinkedStack(&lst);\r
    printLinkedStack(&lst);\r
\r
    return 0;\r
}\r
`,U=5,xe=[10,20,30,null,null],me=2,ue=[{id:3,val:30,addr:"0x1A30"},{id:2,val:20,addr:"0x1A18"},{id:1,val:10,addr:"0x1A00"}];function qe(x){return`0x${(6656+x*24).toString(16).toUpperCase()}`}function Ee(){const x=g.useRef([]),[a,s]=g.useState("compare"),[i,n]=g.useState(""),[l,h]=g.useState(4),[c,N]=g.useState(xe),[t,p]=g.useState(me),[b,C]=g.useState(null),[u,P]=g.useState(ue),[L,T]=g.useState(null),[w,$]=g.useState({op:"READY",val:"30",arrayTrace:"top = 2 -> data[2] = 30 (3 of 5 slots active)",linkedTrace:"head -> [30 | 0x1A18] -> [20 | 0x1A00] -> [10 | NULL]",message:"Both stacks currently hold [10, 20, 30] with 30 on top. Try Pushing until Array hits Overflow (5 items), or Popping down to Underflow!"});g.useEffect(()=>{const v=new IntersectionObserver(I=>{I.forEach(D=>{D.isIntersecting&&D.target.classList.add("is-visible")})},{threshold:.08});return x.current.forEach(I=>{I&&v.observe(I)}),()=>v.disconnect()},[]);const O=v=>{v&&!x.current.includes(v)&&x.current.push(v)},d=()=>{if(i.trim()!==""){const v=parseInt(i,10);if(!isNaN(v))return v}return Math.floor(Math.random()*89+10)},j=()=>{const v=d();n("");const I=a==="compare"||a==="array",D=a==="compare"||a==="linked";let M="Not active in Linked-only view",R="Not active in Array-only view",_=!1;if(I)if(t===U-1)_=!0,C("overflow"),M=`OVERFLOW GUARD! top (${t}) == MAX_CAP - 1 (${U-1}). Push(${v}) rejected.`;else{const o=t+1,f=[...c];f[o]=v,N(f),p(o),C("push"),M=`data[++top] = ${v}  // top moved ${t} -> ${o}`}if(D){const o=qe(l);h(E=>E+1);const f=u.length>0?u[0].addr:"NULL",S={id:Date.now()+Math.random(),val:v,addr:o};P(E=>[S,...E]),T("push"),R=`malloc(${o}) -> newNode->next = ${f}; head = ${o}`}let r="";a==="compare"?r=_?`Notice the contrast! Array Stack blocked ${v} (OVERFLOW at MAX_CAP=${U}), while Linked List Stack allocated a new heap node and pushed ${v} at head!`:`Pushed ${v} onto both stacks in O(1): Array incremented top to ${t+1}, Linked List prepended new head node.`:a==="array"?r=_?`Array Stack OVERFLOW! top == ${U-1}, so ${v} cannot be pushed without exceeding MAX_CAP.`:`Array Push(${v}): Pre-incremented top to ${t+1} and wrote data[${t+1}] = ${v}.`:r=`Linked Push(${v}): Allocated node on heap, linked newNode->next to old head, and updated head.`,$({op:_&&a==="array"?"OVERFLOW":"PUSH",val:String(v),arrayTrace:M,linkedTrace:R,message:r})},y=()=>{const v=a==="compare"||a==="array",I=a==="compare"||a==="linked";let D="Not active in Linked-only view",M="Not active in Array-only view",R=null,_=null,r=!1,o=!1;if(v)if(t===-1)r=!0,C("underflow"),D="UNDERFLOW GUARD! top == -1 (empty). Cannot pop.";else{R=c[t];const S=t-1;p(S),C("pop"),D=`val = data[top--] -> returned ${R}; top moved ${t} -> ${S} (slot becomes inactive)`}if(I)if(u.length===0)o=!0,T("underflow"),M="UNDERFLOW GUARD! head == NULL (empty). Cannot pop.";else{const S=u[0];_=S.val;const E=u.length>1?u[1].addr:"NULL";P(W=>W.slice(1)),T("pop"),M=`temp = head (${S.addr}); head = ${E}; free(temp); // popped ${_}`}let f="";a==="compare"?r&&o?f="UNDERFLOW on both stacks! top == -1 and head == NULL, so Pop is safely blocked.":r&&_!==null?f=`Array Stack hit UNDERFLOW (top == -1), while Linked List Stack popped ${_} and called free().`:f=`Popped in O(1): Array returned ${R} (top is now ${t-1}); Linked List unlinked & freed node ${_}.`:a==="array"?f=r?"Array Stack UNDERFLOW! top == -1 means zero active items.":`Array Pop() returned ${R}. Note how ${R} still lingers in data[${t}] until overwritten—only top moved down!`:f=o?"Linked List Stack UNDERFLOW! head == NULL means the stack is empty.":`Linked Pop() returned ${_}, advanced head to ${u.length>1?u[1].addr:"NULL"}, and freed the old head node.`,$({op:r&&a==="array"||o&&a==="linked"||r&&o?"UNDERFLOW":"POP",val:R!==null?String(R):_!==null?String(_):"—",arrayTrace:D,linkedTrace:M,message:f})},A=()=>{const v=a==="compare"||a==="array",I=a==="compare"||a==="linked";let D="Not active in Linked-only view",M="Not active in Array-only view",R="—";v&&(t===-1?(C("underflow"),D="PEEK GUARD: top == -1 (empty). Nothing to inspect."):(C("peek"),R=String(c[t]),D=`return data[top] -> ${c[t]} (top stays ${t})`)),I&&(u.length===0?(T("underflow"),M="PEEK GUARD: head == NULL (empty). Nothing to inspect."):(T("peek"),R=String(u[0].val),M=`return head->data -> ${u[0].val} (head stays ${u[0].addr})`)),$({op:"PEEK",val:R,arrayTrace:D,linkedTrace:M,message:R==="—"?"Peek blocked: stack is empty! Always guard Peek against empty state just like Pop.":`Peek read top value ${R} in O(1) without modifying top, head, or node count.`})},B=()=>{N(xe),p(me),C(null),P(ue),T(null),h(4),n(""),$({op:"RESET",val:"30",arrayTrace:"top = 2 -> data[0..2] = [10, 20, 30]",linkedTrace:"head -> [30] -> [20] -> [10] -> NULL",message:"Reset both stacks to [10, 20, 30] with 30 on top."})},z=()=>{N([null,null,null,null,null]),p(-1),C(null),P([]),T(null),$({op:"EMPTY",val:"—",arrayTrace:"top = -1 (all slots empty)",linkedTrace:"head = NULL (0 nodes allocated)",message:"Emptied both stacks (top = -1, head = NULL). Try clicking Pop or Peek to test Underflow guards!"})};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🥞"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 0"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Stack ADT Architecture: Array Implementation (top = -1) vs Dynamic Linked List"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Master the Last-In, First-Out (LIFO) discipline and compare contiguous fixed-capacity arrays against pointer-linked heap frames in C."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🍽️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Canteen Plate Dispenser Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English LIFO Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Only One Active End (LIFO)"}),e.jsxs("p",{className:"leading-relaxed",children:["Picture a spring-loaded plate stack in the canteen. You only ever place a plate on ",e.jsx("strong",{children:"top"})," (Push), lift the ",e.jsx("strong",{children:"top"})," plate (Pop), or glance at the ",e.jsx("strong",{children:"top"})," plate (Peek). The last plate placed in is always the first one taken out."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Array Stack: Fixed Rack + top Index"}),e.jsxs("p",{className:"leading-relaxed",children:["An array stack is a metal rack with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"MAX_CAP"})," numbered slots (",e.jsx("code",{className:"font-mono",children:"0 .. MAX_CAP-1"}),"). An integer ",e.jsx("code",{className:"text-amber-300 font-mono",children:"top = -1"})," tracks the highest occupied slot. Fast and compact, but hit slot ",e.jsx("code",{className:"font-mono",children:"MAX_CAP - 1"})," and you trigger ",e.jsx("strong",{children:"Overflow"}),"!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Linked Stack: head Is Always Top"}),e.jsxs("p",{className:"leading-relaxed",children:["A linked list stack allocates each item dynamically with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"malloc()"})," and hooks it onto ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"head"}),". Why ",e.jsx("code",{className:"font-mono",children:"head"})," and not ",e.jsx("code",{className:"font-mono",children:"tail"}),"? Because adding and removing at ",e.jsx("code",{className:"font-mono",children:"head"})," takes ",e.jsx("strong",{children:"O(1)"})," time!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Sir, why do we start ',e.jsx("code",{className:"text-amber-300 font-mono",children:"top"})," at ",e.jsx("code",{className:"font-mono",children:"-1"})," instead of ",e.jsx("code",{className:"font-mono",children:"0"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Because in C, index ',e.jsx("code",{className:"font-mono",children:"0"})," is already a valid slot! If ",e.jsx("code",{className:"font-mono",children:"top = 0"})," meant empty, you wouldn't know whether slot ",e.jsx("code",{className:"font-mono",children:"0"})," holds real data or nothing. With ",e.jsx("code",{className:"font-mono",children:"top = -1"}),", ",e.jsx("code",{className:"font-mono",children:"top"})," always equals the exact index of the top element, and ",e.jsx("code",{className:"font-mono",children:"top + 1"}),' is the exact count!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Debangshu:"})," ",e.jsx("em",{children:'"And Sir, in the Linked List version, what if I push at the tail like a normal list?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Think about ',e.jsx("code",{className:"font-mono",children:"Pop()"}),"! Removing the tail of a singly linked list forces you to walk ",e.jsx("code",{className:"text-rose-300 font-mono",children:"O(N)"})," nodes just to find the second-to-last node. Making ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"head"})," the top keeps both Push and Pop strictly ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"}),'."']})]})]})]})]})}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Stack ADT (LIFO) Side-by-Side Playground"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Switch views or run both architectures together to watch ",e.jsx("code",{className:"text-amber-300 font-mono",children:"top = -1"}),", Overflow/Underflow guards, and live ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"head"})," stack frames."]})]}),e.jsxs("div",{className:"inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>s("compare"),className:`px-3 py-1.5 rounded-lg transition ${a==="compare"?"bg-cyan-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Side-by-Side"}),e.jsx("button",{onClick:()=>s("array"),className:`px-3 py-1.5 rounded-lg transition ${a==="array"?"bg-sky-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Array (top=-1)"}),e.jsx("button",{onClick:()=>s("linked"),className:`px-3 py-1.5 rounded-lg transition ${a==="linked"?"bg-emerald-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Linked List (head)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("input",{type:"number",value:i,onChange:v=>n(v.target.value),onKeyDown:v=>{v.key==="Enter"&&j()},placeholder:"Val (auto)",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsx("button",{onClick:j,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/50",children:"⬆ Push O(1)"}),e.jsx("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-rose-500/90 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⬇ Pop O(1)"}),e.jsx("button",{onClick:A,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"👁 Peek Top"}),e.jsx("button",{onClick:z,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs sm:text-sm font-semibold transition",children:"Empty Stack"}),e.jsx("button",{onClick:B,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs sm:text-sm transition",children:"Reset"})]}),e.jsxs("div",{className:`grid gap-6 ${a==="compare"?"grid-cols-1 lg:grid-cols-2":"grid-cols-1"}`,children:[(a==="compare"||a==="array")&&e.jsxs("div",{className:`rounded-2xl border p-5 bg-slate-950/90 space-y-4 transition-colors ${b==="overflow"||b==="underflow"?"border-rose-500/70 shadow-lg shadow-rose-950/40":b==="peek"?"border-amber-400/70":"border-sky-500/30"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-bold text-sky-300 font-mono",children:["1. Fixed Array Stack (MAX_CAP = ",U,")"]}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Contiguous slots ",e.jsxs("code",{className:"font-mono text-slate-300",children:["data[0..",U-1,"]"]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-lg border ${t===-1?"bg-rose-950/60 border-rose-500/50 text-rose-300":t===U-1?"bg-amber-950/60 border-amber-500/50 text-amber-300":"bg-slate-900 border-slate-700 text-sky-300"}`,children:["top = ",e.jsx("strong",{children:t})]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300",children:["count = ",e.jsx("strong",{children:t+1}),"/",U]})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-[11px] font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-md border ${t===-1?"bg-rose-500/20 border-rose-400 text-rose-300 font-bold":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["isEmpty (top == -1): ",t===-1?"TRUE":"FALSE"]}),e.jsxs("span",{className:`px-2.5 py-1 rounded-md border ${t===U-1?"bg-amber-500/20 border-amber-400 text-amber-300 font-bold":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["isFull (top == ",U-1,"): ",t===U-1?"TRUE":"FALSE"]})]}),e.jsxs("div",{className:"space-y-2 pt-1",children:[Array.from({length:U},(v,I)=>U-1-I).map(v=>{const I=v<=t,D=v===t,M=c[v],R=!I&&M!==null;return e.jsxs("div",{className:`flex items-center justify-between px-3.5 py-2.5 rounded-xl border font-mono transition-all duration-200 ${D?b==="peek"?"bg-amber-950/50 border-amber-400 shadow-md shadow-amber-950/50":"bg-sky-950/60 border-sky-400 shadow-md shadow-sky-950/50":I?"bg-slate-900 border-slate-700 text-slate-100":"bg-slate-950/60 border-slate-800/80 border-dashed text-slate-600"}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400",children:["data[",v,"]"]}),e.jsx("span",{className:"text-sm font-bold",children:I?e.jsx("span",{className:"text-white",children:M}):R?e.jsxs("span",{className:"text-slate-500 line-through",title:"Stale value left in RAM after top--",children:[M," ",e.jsx("span",{className:"no-underline text-[10px] font-normal",children:"(stale)"})]}):e.jsx("span",{className:"text-slate-600 text-xs",children:"[ empty ]"})})]}),e.jsx("div",{children:D&&e.jsxs("span",{className:`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${b==="peek"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-sky-500/20 border-sky-400 text-sky-300"}`,children:["← TOP ",b==="peek"?"(PEEK)":""]})})]},v)}),e.jsxs("div",{className:`flex items-center justify-between px-3.5 py-2 rounded-xl border font-mono text-xs ${t===-1?"bg-rose-950/40 border-rose-500/60 text-rose-300 font-bold":"bg-slate-900/40 border-slate-800/60 text-slate-600"}`,children:[e.jsx("span",{children:"index [-1] (empty sentinel)"}),t===-1&&e.jsx("span",{children:"← TOP (UNDERFLOW GUARD)"})]})]})]}),(a==="compare"||a==="linked")&&e.jsxs("div",{className:`rounded-2xl border p-5 bg-slate-950/90 space-y-4 transition-colors ${L==="underflow"?"border-rose-500/70 shadow-lg shadow-rose-950/40":L==="peek"?"border-amber-400/70":"border-emerald-500/30"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-emerald-300 font-mono",children:"2. Linked List Stack (head Pointer)"}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Dynamic heap nodes (",e.jsx("code",{className:"font-mono text-slate-300",children:"malloc"})," / ",e.jsx("code",{className:"font-mono text-slate-300",children:"free"}),")"]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-lg border ${u.length===0?"bg-rose-950/60 border-rose-500/50 text-rose-300":"bg-slate-900 border-slate-700 text-emerald-300"}`,children:["head = ",e.jsx("strong",{children:u.length>0?u[0].addr:"NULL"})]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300",children:["size = ",e.jsx("strong",{children:u.length})," (∞)"]})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-[11px] font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-md border ${u.length===0?"bg-rose-500/20 border-rose-400 text-rose-300 font-bold":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["isEmpty (head == NULL): ",u.length===0?"TRUE":"FALSE"]}),e.jsx("span",{className:"px-2.5 py-1 rounded-md border bg-emerald-950/40 border-emerald-700/50 text-emerald-300",children:"Fixed Cap: NONE (grows on heap)"})]}),e.jsxs("div",{className:"space-y-2 pt-1 max-h-[340px] overflow-y-auto pr-1",children:[u.length===0?e.jsx("div",{className:"p-6 rounded-xl border border-dashed border-rose-500/50 bg-rose-950/20 text-center font-mono text-xs text-rose-300",children:"head → NULL (0 heap frames allocated; Pop triggers Underflow)"}):u.map((v,I)=>{const D=I===0,M=I+1<u.length?u[I+1].addr:"NULL";return e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:`flex items-center justify-between px-3.5 py-2.5 rounded-xl border font-mono transition-all duration-200 ${D?L==="peek"?"bg-amber-950/50 border-amber-400 shadow-md shadow-amber-950/50":"bg-emerald-950/50 border-emerald-400 shadow-md shadow-emerald-950/50":"bg-slate-900 border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-[11px] px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400",children:["@",v.addr]}),e.jsxs("span",{className:"text-sm font-bold text-white",children:["data: ",v.val]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-[11px] text-sky-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800",children:["next → ",M]}),D&&e.jsxs("span",{className:`text-[11px] font-bold px-2 py-0.5 rounded-full border ${L==="peek"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-emerald-500/20 border-emerald-400 text-emerald-300"}`,children:["HEAD ",L==="peek"?"(PEEK)":""]})]})]}),I<u.length-1&&e.jsx("div",{className:"text-center text-emerald-500 text-xs font-mono leading-none",children:"↓"})]},v.id)}),u.length>0&&e.jsx("div",{className:"text-center pt-1",children:e.jsx("span",{className:"inline-block px-3 py-1 rounded-lg bg-slate-900 border border-rose-500/40 text-rose-400 font-mono text-[11px] font-bold",children:"↓ NULL (Stack Bottom)"})})]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 font-mono text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold",children:["FRAME: ",w.op]}),e.jsxs("span",{className:"text-slate-400",children:["Active Value: ",e.jsx("strong",{className:"text-white",children:w.val})]})]}),e.jsx("span",{className:"text-slate-500",children:"All operations run in O(1)"})]}),(a==="compare"||a==="array")&&e.jsxs("div",{className:"text-sky-300",children:[e.jsx("span",{className:"text-slate-500",children:"Array C Trace: "}),w.arrayTrace]}),(a==="compare"||a==="linked")&&e.jsxs("div",{className:"text-emerald-300",children:[e.jsx("span",{className:"text-slate-500",children:"Linked C Trace: "}),w.linkedTrace]}),e.jsxs("div",{className:"pt-1 text-cyan-200 flex items-start gap-2",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:w.message})]})]})]})}),e.jsxs("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Beginner Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"1️⃣ Fixed Array Stack (top = -1)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Start ",e.jsx("code",{className:"font-mono text-amber-300",children:"top = -1"}),". On Push, increment ",e.jsx("strong",{children:"before"})," writing (",e.jsx("code",{className:"font-mono text-sky-300",children:"++top"}),"). On Pop, read ",e.jsx("strong",{children:"before"})," decrementing (",e.jsx("code",{className:"font-mono text-rose-300",children:"top--"}),")."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("div",{children:"if (s->top == MAX_CAP - 1) return false; // Overflow"}),e.jsx("div",{children:"s->data[++(s->top)] = value;"}),e.jsx("div",{children:"if (s->top == -1) return false; // Underflow"}),e.jsx("div",{children:"*out = s->data[(s->top)--];"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"2️⃣ Linked List Stack (head = TOP)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Treat ",e.jsx("code",{className:"font-mono text-emerald-300",children:"head"})," as the top so both Push and Pop touch only the first node in ",e.jsx("strong",{children:"O(1)"}),". Always save ",e.jsx("code",{className:"font-mono",children:"temp = head"})," and call ",e.jsx("code",{className:"font-mono text-rose-300",children:"free(temp)"})," on Pop!"]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"newNode->next = s->head; s->head = newNode; // Push"}),e.jsx("div",{children:"Node *temp = s->head;"}),e.jsx("div",{children:"s->head = temp->next; free(temp); // Pop"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Architectural Trade-Offs"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Cache Locality:"})," Array slots sit side by side in RAM, beating scattered heap nodes in tight loops."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Memory Waste vs Overhead:"})," Empty array slots waste unused capacity upfront; linked nodes pay an extra ",e.jsx("code",{className:"font-mono text-cyan-300",children:"next"})," pointer (8 bytes on 64-bit) per item."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Growth Ceiling:"})," Arrays hit hard Overflow at ",e.jsx("code",{className:"font-mono",children:"MAX_CAP"}),"; linked lists grow until OS heap runs out."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Common Beginner Traps"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Post-increment on Push:"})," Writing ",e.jsx("code",{className:"font-mono text-rose-300",children:"data[top++]"})," when ",e.jsx("code",{className:"font-mono",children:"top = -1"})," writes into ",e.jsx("code",{className:"font-mono",children:"data[-1]"}),"!"]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Checking ",e.jsx("code",{className:"font-mono",children:"top <= 0"})," for empty:"]})," Index ",e.jsx("code",{className:"font-mono",children:"0"})," holds a valid bottom element—only ",e.jsx("code",{className:"font-mono",children:"top == -1"})," is empty."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting ",e.jsx("code",{className:"font-mono",children:"free(temp)"}),":"]})," Moving ",e.jsx("code",{className:"font-mono",children:"head = head->next"})," without freeing leaks heap memory on every Pop."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300 mb-4",children:"Complexity & Memory Summary"}),e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation / Property"}),e.jsx("th",{className:"py-2 px-4 text-sky-300",children:"Array Stack (top = -1)"}),e.jsx("th",{className:"py-2 pl-4 text-emerald-300",children:"Linked List Stack (head)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Push / Pop / Peek"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1) worst-case"}),e.jsx("td",{className:"py-2.5 pl-4 text-emerald-400",children:"O(1) worst-case"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"isEmpty Guard"}),e.jsx("td",{className:"py-2.5 px-4",children:"top == -1"}),e.jsx("td",{className:"py-2.5 pl-4",children:"head == NULL"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Overflow Condition"}),e.jsx("td",{className:"py-2.5 px-4 text-amber-300",children:"top == MAX_CAP - 1"}),e.jsx("td",{className:"py-2.5 pl-4",children:"malloc() == NULL (heap full)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Space Overhead"}),e.jsx("td",{className:"py-2.5 px-4",children:"Fixed MAX_CAP upfront; 0 ptr/item"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Dynamic; +1 next ptr per node"})]})]})]})]})]}),e.jsxs("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(ee,{code:he,initialCode:he,title:"stack_adt_demo.c"})]}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:Ae})}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:Se,title:"DSA Topic Note: Stack ADT Architecture — Array (top = -1) vs Dynamic Linked List"})}),e.jsx("section",{ref:O,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{})})]})]})}const Ke=Object.freeze(Object.defineProperty({__proto__:null,default:Ee},Symbol.toStringTag,{value:"Module"})),Oe=[{id:1,question:"Who invented the Shunting-Yard algorithm for converting Infix expressions to Postfix?",options:["Edsger W. Dijkstra","Donald Knuth","Dennis Ritchie","Alan Turing"],answer:"Edsger W. Dijkstra",explanation:"Edsger W. Dijkstra named the Shunting-Yard algorithm after railway shunting yards where train cars are temporarily parked on a siding track (the operator stack)."},{id:2,question:"What is the Postfix (Reverse Polish Notation) form of '(A + B) * C - D'?",options:["A B + C * D -","A B C * + D -","A B + C D - *","A + B * C - D"],answer:"A B + C * D -",explanation:"Parentheses force A + B first (A B +), then multiply by C (A B + C *), and finally subtract D (A B + C * D -)."},{id:3,question:"Why do compilers and stack-based virtual machines prefer Postfix over Infix?",options:["Postfix removes all parentheses and precedence ambiguity in a single left-to-right scan","Postfix always uses fewer characters than Infix even without parentheses","Postfix requires no stack during evaluation","Postfix prevents integer overflow automatically"],answer:"Postfix removes all parentheses and precedence ambiguity in a single left-to-right scan",explanation:"In Postfix, operator order is encoded directly by position, so evaluation needs only one value stack and no precedence checks or parentheses."},{id:4,question:"In the Shunting-Yard algorithm, what happens immediately when an operand (like 'A' or '42') is read?",options:["It is appended directly to the Postfix output","It is pushed onto the operator stack","It is discarded until a closing parenthesis arrives","It swaps places with the previous operator"],answer:"It is appended directly to the Postfix output",explanation:"Relative order of operands never changes between Infix and Postfix, so operands pass straight through to the output."},{id:5,question:"What is the value of the Postfix expression '3 4 + 2 * 5 -'?",options:["9","6","19","2"],answer:"9",explanation:"3 + 4 = 7, then 7 * 2 = 14, then 14 - 5 = 9. This matches the Infix expression '(3 + 4) * 2 - 5'."},{id:6,question:"Which Postfix expression corresponds to 'A ^ B ^ C' given that '^' is right-associative?",options:["A B C ^ ^","A B ^ C ^","A ^ B C ^","C B A ^ ^"],answer:"A B C ^ ^",explanation:"Because '^' is right-associative, A ^ B ^ C means A ^ (B ^ C). When the second '^' arrives, we do NOT pop the first '^', producing 'A B C ^ ^'."},{id:7,question:"During Postfix evaluation of '10 3 -', which operand is popped FIRST from the value stack?",options:["3 (the right-hand operand)","10 (the left-hand operand)","'-' (the operator)","Both are popped simultaneously in C"],answer:"3 (the right-hand operand)",explanation:"10 was pushed first, then 3 on top. Because a stack is LIFO, the first pop returns 3 (right operand) and the second pop returns 10 (left operand), computing 10 - 3 = 7."},{id:8,question:"In Shunting-Yard, when a right parenthesis ')' is encountered, what happens to the matching '(' on the stack?",options:["Operators are popped to output until '(' is reached, then '(' is popped and discarded","'(' is appended to the Postfix output string","Both '(' and ')' are pushed onto the stack together","The entire output buffer is reversed"],answer:"Operators are popped to output until '(' is reached, then '(' is popped and discarded",explanation:"Parentheses never appear in Postfix notation. '(' only acts as a barrier on the operator stack until ')' clears the sub-expression."},{id:9,question:"When an operator 'op' arrives and the stack top is '+' (same precedence as '-'), what does Shunting-Yard do for 'A + B - C'?",options:["Pop '+' to output first, then push '-' onto the stack","Push '-' directly on top of '+' without popping","Discard '+' because '-' arrived later","Pop both '+' and '-' immediately"],answer:"Pop '+' to output first, then push '-' onto the stack",explanation:"'+' and '-' are left-associative with equal precedence, so the earlier '+' must finish before '-' starts, giving 'A B + C -'."},{id:10,question:"What is the Postfix form of 'A + B * C - D / E'?",options:["A B C * + D E / -","A B + C * D - E /","A B C * D E / + -","A B + C D - * E /"],answer:"A B C * + D E / -",explanation:"B * C and D / E have higher precedence than + and -. '+' is popped before '-' arrives, yielding 'A B C * + D E / -'."},{id:11,question:"What is the Prefix (Polish) form of '(A + B) * (C - D)'?",options:["* + A B - C D","+ A B * - C D","* + A B C - D","- * + A B C D"],answer:"* + A B - C D",explanation:"Top-level operator is '*', its left child is '+ A B', and its right child is '- C D', producing '* + A B - C D'."},{id:12,question:"Which 4-step trick converts an Infix expression to Prefix using Shunting-Yard?",options:["Reverse infix, swap '(' and ')', run modified Shunting-Yard, then reverse the result","Run Shunting-Yard normally, then swap all operands with operators","Reverse infix, run normal Shunting-Yard without swapping brackets, stop","Push operands onto the stack and operators to the output"],answer:"Reverse infix, swap '(' and ')', run modified Shunting-Yard, then reverse the result",explanation:"Reversing flips '(' and ')' roles and reverses evaluation order; flipping the associativity check for equal-precedence operators and reversing the result yields valid Prefix."},{id:13,question:"What is the asymptotic time complexity of converting an N-token Infix expression to Postfix using Shunting-Yard?",options:["O(N)","O(N log N)","O(N^2)","O(2^N)"],answer:"O(N)",explanation:"Although there is an inner while loop, every operator and parenthesis is pushed onto the stack at most once and popped at most once, giving amortized O(N) time."},{id:14,question:"Evaluate the Postfix expression: '5 1 2 + 4 * + 3 -'",options:["14","21","11","27"],answer:"14",explanation:"1 + 2 = 3; 3 * 4 = 12; 5 + 12 = 17; 17 - 3 = 14."},{id:15,question:"In the C implementation of Shunting-Yard, what bug occurs if you convert '12 + 3' into '123+' without spaces?",options:["The Postfix evaluator cannot tell whether '123' is one number or '12' and '3'","The C compiler refuses to compile strings containing digits","The '+' operator gets evaluated before '12'","The stack overflows immediately"],answer:"The Postfix evaluator cannot tell whether '123' is one number or '12' and '3'",explanation:"Multi-digit numbers require token delimiters (such as spaces) in Postfix output so '12 3 +' stays distinct from '123 +'."},{id:16,question:"How do you detect mismatched parentheses such as '(A + B' or 'A + B)' in Shunting-Yard?",options:["For ')', stack empties without finding '('; at end of input, '(' still remains on stack","The output length becomes odd","Two operands appear consecutively in the output","The precedence function returns 1"],answer:"For ')', stack empties without finding '('; at end of input, '(' still remains on stack",explanation:"An unmatched ')' causes the pop loop to hit an empty stack without seeing '(', while an unclosed '(' remains on the stack during final flushing."},{id:17,question:"What is the maximum number of operators simultaneously on the stack while converting 'A + B * C ^ D'?",options:["3","1","2","4"],answer:"3",explanation:"Precedence strictly increases (+ is 1, * is 2, ^ is 3), so '+', '*', and '^' all stay stacked together until the end of the expression."},{id:18,question:"What does the Prefix expression '- * + 3 4 2 5' evaluate to?",options:["9","19","-9","11"],answer:"9",explanation:"Scanning right-to-left: + 3 4 = 7, * 7 2 = 14, - 14 5 = 9."},{id:19,question:"When evaluating a Prefix expression with a single stack, in which direction should you scan tokens?",options:["Right to Left (and first pop is the LEFT operand)","Left to Right (and first pop is the RIGHT operand)","Inside out starting from the middle token","Operators first, then operands"],answer:"Right to Left (and first pop is the LEFT operand)",explanation:"Prefix puts operators before operands; scanning Right to Left pushes operands first and pops leftOp before rightOp when an operator arrives."},{id:20,question:"What happens if an operator '+' arrives when the stack top is '('?",options:["'+' is pushed onto the stack on top of '(' without popping '('","'(' is popped and discarded immediately","'+' is sent directly to the Postfix output","'(' has higher precedence than '+' so it gets popped to output"],answer:"'+' is pushed onto the stack on top of '(' without popping '('",explanation:"'(' acts as a protected floor on the stack; operators inside parentheses wait above '(' until the matching ')' arrives."},{id:21,question:"Which value does '2 3 2 ^ ^' evaluate to?",options:["512","64","12","81"],answer:"512",explanation:"Pop 2 and 3 -> 3 ^ 2 = 9. Then pop 9 and 2 -> 2 ^ 9 = 512. This matches right-associative 2 ^ (3 ^ 2)."},{id:22,question:"Which statement correctly compares Postfix and Prefix expressions?",options:["Both eliminate parentheses, but Postfix places operators after operands while Prefix places operators before operands","Postfix needs parentheses while Prefix does not","Prefix is always O(N^2) to evaluate while Postfix is O(N)","Postfix only works for addition and subtraction"],answer:"Both eliminate parentheses, but Postfix places operators after operands while Prefix places operators before operands",explanation:"Postfix (post-order traversal of the expression tree) puts operators last; Prefix (pre-order traversal) puts operators first. Neither uses parentheses."},{id:23,question:"What is the Postfix form of '((A))'?",options:["A","(A)","A ()","Empty string"],answer:"A",explanation:"Both pairs of '(' are pushed and then discarded when matching ')' tokens arrive, leaving only the operand 'A'."},{id:24,question:"If a Postfix expression has K binary operators (all valid), how many operands must it contain?",options:["K + 1","K - 1","2 * K","K"],answer:"K + 1",explanation:"Each binary operator consumes 2 values and pushes 1 result (net stack change of -1). Starting from 0 and ending with 1 final answer requires K + 1 operands."},{id:25,question:"In the expression '(8 / 2) * (5 - 1)', what is the Postfix string and final evaluated result?",options:["Postfix: '8 2 / 5 1 - *', Result: 16","Postfix: '8 2 5 1 - * /', Result: 1","Postfix: '8 2 / 5 - 1 *', Result: -1","Postfix: '8 2 * 5 1 - /', Result: 4"],answer:"Postfix: '8 2 / 5 1 - *', Result: 16",explanation:"8 / 2 = 4 and 5 - 1 = 4, then 4 * 4 = 16. The Postfix tokens are '8 2 / 5 1 - *'."}],Ce=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: 001_003 - Stacks, Queues & Priority Buffers\r
Topic 1: Expression Parsing Engine (Infix, Postfix, Prefix & Shunting-Yard)\r
Mentor: Sukanta Hui (Barrackpore Lab, West Bengal)\r
================================================================================\r
\r
1. WHY DO COMPUTERS HATE INFIX EXPRESSIONS?\r
--------------------------------------------------------------------------------\r
Humans write INFIX: (3 + 4) * 2 - 5\r
To evaluate this, your eyes jump around for parentheses and PEMDAS/BODMAS rules.\r
A CPU or compiler prefers a single left-to-right scan with ZERO parentheses\r
and ZERO ambiguity:\r
\r
  - INFIX   (Operator between operands) : (A + B) * C - D\r
  - POSTFIX (Reverse Polish / RPN)       : A B + C * D -\r
  - PREFIX  (Polish Notation)            : - * + A B C D\r
\r
Notice that BOTH Postfix and Prefix need NO parentheses and NO precedence table\r
at evaluation time! That is why compilers, JVM bytecode, and PostScript use\r
Postfix stack machines.\r
\r
2. THE RAILWAY SHUNTING-YARD MENTAL MODEL (EDSGER DIJKSTRA)\r
--------------------------------------------------------------------------------\r
Imagine a train track shaped like a 'T':\r
  - Main Track (Right -> Left): Operands (A, B, 3, 4) roll straight through\r
    to the Output Track without stopping!\r
  - Siding Track (Operator Stack): Operators (+, -, *, /, ^) and '(' wait on\r
    the dead-end siding until a lower-or-equal priority operator arrives.\r
\r
3. OPERATOR PRECEDENCE & ASSOCIATIVITY TABLE\r
--------------------------------------------------------------------------------\r
  Level 3 (Highest) :  ^        (Right-to-Left associative! 2^3^2 = 2^(3^2) = 512)\r
  Level 2           :  *  /  %  (Left-to-Right associative)\r
  Level 1 (Lowest)  :  +  -     (Left-to-Right associative)\r
\r
4. STEP-BY-STEP SHUNTING-YARD ALGORITHM (INFIX -> POSTFIX)\r
--------------------------------------------------------------------------------\r
Initialize an empty Operator Stack S and empty Output list Q.\r
Scan each token T from Left to Right:\r
\r
  Rule 1 (Operand: A, B, 42):\r
      Append T directly to Output Q.\r
\r
  Rule 2 (Left Parenthesis '('):\r
      Push '(' onto Operator Stack S. (Acts as a temporary wall!)\r
\r
  Rule 3 (Right Parenthesis ')'):\r
      Pop operators from S and append to Q UNTIL '(' is at top of S.\r
      Pop and discard '(' (do NOT put parentheses in Postfix!).\r
\r
  Rule 4 (Operator op):\r
      While S is non-empty AND top(S) != '(' AND:\r
        [ prec(top(S)) > prec(op) ]\r
        OR\r
        [ prec(top(S)) == prec(op) AND op is LEFT-associative (+, -, *, /) ]\r
      DO: Pop top(S) and append to Q.\r
      Finally, push op onto S.\r
\r
  Rule 5 (End of Input):\r
      Pop all remaining operators from S and append to Q.\r
\r
5. WORKED TRACE: (A + B) * C - D\r
--------------------------------------------------------------------------------\r
  Token | Action                        | Op Stack | Postfix Output\r
  ------+-------------------------------+----------+----------------\r
    (   | Push '('                      | (        |\r
    A   | Operand -> Output             | (        | A\r
    +   | Push '+' (top is '(')         | ( +      | A\r
    B   | Operand -> Output             | ( +      | A B\r
    )   | Pop until '(' & discard '('   | [empty]  | A B +\r
    *   | Stack empty -> Push '*'       | *        | A B +\r
    C   | Operand -> Output             | *        | A B + C\r
    -   | '*' (prec 2) >= '-' (prec 1)  | -        | A B + C *\r
        | -> Pop '*', then Push '-'     |          |\r
    D   | Operand -> Output             | -        | A B + C * D\r
   END  | Flush remaining stack         | [empty]  | A B + C * D -\r
\r
6. INFIX -> PREFIX (THE 4-STEP REVERSAL TRICK)\r
--------------------------------------------------------------------------------\r
Instead of writing a separate parser, reuse Shunting-Yard:\r
  Step 1: Reverse the infix expression string.\r
  Step 2: Swap every '(' with ')' and every ')' with '('.\r
  Step 3: Run modified Shunting-Yard (pop when prec(top) > prec(op), or\r
          prec(top) == prec(op) ONLY if op is '^' to preserve associativity).\r
  Step 4: Reverse the resulting string to get the final Prefix expression!\r
\r
  Example: (A + B) * C\r
    1. Reverse         : C * ) B + A (\r
    2. Swap brackets   : C * ( B + A )\r
    3. Modified Postfix: C B A + *\r
    4. Reverse result  : * + A B C\r
\r
7. POSTFIX EVALUATION ALGORITHM (SINGLE STACK)\r
--------------------------------------------------------------------------------\r
Initialize an empty Value Stack V. Scan Postfix tokens Left to Right:\r
  - If token is a number: push(V, number)\r
  - If token is an operator op:\r
      right = pop(V)    <-- FIRST pop is the RIGHT operand!\r
      left  = pop(V)    <-- SECOND pop is the LEFT operand!\r
      push(V, left op right)\r
  - At end of expression, pop(V) is the final answer.\r
\r
  CRITICAL TRAP: Subtraction & Division are NOT commutative!\r
  For "10 3 -": first pop is 3 (right), second pop is 10 (left) -> 10 - 3 = 7.\r
  Swapping them gives 3 - 10 = -7 (WRONG!).\r
\r
  Worked Trace for (3 + 4) * 2 - 5  =>  Postfix: 3 4 + 2 * 5 -\r
    Token 3 -> Push 3              | Stack: [3]\r
    Token 4 -> Push 4              | Stack: [3, 4]\r
    Token + -> Pop 4,3 -> 3+4 = 7  | Stack: [7]\r
    Token 2 -> Push 2              | Stack: [7, 2]\r
    Token * -> Pop 2,7 -> 7*2 = 14 | Stack: [14]\r
    Token 5 -> Push 5              | Stack: [14, 5]\r
    Token - -> Pop 5,14 -> 14-5=9  | Stack: [9]  ==> Answer: 9\r
\r
8. CORNER CASES & BEGINNER TRAPS\r
--------------------------------------------------------------------------------\r
  1. Right-associativity of '^':\r
     In A^B^C, when the second '^' arrives, top of stack is '^'. Because '^'\r
     is RIGHT-associative, do NOT pop the first '^'! Result must be A B C ^ ^.\r
  2. Multi-digit numbers in C:\r
     Do not read digit-by-digit blindly without delimiters! "12+3" must become\r
     "12 3 +" (space-separated), NOT "123+" (which looks like 123!).\r
  3. Mismatched parentheses:\r
     If ')' arrives and stack empties without seeing '(', or '(' remains at\r
     the end after flushing, the input expression has unbalanced brackets.\r
\r
9. TIME & SPACE COMPLEXITY SUMMARY\r
--------------------------------------------------------------------------------\r
  Operation                     | Time Complexity | Auxiliary Space\r
  ------------------------------+-----------------+----------------\r
  Infix -> Postfix (Shunting)   | O(N)            | O(N) (Op stack)\r
  Infix -> Prefix               | O(N)            | O(N)\r
  Postfix Evaluation            | O(N)            | O(N) (Val stack)\r
  Prefix Evaluation (Right->Left| O(N)            | O(N) (Val stack)\r
\r
  Why O(N) despite the inner while loop?\r
  Every operator is pushed onto the stack AT MOST ONCE and popped AT MOST ONCE!\r
  By amortized analysis, total stack operations <= 2N -> O(N) linear time.\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,fe=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <ctype.h>\r
#include <string.h>\r
\r
#define MAX_EXPR 256\r
\r
/* Character stack for operators and parentheses */\r
typedef struct {\r
    char data[MAX_EXPR];\r
    int top;\r
} CharStack;\r
\r
/* Value stack for postfix expression evaluation */\r
typedef struct {\r
    long data[MAX_EXPR];\r
    int top;\r
} NumStack;\r
\r
static void initCharStack(CharStack *s) { s->top = -1; }\r
static int isCharEmpty(const CharStack *s) { return s->top == -1; }\r
\r
static void pushChar(CharStack *s, char c) {\r
    if (s->top < MAX_EXPR - 1) {\r
        s->data[++(s->top)] = c;\r
    }\r
}\r
\r
static char popChar(CharStack *s) {\r
    return isCharEmpty(s) ? '\\0' : s->data[(s->top)--];\r
}\r
\r
static char peekChar(const CharStack *s) {\r
    return isCharEmpty(s) ? '\\0' : s->data[s->top];\r
}\r
\r
static void initNumStack(NumStack *s) { s->top = -1; }\r
static int isNumEmpty(const NumStack *s) { return s->top == -1; }\r
\r
static void pushNum(NumStack *s, long val) {\r
    if (s->top < MAX_EXPR - 1) {\r
        s->data[++(s->top)] = val;\r
    }\r
}\r
\r
static long popNum(NumStack *s) {\r
    return isNumEmpty(s) ? 0 : s->data[(s->top)--];\r
}\r
\r
static int isOperator(char ch) {\r
    return ch == '+' || ch == '-' || ch == '*' || ch == '/' || ch == '^';\r
}\r
\r
static int precedence(char op) {\r
    if (op == '+' || op == '-') return 1;\r
    if (op == '*' || op == '/') return 2;\r
    if (op == '^') return 3;\r
    return 0;\r
}\r
\r
static int isRightAssociative(char op) {\r
    return op == '^';\r
}\r
\r
static long intPow(long base, long exp) {\r
    long res = 1;\r
    for (long i = 0; i < exp; i++) {\r
        res *= base;\r
    }\r
    return res;\r
}\r
\r
/*\r
 * Shunting-Yard Algorithm: Infix -> Space-separated Postfix\r
 * Supports single-letter variables, multi-digit integers, and ^ right-associativity.\r
 */\r
void infixToPostfix(const char *infix, char *postfix) {\r
    CharStack ops;\r
    initCharStack(&ops);\r
    int k = 0;\r
    int len = (int)strlen(infix);\r
\r
    for (int i = 0; i < len; i++) {\r
        char ch = infix[i];\r
        if (isspace((unsigned char)ch)) {\r
            continue;\r
        }\r
\r
        if (isalnum((unsigned char)ch)) {\r
            /* Copy full multi-digit number or identifier token */\r
            while (i < len && isalnum((unsigned char)infix[i])) {\r
                postfix[k++] = infix[i++];\r
            }\r
            postfix[k++] = ' ';\r
            i--; /* Compensate for outer loop increment */\r
        } else if (ch == '(') {\r
            pushChar(&ops, ch);\r
        } else if (ch == ')') {\r
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {\r
                postfix[k++] = popChar(&ops);\r
                postfix[k++] = ' ';\r
            }\r
            if (!isCharEmpty(&ops) && peekChar(&ops) == '(') {\r
                popChar(&ops); /* Discard '(' */\r
            }\r
        } else if (isOperator(ch)) {\r
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {\r
                char topOp = peekChar(&ops);\r
                int pTop = precedence(topOp);\r
                int pCur = precedence(ch);\r
\r
                if (pTop > pCur || (pTop == pCur && !isRightAssociative(ch))) {\r
                    postfix[k++] = popChar(&ops);\r
                    postfix[k++] = ' ';\r
                } else {\r
                    break;\r
                }\r
            }\r
            pushChar(&ops, ch);\r
        }\r
    }\r
\r
    while (!isCharEmpty(&ops)) {\r
        char op = popChar(&ops);\r
        if (op != '(') {\r
            postfix[k++] = op;\r
            postfix[k++] = ' ';\r
        }\r
    }\r
\r
    if (k > 0 && postfix[k - 1] == ' ') {\r
        k--;\r
    }\r
    postfix[k] = '\\0';\r
}\r
\r
/*\r
 * Infix -> Prefix using Reverse -> Swap '(' and ')' -> Modified Postfix -> Reverse\r
 */\r
void infixToPrefix(const char *infix, char *prefix) {\r
    int n = (int)strlen(infix);\r
    char *rev = (char *)malloc((size_t)(n + 1));\r
    char *temp = (char *)malloc(MAX_EXPR);\r
    if (!rev || !temp) {\r
        free(rev);\r
        free(temp);\r
        prefix[0] = '\\0';\r
        return;\r
    }\r
\r
    /* Step 1 & 2: Reverse infix and flip parentheses */\r
    for (int i = 0; i < n; i++) {\r
        char ch = infix[n - 1 - i];\r
        if (ch == '(') ch = ')';\r
        else if (ch == ')') ch = '(';\r
        rev[i] = ch;\r
    }\r
    rev[n] = '\\0';\r
\r
    /* Step 3: Postfix on reversed string (note: '^' flips associativity rule when reversed) */\r
    CharStack ops;\r
    initCharStack(&ops);\r
    int k = 0;\r
    for (int i = 0; rev[i] != '\\0'; i++) {\r
        char ch = rev[i];\r
        if (isspace((unsigned char)ch)) continue;\r
\r
        if (isalnum((unsigned char)ch)) {\r
            while (rev[i] != '\\0' && isalnum((unsigned char)rev[i])) {\r
                temp[k++] = rev[i++];\r
            }\r
            temp[k++] = ' ';\r
            i--;\r
        } else if (ch == '(') {\r
            pushChar(&ops, ch);\r
        } else if (ch == ')') {\r
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {\r
                temp[k++] = popChar(&ops);\r
                temp[k++] = ' ';\r
            }\r
            if (!isCharEmpty(&ops)) popChar(&ops);\r
        } else if (isOperator(ch)) {\r
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {\r
                char topOp = peekChar(&ops);\r
                int pTop = precedence(topOp);\r
                int pCur = precedence(ch);\r
                /* When reversed: pop strictly higher, OR equal ONLY if right-associative '^' */\r
                if (pTop > pCur || (pTop == pCur && isRightAssociative(ch))) {\r
                    temp[k++] = popChar(&ops);\r
                    temp[k++] = ' ';\r
                } else {\r
                    break;\r
                }\r
            }\r
            pushChar(&ops, ch);\r
        }\r
    }\r
    while (!isCharEmpty(&ops)) {\r
        char op = popChar(&ops);\r
        if (op != '(') {\r
            temp[k++] = op;\r
            temp[k++] = ' ';\r
        }\r
    }\r
    if (k > 0 && temp[k - 1] == ' ') k--;\r
    temp[k] = '\\0';\r
\r
    /* Step 4: Reverse token characters cleanly for single-char tokens */\r
    for (int i = 0; i < k; i++) {\r
        prefix[i] = temp[k - 1 - i];\r
    }\r
    prefix[k] = '\\0';\r
\r
    free(rev);\r
    free(temp);\r
}\r
\r
/*\r
 * Postfix Evaluator (for space-separated integer postfix expressions)\r
 * Crucial order: rightOp = pop(), leftOp = pop(), push(leftOp OP rightOp)\r
 */\r
long evaluatePostfix(const char *postfix) {\r
    NumStack vals;\r
    initNumStack(&vals);\r
    int len = (int)strlen(postfix);\r
\r
    for (int i = 0; i < len; i++) {\r
        if (isspace((unsigned char)postfix[i])) continue;\r
\r
        if (isdigit((unsigned char)postfix[i])) {\r
            long num = 0;\r
            while (i < len && isdigit((unsigned char)postfix[i])) {\r
                num = num * 10 + (postfix[i] - '0');\r
                i++;\r
            }\r
            pushNum(&vals, num);\r
            i--;\r
        } else if (isOperator(postfix[i])) {\r
            long rightOp = popNum(&vals);\r
            long leftOp  = popNum(&vals);\r
            long res = 0;\r
            switch (postfix[i]) {\r
                case '+': res = leftOp + rightOp; break;\r
                case '-': res = leftOp - rightOp; break;\r
                case '*': res = leftOp * rightOp; break;\r
                case '/': res = (rightOp != 0) ? (leftOp / rightOp) : 0; break;\r
                case '^': res = intPow(leftOp, rightOp); break;\r
                default: break;\r
            }\r
            pushNum(&vals, res);\r
        }\r
    }\r
    return popNum(&vals);\r
}\r
\r
int main(void) {\r
    char postfix[MAX_EXPR];\r
    char prefix[MAX_EXPR];\r
\r
    printf("=== Expression Parsing Engine (Shunting-Yard + Evaluation) ===\\n\\n");\r
\r
    const char *symbolic = "(A+B)*C-D^E^F";\r
    infixToPostfix(symbolic, postfix);\r
    infixToPrefix(symbolic, prefix);\r
    printf("Symbolic Infix   : %s\\n", symbolic);\r
    printf("Postfix (RPN)    : %s\\n", postfix);\r
    printf("Prefix (Polish)  : %s\\n\\n", prefix);\r
\r
    const char *numeric = "(3+4)*2-5";\r
    infixToPostfix(numeric, postfix);\r
    long result = evaluatePostfix(postfix);\r
    printf("Numeric Infix    : %s\\n", numeric);\r
    printf("Postfix (RPN)    : %s\\n", postfix);\r
    printf("Evaluated Result : %ld\\n", result);\r
\r
    return 0;\r
}\r
`,Te=[{label:"(A+B)*C-D",expr:"(A+B)*C-D",tag:"Classic Symbolic"},{label:"(3+4)*2-5",expr:"(3+4)*2-5",tag:"Evaluatable"},{label:"A^B^C+D*E",expr:"A^B^C+D*E",tag:"Right-Assoc ^"},{label:"(12+3)*4-10/2",expr:"(12+3)*4-10/2",tag:"Multi-Digit"}],Pe=new Set(["+","-","*","/","^"]);function X(x){return x==="+"||x==="-"?1:x==="*"||x==="/"?2:x==="^"?3:0}function oe(x){return x==="^"}function ge(x){const a=[];let s=0;for(;s<x.length;){const n=x[s];if(/\s/.test(n)){s++;continue}if(/[0-9]/.test(n)){let l="";for(;s<x.length&&/[0-9]/.test(x[s]);)l+=x[s],s++;a.push({type:"operand",value:l,isNumeric:!0});continue}if(/[A-Za-z]/.test(n)){let l="";for(;s<x.length&&/[A-Za-z0-9]/.test(x[s]);)l+=x[s],s++;a.push({type:"operand",value:l,isNumeric:!1});continue}if(n==="("){a.push({type:"lparen",value:"("}),s++;continue}if(n===")"){a.push({type:"rparen",value:")"}),s++;continue}if(Pe.has(n)){a.push({type:"op",value:n}),s++;continue}return{error:`Unsupported character '${n}'. Use operands, +, -, *, /, ^, and ( ).`,tokens:[]}}if(a.length===0)return{error:"Please enter an infix expression such as (3+4)*2-5.",tokens:[]};let i=0;for(let n=0;n<a.length;n++){const l=a[n],h=n>0?a[n-1]:null;if(l.type==="lparen"){if(i++,h&&(h.type==="operand"||h.type==="rparen"))return{error:"Missing operator before '('. Try writing A*(B+C) instead of A(B+C).",tokens:[]}}else if(l.type==="rparen"){if(i--,i<0)return{error:"Unmatched ')' found. Check your parentheses balance.",tokens:[]};if(!h||h.type==="lparen"||h.type==="op")return{error:"Invalid token before ')'. Avoid empty () or trailing operators.",tokens:[]}}else if(l.type==="op"){if(!h||h.type==="lparen"||h.type==="op")return{error:`Operator '${l.value}' is missing a left operand.`,tokens:[]};if(n===a.length-1)return{error:`Expression cannot end with operator '${l.value}'.`,tokens:[]}}else if(l.type==="operand"&&h&&(h.type==="operand"||h.type==="rparen"))return{error:`Missing operator before '${l.value}'.`,tokens:[]}}return i!==0?{error:"Unclosed '(' found. Add a matching ')' before converting.",tokens:[]}:{error:null,tokens:a}}function Le(x){const a=[],s=[],i=[];a.push({tokenIdx:-1,currentToken:null,stack:[],output:[],ruleTag:"READY",message:"Ready to scan left-to-right. Operator stack and Postfix output are empty."});for(let n=0;n<x.length;n++){const l=x[n];if(l.type==="operand")i.push(l),a.push({tokenIdx:n,currentToken:l,stack:[...s],output:[...i],ruleTag:"OPERAND → OUTPUT",message:`Operand '${l.value}' rolls straight onto the Postfix output track.`});else if(l.type==="lparen")s.push(l.value),a.push({tokenIdx:n,currentToken:l,stack:[...s],output:[...i],ruleTag:"PUSH '(' BARRIER",message:"Left parenthesis '(' pushed onto the operator stack as a temporary wall."});else if(l.type==="rparen"){for(;s.length>0&&s[s.length-1]!=="(";){const h=s.pop();i.push({type:"op",value:h}),a.push({tokenIdx:n,currentToken:l,stack:[...s],output:[...i],ruleTag:"POP UNTIL '('",message:`Saw ')': popped '${h}' from stack to output while hunting for '('.`})}s.length>0&&s[s.length-1]==="("&&(s.pop(),a.push({tokenIdx:n,currentToken:l,stack:[...s],output:[...i],ruleTag:"DISCARD '('",message:"Matched '(' found on stack: popped and discarded both parentheses!"}))}else if(l.type==="op"){for(;s.length>0&&s[s.length-1]!=="(";){const N=s[s.length-1],t=X(N),p=X(l.value);if(!(t>p||t===p&&!oe(l.value)))break;s.pop(),i.push({type:"op",value:N}),a.push({tokenIdx:n,currentToken:l,stack:[...s],output:[...i],ruleTag:t>p?"HIGHER PREC POP":"LEFT-ASSOC POP",message:t>p?`'${N}' (prec ${t}) beats '${l.value}' (prec ${p}) → pop '${N}' to output.`:`Equal prec (${t}) & left-associative '${l.value}' → pop '${N}' to output first.`})}const h=s.length>0?s[s.length-1]:null,c=h&&h!=="("&&X(h)===X(l.value)&&oe(l.value);s.push(l.value),a.push({tokenIdx:n,currentToken:l,stack:[...s],output:[...i],ruleTag:c?"RIGHT-ASSOC PUSH":"PUSH OPERATOR",message:c?`'${l.value}' is right-associative, so we keep '${h}' waiting and push '${l.value}' above it.`:`Pushed operator '${l.value}' (prec ${X(l.value)}) onto the operator stack.`})}}for(;s.length>0;){const n=s.pop();i.push({type:"op",value:n}),a.push({tokenIdx:x.length,currentToken:null,stack:[...s],output:[...i],ruleTag:"FLUSH STACK",message:`End of expression: flushed remaining operator '${n}' from stack to output.`})}return a}function Ie(x){const a=[...x].reverse().map(n=>n.type==="lparen"?{type:"rparen",value:")"}:n.type==="rparen"?{type:"lparen",value:"("}:n),s=[],i=[];for(const n of a)if(n.type==="operand")i.push(n.value);else if(n.type==="lparen")s.push("(");else if(n.type==="rparen"){for(;s.length>0&&s[s.length-1]!=="(";)i.push(s.pop());s.length>0&&s.pop()}else if(n.type==="op"){for(;s.length>0&&s[s.length-1]!=="(";){const l=s[s.length-1],h=X(l),c=X(n.value);if(h>c||h===c&&oe(n.value))i.push(s.pop());else break}s.push(n.value)}for(;s.length>0;)i.push(s.pop());return i.reverse().join(" ")}function Re(x){const a=[],s=[];a.push({tokenIdx:-1,currentToken:null,valStack:[],operationText:null,ruleTag:"READY",message:"Value stack is empty. Scan Postfix tokens left-to-right to evaluate."});for(let i=0;i<x.length;i++){const n=x[i];if(n.type==="operand"){const l=Number(n.value);s.push(l),a.push({tokenIdx:i,currentToken:n,valStack:[...s],operationText:null,ruleTag:"PUSH NUMBER",message:`Read operand ${l} → pushed ${l} onto the value stack.`})}else if(n.type==="op"){const l=s.pop(),h=s.pop();let c=0;n.value==="+"?c=h+l:n.value==="-"?c=h-l:n.value==="*"?c=h*l:n.value==="/"?c=l===0?NaN:Math.trunc(h/l):n.value==="^"&&(c=Math.pow(h,l)),s.push(c);const N=Number.isNaN(c)?`${h} / 0 = Undefined`:`${h} ${n.value} ${l} = ${c}`;a.push({tokenIdx:i,currentToken:n,valStack:[...s],operationText:{left:h,op:n.value,right:l,res:c,text:N},ruleTag:"POP 2 → COMPUTE",message:`Operator '${n.value}': 1st pop = ${l} (right), 2nd pop = ${h} (left) → ${N}. Pushed ${c}.`})}}return a}function De(){const x=g.useRef([]),[a,s]=g.useState("(A+B)*C-D"),[i,n]=g.useState("(A+B)*C-D"),[l,h]=g.useState(null),[c,N]=g.useState("convert"),[t,p]=g.useState(0),[b,C]=g.useState(0),[u,P]=g.useState(!1);g.useEffect(()=>{const r=new IntersectionObserver(o=>{o.forEach(f=>{f.isIntersecting&&f.target.classList.add("is-visible")})},{threshold:.08});return x.current.forEach(o=>{o&&r.observe(o)}),()=>r.disconnect()},[]);const L=r=>{r&&!x.current.includes(r)&&x.current.push(r)},T=g.useMemo(()=>ge(i),[i]),w=g.useMemo(()=>Le(T.tokens),[T.tokens]),$=g.useMemo(()=>w.length>0?w[w.length-1].output:[],[w]),O=g.useMemo(()=>T.tokens.length>0?Ie(T.tokens):"",[T.tokens]),d=g.useMemo(()=>T.tokens.length>0&&T.tokens.every(r=>r.type!=="operand"||r.isNumeric),[T.tokens]),j=g.useMemo(()=>d?Re($):[],[d,$]),y=w[Math.min(t,w.length-1)]||w[0],A=j[Math.min(b,Math.max(j.length-1,0))];g.useEffect(()=>{if(!u)return;const r=setInterval(()=>{c==="convert"?p(o=>o>=w.length-1?(P(!1),o):o+1):C(o=>o>=j.length-1?(P(!1),o):o+1)},850);return()=>clearInterval(r)},[u,c,w.length,j.length]);const B=(r,o="convert")=>{const f=ge(r);if(f.error){h(f.error),P(!1);return}h(null),s(r),n(r),p(0),C(0),P(!1),N(o)},z=r=>{r.preventDefault(),B(a,"convert")},v=()=>{P(!1),c==="convert"?p(r=>Math.min(r+1,w.length-1)):C(r=>Math.min(r+1,j.length-1))},I=()=>{P(!1),c==="convert"?p(r=>Math.max(r-1,0)):C(r=>Math.max(r-1,0))},D=()=>{P(!1),c==="convert"?p(0):C(0)},M=()=>{P(!1),c==="convert"?p(w.length-1):C(j.length-1)},R=t===w.length-1,_=j.length>0&&b===j.length-1;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🚂"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 1"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Expression Parsing Engine: Infix to Postfix/Prefix Conversion & Postfix Evaluation"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Discover how Dijkstra's Shunting-Yard Algorithm uses a single operator stack to strip away parentheses, obey precedence, and prepare math expressions for blazing-fast stack evaluation."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🛤️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Railway Shunting-Yard Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Main Track (Operands)"}),e.jsxs("p",{className:"leading-relaxed",children:["Numbers and variables like ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"A, B, 3, 4"})," are cargo wagons. They never wait on the siding—they roll straight onto the ",e.jsx("strong",{children:"Postfix Output Track"})," in the exact order they arrive!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-amber-400 font-bold",children:"2. Siding Track (Operator Stack)"}),e.jsxs("p",{className:"leading-relaxed",children:["Operators (",e.jsx("code",{className:"text-amber-300 font-mono",children:"+ - * / ^"}),") are engines parked on a dead-end siding track. A weak engine like ",e.jsx("code",{className:"font-mono",children:"+"})," cannot jump ahead of ",e.jsx("code",{className:"font-mono",children:"*"}),"; ",e.jsx("code",{className:"font-mono",children:"*"})," must leave the siding first!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Why Postfix Wins"}),e.jsxs("p",{className:"leading-relaxed",children:["Once converted to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"A B + C * D -"}),", there are ",e.jsx("strong",{children:"zero parentheses"})," and ",e.jsx("strong",{children:"zero precedence rules"})," left. A CPU evaluates it in one clean pass!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:[`"Sir, why can't a computer just solve `,e.jsx("code",{className:"text-cyan-300 font-mono",children:"(3+4)*2-5"}),' directly from left to right?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"If a dumb left-to-right scanner sees ',e.jsx("code",{className:"font-mono",children:"3 + 4 * 2"}),", it would add ",e.jsx("code",{className:"font-mono",children:"3 + 4 = 7"})," before noticing ",e.jsx("code",{className:"font-mono",children:"* 2"})," waiting ahead! Putting ",e.jsx("code",{className:"font-mono",children:"+"})," on a stack delays it until ",e.jsx("code",{className:"font-mono",children:"4 * 2"}),' finishes."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"And what about ',e.jsx("code",{className:"text-amber-300 font-mono",children:"A ^ B ^ C"}),"? Shouldn't the second ",e.jsx("code",{className:"font-mono",children:"^"})," pop the first ",e.jsx("code",{className:"font-mono",children:"^"})," just like ",e.jsx("code",{className:"font-mono",children:"+"})," pops ",e.jsx("code",{className:"font-mono",children:"+"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Great catch, Tuhina! Power ',e.jsx("code",{className:"font-mono",children:"^"})," is ",e.jsx("strong",{children:"right-associative"}),": ",e.jsx("code",{className:"font-mono",children:"2^3^2"})," means ",e.jsx("code",{className:"font-mono",children:"2^(3^2) = 512"}),", not ",e.jsx("code",{className:"font-mono",children:"(2^3)^2 = 64"}),". So when ",e.jsx("code",{className:"font-mono",children:"^"})," meets ",e.jsx("code",{className:"font-mono",children:"^"}),', we do NOT pop!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"And when evaluating ',e.jsx("code",{className:"font-mono",children:"10 3 -"}),", Debangshu got ",e.jsx("code",{className:"font-mono",children:"-7"})," yesterday because he popped ",e.jsx("code",{className:"font-mono",children:"left"})," first instead of ",e.jsx("code",{className:"font-mono",children:"right"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:['"Lesson learned forever: the first value popped from the stack is ALWAYS the ',e.jsx("strong",{children:"right"})," operand, and the second pop is the ",e.jsx("strong",{children:"left"}),' operand!"']})]})]})]})]})}),e.jsx("section",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Step-by-Step Shunting-Yard Converter & Postfix Evaluator"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Pick a preset or type your own infix expression to trace the current token, operator stack, postfix output, and numeric evaluation."})]}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{onClick:()=>{P(!1),N("convert")},className:`px-3 py-1.5 rounded-lg text-xs font-bold transition ${c==="convert"?"bg-cyan-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}`,children:"1. Infix → Postfix"}),e.jsx("button",{onClick:()=>{d&&(P(!1),N("evaluate"))},disabled:!d,title:d?"Step through Postfix Evaluation":"Switch to a numeric preset like (3+4)*2-5 to evaluate",className:`px-3 py-1.5 rounded-lg text-xs font-bold transition ${c==="evaluate"?"bg-emerald-500 text-slate-950 shadow":d?"text-emerald-300 hover:bg-emerald-950/50":"text-slate-600 cursor-not-allowed"}`,children:"2. Evaluate Postfix"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Presets:"}),Te.map(r=>{const o=i===r.expr;return e.jsxs("button",{onClick:()=>B(r.expr,"convert"),className:`px-3 py-1.5 rounded-xl text-xs font-mono border transition flex items-center gap-2 ${o?"bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-md":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[e.jsx("span",{className:"font-bold",children:r.label}),e.jsxs("span",{className:"text-[10px] text-slate-400 hidden sm:inline",children:["(",r.tag,")"]})]},r.expr)})]}),e.jsxs("form",{onSubmit:z,className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"text",value:a,onChange:r=>s(r.target.value),placeholder:"Type infix, e.g. (3+4)*2-5 or A+B*C","aria-label":"Infix expression input",className:"flex-1 min-w-[220px] bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"}),e.jsx("button",{type:"submit",className:"px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Load Expression"})]}),l&&e.jsxs("div",{className:"p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs font-mono",children:["⚠️ ",l]})]}),c==="convert"?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"INFIX INPUT TAPE (LEFT → RIGHT)"}),e.jsxs("span",{children:["Step ",t," / ",w.length-1]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:T.tokens.map((r,o)=>{const f=y.tokenIdx===o,S=y.tokenIdx>o;return e.jsxs("div",{className:`relative px-3 py-2 rounded-xl font-mono text-sm font-bold border transition-all duration-200 ${f?"bg-cyan-500/20 border-cyan-400 text-cyan-200 scale-110 shadow-lg shadow-cyan-950/70":S?"bg-slate-900/50 border-slate-800 text-slate-500":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[f&&e.jsx("span",{className:"absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded bg-cyan-400 text-slate-950 text-[9px] font-extrabold uppercase",children:"Curr"}),r.value]},`${r.value}-${o}`)})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-4",children:[e.jsxs("div",{className:"md:col-span-3 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase tracking-wider",children:"Current Token"}),e.jsx("div",{className:"flex items-center justify-center py-3",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-cyan-950/60 border-2 border-cyan-400/80 flex items-center justify-center text-2xl font-mono font-extrabold text-cyan-200 shadow-inner",children:y.currentToken?y.currentToken.value:t===0?"…":"END"})}),e.jsx("div",{className:"text-center",children:e.jsx("span",{className:"inline-block px-2.5 py-1 rounded-full bg-sky-950 border border-sky-700/60 text-sky-300 text-[10px] font-mono font-bold",children:y.ruleTag})})]}),e.jsxs("div",{className:"md:col-span-4 bg-slate-950 border border-amber-500/30 rounded-2xl p-4 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[e.jsx("span",{className:"text-amber-300 uppercase tracking-wider font-bold",children:"Operator Stack (LIFO)"}),e.jsx("span",{className:"text-slate-500",children:"Top ↑"})]}),e.jsx("div",{className:"min-h-[130px] flex flex-col-reverse justify-start gap-1.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80",children:y.stack.length===0?e.jsx("div",{className:"m-auto text-xs font-mono text-slate-500 italic",children:"[ Stack Empty ]"}):y.stack.map((r,o)=>{const f=o===y.stack.length-1,S=r==="(";return e.jsxs("div",{className:`flex items-center justify-between px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${f?"bg-amber-500/20 border-amber-400 text-amber-200":S?"bg-indigo-950/60 border-indigo-500/50 text-indigo-300":"bg-slate-800 border-slate-700 text-slate-300"}`,children:[e.jsx("span",{children:r}),e.jsx("span",{className:"text-[10px] text-slate-400",children:f?"← TOP":S?"wall":`prec ${X(r)}`})]},`${r}-${o}`)})})]}),e.jsxs("div",{className:"md:col-span-5 bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[e.jsx("span",{className:"text-emerald-300 uppercase tracking-wider font-bold",children:"Postfix Output (RPN)"}),e.jsxs("span",{className:"text-slate-500",children:[y.output.length," tokens"]})]}),e.jsx("div",{className:"min-h-[130px] p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-wrap content-start gap-2",children:y.output.length===0?e.jsx("div",{className:"m-auto text-xs font-mono text-slate-500 italic",children:"[ Output Empty ]"}):y.output.map((r,o)=>e.jsx("span",{className:`px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${r.type==="operand"?"bg-emerald-950/70 border-emerald-500/50 text-emerald-200":"bg-sky-950/70 border-sky-500/50 text-sky-200"}`,children:r.value},`${r.value}-${o}`))}),e.jsxs("div",{className:"text-xs font-mono text-slate-400 flex items-center justify-between",children:[e.jsx("span",{children:"String:"}),e.jsx("code",{className:"text-emerald-300 font-bold",children:y.output.map(r=>r.value).join(" ")||"—"})]})]})]}),R&&e.jsxs("div",{className:"bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"space-y-1 text-xs font-mono",children:[e.jsx("div",{className:"text-emerald-300 font-bold",children:"✅ Conversion Complete!"}),e.jsxs("div",{className:"text-slate-200",children:["Postfix: ",e.jsx("span",{className:"text-emerald-300 font-bold",children:$.map(r=>r.value).join(" ")})," · ","Prefix: ",e.jsx("span",{className:"text-sky-300 font-bold",children:O})]})]}),d?e.jsx("button",{onClick:()=>{C(0),N("evaluate")},className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Evaluate This Postfix Step-by-Step →"}):e.jsx("button",{onClick:()=>B("(3+4)*2-5","evaluate"),className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 font-semibold text-xs transition",children:"Try Numeric (3+4)*2-5 in Evaluator →"})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"POSTFIX TOKENS TO EVALUATE (LEFT → RIGHT)"}),e.jsxs("span",{children:["Step ",b," / ",Math.max(j.length-1,0)]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:$.map((r,o)=>{const f=A&&A.tokenIdx===o,S=A&&A.tokenIdx>o;return e.jsxs("div",{className:`relative px-3 py-2 rounded-xl font-mono text-sm font-bold border transition-all duration-200 ${f?"bg-emerald-500/20 border-emerald-400 text-emerald-200 scale-110 shadow-lg":S?"bg-slate-900/50 border-slate-800 text-slate-500":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[f&&e.jsx("span",{className:"absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 rounded bg-emerald-400 text-slate-950 text-[9px] font-extrabold uppercase",children:"Curr"}),r.value]},`${r.value}-${o}`)})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-4",children:[e.jsxs("div",{className:"md:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-sky-300 font-bold uppercase",children:"Stack ALU Operation"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px]",children:A?.ruleTag})]}),A?.operationText?e.jsxs("div",{className:"p-4 rounded-xl bg-sky-950/40 border border-sky-500/40 space-y-2 font-mono text-center",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"2nd Pop (Left)  |  Op  |  1st Pop (Right)"}),e.jsxs("div",{className:"text-xl sm:text-2xl font-extrabold text-white",children:[e.jsx("span",{className:"text-cyan-300",children:A.operationText.left})," ",e.jsx("span",{className:"text-amber-300",children:A.operationText.op})," ",e.jsx("span",{className:"text-rose-300",children:A.operationText.right})," ","="," ",e.jsx("span",{className:"text-emerald-300",children:A.operationText.res})]})]}):e.jsx("div",{className:"p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-xs font-mono text-slate-400",children:A?.currentToken?`Pushing integer ${A.currentToken.value} directly onto Value Stack.`:"Click Step Forward to push the first operand!"}),_&&e.jsxs("div",{className:"p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/50 text-center font-mono text-sm text-emerald-200 font-bold",children:["Final Evaluated Result: ",A.valStack[0]]})]}),e.jsxs("div",{className:"md:col-span-6 bg-slate-950 border border-emerald-500/30 rounded-2xl p-5 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-emerald-300 font-bold uppercase",children:"Value Stack (LIFO)"}),e.jsx("span",{className:"text-slate-500",children:"Top ↑"})]}),e.jsx("div",{className:"min-h-[140px] flex flex-col-reverse justify-start gap-1.5 p-3 rounded-xl bg-slate-900/70 border border-slate-800",children:!A||A.valStack.length===0?e.jsx("div",{className:"m-auto text-xs font-mono text-slate-500 italic",children:"[ Value Stack Empty ]"}):A.valStack.map((r,o)=>{const f=o===A.valStack.length-1;return e.jsxs("div",{className:`flex items-center justify-between px-4 py-2 rounded-lg font-mono text-sm font-bold border ${f?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-slate-800 border-slate-700 text-slate-300"}`,children:[e.jsx("span",{children:r}),e.jsx("span",{className:"text-[10px] text-slate-400",children:f?"← TOP":`slot ${o}`})]},`${r}-${o}`)})})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[e.jsx("button",{onClick:I,disabled:c==="convert"?t===0:b===0,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition",children:"◀ Step Back"}),e.jsx("button",{onClick:v,disabled:c==="convert"?R:_,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Step Forward ▶"}),e.jsx("button",{onClick:()=>{c==="convert"&&R&&p(0),c==="evaluate"&&_&&C(0),P(r=>!r)},className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:u?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:M,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-sky-300 border border-slate-800 text-xs sm:text-sm font-semibold transition",children:"Skip to End ⏭"}),e.jsx("button",{onClick:D,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-xs sm:text-sm transition",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:c==="convert"?y.message:A?.message})]})]})}),e.jsxs("section",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Prefix Bridge & Common Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ The 4 Shunting-Yard Rules"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Operand:"})," Append immediately to Postfix output."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Left Bracket ",e.jsx("code",{className:"font-mono text-indigo-300",children:"("}),":"]})," Push onto operator stack."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Right Bracket ",e.jsx("code",{className:"font-mono text-indigo-300",children:")"}),":"]})," Pop to output until ",e.jsx("code",{className:"font-mono",children:"("}),", then discard ",e.jsx("code",{className:"font-mono",children:"("}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Operator ",e.jsx("code",{className:"font-mono text-amber-300",children:"op"}),":"]})," Pop while stack top has higher precedence, OR equal precedence and ",e.jsx("code",{className:"font-mono",children:"op"})," is left-associative (",e.jsx("code",{className:"font-mono",children:"+ - * /"}),"); then push ",e.jsx("code",{className:"font-mono",children:"op"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Infix → Prefix (4-Step Reversal Trick)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Reuse Shunting-Yard to produce Prefix (",e.jsx("code",{className:"font-mono text-sky-300",children:"* + A B C"}),") in 4 quick steps:"]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("div",{children:"1. Reverse infix: (A+B)*C → C*)B+A("}),e.jsx("div",{children:"2. Swap brackets: C*(B+A)"}),e.jsx("div",{children:"3. Run modified Postfix: C B A + *"}),e.jsx("div",{children:"4. Reverse result: * + A B C"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"3️⃣ Precedence & Associativity Table"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-3",children:"Operator"}),e.jsx("th",{className:"py-2 pr-3",children:"Level"}),e.jsx("th",{className:"py-2",children:"Associativity"})]})}),e.jsxs("tbody",{className:"text-slate-200 divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3 text-amber-300 font-bold",children:"^ (Power)"}),e.jsx("td",{className:"py-2 pr-3",children:"3 (Highest)"}),e.jsx("td",{className:"py-2 text-rose-300",children:"Right-to-Left"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3 text-sky-300 font-bold",children:"*  /"}),e.jsx("td",{className:"py-2 pr-3",children:"2"}),e.jsx("td",{className:"py-2 text-emerald-300",children:"Left-to-Right"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3 text-cyan-300 font-bold",children:"+  -"}),e.jsx("td",{className:"py-2 pr-3",children:"1 (Lowest)"}),e.jsx("td",{className:"py-2 text-emerald-300",children:"Left-to-Right"})]})]})]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Swapping operands on ",e.jsx("code",{className:"font-mono",children:"-"})," or ",e.jsx("code",{className:"font-mono",children:"/"}),":"]})," In Postfix evaluation, 1st pop is ",e.jsx("code",{className:"text-rose-300 font-mono",children:"right"}),", 2nd pop is ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"left"}),"!"]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Popping on ",e.jsx("code",{className:"font-mono",children:"^"})," vs ",e.jsx("code",{className:"font-mono",children:"^"}),":"]})," ",e.jsx("code",{className:"font-mono",children:"A^B^C"})," must become ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"A B C ^ ^"}),", not ",e.jsx("code",{className:"text-rose-300 font-mono",children:"A B ^ C ^"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Gluing multi-digit numbers:"})," Always emit spaces between Postfix tokens so ",e.jsx("code",{className:"font-mono",children:"12+3"})," becomes ",e.jsx("code",{className:"font-mono",children:"12 3 +"})," instead of ",e.jsx("code",{className:"font-mono",children:"123+"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"⏱️ Time & Space Complexity Summary"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300",children:["Even though Shunting-Yard has a ",e.jsx("code",{className:"font-mono text-amber-300",children:"while"})," loop inside a ",e.jsx("code",{className:"font-mono text-cyan-300",children:"for"})," loop, each operator is pushed at most once and popped at most once—guaranteeing linear time!"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation"}),e.jsx("th",{className:"py-2 pr-4",children:"Time Complexity"}),e.jsx("th",{className:"py-2",children:"Auxiliary Space"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4",children:"Infix → Postfix (Shunting-Yard)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-sky-300",children:"O(N) operator stack"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4",children:"Infix → Prefix (Reverse + Shunting-Yard)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-sky-300",children:"O(N) string + stack"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4",children:"Postfix Evaluation (Single Scan)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-sky-300",children:"O(N) value stack"})]})]})]})})]})]}),e.jsxs("section",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(ee,{code:fe,initialCode:fe,title:"infix_postfix_demo.c"})]}),e.jsx("section",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:Oe})}),e.jsx("section",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:Ce,title:"DSA Topic Note: Expression Parsing Engine — Infix, Postfix, Prefix & Shunting-Yard"})}),e.jsx("section",{ref:L,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{})})]})]})}const Ze=Object.freeze(Object.defineProperty({__proto__:null,default:De},Symbol.toStringTag,{value:"Module"})),Me=[{id:1,question:"Which ordering principle defines the Queue Abstract Data Type (ADT)?",options:["FIFO (First-In, First-Out) — elements leave in the exact order they arrived","LIFO (Last-In, First-Out) — the newest element leaves first","Priority-only — the largest integer always leaves first","Random Access — any middle index is removed directly"],answer:"FIFO (First-In, First-Out) — elements leave in the exact order they arrived",explanation:"A Queue inserts at the rear (`enqueue`) and removes from the front (`dequeue`), ensuring the earliest inserted item is served first (FIFO)."},{id:2,question:"In a naive non-shifting Linear Array Queue of capacity MAX = 5 (indices 0..4), suppose `front = 2` and `rear = 4`. What happens when you call `enqueue(60)`?",options:["It reports Overflow (False Full) because `rear == MAX - 1`, even though slots 0 and 1 are empty","It automatically wraps `rear` to index 0 and stores 60","It shifts indices 2..4 down to 0..2 and stores 60 at index 3","It overwrites index 4 with 60 without warning"],answer:"It reports Overflow (False Full) because `rear == MAX - 1`, even though slots 0 and 1 are empty",explanation:"A naive linear queue checks `rear == MAX - 1`. Since `rear` is 4, it falsely declares the queue full even though two slots at the front (0 and 1) are unused."},{id:3,question:"What name is given to the problem where a linear array queue rejects new insertions while empty slots still exist before `front`?",options:["Rightward Drift (False Full)","Stack Underflow","Pointer Inversion","Hash Collision"],answer:"Rightward Drift (False Full)",explanation:"Because both `front` and `rear` only increment rightward in a non-shifting linear queue, vacated slots below `front` become unreachable, causing a 'False Full' state."},{id:4,question:"If you fix linear queue drift by shifting all remaining elements one position left on every `dequeue()`, what is the time complexity of `dequeue()` for N elements?",options:["O(N) — up to N - 1 elements must be copied each time","O(1) — shifting happens in constant time","O(log N) — binary shifting cuts copies in half","O(N^2) — every dequeue scans the array twice"],answer:"O(N) — up to N - 1 elements must be copied each time",explanation:"Shifting elements `arr[1..rear]` one index left after removing `arr[0]` requires moving up to N - 1 items per dequeue, degrading `dequeue()` from O(1) to O(N)."},{id:5,question:"Why is shifting on `dequeue()` called 'The Shifting Dilemma' in array-based queues?",options:["Without shifting you waste vacated front space; with shifting you lose O(1) dequeue performance","Shifting corrupts the integer values stored in the array","C arrays do not allow reading index `i + 1` inside a loop","Shifting forces `enqueue()` to run in O(N) time instead of O(1)"],answer:"Without shifting you waste vacated front space; with shifting you lose O(1) dequeue performance",explanation:"In a straight linear array, you seem forced to choose between wasting space (no shifting) and wasting O(N) time (shifting). Circular modulo indexing solves both in O(1)!"},{id:6,question:"In a Circular Queue of capacity `MAX = 5` (indices 0..4), if `rear = 4`, what does `(rear + 1) % MAX` evaluate to?",options:["0","5","4","1"],answer:"0",explanation:"`(4 + 1) % 5 = 5 % 5 = 0`. The modulo operator wraps `rear` seamlessly from the end of the array back to index 0."},{id:7,question:"In a Circular Queue with sentinel initialization (`front = -1`, `rear = -1`), what is the exact condition for `isFull()` when capacity is `MAX`?",options:["front != -1 && (rear + 1) % MAX == front","rear == MAX - 1","front == 0 && rear == MAX - 1","front == rear"],answer:"front != -1 && (rear + 1) % MAX == front",explanation:"A circular queue is full whenever the next slot after `rear` (modulo MAX) collides with `front`. Checking `rear == MAX - 1` would wrongly block wrap-around."},{id:8,question:"With `MAX = 5`, `front = 2`, and `rear = 4` in a Circular Queue, how many elements are currently stored and is the queue full?",options:["3 elements (at slots 2, 3, 4); NOT full because `(4 + 1) % 5 = 0 != 2`","5 elements; FULL because `rear == MAX - 1`","2 elements; NOT full","3 elements; FULL because `front > 0`"],answer:"3 elements (at slots 2, 3, 4); NOT full because `(4 + 1) % 5 = 0 != 2`",explanation:"Slots 2, 3, and 4 hold 3 elements, while slots 0 and 1 are empty. Since `(4 + 1) % 5 = 0` is not equal to `front` (2), 2 more items can still be enqueued!"},{id:9,question:"Continuing from `MAX = 5`, `front = 2`, `rear = 4`, you call `enqueue(60)` and then `enqueue(70)` on the Circular Queue. Where are 60 and 70 stored?",options:["60 at slot 0 and 70 at slot 1, leaving `front = 2` and `rear = 1`","60 at slot 5 and 70 at slot 6","60 at slot 0, and `enqueue(70)` fails with Overflow","60 at slot 1 and 70 at slot 0"],answer:"60 at slot 0 and 70 at slot 1, leaving `front = 2` and `rear = 1`",explanation:"First `(4 + 1) % 5 = 0` stores 60 at index 0 (`rear = 0`). Next `(0 + 1) % 5 = 1` stores 70 at index 1 (`rear = 1`). Now all 5 slots (2, 3, 4, 0, 1) are full!"},{id:10,question:"In the state `MAX = 5`, `front = 2`, `rear = 1` (all 5 slots occupied), what does `(rear + 1) % MAX == front` evaluate to?",options:["(1 + 1) % 5 == 2 -> True (TRUE FULL)","(1 + 1) % 5 == 2 -> False","(2 + 1) % 5 == 1 -> False","Overflow is impossible when `rear < front`"],answer:"(1 + 1) % 5 == 2 -> True (TRUE FULL)",explanation:"When `rear = 1` and `front = 2`, `(1 + 1) % 5 = 2 == front`. All 5 slots are genuinely occupied, so this is a True Full condition."},{id:11,question:"During `dequeue()` in a sentinel-based Circular Queue (`front = -1, rear = -1` when empty), what must you do when `front == rear` before removal?",options:["Return `arr[front]` and reset both `front = -1` and `rear = -1`","Increment `front = (front + 1) % MAX` and leave `rear` unchanged","Decrement `rear` by 1","Report Underflow because `front == rear` means empty"],answer:"Return `arr[front]` and reset both `front = -1` and `rear = -1`",explanation:"When `front == rear` (and not `-1`), there is exactly ONE element left in the queue. Removing it makes the queue empty, so both indices must reset to `-1`."},{id:12,question:"In a Circular Queue (`MAX = 5`), if `front = 4` and there are 3 elements (`4, 0, 1`), how does `front` update when you `dequeue()` one element?",options:["front = (front + 1) % 5 = 0","front = front + 1 = 5","front = (front - 1) % 5 = 3","front resets to -1"],answer:"front = (front + 1) % 5 = 0",explanation:"Just like `rear`, `front` also wraps around using `(front + 1) % MAX`. From index 4, `(4 + 1) % 5` moves `front` to index 0."},{id:13,question:"When `front = 3`, `rear = 1`, and `MAX = 5` in a non-empty Circular Queue, why does the naive formula `rear - front + 1` fail to give the element count?",options:["It produces `1 - 3 + 1 = -1` (negative) because `rear` has wrapped ahead of `front`","It always returns `MAX`","It skips slot 0 in the count","Integer division rounds it to 0"],answer:"It produces `1 - 3 + 1 = -1` (negative) because `rear` has wrapped ahead of `front`",explanation:"When `rear < front`, `rear - front + 1` becomes negative. The correct wrap-safe formula for a non-empty circular queue is `(rear - front + MAX) % MAX + 1`."},{id:14,question:"Using `(rear - front + MAX) % MAX + 1`, how many elements are in a Circular Queue with `MAX = 5`, `front = 3`, and `rear = 1`?",options:["4 elements (slots 3, 4, 0, 1)","2 elements (slots 1, 3)","3 elements (slots 3, 4, 0)","5 elements (slots 0..4)"],answer:"4 elements (slots 3, 4, 0, 1)",explanation:"`(1 - 3 + 5) % 5 + 1 = 3 % 5 + 1 = 3 + 1 = 4`. Indeed, slots 3, 4, 0, and 1 hold 4 items."},{id:15,question:"What happens if you enqueue into an EMPTY Circular Queue (`front == -1, rear == -1`) and forget the `if (front == -1)` check, running `rear = (rear + 1) % MAX` directly?",options:["`rear` becomes `(-1 + 1) % MAX = 0`, but `front` stays `-1`, corrupting `isEmpty()` and `dequeue()`","Both `front` and `rear` automatically become 0","The program fails to compile","It writes to `arr[-1]`"],answer:"`rear` becomes `(-1 + 1) % MAX = 0`, but `front` stays `-1`, corrupting `isEmpty()` and `dequeue()`",explanation:"If `front` remains `-1` after inserting the first item, `isEmpty()` (`front == -1`) will still return true and `dequeue()` will fail!"},{id:16,question:"In the alternative 'Sacrifice 1 Slot' Circular Queue convention (`front = 0, rear = 0` initially, empty when `front == rear`, full when `(rear + 1) % MAX == front`), how many items can a size-5 array hold?",options:["4 items (`MAX - 1`), because 1 slot is kept empty to distinguish Full from Empty","5 items (`MAX`), using all 5 slots","3 items (`MAX - 2`)","6 items (`MAX + 1`)"],answer:"4 items (`MAX - 1`), because 1 slot is kept empty to distinguish Full from Empty",explanation:"If all 5 slots were filled starting from `front = 0, rear = 0`, `rear` would equal `front` again, making Full indistinguishable from Empty without a sentinel or size counter."},{id:17,question:"How can you avoid BOTH the `-1` sentinel checks AND sacrificing a slot in a Circular Queue?",options:["Maintain an explicit `int size` (or `count`) counter initialized to 0","Allocate an array of size `MAX / 2`","Sort the array after every `enqueue()`","Use a `float` index instead of `int`"],answer:"Maintain an explicit `int size` (or `count`) counter initialized to 0",explanation:"Tracking `size` (increment on enqueue, decrement on dequeue) makes `isEmpty()` simply `size == 0` and `isFull()` simply `size == MAX`, using all `MAX` slots cleanly."},{id:18,question:"What is the time complexity of `enqueue()`, `dequeue()`, and `peek()` in a Circular Array Queue?",options:["O(1) for all three operations","O(1) for `enqueue()` and `peek()`, O(N) for `dequeue()`","O(N) for `enqueue()`, O(1) for `dequeue()` and `peek()`","O(log N) for all three operations"],answer:"O(1) for all three operations",explanation:"Each operation performs only a constant number of index arithmetic steps (`(idx + 1) % MAX`) and array accesses—no loops or shifting."},{id:19,question:"What is the correct way to print all elements of a non-empty Circular Queue from oldest (`front`) to newest (`rear`)?",options:["Start at `i = front`, print `arr[i]`, stop if `i == rear`, else advance `i = (i + 1) % MAX`","Loop `for (i = 0; i <= rear; i++)`","Loop `for (i = front; i <= rear; i++)`","Loop `for (i = rear; i >= front; i--)`"],answer:"Start at `i = front`, print `arr[i]`, stop if `i == rear`, else advance `i = (i + 1) % MAX`",explanation:"Because `rear` may have wrapped behind `front` (`rear < front`), a standard `i <= rear` loop misses everything or prints nothing. Always step circularly with `(i + 1) % MAX`."},{id:20,question:"If `MAX` is a power of 2 (e.g., `MAX = 8`), which bitwise expression is equivalent to `(rear + 1) % 8` for non-negative `rear`?",options:["(rear + 1) & (MAX - 1), i.e., `(rear + 1) & 7`","(rear + 1) | MAX","(rear + 1) ^ MAX","rear >> 1"],answer:"(rear + 1) & (MAX - 1), i.e., `(rear + 1) & 7`",explanation:"When `MAX` is a power of 2, `x % MAX` equals `x & (MAX - 1)`. High-performance kernel and embedded ring buffers often use bitmasks for this reason."},{id:21,question:"In C, why should you call `free(q->data)` BEFORE `free(q)` when destroying a dynamically allocated CircularQueue struct?",options:["Because freeing `q` first causes a use-after-free when reading `q->data`, or leaks `q->data` if skipped","Because `free(q)` automatically deletes `q->data` too","Because `free()` only works on `int*` pointers","The order does not matter at all in C"],answer:"Because freeing `q` first causes a use-after-free when reading `q->data`, or leaks `q->data` if skipped",explanation:"Once `free(q)` runs, accessing `q->data` is undefined behavior (use-after-free). Always free inner owned allocations (`q->data`) before freeing the outer struct (`q`)."},{id:22,question:"What does `peek()` (also called `frontElement()`) do on a Queue, and what happens if the queue is empty?",options:["Returns `arr[front]` without modifying `front` or `rear`; reports Underflow/error if empty","Removes and returns `arr[front]`","Returns `arr[rear]` and decrements `rear`","Clears the queue and returns 0"],answer:"Returns `arr[front]` without modifying `front` or `rear`; reports Underflow/error if empty",explanation:"`peek()` inspects the next item to be served without removing it. Calling it on an empty queue (`front == -1`) is an invalid/underflow access."},{id:23,question:"In a Circular Queue with `MAX = 6`, starting empty (`front = -1, rear = -1`), you perform: Enqueue(1), Enqueue(2), Enqueue(3), Dequeue(), Enqueue(4), Enqueue(5), Enqueue(6), Dequeue(). What are `(front, rear)` now?",options:["front = 2, rear = 5","front = 1, rear = 5","front = 2, rear = 0","front = 0, rear = 4"],answer:"front = 2, rear = 5",explanation:"Trace: Enq 1(0,0), Enq 2(0,1), Enq 3(0,2), Deq->1(1,2), Enq 4(1,3), Enq 5(1,4), Enq 6(1,5), Deq->2(2,5). Notice `rear` reaches 5 and `front` is 2."},{id:24,question:"Continuing from Question 23 (`MAX = 6`, `front = 2`, `rear = 5`), if you now call `Enqueue(7)` and `Enqueue(8)`, what are `(front, rear)`?",options:["front = 2, rear = 1","front = 2, rear = 0","Overflow on `Enqueue(7)`","front = 0, rear = 1"],answer:"front = 2, rear = 1",explanation:"From `rear = 5`: `Enqueue(7)` sets `rear = (5 + 1) % 6 = 0`. `Enqueue(8)` sets `rear = (0 + 1) % 6 = 1`. Both succeed because slots 0 and 1 were free!"},{id:25,question:"Which real-world system directly relies on a fixed-size Circular Queue (ring buffer) with O(1) wrap-around?",options:["Keyboard input buffers, OS Round-Robin schedulers, and audio/network packet ring buffers","Recursive backtracking in a maze (uses a Stack)","Undo/Redo history in a text editor (uses Stacks)","Binary Search on a sorted static file"],answer:"Keyboard input buffers, OS Round-Robin schedulers, and audio/network packet ring buffers",explanation:"Ring buffers are ubiquitous in hardware I/O, OS scheduling, and streaming audio/network queues because they provide predictable O(1) speed with zero dynamic heap churn."}],_e=`================================================================================\r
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
`,ye=`#include <stdio.h>\r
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
`,F=5,be=[null,null,null,null,null];function Fe(){const x=g.useRef([]),[a,s]=g.useState([10,20,null,null,null]),[i,n]=g.useState(0),[l,h]=g.useState(1),[c,N]=g.useState("active"),[t,p]=g.useState([10,20,null,null,null]),[b,C]=g.useState(0),[u,P]=g.useState(1),[L,T]=g.useState("active"),[w,$]=g.useState("30"),[O,d]=g.useState("Linear Queue ready with [10, 20] at slots 0..1 (front = 0, rear = 1)."),[j,y]=g.useState("Circular Queue ready with [10, 20] at slots 0..1 (front = 0, rear = 1).");g.useEffect(()=>{const r=new IntersectionObserver(o=>{o.forEach(f=>{f.isIntersecting&&f.target.classList.add("is-visible")})},{threshold:.08});return x.current.forEach(o=>{o&&r.observe(o)}),()=>r.disconnect()},[]);const A=r=>{r&&!x.current.includes(r)&&x.current.push(r)},B=b===-1?0:(u-b+F)%F+1,z=i===-1?0:l-i+1,v=i>0?i:0,I=()=>{const r=w.trim()!==""?parseInt(w,10):Math.floor(Math.random()*89+10);if(isNaN(r)){d("Enter a valid integer value to enqueue."),y("Enter a valid integer value to enqueue.");return}if(l===F-1)i>0?(N("false_full"),d(`BLOCKED (FALSE FULL)! rear == ${F-1}, so Linear Queue refuses ${r} — even though ${v} slot(s) before front (${i}) sit empty!`)):(N("true_full"),d(`OVERFLOW (TRUE FULL): front = 0, rear = ${F-1}. All 5 slots are occupied, cannot enqueue ${r}.`));else{const f=[...a];let S=i,E=l;i===-1?(S=0,E=0):E=l+1,f[E]=r,s(f),n(S),h(E),N("active"),d(`Enqueued ${r} at slot ${E} (rear moved ${l} → ${E}).`)}if(b!==-1&&(u+1)%F===b)T("true_full"),y(`TRUE FULL (5/5 occupied)! (${u} + 1) % ${F} == ${b} == front. No wasted slots anywhere.`);else{const f=[...t];let S=b,E=u,W=!1;b===-1?(S=0,E=0):(E=(u+1)%F,W=u===F-1&&E===0),f[E]=r,p(f),C(S),P(E),T(W?"wrapped":"active"),y(W?`WRAPPED AROUND! (${u} + 1) % ${F} = 0 ≠ front (${S}). Stored ${r} in recycled slot 0!`:b===-1?`Enqueued ${r} into empty ring: front = 0, rear = 0.`:`Enqueued ${r} at slot ${E} via (${u} + 1) % ${F} = ${E}.`)}$(String(r+10<=99?r+10:Math.floor(Math.random()*89+10)))},D=()=>{if(i===-1)N("underflow"),d("UNDERFLOW: Linear Queue is empty (front == -1).");else{const r=a[i],o=[...a];if(o[i]=null,i===l)s(o),n(-1),h(-1),N("active"),d(`Dequeued ${r} (last item). Reset front = -1, rear = -1.`);else{const f=i+1;s(o),n(f),N("active"),d(`Dequeued ${r} from slot ${i}. front drifted right (${i} → ${f}); slot ${i} is now stranded!`)}}if(b===-1)T("underflow"),y("UNDERFLOW: Circular Queue is empty (front == -1).");else{const r=t[b],o=[...t];if(o[b]=null,b===u)p(o),C(-1),P(-1),T("active"),y(`Dequeued ${r} (front == rear). Reset front = -1, rear = -1.`);else{const f=(b+1)%F,S=b===F-1&&f===0;p(o),C(f),T(S?"wrapped":"active"),y(S?`Dequeued ${r} from slot ${b}. front WRAPPED (${b} + 1) % ${F} = 0!`:`Dequeued ${r} from slot ${b}. front = (${b} + 1) % ${F} = ${f}. Slot ${b} stays reusable!`)}}},M=()=>{const r=[null,null,30,40,50];s(r),n(2),h(4),N("active"),p(r),C(2),P(4),T("active"),$("60"),d("Drift Trap Loaded: slots 0 & 1 are empty (front = 2, rear = 4). Now click Enqueue (+) to insert 60!"),y("Drift Trap Loaded: slots 0 & 1 are free (front = 2, rear = 4). Click Enqueue (+) to watch (4 + 1) % 5 wrap to slot 0!")},R=()=>{s([...be]),n(-1),h(-1),N("active"),p([...be]),C(-1),P(-1),T("active"),$("10"),d("Both queues cleared (front = -1, rear = -1)."),y("Both queues cleared (front = -1, rear = -1).")},_=[0,1,2,3,4].map(r=>{const o=(-90+r*72)*(Math.PI/180);return{idx:r,cx:110+74*Math.cos(o),cy:110+74*Math.sin(o)}});return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🔄"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 2"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Queue ADT & The Shifting Dilemma: Why Linear Array Queues Waste Space & How Circular Queue Modulo Math ((rear + 1) % MAX) Solves It"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Discover why a straight-line array queue gets trapped in a “false-full” dead end, why shifting elements left breaks O(1) speed, and how bending indices into a modulo ring fixes everything cleanly."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🪑"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The 5-Chair Bench vs. The 5-Seat Round Table"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. The Straight Bench Trap (Rightward Drift)"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine 5 numbered waiting chairs (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"0..4"}),") at a ticket window. Customers sit at ",e.jsx("code",{className:"text-amber-300 font-mono",children:"rear"})," and leave from ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"front"}),". Once customers in chairs ",e.jsx("code",{className:"font-mono",children:"0"})," and ",e.jsx("code",{className:"font-mono",children:"1"})," leave and ",e.jsx("code",{className:"font-mono",children:"rear"})," reaches chair ",e.jsx("code",{className:"font-mono",children:"4"}),", a naive straight bench yells ",e.jsx("strong",{children:"“FULL!”"})," even though chairs ",e.jsx("code",{className:"font-mono",children:"0"})," and ",e.jsx("code",{className:"font-mono",children:"1"})," are empty!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-rose-400 font-bold",children:"2. The Shifting Dilemma (O(N) Penalty)"}),e.jsxs("p",{className:"leading-relaxed",children:["“Why not make everyone slide one chair left whenever someone leaves?” That recovers the empty space, ",e.jsx("strong",{children:"but"})," now every single ",e.jsx("code",{className:"text-rose-300 font-mono",children:"dequeue()"})," forces up to ",e.jsx("code",{className:"font-mono",children:"N - 1"})," array shifts! For 1 million items, removing 1 item copies 999,999 elements—destroying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"})," speed."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. The Round Table Fix ((rear + 1) % MAX)"}),e.jsxs("p",{className:"leading-relaxed",children:["Instead of shifting people, ",e.jsx("strong",{children:"bend the 5 chairs into a circle"}),"! Chair ",e.jsx("code",{className:"font-mono",children:"4"})," sits right next to chair ",e.jsx("code",{className:"font-mono",children:"0"}),". Using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(rear + 1) % 5"}),", after ",e.jsx("code",{className:"font-mono",children:"4"})," comes ",e.jsx("code",{className:"font-mono",children:"(4 + 1) % 5 = 0"}),". Zero shifting, zero wasted slots, and strictly ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"O(1)"}),"!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, my 5-element array queue only holds 2 numbers right now at indices 3 and 4, yet ",e.jsx("code",{className:"text-rose-300 font-mono",children:"enqueue()"})," says Queue Overflow!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“That is ",e.jsx("strong",{children:"Rightward Drift"})," (a False Full). Your linear check ",e.jsx("code",{className:"font-mono",children:"rear == MAX - 1"})," only looks at the right wall. It completely forgot that indices 0, 1, and 2 were already vacated by ",e.jsx("code",{className:"font-mono",children:"dequeue()"}),"!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Can't I just write a ",e.jsx("code",{className:"font-mono",children:"for"})," loop inside ",e.jsx("code",{className:"font-mono",children:"dequeue()"})," to shift ",e.jsx("code",{className:"font-mono",children:"arr[i] = arr[i + 1]"})," so ",e.jsx("code",{className:"font-mono",children:"front"})," stays at 0?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Tuhina:"})," ",e.jsxs("em",{children:["“Wait—if we do that, ",e.jsx("code",{className:"font-mono",children:"dequeue()"})," becomes ",e.jsx("code",{className:"text-rose-300 font-mono",children:"O(N)"})," instead of ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"}),"! Imagine shifting 50,000 print jobs every time one page prints!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“Aha! So instead of moving the data backward, we move the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"rear"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"front"})," pointers forward around a circle with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(index + 1) % MAX"}),"!”"]})]})]})]})]})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧪"})," Linear Queue Drift vs. Circular Queue Modulo Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Run the exact same ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Enqueue"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Dequeue"})," actions on both 5-slot arrays (",e.jsx("code",{className:"font-mono",children:"0..4"}),") side by side."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-300",children:["MAX = ",e.jsx("strong",{className:"text-white",children:"5"})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-rose-300",children:["Linear Used: ",e.jsxs("strong",{className:"text-white",children:[z,"/5"]})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300",children:["Circular Used: ",e.jsxs("strong",{className:"text-white",children:[B,"/5"]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800",children:[e.jsx("input",{type:"number",value:w,onChange:r=>$(r.target.value),placeholder:"Val",className:"bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-24"}),e.jsx("button",{onClick:I,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"+ Enqueue Both"}),e.jsx("button",{onClick:D,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow",children:"− Dequeue Both"}),e.jsx("button",{onClick:M,className:"px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-600/70 font-semibold text-xs sm:text-sm transition",children:"⚡ Load False-Full Trap (front=2, rear=4)"}),e.jsx("button",{onClick:R,className:"px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-700 transition ml-auto",children:"Reset Both"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:`rounded-2xl border p-5 space-y-4 transition-colors ${c==="false_full"?"bg-rose-950/20 border-rose-500/70":"bg-slate-950/90 border-slate-800"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-rose-300",children:"1. Linear Array Queue (No Wrap)"}),e.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Full check: ",e.jsx("code",{className:"text-rose-300",children:"rear == 4"})," · Next: ",e.jsx("code",{className:"text-slate-300",children:"rear + 1"})]})]}),e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${c==="false_full"?"bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse":c==="true_full"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-700 text-slate-300"}`,children:c==="false_full"?`FALSE FULL! (${v} wasted)`:l===F-1&&i>0?`AT WALL (${v} wasted)`:l===F-1&&i===0?"FULL (5/5)":i===-1?"EMPTY":"ACTIVE"})]}),e.jsx("div",{className:"grid grid-cols-5 gap-2 pt-2",children:a.map((r,o)=>{const f=o===i,S=o===l,E=i>0&&o<i,W=r!==null;return e.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[e.jsxs("div",{className:"h-5 flex items-center justify-center gap-1",children:[f&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold",children:"F"}),S&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold",children:"R"})]}),e.jsx("div",{className:`w-full h-16 rounded-xl border flex flex-col items-center justify-center transition-all ${E?"bg-rose-950/30 border-rose-500/40 border-dashed":W?"bg-slate-900 border-sky-500/50 shadow":"bg-slate-900/40 border-slate-800"}`,children:e.jsx("span",{className:`text-sm sm:text-base font-bold font-mono ${E?"text-rose-400/80 text-[10px]":W?"text-white":"text-slate-600"}`,children:E?"WASTED":W?r:"—"})}),e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["[",o,"]"]})]},o)})}),e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono bg-slate-900/80 rounded-lg px-3 py-2 border border-slate-800",children:[e.jsxs("span",{className:"text-emerald-300",children:["front = ",i]}),e.jsxs("span",{className:"text-cyan-300",children:["rear = ",l]}),e.jsxs("span",{className:"text-rose-300",children:["wasted = ",v]})]}),e.jsx("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-rose-200 min-h-[54px] flex items-center",children:O})]}),e.jsxs("div",{className:`rounded-2xl border p-5 space-y-4 transition-colors ${L==="wrapped"?"bg-emerald-950/20 border-emerald-500/70":"bg-slate-950/90 border-slate-800"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-emerald-300",children:"2. Circular Queue (Modulo Ring)"}),e.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Full check: ",e.jsx("code",{className:"text-emerald-300",children:"(rear + 1) % 5 == front"})]})]}),e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${L==="wrapped"?"bg-emerald-500/20 border-emerald-400 text-emerald-300":L==="true_full"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-700 text-slate-300"}`,children:L==="wrapped"?"WRAPPED AROUND!":B===F?"TRUE FULL (5/5)":b===-1?"EMPTY":`ACTIVE (${B}/5)`})]}),e.jsx("div",{className:"grid grid-cols-5 gap-2 pt-2",children:t.map((r,o)=>{const f=o===b,S=o===u,E=r!==null,W=L==="wrapped"&&S&&o===0;return e.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[e.jsxs("div",{className:"h-5 flex items-center justify-center gap-1",children:[f&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold",children:"F"}),S&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold",children:"R"})]}),e.jsx("div",{className:`w-full h-16 rounded-xl border flex flex-col items-center justify-center transition-all ${W?"bg-emerald-950/60 border-emerald-400 shadow-lg shadow-emerald-950/80 scale-105":E?"bg-slate-900 border-emerald-500/50 shadow":"bg-slate-900/40 border-slate-800"}`,children:e.jsx("span",{className:`text-sm sm:text-base font-bold font-mono ${E?"text-white":"text-slate-600"}`,children:E?r:"—"})}),e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["[",o,"]"]})]},o)})}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-slate-900/70 rounded-xl p-3 border border-slate-800",children:[e.jsxs("div",{className:"sm:col-span-7 space-y-1.5 text-xs font-mono",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-emerald-300",children:["front = ",b]}),e.jsxs("span",{className:"text-cyan-300",children:["rear = ",u]})]}),e.jsxs("div",{className:"text-slate-300",children:["Next enqueue slot:"," ",e.jsx("span",{className:"text-amber-300 font-bold",children:b===-1?"0 (first item)":`(${u} + 1) % 5 = ${(u+1)%F}`})]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:b===-1?"Ring is empty.":(u+1)%F===b?`(${u} + 1) % 5 == front (${b}) → True Full!`:`Slot ${(u+1)%F} != front (${b}) → Space available!`})]}),e.jsx("div",{className:"sm:col-span-5 flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 220 220",className:"w-32 h-32",children:[e.jsx("circle",{cx:"110",cy:"110",r:"74",fill:"none",stroke:"#1e293b",strokeWidth:"2",strokeDasharray:"5 4"}),e.jsx("text",{x:"110",y:"106",textAnchor:"middle",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:"Ring Buffer"}),e.jsx("text",{x:"110",y:"122",textAnchor:"middle",fill:"#34d399",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",children:"% 5"}),_.map(r=>{const o=t[r.idx],f=r.idx===b,S=r.idx===u,E=f&&S?"#a78bfa":f?"#34d399":S?"#22d3ee":o!==null?"#0284c7":"#334155",W=o!==null?"#0f172a":"#020617";return e.jsxs("g",{children:[e.jsx("circle",{cx:r.cx,cy:r.cy,r:"20",fill:W,stroke:E,strokeWidth:f||S?"3":"1.5"}),e.jsx("text",{x:r.cx,y:r.cy+3,textAnchor:"middle",fill:o!==null?"#f8fafc":"#475569",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",children:o!==null?o:`[${r.idx}]`}),(f||S)&&e.jsx("text",{x:r.cx,y:r.cy-24,textAnchor:"middle",fill:f?"#34d399":"#22d3ee",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",children:f&&S?"F,R":f?"F":"R"})]},r.idx)})]})})]}),e.jsx("div",{className:"bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-emerald-200 min-h-[54px] flex items-center",children:j})]})]})]})}),e.jsxs("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Common Mistakes"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Circular Enqueue & Dequeue Logic"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["With sentinel initialization (",e.jsx("code",{className:"font-mono text-emerald-300",children:"front = -1, rear = -1"}),"), all ",e.jsx("code",{className:"font-mono",children:"MAX"})," slots remain usable. Both indices advance via ",e.jsx("code",{className:"font-mono text-amber-300",children:"(idx + 1) % MAX"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"// Full: (rear + 1) % MAX == front"}),e.jsx("div",{children:"// Enqueue advance: rear = (rear + 1) % MAX;"}),e.jsx("div",{children:"// Dequeue advance: front = (front + 1) % MAX;"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Three Ways to Distinguish Empty vs. Full"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Sentinel ",e.jsx("code",{className:"font-mono text-cyan-300",children:"-1"})," (Used Here):"]})," Empty when ",e.jsx("code",{className:"font-mono",children:"front == -1"}),"; holds all ",e.jsx("code",{className:"font-mono",children:"MAX"})," items."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Sacrifice 1 Slot:"})," Start at ",e.jsx("code",{className:"font-mono",children:"front = 0, rear = 0"}),"; Empty is ",e.jsx("code",{className:"font-mono",children:"front == rear"}),", holds ",e.jsx("code",{className:"font-mono",children:"MAX - 1"})," items."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Explicit ",e.jsx("code",{className:"font-mono text-emerald-300",children:"size"})," Counter:"]})," Empty is ",e.jsx("code",{className:"font-mono",children:"size == 0"}),", Full is ",e.jsx("code",{className:"font-mono",children:"size == MAX"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Wrap-Safe Count & Traversal"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Once ",e.jsx("code",{className:"font-mono",children:"rear"})," wraps before ",e.jsx("code",{className:"font-mono",children:"front"})," (e.g., ",e.jsx("code",{className:"font-mono",children:"front = 3, rear = 1"}),"), ",e.jsx("code",{className:"font-mono text-rose-300",children:"rear - front + 1"})," gives a negative number! Always add ",e.jsx("code",{className:"font-mono",children:"MAX"})," first:"]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300",children:"count = (rear - front + MAX) % MAX + 1;"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Checking ",e.jsx("code",{className:"font-mono text-rose-300",children:"rear == MAX - 1"}),":"]})," Disables wrap-around and recreates False Full."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting ",e.jsx("code",{className:"font-mono text-rose-300",children:"front == rear"})," reset:"]})," Removing the last item must reset both indices to ",e.jsx("code",{className:"font-mono",children:"-1"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Printing ",e.jsx("code",{className:"font-mono text-rose-300",children:"for (i = front; i <= rear; i++)"}),":"]})," Misses wrapped items; walk with ",e.jsx("code",{className:"font-mono",children:"i = (i + 1) % MAX"})," instead."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300 mb-4",children:"⏱️ Complexity & Space Efficiency Summary"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-400",children:[e.jsx("th",{className:"py-2.5 pr-4",children:"Implementation"}),e.jsx("th",{className:"py-2.5 pr-4",children:"enqueue()"}),e.jsx("th",{className:"py-2.5 pr-4",children:"dequeue()"}),e.jsx("th",{className:"py-2.5 pr-4",children:"peek()"}),e.jsx("th",{className:"py-2.5",children:"Space Behavior"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-rose-300",children:"Linear Array (No Shift)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 text-rose-400",children:"Wastes slots (False Full)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300",children:"Linear Array (Shift on Dequeue)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-rose-400",children:"O(N)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2.5 text-slate-300",children:"Reuses slots, slow dequeue"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300 font-bold",children:"Circular Array (Modulo)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(1)"}),e.jsx("td",{className:"py-2.5 text-emerald-300 font-bold",children:"Zero wasted slots"})]})]})]})]})]}),e.jsxs("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation (Linear Drift vs. Circular Modulo)"]}),e.jsx(ee,{code:ye,initialCode:ye,title:"circular_queue_demo.c"})]}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:Me})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:_e,title:"DSA Topic Note: Queue ADT, The Shifting Dilemma & Circular Queue Modulo Math"})}),e.jsx("section",{ref:A,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{})})]})]})}const Je=Object.freeze(Object.defineProperty({__proto__:null,default:Fe},Symbol.toStringTag,{value:"Module"})),$e=[{id:1,question:"What makes a Double-Ended Queue (Deque) different from a standard FIFO Queue?",options:["Elements can only be removed from the middle","Insertions and deletions are supported at both the front and the rear ends","Elements are automatically sorted by priority on insertion","It requires two separate stacks to store integers"],answer:"Insertions and deletions are supported at both the front and the rear ends",explanation:"A deque (double-ended queue) generalizes both stacks and queues by allowing O(1) push and pop operations at both ends (front and rear)."},{id:2,question:"Why is a circular array preferred over a plain linear array starting at index 0 for implementing a deque?",options:["A circular array eliminates the need for integer variables","A plain array requires O(N) shifting on push_front or pop_front, whereas a circular array does both in O(1)","A circular array automatically sorts negative numbers","A plain array cannot store more than 4 integers in C"],answer:"A plain array requires O(N) shifting on push_front or pop_front, whereas a circular array does both in O(1)",explanation:"In a plain array anchored at index 0, inserting or deleting at the front shifts every element. A circular array moves the front index modulo capacity in O(1) time."},{id:3,question:"In C, given a non-empty circular array deque of capacity N, what is the correct index update for push_front?",options:["front = (front + 1) % N","front = (front - 1) % N","front = (front - 1 + N) % N","front = (rear + 1) % N"],answer:"front = (front - 1 + N) % N",explanation:"Stepping backward from front = 0 gives -1. In C, -1 % N evaluates to -1, so adding N guarantees a non-negative wrap-around index N - 1."},{id:4,question:"If capacity N = 8 and currently front = 0, rear = 3, what does front become after one push_front operation?",options:["1","-1","7","4"],answer:"7",explanation:"Using front = (0 - 1 + 8) % 8 = 7 % 8 = 7. The front pointer wraps seamlessly from slot 0 to slot 7."},{id:5,question:"Why is writing front = (front - 1) % N dangerous in C when front == 0?",options:["The compiler automatically converts % into division","In C, (-1) % N evaluates to -1, causing an out-of-bounds negative array access","Modulo only works on floating-point numbers in C","It resets rear to 0 at the same time"],answer:"In C, (-1) % N evaluates to -1, causing an out-of-bounds negative array access",explanation:"C uses truncated division for %, so negative dividends produce negative remainders. Accessing data[-1] causes undefined behavior."},{id:6,question:"Given a non-empty circular deque of capacity N, what is the correct index update for push_rear?",options:["rear = (rear + 1) % N","rear = (rear - 1 + N) % N","rear = (front + 1) % N","rear = rear + N"],answer:"rear = (rear + 1) % N",explanation:"push_rear advances the rear pointer forward by one slot and wraps from N - 1 back to 0 using % N."},{id:7,question:"If capacity N = 6 and currently front = 2, rear = 5, what does rear become after push_rear?",options:["6","0","1","4"],answer:"0",explanation:"rear = (5 + 1) % 6 = 6 % 6 = 0. Rear wraps around to index 0 while front stays at index 2."},{id:8,question:"When popping from the rear of a circular deque with more than 1 element, how should rear be updated?",options:["rear = (rear + 1) % N","rear = (rear - 1 + N) % N","rear = front","rear = (rear + N) % 2"],answer:"rear = (rear - 1 + N) % N",explanation:"pop_rear steps rear one position backward. Adding N before % N ensures wrap-around from index 0 to index N - 1."},{id:9,question:"When popping from the front of a circular deque with more than 1 element, how should front be updated?",options:["front = (front - 1 + N) % N","front = (front + 1) % N","front = rear","front = 0"],answer:"front = (front + 1) % N",explanation:"pop_front discards the element at front and advances front clockwise (toward rear) using (front + 1) % N."},{id:10,question:"What must happen when pushing the very first element into an empty deque (where front == -1 and rear == -1)?",options:["Run front = (front - 1 + N) % N directly","Set both front = 0 and rear = 0 before storing the value","Set front = -1 and rear = 1","Trigger a resize immediately"],answer:"Set both front = 0 and rear = 0 before storing the value",explanation:"With sentinel -1, applying modulo directly would yield (-1 - 1 + N) % N = N - 2. Empty insertion must initialize front = 0 and rear = 0."},{id:11,question:"What should happen when popping the last remaining element (size == 1, or front == rear) from a circular deque?",options:["Increment rear by 1","Reset front = -1 and rear = -1 (and size = 0)","Leave front and rear unchanged so size becomes -1","Free the entire underlying array"],answer:"Reset front = -1 and rear = -1 (and size = 0)",explanation:"Resetting front and rear to -1 restores the canonical empty state so subsequent insertions work cleanly."},{id:12,question:"If you do NOT keep a size variable and use all N slots with sentinel -1 for empty, what condition detects a FULL circular deque?",options:["front == rear","(rear + 1) % N == front","rear == N - 1","front == 0"],answer:"(rear + 1) % N == front",explanation:"When advancing rear clockwise by one slot collides with front, every slot in the N-element ring is occupied."},{id:13,question:"Which advantage does tracking an explicit integer `size` field provide in a circular deque?",options:["It turns O(N) operations into O(N^2)","Empty (size == 0) and full (size == capacity) are unambiguous without wasting a sentinel slot","It removes the need to store a front index","It prevents integer overflow in the stored elements"],answer:"Empty (size == 0) and full (size == capacity) are unambiguous without wasting a sentinel slot",explanation:"With size tracked, full vs empty never collide at front == rear, all capacity slots are usable, and logical traversal is a simple loop i = 0 .. size - 1."},{id:14,question:"In a circular deque of capacity N with explicit `size`, how do you access the i-th logical element from the front (0 <= i < size)?",options:["data[i]","data[(front + i) % N]","data[(rear + i) % N]","data[(front - i) % N]"],answer:"data[(front + i) % N]",explanation:"Starting at front and stepping forward i positions modulo N visits every logical element from front (i=0) to rear (i=size-1) in O(1) random access."},{id:15,question:"Why is simply calling realloc(data, 2 * N * sizeof(int)) WITHOUT unwrapping wrong when a circular deque is wrapped (rear < front)?",options:["realloc() cannot double an integer array","Modulo 2*N arithmetic will see uninitialized gaps between rear and front, corrupting logical order","realloc() always zeroes out indices 0 to N-1","front automatically becomes negative after realloc()"],answer:"Modulo 2*N arithmetic will see uninitialized gaps between rear and front, corrupting logical order",explanation:"If front=2, rear=1 in N=4, doubling to N=8 leaves indices 4..7 uninitialized while (rear+1)%8 = 2 collides with front! You must unwrap elements into 0..size-1."},{id:16,question:"After correctly resizing and unwrapping a full circular deque of `size` elements into a new buffer of capacity `2 * N`, what are the new front and rear indices?",options:["front = 0, rear = size - 1","front = N, rear = 2 * N - 1","front = rear = 0","front = size - 1, rear = 0"],answer:"front = 0, rear = size - 1",explanation:"Unwrapping copies logical element i from (front + i) % N into new_data[i], placing the deque cleanly at [0 .. size - 1] with front = 0 and rear = size - 1."},{id:17,question:"Suppose capacity N = 4, front = 2, rear = 1, and data = [30, 40, 10, 20]. What is the logical order after unwrapping into a new array of capacity 8?",options:["[30, 40, 10, 20, _, _, _, _]","[10, 20, 30, 40, _, _, _, _]","[20, 10, 40, 30, _, _, _, _]","[_, _, _, _, 10, 20, 30, 40]"],answer:"[10, 20, 30, 40, _, _, _, _]",explanation:"Reading from front=2 modulo 4 gives indices 2 (10), 3 (20), 0 (30), 1 (40). Unwrapping places [10, 20, 30, 40] at indices 0..3."},{id:18,question:"What is the amortized time complexity of push_front and push_rear in a dynamic circular array deque that doubles capacity when full?",options:["O(N) amortized","O(log N) amortized","O(1) amortized","O(N^2) amortized"],answer:"O(1) amortized",explanation:"Resizing takes O(N) work, but because capacity doubles each time, N insertions happen between resizes, averaging out to O(1) per push."},{id:19,question:"How can a single Deque behave identically to a LIFO Stack?",options:["Use push_rear and pop_front","Use push_rear and pop_rear (or push_front and pop_front)","Use push_front and pop_rear","Only call peek_front"],answer:"Use push_rear and pop_rear (or push_front and pop_front)",explanation:"Inserting and removing from the same end produces Last-In, First-Out (LIFO) Stack behavior."},{id:20,question:"How can a single Deque behave identically to a standard FIFO Queue?",options:["Use push_rear and pop_rear","Use push_front and pop_front","Use push_rear and pop_front (or push_front and pop_rear)","Resize on every push"],answer:"Use push_rear and pop_front (or push_front and pop_rear)",explanation:"Inserting at one end and removing from the opposite end produces First-In, First-Out (FIFO) Queue behavior."},{id:21,question:"In an input-restricted deque, which operations are permitted?",options:["Insertion at both ends, deletion at only one end","Insertion at only one end, deletion at both ends","Insertion and deletion only at the front","Random insertion at the middle index"],answer:"Insertion at only one end, deletion at both ends",explanation:"An input-restricted deque allows push at only one end while supporting pop at both front and rear."},{id:22,question:"In an output-restricted deque, which operations are permitted?",options:["Deletion at only one end, insertion at both ends","Deletion at both ends, insertion at only one end","Neither front nor rear deletion is allowed","Only pop_rear is allowed and no push"],answer:"Deletion at only one end, insertion at both ends",explanation:"An output-restricted deque permits push at both ends while restricting pop to a single end."},{id:23,question:"Which classic algorithm relies on a monotonic deque to compute the maximum of every contiguous subarray of size K in O(N) total time?",options:["Binary Search","Sliding Window Maximum","Bubble Sort","Depth-First Search"],answer:"Sliding Window Maximum",explanation:"Sliding Window Maximum pops out-of-window indices from the front and smaller/dominated elements from the rear, keeping candidates monotonic in O(N) total time."},{id:24,question:"If capacity N = 5, front = 1, rear = 1, and size = 1, what happens if we call pop_rear()?",options:["rear becomes 0 and front stays 1","Both front and rear become -1 and size becomes 0","front becomes 2 and rear stays 1","Underflow occurs because size is 1"],answer:"Both front and rear become -1 and size becomes 0",explanation:"When size == 1, the single element is removed and both front and rear reset to -1 so the deque is properly marked empty."},{id:25,question:"In a work-stealing parallel scheduler, each worker thread maintains a deque of tasks. Which end does the owner thread use vs. a stealing thread?",options:["Both threads push and pop from the front simultaneously","The owner pushes/pops its local end (e.g., rear) like a stack, while idle thieves steal from the opposite end (front)","The owner only reads and never pushes tasks","Thieves always resize the deque before stealing"],answer:"The owner pushes/pops its local end (e.g., rear) like a stack, while idle thieves steal from the opposite end (front)",explanation:"Operating on opposite ends minimizes contention and improves cache locality for the owner while letting idle threads steal older tasks from the other end."}],We=`================================================================================\r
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
`,Ne=`#include <stdio.h>\r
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
`,te=8,je=()=>{const x=Array(te).fill(null);return x[0]=20,x[1]=35,x[2]=50,{buffer:x,capacity:te,front:0,rear:2,size:3,lastOpIdx:null}};function Be(){const x=g.useRef([]),a=je(),[s,i]=g.useState(a.buffer),[n,l]=g.useState(a.capacity),[h,c]=g.useState(a.front),[N,t]=g.useState(a.rear),[p,b]=g.useState(a.size),[C,u]=g.useState(a.lastOpIdx),[P,L]=g.useState(""),[T,w]=g.useState("Ready at front = 0, rear = 2, N = 8. Click 'Push Front' to watch front wrap from 0 to 7!"),[$,O]=g.useState("Circular Deque initialized with [20, 35, 50] at indices 0..2. Try Push Front to see (0 - 1 + 8) % 8 = 7.");g.useEffect(()=>{const m=new IntersectionObserver(k=>{k.forEach(q=>{q.isIntersecting&&q.target.classList.add("is-visible")})},{threshold:.08});return x.current.forEach(k=>{k&&m.observe(k)}),()=>m.disconnect()},[]);const d=m=>{m&&!x.current.includes(m)&&x.current.push(m)},j=()=>{if(P.trim()!==""){const m=parseInt(P,10);if(!isNaN(m))return m}return Math.floor(Math.random()*89+10)},y=m=>p===0?!1:h<=N?m>=h&&m<=N:m>=h||m<=N,A=()=>{const m=[];for(let k=0;k<p;k++){const q=(h+k)%n;m.push({logicalIdx:k,physicalIdx:q,val:s[q]})}return m},B=()=>{if(p===n){w(`FULL! size (${p}) == N (${n}). Double capacity or pop first.`),O(`Buffer is full (${p}/${n}). Click "Double Capacity (Resize 2x)" to unwrap into a ${n*2}-slot buffer, or pop an element.`);return}const m=j(),k=[...s];if(p===0)k[0]=m,i(k),c(0),t(0),b(1),u(0),w("Empty deque: front = 0, rear = 0 (first element placed at slot 0)"),O(`Push Front (${m}) on empty deque: initialized front = 0, rear = 0.`);else{const q=(h-1+n)%n;k[q]=m,i(k),c(q),b(p+1),u(q),w(`front = (front - 1 + N) % N  →  (${h} - 1 + ${n}) % ${n} = ${q}`),O(h===0?`Wrap-around Push Front (${m})! Because front was 0, adding N (${n}) kept it non-negative and wrapped cleanly to slot ${q}.`:`Push Front (${m}): stepped backward to slot ${q} in O(1) without shifting any elements.`)}L("")},z=()=>{if(p===n){w(`FULL! size (${p}) == N (${n}). Double capacity or pop first.`),O(`Buffer is full (${p}/${n}). Click "Double Capacity (Resize 2x)" to unwrap into a ${n*2}-slot buffer, or pop an element.`);return}const m=j(),k=[...s];if(p===0)k[0]=m,i(k),c(0),t(0),b(1),u(0),w("Empty deque: front = 0, rear = 0 (first element placed at slot 0)"),O(`Push Rear (${m}) on empty deque: initialized front = 0, rear = 0.`);else{const q=(N+1)%n;k[q]=m,i(k),t(q),b(p+1),u(q),w(`rear = (rear + 1) % N  →  (${N} + 1) % ${n} = ${q}`),O(N===n-1?`Wrap-around Push Rear (${m})! Stepping past ${n-1} wrapped rear back to slot 0.`:`Push Rear (${m}): advanced rear to slot ${q} in O(1).`)}L("")},v=()=>{if(p===0){w("UNDERFLOW! size == 0, nothing to pop from front."),O("Cannot Pop Front: the circular deque is currently empty."),u(null);return}const m=s[h],k=[...s];if(k[h]=null,p===1)i(k),c(-1),t(-1),b(0),u(null),w("size == 1: removed last item, reset front = -1, rear = -1"),O(`Pop Front (${m}): removed the final element and reset front = rear = -1.`);else{const q=(h+1)%n;i(k),c(q),b(p-1),u(h),w(`front = (front + 1) % N  →  (${h} + 1) % ${n} = ${q}`),O(h===n-1?`Pop Front (${m}): wrapped front from slot ${n-1} back to slot 0.`:`Pop Front (${m}): moved front forward from slot ${h} to slot ${q}.`)}},I=()=>{if(p===0){w("UNDERFLOW! size == 0, nothing to pop from rear."),O("Cannot Pop Rear: the circular deque is currently empty."),u(null);return}const m=s[N],k=[...s];if(k[N]=null,p===1)i(k),c(-1),t(-1),b(0),u(null),w("size == 1: removed last item, reset front = -1, rear = -1"),O(`Pop Rear (${m}): removed the final element and reset front = rear = -1.`);else{const q=(N-1+n)%n;i(k),t(q),b(p-1),u(N),w(`rear = (rear - 1 + N) % N  →  (${N} - 1 + ${n}) % ${n} = ${q}`),O(N===0?`Pop Rear (${m}): wrapped rear backward from slot 0 to slot ${q}.`:`Pop Rear (${m}): stepped rear backward from slot ${N} to slot ${q}.`)}},D=()=>{if(n>=16){O("Simulator cap reached (N = 16) to keep all ring slots readable on screen.");return}const m=n*2,k=Array(m).fill(null);for(let q=0;q<p;q++)k[q]=s[(h+q)%n];i(k),l(m),c(p===0?-1:0),t(p===0?-1:p-1),u(null),w(`Resize ${n} → ${m}: unwrapped new_data[i] = old_data[(front + i) % ${n}] for i = 0..${Math.max(p-1,0)}`),O(p===0?`Doubled capacity to ${m} slots (buffer empty).`:`Resized to N = ${m} and unwrapped ${p} elements cleanly into indices 0..${p-1} (front = 0, rear = ${p-1}).`)},M=()=>{const m=Array(te).fill(null);m[6]=11,m[7]=22,m[0]=33,m[1]=44,i(m),l(te),c(6),t(1),b(4),u(null),w("Wrapped State Loaded: front = 6, rear = 1 (logical order: 11 → 22 → 33 → 44)"),O("Loaded wrapped deque where rear (1) sits behind front (6) in physical memory! Try Double Capacity or Pop Rear to observe wrap-around.")},R=()=>{const m=je();i(m.buffer),l(m.capacity),c(m.front),t(m.rear),b(m.size),u(null),L(""),w("Reset to front = 0, rear = 2, N = 8. Click 'Push Front' to watch front wrap from 0 to 7!"),O("Circular Deque reset to [20, 35, 50] at slots 0..2.")},_=A(),r=360,o=r/2,f=r/2,S=118,E=n===8?24:16,W=n===8?35:26,ie=n===8?36:27;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🔁"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 3"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Double-Ended Queue (Deque): Circular Array Implementation & Dynamic Two-Way Buffer Mechanics"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Grow and shrink a contiguous array from ",e.jsx("strong",{children:"both"})," ends in O(1) time using wrap-around modulo arithmetic—and learn how to unwrap the ring cleanly when capacity doubles."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🚉"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Circular Two-Door Shuttle Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Two Doors, One Track"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine an 8-coach circular rail loop at Barrackpore depot. Passengers can board or exit at ",e.jsx("strong",{children:"both"})," the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"front"})," door and the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"rear"})," door—making a Deque both a Stack and a Queue in one structure."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Why Modulo Wraps Around"}),e.jsxs("p",{className:"leading-relaxed",children:["If coaches occupy slots ",e.jsx("code",{className:"font-mono text-sky-300",children:"0, 1, 2"})," and a VIP boards at the front, we never shove every coach right! We simply step ",e.jsx("code",{className:"font-mono text-amber-300",children:"front"})," backward around the ring from slot ",e.jsx("code",{className:"font-mono",children:"0"})," to slot ",e.jsx("code",{className:"font-mono",children:"7"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Unwrapping When Full"}),e.jsxs("p",{className:"leading-relaxed",children:["When all 8 coaches fill up, we lay down a 16-coach track and march passengers in order from ",e.jsx("code",{className:"font-mono text-cyan-300",children:"front"})," to ",e.jsx("code",{className:"font-mono text-emerald-300",children:"rear"})," into fresh slots ",e.jsx("code",{className:"font-mono",children:"0..7"})," before expanding again."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Sir, my ',e.jsx("code",{className:"text-rose-300 font-mono",children:"push_front"})," crashed with a segmentation fault as soon as ",e.jsx("code",{className:"font-mono",children:"front"})," reached ",e.jsx("code",{className:"font-mono",children:"0"}),". I wrote ",e.jsx("code",{className:"text-rose-300 font-mono",children:"front = (front - 1) % N"}),"—shouldn't ",e.jsx("code",{className:"font-mono",children:"-1 % 8"})," be ",e.jsx("code",{className:"font-mono",children:"7"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Classic C trap! In mathematics, modulo wraps to 7, but in C, the ',e.jsx("code",{className:"font-mono",children:"%"})," operator gives a truncated remainder—so ",e.jsx("code",{className:"text-rose-300 font-mono",children:"-1 % 8"})," evaluates to ",e.jsx("code",{className:"text-rose-300 font-mono",children:"-1"}),"! Always add ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"+ N"})," first: ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(front - 1 + N) % N"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Debangshu:"})," ",e.jsxs("em",{children:['"And what about when ',e.jsx("code",{className:"font-mono",children:"size == N"})," and we call ",e.jsx("code",{className:"font-mono",children:"realloc"}),' to double capacity?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Swadeep:"})," ",e.jsxs("em",{children:['"I tried raw ',e.jsx("code",{className:"font-mono",children:"realloc"})," yesterday and my data scrambled! Because when ",e.jsx("code",{className:"font-mono",children:"rear < front"}),", the wrapped tail sits before ",e.jsx("code",{className:"font-mono",children:"front"}),'."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"Exactly! So during resize we allocate ',e.jsx("code",{className:"font-mono",children:"2 * N"}),", copy ",e.jsx("code",{className:"font-mono",children:"old[(front + i) % N]"})," into ",e.jsx("code",{className:"font-mono",children:"new[i]"}),", and reset ",e.jsx("code",{className:"font-mono",children:"front = 0, rear = size - 1"}),'!"']})]})]})]})]})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🎡"})," Circular Array Deque Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Execute ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Push/Pop Front"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Push/Pop Rear"})," to observe wrap-around modulo index arithmetic and dynamic unwrapping."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300",children:["N: ",e.jsx("strong",{className:"text-white",children:n})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["front: ",e.jsx("strong",{className:"text-white",children:h})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400",children:["rear: ",e.jsx("strong",{className:"text-white",children:N})]}),e.jsxs("span",{className:"px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-400",children:["size: ",e.jsxs("strong",{className:"text-white",children:[p,"/",n]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",children:[e.jsx("div",{className:"lg:col-span-6 flex justify-center bg-slate-950/90 border border-slate-800 rounded-2xl p-4",children:e.jsxs("svg",{viewBox:`0 0 ${r} ${r}`,className:"w-full max-w-[330px] h-auto select-none","aria-label":"Circular array deque ring diagram",children:[e.jsx("circle",{cx:o,cy:f,r:S,fill:"none",stroke:"#1e293b",strokeWidth:"2",strokeDasharray:"5 5"}),e.jsx("text",{x:o,y:f-14,textAnchor:"middle",className:"fill-slate-400 text-[11px] font-mono",children:"Circular Ring"}),e.jsx("text",{x:o,y:f+6,textAnchor:"middle",className:"fill-cyan-300 text-sm font-bold font-mono",children:p===0?"EMPTY":p===n?"FULL":`${p} / ${n} USED`}),e.jsx("text",{x:o,y:f+24,textAnchor:"middle",className:"fill-slate-400 text-[11px] font-mono",children:p>0&&N<h?"wrapped: rear < front":"contiguous or empty"}),s.map((m,k)=>{const q=-Math.PI/2+2*Math.PI*k/n,Y=o+S*Math.cos(q),H=f+S*Math.sin(q),re=o+(S+W)*Math.cos(q),we=f+(S+W)*Math.sin(q),le=o+(S-ie)*Math.cos(q),de=f+(S-ie)*Math.sin(q),ce=y(k),pe=C===k,G=p>0&&h===k,Q=p>0&&N===k;let ne="#0f172a",se="#334155";return ce&&(ne="#083344",se="#22d3ee"),pe&&(ne="#451a03",se="#f59e0b"),e.jsxs("g",{children:[e.jsx("circle",{cx:Y,cy:H,r:E,fill:ne,stroke:se,strokeWidth:pe?"2.5":"1.8"}),e.jsx("text",{x:Y,y:H+4,textAnchor:"middle",className:`font-mono font-bold ${n===8?"text-xs":"text-[10px]"} ${ce?"fill-white":"fill-slate-600"}`,children:m!==null?m:"—"}),e.jsxs("text",{x:re,y:we+4,textAnchor:"middle",className:"fill-slate-400 text-[10px] font-mono",children:["[",k,"]"]}),(G||Q)&&e.jsxs("g",{children:[e.jsx("rect",{x:le-(G&&Q?15:10),y:de-9,width:G&&Q?30:20,height:18,rx:5,fill:G&&Q?"#7c3aed":G?"#0891b2":"#059669"}),e.jsx("text",{x:le,y:de+4,textAnchor:"middle",className:"fill-white text-[10px] font-bold font-mono",children:G&&Q?"F,R":G?"F":"R"})]})]},k)})]})}),e.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[e.jsxs("div",{className:"bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono uppercase tracking-wider text-amber-400",children:"Live Modulo Index Calculation"}),e.jsx("div",{className:"font-mono text-xs sm:text-sm text-amber-200 break-words",children:T})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"Logical Order (Front → Rear)"}),e.jsxs("span",{className:"text-slate-500",children:["via (front + i) % ",n]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 min-h-[38px]",children:_.length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500 italic",children:"<empty deque>"}):_.map((m,k)=>e.jsxs(ke.Fragment,{children:[e.jsxs("div",{className:"px-2.5 py-1 rounded-lg bg-cyan-950/70 border border-cyan-600/50 text-xs font-mono text-white flex items-center gap-1.5",children:[e.jsx("span",{children:m.val}),e.jsxs("span",{className:"text-[10px] text-cyan-300",children:["@",m.physicalIdx]})]}),k+1<_.length&&e.jsx("span",{className:"text-slate-500 font-mono text-xs",children:"→"})]},`${m.physicalIdx}-${k}`))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-xs font-mono text-sky-400 font-bold",children:["Physical Backing Array in C: ",e.jsxs("code",{className:"text-slate-300",children:["data[0..",n-1,"]"]})]}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-8 gap-1.5",children:s.map((m,k)=>{const q=y(k),Y=p>0&&h===k,H=p>0&&N===k,re=C===k;return e.jsxs("div",{className:`rounded-lg p-1.5 text-center font-mono border transition ${re?"bg-amber-950/70 border-amber-500 text-amber-100":q?"bg-slate-900 border-cyan-700/60 text-white":"bg-slate-950 border-slate-800/80 text-slate-600"}`,children:[e.jsxs("div",{className:"text-[10px] text-slate-500",children:["[",k,"]"]}),e.jsx("div",{className:"text-xs font-bold",children:m!==null?m:"—"}),e.jsx("div",{className:"text-[9px] h-3",children:Y&&H?e.jsx("span",{className:"text-purple-400 font-bold",children:"F,R"}):Y?e.jsx("span",{className:"text-cyan-400 font-bold",children:"F"}):H?e.jsx("span",{className:"text-emerald-400 font-bold",children:"R"}):""})]},k)})})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-2",children:[e.jsx("input",{type:"number",value:P,onChange:m=>L(m.target.value),placeholder:"Value (opt)",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-200 focus:outline-none focus:border-cyan-500 font-mono w-32"}),e.jsx("button",{onClick:B,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"← Push Front"}),e.jsx("button",{onClick:z,className:"px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Push Rear →"}),e.jsx("button",{onClick:v,className:"px-3.5 py-2 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 border border-sky-700 font-semibold text-xs sm:text-sm transition",children:"Pop Front"}),e.jsx("button",{onClick:I,className:"px-3.5 py-2 rounded-xl bg-rose-950 hover:bg-rose-900 text-rose-200 border border-rose-700 font-semibold text-xs sm:text-sm transition",children:"Pop Rear"}),e.jsx("button",{onClick:D,disabled:n>=16,className:"px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Double Capacity (2x)"}),e.jsx("button",{onClick:M,className:"px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-700 font-semibold text-xs sm:text-sm transition",children:"Preset: Wrapped Ring"}),e.jsx("button",{onClick:R,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset (N=8)"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:$})]})]})}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Common Mistakes"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Backward Wrap: Push Front & Pop Rear"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Stepping backward in C requires adding ",e.jsx("code",{className:"font-mono text-emerald-300",children:"N"})," before applying ",e.jsx("code",{className:"font-mono",children:"% N"})," so index ",e.jsx("code",{className:"font-mono",children:"0"})," wraps cleanly to ",e.jsx("code",{className:"font-mono",children:"N - 1"})," instead of ",e.jsx("code",{className:"font-mono text-rose-300",children:"-1"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300",children:["front = (front - 1 + N) % N; // push_front",e.jsx("br",{}),"rear  = (rear  - 1 + N) % N; // pop_rear"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Forward Wrap: Push Rear & Pop Front"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Moving clockwise simply adds ",e.jsx("code",{className:"font-mono",children:"1"})," modulo ",e.jsx("code",{className:"font-mono",children:"N"}),". When index ",e.jsx("code",{className:"font-mono",children:"N - 1"})," increments, ",e.jsx("code",{className:"font-mono",children:"N % N"})," lands back on ",e.jsx("code",{className:"font-mono",children:"0"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300",children:["rear  = (rear  + 1) % N; // push_rear",e.jsx("br",{}),"front = (front + 1) % N; // pop_front"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Dynamic Resize = Unwrap, Not Raw realloc()"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{className:"font-mono",children:"size == capacity"}),", allocate ",e.jsx("code",{className:"font-mono",children:"2 * capacity"}),", copy elements in logical order, free the old buffer, and reset ",e.jsx("code",{className:"font-mono",children:"front = 0"}),", ",e.jsx("code",{className:"font-mono",children:"rear = size - 1"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300",children:["for (int i = 0; i < size; i++)",e.jsx("br",{}),"  new_data[i] = old_data[(front + i) % cap];"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"C negative modulo:"})," Writing ",e.jsx("code",{className:"font-mono text-rose-300",children:"(front - 1) % N"})," yields ",e.jsx("code",{className:"font-mono",children:"-1"})," when ",e.jsx("code",{className:"font-mono",children:"front == 0"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Empty first insert:"})," Always set ",e.jsx("code",{className:"font-mono",children:"front = 0; rear = 0;"})," when ",e.jsx("code",{className:"font-mono",children:"size == 0"})," instead of applying modulo on ",e.jsx("code",{className:"font-mono",children:"-1"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Last-item pop:"})," When ",e.jsx("code",{className:"font-mono",children:"size == 1"}),", reset both ",e.jsx("code",{className:"font-mono",children:"front = -1"})," and ",e.jsx("code",{className:"font-mono",children:"rear = -1"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400 mb-3",children:"⏱️ Time & Space Complexity Summary"}),e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation"}),e.jsx("th",{className:"py-2 pr-4",children:"Fixed Circular Array"}),e.jsx("th",{className:"py-2 pr-4",children:"Dynamic Circular Array"}),e.jsx("th",{className:"py-2",children:"Notes"})]})}),e.jsxs("tbody",{className:"text-slate-200 divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"push_front / push_rear"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1) amortized"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"O(N) only on 2x resize & unwrap"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"pop_front / pop_rear"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"Single pointer increment/decrement mod N"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"peek_front / peek_rear"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"Direct array lookup at front or rear"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 text-cyan-300",children:"Random access [i]"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 pr-4 text-emerald-300",children:"O(1)"}),e.jsx("td",{className:"py-2 text-slate-400 font-sans",children:"Via data[(front + i) % capacity]"})]})]})]})]})]}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(ee,{code:Ne,initialCode:Ne,title:"deque_demo.c"})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:$e})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:We,title:"DSA Topic Note: Double-Ended Queue (Deque) — Circular Array & Dynamic Two-Way Buffer"})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{})})]})]})}const et=Object.freeze(Object.defineProperty({__proto__:null,default:Be},Symbol.toStringTag,{value:"Module"})),Ue=[{id:1,question:"What is the Next Greater Element (NGE) for each item in the array [4, 5, 2, 10, 8]?",options:["[5, 10, 10, -1, -1]","[5, 10, 8, -1, -1]","[5, 2, 10, 8, -1]","[10, 10, 10, -1, -1]"],answer:"[5, 10, 10, -1, -1]",explanation:"4's first greater element to the right is 5; 5's is 10; 2's is 10; 10 and 8 have no greater elements to their right, so both become -1."},{id:2,question:"When scanning left-to-right to solve Next Greater Element, what invariant does the monotonic stack maintain from bottom to top?",options:["Monotonic decreasing (non-increasing) values","Strictly increasing values","Values sorted by absolute magnitude","Values alternating between odd and even"],answer:"Monotonic decreasing (non-increasing) values",explanation:"Whenever a larger element arrives, it pops all smaller elements from the top. Thus the remaining elements on the stack stay in decreasing (non-increasing) order from bottom to top."},{id:3,question:"Why is the monotonic stack solution for Next Greater Element O(n) despite having a while-loop inside a for-loop?",options:["Each array index is pushed once and popped at most once, giving at most 2n stack operations","The while-loop runs at most log(n) times per element","The compiler automatically parallelizes the inner loop","The stack size never exceeds 2 elements"],answer:"Each array index is pushed once and popped at most once, giving at most 2n stack operations",explanation:"By amortized analysis, every index enters the stack once and leaves at most once. Even if one iteration pops multiple items, those popped items can never be popped again."},{id:4,question:"What is the worst-case time complexity of the naive nested-loop brute force approach for Next Greater Element?",options:["O(n^2)","O(n log n)","O(n)","O(2^n)"],answer:"O(n^2)",explanation:"On a strictly decreasing array like [5, 4, 3, 2, 1], each element scans all remaining elements to its right, resulting in n(n-1)/2 comparisons."},{id:5,question:"Why do we normally push array indices instead of array values onto the monotonic stack?",options:["So we can write the answer directly into nge[popped_index] and handle duplicate values safely","Because C stacks cannot store negative numbers","Because indices take fewer CPU registers than integers","Because values cannot be compared inside a while-loop"],answer:"So we can write the answer directly into nge[popped_index] and handle duplicate values safely",explanation:"Storing indices identifies the exact position to fill in the output array, disambiguates duplicate values, and also supports distance calculations like (i - popped_index)."},{id:6,question:"What is the exact pop condition inside the left-to-right NGE loop when looking for a STRICTLY greater element?",options:["top >= 0 && arr[stack[top]] < arr[i]","top >= 0 && arr[stack[top]] <= arr[i]","top >= 0 && arr[stack[top]] > arr[i]","arr[stack[top]] < arr[i] && top >= 0"],answer:"top >= 0 && arr[stack[top]] < arr[i]",explanation:"We must check top >= 0 first to avoid out-of-bounds access, and use strict '<' so equal values do not falsely count as 'strictly greater'."},{id:7,question:"What happens if you accidentally write `arr[stack[top]] < arr[i] && top >= 0` in C?",options:["When top is -1, C evaluates arr[stack[-1]] first, causing undefined behavior or a crash","C automatically swaps the two conditions during optimization","The loop simply skips the first element safely","It reverses the output array"],answer:"When top is -1, C evaluates arr[stack[-1]] first, causing undefined behavior or a crash",explanation:"Logical AND (&&) evaluates left-to-right. Guarding `top >= 0` first ensures `stack[top]` is only read when the stack is non-empty."},{id:8,question:"For the input [5, 5, 10], what should the Next Greater Element output be?",options:["[10, 10, -1]","[5, 10, -1]","[-1, 10, -1]","[10, -1, -1]"],answer:"[10, 10, -1]",explanation:"The first 5 is NOT strictly smaller than the second 5, so both 5s wait on the stack until 10 arrives and pops both of them."},{id:9,question:"If you used `<=` instead of `<` in the pop condition for [5, 5, 10], what buggy output would you get?",options:["[5, 10, -1]","[10, 10, -1]","[-1, -1, -1]","[10, 5, -1]"],answer:"[5, 10, -1]",explanation:"Using `<=` causes the second 5 to pop the first 5 and record 5 as its Next Greater Element, which is incorrect because 5 is not strictly greater than 5."},{id:10,question:"What does it mean if an index remains on the stack after the main for-loop finishes?",options:["No element to its right is strictly greater than it, so its NGE is -1","It is smaller than every element in the array","It was a duplicate element that got skipped","Its NGE is the first element of the array"],answer:"No element to its right is strictly greater than it, so its NGE is -1",explanation:"Only elements that never encountered a larger element to their right survive on the stack until the end; their NGE must be set to -1."},{id:11,question:"During the trace of [4, 5, 2, 10, 8], which elements are on the stack right after processing index 2 (value 2)?",options:["[5, 2] (indices 1 and 2)","[4, 5, 2] (indices 0, 1, 2)","[2] (index 2 only)","[5] (index 1 only)"],answer:"[5, 2] (indices 1 and 2)",explanation:"5 already popped 4 earlier. Then 2 is smaller than 5, so 2 does not pop 5 and sits on top of 5: stack holds indices 1 (val 5) and 2 (val 2)."},{id:12,question:"In [4, 5, 2, 10, 8], how many elements get popped when index 3 (value 10) is processed?",options:["2 elements (values 2 and 5)","1 element (value 2 only)","3 elements (values 4, 5, and 2)","0 elements"],answer:"2 elements (values 2 and 5)",explanation:"When 10 arrives, the stack holds [5, 2]. First 2 (< 10) pops with NGE=10, then 5 (< 10) pops with NGE=10. Value 4 was already popped when 5 arrived."},{id:13,question:"Which input array causes the monotonic decreasing stack to reach its maximum possible size of n?",options:["[9, 7, 5, 3, 1] (strictly decreasing)","[1, 3, 5, 7, 9] (strictly increasing)","[1, 9, 1, 9, 1] (alternating)","[4, 5, 2, 10, 8]"],answer:"[9, 7, 5, 3, 1] (strictly decreasing)",explanation:"In a strictly decreasing array, no incoming element is ever greater than the stack top, so nothing pops during the main loop and all n indices accumulate on the stack."},{id:14,question:"For the strictly increasing array [1, 3, 5, 7, 9], what is the maximum number of indices simultaneously on the stack at any point?",options:["1","2","5","0"],answer:"1",explanation:"Each new element immediately pops the previous single element on the stack before pushing itself, so the stack never holds more than 1 index at a time."},{id:15,question:"What is the auxiliary space complexity of the monotonic stack NGE algorithm in the worst case?",options:["O(n)","O(1)","O(log n)","O(n^2)"],answer:"O(n)",explanation:"If the input array is decreasing, all n indices sit on the stack simultaneously, requiring O(n) extra memory."},{id:16,question:"For [13, 7, 6, 12], what is the Next Greater Element array?",options:["[-1, 12, 12, -1]","[-1, -1, 12, -1]","[12, 12, 12, -1]","[-1, 6, 12, -1]"],answer:"[-1, 12, 12, -1]",explanation:"13 waits on the stack and never sees anything larger (-1). Both 7 and 6 wait until 12 arrives, which pops 6 and 7 and sets both their NGEs to 12. 12 finishes with -1."},{id:17,question:"How would you modify the monotonic stack pattern to find the Next SMALLER Element (first element to the right that is strictly smaller)?",options:["Maintain a monotonic INCREASING stack by popping while arr[stack[top]] > arr[i]","Reverse the input array and take negative square roots","Change stack[top--] to stack[++top]","Sort the array before pushing onto the stack"],answer:"Maintain a monotonic INCREASING stack by popping while arr[stack[top]] > arr[i]",explanation:"Flipping `<` to `>` pops elements strictly larger than arr[i], meaning arr[i] is their Next Smaller Element and the remaining stack stays monotonic increasing."},{id:18,question:"In the Daily Temperatures problem (find how many days until a warmer day), what value do you store in ans[popped_idx] when arr[i] pops popped_idx?",options:["i - popped_idx","arr[i]","arr[i] - arr[popped_idx]","popped_idx + 1"],answer:"i - popped_idx",explanation:"Because we push indices onto the monotonic decreasing stack, the waiting distance in days is simply current index i minus popped_idx."},{id:19,question:"What happens if you allocate `stack` and `nge` with `malloc` in C and forget `free(stack)` inside `find_next_greater_elements`?",options:["The helper stack memory is leaked on every function call","The C compiler refuses to compile with any flags","The returned nge array becomes corrupted automatically","The OS frees stack inside the for-loop"],answer:"The helper stack memory is leaked on every function call",explanation:"Once `find_next_greater_elements` returns, the local pointer `stack` goes out of scope. If it wasn't freed before returning, that heap block is leaked."},{id:20,question:"If you trace [4, 5, 2, 10, 8] using the index-based monotonic stack, what are the exact push and pop counts across the entire run (including cleanup)?",options:["5 pushes and 5 pops (10 total operations)","5 pushes and 3 pops (8 total operations)","10 pushes and 5 pops (15 total operations)","25 comparisons total"],answer:"5 pushes and 5 pops (10 total operations)",explanation:"All 5 indices are pushed once (5 pushes). Three indices (0, 2, 1) pop during the loop and two leftover indices (4, 3) pop during cleanup, totaling 5 pops."},{id:21,question:"Which variation finds Next Greater Element in a CIRCULAR array (wrapping around from index n-1 back to 0)?",options:["Iterate i from 0 to 2*n - 1 using index (i % n), and only push indices during the first pass (i < n)","Run the normal loop once and copy nge[0] into nge[n-1]","Sort the array and binary search every element","Use a queue instead of a stack"],answer:"Iterate i from 0 to 2*n - 1 using index (i % n), and only push indices during the first pass (i < n)",explanation:"Simulating two passes with `i % n` lets elements near the end wrap around to resolve against earlier elements in O(2n) = O(n) time."},{id:22,question:"Can Next Greater Element also be solved by scanning RIGHT-TO-LEFT with a monotonic decreasing stack?",options:["Yes: pop while top <= arr[i], peek top for nge[i] (or -1 if empty), then push arr[i]","No, monotonic stacks only work from left to right","Yes, but right-to-left scanning degrades to O(n^2)","Only if the array contains no negative numbers"],answer:"Yes: pop while top <= arr[i], peek top for nge[i] (or -1 if empty), then push arr[i]",explanation:"Scanning right-to-left keeps potential future candidates to the right on the stack. Popping values <= arr[i] leaves the closest strictly greater element right on top."},{id:23,question:"In the Stock Span problem (number of consecutive days before today with price <= today's price), which monotonic stack pattern applies?",options:["Previous Greater Element using a monotonic decreasing stack of indices","Next Smaller Element using a monotonic increasing stack","Sorting prices daily with Insertion Sort","Maintaining a FIFO queue of all historical prices"],answer:"Previous Greater Element using a monotonic decreasing stack of indices",explanation:"We pop all earlier days with price <= today's price so the stack top becomes the nearest Previous Greater day, giving span = i - stack[top] (or i + 1 if empty)."},{id:24,question:"What should `find_next_greater_elements` return for a single-element array `[42]`?",options:["[-1]","[42]","[0]","NULL"],answer:"[-1]",explanation:"Index 0 is pushed onto the stack during the loop and never finds a greater element to its right, so cleanup sets nge[0] = -1."},{id:25,question:"Why does the brute-force inner scan do wasted work that the monotonic stack avoids?",options:["Brute force repeatedly walks over smaller valleys that were already proven too small to be anyone's NGE","Brute force allocates too much heap memory on the stack","Brute force skips negative integers","Brute force requires sorting the array first"],answer:"Brute force repeatedly walks over smaller valleys that were already proven too small to be anyone's NGE",explanation:"Once a larger element arrives and pops smaller elements, those smaller 'valley' elements are retired permanently, so future elements never re-scan them."}],ze=`================================================================================\r
TOPIC 4: MONOTONIC STACK PATTERN - NEXT GREATER ELEMENT (NGE) IN O(N) TIME\r
Module : 001_003 - Stacks, Queues & Priority Buffers\r
Mentor : Sukanta Hui | Barrackpore Lab (DSA-C-101)\r
================================================================================\r
\r
1. WHAT IS THE NEXT GREATER ELEMENT (NGE) PROBLEM?\r
--------------------------------------------------------------------------------\r
Given an integer array arr[0 .. n-1], for every index i find the FIRST element\r
to its right (at some index j > i) such that arr[j] > arr[i].\r
If no such element exists to the right of index i, the answer for i is -1.\r
\r
Example:\r
  arr = [ 4,  5,  2, 10,  8 ]\r
  NGE = [ 5, 10, 10, -1, -1 ]\r
\r
Why not brute force?\r
  Brute force checks j = i+1 .. n-1 for every i using nested loops.\r
  Worst case (strictly decreasing array like [9, 7, 5, 3, 1]):\r
    (n-1) + (n-2) + ... + 1 = n(n-1)/2 comparisons -> O(N^2) time!\r
\r
--------------------------------------------------------------------------------\r
2. PLAIN-ENGLISH MENTAL MODEL: "WAITING LINE FOR A TALLER PERSON"\r
--------------------------------------------------------------------------------\r
Imagine students standing in a row facing RIGHT.\r
As we walk left-to-right from index 0 to n-1:\r
  - Everyone who STILL hasn't seen someone taller than themselves waits on a\r
    "Waiting Stack".\r
  - When a new student arr[i] arrives:\r
      * Any student at the TOP of the Waiting Stack who is SHORTER than arr[i]\r
        has just found their Next Greater Element!\r
      * They immediately record arr[i] as their NGE and LEAVE (pop from) the\r
        Waiting Stack.\r
      * Once the top of the stack is >= arr[i] (or the stack becomes empty),\r
        arr[i] joins the Waiting Stack at the top to wait for someone even\r
        taller later.\r
\r
Because shorter people get popped whenever a taller person arrives, the people\r
remaining on the Waiting Stack are ALWAYS sorted from TALLEST (bottom) to\r
SHORTEST (top):\r
  arr[stack[0]] >= arr[stack[1]] >= ... >= arr[stack[top]]\r
\r
This property is called a MONOTONIC DECREASING (NON-INCREASING) INVARIANT.\r
\r
--------------------------------------------------------------------------------\r
3. STEP-BY-STEP DRY RUN ON [4, 5, 2, 10, 8]\r
--------------------------------------------------------------------------------\r
We store INDICES on the stack (shown below as idx:val for clarity).\r
Initially: stack = [], nge = [?, ?, ?, ?, ?]\r
\r
  i = 0, val = 4:\r
    - Stack empty -> nothing to pop.\r
    - Push 0:4.\r
    - Stack: [0:4]\r
\r
  i = 1, val = 5:\r
    - Top is 0:4. Is 4 < 5? YES -> Pop 0:4, set nge[0] = 5!\r
    - Stack empty -> stop popping.\r
    - Push 1:5.\r
    - Stack: [1:5], nge = [5, ?, ?, ?, ?]\r
\r
  i = 2, val = 2:\r
    - Top is 1:5. Is 5 < 2? NO (5 >= 2, invariant already holds!).\r
    - Push 2:2.\r
    - Stack: [1:5, 2:2]\r
\r
  i = 3, val = 10:\r
    - Top is 2:2. Is 2 < 10? YES -> Pop 2:2, set nge[2] = 10!\r
    - Top is 1:5. Is 5 < 10? YES -> Pop 1:5, set nge[1] = 10!\r
    - Stack empty -> stop popping.\r
    - Push 3:10.\r
    - Stack: [3:10], nge = [5, 10, 10, ?, ?]\r
\r
  i = 4, val = 8:\r
    - Top is 3:10. Is 10 < 8? NO (10 >= 8).\r
    - Push 4:8.\r
    - Stack: [3:10, 4:8]\r
\r
  End of array (Cleanup):\r
    - Remaining indices on stack never saw anyone taller to their right.\r
    - Pop 4:8  -> nge[4] = -1\r
    - Pop 3:10 -> nge[3] = -1\r
\r
  Final Output: nge = [5, 10, 10, -1, -1]\r
  Total pushes = 5, Total pops = 5, Total stack operations = 10 (= 2 * N).\r
\r
--------------------------------------------------------------------------------\r
4. CORE C ALGORITHM (INDEX-BASED MONOTONIC DECREASING STACK)\r
--------------------------------------------------------------------------------\r
  int top = -1;\r
  for (int i = 0; i < n; i++) {\r
      while (top >= 0 && arr[stack[top]] < arr[i]) {\r
          nge[stack[top--]] = arr[i];\r
      }\r
      stack[++top] = i;\r
  }\r
  while (top >= 0) {\r
      nge[stack[top--]] = -1;\r
  }\r
\r
--------------------------------------------------------------------------------\r
5. WHY IS A WHILE-LOOP INSIDE A FOR-LOOP STILL O(N)? (AMORTIZED PROOF)\r
--------------------------------------------------------------------------------\r
Students often worry: "I see a while-loop inside a for-loop, isn't that O(N^2)?"\r
Look at the LIFETIME of each element i:\r
  1. Each index i is PUSHED onto the stack EXACTLY ONCE -> N pushes total.\r
  2. Once an index is POPPED, it NEVER re-enters the stack -> at most N pops.\r
  3. Even if one single element (like 100 in [50, 40, 30, 20, 10, 100]) pops\r
     many items in one step, those items can NEVER be popped again!\r
\r
Therefore, across the ENTIRE loop:\r
  Total stack operations <= N pushes + N pops = 2N = O(N) time!\r
\r
--------------------------------------------------------------------------------\r
6. WHY STORE INDICES INSTEAD OF VALUES?\r
--------------------------------------------------------------------------------\r
  1. Direct write-back: When popped, we immediately know nge[popped_idx] = arr[i].\r
  2. Handles duplicates safely: Two equal values like [5, 5, 10] have distinct\r
     indices (0 and 1), so both get their own exact answer in nge[0] and nge[1].\r
  3. Distance problems: Variations like Daily Temperatures (how many days until\r
     a warmer day?) need (i - popped_idx), which requires indices!\r
\r
--------------------------------------------------------------------------------\r
7. MONOTONIC STACK VARIATIONS CHEAT SHEET\r
--------------------------------------------------------------------------------\r
  Problem                       | Scan Direction | Stack Order (Bottom->Top) | Pop Condition\r
  ------------------------------+----------------+---------------------------+-----------------------\r
  Next Greater Element (Right)  | Left to Right  | Decreasing (arr[top]>=cur)| arr[stack[top]] <  cur\r
  Next Greater or Equal (Right) | Left to Right  | Strictly Decreasing       | arr[stack[top]] <= cur\r
  Next Smaller Element (Right)  | Left to Right  | Increasing (arr[top]<=cur)| arr[stack[top]] >  cur\r
  Prev Greater Element (Left)   | Left to Right* | Decreasing                | Pop <= cur, peek top!\r
  Circular Array NGE            | 2 * N pass     | Decreasing                | Use i % n (push if i<n)\r
\r
  *Note: You can also compute Next Greater Element by scanning Right-to-Left,\r
   popping all stack elements <= arr[i], peeking stack top as nge[i], then\r
   pushing arr[i]. Both directions run in O(N) time!\r
\r
--------------------------------------------------------------------------------\r
8. CORNER CASES & BEGINNER TRAPS\r
--------------------------------------------------------------------------------\r
  Trap 1: Using <= instead of < in the pop condition for NGE.\r
          For [5, 5, 10], the first 5's Next GREATER Element is 10, NOT 5!\r
          So 5 < 5 is FALSE -> do NOT pop equal values when looking for strictly\r
          greater elements. Use strict \`<\` (\`arr[stack[top]] < arr[i]\`).\r
\r
  Trap 2: Checking arr[stack[top]] BEFORE checking top >= 0.\r
          Always write \`top >= 0 && arr[stack[top]] < arr[i]\` (short-circuit AND).\r
          Flipping the order reads \`stack[-1]\` -> undefined behavior / segfault!\r
\r
  Trap 3: Forgetting leftover elements on the stack.\r
          In [9, 7, 5], nothing ever pops during the main loop! Always initialize\r
          \`nge\` to -1 or run the post-loop cleanup \`while (top >= 0)\`.\r
\r
  Trap 4: Pushing values instead of indices.\r
          Duplicate values collide and you cannot write \`nge[idx] = arr[i]\`.\r
\r
  Trap 5: Empty input (n == 0) or single element (n == 1).\r
          For n == 1, e.g. [42], result is [-1]. Guard \`if (n <= 0)\` early.\r
\r
--------------------------------------------------------------------------------\r
9. COMPLEXITY COMPARISON TABLE\r
--------------------------------------------------------------------------------\r
  Approach                 | Time Complexity | Extra Space | Notes\r
  -------------------------+-----------------+-------------+------------------------\r
  Brute Force (Nested)     | O(N^2)          | O(1)        | Slow on decreasing input\r
  Monotonic Stack (Index)  | O(N) amortized  | O(N)        | At most 2N push+pop ops\r
================================================================================\r
`,ve=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
/*\r
 * Monotonic Decreasing Stack Pattern: Next Greater Element (NGE)\r
 * -------------------------------------------------------------\r
 * Invariant: Indices on \`stack\` always correspond to array values in\r
 * non-increasing order from bottom to top:\r
 *   arr[stack[0]] >= arr[stack[1]] >= ... >= arr[stack[top]]\r
 *\r
 * Whenever a larger element arr[i] arrives, it resolves the Next Greater\r
 * Element for every smaller element waiting on top of the stack.\r
 *\r
 * Time Complexity : O(n) amortized (each index pushed once, popped once)\r
 * Space Complexity: O(n) auxiliary space for the index stack\r
 */\r
int *find_next_greater_elements(const int *arr, int n) {\r
    if (n <= 0 || arr == NULL) {\r
        return NULL;\r
    }\r
\r
    int *nge = (int *)malloc((size_t)n * sizeof(int));\r
    int *stack = (int *)malloc((size_t)n * sizeof(int));\r
    if (nge == NULL || stack == NULL) {\r
        free(nge);\r
        free(stack);\r
        fprintf(stderr, "Memory allocation failed.\\n");\r
        return NULL;\r
    }\r
\r
    int top = -1;\r
    int push_count = 0;\r
    int pop_count = 0;\r
\r
    for (int i = 0; i < n; i++) {\r
        /* Pop all waiting indices whose value is strictly smaller than arr[i] */\r
        while (top >= 0 && arr[stack[top]] < arr[i]) {\r
            int resolved_idx = stack[top--];\r
            nge[resolved_idx] = arr[i];\r
            pop_count++;\r
        }\r
\r
        /* Push current index; monotonic decreasing invariant is preserved */\r
        stack[++top] = i;\r
        push_count++;\r
    }\r
\r
    /* Any index still left on the stack has no greater element to its right */\r
    while (top >= 0) {\r
        int leftover_idx = stack[top--];\r
        nge[leftover_idx] = -1;\r
        pop_count++;\r
    }\r
\r
    printf("  [Ops Summary] n=%d -> pushes=%d, pops=%d (total=%d <= 2n)\\n",\r
           n, push_count, pop_count, push_count + pop_count);\r
\r
    free(stack);\r
    return nge;\r
}\r
\r
static void run_case(const char *label, const int *arr, int n) {\r
    printf("=== %s ===\\n", label);\r
    printf("  Input : [");\r
    for (int i = 0; i < n; i++) {\r
        printf("%d%s", arr[i], (i + 1 < n) ? ", " : "");\r
    }\r
    printf("]\\n");\r
\r
    int *nge = find_next_greater_elements(arr, n);\r
    if (nge == NULL) {\r
        return;\r
    }\r
\r
    printf("  NGE   : [");\r
    for (int i = 0; i < n; i++) {\r
        printf("%d%s", nge[i], (i + 1 < n) ? ", " : "");\r
    }\r
    printf("]\\n\\n");\r
\r
    free(nge);\r
}\r
\r
int main(void) {\r
    int sample1[] = {4, 5, 2, 10, 8};\r
    run_case("Classic Example", sample1, (int)(sizeof(sample1) / sizeof(sample1[0])));\r
\r
    int sample2[] = {13, 7, 6, 12};\r
    run_case("Delayed Resolution", sample2, (int)(sizeof(sample2) / sizeof(sample2[0])));\r
\r
    int sample3[] = {9, 7, 5, 3, 1};\r
    run_case("Strictly Decreasing (All -1)", sample3, (int)(sizeof(sample3) / sizeof(sample3[0])));\r
\r
    int sample4[] = {5, 5, 10, 10};\r
    run_case("Duplicate Values (Strict > Check)", sample4, (int)(sizeof(sample4) / sizeof(sample4[0])));\r
\r
    int sample5[] = {42};\r
    run_case("Single Element", sample5, (int)(sizeof(sample5) / sizeof(sample5[0])));\r
\r
    return 0;\r
}\r
`,Xe=[4,5,2,10,8],Ge=[{label:"Classic [4, 5, 2, 10, 8]",values:[4,5,2,10,8]},{label:"Delayed Pop [13, 7, 6, 12]",values:[13,7,6,12]},{label:"Duplicates [5, 5, 10, 10]",values:[5,5,10,10]},{label:"Decreasing [9, 7, 5, 3, 1]",values:[9,7,5,3,1]},{label:"Increasing [1, 2, 3, 4, 5]",values:[1,2,3,4,5]}];function V(x){return{arr:[...x],i:0,phase:x.length===0?"done":"main",stack:[],nge:x.map(()=>null),pushes:0,pops:0,lastAction:{type:"init",poppedIdx:null,pushedIdx:null,compareIdx:null,ngeVal:null,activeLine:"none"},message:x.length===0?"Empty array: nothing to process.":`Ready to scan [${x.join(", ")}] left-to-right. Click "Next Step" to inspect index 0 (value ${x[0]}).`}}function ae(x){if(x.phase==="done")return x;const{arr:a,i:s,stack:i,nge:n,pushes:l,pops:h}=x;if(x.phase==="main"&&s<a.length){const c=i.length>0?i[i.length-1]:null;if(c!==null&&a[c]<a[s]){const C=i.slice(0,-1),u=[...n];return u[c]=a[s],{...x,stack:C,nge:u,pops:h+1,lastAction:{type:"pop",poppedIdx:c,pushedIdx:null,compareIdx:s,ngeVal:a[s],activeLine:"while_pop"},message:`Popped index ${c} (value ${a[c]}) because ${a[c]} < ${a[s]}. Filled nge[${c}] = ${a[s]}!`}}const N=[...i,s],t=s+1,p=t>=a.length?"cleanup":"main",b=c===null?"Stack was empty":`Invariant holds (${a[c]} >= ${a[s]})`;return{...x,i:t,phase:p,stack:N,pushes:l+1,lastAction:{type:"push",poppedIdx:null,pushedIdx:s,compareIdx:c,ngeVal:null,activeLine:"push"},message:`${b} → Pushed index ${s} (value ${a[s]}) onto stack.${p==="cleanup"?" Array scan finished! Next steps will assign -1 to any leftovers on the stack.":""}`}}if((x.phase==="cleanup"||s>=a.length)&&i.length>0){const c=i[i.length-1],N=i.slice(0,-1),t=[...n];t[c]=-1;const p=N.length===0;return{...x,phase:p?"done":"cleanup",stack:N,nge:t,pops:h+1,lastAction:{type:"cleanup_pop",poppedIdx:c,pushedIdx:null,compareIdx:null,ngeVal:-1,activeLine:"cleanup"},message:p?`Cleanup: popped final index ${c} (value ${a[c]}) → nge[${c}] = -1. Done in ${l+h+1} total stack ops!`:`Cleanup: index ${c} (value ${a[c]}) has no greater element to its right → nge[${c}] = -1.`}}return{...x,phase:"done",lastAction:{type:"done",poppedIdx:null,pushedIdx:null,compareIdx:null,ngeVal:null,activeLine:"none"},message:`Complete! Final NGE = [${n.join(", ")}] using ${l} pushes and ${h} pops.`}}function Ye(){const x=g.useRef([]),[a,s]=g.useState(()=>[V(Xe)]),[i,n]=g.useState(!1),[l,h]=g.useState("4, 5, 2, 10, 8"),[c,N]=g.useState(""),t=a[a.length-1];g.useEffect(()=>{const d=new IntersectionObserver(j=>{j.forEach(y=>{y.isIntersecting&&y.target.classList.add("is-visible")})},{threshold:.08});return x.current.forEach(j=>{j&&d.observe(j)}),()=>d.disconnect()},[]),g.useEffect(()=>{if(!i)return;if(t.phase==="done"){n(!1);return}const d=setTimeout(()=>{s(j=>{const y=j[j.length-1];return y.phase==="done"?j:[...j,ae(y)]})},850);return()=>clearTimeout(d)},[i,t]);const p=d=>{d&&!x.current.includes(d)&&x.current.push(d)},b=()=>{t.phase!=="done"&&(n(!1),s(d=>[...d,ae(d[d.length-1])]))},C=()=>{a.length<=1||(n(!1),s(d=>d.slice(0,-1)))},u=()=>{n(!1),s(d=>{const j=[...d];let y=j[j.length-1],A=0;for(;y.phase!=="done"&&A<100;)y=ae(y),j.push(y),A+=1;return j})},P=()=>{n(!1),s([V(t.arr)])},L=d=>{n(!1),N(""),h(d.join(", ")),s([V(d)])},T=()=>{const d=l.split(/[\s,]+/).map(y=>y.trim()).filter(Boolean);if(d.length===0||d.length>10){N("Please enter between 1 and 10 integers separated by commas or spaces.");return}const j=d.map(y=>Number(y));if(j.some(y=>!Number.isInteger(y)||y<-999||y>999)){N("Use integers between -999 and 999.");return}n(!1),N(""),s([V(j)])},w=t.stack.length>0?t.stack[t.stack.length-1]:null,$=t.pushes+t.pops,O=t.arr.length*2;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 4"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Monotonic Stack Pattern: Finding Next Greater Element in O(n) Time"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Discover how keeping a simple decreasing height order inside a stack eliminates nested O(n²) scans and solves Next Greater Element in a single linear pass."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🏙️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Rooftop Skyline Waiting Line"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Who Waits on the Stack?"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine buildings standing left-to-right, each looking right for the ",e.jsx("strong",{children:"first taller building"}),". Anyone who still has not spotted a taller neighbor waits in our ",e.jsx("strong",{children:"Waiting Stack"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Why It Stays Decreasing"}),e.jsxs("p",{className:"leading-relaxed",children:["When a tall building arrives, every shorter building at the top of the stack finally sees its match, records its NGE, and ",e.jsx("strong",{children:"leaves immediately"}),". What remains is always tall-to-short (bottom → top)."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. One Ticket In, One Ticket Out"}),e.jsxs("p",{className:"leading-relaxed",children:["Every index enters the stack ",e.jsx("strong",{children:"once"})," and pops at most ",e.jsx("strong",{children:"once"}),". Even if one giant element pops 50 waiting items together, those 50 items can never be popped again → ",e.jsx("strong",{children:"O(N) total time"}),"!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, I see a ',e.jsx("code",{className:"text-amber-300 font-mono",children:"while"})," loop inside a ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"for"}),` loop! Doesn't a nested loop always mean O(n²)?"`]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Great catch to question that, Swadeep! Count total tickets instead of loop nesting: each array index gets exactly ',e.jsx("strong",{children:"1 push ticket"})," and at most ",e.jsx("strong",{children:"1 pop ticket"}),". Across all n iterations, the ",e.jsx("code",{className:"font-mono",children:"while"}),' loop cannot execute more than n pops in total, so total work is at most 2n = O(n)!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"And why did we push ',e.jsx("strong",{children:"indices"})," like ",e.jsx("code",{className:"text-sky-300 font-mono",children:"0, 1, 2"})," onto the stack instead of the numbers ",e.jsx("code",{className:"text-sky-300 font-mono",children:"4, 5, 2"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Because when ',e.jsx("code",{className:"font-mono",children:"10"})," pops ",e.jsx("code",{className:"font-mono",children:"2"})," and ",e.jsx("code",{className:"font-mono",children:"5"}),", we must know ",e.jsx("strong",{children:"where"})," to write ",e.jsx("code",{className:"font-mono",children:"nge[idx] = 10"}),"! Storing indices also keeps duplicate values like ",e.jsx("code",{className:"font-mono",children:"[5, 5, 10]"}),' completely separate."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Wait—if the input has duplicates like ',e.jsx("code",{className:"font-mono",children:"[5, 5, 10]"}),", should the pop test be strict ",e.jsx("code",{className:"text-amber-300 font-mono",children:"<"})," or ",e.jsx("code",{className:"text-rose-300 font-mono",children:"<="}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Strict ',e.jsx("code",{className:"text-emerald-300 font-mono",children:"arr[stack[top]] < arr[i]"}),"! An equal value is not greater, so the first ",e.jsx("code",{className:"font-mono",children:"5"})," must stay on the stack until ",e.jsx("code",{className:"font-mono",children:"10"}),' arrives."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Debangshu:"})," ",e.jsxs("em",{children:['"And whatever indices are still left on the stack after the ',e.jsx("code",{className:"font-mono",children:"for"})," loop ends never saw anyone taller—so we pop them and assign ",e.jsx("code",{className:"text-amber-300 font-mono",children:"-1"}),'!"']})]})]})]})]})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Monotonic Decreasing Stack Stepper (Next Greater Element)"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Step through each index on ",e.jsx("code",{className:"text-amber-300 font-mono",children:"[4, 5, 2, 10, 8]"})," (or your own array) and watch smaller elements pop to receive their NGE in O(n) total operations."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Pushes: ",e.jsx("strong",{className:"text-white",children:t.pushes})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-400",children:["Pops: ",e.jsx("strong",{className:"text-white",children:t.pops})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-emerald-500/40 text-emerald-300",children:["Total Ops: ",e.jsx("strong",{className:"text-white",children:$})," / ",O," (2n)"]})]})]}),e.jsxs("div",{className:"flex flex-col gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Presets:"}),Ge.map(d=>{const j=d.values.length===t.arr.length&&d.values.every((y,A)=>y===t.arr[A]);return e.jsx("button",{onClick:()=>L(d.values),className:`px-2.5 py-1 rounded-lg text-xs font-mono border transition ${j?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50"}`,children:d.label},d.label)})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-400",htmlFor:"custom-arr-input",children:"Custom Array:"}),e.jsx("input",{id:"custom-arr-input",type:"text",value:l,onChange:d=>h(d.target.value),placeholder:"e.g. 4, 5, 2, 10, 8",className:"flex-1 min-w-[200px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-mono text-cyan-200 focus:outline-none focus:border-cyan-400"}),e.jsx("button",{onClick:T,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-slate-200 transition",children:"Load Array"})]}),c&&e.jsx("p",{className:"text-xs font-mono text-rose-400",children:c})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",children:[e.jsx("div",{className:"lg:col-span-8 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-5 overflow-x-auto",children:e.jsxs("div",{className:"space-y-4 min-w-[360px]",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("span",{className:"text-xs font-mono uppercase tracking-wider text-slate-400",children:["Input Array ",e.jsx("code",{className:"text-cyan-300",children:"arr[]"})]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:t.phase==="main"?`Scanning i = ${t.i} (val = ${t.arr[t.i]})`:t.phase==="cleanup"?"Cleanup Phase (popping leftovers)":"Scan Complete"})]}),e.jsx("div",{className:"grid gap-2",style:{gridTemplateColumns:`repeat(${t.arr.length}, minmax(56px, 1fr))`},children:t.arr.map((d,j)=>{const y=t.phase==="main"&&j===t.i,A=j===w,B=t.stack.includes(j),z=t.lastAction.poppedIdx===j,v=t.lastAction.pushedIdx===j;return e.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[e.jsx("div",{className:"h-5 flex items-center justify-center",children:y?e.jsxs("span",{className:"px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold",children:["i=",j]}):A?e.jsx("span",{className:"px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400 text-amber-300 text-[10px] font-mono font-bold",children:"TOP"}):z?e.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold",children:"POP"}):null}),e.jsxs("div",{className:`w-full rounded-xl border py-2.5 text-center transition-all duration-300 ${y?"border-cyan-400 bg-cyan-950/60 shadow-lg shadow-cyan-950/80 scale-105":z?"border-emerald-400 bg-emerald-950/40":v?"border-sky-400 bg-sky-950/40":B?"border-amber-500/60 bg-amber-950/20":"border-slate-800 bg-slate-900/70 opacity-75"}`,children:[e.jsxs("div",{className:"text-[10px] font-mono text-slate-400",children:["idx ",j]}),e.jsx("div",{className:"text-lg font-extrabold text-white",children:d})]})]},j)})})]}),e.jsx("div",{className:"rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 text-xs font-mono",children:t.phase==="main"&&t.i<t.arr.length?w!==null?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("span",{className:"text-slate-300",children:["Next Check:"," ",e.jsxs("span",{className:"text-amber-300",children:["arr[top=",w,"] (",t.arr[w],")"]})," ","<"," ",e.jsxs("span",{className:"text-cyan-300",children:["arr[i=",t.i,"] (",t.arr[t.i],")"]})," ?"]}),t.arr[w]<t.arr[t.i]?e.jsxs("span",{className:"px-2.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold",children:["YES → Will POP ",w," & set NGE[",w,"] = ",t.arr[t.i]]}):e.jsxs("span",{className:"px-2.5 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold",children:["NO (",t.arr[w]," >= ",t.arr[t.i],") → Invariant holds, will PUSH ",t.i]})]}):e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"text-slate-300",children:"Next Check: Stack is currently empty."}),e.jsxs("span",{className:"px-2.5 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold",children:["Will PUSH index ",t.i," (value ",t.arr[t.i],")"]})]}):t.phase==="cleanup"?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("span",{className:"text-slate-300",children:["Cleanup: ",t.stack.length," leftover ",t.stack.length===1?"index":"indices"," on stack."]}),e.jsxs("span",{className:"px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold",children:["Will POP index ",w," → NGE[",w,"] = -1"]})]}):e.jsxs("div",{className:"text-emerald-300 font-bold",children:["All ",t.arr.length," Next Greater Elements computed! Stack is empty."]})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("span",{className:"text-xs font-mono uppercase tracking-wider text-slate-400",children:["Result Array ",e.jsx("code",{className:"text-emerald-300",children:"nge[]"})]}),e.jsx("span",{className:"text-[11px] font-mono text-slate-500",children:"? = waiting on stack · -1 = no greater element to right"})]}),e.jsx("div",{className:"grid gap-2",style:{gridTemplateColumns:`repeat(${t.arr.length}, minmax(56px, 1fr))`},children:t.nge.map((d,j)=>{const y=t.lastAction.poppedIdx===j,A=d!==null;return e.jsxs("div",{className:`rounded-xl border py-2.5 text-center transition-all duration-300 ${y?d===-1?"border-amber-400 bg-amber-950/60 scale-105 shadow-md shadow-amber-950/70":"border-emerald-400 bg-emerald-950/60 scale-105 shadow-md shadow-emerald-950/70":A?d===-1?"border-amber-500/40 bg-slate-900":"border-emerald-500/40 bg-emerald-950/20":"border-dashed border-slate-700 bg-slate-950/60"}`,children:[e.jsxs("div",{className:"text-[10px] font-mono text-slate-400",children:["nge[",j,"]"]}),e.jsx("div",{className:`text-base font-extrabold font-mono ${A?d===-1?"text-amber-300":"text-emerald-300":"text-slate-600"}`,children:A?d:"?"})]},j)})})]})]})}),e.jsxs("div",{className:"lg:col-span-4 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-amber-300 font-bold",children:"Monotonic Stack"}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["size = ",t.stack.length]})]}),e.jsxs("p",{className:"text-[11px] text-slate-400 mb-3",children:["Invariant (bottom → top): values strictly non-increasing (",e.jsx("code",{className:"text-amber-300 font-mono",children:"v0 >= v1 >= ..."}),")"]})]}),e.jsx("div",{className:"flex-1 min-h-[190px] bg-slate-900/70 border border-slate-800 rounded-xl p-3 flex flex-col justify-end",children:t.stack.length===0?e.jsx("div",{className:"my-auto text-center text-xs font-mono text-slate-500 py-8",children:"[ Empty Stack ]"}):e.jsx("div",{className:"flex flex-col-reverse gap-2",children:t.stack.map((d,j)=>{const y=j===t.stack.length-1,A=j===0,B=t.lastAction.pushedIdx===d;return e.jsxs("div",{className:`flex items-center justify-between px-3 py-2 rounded-lg border font-mono text-xs transition-all duration-300 ${B?"border-sky-400 bg-sky-950/60 text-sky-100":y?"border-amber-400 bg-amber-950/40 text-amber-100":"border-slate-700 bg-slate-950 text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-slate-400",children:["idx ",d]}),e.jsx("span",{className:"text-slate-600",children:"→"}),e.jsxs("span",{className:"text-sm font-bold text-white",children:["val ",t.arr[d]]})]}),e.jsxs("div",{className:"flex items-center gap-1",children:[y&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold",children:"TOP"}),A&&!y&&e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]",children:"BOTTOM"})]})]},`${d}-${j}`)})})}),e.jsxs("div",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-[11px] font-mono text-slate-300",children:["Order:"," ",t.stack.length===0?"empty":t.stack.map(d=>t.arr[d]).join(" >= ")]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs font-mono",children:[e.jsx("div",{className:`p-2.5 rounded-lg border transition ${t.lastAction.activeLine==="while_pop"?"bg-emerald-950/50 border-emerald-400 text-emerald-200":"border-slate-800 text-slate-400"}`,children:"while (top >= 0 && arr[stack[top]] < arr[i]) { nge[stack[top--]] = arr[i]; }"}),e.jsx("div",{className:`p-2.5 rounded-lg border transition ${t.lastAction.activeLine==="push"?"bg-sky-950/50 border-sky-400 text-sky-200":"border-slate-800 text-slate-400"}`,children:"stack[++top] = i; // push current index"}),e.jsx("div",{className:`p-2.5 rounded-lg border transition ${t.lastAction.activeLine==="cleanup"?"bg-amber-950/50 border-amber-400 text-amber-200":"border-slate-800 text-slate-400"}`,children:"while (top >= 0) { nge[stack[top--]] = -1; }"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("button",{onClick:b,disabled:t.phase==="done",className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏭️ Next Step"}),e.jsx("button",{onClick:C,disabled:a.length<=1,className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm transition",children:"⏮️ Step Back"}),e.jsx("button",{onClick:()=>{t.phase==="done"?(s([V(t.arr)]),n(!0)):n(d=>!d)},className:"px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm transition",children:i?"⏸️ Pause":t.phase==="done"?"🔁 Replay":"▶️ Auto Play"}),e.jsx("button",{onClick:u,disabled:t.phase==="done",className:"px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏩ Finish All"}),e.jsx("button",{onClick:P,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:t.message})]})]})}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Beginner Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Maintaining the Stack Invariant"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Before pushing index ",e.jsx("code",{className:"font-mono text-cyan-300",children:"i"}),", pop every index ",e.jsx("code",{className:"font-mono text-amber-300",children:"top"})," whose value is strictly smaller than ",e.jsx("code",{className:"font-mono text-cyan-300",children:"arr[i]"}),". That way, the stack always stores values in ",e.jsx("strong",{children:"decreasing (non-increasing) order"})," from bottom to top."]}),e.jsx("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300",children:"arr[stack[0]] >= arr[stack[1]] >= ... >= arr[stack[top]]"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Why Push Indices Instead of Values?"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["When an element pops, we need to fill ",e.jsx("code",{className:"font-mono text-emerald-300",children:"nge[popped_idx] = arr[i]"}),". Storing indices also avoids collisions on duplicates like ",e.jsx("code",{className:"font-mono",children:"[5, 5, 10]"})," and lets distance problems compute ",e.jsx("code",{className:"font-mono",children:"i - popped_idx"})," directly."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300",children:["int idx = stack[top--];",e.jsx("br",{}),"nge[idx] = arr[i]; // exact slot!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Amortized O(n) Time & O(n) Space"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Brute force takes ",e.jsx("code",{className:"font-mono text-rose-300",children:"O(n²)"})," because it re-scans valleys repeatedly. With a monotonic stack, each index is pushed ",e.jsx("strong",{children:"once"})," and popped at most ",e.jsx("strong",{children:"once"}),", capping total stack operations at ",e.jsx("code",{className:"font-mono text-emerald-300",children:"2n"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Best-case stack space: ",e.jsx("code",{className:"text-slate-200 font-mono",children:"O(1)"})," on strictly increasing input ",e.jsx("code",{className:"font-mono",children:"[1, 2, 3, 4]"})]}),e.jsxs("li",{children:["Worst-case stack space: ",e.jsx("code",{className:"text-slate-200 font-mono",children:"O(n)"})," on strictly decreasing input ",e.jsx("code",{className:"font-mono",children:"[9, 7, 5, 3]"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Wrong short-circuit order:"})," Writing ",e.jsx("code",{className:"font-mono text-rose-300",children:"arr[stack[top]] < arr[i] && top >= 0"})," reads ",e.jsx("code",{className:"font-mono",children:"stack[-1]"}),"! Always check ",e.jsx("code",{className:"font-mono text-emerald-300",children:"top >= 0"})," FIRST."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using <= instead of <:"})," Equal elements like ",e.jsx("code",{className:"font-mono",children:"[5, 5, 10]"})," are NOT strictly greater, so use ",e.jsx("code",{className:"font-mono",children:"<"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Skipping leftover cleanup:"})," Elements still on the stack after the loop must be assigned ",e.jsx("code",{className:"font-mono text-amber-300",children:"-1"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400 mb-3",children:"📊 Pattern Cheat Sheet: Same Idea, Different Questions"}),e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Problem"}),e.jsx("th",{className:"py-2 pr-4",children:"Stack Order (Bottom → Top)"}),e.jsx("th",{className:"py-2 pr-4",children:"Pop Condition"}),e.jsx("th",{className:"py-2",children:"Time / Space"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-cyan-300 font-bold",children:"Next Greater Element"}),e.jsx("td",{className:"py-2.5 pr-4",children:"Decreasing (>=)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"arr[stack[top]] < arr[i]"}),e.jsx("td",{className:"py-2.5 text-emerald-300",children:"O(n) / O(n)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-sky-300 font-bold",children:"Next Smaller Element"}),e.jsx("td",{className:"py-2.5 pr-4",children:"Increasing (<=)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"arr[stack[top]] > arr[i]"}),e.jsx("td",{className:"py-2.5 text-emerald-300",children:"O(n) / O(n)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-amber-300 font-bold",children:"Daily Temperatures"}),e.jsx("td",{className:"py-2.5 pr-4",children:"Decreasing (>=)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"temp[top] < temp[i] → ans = i - top"}),e.jsx("td",{className:"py-2.5 text-emerald-300",children:"O(n) / O(n)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-purple-300 font-bold",children:"Circular Array NGE"}),e.jsx("td",{className:"py-2.5 pr-4",children:"Decreasing (>=)"}),e.jsx("td",{className:"py-2.5 pr-4",children:"Loop 0..2n-1 with i % n (push if i < n)"}),e.jsx("td",{className:"py-2.5 text-emerald-300",children:"O(n) / O(n)"})]})]})]})]})]}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(ee,{code:ve,initialCode:ve,title:"monotonic_stack_demo.c"})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:Ue})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Z,{content:ze,title:"DSA Topic Note: Monotonic Stack Pattern — Next Greater Element in O(n) Time"})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{})})]})]})}const tt=Object.freeze(Object.defineProperty({__proto__:null,default:Ye},Symbol.toStringTag,{value:"Module"}));export{Ke as T,Ze as a,Je as b,et as c,tt as d};
