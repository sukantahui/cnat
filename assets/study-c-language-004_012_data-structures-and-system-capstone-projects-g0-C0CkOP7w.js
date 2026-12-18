import{j as e}from"./vendor-react-core-ChRuzK86.js";import{C as t}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
/* Singly Linked List Node Definition */\r
typedef struct Node {\r
    int data;\r
    struct Node *next;\r
} Node;\r
\r
/* Helper: Create a new heap-allocated node */\r
Node *createNode(int data) {\r
    Node *newNode = (Node *)malloc(sizeof(Node));\r
    if (newNode == NULL) {\r
        fprintf(stderr, "Error: Memory allocation failed for new node!\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    newNode->data = data;\r
    newNode->next = NULL;\r
    return newNode;\r
}\r
\r
/* 1. Insert at head (Beginning): O(1) */\r
void insertHead(Node **headRef, int data) {\r
    Node *newNode = createNode(data);\r
    newNode->next = *headRef;\r
    *headRef = newNode;\r
}\r
\r
/* 2. Insert at tail (End): O(N) */\r
void insertTail(Node **headRef, int data) {\r
    Node *newNode = createNode(data);\r
    if (*headRef == NULL) {\r
        *headRef = newNode;\r
        return;\r
    }\r
    Node *current = *headRef;\r
    while (current->next != NULL) {\r
        current = current->next;\r
    }\r
    current->next = newNode;\r
}\r
\r
/* 3. Delete node by value: O(N) */\r
bool deleteNode(Node **headRef, int key) {\r
    if (*headRef == NULL) return false;\r
\r
    Node *temp = *headRef;\r
\r
    /* If head holds the key */\r
    if (temp->data == key) {\r
        *headRef = temp->next;\r
        free(temp);\r
        return true;\r
    }\r
\r
    /* Search for key while keeping track of previous node */\r
    Node *prev = NULL;\r
    while (temp != NULL && temp->data != key) {\r
        prev = temp;\r
        temp = temp->next;\r
    }\r
\r
    if (temp == NULL) return false; /* Key not found */\r
\r
    prev->next = temp->next;\r
    free(temp);\r
    return true;\r
}\r
\r
/* 4. In-place iterative list reversal: O(N) time, O(1) space */\r
void reverseList(Node **headRef) {\r
    Node *prev = NULL;\r
    Node *current = *headRef;\r
    Node *next = NULL;\r
\r
    while (current != NULL) {\r
        next = current->next;   /* Store next pointer */\r
        current->next = prev;   /* Reverse current node's pointer */\r
        prev = current;         /* Move prev forward */\r
        current = next;         /* Move current forward */\r
    }\r
    *headRef = prev;\r
}\r
\r
/* 5. Traverse and display list */\r
void displayList(const Node *head) {\r
    if (head == NULL) {\r
        printf("    [Empty List: NULL]\\n");\r
        return;\r
    }\r
    printf("    ");\r
    const Node *curr = head;\r
    while (curr != NULL) {\r
        printf("[%d] -> ", curr->data);\r
        curr = curr->next;\r
    }\r
    printf("NULL\\n");\r
}\r
\r
/* 6. Clean up heap memory */\r
void freeList(Node **headRef) {\r
    Node *current = *headRef;\r
    while (current != NULL) {\r
        Node *next = current->next;\r
        free(current);\r
        current = next;\r
    }\r
    *headRef = NULL;\r
}\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  Singly Linked List Implementation in Pure C\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    Node *head = NULL;\r
\r
    printf(">>> Step 1: Inserting elements at Head and Tail...\\n");\r
    insertHead(&head, 30);\r
    insertHead(&head, 20);\r
    insertHead(&head, 10);\r
    insertTail(&head, 40);\r
    insertTail(&head, 50);\r
\r
    printf("    Current List:\\n");\r
    displayList(head);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Step 2: Deleting node with value 30...\\n");\r
    if (deleteNode(&head, 30)) {\r
        printf("    Node 30 deleted successfully.\\n");\r
    }\r
    printf("    Current List:\\n");\r
    displayList(head);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Step 3: In-Place Iterative List Reversal (O(1) auxiliary space)...\\n");\r
    reverseList(&head);\r
    printf("    Reversed List:\\n");\r
    displayList(head);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Step 4: Deallocating all heap nodes with freeList()...\\n");\r
    freeList(&head);\r
    displayList(head);\r
\r
    printf("\\n=== Singly Linked List Operations Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,s=[{question:"What is a Singly Linked List and how does it differ from a contiguous array?",answer:"A Singly Linked List is a linear collection of nodes dynamically allocated in non-contiguous heap memory. Each node contains data and a pointer ('next') to the succeeding node, allowing O(1) dynamic insertions/deletions without resizing or shifting contiguous memory blocks."},{question:"Why must functions that modify the head pointer receive a pointer-to-pointer (Node **headRef)?",answer:"Because C is strictly pass-by-value. Passing a single pointer 'Node *head' passes a copy of the address. Modifying 'head' locally would not change the caller's head variable. Passing 'Node **headRef' allows dereferencing (*headRef = newNode) to modify the caller's actual head pointer."},{question:"What is the time complexity of inserting a node at the head of a Singly Linked List?",answer:"O(1) constant time, because updating the new node's next pointer to current head and resetting head requires only two pointer assignments regardless of list length."},{question:"What is the time complexity of inserting a node at the tail without a tail pointer?",answer:"O(N) linear time, because you must traverse from head through all N nodes until current->next is NULL before attaching the new node."},{question:"How do you achieve O(1) tail insertions in a linked list?",answer:"By maintaining an auxiliary 'tail' pointer (Node *tail) that continuously points to the last node in the list."},{question:"What is the classic 3-pointer algorithm for reversing a Singly Linked List in-place?",answer:"Initialize prev = NULL, current = head, next = NULL. In a loop: next = current->next; current->next = prev; prev = current; current = next. Finally, set *headRef = prev. Time complexity is O(N) with O(1) space."},{question:"What happens if you free a node before updating its predecessor's next pointer?",answer:"You lose the reference to the remainder of the list, causing a massive memory leak and leaving the predecessor with a dangling pointer."},{question:"How do you detect a cycle (infinite loop) in a Singly Linked List?",answer:"Using Floyd's Tortoise and Hare cycle-finding algorithm: maintain two pointers (slow moving 1 step, fast moving 2 steps). If they ever meet (slow == fast), a cycle exists."},{question:"How do you find the middle element of a linked list in a single pass?",answer:"Advance a 'fast' pointer 2 steps and a 'slow' pointer 1 step per iteration. When 'fast' reaches NULL or the last node, 'slow' points to the exact middle node."},{question:"Why does traversing a linked list have worse CPU cache locality than an array?",answer:"Array elements reside in contiguous RAM addresses, allowing the CPU hardware prefetcher to load entire cache lines. Linked list nodes are scattered across the heap, causing frequent CPU cache misses on pointer dereferences."},{question:"What is a Dummy Head (Sentinel Node) pattern in linked list implementation?",answer:"An extra dummy node allocated at the beginning of the list that never stores real data. It simplifies insertion and deletion code by eliminating special edge cases for updating the head pointer."},{question:"How do you delete the entire linked list cleanly without memory leaks?",answer:"Iterate through the list using: while (curr != NULL) { Node *next = curr->next; free(curr); curr = next; } *headRef = NULL;"},{question:"What is the space complexity overhead of a Singly Linked List compared to an array?",answer:"Each node incurs the overhead of storing a pointer (8 bytes on 64-bit systems) plus heap allocator metadata per node, making it less memory-dense than a contiguous array."},{question:"Can binary search be performed on a Singly Linked List in O(log N) time?",answer:"No. Because linked lists lack random access, jumping to the middle node requires O(N) sequential traversal, making binary search on linked lists O(N) rather than O(log N)."},{question:"How do you merge two sorted Singly Linked Lists into one sorted list?",answer:"Compare the heads of both lists, attach the smaller node to the merged list's tail, and advance the corresponding pointer. Repeat until one list is empty, then splice the remaining nodes in O(N+M) time."},{question:"What is the difference between a shallow copy and a deep copy of a linked list?",answer:"A shallow copy merely copies the head pointer, sharing node memory. A deep copy allocates new heap nodes for every element and duplicates all payload data."},{question:"How do you remove duplicates from an unsorted linked list?",answer:"Either use a nested loop (O(N^2) time, O(1) space) or store seen values in an auxiliary hash set / boolean lookup array (O(N) time, O(N) space)."},{question:"How do you find the Nth node from the end of a Singly Linked List in one pass?",answer:"Use two pointers: advance the 'first' pointer N nodes forward, then move both 'first' and 'second' pointers at equal speed until 'first' reaches NULL. 'second' will point to the Nth node from the end."},{question:"What happens if malloc fails when creating a new node?",answer:"malloc returns NULL. Robust programs verify 'if (newNode == NULL)' and handle the out-of-memory condition gracefully rather than dereferencing NULL."},{question:"Can a linked list node contain a flexible array member or pointer to another struct?",answer:"Yes, nodes can store arbitrary payloads including pointers, structs, strings, or function pointers."},{question:"How do you check if a Singly Linked List is a palindrome?",answer:"Find the middle using slow/fast pointers, reverse the second half in-place, compare the first half and reversed second half for equality, and optionally restore the original list structure."},{question:"What is the time complexity of deleting the last node (tail) in a Singly Linked List?",answer:"O(N), because you must traverse from the head to find the second-to-last node in order to set its next pointer to NULL."},{question:"Why should you set *headRef = NULL after freeing all nodes?",answer:"To ensure the caller's head pointer is not left as a dangling pointer pointing to deallocated heap memory."},{question:"How does the Linux kernel implement linked lists (struct list_head)?",answer:"The Linux kernel embeds generic circular doubly linked list pointers (struct list_head { struct list_head *next, *prev; }) inside data structures, navigating back to enclosing structs via container_of()."},{question:"When should you choose a Linked List over a dynamic array (like std::vector or resizable C array)?",answer:"When frequent insertions and deletions occur at the beginning or middle of the collection, when the maximum capacity is completely unpredictable, or when reference stability of existing nodes is required."}],o=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 0 (MODULE 004_012)\r
SINGLY LINKED LISTS IN C: NODE ANATOMY, OPERATIONS & MEMORY SAFETY\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. NODE STRUCTURE & HEAP ALLOCATION\r
   typedef struct Node {\r
       int data;\r
       struct Node *next;\r
   } Node;\r
\r
   Node *newNode = (Node *)malloc(sizeof(Node));\r
   newNode->data = 100;\r
   newNode->next = NULL;\r
\r
2. WHY USE POINTER-TO-POINTER (NODE **HEADREF)?\r
   - In C, arguments are passed by value (copied).\r
   - Passing (Node *head) cannot modify the caller's head variable.\r
   - Passing (Node **headRef) allows modifying *headRef directly:\r
     *headRef = newNode;\r
\r
3. CORE OPERATIONS & TIME COMPLEXITIES\r
   - Insert at Head: O(1)\r
   - Insert at Tail: O(N) (or O(1) with a tail pointer)\r
   - Search by Value: O(N)\r
   - Delete by Value: O(N)\r
   - In-Place Reversal: O(N) time, O(1) auxiliary space\r
\r
4. THE 3-POINTER IN-PLACE REVERSAL ALGORITHM\r
   Node *prev = NULL, *current = *headRef, *next = NULL;\r
   while (current != NULL) {\r
       next = current->next;\r
       current->next = prev;\r
       prev = current;\r
       current = next;\r
   }\r
   *headRef = prev;\r
\r
5. CLEAN DEALLOCATION (PREVENTING MEMORY LEAKS)\r
   while (curr != NULL) {\r
       Node *next = curr->next;\r
       free(curr);\r
       curr = next;\r
   }\r
   *headRef = NULL;\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,l=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_012"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 0"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:"Singly Linked Lists in C: Node Anatomy, Heap Allocation & In-Place Reversal"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:["Master dynamic non-contiguous data structures in C. Understand self-referential structures, pointer-to-pointer parameter passing (",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400 font-mono",children:"Node **headRef"}),"), $O(1)$ head insertions, and the classic 3-pointer in-place reversal algorithm."]})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"🔗 Classroom Story: The Array Resizing Bottleneck at Barrackpore"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Barrackpore lab, ",e.jsx("strong",{children:"Swadeep"})," was inserting items into a dynamic array. Whenever he inserted an element at index 0, ",e.jsx("code",{children:"realloc()"})," and ",e.jsx("code",{children:"memmove()"})," had to shift 500,000 integers to the right, grinding the system to a crawl."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," explained the power of linked memory: ",e.jsx("em",{children:"“In an array, physical memory is contiguous. In a linked list, each node is an independent heap island connected by pointer bridges. To insert at the front, you don't shift half a million numbers—you simply wire the new node's pointer to the existing head in $O(1)$ constant time!”"})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: Singly Linked List Node Chain"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 240",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"Singly Linked List Memory Architecture",children:[e.jsx("rect",{width:"900",height:"240",fill:"none"}),e.jsx("rect",{x:"30",y:"90",width:"100",height:"50",rx:"6",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"80",y:"115",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"head"}),e.jsx("text",{x:"80",y:"130",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"0x7FFE00"}),e.jsx("path",{d:"M 130 115 L 180 115",stroke:"#38bdf8",strokeWidth:"3",markerEnd:"url(#arrow-link)"}),e.jsx("rect",{x:"180",y:"70",width:"160",height:"90",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("rect",{x:"180",y:"70",width:"90",height:"90",fill:"#064e3b"}),e.jsx("text",{x:"225",y:"115",fill:"#ffffff",fontSize:"18",fontWeight:"bold",textAnchor:"middle",children:"10"}),e.jsx("text",{x:"225",y:"140",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"data"}),e.jsx("text",{x:"305",y:"115",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"next"}),e.jsx("text",{x:"305",y:"135",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"0x7FFE60"}),e.jsx("path",{d:"M 340 115 L 400 115",stroke:"#10b981",strokeWidth:"3",markerEnd:"url(#arrow-link)"}),e.jsx("rect",{x:"400",y:"70",width:"160",height:"90",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("rect",{x:"400",y:"70",width:"90",height:"90",fill:"#064e3b"}),e.jsx("text",{x:"445",y:"115",fill:"#ffffff",fontSize:"18",fontWeight:"bold",textAnchor:"middle",children:"20"}),e.jsx("text",{x:"445",y:"140",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"data"}),e.jsx("text",{x:"525",y:"115",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"next"}),e.jsx("text",{x:"525",y:"135",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"0x7FFE90"}),e.jsx("path",{d:"M 560 115 L 620 115",stroke:"#10b981",strokeWidth:"3",markerEnd:"url(#arrow-link)"}),e.jsx("rect",{x:"620",y:"70",width:"160",height:"90",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("rect",{x:"620",y:"70",width:"90",height:"90",fill:"#064e3b"}),e.jsx("text",{x:"665",y:"115",fill:"#ffffff",fontSize:"18",fontWeight:"bold",textAnchor:"middle",children:"30"}),e.jsx("text",{x:"665",y:"140",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"data"}),e.jsx("text",{x:"745",y:"115",fill:"#f43f5e",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"NULL"}),e.jsx("text",{x:"745",y:"135",fill:"#fda4af",fontSize:"9",textAnchor:"middle",children:"0x000000"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow-link",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})})})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: The Pointer-to-Pointer Parameter Rule"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-600 dark:text-rose-400",children:"❌ The Single Pointer Trap (Pass-by-Value)"}),e.jsx("pre",{className:"bg-slate-900 text-rose-300 p-3 rounded-lg text-xs font-mono overflow-x-auto",children:`void insertHead(Node *head, int val) {
    Node *newNode = createNode(val);
    newNode->next = head;
    head = newNode; // Only modifies local copy!
}`}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:["When ",e.jsx("code",{children:"head"})," is passed by value, changing ",e.jsx("code",{children:"head"})," locally has zero effect on the caller's pointer in ",e.jsx("code",{children:"main()"}),"."]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-600 dark:text-emerald-400",children:"✅ The Double Pointer Idiom (Pass-by-Reference)"}),e.jsx("pre",{className:"bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto",children:`void insertHead(Node **headRef, int val) {
    Node *newNode = createNode(val);
    newNode->next = *headRef;
    *headRef = newNode; // Modifies caller's head!
}`}),e.jsxs("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:["Passing ",e.jsx("code",{children:"&head"})," allows dereferencing ",e.jsx("code",{children:"*headRef"})," to directly mutate the caller's actual head pointer."]})]})]}),e.jsxs("div",{className:"bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"The 3-Pointer In-Place Reversal Protocol"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Reverses links in $O(N)$ time with $O(1)$ auxiliary space without allocating a single new node:"}),e.jsx("pre",{className:"text-xs font-mono text-slate-200 bg-slate-800 p-3 rounded-lg overflow-x-auto",children:`Node *prev = NULL, *current = *headRef, *next = NULL;
while (current != NULL) {
    next = current->next;   // 1. Save next node pointer
    current->next = prev;   // 2. Reverse current pointer
    prev = current;         // 3. Move prev forward
    current = next;         // 4. Move current forward
}
*headRef = prev;`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Complete Singly Linked List Implementation"}),e.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:"This program demonstrates dynamic heap node creation, head/tail insertion, search-and-delete, 3-pointer in-place reversal, and clean heap deallocation."}),e.jsx(t,{fileName:"SinglyLinkedListDemo.c",code:i,title:"Singly Linked List CRUD & In-Place Reversal Engine"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  Singly Linked List Implementation in Pure C
=====================================================

>>> Step 1: Inserting elements at Head and Tail...
    Current List:
    [10] -> [20] -> [30] -> [40] -> [50] -> NULL

-----------------------------------------------------
>>> Step 2: Deleting node with value 30...
    Node 30 deleted successfully.
    Current List:
    [10] -> [20] -> [40] -> [50] -> NULL

-----------------------------------------------------
>>> Step 3: In-Place Iterative List Reversal (O(1) auxiliary space)...
    Reversed List:
    [50] -> [40] -> [20] -> [10] -> NULL

-----------------------------------------------------
>>> Step 4: Deallocating all heap nodes with freeList()...
    [Empty List: NULL]

=== Singly Linked List Operations Completed Successfully ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Freeing Node Before Storing Next"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Writing ",e.jsx("code",{children:"free(curr); curr = curr->next;"})," is a critical use-after-free error. Once freed, reading ",e.jsx("code",{children:"curr->next"})," accesses deallocated memory. Always cache ",e.jsx("code",{children:"Node *next = curr->next; free(curr); curr = next;"}),"."]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Nullify Head After Freeing List"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Always set ",e.jsx("code",{children:"*headRef = NULL;"})," at the conclusion of your ",e.jsx("code",{children:"freeList()"})," cleanup function to prevent lingering dangling pointer bugs."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: Why Can't We Binary Search a Linked List?"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["Why can't we execute Binary Search in $O(\\log N)$ on a sorted linked list? Because Binary Search requires instantaneous $O(1)$ random access to calculate ",e.jsx("code",{children:"mid = (low + high) / 2"}),". Finding the middle node of a linked list requires $O(N)$ sequential traversal, keeping the overall search time strictly at $O(N)$!"]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(r,{questions:s})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(n,{note:o,fileName:"Topic0_Singly_Linked_Lists_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"A programmer who masters pointers and linked lists stops thinking about code as lines of text and begins visualizing memory as an interactive network of interconnected nodes."})]}),C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
/* Doubly Linked List Node Definition */\r
typedef struct DNode {\r
    int data;\r
    struct DNode *prev;\r
    struct DNode *next;\r
} DNode;\r
\r
/* Create a new doubly linked heap node */\r
DNode *createDNode(int data) {\r
    DNode *node = (DNode *)malloc(sizeof(DNode));\r
    if (node == NULL) {\r
        perror("Failed to allocate memory for DNode");\r
        exit(EXIT_FAILURE);\r
    }\r
    node->data = data;\r
    node->prev = NULL;\r
    node->next = NULL;\r
    return node;\r
}\r
\r
/* 1. Insert at Head of Doubly Linked List: O(1) */\r
void insertDHead(DNode **headRef, int data) {\r
    DNode *newNode = createDNode(data);\r
    newNode->next = *headRef;\r
    if (*headRef != NULL) {\r
        (*headRef)->prev = newNode;\r
    }\r
    *headRef = newNode;\r
}\r
\r
/* 2. Insert at Tail of Doubly Linked List: O(N) or O(1) with tail */\r
void insertDTail(DNode **headRef, int data) {\r
    DNode *newNode = createDNode(data);\r
    if (*headRef == NULL) {\r
        *headRef = newNode;\r
        return;\r
    }\r
    DNode *temp = *headRef;\r
    while (temp->next != NULL) {\r
        temp = temp->next;\r
    }\r
    temp->next = newNode;\r
    newNode->prev = temp;\r
}\r
\r
/* 3. Delete specific node in O(1) time when node pointer is given */\r
void deleteDNode(DNode **headRef, DNode *target) {\r
    if (*headRef == NULL || target == NULL) return;\r
\r
    /* If target is head node */\r
    if (*headRef == target) {\r
        *headRef = target->next;\r
    }\r
\r
    /* Adjust next node's prev pointer */\r
    if (target->next != NULL) {\r
        target->next->prev = target->prev;\r
    }\r
\r
    /* Adjust prev node's next pointer */\r
    if (target->prev != NULL) {\r
        target->prev->next = target->next;\r
    }\r
\r
    free(target);\r
}\r
\r
/* 4. Display Forward and Backward */\r
void displayForward(const DNode *head) {\r
    printf("    Forward  : ");\r
    const DNode *curr = head;\r
    while (curr != NULL) {\r
        printf("[%d] <-> ", curr->data);\r
        curr = curr->next;\r
    }\r
    printf("NULL\\n");\r
}\r
\r
void displayBackward(const DNode *head) {\r
    if (head == NULL) {\r
        printf("    Backward : NULL\\n");\r
        return;\r
    }\r
    /* Seek to tail */\r
    const DNode *curr = head;\r
    while (curr->next != NULL) {\r
        curr = curr->next;\r
    }\r
    printf("    Backward : ");\r
    while (curr != NULL) {\r
        printf("[%d] <-> ", curr->data);\r
        curr = curr->prev;\r
    }\r
    printf("NULL\\n");\r
}\r
\r
/* 5. Free Doubly Linked List */\r
void freeDList(DNode **headRef) {\r
    DNode *curr = *headRef;\r
    while (curr != NULL) {\r
        DNode *next = curr->next;\r
        free(curr);\r
        curr = next;\r
    }\r
    *headRef = NULL;\r
}\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  Doubly Linked List & Bidirectional Traversal in C\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    DNode *head = NULL;\r
\r
    printf(">>> Step 1: Populating Doubly Linked List...\\n");\r
    insertDHead(&head, 20);\r
    insertDHead(&head, 10);\r
    insertDTail(&head, 30);\r
    insertDTail(&head, 40);\r
    insertDTail(&head, 50);\r
\r
    displayForward(head);\r
    displayBackward(head);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Step 2: Deleting middle node (30) in O(1) pointer time...\\n");\r
    /* Locate node with data 30 */\r
    DNode *target = head;\r
    while (target != NULL && target->data != 30) {\r
        target = target->next;\r
    }\r
    if (target != NULL) {\r
        deleteDNode(&head, target);\r
        printf("    Node 30 deleted.\\n");\r
    }\r
\r
    displayForward(head);\r
    displayBackward(head);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Step 3: Deallocating all heap nodes...\\n");\r
    freeDList(&head);\r
    displayForward(head);\r
\r
    printf("\\n=== Doubly Linked List Operations Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,c=[{question:"What is a Doubly Linked List (DLL) and what are its advantages over a Singly Linked List?",answer:"A Doubly Linked List contains two pointers per node: 'next' and 'prev'. This permits bidirectional traversal (forward and backward) and allows deleting a node in O(1) time given only a pointer to that node without having to search for its predecessor."},{question:"How does O(1) node deletion work in a Doubly Linked List?",answer:"node->prev->next = node->next; if (node->next) node->next->prev = node->prev; free(node); Because each node already knows its predecessor via 'prev', no list traversal is needed."},{question:"What is a Circular Linked List (CLL)?",answer:"A linked list where the last node's 'next' pointer points back to the first node (head) rather than NULL, forming a continuous circular loop."},{question:"What is a Sentinel (Dummy Head / Tail) Node in Doubly Linked Lists?",answer:"Permanent dummy nodes at head and tail that eliminate null checks. In a sentinel-based DLL, every real data node always has a valid non-null 'prev' and 'next', drastically reducing edge-case bugs."},{question:"How does an LRU (Least Recently Used) Cache use a Doubly Linked List?",answer:"An LRU Cache pairs a Hash Table (for O(1) lookup) with a Doubly Linked List. When an item is accessed, it is detached in O(1) and moved to the head (Most Recently Used). When capacity is full, the tail node (Least Recently Used) is evicted in O(1)."},{question:"What is the memory overhead of a Doubly Linked List node compared to a Singly Linked List node?",answer:"A DLL node stores an additional 8-byte pointer ('prev' on 64-bit systems), increasing node size by 8 bytes."},{question:"How do you detect the termination condition when traversing a Circular Linked List?",answer:"Compare current against the starting node pointer (head): Node *curr = head; if (curr) do { /* process */ curr = curr->next; } while (curr != head);"},{question:"What happens if you insert a node into a DLL and forget to update node->next->prev?",answer:"Forward traversal will work, but backward traversal from the tail will skip the new node or jump to corrupted memory, creating an inconsistent asymmetric list."},{question:"What is a Circular Doubly Linked List (CDLL)?",answer:"A list where head->prev points to the tail node, and tail->next points to the head node. Both the first and last elements are directly accessible in O(1) time from the head."},{question:"How does the Linux kernel implement its universal 'struct list_head'?",answer:"It uses a circular doubly linked list where each node contains only 'next' and 'prev' pointers, embedded inside larger data structs."},{question:"How do you reverse a Doubly Linked List in-place?",answer:"Iterate through each node and swap its 'prev' and 'next' pointers: DNode *temp = curr->prev; curr->prev = curr->next; curr->next = temp; curr = curr->prev;"},{question:"What is a common real-world use case for Circular Linked Lists?",answer:"Round-robin CPU process schedulers, media playlist repeat loops, multiplayer turn-based game rotations, and audio buffer ring streams."},{question:"How do you split a Circular Linked List into two equal circular halves?",answer:"Use slow and fast pointers to find the midpoint, set mid->next to head (first circular half), and tail->next to mid->next (second circular half)."},{question:"Can a Doubly Linked List support O(1) insertion before an arbitrary given node?",answer:"Yes, because given node 'p', its predecessor is immediately accessible via p->prev."},{question:"What happens if free() is called on a node in a Circular Linked List without updating surrounding links?",answer:"The loop is broken and traversing the list leads to undefined behavior or infinite loops over deallocated memory."},{question:"Why are browser history navigation engines implemented using Doubly Linked Lists?",answer:"Because user navigation involves moving backward (Back button -> curr->prev) and forward (Forward button -> curr->next) along a linear history chain."},{question:"What is a Deque (Double-Ended Queue) and how is it implemented with a DLL?",answer:"A collection allowing O(1) push and pop at both head and tail, implemented natively by maintaining head and tail pointers on a Doubly Linked List."},{question:"How do you check if a Doubly Linked List is a palindrome?",answer:"Set left pointer to head and right pointer to tail. Move left forward and right backward, checking left->data == right->data until left meets or crosses right."},{question:"What is the time complexity of finding the size (length) of a Circular Linked List?",answer:"O(N), as you must count nodes starting from head until current->next reaches head."},{question:"How does memory fragmentation affect Doubly Linked Lists over long periods?",answer:"Frequent allocations and deallocations scatter DLL nodes across the heap, increasing heap fragmentation unless a custom memory pool or slab allocator is used."},{question:"What is the difference between an XOR Linked List (Memory Efficient DLL) and a regular DLL?",answer:"An XOR Linked List stores a single pointer field per node equal to (address(prev) ^ address(next)), halving the pointer memory overhead while still supporting bidirectional traversal."},{question:"How do you insert an element into a sorted Doubly Linked List?",answer:"Traverse until current->data >= new_data, then rewire 4 pointers: newNode->next = current, newNode->prev = current->prev, current->prev->next = newNode, current->prev = newNode."},{question:"Can a DLL node's prev pointer be NULL?",answer:"Yes, in a standard non-circular DLL, head->prev is NULL and tail->next is NULL to indicate boundary endpoints."},{question:"Why should you test DLL deletion on single-node lists (head == tail)?",answer:"Single-node lists are the most common source of null pointer dereference crashes when both head and tail must be reset to NULL."},{question:"How do compilers optimize sentinel-node Doubly Linked List traversal?",answer:"Eliminating NULL checks allows the compiler to generate unrolled loops with fewer branch mispredictions."}],h=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 1 (MODULE 004_012)\r
DOUBLY LINKED LISTS & CIRCULAR LINKED LISTS (SENTINELS & LRU BASICS)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. DOUBLY LINKED LIST (DLL) NODE STRUCTURE\r
   typedef struct DNode {\r
       int data;\r
       struct DNode *prev;\r
       struct DNode *next;\r
   } DNode;\r
\r
2. WHY DLL IS ESSENTIAL: O(1) NODE DELETION\r
   - In a Singly Linked List, deleting a node requires O(N) search for its predecessor.\r
   - In a Doubly Linked List, given target pointer 'p':\r
     p->prev->next = p->next;\r
     if (p->next) p->next->prev = p->prev;\r
     free(p);\r
     Time Complexity: Strictly O(1)!\r
\r
3. CIRCULAR LINKED LISTS (CLL & CDLL)\r
   - Last node's 'next' points to head (instead of NULL).\r
   - Head's 'prev' points to tail in a Circular Doubly Linked List.\r
   - Traversal Loop Condition:\r
     DNode *curr = head;\r
     if (curr) do {\r
         // process curr\r
         curr = curr->next;\r
     } while (curr != head);\r
\r
4. SENTINEL NODE PATTERN\r
   - Introducing permanent dummy head and tail nodes removes all NULL boundary checks.\r
   - Every active data node always has non-null 'prev' and 'next'.\r
\r
5. INDUSTRY APPLICATIONS\r
   - LRU Cache Engine (O(1) hit promotion & tail eviction)\r
   - Browser History (Back / Forward navigation)\r
   - OS Round-Robin CPU Process Scheduling (Circular Lists)\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,u=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_012"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 1"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:"Doubly Linked Lists, Circular Lists & Sentinel Nodes in C"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:"Master bidirectional pointer topologies. Discover how Doubly Linked Lists achieve instantaneous $O(1)$ node deletion, implement circular round-robin queues, and understand the foundational data structures powering LRU caches and browser history."})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"⚡ Classroom Story: The Instant O(1) Cache Eviction"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Shyamnagar lab, ",e.jsx("strong",{children:"Tuhina"})," was designing a cache engine. Whenever a cache node was hit, she needed to delete it from its current position and move it to the front. With a Singly Linked List, finding the previous node required an $O(N)$ linear scan on every cache access."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," showed her the power of the ",e.jsx("code",{children:"prev"})," pointer: ",e.jsxs("em",{children:["“In a Doubly Linked List, every node already knows who stands before it! Deleting a node takes exactly two pointer assignments: ",e.jsx("code",{children:"node->prev->next = node->next"})," and ",e.jsx("code",{children:"node->next->prev = node->prev"}),". Zero search loop, strictly $O(1)$ constant time.”"]})," Tuhina implemented the DLL, achieving microsecond-level cache promotions."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: Doubly Linked List Bidirectional Topology"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 240",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"Doubly Linked List Memory Architecture",children:[e.jsx("rect",{width:"900",height:"240",fill:"none"}),e.jsx("rect",{x:"50",y:"60",width:"200",height:"100",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"50",y:"60",width:"50",height:"100",fill:"#0c4a6e"}),e.jsx("text",{x:"75",y:"115",fill:"#7dd3fc",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"NULL"}),e.jsx("rect",{x:"100",y:"60",width:"100",height:"100",fill:"#064e3b"}),e.jsx("text",{x:"150",y:"115",fill:"#ffffff",fontSize:"20",fontWeight:"bold",textAnchor:"middle",children:"10"}),e.jsx("text",{x:"150",y:"140",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"data"}),e.jsx("text",{x:"225",y:"115",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"next"}),e.jsx("path",{d:"M 250 90 L 350 90",stroke:"#10b981",strokeWidth:"2.5",markerEnd:"url(#arrow-dll-right)"}),e.jsx("path",{d:"M 350 130 L 250 130",stroke:"#0ea5e9",strokeWidth:"2.5",markerEnd:"url(#arrow-dll-left)"}),e.jsx("rect",{x:"350",y:"60",width:"200",height:"100",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("rect",{x:"350",y:"60",width:"50",height:"100",fill:"#0c4a6e"}),e.jsx("text",{x:"375",y:"115",fill:"#7dd3fc",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"prev"}),e.jsx("rect",{x:"400",y:"60",width:"100",height:"100",fill:"#064e3b"}),e.jsx("text",{x:"450",y:"115",fill:"#ffffff",fontSize:"20",fontWeight:"bold",textAnchor:"middle",children:"20"}),e.jsx("text",{x:"450",y:"140",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"data"}),e.jsx("text",{x:"525",y:"115",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"next"}),e.jsx("path",{d:"M 550 90 L 650 90",stroke:"#10b981",strokeWidth:"2.5",markerEnd:"url(#arrow-dll-right)"}),e.jsx("path",{d:"M 650 130 L 550 130",stroke:"#0ea5e9",strokeWidth:"2.5",markerEnd:"url(#arrow-dll-left)"}),e.jsx("rect",{x:"650",y:"60",width:"200",height:"100",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"650",y:"60",width:"50",height:"100",fill:"#0c4a6e"}),e.jsx("text",{x:"675",y:"115",fill:"#7dd3fc",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"prev"}),e.jsx("rect",{x:"700",y:"60",width:"100",height:"100",fill:"#064e3b"}),e.jsx("text",{x:"750",y:"115",fill:"#ffffff",fontSize:"20",fontWeight:"bold",textAnchor:"middle",children:"30"}),e.jsx("text",{x:"750",y:"140",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"data"}),e.jsx("rect",{x:"800",y:"60",width:"50",height:"100",fill:"#881337"}),e.jsx("text",{x:"825",y:"115",fill:"#fda4af",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"NULL"}),e.jsxs("defs",{children:[e.jsx("marker",{id:"arrow-dll-right",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})}),e.jsx("marker",{id:"arrow-dll-left",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#0ea5e9"})})]})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: DLL vs Circular vs Sentinel Topologies"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400 text-base",children:"Doubly Linked (DLL)"}),e.jsx("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:"Provides bidirectional navigation. Deleting any node whose pointer is known takes $O(1)$ constant time with zero predecessor search."})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-sky-600 dark:text-sky-400 text-base",children:"Circular List (CLL)"}),e.jsx("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:"Tail links back to head. Ideal for round-robin scheduling, audio ring buffers, and cyclic task dispatchers."})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-purple-600 dark:text-purple-400 text-base",children:"Sentinel Nodes"}),e.jsx("p",{className:"text-xs text-slate-600 dark:text-slate-300 leading-relaxed",children:"Permanent dummy head/tail nodes eliminate special null-boundary checks, producing concise, branch-free list insertion and deletion code."})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Doubly Linked List CRUD & Bidirectional Traversal"}),e.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:"This program demonstrates bidirectional forward/backward traversal, $O(1)$ in-place node deletion, and complete heap memory deallocation."}),e.jsx(t,{fileName:"DoublyCircularListDemo.c",code:d,title:"Doubly Linked List CRUD & Bidirectional Traversal Engine"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  Doubly Linked List & Bidirectional Traversal in C
=====================================================

>>> Step 1: Populating Doubly Linked List...
    Forward  : [10] <-> [20] <-> [30] <-> [40] <-> [50] <-> NULL
    Backward : [50] <-> [40] <-> [30] <-> [20] <-> [10] <-> NULL

-----------------------------------------------------
>>> Step 2: Deleting middle node (30) in O(1) pointer time...
    Node 30 deleted.
    Forward  : [10] <-> [20] <-> [40] <-> [50] <-> NULL
    Backward : [50] <-> [40] <-> [20] <-> [10] <-> NULL

-----------------------------------------------------
>>> Step 3: Deallocating all heap nodes...
    Forward  : NULL

=== Doubly Linked List Operations Completed Successfully ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Asymmetric Pointer Wiring"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["When inserting a node, if you update ",e.jsx("code",{children:"prev->next = node"})," but forget to update ",e.jsx("code",{children:"node->next->prev = node"}),", forward traversal works normally while backward traversal corrupts memory. Always update all 4 pointers on DLL insertion!"]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Sentinel Dummies for Complex Engines"})}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:"When building LRU caches, memory allocators, or event systems, allocate dummy sentinel head and tail nodes to remove special boundary checks and eliminate null dereferences."})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: The Linux Kernel Circular list_head"})}),e.jsx("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:"Why does the Linux kernel implement almost all internal subsystems (task scheduling, network packet buffers, device drivers) with circular doubly linked lists? Because circular DLLs allow inserting and removing nodes at head or tail in $O(1)$ time with zero conditional branching!"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(r,{questions:c})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(n,{note:h,fileName:"Topic1_Doubly_Circular_Lists_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"Doubly linked lists and sentinel nodes teach you that symmetric data architecture produces clean, bug-free code with minimal branch complexity."})]}),I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),x=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
/* =====================================================================\r
 * 1. LINKED STACK (LIFO: Last-In, First-Out)\r
 * ===================================================================== */\r
typedef struct StackNode {\r
    int data;\r
    struct StackNode *next;\r
} StackNode;\r
\r
typedef struct {\r
    StackNode *top;\r
    size_t size;\r
} LinkedStack;\r
\r
LinkedStack *createStack(void) {\r
    LinkedStack *stack = (LinkedStack *)malloc(sizeof(LinkedStack));\r
    stack->top = NULL;\r
    stack->size = 0;\r
    return stack;\r
}\r
\r
void push(LinkedStack *s, int val) {\r
    StackNode *node = (StackNode *)malloc(sizeof(StackNode));\r
    node->data = val;\r
    node->next = s->top;\r
    s->top = node;\r
    s->size++;\r
}\r
\r
bool pop(LinkedStack *s, int *outVal) {\r
    if (s->top == NULL) return false;\r
    StackNode *temp = s->top;\r
    *outVal = temp->data;\r
    s->top = temp->next;\r
    free(temp);\r
    s->size--;\r
    return true;\r
}\r
\r
bool peekStack(const LinkedStack *s, int *outVal) {\r
    if (s->top == NULL) return false;\r
    *outVal = s->top->data;\r
    return true;\r
}\r
\r
void freeStack(LinkedStack *s) {\r
    int val;\r
    while (pop(s, &val));\r
    free(s);\r
}\r
\r
/* =====================================================================\r
 * 2. LINKED QUEUE (FIFO: First-In, First-Out)\r
 * ===================================================================== */\r
typedef struct QueueNode {\r
    int data;\r
    struct QueueNode *next;\r
} QueueNode;\r
\r
typedef struct {\r
    QueueNode *front;\r
    QueueNode *rear;\r
    size_t size;\r
} LinkedQueue;\r
\r
LinkedQueue *createQueue(void) {\r
    LinkedQueue *q = (LinkedQueue *)malloc(sizeof(LinkedQueue));\r
    q->front = NULL;\r
    q->rear = NULL;\r
    q->size = 0;\r
    return q;\r
}\r
\r
void enqueue(LinkedQueue *q, int val) {\r
    QueueNode *node = (QueueNode *)malloc(sizeof(QueueNode));\r
    node->data = val;\r
    node->next = NULL;\r
    if (q->rear == NULL) {\r
        q->front = q->rear = node;\r
    } else {\r
        q->rear->next = node;\r
        q->rear = node;\r
    }\r
    q->size++;\r
}\r
\r
bool dequeue(LinkedQueue *q, int *outVal) {\r
    if (q->front == NULL) return false;\r
    QueueNode *temp = q->front;\r
    *outVal = temp->data;\r
    q->front = q->front->next;\r
    if (q->front == NULL) {\r
        q->rear = NULL;\r
    }\r
    free(temp);\r
    q->size--;\r
    return true;\r
}\r
\r
void freeQueue(LinkedQueue *q) {\r
    int val;\r
    while (dequeue(q, &val));\r
    free(q);\r
}\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  Stack (LIFO) & Queue (FIFO) Implementations in C\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    /* 1. Stack Demonstration */\r
    printf(">>> 1. Stack (LIFO: Last-In, First-Out) Operations:\\n");\r
    LinkedStack *stack = createStack();\r
\r
    push(stack, 100);\r
    push(stack, 200);\r
    push(stack, 300);\r
    printf("    Pushed 100, 200, 300 to Stack (Size: %zu)\\n", stack->size);\r
\r
    int topVal;\r
    if (peekStack(stack, &topVal)) {\r
        printf("    Peek Top Element: %d\\n", topVal);\r
    }\r
\r
    printf("    Popping elements from Stack: ");\r
    int popped;\r
    while (pop(stack, &popped)) {\r
        printf("[%d] ", popped);\r
    }\r
    printf("\\n");\r
    freeStack(stack);\r
\r
    /* 2. Queue Demonstration */\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> 2. Queue (FIFO: First-In, First-Out) Operations:\\n");\r
    LinkedQueue *queue = createQueue();\r
\r
    enqueue(queue, 10);\r
    enqueue(queue, 20);\r
    enqueue(queue, 30);\r
    printf("    Enqueued 10, 20, 30 to Queue (Size: %zu)\\n", queue->size);\r
\r
    printf("    Dequeuing elements from Queue: ");\r
    int dequeued;\r
    while (dequeue(queue, &dequeued)) {\r
        printf("[%d] ", dequeued);\r
    }\r
    printf("\\n");\r
    freeQueue(queue);\r
\r
    printf("\\n=== Stack & Queue Demonstration Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,p=[{question:"What is a Stack and what principle does it follow?",answer:"A Stack is an abstract linear data structure adhering to the LIFO (Last-In, First-Out) principle. Elements are inserted (pushed) and removed (popped) exclusively from the top."},{question:"What is a Queue and what principle does it follow?",answer:"A Queue is an abstract linear data structure adhering to the FIFO (First-In, First-Out) principle. Elements are inserted (enqueued) at the rear and removed (dequeued) from the front."},{question:"What are the time complexities of push, pop, and peek in a Linked Stack?",answer:"All three operations are strictly O(1) constant time, as they only manipulate the top node pointer."},{question:"What are the time complexities of enqueue and dequeue in a Linked Queue with front and rear pointers?",answer:"Both enqueue and dequeue are strictly O(1) constant time because operations occur directly at the rear and front pointers respectively."},{question:"What are the tradeoffs between an Array-based Stack vs a Linked-Node Stack?",answer:"Array Stacks provide contiguous memory locality (cache friendly) and zero pointer overhead, but have fixed capacity (or require realloc copying). Linked Stacks grow dynamically with zero capacity limits, but use 8 extra bytes per node for pointers and cause heap fragmentation."},{question:"What is Stack Overflow and Stack Underflow in C?",answer:"Stack Overflow occurs when attempting to push onto a fixed-capacity stack that is completely full. Stack Underflow occurs when attempting to pop from an empty stack."},{question:"How does a Circular Queue solve the false overflow problem in array-based queues?",answer:"In a standard array queue, dequeuing leaves unused space at the front. A Circular Queue wraps around using modulo arithmetic (rear = (rear + 1) % CAPACITY), reusing freed front slots efficiently."},{question:"What is the condition for a Circular Array Queue of size N to be full?",answer:"(rear + 1) % CAPACITY == front (when leaving one empty slot to differentiate full from empty)."},{question:"How does the CPU function call stack utilize the Stack data structure?",answer:"Every function call pushes a stack frame (parameters, local variables, return address) onto the call stack. When the function returns, its frame is popped, restoring the caller's execution state."},{question:"How is a Stack used to evaluate Postfix (Reverse Polish Notation) expressions?",answer:"Iterate through tokens: if a number is read, push it onto the stack. If an operator is read, pop two operands, apply the operator, and push the result back onto the stack."},{question:"How does Depth-First Search (DFS) relate to a Stack?",answer:"DFS traverses graph or tree nodes by pushing children onto a stack (or implicitly via the recursion call stack), exploring branch depth before backtracking."},{question:"How does Breadth-First Search (BFS) relate to a Queue?",answer:"BFS traverses graph or tree nodes layer-by-layer by enqueuing adjacent neighbor nodes into a FIFO queue, ensuring nodes at distance K are processed before distance K+1."},{question:"What is a Priority Queue and how does it differ from a standard Queue?",answer:"In a standard queue, elements are popped in arrival order (FIFO). In a Priority Queue, elements are dequeued based on priority (highest/lowest value), typically implemented with a Binary Heap in O(log N) time."},{question:"How do you implement a Queue using two Stacks?",answer:"Use Stack1 (inbox) for enqueue (push to Stack1). For dequeue, if Stack2 (outbox) is empty, pop all elements from Stack1 and push them into Stack2 (reversing order to FIFO), then pop from Stack2."},{question:"How is a Stack used to validate balanced parentheses in compiler syntax parsers?",answer:"Push opening brackets '(', '{', '[' onto the stack. When a closing bracket is seen, pop the top and verify it matches the closing bracket. If stack is empty at the end, parentheses are balanced."},{question:"What happens if a queue's front pointer becomes NULL after a dequeue operation?",answer:"The rear pointer must also be reset to NULL to maintain queue consistency for an empty queue."},{question:"What is an OS Print Spooler or Packet Buffer Queue?",answer:"A FIFO queue in operating systems that buffers incoming print jobs or network packets to process them in the exact order they arrived."},{question:"Can a Singly Linked List implement a Queue with O(1) operations?",answer:"Yes, by maintaining two pointers: 'front' (for O(1) dequeue at the head) and 'rear' (for O(1) enqueue at the tail)."},{question:"Why should dynamic Linked Stacks and Queues be freed in a loop rather than just calling free(stack)?",answer:"Calling free(stack) only frees the 16-byte metadata struct, leaving all individual heap node elements leaked in RAM. You must pop/free each node first."},{question:"What is the Infix-to-Postfix conversion algorithm using a Stack?",answer:"The Shunting-Yard algorithm (invented by Edsger Dijkstra), which uses an operator stack and operator precedence rules to convert algebraic infix notation into postfix notation."},{question:"What is a Monotonic Stack?",answer:"A stack whose elements are strictly monotonically increasing or decreasing, used in algorithmic challenges to find the 'Next Greater Element' in O(N) linear time."},{question:"What is a Double-Ended Queue (Deque)?",answer:"A sequence allowing insertions and deletions at both the front and rear in O(1) time."},{question:"How do lock-free concurrent queues function in multi-threaded C applications?",answer:"They use atomic Compare-And-Swap (CAS) CPU instructions (like atomic_compare_exchange in stdatomic.h) to update head and tail pointers without mutex locking."},{question:"What is the space complexity of a Linked Queue storing N 32-bit integers on a 64-bit OS?",answer:"Each node takes 4 bytes (int) + 4 bytes (padding) + 8 bytes (pointer) = 16 bytes. N nodes consume 16N bytes plus heap chunk allocation headers."},{question:"How do you check if a Stack or Queue is empty?",answer:"Check if stack->top == NULL or queue->front == NULL (or size == 0)."}],m=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 2 (MODULE 004_012)\r
STACK & QUEUE IMPLEMENTATIONS IN C: ARRAY VS LINKED NODE MECHANICS\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. STACK (LIFO: LAST-IN, FIRST-OUT)\r
   - Core Operations:\r
     * push(s, val) -> Insert at top (O(1))\r
     * pop(s, &val) -> Remove from top (O(1))\r
     * peek(s, &val)-> Inspect top without removing (O(1))\r
   - Applications:\r
     * Function call stack & recursion\r
     * Expression parsing & Shunting-Yard Algorithm\r
     * Undo/Redo mechanisms\r
     * Backtracking & Depth-First Search (DFS)\r
\r
2. QUEUE (FIFO: FIRST-IN, FIRST-OUT)\r
   - Core Operations:\r
     * enqueue(q, val) -> Insert at rear (O(1))\r
     * dequeue(q, &val)-> Remove from front (O(1))\r
     * peek(q, &val)   -> Inspect front element (O(1))\r
   - Applications:\r
     * CPU Round-Robin Task Scheduling\r
     * Network packet buffering & I/O spooling\r
     * Breadth-First Search (BFS) graph traversal\r
\r
3. ARRAY VS LINKED NODE COMPARISON\r
   - Array Stack/Queue: Fast contiguous cache locality, fixed capacity (or realloc cost).\r
   - Linked Stack/Queue: Unlimited dynamic heap growth, no resizing, 8B pointer overhead.\r
\r
4. CLEAN HEAP MEMORY TEARDOWN\r
   - Always deallocate every individual heap node in a loop before freeing the\r
     metadata container struct.\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,f=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_012"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 2"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:"Stack (LIFO) & Queue (FIFO) Implementations in Pure C"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:"Master fundamental abstract data types. Compare contiguous array buffers against dynamic linked node mechanics for Stacks (Last-In, First-Out) and Queues (First-In, First-Out) with strict $O(1)$ operations and memory safety."})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"🥞 Classroom Story: The Cafeteria Tray Stack vs The Ticket Queue"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Barrackpore lab, ",e.jsx("strong",{children:"Abhronila"})," and ",e.jsx("strong",{children:"Debangshu"})," were modeling a print buffer and an undo engine. Debangshu asked why two different data structures were needed when both store sequential elements."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," explained the physical analogy: ",e.jsxs("em",{children:["“A ",e.jsx("strong",{children:"Stack"})," is like a stack of cafeteria trays: the last tray placed on top is the first one taken off (LIFO), which powers undo buttons and function recursion. A ",e.jsx("strong",{children:"Queue"})," is like a movie ticket counter: the first person to arrive is the first person served (FIFO), which powers packet buffers and task schedulers.”"]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: LIFO Stack vs FIFO Queue"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"Stack vs Queue Diagram",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("rect",{x:"50",y:"30",width:"360",height:"220",rx:"10",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"230",y:"60",fill:"#38bdf8",fontSize:"16",fontWeight:"bold",textAnchor:"middle",children:"STACK (LIFO: Push & Pop at Top)"}),e.jsx("path",{d:"M 120 75 L 120 105",stroke:"#10b981",strokeWidth:"3",markerEnd:"url(#arrow-sq-green)"}),e.jsx("text",{x:"130",y:"95",fill:"#10b981",fontSize:"11",fontWeight:"bold",children:"push()"}),e.jsx("path",{d:"M 320 105 L 320 75",stroke:"#f43f5e",strokeWidth:"3",markerEnd:"url(#arrow-sq-red)"}),e.jsx("text",{x:"330",y:"95",fill:"#f43f5e",fontSize:"11",fontWeight:"bold",children:"pop()"}),e.jsx("rect",{x:"140",y:"110",width:"180",height:"35",rx:"6",fill:"#0284c7",stroke:"#38bdf8"}),e.jsx("text",{x:"230",y:"133",fill:"#ffffff",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"[Top] Node: 300"}),e.jsx("rect",{x:"140",y:"150",width:"180",height:"35",rx:"6",fill:"#0369a1"}),e.jsx("text",{x:"230",y:"173",fill:"#e0f2fe",fontSize:"13",textAnchor:"middle",children:"Node: 200"}),e.jsx("rect",{x:"140",y:"190",width:"180",height:"35",rx:"6",fill:"#075985"}),e.jsx("text",{x:"230",y:"213",fill:"#bae6fd",fontSize:"13",textAnchor:"middle",children:"[Bottom] Node: 100"}),e.jsx("rect",{x:"490",y:"30",width:"360",height:"220",rx:"10",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"670",y:"60",fill:"#10b981",fontSize:"16",fontWeight:"bold",textAnchor:"middle",children:"QUEUE (FIFO: Enqueue Rear, Dequeue Front)"}),e.jsx("path",{d:"M 520 145 L 560 145",stroke:"#f43f5e",strokeWidth:"3",markerEnd:"url(#arrow-sq-red)"}),e.jsx("text",{x:"510",y:"130",fill:"#f43f5e",fontSize:"11",fontWeight:"bold",children:"dequeue()"}),e.jsx("rect",{x:"570",y:"125",width:"70",height:"45",rx:"6",fill:"#047857",stroke:"#10b981"}),e.jsx("text",{x:"605",y:"152",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"10"}),e.jsx("text",{x:"605",y:"190",fill:"#a7f3d0",fontSize:"11",textAnchor:"middle",children:"front"}),e.jsx("rect",{x:"650",y:"125",width:"70",height:"45",rx:"6",fill:"#065f46"}),e.jsx("text",{x:"685",y:"152",fill:"#e0f2fe",fontSize:"14",textAnchor:"middle",children:"20"}),e.jsx("rect",{x:"730",y:"125",width:"70",height:"45",rx:"6",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"765",y:"152",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"30"}),e.jsx("text",{x:"765",y:"190",fill:"#a7f3d0",fontSize:"11",textAnchor:"middle",children:"rear"}),e.jsx("path",{d:"M 840 145 L 810 145",stroke:"#10b981",strokeWidth:"3",markerEnd:"url(#arrow-sq-green)"}),e.jsx("text",{x:"815",y:"130",fill:"#10b981",fontSize:"11",fontWeight:"bold",children:"enqueue()"}),e.jsxs("defs",{children:[e.jsx("marker",{id:"arrow-sq-green",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})}),e.jsx("marker",{id:"arrow-sq-red",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#f43f5e"})})]})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: Stack vs Queue Characteristics"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse rounded-xl overflow-hidden shadow-sm",children:[e.jsx("thead",{className:"bg-slate-900 text-white",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Characteristic"}),e.jsx("th",{className:"p-3",children:"Stack (LIFO)"}),e.jsx("th",{className:"p-3",children:"Queue (FIFO)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Primary Principle"}),e.jsx("td",{className:"p-3 font-bold text-sky-500",children:"Last-In, First-Out (LIFO)"}),e.jsx("td",{className:"p-3 font-bold text-emerald-500",children:"First-In, First-Out (FIFO)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Insertion Point"}),e.jsxs("td",{className:"p-3",children:[e.jsx("code",{children:"push()"})," at Top"]}),e.jsxs("td",{className:"p-3",children:[e.jsx("code",{children:"enqueue()"})," at Rear"]})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Removal Point"}),e.jsxs("td",{className:"p-3",children:[e.jsx("code",{children:"pop()"})," at Top"]}),e.jsxs("td",{className:"p-3",children:[e.jsx("code",{children:"dequeue()"})," at Front"]})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Time Complexity"}),e.jsx("td",{className:"p-3 font-mono text-emerald-500 font-bold",children:"O(1) push, O(1) pop"}),e.jsx("td",{className:"p-3 font-mono text-emerald-500 font-bold",children:"O(1) enqueue, O(1) dequeue"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-semibold",children:"Key Applications"}),e.jsx("td",{className:"p-3",children:"Recursion, Expression Evaluation, Undo/Redo"}),e.jsx("td",{className:"p-3",children:"OS Task Scheduling, Packet Buffers, BFS"})]})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Linked Stack & Queue Engines"}),e.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:"This program demonstrates dynamic heap-allocated implementations of both a Linked Stack and a Linked Queue with peek, pop, and cleanup routines."}),e.jsx(t,{fileName:"StackQueueDemo.c",code:x,title:"Dynamic Linked Stack (LIFO) & Queue (FIFO) Implementations"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  Stack (LIFO) & Queue (FIFO) Implementations in C
=====================================================

>>> 1. Stack (LIFO: Last-In, First-Out) Operations:
    Pushed 100, 200, 300 to Stack (Size: 3)
    Peek Top Element: 300
    Popping elements from Stack: [300] [200] [100] 

-----------------------------------------------------
>>> 2. Queue (FIFO: First-In, First-Out) Operations:
    Enqueued 10, 20, 30 to Queue (Size: 3)
    Dequeuing elements from Queue: [10] [20] [30] 

=== Stack & Queue Demonstration Completed Successfully ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Forgetting to Reset Rear on Empty Queue"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["When dequeuing the last element in a queue (",e.jsx("code",{children:"front == NULL"}),"), if you fail to set ",e.jsx("code",{children:"rear = NULL"}),", subsequent enqueues will write to dangling pointer memory!"]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Safe Output Pointer Protocol"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Implement ",e.jsx("code",{children:"bool pop(Stack *s, int *out)"})," instead of returning a sentinel value like ",e.jsx("code",{children:"-1"}),". This allows storing any integer (including negative numbers) without value collisions."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: Implementing a Queue with 2 Stacks"})}),e.jsx("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:"How can you build a FIFO Queue using only two LIFO Stacks (Stack1 & Stack2)? Push elements to Stack1. For dequeue: if Stack2 is empty, pop all elements from Stack1 and push them into Stack2 (reversing their order to FIFO!), then pop from Stack2 in amortized $O(1)$ time!"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(r,{questions:p})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(n,{note:m,fileName:"Topic2_Stack_Queue_Implementations_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"Stacks and queues are the fundamental engines of computer science. Master their pointer mechanics and you understand how operating systems manage recursive call stacks and task execution."})]}),O=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),g=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
#include <stdbool.h>\r
\r
/* Structure representing parsed CLI configuration */\r
typedef struct {\r
    char *inputFileName;\r
    char *outputFileName;\r
    int verbosityLevel;\r
    bool isDryRun;\r
    bool showHelp;\r
} CliConfig;\r
\r
/* Helper to display CLI usage manual */\r
void printUsage(const char *progName) {\r
    printf("Usage: %s [OPTIONS] -i <input_file>\\n", progName);\r
    printf("Options:\\n");\r
    printf("  -i, --input <file>     Specify input data file (Required)\\n");\r
    printf("  -o, --output <file>    Specify output file (Default: out.dat)\\n");\r
    printf("  -v, --verbose          Increase verbosity level\\n");\r
    printf("  -d, --dry-run          Simulate execution without modifying files\\n");\r
    printf("  -h, --help             Display this help message and exit\\n");\r
}\r
\r
/* Parse command-line arguments manually without third-party dependencies */\r
bool parseArguments(int argc, char *argv[], CliConfig *config) {\r
    /* Initialize default configuration values */\r
    config->inputFileName = NULL;\r
    config->outputFileName = "out.dat";\r
    config->verbosityLevel = 0;\r
    config->isDryRun = false;\r
    config->showHelp = false;\r
\r
    for (int i = 1; i < argc; i++) {\r
        if (strcmp(argv[i], "-h") == 0 || strcmp(argv[i], "--help") == 0) {\r
            config->showHelp = true;\r
            return true;\r
        } else if (strcmp(argv[i], "-v") == 0 || strcmp(argv[i], "--verbose") == 0) {\r
            config->verbosityLevel++;\r
        } else if (strcmp(argv[i], "-d") == 0 || strcmp(argv[i], "--dry-run") == 0) {\r
            config->isDryRun = true;\r
        } else if (strcmp(argv[i], "-i") == 0 || strcmp(argv[i], "--input") == 0) {\r
            if (i + 1 < argc) {\r
                config->inputFileName = argv[++i];\r
            } else {\r
                fprintf(stderr, "Error: Option '%s' requires a file argument.\\n", argv[i]);\r
                return false;\r
            }\r
        } else if (strcmp(argv[i], "-o") == 0 || strcmp(argv[i], "--output") == 0) {\r
            if (i + 1 < argc) {\r
                config->outputFileName = argv[++i];\r
            } else {\r
                fprintf(stderr, "Error: Option '%s' requires a file argument.\\n", argv[i]);\r
                return false;\r
            }\r
        } else {\r
            fprintf(stderr, "Error: Unrecognized option '%s'.\\n", argv[i]);\r
            return false;\r
        }\r
    }\r
\r
    if (config->inputFileName == NULL) {\r
        fprintf(stderr, "Error: Missing required argument '-i <input_file>'.\\n");\r
        return false;\r
    }\r
\r
    return true;\r
}\r
\r
int main(int argc, char *argv[]) {\r
    printf("=====================================================\\n");\r
    printf("  C Command-Line Argument Processing (argc / argv)\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    printf(">>> 1. Raw CLI Argument Inspection:\\n");\r
    printf("    Total argument count (argc) = %d\\n", argc);\r
    for (int i = 0; i < argc; i++) {\r
        printf("    argv[%d] = \\"%s\\"\\n", i, argv[i]);\r
    }\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> 2. Parsing Simulated CLI Options:\\n");\r
\r
    /* Simulated arguments for demonstration purposes */\r
    char *simulatedArgv[] = {\r
        argv[0],\r
        "-i", "students.csv",\r
        "-o", "report.dat",\r
        "-v", "-v",\r
        "--dry-run"\r
    };\r
    int simulatedArgc = sizeof(simulatedArgv) / sizeof(simulatedArgv[0]);\r
\r
    printf("    Parsing simulated arguments: ");\r
    for (int i = 0; i < simulatedArgc; i++) printf("%s ", simulatedArgv[i]);\r
    printf("\\n\\n");\r
\r
    CliConfig config;\r
    if (parseArguments(simulatedArgc, simulatedArgv, &config)) {\r
        printf(">>> Parsed Configuration Result:\\n");\r
        printf("    Input File  : %s\\n", config.inputFileName);\r
        printf("    Output File : %s\\n", config.outputFileName);\r
        printf("    Verbosity   : %d (Levels of debug)\\n", config.verbosityLevel);\r
        printf("    Dry Run Mode: %s\\n", config.isDryRun ? "TRUE" : "FALSE");\r
    } else {\r
        printUsage(simulatedArgv[0]);\r
    }\r
\r
    printf("\\n=== Command-Line Argument Processing Completed ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,b=[{question:"What do 'argc' and 'argv' represent in the main function signature?",answer:"'argc' (Argument Count) is an integer representing the total number of command-line arguments passed to the program (including the program name). 'argv' (Argument Vector) is an array of null-terminated character strings (char *argv[]) containing the individual arguments."},{question:"What is guaranteed to be stored in argv[0]?",answer:"argv[0] holds the program invocation name or file path used to execute the binary."},{question:"What is guaranteed to be stored in argv[argc] in standard C?",answer:"The ANSI C standard guarantees that argv[argc] is always a NULL pointer."},{question:'How do you convert numerical string arguments (e.g. "42" or "3.14") into numbers?',answer:"Use strtol() for integers (e.g. long val = strtol(argv[i], &endptr, 10)) or strtod() for floating-point numbers. Avoid atoi() because it cannot detect parse errors or integer overflow."},{question:"What is the third optional parameter 'char *envp[]' in main?",answer:`A null-terminated array of strings containing the operating system's environment variables (e.g. "PATH=...", "USER=..."). In standard C, getenv() from <stdlib.h> is preferred for cross-platform access.`},{question:"How does POSIX getopt() parse command-line options?",answer:`getopt(argc, argv, "i:o:vh") iterates through short flags ('-i', '-v'). Options followed by a colon (e.g. 'i:') require a following argument stored in the global 'optarg' pointer.`},{question:"What is the difference between short options (e.g. '-v') and GNU long options (e.g. '--verbose')?",answer:"Short options are single-character flags prefixed with a single hyphen. GNU long options are full-word flags prefixed with two hyphens, parsed in POSIX via getopt_long()."},{question:"How do you handle argument flags that appear multiple times (e.g. -v -v -v)?",answer:"Increment a verbosity counter (e.g., verbosityLevel++) on each occurrence in the parsing loop."},{question:"What happens if a required option (like -i) is missing from the command line?",answer:"The parser should output a clear error message to stderr, display the usage help manual (printUsage()), and terminate with exit(EXIT_FAILURE) (or return 1)."},{question:"Can command-line arguments contain spaces?",answer:'Yes, if the user encloses the argument in double or single quotes in the shell (e.g. ./app -i "My Documents/data.csv"). The shell strips the quotes and passes the string as a single argv element.'},{question:"What is the return value of main() and what do exit codes 0 vs non-zero indicate?",answer:"Returning 0 (or EXIT_SUCCESS) indicates successful execution to the operating system/shell. Returning non-zero (or EXIT_FAILURE) signals that an error occurred."},{question:"How can you pass wildcard patterns (e.g. *.txt) to a C program?",answer:'On POSIX/Linux, the shell expands wildcards before invoking the program, passing all matching filenames as separate argv elements. On Windows cmd.exe, the program receives "*.txt" and must expand it manually.'},{question:"What is optind in POSIX getopt?",answer:"optind is the global index of the next element in argv to be processed. Once all flags are parsed, non-option positional arguments start at argv[optind]."},{question:"Why should you never modify string literals pointed to by argv without copying?",answer:"While argv strings are stored in modifiable process memory, modifying them in place alters the strings seen by system process listing tools (like 'ps' on Linux)."},{question:"How do you implement a '--' delimiter in command-line tools?",answer:"A standalone '--' argument signals the end of options; all subsequent arguments are treated as raw positional arguments, even if they start with a hyphen."},{question:"How do you safely validate integer arguments against overflow?",answer:"Use strtol(), check errno != ERANGE, verify endptr != argv[i], and ensure *endptr == '\\0'."},{question:"Can argc ever be zero?",answer:"In rare freestanding environments or malicious execve() calls, argc can theoretically be 0 with argv[0] == NULL. Robust code checks 'if (argc > 0)' before accessing argv[0]."},{question:"How do you parse flag combinations like '-xvf' in C?",answer:"Iterate through each character in the string argv[i] starting at index 1: for (int c=1; argv[i][c]; c++) switch (argv[i][c]) { ... }"},{question:"What is the maximum length of command-line arguments supported by modern operating systems?",answer:"POSIX systems define ARG_MAX (often 2 MB to 20 MB). Windows CreateProcess() supports up to 32,767 characters."},{question:"How do you print the full list of arguments for debugging?",answer:'for (int i = 0; i < argc; i++) printf("argv[%d] = %s\\n", i, argv[i]);'},{question:"What is the difference between char **argv and char *argv[] in main signature?",answer:"They are completely identical in C; array parameter declarations in function signatures automatically decay into pointers."},{question:"How do shell scripts inspect the exit status of a C program?",answer:"In Bash, by inspecting '$?'; in Windows Batch/PowerShell, by inspecting '%ERRORLEVEL%' or '$LASTEXITCODE'."},{question:"How does getenv() work in <stdlib.h>?",answer:`char *val = getenv("HOME"); returns a pointer to the environment variable's value string, or NULL if the variable is not set.`},{question:"Why is a help flag (-h / --help) mandatory in professional CLI utilities?",answer:"It provides self-documenting interface guidance, allowing users to discover command flags without external documentation."},{question:"How do CLI utilities support reading from stdin when no input file is supplied?",answer:'If inputFileName is NULL or "-", the program opens stdin directly as its input stream.'}],y=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 3 (MODULE 004_012)\r
COMMAND-LINE ARGUMENT PROCESSING: INT ARGC & CHAR *ARGV[]\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. THE MAIN FUNCTION SIGNATURE\r
   int main(int argc, char *argv[])\r
   - argc: Argument count (total strings passed, >= 1)\r
   - argv: Argument vector (array of strings, char *argv[])\r
   - argv[0]: Invocation path / program executable name\r
   - argv[argc]: Always guaranteed to be NULL by ISO C standard\r
\r
2. NUMBER CONVERSION IN CLI UTILITIES\r
   - NEVER use atoi() (cannot distinguish 0 from failure, ignores overflow).\r
   - ALWAYS use strtol() or strtod():\r
     char *endptr;\r
     long port = strtol(argv[i], &endptr, 10);\r
     if (*endptr != '\\0' || errno == ERANGE) {\r
         fprintf(stderr, "Invalid port number!\\n");\r
     }\r
\r
3. CLI OPTION PARSING PATTERN\r
   - Loop from i = 1 to argc - 1:\r
     * Check flags: strcmp(argv[i], "-v") == 0\r
     * Check options with values: strcmp(argv[i], "-i") == 0\r
       -> value is at argv[++i] (ensure i + 1 < argc first!)\r
     * Support -h / --help manual display\r
\r
4. EXIT CODE CONVENTIONS\r
   - return 0 / exit(EXIT_SUCCESS) -> Normal completion\r
   - return 1 / exit(EXIT_FAILURE) -> Error / invalid arguments\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,k=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_012"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 3"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:["Command-Line Argument Processing: ",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400 font-mono",children:"argc"})," & ",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400 font-mono",children:"argv"})]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:["Master terminal application interfaces. Understand how operating system shells pass arguments to ",e.jsx("code",{children:"main(int argc, char *argv[])"}),", parse short/long flags, convert strings with ",e.jsx("code",{children:"strtol"}),", and build production-grade CLI tools."]})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💻 Classroom Story: Transforming Hardcoded Scripts into CLI Tools"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Shyamnagar lab, ",e.jsx("strong",{children:"Swadeep"})," wrote a tax calculation program with hardcoded filenames: ",e.jsx("code",{children:'fopen("students_2025.csv", "r")'}),". Every time a new semester started, he had to modify the C source code, recompile, and redeploy the executable."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," showed him how real UNIX utilities work: ",e.jsxs("em",{children:["“Software should never require recompilation to change input files. By parsing command-line parameters via ",e.jsx("code",{children:"argc"})," and ",e.jsx("code",{children:"argv"}),", your program can be invoked as ",e.jsx("code",{children:"./tax_engine -i batch1.csv -o report.dat -v"}),", allowing seamless automation in cron jobs and shell scripts!”"]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: argv Memory Vector Layout"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"argc and argv Memory Layout",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("rect",{x:"50",y:"40",width:"220",height:"200",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"160",y:"70",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"char *argv[] (argc = 4)"}),e.jsx("rect",{x:"70",y:"85",width:"180",height:"30",rx:"4",fill:"#334155"}),e.jsx("text",{x:"80",y:"105",fill:"#f8fafc",fontSize:"11","font-family":"monospace",children:"argv[0] →"}),e.jsx("text",{x:"180",y:"105",fill:"#38bdf8",fontSize:"10",children:"0x7FFE10"}),e.jsx("rect",{x:"70",y:"120",width:"180",height:"30",rx:"4",fill:"#334155"}),e.jsx("text",{x:"80",y:"140",fill:"#f8fafc",fontSize:"11","font-family":"monospace",children:"argv[1] →"}),e.jsx("text",{x:"180",y:"140",fill:"#38bdf8",fontSize:"10",children:"0x7FFE20"}),e.jsx("rect",{x:"70",y:"155",width:"180",height:"30",rx:"4",fill:"#334155"}),e.jsx("text",{x:"80",y:"175",fill:"#f8fafc",fontSize:"11","font-family":"monospace",children:"argv[2] →"}),e.jsx("text",{x:"180",y:"175",fill:"#38bdf8",fontSize:"10",children:"0x7FFE30"}),e.jsx("rect",{x:"70",y:"190",width:"180",height:"30",rx:"4",fill:"#0f172a",stroke:"#475569"}),e.jsx("text",{x:"80",y:"210",fill:"#94a3b8",fontSize:"11","font-family":"monospace",children:"argv[3] → NULL"}),e.jsx("path",{d:"M 250 100 L 350 100",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrow-arg)"}),e.jsx("rect",{x:"350",y:"85",width:"220",height:"30",rx:"4",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"360",y:"105",fill:"#ffffff",fontSize:"12","font-family":"monospace",children:'"./app.exe"'}),e.jsx("path",{d:"M 250 135 L 350 135",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrow-arg)"}),e.jsx("rect",{x:"350",y:"120",width:"220",height:"30",rx:"4",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"360",y:"140",fill:"#ffffff",fontSize:"12","font-family":"monospace",children:'"-i"'}),e.jsx("path",{d:"M 250 170 L 350 170",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrow-arg)"}),e.jsx("rect",{x:"350",y:"155",width:"220",height:"30",rx:"4",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"360",y:"175",fill:"#ffffff",fontSize:"12","font-family":"monospace",children:'"students.csv"'}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow-arg",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#10b981"})})})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: The CLI Parsing Toolkit"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-600 dark:text-emerald-400",children:"1. Fundamental Rules of argc / argv"}),e.jsxs("ul",{className:"text-sm space-y-1.5 text-slate-600 dark:text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("code",{children:"argc"})," is always $\\ge 1$ (argv[0] holds executable name)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"argv[argc]"})," is guaranteed to be ",e.jsx("code",{children:"NULL"})," by ANSI C."]}),e.jsxs("li",{children:["Arguments are passed as null-terminated character strings (",e.jsx("code",{children:"char*"}),")."]}),e.jsxs("li",{children:["Return ",e.jsx("code",{children:"0"})," for success, non-zero for failure to shell."]})]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-600 dark:text-sky-400",children:"2. Safe Number Conversion (strtol vs atoi)"}),e.jsxs("p",{className:"text-sm text-slate-600 dark:text-slate-300 leading-relaxed",children:["Never use ",e.jsx("code",{children:"atoi()"})," in production CLI tools because it cannot detect parse failures or overflow. Always use ",e.jsx("code",{children:"strtol()"}),":"]}),e.jsx("pre",{className:"bg-slate-900 text-sky-300 p-2.5 rounded-lg text-xs font-mono overflow-x-auto",children:`char *endptr;
long port = strtol(argv[i], &endptr, 10);
if (*endptr != '\\0' || errno == ERANGE) {
    fprintf(stderr, "Error: Invalid numerical port!\\n");
}`})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Robust Command-Line Argument Parser"}),e.jsxs("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:["This program demonstrates manual CLI flag parsing (",e.jsx("code",{children:"-i"}),", ",e.jsx("code",{children:"-o"}),", ",e.jsx("code",{children:"-v"}),", ",e.jsx("code",{children:"--dry-run"}),", ",e.jsx("code",{children:"--help"}),") with full usage documentation and error handling."]}),e.jsx(t,{fileName:"CommandLineArgsDemo.c",code:g,title:"Command-Line Argument Parser & Option Processor"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  C Command-Line Argument Processing (argc / argv)
=====================================================

>>> 1. Raw CLI Argument Inspection:
    Total argument count (argc) = 1
    argv[0] = "./app.exe"

-----------------------------------------------------
>>> 2. Parsing Simulated CLI Options:
    Parsing simulated arguments: ./app.exe -i students.csv -o report.dat -v -v --dry-run 

>>> Parsed Configuration Result:
    Input File  : students.csv
    Output File : report.dat
    Verbosity   : 2 (Levels of debug)
    Dry Run Mode: TRUE

=== Command-Line Argument Processing Completed ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Unchecked argv[++i] Boundary Overflow"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["If a flag expects a value (e.g. ",e.jsx("code",{children:"-i"}),"), writing ",e.jsx("code",{children:"config->file = argv[++i];"})," without first verifying ",e.jsx("code",{children:"if (i + 1 < argc)"})," will read out of bounds or dereference ",e.jsx("code",{children:"argv[argc]"})," (NULL), causing a segmentation fault."]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Always Provide a Help Manual (-h)"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Implement a clean ",e.jsx("code",{children:"printUsage()"})," helper triggered on ",e.jsx("code",{children:"-h"}),", ",e.jsx("code",{children:"--help"}),", or whenever invalid arguments are detected, printing standard synopsis and option descriptions."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: The Third Parameter in main()"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["Did you know ",e.jsx("code",{children:"main()"})," can accept a third argument: ",e.jsx("code",{children:"int main(int argc, char *argv[], char *envp[])"}),"? ",e.jsx("code",{children:"envp"})," is a null-terminated array of strings containing all operating system environment variables (like ",e.jsx("code",{children:"PATH"}),", ",e.jsx("code",{children:"USER"}),", ",e.jsx("code",{children:"HOME"}),")!"]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(r,{questions:b})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(n,{note:y,fileName:"Topic3_Command_Line_Arguments_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"Command-line argument processing is the gateway through which your C software interfaces with operating systems, automation scripts, and server deployment pipelines."})]}),E=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),w=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
/* =====================================================================\r
 * MULTI-FILE MODULAR ARCHITECTURE SIMULATION\r
 * =====================================================================\r
 * In real production systems, this code is divided across 3 separate files:\r
 * 1. student_module.h  (Public API & Struct Schema)\r
 * 2. student_module.c  (Private Implementation & Static Helpers)\r
 * 3. main.c            (Application Entry Point)\r
 * ===================================================================== */\r
\r
/* --- SIMULATED student_module.h --- */\r
#ifndef STUDENT_MODULE_H\r
#define STUDENT_MODULE_H\r
\r
typedef struct {\r
    int id;\r
    char name[40];\r
    float gpa;\r
} Student;\r
\r
/* Public API Prototypes (External Linkage) */\r
Student createStudent(int id, const char *name, float gpa);\r
void printStudentDetails(const Student *s);\r
extern int g_totalStudentsRegistered; /* Global declaration (NO STORAGE) */\r
\r
#endif /* STUDENT_MODULE_H */\r
\r
/* --- SIMULATED student_module.c --- */\r
#include <string.h>\r
\r
/* Global variable definition (Allocates actual storage) */\r
int g_totalStudentsRegistered = 0;\r
\r
/* Internal helper function with Internal Linkage (static = private to module) */\r
static void formatGradeLetter(float gpa, char *outGrade) {\r
    if (gpa >= 3.75f) *outGrade = 'A';\r
    else if (gpa >= 3.0f) *outGrade = 'B';\r
    else if (gpa >= 2.0f) *outGrade = 'C';\r
    else *outGrade = 'F';\r
}\r
\r
/* Public API Implementation */\r
Student createStudent(int id, const char *name, float gpa) {\r
    Student s;\r
    s.id = id;\r
    strncpy(s.name, name, sizeof(s.name) - 1);\r
    s.name[sizeof(s.name) - 1] = '\\0';\r
    s.gpa = gpa;\r
    g_totalStudentsRegistered++;\r
    return s;\r
}\r
\r
void printStudentDetails(const Student *s) {\r
    char grade;\r
    formatGradeLetter(s->gpa, &grade);\r
    printf("    [ID: %d] %-18s | GPA: %4.2f | Grade: %c\\n", s->id, s->name, s->gpa, grade);\r
}\r
\r
/* --- SIMULATED main.c --- */\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  Multi-File C Project Architecture & Linkage\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    printf(">>> 1. Creating Student Records via Module API:\\n");\r
    Student s1 = createStudent(101, "Swadeep Sharma", 3.85f);\r
    Student s2 = createStudent(102, "Tuhina Roy",     3.95f);\r
    Student s3 = createStudent(103, "Abhronila Das",  3.70f);\r
\r
    printStudentDetails(&s1);\r
    printStudentDetails(&s2);\r
    printStudentDetails(&s3);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> 2. Inspecting Shared Global State via extern linkage:\\n");\r
    printf("    Total Students Registered = %d\\n", g_totalStudentsRegistered);\r
\r
    printf("\\n=== Multi-File Architecture Demonstration Completed ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,N=[{question:"Why are large C projects structured into multiple source (.c) and header (.h) files?",answer:"Multi-file architecture promotes modular decomposition, encapsulation, independent incremental compilation (recompiling only modified files), and team collaboration."},{question:"What is the difference between a declaration and a definition in C?",answer:"A declaration announces the name and type signature of a symbol without allocating memory (e.g. extern int x; or int add(int, int);). A definition creates the entity and allocates physical storage (e.g. int x = 5; or function body { ... })."},{question:"What does the 'extern' keyword do when applied to a global variable?",answer:"'extern int count;' declares that 'count' exists and is defined in another translation unit, allowing other .c files to access it without allocating duplicate memory."},{question:"What does the 'static' keyword do when applied to a global function or variable?",answer:"It grants the function or variable Internal Linkage, making it completely private and invisible to other translation units, preventing symbol name collisions."},{question:"What is the difference between External Linkage and Internal Linkage?",answer:"Symbols with External Linkage (regular functions and non-static globals) can be referenced across different .c files by the linker. Symbols with Internal Linkage (static functions and file-scope static variables) are restricted strictly to their own .c file."},{question:"What causes a 'multiple definition of symbol' linker error?",answer:"Defining the same non-static global variable or function in more than one .c file (or defining a variable in a header file included by multiple .c files)."},{question:"What causes an 'undefined reference to symbol' linker error?",answer:"Declaring a function or variable (e.g. in a header) and calling it in main.c, but failing to compile or link the .c file (or library) where the function is actually defined."},{question:"What should be placed in header (.h) files?",answer:`1. Struct, union, enum, and typedef declarations
2. Function prototypes
3. extern global variable declarations
4. Macro definitions (#define)
5. static inline function implementations`},{question:"What should NEVER be placed in header (.h) files?",answer:"Non-static global variable definitions (e.g. int x = 0;) and non-inline function implementations with bodies { ... }."},{question:"What is an Object File (.o / .obj)?",answer:"A relocatable machine code file generated by the compiler (gcc -c) from a single translation unit containing compiled instructions and an unresolved symbol table."},{question:"What is the role of the Linker (ld) in a multi-file C project?",answer:"The Linker combines multiple .o object files and static/dynamic libraries into a single final executable binary, resolving cross-module function and variable address references."},{question:"How do you compile a multi-file project with GCC in a single step?",answer:"gcc -Wall -Wextra main.c module1.c module2.c -o myapp"},{question:"How do you compile a multi-file project using separate compilation steps?",answer:`1. gcc -c module1.c -o module1.o
2. gcc -c module2.c -o module2.o
3. gcc -c main.c -o main.o
4. gcc main.o module1.o module2.o -o myapp`},{question:"What is Incremental Compilation and why is it faster?",answer:"When modifying one .c file in a 1,000-file project, only that single .c file is recompiled into its .o file, followed by a quick relink, saving hours of rebuild time."},{question:"What is an Opaque Pointer (Incomplete Type) pattern in C?",answer:"Declaring 'typedef struct Engine Engine;' in engine.h without defining its members. Callers can only hold 'Engine *' pointers and must call API functions (like engine_start(e)), providing pure object-oriented encapsulation."},{question:"How does the Opaque Pointer pattern prevent client code from breaking on internal struct changes?",answer:"Because client code never sees the internal struct members, changes to private struct fields do not require recompiling client translation units or breaking binary compatibility."},{question:"What is a Static Library (.a / .lib)?",answer:"An archive of .o object files (created via 'ar rcs libmylib.a foo.o bar.o') that is linked directly into the application executable at build time."},{question:"What is a Shared / Dynamic Library (.so / .dll)?",answer:"A compiled binary library loaded into memory at program launch or runtime, shared across multiple running processes to save disk space and RAM."},{question:"What is the One Definition Rule (ODR) in C?",answer:"Every identifier with external linkage must have exactly one definition across the entire program."},{question:"What is Name Mangling and why does C NOT have it?",answer:"Name mangling encodes function parameter types into symbol names (used in C++ for overloading). C uses plain symbol names, which is why C does not support function overloading."},{question:"How do you call a C function from C++ code without linker errors?",answer:`Wrap the C header prototypes in: #ifdef __cplusplus
extern "C" {
#endif
/* prototypes */
#ifdef __cplusplus
}
#endif`},{question:"What is the nm utility in Linux/GCC?",answer:"'nm myapp.o' lists all symbols (functions and variables) defined in or needed by an object file, showing whether they are local (t), global (T), or undefined (U)."},{question:"How do you prevent global namespace pollution in large C codebases?",answer:"Prefix all public API functions with a module namespace (e.g. math_matrix_multiply) and mark all private internal helper functions as 'static'."},{question:"What is a 'Tentative Definition' in C?",answer:"Writing 'int x;' at file scope without an initializer is a tentative definition. If no other definition with an initializer appears in the translation unit, the compiler initializes it to 0."},{question:"How does multi-file architecture enable unit testing in C?",answer:"Modules can be compiled and linked independently against dedicated test harnesses (like Unity or Criterion) without running the main application entry point."}],L=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 4 (MODULE 004_012)\r
MULTI-FILE PROJECT ARCHITECTURE, SYMBOL LINKAGE & ENCAPSULATION\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. MODULAR PROJECT STRUCTURE (.H VS .C)\r
   - Header File (.h): Public Interface\r
     * Struct/Type definitions, typedefs\r
     * Function prototypes (external linkage)\r
     * extern global variable declarations\r
     * Macro definitions & static inline functions\r
   - Implementation File (.c): Private Logic\r
     * Function bodies and algorithms\r
     * Non-static global variable allocations\r
     * static internal helper functions (internal linkage)\r
\r
2. SYMBOL LINKAGE IN C\r
   - External Linkage (Default):\r
     Functions and non-static globals are visible across all translation units.\r
   - Internal Linkage (static):\r
     Functions and file-scope variables marked 'static' are restricted strictly\r
     to their own .c file, preventing name collisions.\r
\r
3. COMMON LINKER ERRORS\r
   - Multiple Definition of Symbol:\r
     Occurs when a non-static variable or function is defined in multiple .c files.\r
   - Undefined Reference to Symbol:\r
     Occurs when a function is declared in a header and called, but its .o file\r
     is omitted during linking.\r
\r
4. SEPARATE COMPILATION COMMANDS\r
   Step 1: Compile individual translation units into object files (.o):\r
     gcc -c student.c -o student.o\r
     gcc -c main.c -o main.o\r
   Step 2: Link object files into final binary:\r
     gcc main.o student.o -o student_app\r
\r
5. THE OPAQUE POINTER PATTERN (ENCAPSULATION)\r
   - Declare struct without members in header: typedef struct Database Database;\r
   - Client code only interacts via API pointers (db_insert, db_query), preventing\r
     client code from tampering with private internal state.\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`,v=()=>e.jsxs("div",{className:"space-y-10 text-slate-800 dark:text-slate-100 max-w-5xl mx-auto px-4 py-8",children:[e.jsxs("section",{className:"space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase",children:[e.jsx("span",{children:"Module 004_012"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:"Topic 4"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white",children:"Multi-File C Project Architecture: Translation Units & Symbol Linkage"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed",children:["Master industrial C project organization. Understand the boundary between headers (",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:".h"}),") and implementation files (",e.jsx("code",{className:"text-emerald-600 dark:text-emerald-400",children:".c"}),"), internal vs external symbol linkage (",e.jsx("code",{className:"font-mono text-emerald-500",children:"static"})," vs ",e.jsx("code",{className:"font-mono text-emerald-500",children:"extern"}),"), and separate compilation workflows."]})]}),e.jsxs("section",{className:"bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900/60 dark:to-emerald-950/20 p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"🏗️ Classroom Story: Splitting the 10,000-Line Monolith"})}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:["In our Barrackpore software project, ",e.jsx("strong",{children:"Tuhina"})," and ",e.jsx("strong",{children:"Abhronila"})," kept all data structures, student algorithms, UI logic, and tax calculators in a single ",e.jsx("code",{children:"main.c"})," file exceeding 6,000 lines. Compiling took 15 seconds on every single typo fix, and merge conflicts were constant."]}),e.jsxs("p",{className:"text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsx("strong",{children:"Sukanta Sir"})," guided them through modular refactoring: ",e.jsxs("em",{children:["“Professional systems separate interface from implementation. Put struct schemas and prototypes in ",e.jsx("code",{children:"student.h"}),", algorithms and private helpers in ",e.jsx("code",{children:"student.c"}),", and driver logic in ",e.jsx("code",{children:"main.c"}),". Each file compiles independently into an object file (",e.jsx("code",{children:".o"}),"), slashing rebuild times to milliseconds!”"]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Architectural Blueprint: Multi-File Compilation & Linker Resolution"}),e.jsx("div",{className:"w-full overflow-x-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-sans","aria-label":"Multi-File Compilation Pipeline",children:[e.jsx("rect",{width:"900",height:"280",fill:"none"}),e.jsx("rect",{x:"360",y:"20",width:"180",height:"50",rx:"8",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"450",y:"45",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"student.h (Public API)"}),e.jsx("text",{x:"450",y:"60",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Prototypes & Struct Schema"}),e.jsx("path",{d:"M 400 70 L 220 105",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-mf)"}),e.jsx("path",{d:"M 500 70 L 680 105",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-mf)"}),e.jsx("rect",{x:"130",y:"105",width:"180",height:"55",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"220",y:"130",fill:"#10b981",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"student.c"}),e.jsx("text",{x:"220",y:"148",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"gcc -c → student.o"}),e.jsx("rect",{x:"590",y:"105",width:"180",height:"55",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"680",y:"130",fill:"#10b981",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"main.c"}),e.jsx("text",{x:"680",y:"148",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:"gcc -c → main.o"}),e.jsx("path",{d:"M 220 160 L 400 205",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-mf)"}),e.jsx("path",{d:"M 680 160 L 500 205",stroke:"#64748b",strokeWidth:"2",markerEnd:"url(#arrow-mf)"}),e.jsx("rect",{x:"350",y:"205",width:"200",height:"60",rx:"8",fill:"#047857",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"450",y:"230",fill:"#ffffff",fontSize:"14",fontWeight:"bold",textAnchor:"middle",children:"LINKER (ld / gcc -o)"}),e.jsx("text",{x:"450",y:"250",fill:"#ccfbf1",fontSize:"11",textAnchor:"middle",children:"Output: student_app.exe"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow-mf",viewBox:"0 0 10 10",refX:"6",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#64748b"})})})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Deep Technical Breakdown: Linkage & Encapsulation Rules"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-600 dark:text-emerald-400",children:"1. External vs Internal Linkage"}),e.jsxs("ul",{className:"text-sm space-y-2 text-slate-600 dark:text-slate-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"External Linkage (Default):"})," Functions and non-static globals are visible across all ",e.jsx("code",{children:".o"})," files."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Internal Linkage (",e.jsx("code",{children:"static"}),"):"]})," Functions and file-scope variables marked ",e.jsx("code",{children:"static"})," are strictly private to their own ",e.jsx("code",{children:".c"})," file."]})]})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-600 dark:text-sky-400",children:"2. Declaration vs Definition"}),e.jsxs("ul",{className:"text-sm space-y-2 text-slate-600 dark:text-slate-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Declaration (Header):"})," ",e.jsx("code",{children:"extern int g_count;"})," announces type without allocating storage."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Definition (Source):"})," ",e.jsx("code",{children:"int g_count = 0;"})," allocates physical memory in the data segment."]})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Working Code: Multi-File Modular Simulation"}),e.jsxs("p",{className:"text-slate-600 dark:text-slate-300 text-sm sm:text-base",children:["This single compilable file simulates the exact division of labor between ",e.jsx("code",{children:"student.h"}),", ",e.jsx("code",{children:"student.c"}),", and ",e.jsx("code",{children:"main.c"})," with static private helpers and shared extern globals."]}),e.jsx(t,{fileName:"MultiFileArchitectureDemo.c",code:w,title:"Multi-File Modular Architecture & Linkage Simulation"}),e.jsxs("div",{className:"p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs sm:text-sm border border-slate-700 space-y-2",children:[e.jsx("div",{className:"text-slate-400 font-semibold border-b border-slate-700 pb-1",children:"Expected Console Output:"}),e.jsx("pre",{className:"text-emerald-400 overflow-x-auto whitespace-pre-wrap",children:`=====================================================
  Multi-File C Project Architecture & Linkage
=====================================================

>>> 1. Creating Student Records via Module API:
    [ID: 101] Swadeep Sharma     | GPA: 3.85 | Grade: A
    [ID: 102] Tuhina Roy         | GPA: 3.95 | Grade: A
    [ID: 103] Abhronila Das      | GPA: 3.70 | Grade: B

-----------------------------------------------------
>>> 2. Inspecting Shared Global State via extern linkage:
    Total Students Registered = 3

=== Multi-File Architecture Demonstration Completed ===`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Common Pitfalls & Professional Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Multiple Definition Linker Error"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Placing ",e.jsx("code",{children:"int totalCount = 0;"})," in a header file allocates separate storage in every ",e.jsx("code",{children:".c"})," file including it, causing a fatal ",e.jsx("code",{children:"multiple definition of 'totalCount'"})," error during linking. Always use ",e.jsx("code",{children:"extern"})," in headers!"]})]}),e.jsxs("div",{className:"p-5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2",children:e.jsx("span",{children:"✅ Mark Private Helpers as static"})}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-700 dark:text-slate-300",children:["Any helper function not exposed in the public header must be marked ",e.jsx("code",{children:"static"})," in the implementation file. This prevents global symbol collisions and enables aggressive compiler inlining."]})]})]})]}),e.jsxs("section",{className:"p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2",children:e.jsx("span",{children:"💡 Think About This: The Opaque Pointer Pattern (Information Hiding)"})}),e.jsxs("p",{className:"text-sm text-slate-700 dark:text-slate-300 leading-relaxed",children:["How do real libraries (like SQLite or standard ",e.jsx("code",{children:"FILE*"}),") achieve strict object-oriented encapsulation in pure C? They declare ",e.jsx("code",{children:"typedef struct Database Database;"})," in the public header without declaring its members! Callers can only pass ",e.jsx("code",{children:"Database*"})," pointers to official API functions, making it impossible to tamper with private struct fields."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Frequently Asked Questions (25 In-Depth Answers)"}),e.jsx(r,{questions:N})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold text-slate-900 dark:text-white",children:"Printable Quick-Reference Notes"}),e.jsx(n,{note:L,fileName:"Topic4_Multi_File_Architecture_Note.txt"})]}),e.jsx(a,{name:"Sukanta Hui",role:"Senior C & Systems Architect",experience:"26+ Years Experience",location:"Barrackpore & Shyamnagar, WB",quote:"Modular architecture turns C from a simple procedural language into an industrial-strength systems engineering platform capable of managing millions of lines of code."})]}),T=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{C as T,I as a,O as b,E as c,T as d};
