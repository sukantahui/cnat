import{b as o,j as e,R as _}from"./vendor-react-core-B-R9HE-Z.js";import{T as Y}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as K}from"./FAQTemplate-16IfroqC.js";import{P as z}from"./PlainTextPrint-C6NaUtnE.js";import{E as A}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const Q=[{id:1,question:"In a Singly Linked List, what is the time complexity of inserting a new node at the Head (beginning)?",options:["O(1) — only 2 pointer assignments are needed regardless of list length","O(N) — all existing nodes must shift one step right","O(log N) — binary search locates the head","O(N^2) — every node's address changes"],answer:"O(1) — only 2 pointer assignments are needed regardless of list length",explanation:"Inserting at head only sets `newNode->next = head` and `head = newNode`. No shifting or traversal is required."},{id:2,question:"When inserting `newNode` at the head of a non-empty Singly Linked List, what happens if you write `head = newNode; newNode->next = head;` in the WRONG order?",options:["The original list is orphaned (memory leak), and `newNode->next` points to itself creating a 1-node infinite loop","The compiler automatically swaps the two statements","The node is inserted at the tail instead","It works identically to `newNode->next = head; head = newNode;`"],answer:"The original list is orphaned (memory leak), and `newNode->next` points to itself creating a 1-node infinite loop",explanation:"Overwriting `head` first destroys your only reference to the old first node, and `newNode->next = head` then points `newNode` to itself!"},{id:3,question:"Why does deleting a middle node in a Singly Linked List require stopping at the node BEFORE the target (`prev` or `curr->next->data == key`)?",options:["Because Singly Linked List nodes have no `prev` pointer, so once you stand on the target node you cannot step backward to relink its predecessor","Because `free()` cannot be called on a middle node directly","Because `curr->data` is write-protected","To reduce space complexity from O(N) to O(1)"],answer:"Because Singly Linked List nodes have no `prev` pointer, so once you stand on the target node you cannot step backward to relink its predecessor",explanation:"Links in a singly linked list only go forward. To change `predecessor->next = target->next`, you must still have a pointer to `predecessor`."},{id:4,question:"In iterative 3-pointer list reversal (`prev`, `curr`, `next`), why MUST `next = curr->next;` be the very first line inside the `while (curr != NULL)` loop?",options:["Because the next line `curr->next = prev;` overwrites `curr->next`, so without saving `next` first you lose access to the rest of the list","Because `prev` is always `NULL` on every iteration","Because `curr` is freed at the end of the loop","Because C requires reading pointers before writing integers"],answer:"Because the next line `curr->next = prev;` overwrites `curr->next`, so without saving `next` first you lose access to the rest of the list",explanation:"Flipping `curr->next = prev` breaks the forward bridge. Saving `next = curr->next` beforehand keeps a handle on the remaining unreversed nodes."},{id:5,question:"At the end of iterative 3-pointer reversal (`while (curr != NULL)`), which pointer holds the new `head` of the reversed list?",options:["`prev`","`curr` (which is now `NULL`)","`next` (which is now `NULL`)","The original `head` pointer (now pointing to the tail)"],answer:"`prev`",explanation:"When the loop terminates, `curr` and `next` have stepped off the end onto `NULL`, while `prev` sits cleanly on the former tail—the new head!"},{id:6,question:"What are the time and auxiliary space complexities of iterative 3-pointer Singly Linked List reversal?",options:["O(N) time and O(1) auxiliary space","O(N) time and O(N) auxiliary space","O(N log N) time and O(1) auxiliary space","O(1) time and O(1) auxiliary space"],answer:"O(N) time and O(1) auxiliary space",explanation:"It visits each of the N nodes once (`O(N)` time) and only uses three fixed pointer variables `prev`, `curr`, `next` (`O(1)` extra space)."},{id:7,question:"Compare iterative 3-pointer reversal vs recursive reversal on a list with 1,000,000 nodes:",options:["Iterative uses O(1) stack space and is safe; recursive uses O(N) call stack frames and risks Stack Overflow","Recursive uses O(1) stack space while iterative uses O(N)","Recursive is O(1) time while iterative is O(N)","Both use identical stack memory"],answer:"Iterative uses O(1) stack space and is safe; recursive uses O(N) call stack frames and risks Stack Overflow",explanation:"A million recursive stack frames typically exceed the default 1–8 MB OS thread stack limit, crashing with a stack overflow."},{id:8,question:"What happens if you append at the tail using `while (curr->next != NULL) curr = curr->next;` WITHOUT first checking `if (*headRef == NULL)`?",options:["Segmentation fault (`SIGSEGV`) on an empty list because `curr` is `NULL` and `curr->next` dereferences address `0x0`","It safely creates the first node","It inserts at the head instead","The `while` condition evaluates to false and exits cleanly"],answer:"Segmentation fault (`SIGSEGV`) on an empty list because `curr` is `NULL` and `curr->next` dereferences address `0x0`",explanation:"Always handle the empty-list case (`*headRef == NULL`) before accessing `curr->next`."},{id:9,question:"How can tail insertion in a Singly Linked List be optimized from O(N) down to O(1)?",options:["By maintaining an explicit `Node *tail` pointer alongside `head` that always points to the last node","By converting `int data` into a `double`","By skipping `malloc()` for tail nodes","By reversing the list before every insertion"],answer:"By maintaining an explicit `Node *tail` pointer alongside `head` that always points to the last node",explanation:"With a `tail` pointer, appending simply sets `tail->next = newNode; tail = newNode;` in O(1) time—though you must update `tail` on empty insert and tail delete!"},{id:10,question:"During middle node deletion (`Node *toDelete = curr->next; curr->next = toDelete->next;`), why is calling `free(toDelete)` essential?",options:["Unlinking only hides the node from traversal; without `free(toDelete)`, those heap bytes remain leaked until the process exits","`free()` automatically updates `curr->next`","Without `free()`, `curr->data` gets erased","The C compiler refuses to compile unlinked nodes without `free()`"],answer:"Unlinking only hides the node from traversal; without `free(toDelete)`, those heap bytes remain leaked until the process exits",explanation:"Rewiring `curr->next` removes the node from the chain, but the OS heap allocator only reclaims its memory when `free(toDelete)` is called."},{id:11,question:"Which initial values are required before starting the 3-pointer reversal loop?",options:["`prev = NULL; curr = head; next = NULL;`","`prev = head; curr = head->next; next = NULL;`","`prev = NULL; curr = NULL; next = head;`","`prev = tail; curr = head; next = tail;`"],answer:"`prev = NULL; curr = head; next = NULL;`",explanation:"The original `head` will become the new `tail`, so its reversed `next` must become `NULL`—which is why `prev` starts at `NULL`!"},{id:12,question:"What happens if you run 3-pointer reversal on an empty list (`head == NULL`) or a 1-node list (`[10] -> NULL`)?",options:["It handles both gracefully: empty stays `NULL`, and 1-node stays `[10] -> NULL`","It crashes with `SIGSEGV` on a 1-node list","It creates a cycle on an empty list","It deletes the single node"],answer:"It handles both gracefully: empty stays `NULL`, and 1-node stays `[10] -> NULL`",explanation:"When `head == NULL`, the loop never runs and `prev` is `NULL`. For 1 node, `next = NULL`, `curr->next = NULL`, `prev = head`, `curr = NULL`, returning the same single node."},{id:13,question:"In `deleteByValue(&head, key)`, why must deleting the HEAD node be handled as a special case?",options:["Because the head node has no predecessor node, so `*headRef` itself must be updated to `curr->next`","Because the head node lives on the stack instead of the heap","Because `head->data` cannot be compared in a `while` loop","Because `free()` cannot free the first node"],answer:"Because the head node has no predecessor node, so `*headRef` itself must be updated to `curr->next`",explanation:"Middle deletions modify `prevNode->next`, whereas deleting the first node modifies the external `head` pointer itself."},{id:14,question:"What is the 'Dummy Sentinel Head' trick used for in Singly Linked List insertion/deletion?",options:["Placing a temporary stack node `Node dummy = {0, head};` before `head` so head deletion/insertion uses the exact same `prev->next` logic as middle nodes","Making every node store two copies of `data`","Eliminating the need for `NULL` at the tail","Speeding up linear search from O(N) to O(1)"],answer:"Placing a temporary stack node `Node dummy = {0, head};` before `head` so head deletion/insertion uses the exact same `prev->next` logic as middle nodes",explanation:"With a dummy node, even the real `head` has a predecessor (`&dummy`), eliminating special-case `if` branches for `head`!"},{id:15,question:"If a list has 4 nodes `[10 -> 20 -> 30 -> 40 -> NULL]` and you want to insert `25` at 1-based position `3` (between 20 and 30), how many steps from `head` must `curr` advance?",options:["1 step (from `10` to `20`, i.e., `position - 2` moves so `curr` lands at node 2)","3 steps (to `40`)","0 steps (stays at `10`)","4 steps (to `NULL`)"],answer:"1 step (from `10` to `20`, i.e., `position - 2` moves so `curr` lands at node 2)",explanation:"To insert at 1-based position `pos = 3`, `curr` starts at pos 1 (`10`) and advances `pos - 2 = 1` time to reach pos 2 (`20`), then splices `25` after `20`."},{id:16,question:"What is the time complexity to delete the LAST node (tail) of a Singly Linked List, even if you keep a `tail` pointer?",options:["O(N) — because you must walk from `head` to find the second-to-last node so its `next` can be set to `NULL`","O(1) — `tail` alone is enough to update the previous node","O(log N)","O(N^2)"],answer:"O(N) — because you must walk from `head` to find the second-to-last node so its `next` can be set to `NULL`",explanation:"In a Singly Linked List, `tail` has no `prev` pointer. Only a Doubly Linked List achieves `O(1)` tail deletion!"},{id:17,question:"In the 4-line loop body of 3-pointer reversal, what happens if you swap lines 3 and 4 (`curr = next; prev = curr;`)?",options:["`prev` gets assigned `next` instead of the old `curr`, breaking the chain and skipping nodes","The list is reversed twice back to normal","Nothing changes—lines 3 and 4 are independent","It reverses only the even-indexed nodes"],answer:"`prev` gets assigned `next` instead of the old `curr`, breaking the chain and skipping nodes",explanation:"`prev = curr` MUST execute BEFORE `curr = next`, otherwise `curr` is overwritten before `prev` captures it!"},{id:18,question:"Why does the loop condition `while (curr->next != NULL && curr->next->data != target)` use `&&` with `curr->next != NULL` on the LEFT?",options:["Short-circuit evaluation stops before evaluating `curr->next->data` when `curr->next` is `NULL`, preventing a `SIGSEGV` crash","C requires `!= NULL` to always appear on the left of `&&`","It makes the loop run twice as fast","It automatically frees `curr->next` when false"],answer:"Short-circuit evaluation stops before evaluating `curr->next->data` when `curr->next` is `NULL`, preventing a `SIGSEGV` crash",explanation:"In C, `&&` evaluates left-to-right and stops immediately if the left operand is false, guarding against dereferencing `NULL->data`."},{id:19,question:"Suppose `Node *a = head; Node *b = head->next;` and `head` is `10 -> 20 -> 30 -> NULL`. After `a->next = b->next; free(b);`, what does the list look like?",options:["`10 -> 30 -> NULL`","`20 -> 30 -> NULL`","`10 -> 20 -> NULL`","`10 -> NULL`"],answer:"`10 -> 30 -> NULL`",explanation:"`a` (`10`) now points directly to `b->next` (`30`), bypassing `b` (`20`), and node `20` is freed."},{id:20,question:"Which real-world C/OS structure behaves most like a Singly Linked List with `head` and `tail` pointers?",options:["A FIFO Queue (enqueue at `tail` in O(1), dequeue from `head` in O(1))","Binary search on a sorted phonebook","A 2D image pixel grid","Random-access database column indexing"],answer:"A FIFO Queue (enqueue at `tail` in O(1), dequeue from `head` in O(1))",explanation:"Because Singly Linked Lists support O(1) `head` removal and O(1) `tail` append (when `tail` is tracked), they are ideal for unbounded FIFO queues."},{id:21,question:"If `deleteByValue` forgets to handle `curr->next == NULL` (target not found) and unconditionally executes `Node *del = curr->next; curr->next = del->next;`, what happens?",options:["`del` is `NULL`, so `del->next` dereferences `0x0` and crashes with `SIGSEGV`","The last node gets deleted instead","The list is cleared safely","`free(NULL)` prints an error and continues"],answer:"`del` is `NULL`, so `del->next` dereferences `0x0` and crashes with `SIGSEGV`",explanation:"Always check `if (curr->next == NULL) return;` after the search loop in case the target value does not exist in the list."},{id:22,question:"What is the time complexity of reversing ONLY the first `K` nodes of an `N`-node Singly Linked List?",options:["O(K) time and O(1) space","O(N^2) time and O(N) space","O(1) time and O(K) space","O(N log K) time"],answer:"O(K) time and O(1) space",explanation:"You run the 3-pointer loop for `K` steps and then connect the original `head` (now tail of the reversed prefix) to the `(K+1)`-th node."},{id:23,question:"Why can't you perform standard Binary Search in O(log N) time on a sorted Singly Linked List?",options:["You cannot jump to the middle index `mid` in O(1) time; walking to `mid` takes O(N) steps per probe","Singly Linked Lists cannot hold sorted numbers","`data` fields cannot be compared with `<` or `>`","Pointers cannot be stored inside loops"],answer:"You cannot jump to the middle index `mid` in O(1) time; walking to `mid` takes O(N) steps per probe",explanation:"Binary Search requires O(1) random access. Without contiguous indexing, finding the midpoint takes linear pointer traversal."},{id:24,question:"After freeing all nodes in `freeList(&head)`, why should we set `*headRef = NULL;`?",options:["So `head` does not remain a dangling pointer to freed heap memory, preventing Use-After-Free or Double-Free bugs","Because `free()` fails if `head` is not `NULL`","To compress the stack frame of `main()`","To convert the list into a circular list"],answer:"So `head` does not remain a dangling pointer to freed heap memory, preventing Use-After-Free or Double-Free bugs",explanation:"Neutralizing `head` back to `NULL` makes `head == NULL` truthfully report an empty list for any code that runs afterward."},{id:25,question:"Which of these operations is O(1) on a standard Singly Linked List (with only `head` pointer)?",options:["Inserting a node at the head, or deleting the head node","Inserting a node at the tail","Finding the middle element","Checking if a value exists in the list"],answer:"Inserting a node at the head, or deleting the head node",explanation:"With only `head`, both head insertion and head deletion touch only the first node in O(1) time; tail/middle/search all require traversal."}],Z=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: Singly, Doubly & Circular Linked Lists (001_002)\r
Topic 1: Singly Linked List — Head/Tail Insertion, Middle Deletion & 3-Pointer Reversal\r
Mentor: Sukanta Hui (Barrackpore, West Bengal)\r
================================================================================\r
\r
1. MENTAL MODEL (THE TRAIN COACH ANALOGY)\r
--------------------------------------------------------------------------------\r
Think of a Singly Linked List as a line of train coaches:\r
  • Each coach holds data + ONE hook (\`next\`) pointing forward.\r
  • You only hold the handle of the first coach (\`head\`).\r
  • Because hooks only point forward, you CANNOT walk backward!\r
  • To unlink or insert in the middle, you MUST stop ONE coach BEFORE\r
    the target (\`prev\` or \`curr\` where \`curr->next\` is the target).\r
\r
2. CORE OPERATIONS & POINTER ORDERING RULES\r
--------------------------------------------------------------------------------\r
A. Insert at Head — O(1) Time, O(1) Space\r
   1. newNode->next = head;   // MUST happen FIRST!\r
   2. head = newNode;         // Now update head.\r
   Trap: Updating \`head = newNode\` first orphans the rest of the list!\r
\r
B. Insert at Tail — O(N) Time (or O(1) if a \`tail\` pointer is kept)\r
   1. If head == NULL: head = newNode; return;\r
   2. Walk: while (curr->next != NULL) curr = curr->next;\r
   3. curr->next = newNode;\r
\r
C. Delete Middle Node by Value — O(N) Time, O(1) Space\r
   1. Empty guard: if (head == NULL) return;\r
   2. Head match: if (head->data == key) { temp = head; head = head->next; free(temp); }\r
   3. Middle search: while (curr->next != NULL && curr->next->data != key) curr = curr->next;\r
   4. Relink & Free:\r
      Node *toDelete = curr->next;\r
      curr->next = toDelete->next;\r
      free(toDelete);\r
\r
3. ITERATIVE 3-POINTER REVERSAL — O(N) Time, O(1) Space\r
--------------------------------------------------------------------------------\r
Goal: Flip every \`->\` arrow backward in a single pass without extra arrays.\r
Pointers:\r
  Node *prev = NULL;\r
  Node *curr = head;\r
  Node *next = NULL;\r
\r
Inside \`while (curr != NULL)\`:\r
  1. next = curr->next;   // Save the rest of the train!\r
  2. curr->next = prev;   // Flip current coach's hook backward\r
  3. prev = curr;         // Slide prev one step forward\r
  4. curr = next;         // Slide curr one step forward\r
\r
After loop finishes (\`curr == NULL\`):\r
  head = prev;            // \`prev\` now stands on the new first node!\r
\r
4. TIME & SPACE COMPLEXITY SUMMARY\r
--------------------------------------------------------------------------------\r
Operation                  Time Complexity     Extra Space\r
--------------------------------------------------------------------------------\r
Insert at Head             O(1)                O(1)\r
Insert at Tail (no tail)   O(N)                O(1)\r
Insert / Delete at Middle  O(N)                O(1)\r
Search for Value           O(N)                O(1)\r
3-Pointer Reversal         O(N)                O(1)\r
Full List Cleanup (free)   O(N)                O(1)\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,D=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 1: Singly Linked List — Head/Tail Insertion, Middle Deletion &\r
 *          Iterative 3-Pointer Reversal\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct Node {\r
    int data;\r
    struct Node *next;\r
} Node;\r
\r
// Helper: Create a single node on the heap\r
Node* createNode(int val) {\r
    Node *newNode = (Node *)malloc(sizeof(*newNode));\r
    if (newNode == NULL) {\r
        fprintf(stderr, "Memory allocation failed!\\n");\r
        exit(EXIT_FAILURE);\r
    }\r
    newNode->data = val;\r
    newNode->next = NULL;\r
    return newNode;\r
}\r
\r
// 1. Insert at Head: O(1) time\r
void insertHead(Node **headRef, int val) {\r
    Node *newNode = createNode(val);\r
    newNode->next = *headRef; // Step 1: Point new node to old head\r
    *headRef = newNode;       // Step 2: Move head to new node\r
}\r
\r
// 2. Insert at Tail: O(N) time (without a tail pointer)\r
void insertTail(Node **headRef, int val) {\r
    Node *newNode = createNode(val);\r
    if (*headRef == NULL) {\r
        *headRef = newNode;\r
        return;\r
    }\r
    Node *curr = *headRef;\r
    while (curr->next != NULL) {\r
        curr = curr->next;\r
    }\r
    curr->next = newNode;\r
}\r
\r
// 3. Delete first occurrence of target (handles Head & Middle): O(N) time\r
void deleteByValue(Node **headRef, int target) {\r
    if (*headRef == NULL) {\r
        printf("List is empty. Nothing to delete.\\n");\r
        return;\r
    }\r
\r
    Node *curr = *headRef;\r
    // Case A: Target is the head node\r
    if (curr->data == target) {\r
        *headRef = curr->next;\r
        free(curr);\r
        printf("Deleted head node (%d).\\n", target);\r
        return;\r
    }\r
\r
    // Case B: Stop ONE node BEFORE the target node\r
    while (curr->next != NULL && curr->next->data != target) {\r
        curr = curr->next;\r
    }\r
\r
    if (curr->next == NULL) {\r
        printf("Value %d not found in the list.\\n", target);\r
        return;\r
    }\r
\r
    Node *toDelete = curr->next;\r
    curr->next = toDelete->next; // Bypass toDelete safely\r
    free(toDelete);              // Free heap memory\r
    printf("Deleted middle/tail node (%d).\\n", target);\r
}\r
\r
// 4. Iterative 3-Pointer Reversal: O(N) time, O(1) extra space\r
void reverseList(Node **headRef) {\r
    Node *prev = NULL;\r
    Node *curr = *headRef;\r
    Node *next = NULL;\r
\r
    while (curr != NULL) {\r
        next = curr->next; // 1. Save rest of the list before breaking link\r
        curr->next = prev; // 2. Flip arrow backward\r
        prev = curr;       // 3. Advance prev\r
        curr = next;       // 4. Advance curr\r
    }\r
\r
    *headRef = prev; // prev now sits at the new head!\r
}\r
\r
void printList(const Node *head, const char *label) {\r
    printf("%s: ", label);\r
    const Node *curr = head;\r
    while (curr != NULL) {\r
        printf("[%d] -> ", curr->data);\r
        curr = curr->next;\r
    }\r
    printf("NULL\\n");\r
}\r
\r
void freeList(Node **headRef) {\r
    Node *curr = *headRef;\r
    while (curr != NULL) {\r
        Node *temp = curr->next;\r
        free(curr);\r
        curr = temp;\r
    }\r
    *headRef = NULL; // Neutralize dangling head pointer\r
}\r
\r
int main(void) {\r
    Node *head = NULL;\r
\r
    // Build: 10 -> 20 -> 30 -> 40 -> NULL\r
    insertTail(&head, 20);\r
    insertTail(&head, 30);\r
    insertTail(&head, 40);\r
    insertHead(&head, 10);\r
    printList(head, "Initial List");\r
\r
    // Delete middle node 30\r
    deleteByValue(&head, 30);\r
    printList(head, "After Deleting 30");\r
\r
    // Reverse using 3 pointers (prev, curr, next)\r
    reverseList(&head);\r
    printList(head, "After 3-Pointer Reversal");\r
\r
    // Clean up all heap memory\r
    freeList(&head);\r
    return 0;\r
}\r
`,C=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore Lab)\r
 * Mentor: Sukanta Hui\r
 * Topic 1: Singly Linked List — 100% Monolithic Example inside main()\r
 * \r
 * SPECIAL PEDAGOGICAL EDITION FOR BEGINNER STUDENTS:\r
 * - NO helper functions (no createNode, no insertHead, no printList).\r
 * - NO double pointers (NO Node **headRef).\r
 * - Everything is written sequentially inside main() so students can see\r
 *   raw heap allocations, pointer wire connections, traversal, insertion,\r
 *   deletion, and memory cleanup step-by-step without confusion!\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
// Define the blueprint for each node\r
struct Node {\r
    int data;               // Value stored in this node\r
    struct Node *next;      // Address of the next node in RAM\r
};\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   SINGLY LINKED LIST: ALL OPERATIONS INSIDE main()\\n");\r
    printf("   (Zero helper functions, Zero double pointers!)\\n");\r
    printf("============================================================\\n\\n");\r
\r
    /* =====================================================================\r
     * STEP 1: ALLOCATE 3 INDIVIDUAL NODES ON THE HEAP\r
     * =====================================================================\r
     * Initially, these 3 nodes live at random, scattered addresses in RAM.\r
     * They are completely disconnected from one another.\r
     */\r
    struct Node *head   = (struct Node *)malloc(sizeof(struct Node));\r
    struct Node *second = (struct Node *)malloc(sizeof(struct Node));\r
    struct Node *third  = (struct Node *)malloc(sizeof(struct Node));\r
\r
    // Defensive check: verify heap allocation succeeded\r
    if (head == NULL || second == NULL || third == NULL) {\r
        printf("Heap allocation failed! Out of memory.\\n");\r
        return 1;\r
    }\r
\r
    /* =====================================================================\r
     * STEP 2: ASSIGN VALUES AND LINK THEM SEQUENTIALLY\r
     * =====================================================================\r
     */\r
    // Configure Node 1 (Head)\r
    head->data = 10;\r
    head->next = second;    // Point Node 1 -> Node 2\r
\r
    // Configure Node 2\r
    second->data = 20;\r
    second->next = third;   // Point Node 2 -> Node 3\r
\r
    // Configure Node 3 (Tail)\r
    third->data = 30;\r
    third->next = NULL;     // End of the list (Universal dead-end sign)\r
\r
    /* =====================================================================\r
     * STEP 3: TRAVERSE AND PRINT THE INITIAL 3-NODE LIST\r
     * =====================================================================\r
     * CRITICAL RULE: Never move 'head' to print!\r
     * If you do \`head = head->next\`, you permanently lose the start of list.\r
     * Always create a temporary walker pointer 'temp'.\r
     */\r
    printf("[1] Initial 3-Node Linked List:\\n    ");\r
    struct Node *temp = head;\r
    while (temp != NULL) {\r
        printf("[%d | %p] -> ", temp->data, (void *)temp->next);\r
        temp = temp->next;\r
    }\r
    printf("NULL\\n\\n");\r
\r
    /* =====================================================================\r
     * STEP 4: INSERT A NEW NODE (VAL = 5) AT THE HEAD DIRECTLY IN main()\r
     * =====================================================================\r
     * Without functions or double pointers, watch how simple this is:\r
     * 1. Create the new node.\r
     * 2. Point newNode->next = old head.\r
     * 3. Update head = newNode.\r
     */\r
    printf("[2] Inserting value 5 at HEAD:\\n");\r
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));\r
    if (newNode != NULL) {\r
        newNode->data = 5;\r
        newNode->next = head;   // Connect new node to previous head\r
        head = newNode;         // Move head pointer to new node\r
\r
        printf("    Successfully inserted [5] at the front!\\n    New List: ");\r
        temp = head;\r
        while (temp != NULL) {\r
            printf("[%d] -> ", temp->data);\r
            temp = temp->next;\r
        }\r
        printf("NULL\\n\\n");\r
    }\r
\r
    /* =====================================================================\r
     * STEP 5: DELETE A MIDDLE NODE (VAL = 20) DIRECTLY IN main()\r
     * =====================================================================\r
     * To delete Node 2 (value 20), we must stop one node BEFORE it:\r
     * temp currently needs to point to Node 1 (head->next).\r
     */\r
    printf("[3] Deleting Middle Node with value 20:\\n");\r
    temp = head;\r
\r
    // Walk until temp->next is the node with value 20\r
    while (temp != NULL && temp->next != NULL && temp->next->data != 20) {\r
        temp = temp->next;\r
    }\r
\r
    if (temp != NULL && temp->next != NULL) {\r
        struct Node *toDelete = temp->next; // Store address of node to remove\r
        temp->next = toDelete->next;        // BYPASS: Link around toDelete\r
        free(toDelete);                     // Return memory to operating system\r
        printf("    Bypassed and freed node [20]!\\n    List after deletion: ");\r
        \r
        temp = head;\r
        while (temp != NULL) {\r
            printf("[%d] -> ", temp->data);\r
            temp = temp->next;\r
        }\r
        printf("NULL\\n\\n");\r
    }\r
\r
    /* =====================================================================\r
     * STEP 6: CLEANUP & FREE ALL REMAINING NODES (AVOID MEMORY LEAKS)\r
     * =====================================================================\r
     * Walk through the list freeing each node one by one.\r
     * Remember to save temp->next before calling free(temp)!\r
     */\r
    printf("[4] Freeing all remaining heap memory:\\n");\r
    temp = head;\r
    int freedCount = 0;\r
    while (temp != NULL) {\r
        struct Node *nextPtr = temp->next; // 1. Save next address\r
        printf("    Freeing node [%d] at address %p\\n", temp->data, (void *)temp);\r
        free(temp);                        // 2. Free current node\r
        temp = nextPtr;                    // 3. Step forward\r
        freedCount++;\r
    }\r
    head = NULL; // Reset head to NULL so it is not a dangling pointer\r
\r
    printf("    Cleanup complete: %d nodes safely freed. head = NULL.\\n", freedCount);\r
    printf("============================================================\\n");\r
    printf("   PROGRAM FINISHED SAFELY WITH ZERO MEMORY LEAKS!\\n");\r
    printf("============================================================\\n");\r
\r
    return 0;\r
}\r
`,M=[{id:1,val:10},{id:2,val:20},{id:3,val:30},{id:4,val:40}];function ae(){const y=o.useRef([]),[r,u]=o.useState(M),[f,g]=o.useState(""),[j,k]=o.useState("20"),[B,x]=o.useState(null),[H,i]=o.useState("List ready: Head points to [10]. Try inserting, deleting a middle node, or stepping through 3-Pointer Reversal!"),[L,S]=o.useState("main_only"),[a,v]=o.useState(!1),[p,O]=o.useState([]),[b,I]=o.useState(-1),[m,U]=o.useState(0),[T,E]=o.useState(null),[d,h]=o.useState("idle");o.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.08});return y.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const l=t=>{t&&!y.current.includes(t)&&y.current.push(t)},w=()=>{a&&(v(!1),h("idle"))},P=()=>{w();const t=f.trim()!==""?parseInt(f,10):Math.floor(Math.random()*89+10);if(isNaN(t))return;const n={id:Date.now(),val:t};u(s=>[n,...s]),x(0),i(`O(1) Insert Head: Created [${t}], set newNode->next = oldHead, then updated head = [${t}].`),g("")},F=()=>{w();const t=f.trim()!==""?parseInt(f,10):Math.floor(Math.random()*89+10);if(isNaN(t))return;const n={id:Date.now(),val:t},s=[...r,n];u(s),x(s.length-1),i(r.length===0?`List was empty: head now points to [${t}].`:`O(N) Insert Tail: Walked to [${r[r.length-1].val}] and set its next pointer to [${t}].`),g("")},q=()=>{w();const t=parseInt(j,10);if(isNaN(t)){i("Enter a valid integer value to delete.");return}const n=r.findIndex(c=>c.val===t);if(n===-1){i(`Value ${t} was not found in the list. Nothing deleted.`),x(null);return}const s=r.filter((c,N)=>N!==n);if(u(s),x(n>0?n-1:0),n===0)i(`Deleted Head (${t}): Moved head to ${s.length?`[${s[0].val}]`:"NULL"} and called free().`);else{const c=r[n-1].val,N=n+1<r.length?`[${r[n+1].val}]`:"NULL";i(`Deleted [${t}]: Stopped at predecessor [${c}], set [${c}]->next = ${N}, and freed [${t}]!`)}},W=()=>{u(M),x(null),g(""),k("20"),v(!1),h("idle"),i("Reset to [10] -> [20] -> [30] -> [40] -> NULL.")},$=()=>{if(r.length===0){i("Empty list (head == NULL) — reversing an empty list still gives NULL!");return}v(!0),x(null),O(r.map((t,n)=>n===r.length-1?"null":"right")),I(-1),U(0),E(null),h("save_next"),i(`3-Pointer Reversal Started: prev = NULL, curr = [${r[0].val}], next = NULL. Click "Next Reversal Step"!`)},V=()=>{if(!(!a||d==="done")){if(d==="save_next"){const t=m+1<r.length?m+1:-1;E(t),h("flip"),i(`Step 1 (Save): next = curr->next (${t===-1?"NULL":`[${r[t].val}]`}) — so we don't lose the rest of the train!`)}else if(d==="flip"){const t=[...p];t[m]=b===-1?"null":"left",O(t),h("advance"),i(`Step 2 (Flip Arrow): curr->next = prev (${b===-1?"NULL":`[${r[b].val}]`}). Notice [${r[m].val}] now points backward!`)}else if(d==="advance"){const t=m,n=T;if(I(t),U(n),n===-1){h("done");const s=[...r].reverse();u(s),i(`Loop Done (curr == NULL)! head = prev ([${r[t].val}]). The list is now completely reversed in O(1) extra space!`)}else h("save_next"),i(`Step 3 (Slide): prev = [${r[t].val}], curr = [${r[n].val}]. Ready to reverse the next node!`)}}};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 001_002 · Topic 1"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Singly Linked List: Head/Tail Insertion, Middle Deletion & 3-Pointer Reversal"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Learn how to grow, shrink, and flip a one-way chain of heap nodes without ever dropping a pointer or leaking memory."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🚆"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The One-Way Train Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Why Head Insert is O(1)"}),e.jsxs("p",{className:"leading-relaxed",children:["To add a new engine at the front, you hook the new engine to the old front (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"newNode->next = head"}),"), then move your ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"head"})," flag to the new engine. Two quick moves—no matter if there are 5 coaches or 5 million!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-sky-400 font-bold",children:'2. Why Middle Delete Needs "One Step Before"'}),e.jsxs("p",{className:"leading-relaxed",children:["Because coaches only hook ",e.jsx("em",{children:"forward"}),", if you walk onto coach ",e.jsx("strong",{children:"20"}),", you cannot step back to coach ",e.jsx("strong",{children:"10"}),"! So during deletion, we stop on ",e.jsx("code",{className:"text-sky-300 font-mono",children:"curr"})," where ",e.jsx("code",{className:"text-amber-300 font-mono",children:"curr->next"})," is the node to delete."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. How 3-Pointer Reversal Works"}),e.jsxs("p",{className:"leading-relaxed",children:["You cannot reverse a coach's hook without first holding onto the next coach! So we use ",e.jsx("strong",{children:"3 hands"}),": ",e.jsx("code",{className:"text-amber-300 font-mono",children:"prev"})," (behind), ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"curr"})," (working on), and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"next"})," (safety grip on the rest of the train)."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, why does my list disappear or hang forever when I write ',e.jsx("code",{className:"text-rose-300 font-mono",children:"head = newNode; newNode->next = head;"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Look at what happened! You moved the ',e.jsx("code",{className:"font-mono",children:"head"})," label onto ",e.jsx("code",{className:"font-mono",children:"newNode"})," BEFORE hooking ",e.jsx("code",{className:"font-mono",children:"newNode->next"})," to the old list. So ",e.jsx("code",{className:"font-mono",children:"newNode->next"}),' pointed back to itself, and all the old coaches floated away unreferenced!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"So the golden rule is: ',e.jsx("strong",{children:"Always connect the new node's outgoing pointer FIRST"}),", and only then update ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"head"})," or ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"prev->next"}),'!"']})]})]})]})]})}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive Singly Linked List & 3-Pointer Reversal Lab"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Add/delete nodes or step through iterative ",e.jsx("code",{className:"text-amber-300 font-mono",children:"prev / curr / next"})," reversal one click at a time."]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Length: ",e.jsx("strong",{className:"text-white",children:r.length})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400",children:["Head: ",e.jsx("strong",{className:"text-white",children:r.length?`[${r[0].val}]`:"NULL"})]})]})]}),e.jsx("div",{className:"p-5 bg-slate-950/90 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("div",{className:"flex flex-wrap items-center gap-3 min-h-[115px]",children:[e.jsxs("div",{className:"px-3 py-2 rounded-xl bg-indigo-950/70 border border-indigo-500/50 text-center",children:[e.jsx("div",{className:"text-[10px] font-mono text-indigo-300 font-bold",children:"HEAD"}),e.jsx("div",{className:"text-xs font-mono text-white",children:a&&d==="done"?`[${r[0]?.val}]`:r.length?`[${r[0].val}]`:"NULL"})]}),e.jsx("span",{className:"text-cyan-500 font-bold",children:"→"}),r.length===0?e.jsx("div",{className:"text-sm font-mono text-rose-400 px-3",children:"NULL (Empty List)"}):r.map((t,n)=>{const s=a&&n===b,c=a&&n===m,N=a&&n===T,G=!a&&n===B,R=a?p[n]:n===r.length-1?"null":"right";return e.jsxs(_.Fragment,{children:[e.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[e.jsxs("div",{className:"h-5 flex items-center gap-1",children:[s&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400 text-amber-300 text-[10px] font-mono font-bold",children:"prev"}),c&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold",children:"curr"}),N&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-purple-500/20 border border-purple-400 text-purple-300 text-[10px] font-mono font-bold",children:"next"})]}),e.jsxs("div",{className:`flex items-stretch rounded-xl border overflow-hidden transition-all duration-300 ${c||G?"border-cyan-400 bg-cyan-950/60 shadow-lg shadow-cyan-950/80 scale-105":s?"border-amber-400/70 bg-amber-950/30":"border-slate-700 bg-slate-900"}`,children:[e.jsxs("div",{className:"px-4 py-2.5 text-center border-r border-slate-700/80",children:[e.jsx("div",{className:"text-[9px] font-mono text-slate-400",children:"data"}),e.jsx("div",{className:"text-base font-bold text-white",children:t.val})]}),e.jsxs("div",{className:"px-3 py-2.5 text-center flex flex-col justify-center bg-slate-950/50",children:[e.jsx("div",{className:"text-[9px] font-mono text-slate-400",children:"next"}),e.jsx("div",{className:"text-xs font-mono font-bold text-sky-300",children:R==="left"?"← prev":R==="null"?"NULL":"→"})]})]})]}),n<r.length-1&&e.jsx("span",{className:`font-bold text-lg select-none ${a&&p[n+1]==="left"?"text-amber-400":a&&p[n]==="null"?"text-slate-600":"text-cyan-400"}`,children:a&&p[n+1]==="left"?"←":a&&p[n]==="null"?"×":"→"})]},t.id)}),r.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"text-cyan-500 font-bold",children:"→"}),e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-rose-500/40 text-rose-400 font-mono text-xs font-bold",children:"NULL"})]})]})}),a&&e.jsxs("div",{className:"bg-slate-950 border border-amber-500/30 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono",children:[e.jsx("div",{className:`p-2 rounded-lg border ${d==="save_next"?"bg-purple-950/50 border-purple-400 text-purple-200":"border-slate-800 text-slate-400"}`,children:"1. next = curr->next;"}),e.jsx("div",{className:`p-2 rounded-lg border ${d==="flip"?"bg-amber-950/50 border-amber-400 text-amber-200":"border-slate-800 text-slate-400"}`,children:"2. curr->next = prev;"}),e.jsx("div",{className:`p-2 rounded-lg border ${d==="advance"?"bg-cyan-950/50 border-cyan-400 text-cyan-200":"border-slate-800 text-slate-400"}`,children:"3. prev = curr; curr = next;"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("input",{type:"number",value:f,onChange:t=>g(t.target.value),placeholder:"Insert val",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsx("button",{onClick:P,className:"px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition",children:"+ Insert Head O(1)"}),e.jsx("button",{onClick:F,className:"px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs sm:text-sm transition",children:"+ Insert Tail O(N)"}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("input",{type:"number",value:j,onChange:t=>k(t.target.value),placeholder:"Del val",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-rose-300 focus:outline-none focus:border-rose-500 font-mono w-24"}),e.jsx("button",{onClick:q,className:"px-3.5 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-700 font-semibold text-xs sm:text-sm transition",children:"Delete Value"})]}),a?e.jsx("button",{onClick:V,disabled:d==="done",className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏭️ Next Reversal Step"}):e.jsx("button",{onClick:$,className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"🔄 Start 3-Pointer Reversal"}),e.jsx("button",{onClick:W,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:H})]})]})}),e.jsxs("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics & Common Mistakes"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Head vs Tail Insertion"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Head Insertion"})," takes ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"O(1)"})," because you already hold ",e.jsx("code",{className:"font-mono",children:"head"}),". ",e.jsx("strong",{children:"Tail Insertion"})," takes ",e.jsx("code",{className:"text-amber-300 font-mono",children:"O(N)"})," because you must walk until ",e.jsx("code",{className:"font-mono",children:"curr->next == NULL"})," (unless you maintain an extra ",e.jsx("code",{className:"font-mono",children:"tail"})," pointer)."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300",children:["newNode->next = *headRef; // Always connect FIRST",e.jsx("br",{}),"*headRef = newNode;       // Then move head"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Middle Deletion (3-Step Bypass)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Stop ",e.jsx("code",{className:"font-mono",children:"curr"})," one node BEFORE the target. Save ",e.jsx("code",{className:"font-mono",children:"toDelete = curr->next"}),", bridge across it (",e.jsx("code",{className:"font-mono",children:"curr->next = toDelete->next"}),"), then call ",e.jsx("code",{className:"text-rose-300 font-mono",children:"free(toDelete)"}),"."]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300",children:["Node *del = curr->next;",e.jsx("br",{}),"curr->next = del->next;",e.jsx("br",{}),"free(del);"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-400",children:"3️⃣ Why 3 Pointers for Reversal?"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Flipping ",e.jsx("code",{className:"font-mono",children:"curr->next = prev"})," destroys the only bridge to the next node! Storing ",e.jsx("code",{className:"text-purple-300 font-mono",children:"next = curr->next"})," beforehand lets us reverse the whole list in ",e.jsx("strong",{children:"O(N) time"})," and ",e.jsx("strong",{children:"O(1) space"}),"."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Initialize: ",e.jsx("code",{className:"text-slate-200 font-mono",children:"prev = NULL, curr = head"})]}),e.jsxs("li",{children:["Loop until ",e.jsx("code",{className:"text-slate-200 font-mono",children:"curr == NULL"})]}),e.jsxs("li",{children:["Finish: ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"*headRef = prev"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting empty list check:"})," Checking ",e.jsx("code",{className:"font-mono text-rose-300",children:"head->next"})," when ",e.jsx("code",{className:"font-mono",children:"head == NULL"})," crashes immediately."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Walking with ",e.jsx("code",{className:"font-mono",children:"head"})," directly:"]})," Always use a helper ",e.jsx("code",{className:"font-mono",children:"Node *curr = head"})," so you never lose the front of your list."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Unlinking without ",e.jsx("code",{className:"font-mono",children:"free()"}),":"]})," Skipping ",e.jsx("code",{className:"font-mono",children:"free(del)"})," causes a silent memory leak."]})]})]})]})]}),e.jsxs("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementations"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Compare beginner-friendly monolithic code inside ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"main()"})," with production modular functions."]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl",children:[e.jsx("button",{onClick:()=>S("main_only"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${L==="main_only"?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold":"text-slate-400 hover:text-white"}`,children:e.jsx("span",{children:"⭐ All-in-main() (No Functions)"})}),e.jsx("button",{onClick:()=>S("modular"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${L==="modular"?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold":"text-slate-400 hover:text-white"}`,children:e.jsx("span",{children:"🏢 Modular C (With Functions)"})})]})]}),L==="main_only"?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-300 font-bold text-sm",children:[e.jsx("span",{children:"💡"}),e.jsx("h3",{children:"Why Learn Linked Lists Inside main() First?"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Many students struggle with linked lists not because the concept is hard, but because textbooks immediately introduce ",e.jsxs("strong",{children:["double pointers (",e.jsx("code",{className:"text-amber-300 font-mono",children:"Node **headRef"}),")"]})," and auxiliary function call stacks! In the code below, ",e.jsxs("strong",{children:["every operation (creation, linking, traversal, head insertion, middle deletion, and cleanup) is executed sequentially inside a single ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"main()"})," function"]}),". There are no helper functions and zero double pointers—just pure, transparent pointer manipulation."]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[11px] font-mono",children:[e.jsxs("div",{className:"p-2.5 rounded-xl bg-slate-950/80 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold block mb-1",children:"1. Manual Linking"}),e.jsx("span",{className:"text-slate-400",children:"head->next = second; second->next = third; third->next = NULL;"})]}),e.jsxs("div",{className:"p-2.5 rounded-xl bg-slate-950/80 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"2. Direct Head Insert"}),e.jsx("span",{className:"text-slate-400",children:"newNode->next = head; head = newNode; (Zero double pointers!)"})]}),e.jsxs("div",{className:"p-2.5 rounded-xl bg-slate-950/80 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold block mb-1",children:"3. Safe Memory Free"}),e.jsx("span",{className:"text-slate-400",children:"next = temp->next; free(temp); temp = next;"})]})]})]}),e.jsx(A,{code:C,initialCode:C,title:"singly_linked_list_all_in_main_demo.c"})]}):e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-bold text-cyan-300 block",children:"Enterprise Modular Architecture:"}),e.jsxs("p",{className:"leading-relaxed",children:["Once you understand how pointers wire together in ",e.jsx("code",{className:"font-mono text-cyan-300",children:"main()"}),", production C software encapsulates operations into reusable functions. Notice the use of ",e.jsx("code",{className:"font-mono text-amber-300",children:"Node **headRef"})," (pass-by-reference) so that modifications to ",e.jsx("code",{className:"font-mono",children:"head"})," inside ",e.jsx("code",{className:"font-mono",children:"insertHead()"})," persist back in the caller's scope!"]})]}),e.jsx(A,{code:D,initialCode:D,title:"singly_linked_list_demo.c"})]})]}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(K,{questions:Q})}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(z,{content:Z,title:"DSA Topic Note: Singly Linked List — Head/Tail Insertion, Middle Deletion & 3-Pointer Reversal"})}),e.jsx("section",{ref:l,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(Y,{})})]})]})}export{ae as default};
