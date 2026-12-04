import{b as o,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as J}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as ee}from"./FAQTemplate-16IfroqC.js";import{P as te}from"./PlainTextPrint-C6NaUtnE.js";import{E as se}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const ae=[{id:1,question:"Why does a simple integer counter fail to validate mixed bracket strings like '([)]'?",options:["A counter tracks only bracket quantity, not the Last-In First-Out nesting order of different bracket types","Integer counters overflow after 10 characters in C","Counters cannot count square brackets in ASCII","The C compiler forbids using counters inside while loops"],answer:"A counter tracks only bracket quantity, not the Last-In First-Out nesting order of different bracket types",explanation:"In '([)]', both '(' / ')' and '[' / ']' have matching counts of 1 each, yet '[' was opened most recently and must be closed before '('. Only a LIFO stack preserves this nesting order."},{id:2,question:"In the stack-based Valid Parentheses algorithm, what action do we take whenever we read an opening bracket ('(', '[', or '{')?",options:["Push the opening bracket onto the stack as an unfinished scope","Pop the top element from the stack immediately","Ignore it and jump to the next closing bracket","Clear the entire stack and reset top to -1"],answer:"Push the opening bracket onto the stack as an unfinished scope",explanation:"Every opening bracket starts a new scope that must be closed later in reverse order, so we push it onto the stack."},{id:3,question:"When tracing '{[()]}' character by character, what is the maximum number of elements stored on the stack at any single moment?",options:["3","6","1","0"],answer:"3",explanation:"After reading '{', '[', and '(', the stack holds 3 openers: ['{', '[', '(']. Then ')', ']', and '}' pop them one by one down to 0."},{id:4,question:"During verification of '([)]', at which index and character does the algorithm detect an invalid mismatch?",options:["Index 2 (')'), because the stack top is '[' instead of '('","Index 0 ('('), because '(' cannot start an expression","Index 3 (']'), because the stack is already empty","It never detects an error and returns VALID"],answer:"Index 2 (')'), because the stack top is '[' instead of '('",explanation:"At index 0 '(' is pushed, at index 1 '[' is pushed, and at index 2 ')' tries to match the top '[' — which fails immediately."},{id:5,question:"What happens if we read a closing bracket like ')' while the stack is completely empty (for example, the string ')(')?",options:["The string is immediately INVALID because there is no matching opener on the stack","We push ')' onto the stack and wait for a '(' later","We skip ')' and continue scanning the rest of the string","We allocate a larger stack with realloc()"],answer:"The string is immediately INVALID because there is no matching opener on the stack",explanation:"A closer cannot appear before its corresponding opener. Checking isEmpty() before popping prevents stack underflow and immediately reports INVALID."},{id:6,question:"If the input string is '(((' and the loop reaches the null terminator '\\0' without a mismatch inside the loop, why is the string still INVALID?",options:["Because the stack is NOT empty at the end — three unclosed '(' remain on the stack","Because '(' cannot appear three times in a row","Because strlen() returns 0 for '((('","Because odd indices are always ignored in C strings"],answer:"Because the stack is NOT empty at the end — three unclosed '(' remain on the stack",explanation:"Finishing the loop only guarantees no wrong closers were seen. We must also check isStackEmpty(st) at the end to verify no openers were left unclosed."},{id:7,question:'What should verifyParentheses("") return for an empty string in standard bracket verification?',options:["true (VALID), because there are zero unmatched or unclosed brackets","false (INVALID), because the stack was never used","NULL pointer error","Undefined behavior in C"],answer:"true (VALID), because there are zero unmatched or unclosed brackets",explanation:"The loop runs 0 times, no mismatches occur, and isStackEmpty(st) is true — an empty expression is vacuously balanced."},{id:8,question:"In C, why must destroyCharStack(st) be called BEFORE every 'return false' inside the verification loop?",options:["To prevent heap memory leaks when returning early on a bracket mismatch","Because C forbids returning false without calling free() by syntax rule","To erase the input string from read-only memory","Because printf() will not flush unless free() is called first"],answer:"To prevent heap memory leaks when returning early on a bracket mismatch",explanation:"If the function allocates st and st->data with malloc() and returns early on a mismatch without freeing them, those heap blocks remain leaked."},{id:9,question:"What is the worst-case time complexity of Valid Parentheses verification for an expression of length N?",options:["O(N), because each character is pushed and popped at most once","O(N^2), because every closer searches the whole stack linearly","O(log N), because brackets are checked by binary search","O(1), regardless of string length"],answer:"O(N), because each character is pushed and popped at most once",explanation:"Each of the N characters triggers at most one O(1) push or one O(1) pop and comparison, giving O(N) total time."},{id:10,question:"Which input string triggers the worst-case O(N) auxiliary space usage in Valid Parentheses verification?",options:["A string of N consecutive openers like '((((((('","A string of alternating pairs like '()()()()'","A string starting with a closer like ')(()'","An empty string ''"],answer:"A string of N consecutive openers like '((((((('",explanation:"Alternating pairs '()()()' keep stack depth at most 1 (O(1) space), whereas '(((((((' pushes every character onto the stack, requiring O(N) space."},{id:11,question:"If a string contains ONLY bracket characters and its length N is odd (e.g., 5 or 7), what can we conclude immediately?",options:["It must be INVALID, because balanced pairs always come in multiples of 2","It is always VALID if the middle character is '('","It requires O(N^2) stack space to verify","Only '{' brackets can have odd length"],answer:"It must be INVALID, because balanced pairs always come in multiples of 2",explanation:"Every opener needs exactly one matching closer, so a pure-bracket balanced string must have an even length."},{id:12,question:"What does a Stack Frame (activation record) on the C Call Stack typically store for each active function call?",options:["Return address, saved frame/base pointer, function parameters, and local variables","Only the function's source code text in ASCII","Every global variable declared in the entire program","All heap blocks allocated by malloc() across the OS"],answer:"Return address, saved frame/base pointer, function parameters, and local variables",explanation:"Each function invocation pushes its own activation record containing where to return when done, its local variables, and its arguments."},{id:13,question:"In what order are function call frames pushed onto and popped from the C Call Stack?",options:["LIFO (Last-In, First-Out): the most recently called function must finish and return first","FIFO (First-In, First-Out): main() always finishes before its helper functions","Alphabetical order of function names","Random order chosen by the CPU scheduler"],answer:"LIFO (Last-In, First-Out): the most recently called function must finish and return first",explanation:"If main() calls foo() and foo() calls bar(), bar() must complete and pop its frame before control resumes inside foo()."},{id:14,question:"What is the most common programming mistake that triggers a recursive Stack Overflow in C?",options:["Missing or unreachable base case, causing the function to keep pushing frames endlessly","Using printf() inside main()","Freeing a pointer with free(ptr)","Declaring an int variable inside a for loop"],answer:"Missing or unreachable base case, causing the function to keep pushing frames endlessly",explanation:"Without a reachable stopping condition (base case), recursion never begins unwinding and keeps consuming stack frames until the stack limit is breached."},{id:15,question:"What happens at the Operating System level when a C program's Call Stack overflows past its allocated region?",options:["The stack pointer touches the unmapped Guard Page, causing the OS to kill the process with SIGSEGV (Segmentation Fault) or Stack Overflow","The OS silently moves the function frames onto the hard drive and continues normally","The C compiler automatically converts recursion into a while loop at runtime","All local variables become global variables"],answer:"The stack pointer touches the unmapped Guard Page, causing the OS to kill the process with SIGSEGV (Segmentation Fault) or Stack Overflow",explanation:"Operating systems place a protected guard page right after the thread's stack boundary. Writing into it raises a hardware memory fault."},{id:16,question:"Why does declaring `int arr[10000000];` as a local variable inside a C function often crash immediately before any recursion occurs?",options:["A 40 MB local array on the Call Stack exceeds the typical 1 MB to 8 MB default thread stack size","C arrays cannot have more than 100 elements","Local variables are stored inside the CPU instruction cache","The int type is always 64 bytes in C"],answer:"A 40 MB local array on the Call Stack exceeds the typical 1 MB to 8 MB default thread stack size",explanation:"Large buffers belong on the heap via malloc()/calloc(), because the OS thread stack has a relatively small fixed limit (often ~1-2 MB on Windows, ~8 MB on Linux)."},{id:17,question:"In our C Call Stack simulator, why do we model frames inside a bounded `CallStackSim` struct with `maxFrames` instead of calling an infinite recursive function directly?",options:["So we can inspect each frame push, byte count, and exact overflow boundary safely without crashing the process with SIGSEGV","Because C does not allow a function to call itself","Because structs cannot be allocated on the heap","Because recursion only works in Python, not in C"],answer:"So we can inspect each frame push, byte count, and exact overflow boundary safely without crashing the process with SIGSEGV",explanation:"Simulating the call stack in a bounded struct lets students watch frames build up, measure total bytes, and see the overflow guard catch the breach gracefully."},{id:18,question:"When `recurse(3)` runs with a valid base case `if (n <= 0) return;` and pushes `recurse(3)`, `recurse(2)`, `recurse(1)`, `recurse(0)`, in what order are the frames popped?",options:["recurse(0), then recurse(1), then recurse(2), then recurse(3)","recurse(3), then recurse(2), then recurse(1), then recurse(0)","recurse(0) and recurse(3) are popped simultaneously","Frames are never popped once pushed"],answer:"recurse(0), then recurse(1), then recurse(2), then recurse(3)",explanation:"Unwinding strictly reverses the call order (LIFO): the deepest base-case frame returns first, unwinding back to the original caller."},{id:19,question:"In `CharStack`, why do we initialize `st->top = -1` when creating an empty stack?",options:["So the first push increments top to 0 (`st->data[++(st->top)] = ch`), matching 0-based array indexing","Because C arrays start at index -1","Because -1 means the stack is completely full","To force realloc() on the first push"],answer:"So the first push increments top to 0 (`st->data[++(st->top)] = ch`), matching 0-based array indexing",explanation:"With top = -1 meaning empty, pre-incrementing top lands directly at index 0 for the first item, and `top + 1` always equals the current item count."},{id:20,question:"How should non-bracket characters (like spaces, letters, or '+' in `{a + [b * (c - d)]}`) be handled during Valid Parentheses checking?",options:["Skip non-bracket characters and only push/pop when encountering openers or closers","Push every letter and digit onto the stack too","Immediately return false if any space or letter appears","Replace all letters with '(' before scanning"],answer:"Skip non-bracket characters and only push/pop when encountering openers or closers",explanation:"In compilers and expression checkers, operands and operators do not affect bracket pairing, so ignoring non-delimiter characters validates real math/code expressions."},{id:21,question:"If `pushChar` doubles `capacity` with `realloc()` when `top + 1 >= capacity`, what happens if `realloc()` returns `NULL`?",options:["Assigning to a temporary pointer `grown` preserves the original `st->data` pointer so it can still be freed safely without leaking","The original `st->data` pointer is automatically freed by C","Assigning `st->data = realloc(st->data, ...)` directly never causes leaks","The stack continues writing past the end of capacity safely"],answer:"Assigning to a temporary pointer `grown` preserves the original `st->data` pointer so it can still be freed safely without leaking",explanation:"If realloc() fails, it returns NULL WITHOUT freeing the old block. Saving to `grown` first prevents overwriting and losing the only pointer to `st->data`."},{id:22,question:"Which of the following bracket strings is VALID?",options:["'{[()()]}'","'[(])'","'{{}[}'","'][()'"],answer:"'{[()()]}'",explanation:"In '{[()()]}', each '(' closes with ')' inside '[...]', which closes with ']' inside '{...}', leaving the stack empty at the end."},{id:23,question:"If each stack frame takes 48 bytes and a simulated stack has a 240-byte limit (5 frames), what happens on the 6th recursive call?",options:["Stack Overflow occurs because pushing a 6th frame would require 288 bytes, exceeding the 240-byte limit","The 6th frame overwrites main() and succeeds","The frame size shrinks to 8 bytes automatically","The 5th frame is silently deleted to make room"],answer:"Stack Overflow occurs because pushing a 6th frame would require 288 bytes, exceeding the 240-byte limit",explanation:"5 frames x 48 bytes = 240 bytes (100% full). Attempting a 6th push hits the boundary (`sp + 1 >= maxFrames`) and triggers Stack Overflow."},{id:24,question:"How can a developer eliminate Call Stack Overflow risk when converting a deep linear recursion (like DFS on a 1,000,000-node linked list) in C?",options:["Rewrite the recursion as an iterative loop using an explicit heap-allocated stack (`malloc`)","Pass more parameters to the recursive function","Declare a larger array inside the recursive function","Remove the base case so the function runs faster"],answer:"Rewrite the recursion as an iterative loop using an explicit heap-allocated stack (`malloc`)",explanation:"The heap can grow to gigabytes of available RAM, whereas the OS call stack is typically capped at a few megabytes. Explicit heap stacks prevent stack overflow on deep inputs."},{id:25,question:"Why does `matchesPair('(', ']')` return false even though both are brackets?",options:["Parentheses '(' must close with ')', whereas ']' only closes square brackets '['","ASCII value of '(' is smaller than ']'","Square brackets have higher precedence than parentheses in C","The stack only allows one bracket type per program"],answer:"Parentheses '(' must close with ')', whereas ']' only closes square brackets '['",explanation:"Bracket verification enforces both LIFO order and exact delimiter type matching: `()` , `[]` , and `{}`."}],re=`================================================================================\r
CODER & ACCOTAX (BARRACKPORE LAB) - DSA IN C STUDY NOTE\r
Module  : 001_003 - Stacks, Queues & Priority Buffers\r
Topic 5 : Valid Parentheses Verification & Call Stack Overflow Simulation in C\r
Mentor  : Sukanta Hui\r
================================================================================\r
\r
1. MENTAL MODEL: WHY A STACK SOLVES NESTED BRACKETS\r
--------------------------------------------------------------------------------\r
Imagine placing Russian nesting dolls inside one another, or stacking clean\r
plates on a kitchen counter:\r
- The LAST box you open MUST be the FIRST box you close.\r
- When you see an OPENER  '(', '[', '{'  --> You have an UNFINISHED promise.\r
                                             PUSH it onto the stack.\r
- When you see a  CLOSER  ')', ']', '}'  --> It MUST close the MOST RECENT\r
                                             unfinished opener (at stack top).\r
                                             POP and compare!\r
\r
Why can't we just count '(' and ')' with a single integer counter?\r
- A counter works ONLY for one bracket type: "(((" vs "()()".\r
- A counter FAILS for mixed brackets like "([)]":\r
    Count of '(' == 1 and ')' == 1, count of '[' == 1 and ']' == 1,\r
    YET "([)]" is INVALID because '[' was opened AFTER '(' and MUST close FIRST!\r
- A Stack preserves the exact LIFO (Last-In, First-Out) order of open scopes.\r
\r
\r
2. STEP-BY-STEP TRACE OF CLASSIC TEST CASES\r
--------------------------------------------------------------------------------\r
Case A: "{[()]}"  (VALID)\r
  Index 0 '{' : Opener -> PUSH '{'   | Stack: ['{']\r
  Index 1 '[' : Opener -> PUSH '['   | Stack: ['{', '[']\r
  Index 2 '(' : Opener -> PUSH '('   | Stack: ['{', '[', '(']\r
  Index 3 ')' : Closer -> POP '('    | '(' matches ')' -> OK! Stack: ['{', '[']\r
  Index 4 ']' : Closer -> POP '['    | '[' matches ']' -> OK! Stack: ['{']\r
  Index 5 '}' : Closer -> POP '{'    | '{' matches '}' -> OK! Stack: []\r
  End of string: Stack is EMPTY -> VALID!\r
\r
Case B: "([)]"    (INVALID - Type/Order Mismatch)\r
  Index 0 '(' : Opener -> PUSH '('   | Stack: ['(']\r
  Index 1 '[' : Opener -> PUSH '['   | Stack: ['(', '[']\r
  Index 2 ')' : Closer -> POP '['    | Expected ']', got ')' -> MISMATCH!\r
  Verdict: INVALID immediately at index 2.\r
\r
Case C: "((("     (INVALID - Unclosed Openers Left Over)\r
  Index 0 '(' : Opener -> PUSH '('   | Stack: ['(']\r
  Index 1 '(' : Opener -> PUSH '('   | Stack: ['(', '(']\r
  Index 2 '(' : Opener -> PUSH '('   | Stack: ['(', '(', '(']\r
  End of string: Stack is NOT empty (3 unclosed openers left!) -> INVALID!\r
\r
Case D: ")("      (INVALID - Closer on Empty Stack)\r
  Index 0 ')' : Closer -> Stack is EMPTY! Nothing to match -> INVALID!\r
  (Beginner trap: calling pop() without checking isEmpty() causes underflow.)\r
\r
\r
3. CORE C IMPLEMENTATION STEPS (HEAP-BACKED STACK)\r
--------------------------------------------------------------------------------\r
Step 1: Define a CharStack struct:\r
    typedef struct {\r
        char *data;\r
        int top;        // -1 when empty\r
        int capacity;\r
    } CharStack;\r
\r
Step 2: Loop over every character ch in expr[0 .. len-1]:\r
    - If ch is '(', '[', or '{':\r
          pushChar(st, ch);\r
    - Else if ch is ')', ']', or '}':\r
          if (isStackEmpty(st)) { destroyCharStack(st); return false; }\r
          popChar(st, &topCh);\r
          if (!matchesPair(topCh, ch)) { destroyCharStack(st); return false; }\r
    - (Non-bracket characters like spaces, digits, or '+' can be skipped.)\r
\r
Step 3: After the loop finishes at '\\0':\r
    bool valid = isStackEmpty(st);\r
    destroyCharStack(st);   // ALWAYS free heap memory on every exit path!\r
    return valid;\r
\r
\r
4. PART 2: THE C CALL STACK & STACK OVERFLOW SIMULATION\r
--------------------------------------------------------------------------------\r
Every C program uses an OS-managed LIFO stack in RAM called the CALL STACK.\r
Each time a function is called (including recursive calls), a STACK FRAME\r
(activation record) is pushed onto the Call Stack:\r
\r
    +-------------------------------------------+  <-- High Memory Address\r
    | main() frame                              |\r
    +-------------------------------------------+\r
    | recurse(3) : arg=3, ret_addr, local vars  |\r
    +-------------------------------------------+\r
    | recurse(2) : arg=2, ret_addr, local vars  |\r
    +-------------------------------------------+\r
    | recurse(1) : arg=1, ret_addr, local vars  |  <-- Stack grows downward\r
    +-------------------------------------------+      (RSP / ESP register)\r
    | [OS GUARD PAGE - Unmapped / Protected]    |  <-- Crossing here = SIGSEGV!\r
    +-------------------------------------------+\r
\r
Why does Stack Overflow happen in C?\r
1) Missing or unreachable Base Case in recursion:\r
       void bad(int n) { bad(n - 1); } // Never stops pushing frames!\r
2) Extremely deep valid recursion (e.g., n = 1,000,000 on an 8 MB Linux stack\r
   or ~1-2 MB default Windows MinGW stack).\r
3) Allocating giant local arrays on the stack instead of the heap:\r
       int huge[10000000]; // ~40 MB exceeds default stack limit immediately!\r
\r
How does our C Simulation avoid crashing while demonstrating Overflow?\r
- We model each activation record as a \`CallFrame\` struct inside a bounded\r
  buffer (\`maxFrames\`).\r
- When \`sp + 1 >= maxFrames\`, \`pushFrame()\` catches the boundary violation,\r
  prints the exact frame count and byte total, and stops cleanly before\r
  triggering a real OS segmentation fault (SIGSEGV).\r
\r
\r
5. BEGINNER TRAPS & CORNER CASES CHECKLIST\r
--------------------------------------------------------------------------------\r
[x] Empty string ""               -> Technically VALID (0 unclosed openers).\r
[x] Odd length string (pure brk)  -> Always INVALID if only brackets exist.\r
[x] Closer first, e.g. "]()"      -> Must check isEmpty() BEFORE pop()/peek().\r
[x] Memory leak on early return   -> Always call free()/destroyCharStack()\r
                                     before returning false inside the loop!\r
[x] Tail-call vs non-tail         -> Without -O2 optimization or tail call,\r
                                     each recursive step still consumes a frame.\r
\r
\r
6. COMPLEXITY SUMMARY\r
--------------------------------------------------------------------------------\r
Operation / Algorithm               | Time Complexity | Space Complexity\r
------------------------------------+-----------------+-------------------------\r
Valid Parentheses (length N)        | O(N)            | O(N) worst case ("(((")\r
Push / Pop / Peek on CharStack      | O(1) amortized  | O(1) per element\r
Recursive Call Depth D              | O(D)            | O(D * frame_size) stack\r
Iterative Loop Replacement          | O(D)            | O(1) stack space\r
================================================================================\r
`,z=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 5: Example & Discussion: Valid Parentheses Verification\r
 *          and Call Stack Overflow Simulation in C\r
 * Module: Stacks, Queues & Priority Buffers (001_003)\r
 * ============================================================================\r
 */\r
\r
#include <stdbool.h>\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
/* ----------------------------------------------------------------------------\r
 * PART 1: Heap-Backed Character Stack for Valid Parentheses Verification\r
 * ---------------------------------------------------------------------------- */\r
\r
typedef struct {\r
    char *data;\r
    int top;\r
    int capacity;\r
} CharStack;\r
\r
CharStack *createCharStack(int capacity) {\r
    if (capacity <= 0) {\r
        return NULL;\r
    }\r
    CharStack *st = (CharStack *)malloc(sizeof(CharStack));\r
    if (st == NULL) {\r
        return NULL;\r
    }\r
    st->data = (char *)malloc((size_t)capacity * sizeof(char));\r
    if (st->data == NULL) {\r
        free(st);\r
        return NULL;\r
    }\r
    st->top = -1;\r
    st->capacity = capacity;\r
    return st;\r
}\r
\r
void destroyCharStack(CharStack *st) {\r
    if (st == NULL) {\r
        return;\r
    }\r
    free(st->data);\r
    free(st);\r
}\r
\r
bool isStackEmpty(const CharStack *st) {\r
    return st->top == -1;\r
}\r
\r
bool pushChar(CharStack *st, char ch) {\r
    if (st->top + 1 >= st->capacity) {\r
        int newCap = st->capacity * 2;\r
        char *grown = (char *)realloc(st->data, (size_t)newCap * sizeof(char));\r
        if (grown == NULL) {\r
            return false;\r
        }\r
        st->data = grown;\r
        st->capacity = newCap;\r
    }\r
    st->data[++(st->top)] = ch;\r
    return true;\r
}\r
\r
bool popChar(CharStack *st, char *out) {\r
    if (isStackEmpty(st)) {\r
        return false;\r
    }\r
    *out = st->data[(st->top)--];\r
    return true;\r
}\r
\r
bool isOpener(char ch) {\r
    return ch == '(' || ch == '[' || ch == '{';\r
}\r
\r
bool isCloser(char ch) {\r
    return ch == ')' || ch == ']' || ch == '}';\r
}\r
\r
bool matchesPair(char openCh, char closeCh) {\r
    return (openCh == '(' && closeCh == ')') ||\r
           (openCh == '[' && closeCh == ']') ||\r
           (openCh == '{' && closeCh == '}');\r
}\r
\r
void printStackContents(const CharStack *st) {\r
    printf("[");\r
    for (int i = 0; i <= st->top; i++) {\r
        printf("'%c'%s", st->data[i], (i < st->top) ? ", " : "");\r
    }\r
    printf("]");\r
}\r
\r
bool verifyParentheses(const char *expr, bool traceSteps) {\r
    int len = (int)strlen(expr);\r
    int initialCap = (len > 4) ? len : 4;\r
    CharStack *st = createCharStack(initialCap);\r
    if (st == NULL) {\r
        fprintf(stderr, "Memory allocation failed for CharStack.\\n");\r
        return false;\r
    }\r
\r
    if (traceSteps) {\r
        printf("\\n--- Tracing Expression: \\"%s\\" ---\\n", expr);\r
    }\r
\r
    for (int i = 0; i < len; i++) {\r
        char ch = expr[i];\r
\r
        if (isOpener(ch)) {\r
            if (!pushChar(st, ch)) {\r
                destroyCharStack(st);\r
                return false;\r
            }\r
            if (traceSteps) {\r
                printf("  idx %2d '%c' -> PUSH opener   | Stack: ", i, ch);\r
                printStackContents(st);\r
                printf("\\n");\r
            }\r
        } else if (isCloser(ch)) {\r
            char topCh = '\\0';\r
            if (!popChar(st, &topCh)) {\r
                if (traceSteps) {\r
                    printf("  idx %2d '%c' -> FAIL: Closer found when stack is EMPTY!\\n", i, ch);\r
                }\r
                destroyCharStack(st);\r
                return false;\r
            }\r
            if (!matchesPair(topCh, ch)) {\r
                if (traceSteps) {\r
                    printf("  idx %2d '%c' -> FAIL: Expected closer for '%c', got '%c'!\\n",\r
                           i, ch, topCh, ch);\r
                }\r
                destroyCharStack(st);\r
                return false;\r
            }\r
            if (traceSteps) {\r
                printf("  idx %2d '%c' -> POP '%c' match | Stack: ", i, ch, topCh);\r
                printStackContents(st);\r
                printf("\\n");\r
            }\r
        }\r
    }\r
\r
    bool valid = isStackEmpty(st);\r
    if (traceSteps) {\r
        if (valid) {\r
            printf("  END     -> VALID: Stack is empty; every opener matched in LIFO order.\\n");\r
        } else {\r
            printf("  END     -> FAIL: %d unclosed opener(s) left on stack: ", st->top + 1);\r
            printStackContents(st);\r
            printf("\\n");\r
        }\r
    }\r
\r
    destroyCharStack(st);\r
    return valid;\r
}\r
\r
/* ----------------------------------------------------------------------------\r
 * PART 2: Safe Call Stack Frame & Overflow Simulation in C\r
 * ---------------------------------------------------------------------------- */\r
\r
typedef struct {\r
    char funcName[32];\r
    int argValue;\r
    int frameBytes;\r
    int depth;\r
} CallFrame;\r
\r
typedef struct {\r
    CallFrame *frames;\r
    int sp;          /* Stack pointer: index of top active frame, -1 if empty */\r
    int maxFrames;   /* Simulated OS call stack limit (guard page boundary) */\r
    int totalBytesUsed;\r
} CallStackSim;\r
\r
CallStackSim *createCallStackSim(int maxFrames) {\r
    CallStackSim *sim = (CallStackSim *)malloc(sizeof(CallStackSim));\r
    if (sim == NULL) {\r
        return NULL;\r
    }\r
    sim->frames = (CallFrame *)malloc((size_t)maxFrames * sizeof(CallFrame));\r
    if (sim->frames == NULL) {\r
        free(sim);\r
        return NULL;\r
    }\r
    sim->sp = -1;\r
    sim->maxFrames = maxFrames;\r
    sim->totalBytesUsed = 0;\r
    return sim;\r
}\r
\r
void destroyCallStackSim(CallStackSim *sim) {\r
    if (sim == NULL) {\r
        return;\r
    }\r
    free(sim->frames);\r
    free(sim);\r
}\r
\r
bool pushFrame(CallStackSim *sim, const char *name, int argVal, int frameBytes) {\r
    if (sim->sp + 1 >= sim->maxFrames) {\r
        printf("  [STACK OVERFLOW] Cannot push %s(%d): reached limit (%d frames, %d bytes)!\\n",\r
               name, argVal, sim->maxFrames, sim->totalBytesUsed);\r
        printf("  [OS BEHAVIOR] In real C, RSP crosses the guard page -> SIGSEGV crash.\\n");\r
        return false;\r
    }\r
    sim->sp++;\r
    snprintf(sim->frames[sim->sp].funcName, sizeof(sim->frames[sim->sp].funcName), "%s", name);\r
    sim->frames[sim->sp].argValue = argVal;\r
    sim->frames[sim->sp].frameBytes = frameBytes;\r
    sim->frames[sim->sp].depth = sim->sp + 1;\r
    sim->totalBytesUsed += frameBytes;\r
\r
    printf("  PUSH Frame #%d: %s(%d) | +%dB (Total: %dB)\\n",\r
           sim->frames[sim->sp].depth, name, argVal, frameBytes, sim->totalBytesUsed);\r
    return true;\r
}\r
\r
void popFrame(CallStackSim *sim) {\r
    if (sim->sp < 0) {\r
        return;\r
    }\r
    CallFrame f = sim->frames[sim->sp];\r
    sim->totalBytesUsed -= f.frameBytes;\r
    sim->sp--;\r
    printf("  POP  Frame #%d: %s(%d) returned | -%dB (Total: %dB)\\n",\r
           f.depth, f.funcName, f.argValue, f.frameBytes, sim->totalBytesUsed);\r
}\r
\r
void simulateRecursiveRun(int startN, int maxFrames, bool hasBaseCase) {\r
    CallStackSim *sim = createCallStackSim(maxFrames);\r
    if (sim == NULL) {\r
        fprintf(stderr, "Memory allocation failed for CallStackSim.\\n");\r
        return;\r
    }\r
\r
    printf("\\n=== Call Stack Simulation (startN=%d, maxFrames=%d, baseCase=%s) ===\\n",\r
           startN, maxFrames, hasBaseCase ? "ON" : "MISSING");\r
\r
    int currentN = startN;\r
    const int frameSizeBytes = 48; /* Simulated return addr + saved RBP + local vars */\r
\r
    while (true) {\r
        if (!pushFrame(sim, "recurse", currentN, frameSizeBytes)) {\r
            break;\r
        }\r
        if (hasBaseCase && currentN <= 0) {\r
            printf("  [BASE CASE HIT] recurse(0) stops calling itself and begins unwinding!\\n");\r
            break;\r
        }\r
        currentN--;\r
    }\r
\r
    if (hasBaseCase && sim->sp >= 0) {\r
        while (sim->sp >= 0) {\r
            popFrame(sim);\r
        }\r
        printf("  [CLEAN EXIT] All stack frames unwound safely. Total bytes left: %dB\\n",\r
               sim->totalBytesUsed);\r
    } else {\r
        printf("  [CRASH SUMMARY] %d leaked/active frames froze at overflow boundary.\\n",\r
               sim->sp + 1);\r
    }\r
\r
    destroyCallStackSim(sim);\r
}\r
\r
int main(void) {\r
    printf("=================================================================\\n");\r
    printf("   CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C           \\n");\r
    printf("   Topic 5: Valid Parentheses & Call Stack Overflow Simulation   \\n");\r
    printf("   Mentor: Sukanta Hui | Barrackpore Lab                         \\n");\r
    printf("=================================================================\\n");\r
\r
    const char *tests[] = {\r
        "{[()]}",\r
        "([)]",\r
        "(((",\r
        ")(",\r
        "{a + [b * (c - d)]}",\r
        ""\r
    };\r
    int numTests = (int)(sizeof(tests) / sizeof(tests[0]));\r
\r
    for (int i = 0; i < numTests; i++) {\r
        bool ok = verifyParentheses(tests[i], true);\r
        printf("Result for \\"%s\\": %s\\n", tests[i], ok ? "VALID" : "INVALID");\r
    }\r
\r
    /* Safe recursion: 4 frames fit comfortably in a 5-frame simulated stack */\r
    simulateRecursiveRun(3, 5, true);\r
\r
    /* Missing base case: simulates infinite recursion hitting the stack guard */\r
    simulateRecursiveRun(3, 5, false);\r
\r
    return 0;\r
}\r
`,ne=[{label:"{[()]}",value:"{[()]}",tag:"Valid Nested"},{label:"([)]",value:"([)]",tag:"Order Mismatch"},{label:"(((",value:"(((",tag:"Unclosed Openers"},{label:")(",value:")(",tag:"Empty Stack Closer"},{label:"{[]}()",value:"{[]}()",tag:"Mixed Valid"}],oe=new Set(["(","[","{"]),ie=new Set([")","]","}"]),Y={"(":")","[":"]","{":"}"},le={")":"(","]":"[","}":"{"};function fe(){const P=o.useRef([]),[c,K]=o.useState("{[()]}"),[R,M]=o.useState("{[()]}"),[a,O]=o.useState(0),[h,L]=o.useState([]),[r,x]=o.useState("ready"),[D,N]=o.useState([]),[j,u]=o.useState(null),[_,f]=o.useState("Ready: Click 'Next Character' to push openers onto the stack and pop/match closers!"),[$,g]=o.useState(!1),[v,X]=o.useState(3),[d,Q]=o.useState(5),[b,V]=o.useState(!0),[l,T]=o.useState([]),[n,w]=o.useState("idle"),[C,U]=o.useState(3),[Z,y]=o.useState("Call Stack ready (limit: 5 frames, 48B per frame). Click 'Step Call Stack' to watch frames push and unwind!"),[H,k]=o.useState(!1),m=48;o.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.08});return P.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]);const p=t=>{t&&!P.current.includes(t)&&P.current.push(t)},B=t=>{const s=t.trim();g(!1),K(s),M(s),O(0),L([]),N([]),u(null),x("ready"),f(s.length===0?"Loaded empty string ''. Step once to verify why an empty string is vacuously VALID!":`Loaded "${s}" (${s.length} chars). Click 'Next Character' to start scanning left-to-right.`)},G=()=>{if(r==="valid"||r==="invalid"){g(!1);return}if(a>=c.length){h.length===0?(x("valid"),u(null),f("END OF STRING: Stack is empty (top == -1). Every opener matched in LIFO order → VALID!")):(x("invalid"),u(null),f(`END OF STRING FAIL: Reached '\\0', but ${h.length} unclosed opener(s) [${h.map(s=>`'${s.ch}'`).join(", ")}] remain on the stack → INVALID!`)),g(!1);return}const t=c[a];if(oe.has(t)){const s=[...h,{id:`${a}-${t}`,ch:t,srcIdx:a}];L(s),N(i=>[...i,`idx ${a} '${t}' → PUSH opener (stack size = ${s.length})`]),u(null),O(a+1),x("stepping"),f(`Index ${a} '${t}': Opener detected → PUSH '${t}' onto stack. Expecting '${Y[t]}' later.`);return}if(ie.has(t)){if(h.length===0){N(S=>[...S,`idx ${a} '${t}' → FAIL: Stack is EMPTY!`]),u({open:"EMPTY",close:t,ok:!1}),x("invalid"),g(!1),f(`MISMATCH at index ${a} ('${t}'): Closer found while stack is EMPTY! No '${le[t]}' was ever opened before it → INVALID!`);return}const s=h[h.length-1],i=Y[s.ch];if(i!==t){N(S=>[...S,`idx ${a} '${t}' → FAIL: Top is '${s.ch}', expected '${i}'`]),u({open:s.ch,close:t,ok:!1}),x("invalid"),g(!1),f(`MISMATCH at index ${a} ('${t}'): Top of stack is '${s.ch}' (from index ${s.srcIdx}), which requires '${i}', NOT '${t}' → INVALID!`);return}const E=h.slice(0,-1);L(E),N(S=>[...S,`idx ${a} '${t}' → POP '${s.ch}' (matched!)`]),u({open:s.ch,close:t,ok:!0}),O(a+1),x("stepping"),f(`Index ${a} '${t}': Matches stack top '${s.ch}'! POPPED '${s.ch}' cleanly.`);return}N(s=>[...s,`idx ${a} '${t}' → SKIP non-bracket character`]),u(null),O(a+1),x("stepping"),f(`Index ${a} '${t}': Not a bracket delimiter → skipped without touching the stack.`)};o.useEffect(()=>{if(!$)return;if(r==="valid"||r==="invalid"){g(!1);return}const t=setTimeout(()=>{G()},750);return()=>clearTimeout(t)});const I=(t=v,s=d,i=b)=>{k(!1),T([]),w("idle"),U(t),y(`Reset: recurse(${t}) ready | Stack Limit = ${s} frames (${s*m}B) | Base Case = ${i?"ON (stops at n <= 0)":"MISSING (infinite)"}.`)},q=()=>{if(n==="done"||n==="overflow"){k(!1);return}if(n==="idle"||n==="pushing"){if(l.length>=d){w("overflow"),k(!1),y(`STACK OVERFLOW! Attempted to push recurse(${C}), but all ${d} frames (${d*m}B) are full. In real C, RSP hits the OS Guard Page → SIGSEGV!`);return}const t={id:`${l.length}-${C}`,funcName:"recurse",arg:C,bytes:m},s=[...l,t];T(s),b&&C<=0?(w("unwinding"),y(`PUSH Frame #${s.length}: recurse(0) hits BASE CASE (n <= 0)! Stopping deeper calls — next step begins LIFO unwinding.`)):(w("pushing"),U(C-1),y(`PUSH Frame #${s.length}: recurse(${t.arg}) allocated ${m}B (Total: ${s.length*m}B / ${d*m}B). Calling recurse(${t.arg-1})...`));return}if(n==="unwinding"){if(l.length===0){w("done"),k(!1),y("CLEAN RETURN: All frames unwound back to main(). Zero leaked stack bytes!");return}const t=l[l.length-1],s=l.slice(0,-1);T(s),s.length===0?(w("done"),k(!1),y(`POP Frame #1: recurse(${t.arg}) returned → Stack empty (0B). Execution safely resumes in main()!`)):y(`POP Frame #${l.length}: recurse(${t.arg}) returned → Freed ${m}B (Remaining: ${s.length*m}B).`)}};o.useEffect(()=>{if(!H)return;if(n==="done"||n==="overflow"){k(!1);return}const t=setTimeout(()=>{q()},750);return()=>clearTimeout(t)});const W=l.length*m,F=d*m,A=Math.min(100,Math.round(l.length/d*100));return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 5"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Valid Parentheses Verification & Call Stack Overflow Simulation in C"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"See why LIFO stacks power compiler syntax checkers and how C's own hardware Call Stack behaves when recursion unwinds cleanly vs when it crashes into a Stack Overflow."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🪆"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Russian Nesting Dolls & Cafeteria Trays"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Last Opened, First Closed"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine opening a large wooden box ",e.jsx("code",{className:"text-amber-300 font-mono",children:"{"}),", then a medium box ",e.jsx("code",{className:"text-sky-300 font-mono",children:"["}),", then a tiny box ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"("})," inside. You cannot snap the big outer lid shut until the tiny inner box ",e.jsx("code",{className:"text-emerald-300 font-mono",children:")"})," is closed first!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-sky-400 font-bold",children:["2. Why a Counter Fails on ",'"([)]"']}),e.jsxs("p",{className:"leading-relaxed",children:["In ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"([)]"'}),", there is one ",e.jsx("code",{className:"font-mono",children:"("}),", one ",e.jsx("code",{className:"font-mono",children:")"}),", one ",e.jsx("code",{className:"font-mono",children:"["}),", and one ",e.jsx("code",{className:"font-mono",children:"]"}),". Counts are equal—yet it is invalid! A stack remembers ",e.jsx("em",{children:"which"})," opener came most recently."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. C's Own Call Stack"}),e.jsxs("p",{className:"leading-relaxed",children:["Every time a C function calls another (or itself), the CPU pushes a ",e.jsx("strong",{children:"Stack Frame"})," onto a fixed-size memory zone. Without a reachable base case, frames slam into the OS Guard Page and crash with ",e.jsx("code",{className:"text-rose-300 font-mono",children:"SIGSEGV"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, for checking brackets, why don't we just keep three counters: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"round"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"square"}),", and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"curly"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Great question, Swadeep! Test your three-counter idea on ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"([)]"'}),". Both counters end at zero, right? Yet in C or math, closing ",e.jsx("code",{className:"font-mono",children:")"})," before closing the inner ",e.jsx("code",{className:"font-mono",children:"["})," is a syntax error. Only a LIFO stack catches that order!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And what about ",e.jsx("code",{className:"text-rose-300 font-mono",children:'")("'})," or ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"((("'}),"? In ",e.jsx("code",{className:"font-mono",children:'")("'}),", we hit a closer while the stack is empty. In ",e.jsx("code",{className:"font-mono",children:'"((("'}),", the loop finishes cleanly, so we must check ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"isEmpty()"})," at the very end!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Wait—isn't that exactly how C tracks nested function calls too? If ",e.jsx("code",{className:"font-mono",children:"main()"})," opens ",e.jsx("code",{className:"font-mono",children:"f1()"})," and ",e.jsx("code",{className:"font-mono",children:"f1()"})," opens ",e.jsx("code",{className:"font-mono",children:"f2()"}),", ",e.jsx("code",{className:"font-mono",children:"f2()"})," must finish and pop before ",e.jsx("code",{className:"font-mono",children:"f1()"}),"!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“Exactly! And if ",e.jsx("code",{className:"font-mono",children:"recurse()"})," keeps pushing frames without hitting a base case, it overflows the thread stack. That's why our C demo models a bounded ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"CallStackSim"})," struct—to watch the overflow happen safely without crashing the lab PC!”"]})]})]})]})]})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧩"})," Interactive Bracket Matcher Stepper"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Pick a preset like ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"{[()]}"'}),", ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"([)]"'}),", or ",e.jsx("code",{className:"text-amber-300 font-mono",children:'"((("'})," (or type your own) and step character-by-character!"]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Index: ",e.jsxs("strong",{className:"text-white",children:[Math.min(a,c.length)," / ",c.length]})]}),e.jsx("span",{className:`px-3 py-1.5 rounded-lg border font-bold ${r==="valid"?"bg-emerald-950/80 border-emerald-500 text-emerald-300":r==="invalid"?"bg-rose-950/80 border-rose-500 text-rose-300":"bg-slate-950 border-slate-800 text-sky-300"}`,children:r==="valid"?"VALID ✓":r==="invalid"?"INVALID ✗":r==="stepping"?"SCANNING...":"READY"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Presets:"}),ne.map(t=>e.jsxs("button",{onClick:()=>B(t.value),className:`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${c===t.value?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[e.jsx("span",{children:t.label}),e.jsxs("span",{className:"ml-1.5 text-[10px] text-slate-400",children:["(",t.tag,")"]})]},t.value))]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"text",value:R,onChange:t=>M(t.target.value),placeholder:"Type expression e.g. {[a+(b)]}",maxLength:24,className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-60"}),e.jsx("button",{onClick:()=>B(R),className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs sm:text-sm transition",children:"Load String"}),e.jsx("button",{onClick:G,disabled:r==="valid"||r==="invalid",className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏭️ Next Character"}),e.jsx("button",{onClick:()=>g(t=>!t),disabled:r==="valid"||r==="invalid",className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:$?"⏸ Pause":"▶ Auto-Step"}),e.jsx("button",{onClick:()=>B(c),className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-5",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-slate-400",children:"Input String Tape (Left → Right)"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-500",children:a>=c.length?"At '\\0' (End)":`Next char: '${c[a]}'`})]}),c.length===0?e.jsx("div",{className:"py-6 text-center text-xs font-mono text-slate-400 border border-dashed border-slate-800 rounded-xl",children:`"" (Empty string — 0 characters, immediately hits '\\0')`}):e.jsxs("div",{className:"flex flex-wrap items-start gap-2",children:[c.split("").map((t,s)=>{const i=s===a&&r!=="valid"&&r!=="invalid",E=r==="invalid"&&s===a,S=s<a;return e.jsxs("div",{className:"flex flex-col items-center gap-1",children:[e.jsx("span",{className:"text-[10px] font-mono text-slate-500",children:s}),e.jsx("div",{className:`w-10 h-11 rounded-xl border flex items-center justify-center font-mono text-lg font-bold transition-all duration-300 ${E?"bg-rose-950/80 border-rose-400 text-rose-200 scale-110 shadow-lg shadow-rose-950/80":i?"bg-cyan-950/80 border-cyan-400 text-cyan-200 scale-110 shadow-lg shadow-cyan-950/80":S?"bg-emerald-950/30 border-emerald-700/60 text-emerald-300":"bg-slate-900 border-slate-700 text-slate-300"}`,children:t}),e.jsx("span",{className:"h-4 text-[10px] font-mono font-bold",children:E?e.jsx("span",{className:"text-rose-400",children:"✗ ERR"}):i?e.jsx("span",{className:"text-cyan-400",children:"▲ ptr"}):null})]},`${s}-${t}`)}),e.jsxs("div",{className:"flex flex-col items-center gap-1",children:[e.jsx("span",{className:"text-[10px] font-mono text-slate-600",children:c.length}),e.jsx("div",{className:`w-10 h-11 rounded-xl border flex items-center justify-center font-mono text-xs font-bold ${a>=c.length?r==="valid"?"bg-emerald-950/70 border-emerald-400 text-emerald-200":r==="invalid"?"bg-rose-950/70 border-rose-400 text-rose-200":"bg-amber-950/60 border-amber-400 text-amber-200":"bg-slate-900/60 border-slate-800 text-slate-500"}`,children:"\\0"}),e.jsx("span",{className:"h-4 text-[10px] font-mono font-bold text-amber-400",children:a>=c.length&&r==="stepping"?"▲ end":""})]})]}),j&&e.jsxs("div",{className:`p-3 rounded-xl border font-mono text-xs flex items-center justify-between ${j.ok?"bg-emerald-950/40 border-emerald-500/40 text-emerald-300":"bg-rose-950/50 border-rose-500/50 text-rose-300"}`,children:[e.jsxs("span",{children:["Popped Top: ",e.jsx("strong",{children:j.open}),"  vs  Current Closer:"," ",e.jsxs("strong",{children:["'",j.close,"'"]})]}),e.jsx("span",{className:"font-bold",children:j.ok?"MATCHED ✓":"MISMATCH ✗"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase tracking-wider",children:"Step-by-Step Trace Log"}),e.jsx("div",{className:"max-h-36 overflow-y-auto bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-1 font-mono text-xs",children:D.length===0?e.jsx("div",{className:"text-slate-500",children:"No steps executed yet..."}):D.map((t,s)=>e.jsx("div",{className:t.includes("FAIL")?"text-rose-300":t.includes("matched")?"text-emerald-300":"text-cyan-200",children:t},s))})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-slate-400",children:"CharStack (LIFO Buffer)"}),e.jsxs("span",{className:"text-xs font-mono text-amber-300",children:["top = ",h.length-1]})]}),e.jsx("div",{className:"flex-1 min-h-[200px] flex flex-col-reverse justify-start gap-2 p-4 rounded-xl bg-slate-900/70 border-2 border-dashed border-slate-700/80",children:h.length===0?e.jsx("div",{className:"my-auto text-center font-mono text-xs text-slate-500",children:"[ STACK EMPTY · top == -1 ]"}):h.map((t,s)=>{const i=s===h.length-1;return e.jsxs("div",{className:`flex items-center justify-between px-4 py-2.5 rounded-xl border font-mono transition-all duration-300 ${i?"bg-cyan-950/70 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-950/70":"bg-slate-950 border-slate-700 text-slate-300"}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-[10px] text-slate-500",children:["slot[",s,"]"]}),e.jsxs("span",{className:"text-lg font-bold",children:["'",t.ch,"'"]}),e.jsxs("span",{className:"text-[11px] text-slate-400",children:["(from idx ",t.srcIdx,")"]})]}),i&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-bold",children:"← TOP"})]},t.id)})}),e.jsxs("div",{className:"text-[11px] font-mono text-slate-400 flex items-center justify-between",children:[e.jsx("span",{children:"Push on: ( [ {"}),e.jsx("span",{children:"Pop & match on: ) ] }"})]})]})]}),e.jsxs("div",{className:`rounded-xl p-3.5 font-mono text-xs flex items-start gap-2.5 border ${r==="valid"?"bg-emerald-950/40 border-emerald-500/40 text-emerald-200":r==="invalid"?"bg-rose-950/40 border-rose-500/40 text-rose-200":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{children:r==="valid"?"✅":r==="invalid"?"⚠️":"💡"}),e.jsx("span",{className:"leading-relaxed",children:_})]})]})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-sky-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧱"})," C Call Stack & Stack Overflow Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Compare a valid base-case recursion (clean LIFO unwind) vs missing base case (hits OS Guard Page)."})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-300",children:["Frames: ",e.jsxs("strong",{className:"text-white",children:[l.length," / ",d]})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300",children:["RAM: ",e.jsxs("strong",{className:"text-white",children:[W,"B / ",F,"B"]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl p-1",children:[e.jsx("button",{onClick:()=>{V(!0),I(v,d,!0)},className:`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${b?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/50":"text-slate-400 hover:text-slate-200"}`,children:"Base Case: ON (n <= 0)"}),e.jsx("button",{onClick:()=>{V(!1),I(v,d,!1)},className:`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${b?"text-slate-400 hover:text-slate-200":"bg-rose-500/20 text-rose-300 border border-rose-500/50"}`,children:"Base Case: MISSING"})]}),e.jsxs("label",{className:"flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{children:"startN:"}),e.jsx("select",{value:v,onChange:t=>{const s=parseInt(t.target.value,10);X(s),I(s,d,b)},className:"bg-slate-900 text-cyan-300 rounded px-1.5 py-0.5 focus:outline-none",children:[2,3,4,5,6].map(t=>e.jsx("option",{value:t,children:t},t))})]}),e.jsxs("label",{className:"flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{children:"Stack Limit:"}),e.jsx("select",{value:d,onChange:t=>{const s=parseInt(t.target.value,10);Q(s),I(v,s,b)},className:"bg-slate-900 text-amber-300 rounded px-1.5 py-0.5 focus:outline-none",children:[4,5,6].map(t=>e.jsxs("option",{value:t,children:[t," frames (",t*m,"B)"]},t))})]}),e.jsx("button",{onClick:q,disabled:n==="done"||n==="overflow",className:"px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏭️ Step Call Stack"}),e.jsx("button",{onClick:()=>k(t=>!t),disabled:n==="done"||n==="overflow",className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:H?"⏸ Pause":"▶ Auto-Run"}),e.jsx("button",{onClick:()=>I(v,d,b),className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch",children:[e.jsxs("div",{className:"md:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:"Simulated C Code"}),e.jsx("pre",{className:"p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed",children:`void recurse(int n) {
  int localBuf[8]; // ~48B frame${b?`
  if (n <= 0) return; // Base case`:`
  // BUG: No base case!`}
  recurse(n - 1);
}`})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Stack Capacity Used"}),e.jsxs("span",{className:n==="overflow"?"text-rose-400 font-bold":A>=80?"text-amber-300 font-bold":"text-emerald-300",children:[A,"% (",W,"B / ",F,"B)"]})]}),e.jsx("div",{className:"h-3 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:`h-full transition-all duration-300 ${n==="overflow"?"bg-rose-500":A>=80?"bg-amber-400":"bg-sky-400"}`,style:{width:`${A}%`}})})]})]}),e.jsxs("div",{className:"md:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400 uppercase tracking-wider",children:"Call Stack Memory (Grows Downward Toward Guard Page)"}),e.jsxs("span",{className:"text-sky-300",children:["Phase: ",n.toUpperCase()]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"px-3.5 py-2 rounded-xl bg-indigo-950/50 border border-indigo-500/40 font-mono text-xs text-indigo-200 flex justify-between",children:[e.jsx("span",{children:"main() — Caller Root Frame"}),e.jsx("span",{className:"text-indigo-400",children:"Pinned Base"})]}),l.length===0?e.jsx("div",{className:"py-8 text-center font-mono text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl",children:"No active recurse() frames on the stack right now."}):l.map((t,s)=>{const i=s===l.length-1;return e.jsxs("div",{className:`px-3.5 py-2.5 rounded-xl border font-mono text-xs flex items-center justify-between transition-all duration-300 ${n==="overflow"&&i?"bg-rose-950/70 border-rose-400 text-rose-200":i?"bg-sky-950/70 border-sky-400 text-sky-200":"bg-slate-900 border-slate-700 text-slate-300"}`,children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-slate-500 mr-2",children:["#",s+1]}),e.jsxs("strong",{className:"text-white",children:[t.funcName,"(",t.arg,")"]}),e.jsxs("span",{className:"ml-2 text-slate-400",children:["[ret_addr + n=",t.arg," · ",t.bytes,"B]"]})]}),i&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400 text-sky-300 text-[10px] font-bold",children:"← RSP"})]},t.id)}),e.jsxs("div",{className:`px-3.5 py-2 rounded-xl border font-mono text-xs flex items-center justify-between ${n==="overflow"?"bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse font-bold":"bg-rose-950/20 border-rose-900/60 text-rose-400/80"}`,children:[e.jsxs("span",{children:["🚧 OS GUARD PAGE (Unmapped Boundary at ",F,"B)"]}),e.jsx("span",{children:n==="overflow"?"SIGSEGV BREACH!":"Protected"})]})]})]})]}),e.jsxs("div",{className:`rounded-xl p-3.5 font-mono text-xs flex items-start gap-2.5 border ${n==="overflow"?"bg-rose-950/50 border-rose-500/50 text-rose-200":n==="done"?"bg-emerald-950/40 border-emerald-500/40 text-emerald-200":"bg-slate-950 border-slate-800 text-sky-300"}`,children:[e.jsx("span",{children:n==="overflow"?"💥":n==="done"?"✅":"🔬"}),e.jsx("span",{className:"leading-relaxed",children:Z})]})]})}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics, Traps & Complexity"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Valid Parentheses 3-Rule Engine"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Opener (",e.jsx("code",{className:"font-mono text-cyan-300",children:"( [ {"}),"):"]})," Push onto ",e.jsx("code",{className:"font-mono",children:"CharStack"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Closer (",e.jsx("code",{className:"font-mono text-emerald-300",children:") ] }"}),"):"]})," Fail immediately if stack is empty; otherwise pop and verify exact pair match."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["End of String (",e.jsx("code",{className:"font-mono text-amber-300",children:"\\0"}),"):"]})," Valid ",e.jsx("em",{children:"only"})," if ",e.jsx("code",{className:"font-mono",children:"isStackEmpty(st)"})," is true."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ What Lives Inside a C Stack Frame?"}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Each function call reserves an activation record on the thread's stack (~1–8 MB total OS budget):"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("div",{children:"1. Return address (where to resume in caller)"}),e.jsx("div",{children:"2. Saved base pointer (caller's frame base)"}),e.jsx("div",{children:"3. Parameters & local variables (e.g. int n, buffers)"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"3️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Popping before checking empty:"})," Calling ",e.jsx("code",{className:"font-mono text-rose-300",children:"pop()"})," on ",e.jsx("code",{className:"font-mono",children:'")("'})," causes array underflow (",e.jsx("code",{className:"font-mono",children:"data[-1]"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Leaking heap on early mismatch:"})," Always call ",e.jsx("code",{className:"font-mono",children:"destroyCharStack(st)"})," before returning ",e.jsx("code",{className:"font-mono",children:"false"})," inside the loop!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Giant local arrays:"})," Putting ",e.jsx("code",{className:"font-mono",children:"int a[5000000]"})," on the stack causes instant overflow—use ",e.jsx("code",{className:"font-mono",children:"malloc()"})," on the heap instead."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"4️⃣ Time & Space Complexity Summary"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left font-mono text-xs border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-3",children:"Task / Operation"}),e.jsx("th",{className:"py-2 pr-3",children:"Time"}),e.jsx("th",{className:"py-2",children:"Space"})]})}),e.jsxs("tbody",{className:"text-slate-200 divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"Verify length N string"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"py-2 text-amber-300",children:"O(N) worst"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"CharStack push / pop"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(1) amort."}),e.jsx("td",{className:"py-2 text-emerald-300",children:"O(1) per char"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"Recursion depth D"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(D)"}),e.jsx("td",{className:"py-2 text-rose-300",children:"O(D) stack"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"Iterative loop rewrite"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(D)"}),e.jsx("td",{className:"py-2 text-emerald-300",children:"O(1) stack"})]})]})]})})]})]})]}),e.jsxs("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(se,{code:z,initialCode:z,title:"ExampleDiscussionValidParentheDemo.c"})]}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{questions:ae})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(te,{content:re,title:"DSA Topic Note: Valid Parentheses Verification & Call Stack Overflow Simulation in C"})}),e.jsx("section",{ref:p,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(J,{})})]})]})}export{fe as default};
