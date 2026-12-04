import{b as x,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as B}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as z}from"./FAQTemplate-16IfroqC.js";import{P as Y}from"./PlainTextPrint-C6NaUtnE.js";import{E as H}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const K=[{id:1,question:"Which ordering principle defines the Stack Abstract Data Type (ADT)?",options:["LIFO — Last-In, First-Out","FIFO — First-In, First-Out","Random Access by arbitrary index","Sorted priority order by key value"],answer:"LIFO — Last-In, First-Out",explanation:"A Stack allows insertion (Push) and removal (Pop) at only one end called the top, so the most recently pushed item is always the first one popped."},{id:2,question:"In a standard C fixed-array stack implementation, what initial value is assigned to `top` to represent an empty stack?",options:["-1","0","1","MAX_CAP"],answer:"-1",explanation:"Because C arrays are 0-indexed, `top = 0` means one element exists at `data[0]`. Setting `top = -1` unambiguously indicates zero elements."},{id:3,question:"For a fixed-capacity array stack of size `MAX_CAP` where `top` starts at `-1`, what condition detects Stack Overflow before a Push?",options:["top == MAX_CAP - 1","top == MAX_CAP","top == -1","top == 0"],answer:"top == MAX_CAP - 1",explanation:"Valid array indices run from `0` to `MAX_CAP - 1`. Once `top` reaches `MAX_CAP - 1`, every slot is occupied and pushing again would write out of bounds."},{id:4,question:"When `top` starts at `-1`, why must Push use pre-increment `data[++top] = x;` instead of post-increment `data[top++] = x;`?",options:["Post-increment writes to `data[-1]` on the first push, causing out-of-bounds memory corruption","Pre-increment is faster in assembly than post-increment","Post-increment skips index 0 and starts at index 1","Pre-increment automatically doubles the array capacity"],answer:"Post-increment writes to `data[-1]` on the first push, causing out-of-bounds memory corruption",explanation:"When `top` is `-1`, `data[top++]` evaluates `data[-1]` before incrementing `top` to `0`. `data[++top]` increments `top` to `0` first, then writes `data[0]`."},{id:5,question:"Which statement correctly pops and returns the top element of an array stack (after verifying `!isEmpty`)?",options:["return data[top--];","return data[--top];","return data[++top];","return data[top + 1];"],answer:"return data[top--];",explanation:"`top` holds the index of the current topmost element, so `data[top--]` reads `data[top]` first and then decrements `top` to point one slot lower."},{id:6,question:"What happens in memory inside `int data[MAX_CAP]` right after `popArray` executes `top--`?",options:["The integer remains in the array slot physically, but `top` moves down so the slot is logically inactive","C automatically zeros out `data[top + 1]`","The array shrinks by 4 bytes on the heap","The operating system immediately frees that array index"],answer:"The integer remains in the array slot physically, but `top` moves down so the slot is logically inactive",explanation:"Decrementing `top` is a logical deletion in O(1) time. The old value stays in the array slot until a future Push overwrites it."},{id:7,question:"If a fixed array stack currently has `top == 3` (using the `top = -1` convention), how many elements are inside the stack?",options:["4 elements (at indices 0, 1, 2, 3)","3 elements (at indices 1, 2, 3)","5 elements (at indices 0, 1, 2, 3, 4)","2 elements"],answer:"4 elements (at indices 0, 1, 2, 3)",explanation:"With `top` initialized at `-1`, the current number of stored items is always `top + 1`. So `3 + 1 = 4` elements."},{id:8,question:"What error condition occurs if you call `Pop()` or `Peek()` when `top == -1` (or `head == NULL`)?",options:["Stack Underflow","Stack Overflow","Segmentation alignment fault by design","Heap fragmentation"],answer:"Stack Underflow",explanation:"Attempting to inspect or remove an item from an empty stack is called Stack Underflow and must be guarded before accessing `data[top]` or `head->data`."},{id:9,question:"What does the `Peek()` (or `Top()`) operation do to the stack state?",options:["Returns the topmost element without modifying `top` or removing any node","Removes the topmost element and decrements `top`","Returns the bottommost element of the stack","Clears the entire stack after reading the top value"],answer:"Returns the topmost element without modifying `top` or removing any node",explanation:"`Peek()` is a read-only inspection of the top element: `data[top]` for arrays or `head->data` for linked lists, leaving the stack unchanged."},{id:10,question:"When implementing a Stack using a Singly Linked List, which end MUST serve as the Stack's TOP to guarantee O(1) Push and O(1) Pop?",options:["The `head` (front) of the linked list","The `tail` (end) of the linked list","The middle node of the linked list","Either end gives O(1) Pop without extra pointers"],answer:"The `head` (front) of the linked list",explanation:"Inserting and deleting at `head` only updates `head` and `newNode->next` in O(1). Deleting at the tail of a singly linked list requires an O(N) walk to find the predecessor."},{id:11,question:"In a Linked List Stack, what are the exact two pointer steps to Push `newNode` onto `head`?",options:["`newNode->next = head;` followed by `head = newNode;`","`head = newNode;` followed by `newNode->next = head;`","`head->next = newNode;` followed by `head = NULL;`","`newNode->next = NULL;` followed by `head->next = newNode;`"],answer:"`newNode->next = head;` followed by `head = newNode;`",explanation:"You must link `newNode->next` to the existing top (`head`) BEFORE moving `head` to `newNode`; otherwise the rest of the stack is lost and `newNode` points to itself."},{id:12,question:"What happens if `popLinked()` updates `head = head->next;` without saving `temp = head` and calling `free(temp)`?",options:["Every popped node becomes an unreachable memory leak on the heap","The compiler automatically frees the old head node","The stack converts into an array stack","The next `pushLinked()` reuses the exact same `StackNode` address"],answer:"Every popped node becomes an unreachable memory leak on the heap",explanation:"Once `head` moves forward, no pointer references the old top node, so failing to call `free(temp)` permanently leaks that heap allocation."},{id:13,question:"Can a Linked List Stack ever experience an Overflow condition in C?",options:["Yes, theoretically, when `malloc()` returns `NULL` because system heap memory is exhausted","No, `malloc()` always succeeds infinitely","Yes, whenever the stack reaches 100 nodes","Yes, whenever `head == NULL`"],answer:"Yes, theoretically, when `malloc()` returns `NULL` because system heap memory is exhausted",explanation:"Unlike a fixed array, a linked list stack has no predetermined `MAX_CAP`, but checking `if (newNode == NULL)` after `malloc()` guards against real heap exhaustion."},{id:14,question:"What is the worst-case time complexity of Push, Pop, and Peek in BOTH a fixed array stack and a head-based linked list stack?",options:["O(1) for all three operations in both implementations","O(N) for Push in linked list, O(1) in array","O(1) for Push, O(N) for Pop in linked list","O(log N) for Peek in both implementations"],answer:"O(1) for all three operations in both implementations",explanation:"Every stack operation touches only the single top index (`data[top]`) or the `head` pointer, taking constant O(1) time."},{id:15,question:"Suppose we push 10, 20, 30, then pop once, then push 40, then pop twice. What sequence of values is popped?",options:["30, 40, 20","10, 20, 40","30, 20, 40","40, 30, 20"],answer:"30, 40, 20",explanation:"Trace: Push 10,20,30 -> [10,20,30]. Pop -> 30 ([10,20]). Push 40 -> [10,20,40]. Pop -> 40 ([10,20]). Pop -> 20 ([10]). Popped order: 30, 40, 20."},{id:16,question:"Why does a Fixed Array Stack typically exhibit better CPU cache performance than a Linked List Stack?",options:["Array elements sit in contiguous memory addresses, maximizing spatial locality in CPU cache lines","Arrays use pointer chasing which pre-fetches random heap pages","Linked lists are stored on disk rather than RAM","Array indices bypass CPU registers completely"],answer:"Array elements sit in contiguous memory addresses, maximizing spatial locality in CPU cache lines",explanation:"Sequential elements in `data[]` lie side by side in memory, whereas `malloc()` nodes may be scattered across the heap with extra pointer overhead."},{id:17,question:"What is the main per-element memory overhead difference between an `int` Array Stack and an `int` Linked List Stack on a 64-bit system?",options:["Linked List Stack stores an extra 8-byte `next` pointer (plus allocator metadata) per element; Array Stack stores 0 pointer overhead per element","Array Stack stores two pointers per element","Both use the exact same bytes per pushed integer","Linked List Stack uses fewer bytes per element than `int data[]`"],answer:"Linked List Stack stores an extra 8-byte `next` pointer (plus allocator metadata) per element; Array Stack stores 0 pointer overhead per element",explanation:"Each `StackNode` requires `sizeof(int) + sizeof(StackNode*)` (typically 16 bytes with alignment on 64-bit) plus `malloc` header overhead, whereas an array stores raw 4-byte `int`s."},{id:18,question:"In our `ArrayStack` with `MAX_CAP = 4`, if we push 5, 15, 25, 35 and then attempt to push 45, what happens?",options:["Overflow guard triggers because `top == 3 == MAX_CAP - 1`, so 45 is rejected and the stack still holds [5, 15, 25, 35]","5 is silently overwritten by 45","45 overwrites 35 at `data[3]`","The fixed array automatically allocates a 5th slot"],answer:"Overflow guard triggers because `top == 3 == MAX_CAP - 1`, so 45 is rejected and the stack still holds [5, 15, 25, 35]",explanation:"Before incrementing `top`, `isArrayFull()` checks `top == MAX_CAP - 1` (`3 == 3`), blocks the push, and preserves the existing 4 items."},{id:19,question:"If you push characters 'A', 'B', 'C', 'D' onto a stack and then pop all four into a string, what string do you get?",options:["DCBA (exact reverse order)","ABCD (same order)","BCDA (shifted left)","ADBC (interleaved)"],answer:"DCBA (exact reverse order)",explanation:"Because a Stack is LIFO, pushing a sequence and popping it out reverses the sequence—one of the classic applications of a stack."},{id:20,question:"What happens in `popLinked()` right after the single remaining node (`head->next == NULL`) is popped?",options:["`head` becomes `NULL`, `size` becomes `0`, and the popped node is passed to `free()`","`head` becomes `-1`","`head` still points to the freed node forever","The stack triggers Overflow on the next push"],answer:"`head` becomes `NULL`, `size` becomes `0`, and the popped node is passed to `free()`",explanation:"Setting `head = temp->next` assigns `NULL` to `head`, cleanly returning the linked stack to its empty state after `free(temp)`."},{id:21,question:"Why should `isArrayEmpty` check `s->top == -1` instead of `s->top <= 0`?",options:["When `s->top == 0`, there is still 1 valid element sitting at `s->data[0]`!","`s->top` can never equal `0` in C","`<= 0` causes a compilation warning under `-Werror`","`s->top == 0` means the stack is full"],answer:"When `s->top == 0`, there is still 1 valid element sitting at `s->data[0]`!",explanation:"Using `top <= 0` would falsely treat a 1-element stack (`data[0]`) as empty and refuse to pop or peek the last item."},{id:22,question:"Which real-world runtime mechanism directly relies on the LIFO Stack architecture?",options:["Function Call Stack (storing activation frames and return addresses) and Undo history","CPU Round-Robin process scheduling queue","Network router packet FIFO buffering","Breadth-First Search (BFS) level-order traversal"],answer:"Function Call Stack (storing activation frames and return addresses) and Undo history",explanation:"Whenever a function calls another function, its stack frame is pushed; when it returns, the topmost frame is popped (LIFO). Queues handle FIFO scheduling and BFS."},{id:23,question:"In an Array Stack, how much memory is reserved immediately upon `ArrayStack arr;` declaration, even when `top == -1`?",options:["All `MAX_CAP * sizeof(int) + sizeof(int)` bytes are allocated upfront, whether empty or full","Zero bytes until the first `pushArray()` call","Only 4 bytes for `top`, growing by 4 bytes per push","Memory is allocated lazily on `peekArray()`"],answer:"All `MAX_CAP * sizeof(int) + sizeof(int)` bytes are allocated upfront, whether empty or full",explanation:"A fixed array reserves its full `MAX_CAP` capacity upfront. If `MAX_CAP` is 10,000 and only 5 items are pushed, 9,995 slots sit unused."},{id:24,question:"Why do `initArrayStack(ArrayStack *s)` and `pushArray(ArrayStack *s, int value)` take a pointer `ArrayStack *s` rather than `ArrayStack s` by value?",options:["C passes structs by value by default; passing by pointer lets the function modify the caller's `top` and `data[]`","C forbids passing structs to functions","Passing a pointer automatically turns the array into a linked list","Pointers skip the `top == -1` check"],answer:"C passes structs by value by default; passing by pointer lets the function modify the caller's `top` and `data[]`",explanation:"If passed by value, `pushArray` would only modify a temporary local copy of the struct, leaving the caller's stack untouched."},{id:25,question:"When should an engineer prefer a Linked List Stack over a Fixed Array Stack?",options:["When the maximum stack depth is unpredictable at compile time and wasting unused pre-allocated array slots is unacceptable","When maximum depth is tightly bounded and raw cache speed with zero heap allocations is critical","When random access to the middle of the stack in O(1) is required","When `free()` cannot be called in the target environment"],answer:"When the maximum stack depth is unpredictable at compile time and wasting unused pre-allocated array slots is unacceptable",explanation:"A Linked List Stack allocates nodes on demand (`malloc`/`free`) with no fixed `MAX_CAP` ceiling, whereas a Fixed Array Stack shines when depth is bounded and speed/cache locality matter."}],G=`================================================================================\r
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
`,R=`#include <stdio.h>\r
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
`,p=5,F=[10,20,30,null,null],I=2,M=[{id:3,val:30,addr:"0x1A30"},{id:2,val:20,addr:"0x1A18"},{id:1,val:10,addr:"0x1A00"}];function Q(g){return`0x${(6656+g*24).toString(16).toUpperCase()}`}function re(){const g=x.useRef([]),[a,P]=x.useState("compare"),[O,C]=x.useState(""),[D,E]=x.useState(4),[N,T]=x.useState(F),[n,L]=x.useState(I),[k,u]=x.useState(null),[s,S]=x.useState(M),[A,f]=x.useState(null),[w,v]=x.useState({op:"READY",val:"30",arrayTrace:"top = 2 -> data[2] = 30 (3 of 5 slots active)",linkedTrace:"head -> [30 | 0x1A18] -> [20 | 0x1A00] -> [10 | NULL]",message:"Both stacks currently hold [10, 20, 30] with 30 on top. Try Pushing until Array hits Overflow (5 items), or Popping down to Underflow!"});x.useEffect(()=>{const t=new IntersectionObserver(r=>{r.forEach(o=>{o.isIntersecting&&o.target.classList.add("is-visible")})},{threshold:.08});return g.current.forEach(r=>{r&&t.observe(r)}),()=>t.disconnect()},[]);const y=t=>{t&&!g.current.includes(t)&&g.current.push(t)},W=()=>{if(O.trim()!==""){const t=parseInt(O,10);if(!isNaN(t))return t}return Math.floor(Math.random()*89+10)},U=()=>{const t=W();C("");const r=a==="compare"||a==="array",o=a==="compare"||a==="linked";let d="Not active in Linked-only view",i="Not active in Array-only view",l=!1;if(r)if(n===p-1)l=!0,u("overflow"),d=`OVERFLOW GUARD! top (${n}) == MAX_CAP - 1 (${p-1}). Push(${t}) rejected.`;else{const c=n+1,m=[...N];m[c]=t,T(m),L(c),u("push"),d=`data[++top] = ${t}  // top moved ${n} -> ${c}`}if(o){const c=Q(D);E(j=>j+1);const m=s.length>0?s[0].addr:"NULL",b={id:Date.now()+Math.random(),val:t,addr:c};S(j=>[b,...j]),f("push"),i=`malloc(${c}) -> newNode->next = ${m}; head = ${c}`}let h="";a==="compare"?h=l?`Notice the contrast! Array Stack blocked ${t} (OVERFLOW at MAX_CAP=${p}), while Linked List Stack allocated a new heap node and pushed ${t} at head!`:`Pushed ${t} onto both stacks in O(1): Array incremented top to ${n+1}, Linked List prepended new head node.`:a==="array"?h=l?`Array Stack OVERFLOW! top == ${p-1}, so ${t} cannot be pushed without exceeding MAX_CAP.`:`Array Push(${t}): Pre-incremented top to ${n+1} and wrote data[${n+1}] = ${t}.`:h=`Linked Push(${t}): Allocated node on heap, linked newNode->next to old head, and updated head.`,v({op:l&&a==="array"?"OVERFLOW":"PUSH",val:String(t),arrayTrace:d,linkedTrace:i,message:h})},$=()=>{const t=a==="compare"||a==="array",r=a==="compare"||a==="linked";let o="Not active in Linked-only view",d="Not active in Array-only view",i=null,l=null,h=!1,c=!1;if(t)if(n===-1)h=!0,u("underflow"),o="UNDERFLOW GUARD! top == -1 (empty). Cannot pop.";else{i=N[n];const b=n-1;L(b),u("pop"),o=`val = data[top--] -> returned ${i}; top moved ${n} -> ${b} (slot becomes inactive)`}if(r)if(s.length===0)c=!0,f("underflow"),d="UNDERFLOW GUARD! head == NULL (empty). Cannot pop.";else{const b=s[0];l=b.val;const j=s.length>1?s[1].addr:"NULL";S(V=>V.slice(1)),f("pop"),d=`temp = head (${b.addr}); head = ${j}; free(temp); // popped ${l}`}let m="";a==="compare"?h&&c?m="UNDERFLOW on both stacks! top == -1 and head == NULL, so Pop is safely blocked.":h&&l!==null?m=`Array Stack hit UNDERFLOW (top == -1), while Linked List Stack popped ${l} and called free().`:m=`Popped in O(1): Array returned ${i} (top is now ${n-1}); Linked List unlinked & freed node ${l}.`:a==="array"?m=h?"Array Stack UNDERFLOW! top == -1 means zero active items.":`Array Pop() returned ${i}. Note how ${i} still lingers in data[${n}] until overwritten—only top moved down!`:m=c?"Linked List Stack UNDERFLOW! head == NULL means the stack is empty.":`Linked Pop() returned ${l}, advanced head to ${s.length>1?s[1].addr:"NULL"}, and freed the old head node.`,v({op:h&&a==="array"||c&&a==="linked"||h&&c?"UNDERFLOW":"POP",val:i!==null?String(i):l!==null?String(l):"—",arrayTrace:o,linkedTrace:d,message:m})},_=()=>{const t=a==="compare"||a==="array",r=a==="compare"||a==="linked";let o="Not active in Linked-only view",d="Not active in Array-only view",i="—";t&&(n===-1?(u("underflow"),o="PEEK GUARD: top == -1 (empty). Nothing to inspect."):(u("peek"),i=String(N[n]),o=`return data[top] -> ${N[n]} (top stays ${n})`)),r&&(s.length===0?(f("underflow"),d="PEEK GUARD: head == NULL (empty). Nothing to inspect."):(f("peek"),i=String(s[0].val),d=`return head->data -> ${s[0].val} (head stays ${s[0].addr})`)),v({op:"PEEK",val:i,arrayTrace:o,linkedTrace:d,message:i==="—"?"Peek blocked: stack is empty! Always guard Peek against empty state just like Pop.":`Peek read top value ${i} in O(1) without modifying top, head, or node count.`})},X=()=>{T(F),L(I),u(null),S(M),f(null),E(4),C(""),v({op:"RESET",val:"30",arrayTrace:"top = 2 -> data[0..2] = [10, 20, 30]",linkedTrace:"head -> [30] -> [20] -> [10] -> NULL",message:"Reset both stacks to [10, 20, 30] with 30 on top."})},q=()=>{T([null,null,null,null,null]),L(-1),u(null),S([]),f(null),v({op:"EMPTY",val:"—",arrayTrace:"top = -1 (all slots empty)",linkedTrace:"head = NULL (0 nodes allocated)",message:"Emptied both stacks (top = -1, head = NULL). Try clicking Pop or Peek to test Underflow guards!"})};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🥞"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 0"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Stack ADT Architecture: Array Implementation (top = -1) vs Dynamic Linked List"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Master the Last-In, First-Out (LIFO) discipline and compare contiguous fixed-capacity arrays against pointer-linked heap frames in C."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🍽️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Canteen Plate Dispenser Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English LIFO Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Only One Active End (LIFO)"}),e.jsxs("p",{className:"leading-relaxed",children:["Picture a spring-loaded plate stack in the canteen. You only ever place a plate on ",e.jsx("strong",{children:"top"})," (Push), lift the ",e.jsx("strong",{children:"top"})," plate (Pop), or glance at the ",e.jsx("strong",{children:"top"})," plate (Peek). The last plate placed in is always the first one taken out."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:"2. Array Stack: Fixed Rack + top Index"}),e.jsxs("p",{className:"leading-relaxed",children:["An array stack is a metal rack with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"MAX_CAP"})," numbered slots (",e.jsx("code",{className:"font-mono",children:"0 .. MAX_CAP-1"}),"). An integer ",e.jsx("code",{className:"text-amber-300 font-mono",children:"top = -1"})," tracks the highest occupied slot. Fast and compact, but hit slot ",e.jsx("code",{className:"font-mono",children:"MAX_CAP - 1"})," and you trigger ",e.jsx("strong",{children:"Overflow"}),"!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Linked Stack: head Is Always Top"}),e.jsxs("p",{className:"leading-relaxed",children:["A linked list stack allocates each item dynamically with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"malloc()"})," and hooks it onto ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"head"}),". Why ",e.jsx("code",{className:"font-mono",children:"head"})," and not ",e.jsx("code",{className:"font-mono",children:"tail"}),"? Because adding and removing at ",e.jsx("code",{className:"font-mono",children:"head"})," takes ",e.jsx("strong",{children:"O(1)"})," time!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Abhronila:"})," ",e.jsxs("em",{children:['"Sir, why do we start ',e.jsx("code",{className:"text-amber-300 font-mono",children:"top"})," at ",e.jsx("code",{className:"font-mono",children:"-1"})," instead of ",e.jsx("code",{className:"font-mono",children:"0"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Because in C, index ',e.jsx("code",{className:"font-mono",children:"0"})," is already a valid slot! If ",e.jsx("code",{className:"font-mono",children:"top = 0"})," meant empty, you wouldn't know whether slot ",e.jsx("code",{className:"font-mono",children:"0"})," holds real data or nothing. With ",e.jsx("code",{className:"font-mono",children:"top = -1"}),", ",e.jsx("code",{className:"font-mono",children:"top"})," always equals the exact index of the top element, and ",e.jsx("code",{className:"font-mono",children:"top + 1"}),' is the exact count!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Debangshu:"})," ",e.jsx("em",{children:'"And Sir, in the Linked List version, what if I push at the tail like a normal list?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Think about ',e.jsx("code",{className:"font-mono",children:"Pop()"}),"! Removing the tail of a singly linked list forces you to walk ",e.jsx("code",{className:"text-rose-300 font-mono",children:"O(N)"})," nodes just to find the second-to-last node. Making ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"head"})," the top keeps both Push and Pop strictly ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"}),'."']})]})]})]})]})}),e.jsx("section",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Stack ADT (LIFO) Side-by-Side Playground"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Switch views or run both architectures together to watch ",e.jsx("code",{className:"text-amber-300 font-mono",children:"top = -1"}),", Overflow/Underflow guards, and live ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"head"})," stack frames."]})]}),e.jsxs("div",{className:"inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs font-mono",children:[e.jsx("button",{onClick:()=>P("compare"),className:`px-3 py-1.5 rounded-lg transition ${a==="compare"?"bg-cyan-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Side-by-Side"}),e.jsx("button",{onClick:()=>P("array"),className:`px-3 py-1.5 rounded-lg transition ${a==="array"?"bg-sky-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Array (top=-1)"}),e.jsx("button",{onClick:()=>P("linked"),className:`px-3 py-1.5 rounded-lg transition ${a==="linked"?"bg-emerald-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"}`,children:"Linked List (head)"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("input",{type:"number",value:O,onChange:t=>C(t.target.value),onKeyDown:t=>{t.key==="Enter"&&U()},placeholder:"Val (auto)",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsx("button",{onClick:U,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/50",children:"⬆ Push O(1)"}),e.jsx("button",{onClick:$,className:"px-4 py-2 rounded-xl bg-rose-500/90 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⬇ Pop O(1)"}),e.jsx("button",{onClick:_,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"👁 Peek Top"}),e.jsx("button",{onClick:q,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs sm:text-sm font-semibold transition",children:"Empty Stack"}),e.jsx("button",{onClick:X,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs sm:text-sm transition",children:"Reset"})]}),e.jsxs("div",{className:`grid gap-6 ${a==="compare"?"grid-cols-1 lg:grid-cols-2":"grid-cols-1"}`,children:[(a==="compare"||a==="array")&&e.jsxs("div",{className:`rounded-2xl border p-5 bg-slate-950/90 space-y-4 transition-colors ${k==="overflow"||k==="underflow"?"border-rose-500/70 shadow-lg shadow-rose-950/40":k==="peek"?"border-amber-400/70":"border-sky-500/30"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-bold text-sky-300 font-mono",children:["1. Fixed Array Stack (MAX_CAP = ",p,")"]}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Contiguous slots ",e.jsxs("code",{className:"font-mono text-slate-300",children:["data[0..",p-1,"]"]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-lg border ${n===-1?"bg-rose-950/60 border-rose-500/50 text-rose-300":n===p-1?"bg-amber-950/60 border-amber-500/50 text-amber-300":"bg-slate-900 border-slate-700 text-sky-300"}`,children:["top = ",e.jsx("strong",{children:n})]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300",children:["count = ",e.jsx("strong",{children:n+1}),"/",p]})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-[11px] font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-md border ${n===-1?"bg-rose-500/20 border-rose-400 text-rose-300 font-bold":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["isEmpty (top == -1): ",n===-1?"TRUE":"FALSE"]}),e.jsxs("span",{className:`px-2.5 py-1 rounded-md border ${n===p-1?"bg-amber-500/20 border-amber-400 text-amber-300 font-bold":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["isFull (top == ",p-1,"): ",n===p-1?"TRUE":"FALSE"]})]}),e.jsxs("div",{className:"space-y-2 pt-1",children:[Array.from({length:p},(t,r)=>p-1-r).map(t=>{const r=t<=n,o=t===n,d=N[t],i=!r&&d!==null;return e.jsxs("div",{className:`flex items-center justify-between px-3.5 py-2.5 rounded-xl border font-mono transition-all duration-200 ${o?k==="peek"?"bg-amber-950/50 border-amber-400 shadow-md shadow-amber-950/50":"bg-sky-950/60 border-sky-400 shadow-md shadow-sky-950/50":r?"bg-slate-900 border-slate-700 text-slate-100":"bg-slate-950/60 border-slate-800/80 border-dashed text-slate-600"}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400",children:["data[",t,"]"]}),e.jsx("span",{className:"text-sm font-bold",children:r?e.jsx("span",{className:"text-white",children:d}):i?e.jsxs("span",{className:"text-slate-500 line-through",title:"Stale value left in RAM after top--",children:[d," ",e.jsx("span",{className:"no-underline text-[10px] font-normal",children:"(stale)"})]}):e.jsx("span",{className:"text-slate-600 text-xs",children:"[ empty ]"})})]}),e.jsx("div",{children:o&&e.jsxs("span",{className:`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${k==="peek"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-sky-500/20 border-sky-400 text-sky-300"}`,children:["← TOP ",k==="peek"?"(PEEK)":""]})})]},t)}),e.jsxs("div",{className:`flex items-center justify-between px-3.5 py-2 rounded-xl border font-mono text-xs ${n===-1?"bg-rose-950/40 border-rose-500/60 text-rose-300 font-bold":"bg-slate-900/40 border-slate-800/60 text-slate-600"}`,children:[e.jsx("span",{children:"index [-1] (empty sentinel)"}),n===-1&&e.jsx("span",{children:"← TOP (UNDERFLOW GUARD)"})]})]})]}),(a==="compare"||a==="linked")&&e.jsxs("div",{className:`rounded-2xl border p-5 bg-slate-950/90 space-y-4 transition-colors ${A==="underflow"?"border-rose-500/70 shadow-lg shadow-rose-950/40":A==="peek"?"border-amber-400/70":"border-emerald-500/30"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-emerald-300 font-mono",children:"2. Linked List Stack (head Pointer)"}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Dynamic heap nodes (",e.jsx("code",{className:"font-mono text-slate-300",children:"malloc"})," / ",e.jsx("code",{className:"font-mono text-slate-300",children:"free"}),")"]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-lg border ${s.length===0?"bg-rose-950/60 border-rose-500/50 text-rose-300":"bg-slate-900 border-slate-700 text-emerald-300"}`,children:["head = ",e.jsx("strong",{children:s.length>0?s[0].addr:"NULL"})]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300",children:["size = ",e.jsx("strong",{children:s.length})," (∞)"]})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 text-[11px] font-mono",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-md border ${s.length===0?"bg-rose-500/20 border-rose-400 text-rose-300 font-bold":"bg-slate-900 border-slate-800 text-slate-500"}`,children:["isEmpty (head == NULL): ",s.length===0?"TRUE":"FALSE"]}),e.jsx("span",{className:"px-2.5 py-1 rounded-md border bg-emerald-950/40 border-emerald-700/50 text-emerald-300",children:"Fixed Cap: NONE (grows on heap)"})]}),e.jsxs("div",{className:"space-y-2 pt-1 max-h-[340px] overflow-y-auto pr-1",children:[s.length===0?e.jsx("div",{className:"p-6 rounded-xl border border-dashed border-rose-500/50 bg-rose-950/20 text-center font-mono text-xs text-rose-300",children:"head → NULL (0 heap frames allocated; Pop triggers Underflow)"}):s.map((t,r)=>{const o=r===0,d=r+1<s.length?s[r+1].addr:"NULL";return e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:`flex items-center justify-between px-3.5 py-2.5 rounded-xl border font-mono transition-all duration-200 ${o?A==="peek"?"bg-amber-950/50 border-amber-400 shadow-md shadow-amber-950/50":"bg-emerald-950/50 border-emerald-400 shadow-md shadow-emerald-950/50":"bg-slate-900 border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-[11px] px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400",children:["@",t.addr]}),e.jsxs("span",{className:"text-sm font-bold text-white",children:["data: ",t.val]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-[11px] text-sky-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800",children:["next → ",d]}),o&&e.jsxs("span",{className:`text-[11px] font-bold px-2 py-0.5 rounded-full border ${A==="peek"?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-emerald-500/20 border-emerald-400 text-emerald-300"}`,children:["HEAD ",A==="peek"?"(PEEK)":""]})]})]}),r<s.length-1&&e.jsx("div",{className:"text-center text-emerald-500 text-xs font-mono leading-none",children:"↓"})]},t.id)}),s.length>0&&e.jsx("div",{className:"text-center pt-1",children:e.jsx("span",{className:"inline-block px-3 py-1 rounded-lg bg-slate-900 border border-rose-500/40 text-rose-400 font-mono text-[11px] font-bold",children:"↓ NULL (Stack Bottom)"})})]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 font-mono text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold",children:["FRAME: ",w.op]}),e.jsxs("span",{className:"text-slate-400",children:["Active Value: ",e.jsx("strong",{className:"text-white",children:w.val})]})]}),e.jsx("span",{className:"text-slate-500",children:"All operations run in O(1)"})]}),(a==="compare"||a==="array")&&e.jsxs("div",{className:"text-sky-300",children:[e.jsx("span",{className:"text-slate-500",children:"Array C Trace: "}),w.arrayTrace]}),(a==="compare"||a==="linked")&&e.jsxs("div",{className:"text-emerald-300",children:[e.jsx("span",{className:"text-slate-500",children:"Linked C Trace: "}),w.linkedTrace]}),e.jsxs("div",{className:"pt-1 text-cyan-200 flex items-start gap-2",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:w.message})]})]})]})}),e.jsxs("section",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Beginner Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"1️⃣ Fixed Array Stack (top = -1)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Start ",e.jsx("code",{className:"font-mono text-amber-300",children:"top = -1"}),". On Push, increment ",e.jsx("strong",{children:"before"})," writing (",e.jsx("code",{className:"font-mono text-sky-300",children:"++top"}),"). On Pop, read ",e.jsx("strong",{children:"before"})," decrementing (",e.jsx("code",{className:"font-mono text-rose-300",children:"top--"}),")."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("div",{children:"if (s->top == MAX_CAP - 1) return false; // Overflow"}),e.jsx("div",{children:"s->data[++(s->top)] = value;"}),e.jsx("div",{children:"if (s->top == -1) return false; // Underflow"}),e.jsx("div",{children:"*out = s->data[(s->top)--];"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"2️⃣ Linked List Stack (head = TOP)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Treat ",e.jsx("code",{className:"font-mono text-emerald-300",children:"head"})," as the top so both Push and Pop touch only the first node in ",e.jsx("strong",{children:"O(1)"}),". Always save ",e.jsx("code",{className:"font-mono",children:"temp = head"})," and call ",e.jsx("code",{className:"font-mono text-rose-300",children:"free(temp)"})," on Pop!"]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1",children:[e.jsx("div",{children:"newNode->next = s->head; s->head = newNode; // Push"}),e.jsx("div",{children:"Node *temp = s->head;"}),e.jsx("div",{children:"s->head = temp->next; free(temp); // Pop"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Architectural Trade-Offs"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Cache Locality:"})," Array slots sit side by side in RAM, beating scattered heap nodes in tight loops."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Memory Waste vs Overhead:"})," Empty array slots waste unused capacity upfront; linked nodes pay an extra ",e.jsx("code",{className:"font-mono text-cyan-300",children:"next"})," pointer (8 bytes on 64-bit) per item."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Growth Ceiling:"})," Arrays hit hard Overflow at ",e.jsx("code",{className:"font-mono",children:"MAX_CAP"}),"; linked lists grow until OS heap runs out."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Common Beginner Traps"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Post-increment on Push:"})," Writing ",e.jsx("code",{className:"font-mono text-rose-300",children:"data[top++]"})," when ",e.jsx("code",{className:"font-mono",children:"top = -1"})," writes into ",e.jsx("code",{className:"font-mono",children:"data[-1]"}),"!"]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Checking ",e.jsx("code",{className:"font-mono",children:"top <= 0"})," for empty:"]})," Index ",e.jsx("code",{className:"font-mono",children:"0"})," holds a valid bottom element—only ",e.jsx("code",{className:"font-mono",children:"top == -1"})," is empty."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting ",e.jsx("code",{className:"font-mono",children:"free(temp)"}),":"]})," Moving ",e.jsx("code",{className:"font-mono",children:"head = head->next"})," without freeing leaks heap memory on every Pop."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300 mb-4",children:"Complexity & Memory Summary"}),e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation / Property"}),e.jsx("th",{className:"py-2 px-4 text-sky-300",children:"Array Stack (top = -1)"}),e.jsx("th",{className:"py-2 pl-4 text-emerald-300",children:"Linked List Stack (head)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Push / Pop / Peek"}),e.jsx("td",{className:"py-2.5 px-4 text-emerald-400",children:"O(1) worst-case"}),e.jsx("td",{className:"py-2.5 pl-4 text-emerald-400",children:"O(1) worst-case"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"isEmpty Guard"}),e.jsx("td",{className:"py-2.5 px-4",children:"top == -1"}),e.jsx("td",{className:"py-2.5 pl-4",children:"head == NULL"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Overflow Condition"}),e.jsx("td",{className:"py-2.5 px-4 text-amber-300",children:"top == MAX_CAP - 1"}),e.jsx("td",{className:"py-2.5 pl-4",children:"malloc() == NULL (heap full)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4 text-slate-200",children:"Space Overhead"}),e.jsx("td",{className:"py-2.5 px-4",children:"Fixed MAX_CAP upfront; 0 ptr/item"}),e.jsx("td",{className:"py-2.5 pl-4",children:"Dynamic; +1 next ptr per node"})]})]})]})]})]}),e.jsxs("section",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(H,{code:R,initialCode:R,title:"stack_adt_demo.c"})]}),e.jsx("section",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(z,{questions:K})}),e.jsx("section",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Y,{content:G,title:"DSA Topic Note: Stack ADT Architecture — Array (top = -1) vs Dynamic Linked List"})}),e.jsx("section",{ref:y,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(B,{})})]})]})}export{re as default};
