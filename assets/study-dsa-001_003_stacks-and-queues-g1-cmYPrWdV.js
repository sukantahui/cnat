import{b as s,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as ee,P as ne,T as te}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as re}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as ae}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const se=[{id:1,question:"Why does a simple integer counter fail to validate mixed bracket strings like '([)]'?",options:["A counter tracks only bracket quantity, not the Last-In First-Out nesting order of different bracket types","Integer counters overflow after 10 characters in C","Counters cannot count square brackets in ASCII","The C compiler forbids using counters inside while loops"],answer:"A counter tracks only bracket quantity, not the Last-In First-Out nesting order of different bracket types",explanation:"In '([)]', both '(' / ')' and '[' / ']' have matching counts of 1 each, yet '[' was opened most recently and must be closed before '('. Only a LIFO stack preserves this nesting order."},{id:2,question:"In the stack-based Valid Parentheses algorithm, what action do we take whenever we read an opening bracket ('(', '[', or '{')?",options:["Push the opening bracket onto the stack as an unfinished scope","Pop the top element from the stack immediately","Ignore it and jump to the next closing bracket","Clear the entire stack and reset top to -1"],answer:"Push the opening bracket onto the stack as an unfinished scope",explanation:"Every opening bracket starts a new scope that must be closed later in reverse order, so we push it onto the stack."},{id:3,question:"When tracing '{[()]}' character by character, what is the maximum number of elements stored on the stack at any single moment?",options:["3","6","1","0"],answer:"3",explanation:"After reading '{', '[', and '(', the stack holds 3 openers: ['{', '[', '(']. Then ')', ']', and '}' pop them one by one down to 0."},{id:4,question:"During verification of '([)]', at which index and character does the algorithm detect an invalid mismatch?",options:["Index 2 (')'), because the stack top is '[' instead of '('","Index 0 ('('), because '(' cannot start an expression","Index 3 (']'), because the stack is already empty","It never detects an error and returns VALID"],answer:"Index 2 (')'), because the stack top is '[' instead of '('",explanation:"At index 0 '(' is pushed, at index 1 '[' is pushed, and at index 2 ')' tries to match the top '[' — which fails immediately."},{id:5,question:"What happens if we read a closing bracket like ')' while the stack is completely empty (for example, the string ')(')?",options:["The string is immediately INVALID because there is no matching opener on the stack","We push ')' onto the stack and wait for a '(' later","We skip ')' and continue scanning the rest of the string","We allocate a larger stack with realloc()"],answer:"The string is immediately INVALID because there is no matching opener on the stack",explanation:"A closer cannot appear before its corresponding opener. Checking isEmpty() before popping prevents stack underflow and immediately reports INVALID."},{id:6,question:"If the input string is '(((' and the loop reaches the null terminator '\\0' without a mismatch inside the loop, why is the string still INVALID?",options:["Because the stack is NOT empty at the end — three unclosed '(' remain on the stack","Because '(' cannot appear three times in a row","Because strlen() returns 0 for '((('","Because odd indices are always ignored in C strings"],answer:"Because the stack is NOT empty at the end — three unclosed '(' remain on the stack",explanation:"Finishing the loop only guarantees no wrong closers were seen. We must also check isStackEmpty(st) at the end to verify no openers were left unclosed."},{id:7,question:'What should verifyParentheses("") return for an empty string in standard bracket verification?',options:["true (VALID), because there are zero unmatched or unclosed brackets","false (INVALID), because the stack was never used","NULL pointer error","Undefined behavior in C"],answer:"true (VALID), because there are zero unmatched or unclosed brackets",explanation:"The loop runs 0 times, no mismatches occur, and isStackEmpty(st) is true — an empty expression is vacuously balanced."},{id:8,question:"In C, why must destroyCharStack(st) be called BEFORE every 'return false' inside the verification loop?",options:["To prevent heap memory leaks when returning early on a bracket mismatch","Because C forbids returning false without calling free() by syntax rule","To erase the input string from read-only memory","Because printf() will not flush unless free() is called first"],answer:"To prevent heap memory leaks when returning early on a bracket mismatch",explanation:"If the function allocates st and st->data with malloc() and returns early on a mismatch without freeing them, those heap blocks remain leaked."},{id:9,question:"What is the worst-case time complexity of Valid Parentheses verification for an expression of length N?",options:["O(N), because each character is pushed and popped at most once","O(N^2), because every closer searches the whole stack linearly","O(log N), because brackets are checked by binary search","O(1), regardless of string length"],answer:"O(N), because each character is pushed and popped at most once",explanation:"Each of the N characters triggers at most one O(1) push or one O(1) pop and comparison, giving O(N) total time."},{id:10,question:"Which input string triggers the worst-case O(N) auxiliary space usage in Valid Parentheses verification?",options:["A string of N consecutive openers like '((((((('","A string of alternating pairs like '()()()()'","A string starting with a closer like ')(()'","An empty string ''"],answer:"A string of N consecutive openers like '((((((('",explanation:"Alternating pairs '()()()' keep stack depth at most 1 (O(1) space), whereas '(((((((' pushes every character onto the stack, requiring O(N) space."},{id:11,question:"If a string contains ONLY bracket characters and its length N is odd (e.g., 5 or 7), what can we conclude immediately?",options:["It must be INVALID, because balanced pairs always come in multiples of 2","It is always VALID if the middle character is '('","It requires O(N^2) stack space to verify","Only '{' brackets can have odd length"],answer:"It must be INVALID, because balanced pairs always come in multiples of 2",explanation:"Every opener needs exactly one matching closer, so a pure-bracket balanced string must have an even length."},{id:12,question:"What does a Stack Frame (activation record) on the C Call Stack typically store for each active function call?",options:["Return address, saved frame/base pointer, function parameters, and local variables","Only the function's source code text in ASCII","Every global variable declared in the entire program","All heap blocks allocated by malloc() across the OS"],answer:"Return address, saved frame/base pointer, function parameters, and local variables",explanation:"Each function invocation pushes its own activation record containing where to return when done, its local variables, and its arguments."},{id:13,question:"In what order are function call frames pushed onto and popped from the C Call Stack?",options:["LIFO (Last-In, First-Out): the most recently called function must finish and return first","FIFO (First-In, First-Out): main() always finishes before its helper functions","Alphabetical order of function names","Random order chosen by the CPU scheduler"],answer:"LIFO (Last-In, First-Out): the most recently called function must finish and return first",explanation:"If main() calls foo() and foo() calls bar(), bar() must complete and pop its frame before control resumes inside foo()."},{id:14,question:"What is the most common programming mistake that triggers a recursive Stack Overflow in C?",options:["Missing or unreachable base case, causing the function to keep pushing frames endlessly","Using printf() inside main()","Freeing a pointer with free(ptr)","Declaring an int variable inside a for loop"],answer:"Missing or unreachable base case, causing the function to keep pushing frames endlessly",explanation:"Without a reachable stopping condition (base case), recursion never begins unwinding and keeps consuming stack frames until the stack limit is breached."},{id:15,question:"What happens at the Operating System level when a C program's Call Stack overflows past its allocated region?",options:["The stack pointer touches the unmapped Guard Page, causing the OS to kill the process with SIGSEGV (Segmentation Fault) or Stack Overflow","The OS silently moves the function frames onto the hard drive and continues normally","The C compiler automatically converts recursion into a while loop at runtime","All local variables become global variables"],answer:"The stack pointer touches the unmapped Guard Page, causing the OS to kill the process with SIGSEGV (Segmentation Fault) or Stack Overflow",explanation:"Operating systems place a protected guard page right after the thread's stack boundary. Writing into it raises a hardware memory fault."},{id:16,question:"Why does declaring `int arr[10000000];` as a local variable inside a C function often crash immediately before any recursion occurs?",options:["A 40 MB local array on the Call Stack exceeds the typical 1 MB to 8 MB default thread stack size","C arrays cannot have more than 100 elements","Local variables are stored inside the CPU instruction cache","The int type is always 64 bytes in C"],answer:"A 40 MB local array on the Call Stack exceeds the typical 1 MB to 8 MB default thread stack size",explanation:"Large buffers belong on the heap via malloc()/calloc(), because the OS thread stack has a relatively small fixed limit (often ~1-2 MB on Windows, ~8 MB on Linux)."},{id:17,question:"In our C Call Stack simulator, why do we model frames inside a bounded `CallStackSim` struct with `maxFrames` instead of calling an infinite recursive function directly?",options:["So we can inspect each frame push, byte count, and exact overflow boundary safely without crashing the process with SIGSEGV","Because C does not allow a function to call itself","Because structs cannot be allocated on the heap","Because recursion only works in Python, not in C"],answer:"So we can inspect each frame push, byte count, and exact overflow boundary safely without crashing the process with SIGSEGV",explanation:"Simulating the call stack in a bounded struct lets students watch frames build up, measure total bytes, and see the overflow guard catch the breach gracefully."},{id:18,question:"When `recurse(3)` runs with a valid base case `if (n <= 0) return;` and pushes `recurse(3)`, `recurse(2)`, `recurse(1)`, `recurse(0)`, in what order are the frames popped?",options:["recurse(0), then recurse(1), then recurse(2), then recurse(3)","recurse(3), then recurse(2), then recurse(1), then recurse(0)","recurse(0) and recurse(3) are popped simultaneously","Frames are never popped once pushed"],answer:"recurse(0), then recurse(1), then recurse(2), then recurse(3)",explanation:"Unwinding strictly reverses the call order (LIFO): the deepest base-case frame returns first, unwinding back to the original caller."},{id:19,question:"In `CharStack`, why do we initialize `st->top = -1` when creating an empty stack?",options:["So the first push increments top to 0 (`st->data[++(st->top)] = ch`), matching 0-based array indexing","Because C arrays start at index -1","Because -1 means the stack is completely full","To force realloc() on the first push"],answer:"So the first push increments top to 0 (`st->data[++(st->top)] = ch`), matching 0-based array indexing",explanation:"With top = -1 meaning empty, pre-incrementing top lands directly at index 0 for the first item, and `top + 1` always equals the current item count."},{id:20,question:"How should non-bracket characters (like spaces, letters, or '+' in `{a + [b * (c - d)]}`) be handled during Valid Parentheses checking?",options:["Skip non-bracket characters and only push/pop when encountering openers or closers","Push every letter and digit onto the stack too","Immediately return false if any space or letter appears","Replace all letters with '(' before scanning"],answer:"Skip non-bracket characters and only push/pop when encountering openers or closers",explanation:"In compilers and expression checkers, operands and operators do not affect bracket pairing, so ignoring non-delimiter characters validates real math/code expressions."},{id:21,question:"If `pushChar` doubles `capacity` with `realloc()` when `top + 1 >= capacity`, what happens if `realloc()` returns `NULL`?",options:["Assigning to a temporary pointer `grown` preserves the original `st->data` pointer so it can still be freed safely without leaking","The original `st->data` pointer is automatically freed by C","Assigning `st->data = realloc(st->data, ...)` directly never causes leaks","The stack continues writing past the end of capacity safely"],answer:"Assigning to a temporary pointer `grown` preserves the original `st->data` pointer so it can still be freed safely without leaking",explanation:"If realloc() fails, it returns NULL WITHOUT freeing the old block. Saving to `grown` first prevents overwriting and losing the only pointer to `st->data`."},{id:22,question:"Which of the following bracket strings is VALID?",options:["'{[()()]}'","'[(])'","'{{}[}'","'][()'"],answer:"'{[()()]}'",explanation:"In '{[()()]}', each '(' closes with ')' inside '[...]', which closes with ']' inside '{...}', leaving the stack empty at the end."},{id:23,question:"If each stack frame takes 48 bytes and a simulated stack has a 240-byte limit (5 frames), what happens on the 6th recursive call?",options:["Stack Overflow occurs because pushing a 6th frame would require 288 bytes, exceeding the 240-byte limit","The 6th frame overwrites main() and succeeds","The frame size shrinks to 8 bytes automatically","The 5th frame is silently deleted to make room"],answer:"Stack Overflow occurs because pushing a 6th frame would require 288 bytes, exceeding the 240-byte limit",explanation:"5 frames x 48 bytes = 240 bytes (100% full). Attempting a 6th push hits the boundary (`sp + 1 >= maxFrames`) and triggers Stack Overflow."},{id:24,question:"How can a developer eliminate Call Stack Overflow risk when converting a deep linear recursion (like DFS on a 1,000,000-node linked list) in C?",options:["Rewrite the recursion as an iterative loop using an explicit heap-allocated stack (`malloc`)","Pass more parameters to the recursive function","Declare a larger array inside the recursive function","Remove the base case so the function runs faster"],answer:"Rewrite the recursion as an iterative loop using an explicit heap-allocated stack (`malloc`)",explanation:"The heap can grow to gigabytes of available RAM, whereas the OS call stack is typically capped at a few megabytes. Explicit heap stacks prevent stack overflow on deep inputs."},{id:25,question:"Why does `matchesPair('(', ']')` return false even though both are brackets?",options:["Parentheses '(' must close with ')', whereas ']' only closes square brackets '['","ASCII value of '(' is smaller than ']'","Square brackets have higher precedence than parentheses in C","The stack only allows one bracket type per program"],answer:"Parentheses '(' must close with ')', whereas ']' only closes square brackets '['",explanation:"Bracket verification enforces both LIFO order and exact delimiter type matching: `()` , `[]` , and `{}`."}],ie=`================================================================================\r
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
`,K=`/**\r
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
`,oe=[{label:"{[()]}",value:"{[()]}",tag:"Valid Nested"},{label:"([)]",value:"([)]",tag:"Order Mismatch"},{label:"(((",value:"(((",tag:"Unclosed Openers"},{label:")(",value:")(",tag:"Empty Stack Closer"},{label:"{[]}()",value:"{[]}()",tag:"Mixed Valid"}],le=new Set(["(","[","{"]),ce=new Set([")","]","}"]),W={"(":")","[":"]","{":"}"},de={")":"(","]":"[","}":"{"};function ue(){const S=s.useRef([]),[c,A]=s.useState("{[()]}"),[T,b]=s.useState("{[()]}"),[r,N]=s.useState(0),[l,_]=s.useState([]),[a,p]=s.useState("ready"),[B,C]=s.useState([]),[I,x]=s.useState(null),[Y,f]=s.useState("Ready: Click 'Next Character' to push openers onto the stack and pop/match closers!"),[D,k]=s.useState(!1),[j,X]=s.useState(3),[u,Z]=s.useState(5),[g,U]=s.useState(!0),[d,F]=s.useState([]),[i,E]=s.useState("idle"),[O,Q]=s.useState(3),[J,y]=s.useState("Call Stack ready (limit: 5 frames, 48B per frame). Click 'Step Call Stack' to watch frames push and unwind!"),[V,w]=s.useState(!1),m=48;s.useEffect(()=>{const n=new IntersectionObserver(t=>{t.forEach(o=>{o.isIntersecting&&o.target.classList.add("is-visible")})},{threshold:.08});return S.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[]);const h=n=>{n&&!S.current.includes(n)&&S.current.push(n)},M=n=>{const t=n.trim();k(!1),A(t),b(t),N(0),_([]),C([]),x(null),p("ready"),f(t.length===0?"Loaded empty string ''. Step once to verify why an empty string is vacuously VALID!":`Loaded "${t}" (${t.length} chars). Click 'Next Character' to start scanning left-to-right.`)},G=()=>{if(a==="valid"||a==="invalid"){k(!1);return}if(r>=c.length){l.length===0?(p("valid"),x(null),f("END OF STRING: Stack is empty (top == -1). Every opener matched in LIFO order → VALID!")):(p("invalid"),x(null),f(`END OF STRING FAIL: Reached '\\0', but ${l.length} unclosed opener(s) [${l.map(t=>`'${t.ch}'`).join(", ")}] remain on the stack → INVALID!`)),k(!1);return}const n=c[r];if(le.has(n)){const t=[...l,{id:`${r}-${n}`,ch:n,srcIdx:r}];_(t),C(o=>[...o,`idx ${r} '${n}' → PUSH opener (stack size = ${t.length})`]),x(null),N(r+1),p("stepping"),f(`Index ${r} '${n}': Opener detected → PUSH '${n}' onto stack. Expecting '${W[n]}' later.`);return}if(ce.has(n)){if(l.length===0){C(v=>[...v,`idx ${r} '${n}' → FAIL: Stack is EMPTY!`]),x({open:"EMPTY",close:n,ok:!1}),p("invalid"),k(!1),f(`MISMATCH at index ${r} ('${n}'): Closer found while stack is EMPTY! No '${de[n]}' was ever opened before it → INVALID!`);return}const t=l[l.length-1],o=W[t.ch];if(o!==n){C(v=>[...v,`idx ${r} '${n}' → FAIL: Top is '${t.ch}', expected '${o}'`]),x({open:t.ch,close:n,ok:!1}),p("invalid"),k(!1),f(`MISMATCH at index ${r} ('${n}'): Top of stack is '${t.ch}' (from index ${t.srcIdx}), which requires '${o}', NOT '${n}' → INVALID!`);return}const L=l.slice(0,-1);_(L),C(v=>[...v,`idx ${r} '${n}' → POP '${t.ch}' (matched!)`]),x({open:t.ch,close:n,ok:!0}),N(r+1),p("stepping"),f(`Index ${r} '${n}': Matches stack top '${t.ch}'! POPPED '${t.ch}' cleanly.`);return}C(t=>[...t,`idx ${r} '${n}' → SKIP non-bracket character`]),x(null),N(r+1),p("stepping"),f(`Index ${r} '${n}': Not a bracket delimiter → skipped without touching the stack.`)};s.useEffect(()=>{if(!D)return;if(a==="valid"||a==="invalid"){k(!1);return}const n=setTimeout(()=>{G()},750);return()=>clearTimeout(n)});const q=(n=j,t=u,o=g)=>{w(!1),F([]),E("idle"),Q(n),y(`Reset: recurse(${n}) ready | Stack Limit = ${t} frames (${t*m}B) | Base Case = ${o?"ON (stops at n <= 0)":"MISSING (infinite)"}.`)},$=()=>{if(i==="done"||i==="overflow"){w(!1);return}if(i==="idle"||i==="pushing"){if(d.length>=u){E("overflow"),w(!1),y(`STACK OVERFLOW! Attempted to push recurse(${O}), but all ${u} frames (${u*m}B) are full. In real C, RSP hits the OS Guard Page → SIGSEGV!`);return}const n={id:`${d.length}-${O}`,funcName:"recurse",arg:O,bytes:m},t=[...d,n];F(t),g&&O<=0?(E("unwinding"),y(`PUSH Frame #${t.length}: recurse(0) hits BASE CASE (n <= 0)! Stopping deeper calls — next step begins LIFO unwinding.`)):(E("pushing"),Q(O-1),y(`PUSH Frame #${t.length}: recurse(${n.arg}) allocated ${m}B (Total: ${t.length*m}B / ${u*m}B). Calling recurse(${n.arg-1})...`));return}if(i==="unwinding"){if(d.length===0){E("done"),w(!1),y("CLEAN RETURN: All frames unwound back to main(). Zero leaked stack bytes!");return}const n=d[d.length-1],t=d.slice(0,-1);F(t),t.length===0?(E("done"),w(!1),y(`POP Frame #1: recurse(${n.arg}) returned → Stack empty (0B). Execution safely resumes in main()!`)):y(`POP Frame #${d.length}: recurse(${n.arg}) returned → Freed ${m}B (Remaining: ${t.length*m}B).`)}};s.useEffect(()=>{if(!V)return;if(i==="done"||i==="overflow"){w(!1);return}const n=setTimeout(()=>{$()},750);return()=>clearTimeout(n)});const H=d.length*m,R=u*m,P=Math.min(100,Math.round(d.length/u*100));return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 5"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Example & Discussion: Valid Parentheses Verification & Call Stack Overflow Simulation in C"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"See why LIFO stacks power compiler syntax checkers and how C's own hardware Call Stack behaves when recursion unwinds cleanly vs when it crashes into a Stack Overflow."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🪆"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Russian Nesting Dolls & Cafeteria Trays"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Last Opened, First Closed"}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine opening a large wooden box ",e.jsx("code",{className:"text-amber-300 font-mono",children:"{"}),", then a medium box ",e.jsx("code",{className:"text-sky-300 font-mono",children:"["}),", then a tiny box ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"("})," inside. You cannot snap the big outer lid shut until the tiny inner box ",e.jsx("code",{className:"text-emerald-300 font-mono",children:")"})," is closed first!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-sky-400 font-bold",children:["2. Why a Counter Fails on ",'"([)]"']}),e.jsxs("p",{className:"leading-relaxed",children:["In ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"([)]"'}),", there is one ",e.jsx("code",{className:"font-mono",children:"("}),", one ",e.jsx("code",{className:"font-mono",children:")"}),", one ",e.jsx("code",{className:"font-mono",children:"["}),", and one ",e.jsx("code",{className:"font-mono",children:"]"}),". Counts are equal—yet it is invalid! A stack remembers ",e.jsx("em",{children:"which"})," opener came most recently."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. C's Own Call Stack"}),e.jsxs("p",{className:"leading-relaxed",children:["Every time a C function calls another (or itself), the CPU pushes a ",e.jsx("strong",{children:"Stack Frame"})," onto a fixed-size memory zone. Without a reachable base case, frames slam into the OS Guard Page and crash with ",e.jsx("code",{className:"text-rose-300 font-mono",children:"SIGSEGV"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, for checking brackets, why don't we just keep three counters: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"round"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"square"}),", and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"curly"}),"?”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Great question, Swadeep! Test your three-counter idea on ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"([)]"'}),". Both counters end at zero, right? Yet in C or math, closing ",e.jsx("code",{className:"font-mono",children:")"})," before closing the inner ",e.jsx("code",{className:"font-mono",children:"["})," is a syntax error. Only a LIFO stack catches that order!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Tuhina:"})," ",e.jsxs("em",{children:["“And what about ",e.jsx("code",{className:"text-rose-300 font-mono",children:'")("'})," or ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"((("'}),"? In ",e.jsx("code",{className:"font-mono",children:'")("'}),", we hit a closer while the stack is empty. In ",e.jsx("code",{className:"font-mono",children:'"((("'}),", the loop finishes cleanly, so we must check ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"isEmpty()"})," at the very end!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-300",children:"Abhronila:"})," ",e.jsxs("em",{children:["“Wait—isn't that exactly how C tracks nested function calls too? If ",e.jsx("code",{className:"font-mono",children:"main()"})," opens ",e.jsx("code",{className:"font-mono",children:"f1()"})," and ",e.jsx("code",{className:"font-mono",children:"f1()"})," opens ",e.jsx("code",{className:"font-mono",children:"f2()"}),", ",e.jsx("code",{className:"font-mono",children:"f2()"})," must finish and pop before ",e.jsx("code",{className:"font-mono",children:"f1()"}),"!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:["“Exactly! And if ",e.jsx("code",{className:"font-mono",children:"recurse()"})," keeps pushing frames without hitting a base case, it overflows the thread stack. That's why our C demo models a bounded ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"CallStackSim"})," struct—to watch the overflow happen safely without crashing the lab PC!”"]})]})]})]})]})}),e.jsx("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧩"})," Interactive Bracket Matcher Stepper"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Pick a preset like ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"{[()]}"'}),", ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"([)]"'}),", or ",e.jsx("code",{className:"text-amber-300 font-mono",children:'"((("'})," (or type your own) and step character-by-character!"]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400",children:["Index: ",e.jsxs("strong",{className:"text-white",children:[Math.min(r,c.length)," / ",c.length]})]}),e.jsx("span",{className:`px-3 py-1.5 rounded-lg border font-bold ${a==="valid"?"bg-emerald-950/80 border-emerald-500 text-emerald-300":a==="invalid"?"bg-rose-950/80 border-rose-500 text-rose-300":"bg-slate-950 border-slate-800 text-sky-300"}`,children:a==="valid"?"VALID ✓":a==="invalid"?"INVALID ✗":a==="stepping"?"SCANNING...":"READY"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Presets:"}),oe.map(n=>e.jsxs("button",{onClick:()=>M(n.value),className:`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${c===n.value?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[e.jsx("span",{children:n.label}),e.jsxs("span",{className:"ml-1.5 text-[10px] text-slate-400",children:["(",n.tag,")"]})]},n.value))]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"text",value:T,onChange:n=>b(n.target.value),placeholder:"Type expression e.g. {[a+(b)]}",maxLength:24,className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-60"}),e.jsx("button",{onClick:()=>M(T),className:"px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs sm:text-sm transition",children:"Load String"}),e.jsx("button",{onClick:G,disabled:a==="valid"||a==="invalid",className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏭️ Next Character"}),e.jsx("button",{onClick:()=>k(n=>!n),disabled:a==="valid"||a==="invalid",className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:D?"⏸ Pause":"▶ Auto-Step"}),e.jsx("button",{onClick:()=>M(c),className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-5",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-slate-400",children:"Input String Tape (Left → Right)"}),e.jsx("span",{className:"text-[11px] font-mono text-slate-500",children:r>=c.length?"At '\\0' (End)":`Next char: '${c[r]}'`})]}),c.length===0?e.jsx("div",{className:"py-6 text-center text-xs font-mono text-slate-400 border border-dashed border-slate-800 rounded-xl",children:`"" (Empty string — 0 characters, immediately hits '\\0')`}):e.jsxs("div",{className:"flex flex-wrap items-start gap-2",children:[c.split("").map((n,t)=>{const o=t===r&&a!=="valid"&&a!=="invalid",L=a==="invalid"&&t===r,v=t<r;return e.jsxs("div",{className:"flex flex-col items-center gap-1",children:[e.jsx("span",{className:"text-[10px] font-mono text-slate-500",children:t}),e.jsx("div",{className:`w-10 h-11 rounded-xl border flex items-center justify-center font-mono text-lg font-bold transition-all duration-300 ${L?"bg-rose-950/80 border-rose-400 text-rose-200 scale-110 shadow-lg shadow-rose-950/80":o?"bg-cyan-950/80 border-cyan-400 text-cyan-200 scale-110 shadow-lg shadow-cyan-950/80":v?"bg-emerald-950/30 border-emerald-700/60 text-emerald-300":"bg-slate-900 border-slate-700 text-slate-300"}`,children:n}),e.jsx("span",{className:"h-4 text-[10px] font-mono font-bold",children:L?e.jsx("span",{className:"text-rose-400",children:"✗ ERR"}):o?e.jsx("span",{className:"text-cyan-400",children:"▲ ptr"}):null})]},`${t}-${n}`)}),e.jsxs("div",{className:"flex flex-col items-center gap-1",children:[e.jsx("span",{className:"text-[10px] font-mono text-slate-600",children:c.length}),e.jsx("div",{className:`w-10 h-11 rounded-xl border flex items-center justify-center font-mono text-xs font-bold ${r>=c.length?a==="valid"?"bg-emerald-950/70 border-emerald-400 text-emerald-200":a==="invalid"?"bg-rose-950/70 border-rose-400 text-rose-200":"bg-amber-950/60 border-amber-400 text-amber-200":"bg-slate-900/60 border-slate-800 text-slate-500"}`,children:"\\0"}),e.jsx("span",{className:"h-4 text-[10px] font-mono font-bold text-amber-400",children:r>=c.length&&a==="stepping"?"▲ end":""})]})]}),I&&e.jsxs("div",{className:`p-3 rounded-xl border font-mono text-xs flex items-center justify-between ${I.ok?"bg-emerald-950/40 border-emerald-500/40 text-emerald-300":"bg-rose-950/50 border-rose-500/50 text-rose-300"}`,children:[e.jsxs("span",{children:["Popped Top: ",e.jsx("strong",{children:I.open}),"  vs  Current Closer:"," ",e.jsxs("strong",{children:["'",I.close,"'"]})]}),e.jsx("span",{className:"font-bold",children:I.ok?"MATCHED ✓":"MISMATCH ✗"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase tracking-wider",children:"Step-by-Step Trace Log"}),e.jsx("div",{className:"max-h-36 overflow-y-auto bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-1 font-mono text-xs",children:B.length===0?e.jsx("div",{className:"text-slate-500",children:"No steps executed yet..."}):B.map((n,t)=>e.jsx("div",{className:n.includes("FAIL")?"text-rose-300":n.includes("matched")?"text-emerald-300":"text-cyan-200",children:n},t))})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-slate-400",children:"CharStack (LIFO Buffer)"}),e.jsxs("span",{className:"text-xs font-mono text-amber-300",children:["top = ",l.length-1]})]}),e.jsx("div",{className:"flex-1 min-h-[200px] flex flex-col-reverse justify-start gap-2 p-4 rounded-xl bg-slate-900/70 border-2 border-dashed border-slate-700/80",children:l.length===0?e.jsx("div",{className:"my-auto text-center font-mono text-xs text-slate-500",children:"[ STACK EMPTY · top == -1 ]"}):l.map((n,t)=>{const o=t===l.length-1;return e.jsxs("div",{className:`flex items-center justify-between px-4 py-2.5 rounded-xl border font-mono transition-all duration-300 ${o?"bg-cyan-950/70 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-950/70":"bg-slate-950 border-slate-700 text-slate-300"}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-[10px] text-slate-500",children:["slot[",t,"]"]}),e.jsxs("span",{className:"text-lg font-bold",children:["'",n.ch,"'"]}),e.jsxs("span",{className:"text-[11px] text-slate-400",children:["(from idx ",n.srcIdx,")"]})]}),o&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-bold",children:"← TOP"})]},n.id)})}),e.jsxs("div",{className:"text-[11px] font-mono text-slate-400 flex items-center justify-between",children:[e.jsx("span",{children:"Push on: ( [ {"}),e.jsx("span",{children:"Pop & match on: ) ] }"})]})]})]}),e.jsxs("div",{className:`rounded-xl p-3.5 font-mono text-xs flex items-start gap-2.5 border ${a==="valid"?"bg-emerald-950/40 border-emerald-500/40 text-emerald-200":a==="invalid"?"bg-rose-950/40 border-rose-500/40 text-rose-200":"bg-slate-950 border-slate-800 text-cyan-300"}`,children:[e.jsx("span",{children:a==="valid"?"✅":a==="invalid"?"⚠️":"💡"}),e.jsx("span",{className:"leading-relaxed",children:Y})]})]})}),e.jsx("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-sky-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧱"})," C Call Stack & Stack Overflow Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Compare a valid base-case recursion (clean LIFO unwind) vs missing base case (hits OS Guard Page)."})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-300",children:["Frames: ",e.jsxs("strong",{className:"text-white",children:[d.length," / ",u]})]}),e.jsxs("span",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300",children:["RAM: ",e.jsxs("strong",{className:"text-white",children:[H,"B / ",R,"B"]})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl p-1",children:[e.jsx("button",{onClick:()=>{U(!0),q(j,u,!0)},className:`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${g?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/50":"text-slate-400 hover:text-slate-200"}`,children:"Base Case: ON (n <= 0)"}),e.jsx("button",{onClick:()=>{U(!1),q(j,u,!1)},className:`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${g?"text-slate-400 hover:text-slate-200":"bg-rose-500/20 text-rose-300 border border-rose-500/50"}`,children:"Base Case: MISSING"})]}),e.jsxs("label",{className:"flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{children:"startN:"}),e.jsx("select",{value:j,onChange:n=>{const t=parseInt(n.target.value,10);X(t),q(t,u,g)},className:"bg-slate-900 text-cyan-300 rounded px-1.5 py-0.5 focus:outline-none",children:[2,3,4,5,6].map(n=>e.jsx("option",{value:n,children:n},n))})]}),e.jsxs("label",{className:"flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2",children:[e.jsx("span",{children:"Stack Limit:"}),e.jsx("select",{value:u,onChange:n=>{const t=parseInt(n.target.value,10);Z(t),q(j,t,g)},className:"bg-slate-900 text-amber-300 rounded px-1.5 py-0.5 focus:outline-none",children:[4,5,6].map(n=>e.jsxs("option",{value:n,children:[n," frames (",n*m,"B)"]},n))})]}),e.jsx("button",{onClick:$,disabled:i==="done"||i==="overflow",className:"px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏭️ Step Call Stack"}),e.jsx("button",{onClick:()=>w(n=>!n),disabled:i==="done"||i==="overflow",className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:V?"⏸ Pause":"▶ Auto-Run"}),e.jsx("button",{onClick:()=>q(j,u,g),className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition",children:"Reset"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch",children:[e.jsxs("div",{className:"md:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:"Simulated C Code"}),e.jsx("pre",{className:"p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed",children:`void recurse(int n) {
  int localBuf[8]; // ~48B frame${g?`
  if (n <= 0) return; // Base case`:`
  // BUG: No base case!`}
  recurse(n - 1);
}`})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"Stack Capacity Used"}),e.jsxs("span",{className:i==="overflow"?"text-rose-400 font-bold":P>=80?"text-amber-300 font-bold":"text-emerald-300",children:[P,"% (",H,"B / ",R,"B)"]})]}),e.jsx("div",{className:"h-3 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{className:`h-full transition-all duration-300 ${i==="overflow"?"bg-rose-500":P>=80?"bg-amber-400":"bg-sky-400"}`,style:{width:`${P}%`}})})]})]}),e.jsxs("div",{className:"md:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400 uppercase tracking-wider",children:"Call Stack Memory (Grows Downward Toward Guard Page)"}),e.jsxs("span",{className:"text-sky-300",children:["Phase: ",i.toUpperCase()]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"px-3.5 py-2 rounded-xl bg-indigo-950/50 border border-indigo-500/40 font-mono text-xs text-indigo-200 flex justify-between",children:[e.jsx("span",{children:"main() — Caller Root Frame"}),e.jsx("span",{className:"text-indigo-400",children:"Pinned Base"})]}),d.length===0?e.jsx("div",{className:"py-8 text-center font-mono text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl",children:"No active recurse() frames on the stack right now."}):d.map((n,t)=>{const o=t===d.length-1;return e.jsxs("div",{className:`px-3.5 py-2.5 rounded-xl border font-mono text-xs flex items-center justify-between transition-all duration-300 ${i==="overflow"&&o?"bg-rose-950/70 border-rose-400 text-rose-200":o?"bg-sky-950/70 border-sky-400 text-sky-200":"bg-slate-900 border-slate-700 text-slate-300"}`,children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-slate-500 mr-2",children:["#",t+1]}),e.jsxs("strong",{className:"text-white",children:[n.funcName,"(",n.arg,")"]}),e.jsxs("span",{className:"ml-2 text-slate-400",children:["[ret_addr + n=",n.arg," · ",n.bytes,"B]"]})]}),o&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400 text-sky-300 text-[10px] font-bold",children:"← RSP"})]},n.id)}),e.jsxs("div",{className:`px-3.5 py-2 rounded-xl border font-mono text-xs flex items-center justify-between ${i==="overflow"?"bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse font-bold":"bg-rose-950/20 border-rose-900/60 text-rose-400/80"}`,children:[e.jsxs("span",{children:["🚧 OS GUARD PAGE (Unmapped Boundary at ",R,"B)"]}),e.jsx("span",{children:i==="overflow"?"SIGSEGV BREACH!":"Protected"})]})]})]})]}),e.jsxs("div",{className:`rounded-xl p-3.5 font-mono text-xs flex items-start gap-2.5 border ${i==="overflow"?"bg-rose-950/50 border-rose-500/50 text-rose-200":i==="done"?"bg-emerald-950/40 border-emerald-500/40 text-emerald-200":"bg-slate-950 border-slate-800 text-sky-300"}`,children:[e.jsx("span",{children:i==="overflow"?"💥":i==="done"?"✅":"🔬"}),e.jsx("span",{className:"leading-relaxed",children:J})]})]})}),e.jsxs("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Step-by-Step Mechanics, Traps & Complexity"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ Valid Parentheses 3-Rule Engine"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Opener (",e.jsx("code",{className:"font-mono text-cyan-300",children:"( [ {"}),"):"]})," Push onto ",e.jsx("code",{className:"font-mono",children:"CharStack"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Closer (",e.jsx("code",{className:"font-mono text-emerald-300",children:") ] }"}),"):"]})," Fail immediately if stack is empty; otherwise pop and verify exact pair match."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["End of String (",e.jsx("code",{className:"font-mono text-amber-300",children:"\\0"}),"):"]})," Valid ",e.jsx("em",{children:"only"})," if ",e.jsx("code",{className:"font-mono",children:"isStackEmpty(st)"})," is true."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ What Lives Inside a C Stack Frame?"}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Each function call reserves an activation record on the thread's stack (~1–8 MB total OS budget):"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("div",{children:"1. Return address (where to resume in caller)"}),e.jsx("div",{children:"2. Saved base pointer (caller's frame base)"}),e.jsx("div",{children:"3. Parameters & local variables (e.g. int n, buffers)"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"3️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Popping before checking empty:"})," Calling ",e.jsx("code",{className:"font-mono text-rose-300",children:"pop()"})," on ",e.jsx("code",{className:"font-mono",children:'")("'})," causes array underflow (",e.jsx("code",{className:"font-mono",children:"data[-1]"}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Leaking heap on early mismatch:"})," Always call ",e.jsx("code",{className:"font-mono",children:"destroyCharStack(st)"})," before returning ",e.jsx("code",{className:"font-mono",children:"false"})," inside the loop!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Giant local arrays:"})," Putting ",e.jsx("code",{className:"font-mono",children:"int a[5000000]"})," on the stack causes instant overflow—use ",e.jsx("code",{className:"font-mono",children:"malloc()"})," on the heap instead."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"4️⃣ Time & Space Complexity Summary"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left font-mono text-xs border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-3",children:"Task / Operation"}),e.jsx("th",{className:"py-2 pr-3",children:"Time"}),e.jsx("th",{className:"py-2",children:"Space"})]})}),e.jsxs("tbody",{className:"text-slate-200 divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"Verify length N string"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(N)"}),e.jsx("td",{className:"py-2 text-amber-300",children:"O(N) worst"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"CharStack push / pop"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(1) amort."}),e.jsx("td",{className:"py-2 text-emerald-300",children:"O(1) per char"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"Recursion depth D"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(D)"}),e.jsx("td",{className:"py-2 text-rose-300",children:"O(D) stack"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3",children:"Iterative loop rewrite"}),e.jsx("td",{className:"py-2 pr-3 text-emerald-300",children:"O(D)"}),e.jsx("td",{className:"py-2 text-emerald-300",children:"O(1) stack"})]})]})]})})]})]})]}),e.jsxs("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(re,{code:K,initialCode:K,title:"ExampleDiscussionValidParentheDemo.c"})]}),e.jsx("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ee,{questions:se})}),e.jsx("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(ne,{content:ie,title:"DSA Topic Note: Valid Parentheses Verification & Call Stack Overflow Simulation in C"})}),e.jsx("section",{ref:h,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(te,{})})]})]})}const We=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})),pe=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
#define MAX 5\r
\r
typedef struct {\r
    int data[MAX];\r
    int top;\r
} ArrayStack;\r
\r
void init_stack(ArrayStack *s) { s->top = -1; }\r
\r
bool is_full(ArrayStack *s) { return s->top == MAX - 1; }\r
bool is_empty(ArrayStack *s) { return s->top == -1; }\r
\r
void push(ArrayStack *s, int val) {\r
    if (is_full(s)) { printf("Stack Overflow! Cannot push %d\\n", val); return; }\r
    s->data[++(s->top)] = val;\r
    printf("Pushed: %d\\n", val);\r
}\r
\r
int pop(ArrayStack *s) {\r
    if (is_empty(s)) { printf("Stack Underflow!\\n"); return -1; }\r
    return s->data[(s->top)--];\r
}\r
\r
int main() {\r
    ArrayStack s; init_stack(&s);\r
    printf("--- Array Stack ADT ---\\n");\r
    push(&s, 10); push(&s, 20); push(&s, 30);\r
    printf("Popped: %d\\n", pop(&s));\r
    return 0;\r
}\r
`,me=`#include <stdio.h>\r
#define N 100\r
\r
typedef struct {\r
    int main_stack[N], min_stack[N];\r
    int top_m, top_min;\r
} MinStack;\r
\r
void init_min_stack(MinStack *s) { s->top_m = -1; s->top_min = -1; }\r
\r
void push_min(MinStack *s, int val) {\r
    s->main_stack[++(s->top_m)] = val;\r
    if (s->top_min == -1 || val <= s->min_stack[s->top_min]) {\r
        s->min_stack[++(s->top_min)] = val;\r
    }\r
}\r
\r
int get_min(MinStack *s) { return (s->top_min == -1) ? -1 : s->min_stack[s->top_min]; }\r
\r
int main() {\r
    MinStack s; init_min_stack(&s);\r
    printf("--- O(1) Min Stack Engine ---\\n");\r
    push_min(&s, 18); push_min(&s, 19); push_min(&s, 29); push_min(&s, 15);\r
    printf("Current Min: %d\\n", get_min(&s));\r
    return 0;\r
}\r
`,he=`#include <stdio.h>\r
#include <ctype.h>\r
#include <string.h>\r
\r
int prec(char c) {\r
    if (c == '^') return 3;\r
    if (c == '/' || c == '*') return 2;\r
    if (c == '+' || c == '-') return 1;\r
    return -1;\r
}\r
\r
void infix_to_postfix(const char *infix, char *postfix) {\r
    char stack[100]; int top = -1, k = 0;\r
    for (int i = 0; infix[i] != '\\0'; i++) {\r
        char c = infix[i];\r
        if (isalnum(c)) postfix[k++] = c;\r
        else if (c == '(') stack[++top] = c;\r
        else if (c == ')') {\r
            while (top != -1 && stack[top] != '(') postfix[k++] = stack[top--];\r
            top--;\r
        } else {\r
            while (top != -1 && prec(c) <= prec(stack[top])) postfix[k++] = stack[top--];\r
            stack[++top] = c;\r
        }\r
    }\r
    while (top != -1) postfix[k++] = stack[top--];\r
    postfix[k] = '\\0';\r
}\r
\r
int main() {\r
    char infix[] = "a+b*(c^d-e)"; char postfix[100];\r
    printf("--- Infix to Postfix Shunting-Yard ---\\nInfix  : %s\\n", infix);\r
    infix_to_postfix(infix, postfix);\r
    printf("Postfix: %s\\n", postfix);\r
    return 0;\r
}\r
`,xe=`#include <stdio.h>\r
#include <ctype.h>\r
\r
int evaluate_postfix(const char *expr) {\r
    int stack[100], top = -1;\r
    for (int i = 0; expr[i] != '\\0'; i++) {\r
        if (isdigit(expr[i])) stack[++top] = expr[i] - '0';\r
        else {\r
            int val2 = stack[top--];\r
            int val1 = stack[top--];\r
            switch (expr[i]) {\r
                case '+': stack[++top] = val1 + val2; break;\r
                case '-': stack[++top] = val1 - val2; break;\r
                case '*': stack[++top] = val1 * val2; break;\r
                case '/': stack[++top] = val1 / val2; break;\r
            }\r
        }\r
    }\r
    return stack[top];\r
}\r
\r
int main() {\r
    char expr[] = "231*+9-"; // 2 + (3*1) - 9 = 5 - 9 = -4\r
    printf("--- Postfix Expression Evaluator ---\\nExpression: %s\\nEvaluated Result = %d\\n", expr, evaluate_postfix(expr));\r
    return 0;\r
}\r
`,fe=`#include <stdio.h>\r
#define N 100\r
\r
typedef struct {\r
    int s1[N], s2[N];\r
    int t1, t2;\r
} QueueTwoStacks;\r
\r
void init_q2s(QueueTwoStacks *q) { q->t1 = -1; q->t2 = -1; }\r
\r
void enqueue_q2s(QueueTwoStacks *q, int val) { q->s1[++(q->t1)] = val; }\r
\r
int dequeue_q2s(QueueTwoStacks *q) {\r
    if (q->t2 == -1) {\r
        while (q->t1 != -1) q->s2[++(q->t2)] = q->s1[(q->t1)--];\r
    }\r
    if (q->t2 == -1) return -1;\r
    return q->s2[(q->t2)--];\r
}\r
\r
int main() {\r
    QueueTwoStacks q; init_q2s(&q);\r
    printf("--- Queue using Two Stacks ---\\n");\r
    enqueue_q2s(&q, 10); enqueue_q2s(&q, 20);\r
    printf("Dequeued: %d\\n", dequeue_q2s(&q));\r
    enqueue_q2s(&q, 30);\r
    printf("Dequeued: %d\\n", dequeue_q2s(&q));\r
    return 0;\r
}\r
`,ge=`#include <stdio.h>\r
#define N 100\r
\r
typedef struct {\r
    int q1[N], q2[N];\r
    int f1, r1, f2, r2;\r
} StackTwoQueues;\r
\r
void init_s2q(StackTwoQueues *s) { s->f1 = 0; s->r1 = -1; s->f2 = 0; s->r2 = -1; }\r
\r
void push_s2q(StackTwoQueues *s, int val) {\r
    s->q2[++(s->r2)] = val;\r
    while (s->f1 <= s->r1) s->q2[++(s->r2)] = s->q1[(s->f1)++];\r
    // Swap q1 and q2\r
    for (int i = s->f2; i <= s->r2; i++) s->q1[i - s->f2] = s->q2[i];\r
    s->f1 = 0; s->r1 = s->r2 - s->f2;\r
    s->f2 = 0; s->r2 = -1;\r
}\r
\r
int pop_s2q(StackTwoQueues *s) {\r
    if (s->f1 > s->r1) return -1;\r
    return s->q1[(s->f1)++];\r
}\r
\r
int main() {\r
    StackTwoQueues s; init_s2q(&s);\r
    printf("--- Stack using Two Queues ---\\n");\r
    push_s2q(&s, 10); push_s2q(&s, 20); push_s2q(&s, 30);\r
    printf("Popped: %d\\n", pop_s2q(&s));\r
    return 0;\r
}\r
`,be=`#include <stdio.h>\r
\r
void next_greater_element(int arr[], int n) {\r
    int stack[100], top = -1;\r
    int nge[100];\r
\r
    for (int i = n - 1; i >= 0; i--) {\r
        while (top != -1 && stack[top] <= arr[i]) top--;\r
        nge[i] = (top == -1) ? -1 : stack[top];\r
        stack[++top] = arr[i];\r
    }\r
\r
    printf("--- Next Greater Element (Monotonic Stack) ---\\n");\r
    for (int i = 0; i < n; i++) printf("Element %2d -> NGE = %d\\n", arr[i], nge[i]);\r
}\r
\r
int main() {\r
    int arr[] = {4, 5, 2, 25, 7, 18};\r
    int n = sizeof(arr) / sizeof(arr[0]);\r
    next_greater_element(arr, n);\r
    return 0;\r
}\r
`,ke=`#include <stdio.h>\r
\r
void daily_temperatures(int temp[], int n, int ans[]) {\r
    int stack[100], top = -1;\r
    for (int i = 0; i < n; i++) {\r
        while (top != -1 && temp[i] > temp[stack[top]]) {\r
            int idx = stack[top--];\r
            ans[idx] = i - idx;\r
        }\r
        stack[++top] = i;\r
    }\r
    while (top != -1) ans[stack[top--]] = 0;\r
}\r
\r
int main() {\r
    int temp[] = {73, 74, 75, 71, 69, 72, 76, 73};\r
    int n = 8, ans[8];\r
    printf("--- Daily Temperatures / Next Warmer Day ---\\n");\r
    daily_temperatures(temp, n, ans);\r
    printf("Days to wait: [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", ans[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,ye=`#include <stdio.h>\r
\r
int can_complete_circuit(int gas[], int cost[], int n) {\r
    int total_surplus = 0, curr_surplus = 0, start_idx = 0;\r
    for (int i = 0; i < n; i++) {\r
        total_surplus += gas[i] - cost[i];\r
        curr_surplus += gas[i] - cost[i];\r
        if (curr_surplus < 0) {\r
            start_idx = i + 1;\r
            curr_surplus = 0;\r
        }\r
    }\r
    return (total_surplus >= 0) ? start_idx : -1;\r
}\r
\r
int main() {\r
    int gas[]  = {1, 2, 3, 4, 5};\r
    int cost[] = {3, 4, 5, 1, 2};\r
    int n = 5;\r
    printf("--- Gas Station Circular Circuit ---\\n");\r
    int start = can_complete_circuit(gas, cost, n);\r
    if (start != -1) printf("Starting Gas Station Index = %d\\n", start);\r
    else printf("Cannot complete circuit.\\n");\r
    return 0;\r
}\r
`,we=`#include <stdio.h>\r
\r
void first_non_repeating(const char *stream) {\r
    int freq[256] = {0};\r
    char q[100]; int front = 0, rear = -1;\r
\r
    printf("--- First Non-Repeating Character in Stream ---\\n");\r
    for (int i = 0; stream[i] != '\\0'; i++) {\r
        char ch = stream[i];\r
        freq[(unsigned char)ch]++;\r
        q[++rear] = ch;\r
\r
        while (front <= rear && freq[(unsigned char)q[front]] > 1) front++;\r
        if (front <= rear) printf("Read '%c' -> First Non-Repeating: '%c'\\n", ch, q[front]);\r
        else printf("Read '%c' -> First Non-Repeating: -1\\n", ch);\r
    }\r
}\r
\r
int main() {\r
    const char *stream = "aabccxb";\r
    first_non_repeating(stream);\r
    return 0;\r
}\r
`,ve=`#include <stdio.h>\r
\r
void sort_stack(int s[], int *top) {\r
    int tmp_stack[100]; int tmp_top = -1;\r
    while (*top != -1) {\r
        int temp = s[(*top)--];\r
        while (tmp_top != -1 && tmp_stack[tmp_top] > temp) {\r
            s[++(*top)] = tmp_stack[tmp_top--];\r
        }\r
        tmp_stack[++tmp_top] = temp;\r
    }\r
    while (tmp_top != -1) s[++(*top)] = tmp_stack[tmp_top--];\r
}\r
\r
int main() {\r
    int s[] = {34, 3, 31, 98, 92, 23};\r
    int top = 5;\r
    printf("--- Sort Stack using Auxiliary Stack ---\\n");\r
    sort_stack(s, &top);\r
    printf("Sorted Stack (Top to Bottom): ");\r
    while (top != -1) printf("%d ", s[top--]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,Se=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct Node {\r
    int data;\r
    struct Node *next;\r
} Node;\r
\r
typedef struct {\r
    Node *top;\r
} LinkedStack;\r
\r
void push_link(LinkedStack *s, int val) {\r
    Node *n = (Node*)malloc(sizeof(Node));\r
    n->data = val; n->next = s->top;\r
    s->top = n;\r
}\r
\r
int pop_link(LinkedStack *s) {\r
    if (!s->top) return -1;\r
    Node *temp = s->top;\r
    int val = temp->data;\r
    s->top = s->top->next;\r
    free(temp);\r
    return val;\r
}\r
\r
int main() {\r
    LinkedStack s = {NULL};\r
    printf("--- Linked List Stack ---\\n");\r
    push_link(&s, 100); push_link(&s, 200);\r
    printf("Popped: %d\\n", pop_link(&s));\r
    return 0;\r
}\r
`,Ne=`#include <stdio.h>\r
\r
void sliding_window_max(int arr[], int n, int k) {\r
    int deque[100]; int front = 0, rear = -1;\r
    printf("--- Sliding Window Maximum (Monotonic Deque) ---\\nWindow Maxima (K=%d): [ ", k);\r
    for (int i = 0; i < n; i++) {\r
        if (front <= rear && deque[front] <= i - k) front++;\r
        while (front <= rear && arr[deque[rear]] <= arr[i]) rear--;\r
        deque[++rear] = i;\r
        if (i >= k - 1) printf("%d ", arr[deque[front]]);\r
    }\r
    printf("]\\n");\r
}\r
\r
int main() {\r
    int arr[] = {1, 3, -1, -3, 5, 3, 6, 7};\r
    int n = 8, k = 3;\r
    sliding_window_max(arr, n, k);\r
    return 0;\r
}\r
`,_e=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int largest_rectangle_area(int heights[], int n) {\r
    int stack[100], top = -1;\r
    int max_area = 0;\r
    for (int i = 0; i <= n; i++) {\r
        int h = (i == n) ? 0 : heights[i];\r
        while (top != -1 && heights[stack[top]] >= h) {\r
            int height = heights[stack[top--]];\r
            int width = (top == -1) ? i : (i - stack[top] - 1);\r
            max_area = max(max_area, height * width);\r
        }\r
        stack[++top] = i;\r
    }\r
    return max_area;\r
}\r
\r
int main() {\r
    int heights[] = {2, 1, 5, 6, 2, 3};\r
    int n = 6;\r
    printf("--- Largest Rectangle in Histogram ---\\n");\r
    printf("Maximum Rectangular Area = %d\\n", largest_rectangle_area(heights, n));\r
    return 0;\r
}\r
`,Ce=`#include <stdio.h>\r
\r
#define R 4\r
#define C 4\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int max_hist(int row[], int n) {\r
    int stack[100], top = -1, max_area = 0;\r
    for (int i = 0; i <= n; i++) {\r
        int h = (i == n) ? 0 : row[i];\r
        while (top != -1 && row[stack[top]] >= h) {\r
            int height = row[stack[top--]];\r
            int width = (top == -1) ? i : (i - stack[top] - 1);\r
            max_area = max(max_area, height * width);\r
        }\r
        stack[++top] = i;\r
    }\r
    return max_area;\r
}\r
\r
int maximal_rectangle(int matrix[R][C]) {\r
    int max_area = 0;\r
    int heights[C];\r
    for (int j = 0; j < C; j++) heights[j] = 0;\r
\r
    for (int i = 0; i < R; i++) {\r
        for (int j = 0; j < C; j++) {\r
            heights[j] = (matrix[i][j] == 1) ? heights[j] + 1 : 0;\r
        }\r
        max_area = max(max_area, max_hist(heights, C));\r
    }\r
    return max_area;\r
}\r
\r
int main() {\r
    int matrix[R][C] = {\r
        {1, 0, 1, 0},\r
        {1, 0, 1, 1},\r
        {1, 1, 1, 1},\r
        {1, 0, 0, 1}\r
    };\r
    printf("--- Maximal Rectangle in Binary Matrix ---\\n");\r
    printf("Maximal Rectangle Area = %d\\n", maximal_rectangle(matrix));\r
    return 0;\r
}\r
`,je=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
#define RING_SIZE 4\r
\r
typedef struct {\r
    int buffer[RING_SIZE];\r
    volatile int head;\r
    volatile int tail;\r
} RingBuffer;\r
\r
void init_ring(RingBuffer *r) { r->head = 0; r->tail = 0; }\r
\r
bool ring_push(RingBuffer *r, int val) {\r
    int next = (r->head + 1) % RING_SIZE;\r
    if (next == r->tail) return false; // Buffer Full\r
    r->buffer[r->head] = val;\r
    r->head = next;\r
    return true;\r
}\r
\r
bool ring_pop(RingBuffer *r, int *val) {\r
    if (r->head == r->tail) return false; // Buffer Empty\r
    *val = r->buffer[r->tail];\r
    r->tail = (r->tail + 1) % RING_SIZE;\r
    return true;\r
}\r
\r
int main() {\r
    RingBuffer ring; init_ring(&ring);\r
    printf("--- Lock-Free Circular Ring Buffer ---\\n");\r
    ring_push(&ring, 100); ring_push(&ring, 200);\r
    int val;\r
    if (ring_pop(&ring, &val)) printf("Popped from Ring: %d\\n", val);\r
    return 0;\r
}\r
`,Ee=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <ctype.h>\r
\r
typedef struct ENode {\r
    char data;\r
    struct ENode *left, *right;\r
} ENode;\r
\r
ENode* create_node(char val) {\r
    ENode *n = (ENode*)malloc(sizeof(ENode));\r
    n->data = val; n->left = NULL; n->right = NULL;\r
    return n;\r
}\r
\r
ENode* build_expression_tree(const char *postfix) {\r
    ENode *stack[100]; int top = -1;\r
    for (int i = 0; postfix[i] != '\\0'; i++) {\r
        char ch = postfix[i];\r
        if (isalnum(ch)) {\r
            stack[++top] = create_node(ch);\r
        } else {\r
            ENode *n = create_node(ch);\r
            n->right = stack[top--];\r
            n->left = stack[top--];\r
            stack[++top] = n;\r
        }\r
    }\r
    return stack[top];\r
}\r
\r
int eval_tree(ENode *root) {\r
    if (!root->left && !root->right) return root->data - '0';\r
    int l = eval_tree(root->left);\r
    int r = eval_tree(root->right);\r
    switch (root->data) {\r
        case '+': return l + r;\r
        case '-': return l - r;\r
        case '*': return l * r;\r
        case '/': return l / r;\r
    }\r
    return 0;\r
}\r
\r
int main() {\r
    const char *postfix = "53+82/*"; // (5+3) * (8/2) = 8 * 4 = 32\r
    printf("--- Expression Tree Construction & Evaluation ---\\nPostfix: %s\\n", postfix);\r
    ENode *root = build_expression_tree(postfix);\r
    printf("Tree Evaluated Result = %d\\n", eval_tree(root));\r
    return 0;\r
}\r
`,Ie=`#include <stdio.h>\r
\r
#define N 100\r
\r
typedef struct {\r
    int val_stack[N], min_stack[N], max_stack[N];\r
    int top;\r
} MinMaxStack;\r
\r
void init_minmax(MinMaxStack *s) { s->top = -1; }\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
int min(int a, int b) { return (a < b) ? a : b; }\r
\r
void push_minmax(MinMaxStack *s, int val) {\r
    s->top++;\r
    s->val_stack[s->top] = val;\r
    if (s->top == 0) {\r
        s->min_stack[s->top] = val;\r
        s->max_stack[s->top] = val;\r
    } else {\r
        s->min_stack[s->top] = min(val, s->min_stack[s->top - 1]);\r
        s->max_stack[s->top] = max(val, s->max_stack[s->top - 1]);\r
    }\r
}\r
\r
int get_min(MinMaxStack *s) { return s->min_stack[s->top]; }\r
int get_max(MinMaxStack *s) { return s->max_stack[s->top]; }\r
\r
int main() {\r
    MinMaxStack s; init_minmax(&s);\r
    printf("--- O(1) Min-Max Stack Engine ---\\n");\r
    push_minmax(&s, 10); push_minmax(&s, 40); push_minmax(&s, 5); push_minmax(&s, 30);\r
    printf("Current Min = %d, Current Max = %d\\n", get_min(&s), get_max(&s));\r
    return 0;\r
}\r
`,Oe=`#include <stdio.h>\r
#include <string.h>\r
\r
void reverse_string(char *str) {\r
    int n = strlen(str);\r
    char stack[100];\r
    int top = -1;\r
\r
    for (int i = 0; i < n; i++) stack[++top] = str[i];\r
    for (int i = 0; i < n; i++) str[i] = stack[top--];\r
}\r
\r
int main() {\r
    char str[] = "ANTIGRAVITY";\r
    printf("--- String Reversal using Stack ---\\nBefore: %s\\n", str);\r
    reverse_string(str);\r
    printf("After : %s\\n", str);\r
    return 0;\r
}\r
`,qe=`#include <stdio.h>\r
#include <stdbool.h>\r
#include <string.h>\r
\r
bool is_balanced(const char *expr) {\r
    char stack[100];\r
    int top = -1;\r
    for (int i = 0; expr[i] != '\\0'; i++) {\r
        char ch = expr[i];\r
        if (ch == '(' || ch == '{' || ch == '[') stack[++top] = ch;\r
        else if (ch == ')' || ch == '}' || ch == ']') {\r
            if (top == -1) return false;\r
            char last = stack[top--];\r
            if ((ch == ')' && last != '(') ||\r
                (ch == '}' && last != '{') ||\r
                (ch == ']' && last != '[')) return false;\r
        }\r
    }\r
    return top == -1;\r
}\r
\r
int main() {\r
    const char *expr1 = "{[()]}";\r
    const char *expr2 = "{[(])}";\r
    printf("--- Balanced Parentheses Matcher ---\\n");\r
    printf("%s -> %s\\n", expr1, is_balanced(expr1) ? "Balanced" : "Unbalanced");\r
    printf("%s -> %s\\n", expr2, is_balanced(expr2) ? "Balanced" : "Unbalanced");\r
    return 0;\r
}\r
`,Ae=`#include <stdio.h>\r
#define CAPACITY 5\r
\r
typedef struct {\r
    int data[CAPACITY];\r
    int front, rear;\r
} ArrayQueue;\r
\r
void init_queue(ArrayQueue *q) { q->front = 0; q->rear = -1; }\r
\r
void enqueue(ArrayQueue *q, int val) {\r
    if (q->rear == CAPACITY - 1) { printf("Queue Full!\\n"); return; }\r
    q->data[++(q->rear)] = val;\r
}\r
\r
int dequeue(ArrayQueue *q) {\r
    if (q->front > q->rear) { printf("Queue Empty!\\n"); return -1; }\r
    return q->data[(q->front)++];\r
}\r
\r
int main() {\r
    ArrayQueue q; init_queue(&q);\r
    printf("--- Standard Linear Queue ---\\n");\r
    enqueue(&q, 10); enqueue(&q, 20); enqueue(&q, 30);\r
    printf("Dequeued: %d\\n", dequeue(&q));\r
    return 0;\r
}\r
`,Te=`#include <stdio.h>\r
#define N 5\r
\r
typedef struct {\r
    int data[N];\r
    int front, rear, count;\r
} CircularQueue;\r
\r
void init_circular(CircularQueue *q) { q->front = 0; q->rear = -1; q->count = 0; }\r
\r
void enqueue_c(CircularQueue *q, int val) {\r
    if (q->count == N) { printf("Circular Queue Full!\\n"); return; }\r
    q->rear = (q->rear + 1) % N;\r
    q->data[q->rear] = val;\r
    q->count++;\r
}\r
\r
int dequeue_c(CircularQueue *q) {\r
    if (q->count == 0) { printf("Circular Queue Empty!\\n"); return -1; }\r
    int val = q->data[q->front];\r
    q->front = (q->front + 1) % N;\r
    q->count--;\r
    return val;\r
}\r
\r
int main() {\r
    CircularQueue q; init_circular(&q);\r
    printf("--- Circular Queue ADT ---\\n");\r
    enqueue_c(&q, 10); enqueue_c(&q, 20); enqueue_c(&q, 30);\r
    printf("Dequeued: %d\\n", dequeue_c(&q));\r
    enqueue_c(&q, 40); enqueue_c(&q, 50); enqueue_c(&q, 60);\r
    return 0;\r
}\r
`,Pe=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct Node {\r
    int data;\r
    struct Node *next;\r
} Node;\r
\r
typedef struct {\r
    Node *front, *rear;\r
} LinkedQueue;\r
\r
void enqueue_link(LinkedQueue *q, int val) {\r
    Node *n = (Node*)malloc(sizeof(Node));\r
    n->data = val; n->next = NULL;\r
    if (!q->rear) { q->front = q->rear = n; return; }\r
    q->rear->next = n; q->rear = n;\r
}\r
\r
int dequeue_link(LinkedQueue *q) {\r
    if (!q->front) return -1;\r
    Node *temp = q->front;\r
    int val = temp->data;\r
    q->front = q->front->next;\r
    if (!q->front) q->rear = NULL;\r
    free(temp);\r
    return val;\r
}\r
\r
int main() {\r
    LinkedQueue q = {NULL, NULL};\r
    printf("--- Linked List Queue ---\\n");\r
    enqueue_link(&q, 10); enqueue_link(&q, 20);\r
    printf("Dequeued: %d\\n", dequeue_link(&q));\r
    return 0;\r
}\r
`,Le=`#include <stdio.h>\r
#define N 5\r
\r
typedef struct {\r
    int arr[N];\r
    int front, rear, size;\r
} Deque;\r
\r
void init_deque(Deque *d) { d->front = -1; d->rear = 0; d->size = 0; }\r
\r
void push_front(Deque *d, int val) {\r
    if (d->size == N) { printf("Deque Full!\\n"); return; }\r
    if (d->front == -1) { d->front = 0; d->rear = 0; }\r
    else d->front = (d->front - 1 + N) % N;\r
    d->arr[d->front] = val;\r
    d->size++;\r
}\r
\r
void push_back(Deque *d, int val) {\r
    if (d->size == N) { printf("Deque Full!\\n"); return; }\r
    if (d->front == -1) { d->front = 0; d->rear = 0; }\r
    else d->rear = (d->rear + 1) % N;\r
    d->arr[d->rear] = val;\r
    d->size++;\r
}\r
\r
int main() {\r
    Deque d; init_deque(&d);\r
    printf("--- Double-Ended Queue (Deque) ---\\n");\r
    push_front(&d, 10); push_back(&d, 20); push_front(&d, 5);\r
    printf("Front Element: %d, Rear Element: %d\\n", d.arr[d.front], d.arr[d.rear]);\r
    return 0;\r
}\r
`,Fe=`#include <stdio.h>\r
\r
void reverse_first_k(int q[], int n, int k) {\r
    if (k > n || k <= 0) return;\r
    int stack[100], top = -1;\r
\r
    for (int i = 0; i < k; i++) stack[++top] = q[i];\r
    for (int i = 0; i < k; i++) q[i] = stack[top--];\r
}\r
\r
int main() {\r
    int q[] = {10, 20, 30, 40, 50};\r
    int n = 5, k = 3;\r
    printf("--- Reverse First K Queue Elements ---\\nBefore: [ 10 20 30 40 50 ]\\n");\r
    reverse_first_k(q, n, k);\r
    printf("After (K=3): [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", q[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,Me="DSA Module 1.3: Stacks, Queues & Priority Buffers",Re="Data Structures & Algorithms in C",Be="University & Industrial Standards",De=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],Ue={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},Qe=JSON.parse('[{"projectId":"STACK_QUEUE_001","title":"Fixed-Size Array Stack ADT with Overflow & Underflow Protection","difficulty":"Beginner","description":"A Stack is a Last-In, First-Out (LIFO) abstract data type where insertions (`push`) and deletions (`pop`) occur exclusively at the `top` index. In this project, you will build a Fixed-Size Array Stack in C. You will maintain a `top` integer index initialized to `-1`. When pushing, your program verifies that `top < MAX - 1` to prevent Stack Overflow; when popping, it verifies `top >= 0` to prevent Stack Underflow. You will implement `peek()` to inspect top values without removal.","learningOutcome":"LIFO Invariant, Stack Top Indexing & Overflow/Underflow Guarding","exampleText":"Push 10, Push 20, Push 30, Pop","exampleOutput":"--- Array Stack ADT ---\\nPushed: 10\\nPushed: 20\\nPushed: 30\\nPopped: 30","logicExplanation":"1. **Initialize**: Set `top = -1`.\\n2. **Push**: Check `top < MAX - 1`, increment `top++`, assign `data[top] = val`.\\n3. **Pop**: Check `top >= 0`, return `data[top--]`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `push()` & `pop()`: Enforce LIFO stack rules with overflow/underflow checks."},{"projectId":"STACK_QUEUE_002","title":"Dynamic Linked List Stack Implementation (Zero-Capacity Limit)","difficulty":"Beginner","description":"Fixed-size array stacks fail when input size is unknown. A Linked List Stack allocates nodes dynamically on the heap, allowing the stack to grow dynamically without capacity limits until system RAM is exhausted. In this project, you will implement a Linked Stack in C. `push()` allocates a node and prepends it to `top` in O(1) time (`n->next = top; top = n;`), while `pop()` removes `top`, updates `top = top->next`, and frees heap memory.","learningOutcome":"Dynamic Heap Stacks, O(1) Push/Pop via Head Relinking & Unlimited Buffer Growth","exampleText":"Push 100, Push 200, Pop","exampleOutput":"--- Linked List Stack ---\\nPopped: 200","logicExplanation":"1. **Push**: Allocate node, `n->next = top`, set `top = n`.\\n2. **Pop**: Save `temp = top`, update `top = top->next`, `free(temp)`.","answerFile":"./answers/answer2.c","codeExplanation":"1. `push_link()` & `pop_link()`: Dynamic linked stack operations."},{"projectId":"STACK_QUEUE_003","title":"String Reversal using Stack LIFO Principle","difficulty":"Beginner","description":"Because a stack reverses the arrival sequence of elements (LIFO), pushing all characters of a string into a stack and popping them sequentially produces a perfectly reversed string! In this project, you will write a String Reversal Tool in C. Iterate through the string, pushing characters onto a character stack. Then pop characters one by one to overwrite the original string, demonstrating practical LIFO properties.","learningOutcome":"LIFO Sequence Inversion, Character Stack Buffers & In-Place String Modification","exampleText":"Input: ANTIGRAVITY","exampleOutput":"--- String Reversal using Stack ---\\nBefore: ANTIGRAVITY\\nAfter : YTIVARGINAT","logicExplanation":"1. **Push Pass**: Push each char `str[i]` to `stack[++top]`.\\n2. **Pop Pass**: Pop `stack[top--]` back into `str[i]`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `reverse_string()`: Reverses string using character stack."},{"projectId":"STACK_QUEUE_004","title":"Balanced Parentheses & Brackets Matcher","difficulty":"Beginner","description":"Compilers and text editors use stacks to verify whether expression brackets (`()`, `{}`, `[]`) are correctly paired and nested. In this project, you will construct a Syntax Bracket Matcher in C. Scan the string: when encountering an opening bracket, push it onto the stack; when encountering a closing bracket, pop the top character and check if it matches the closing bracket type. If the stack is empty at the end, the string is balanced.","learningOutcome":"Syntax Parsing, Nested Bracket Matching & Stack Error State Handling","exampleText":"{[()]} vs {[(])}","exampleOutput":"--- Balanced Parentheses Matcher ---\\n{[()]} → Balanced\\n{[(])} → Unbalanced","logicExplanation":"1. **Opening**: Push `(`, `{`, `[` onto stack.\\n2. **Closing**: Pop top and verify matching pair type.\\n3. **Validation**: Return true if stack is empty after scanning.","answerFile":"./answers/answer4.c","codeExplanation":"1. `is_balanced()`: Validates bracket pairing syntax."},{"projectId":"STACK_QUEUE_005","title":"Standard Linear Queue ADT using Array","difficulty":"Beginner","description":"A Queue is a First-In, First-Out (FIFO) data structure where items are inserted at `rear` (`enqueue`) and removed from `front` (`dequeue`). In this project, you will implement a Linear Array Queue in C with `front` and `rear` indices. You will observe how standard linear array queues suffer from false overflow when `rear` reaches capacity despite freed slots at `front`.","learningOutcome":"FIFO Invariant, Front/Rear Pointer Movement & Linear Queue Memory Drift","exampleText":"Enqueue 10, 20, 30, Dequeue","exampleOutput":"--- Standard Linear Queue ---\\nDequeued: 10","logicExplanation":"1. **Enqueue**: Increment `rear++`, `data[rear] = val`.\\n2. **Dequeue**: Return `data[front++]`.","answerFile":"./answers/answer5.c","codeExplanation":"1. `enqueue()` & `dequeue()`: Linear FIFO queue operations."},{"projectId":"STACK_QUEUE_006","title":"Circular Queue ADT with Modulo Index Arithmetic","difficulty":"Beginner","description":"Linear queues waste memory when items are dequeued. A Circular Queue wraps `rear` and `front` around to index 0 using modulo arithmetic: `idx = (idx + 1) % N`, turning memory into a continuous ring buffer. In this project, you will construct a Circular Queue in C that eliminates memory waste and recycles dequeued slots in O(1) time.","learningOutcome":"Circular Buffer Wraparound, Modulo Index Math & Memory Recycling","exampleText":"Enqueue 10..50, Dequeue, Enqueue 60","exampleOutput":"--- Circular Queue ADT ---\\nDequeued: 10","logicExplanation":"1. **Circular Advance**: `rear = (rear + 1) % N`, `front = (front + 1) % N`.\\n2. **Full Condition**: `count == N`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `enqueue_c()` & `dequeue_c()`: Modulo circular queue implementation."},{"projectId":"STACK_QUEUE_007","title":"Linked List Queue Implementation (Zero-Overflow Capacity)","difficulty":"Beginner","description":"Like dynamic stacks, a Linked Queue dynamically grows node by node. Maintain `front` and `rear` pointers: `enqueue()` appends to `rear` in O(1) time, while `dequeue()` removes from `front` in O(1) time and frees node memory. In this project, you will build a dynamic Linked Queue in C.","learningOutcome":"Dynamic FIFO Queue, Dual Front/Rear Relinking & Zero Overflow Limit","exampleText":"Enqueue 10, 20, Dequeue","exampleOutput":"--- Linked List Queue ---\\nDequeued: 10","logicExplanation":"1. **Enqueue**: Append to `rear->next`, update `rear`.\\n2. **Dequeue**: Remove `front`, update `front = front->next`, `free()` old front.","answerFile":"./answers/answer7.c","codeExplanation":"1. `enqueue_link()` & `dequeue_link()`: Dynamic linked queue operations."},{"projectId":"STACK_QUEUE_008","title":"Double-Ended Queue (Deque) Array Implementation","difficulty":"Beginner","description":"A Deque (Double-Ended Queue) allows insertion and deletion at BOTH ends (`push_front`, `push_back`, `pop_front`, `pop_back`). In this project, you will implement a Circular Array Deque in C, enabling O(1) operations at both boundaries.","learningOutcome":"Bi-Directional Queue Buffers, Deque Boundary Manipulation & Index Wraparound","exampleText":"Push Front 10, Push Back 20, Push Front 5","exampleOutput":"--- Double-Ended Queue (Deque) ---\\nFront Element: 5, Rear Element: 20","logicExplanation":"1. **Front Operations**: `front = (front - 1 + N) % N`.\\n2. **Back Operations**: `rear = (rear + 1) % N`.","answerFile":"./answers/answer8.c","codeExplanation":"1. `push_front()` & `push_back()`: Dual-ended deque operations."},{"projectId":"STACK_QUEUE_009","title":"Reverse First K Elements of a Queue","difficulty":"Beginner","description":"Given a queue and an integer K, reverse the order of the first K elements while keeping remaining elements in original relative order. In this project, you will implement K-Element Queue Reversal in C by dequeueing K elements onto an auxiliary stack and enqueueing them back.","learningOutcome":"Auxiliary Stack Data Transfer, Queue Subsegment Reversal & Data Stream Formatting","exampleText":"Queue [10, 20, 30, 40, 50], K=3","exampleOutput":"--- Reverse First K Queue Elements ---\\nBefore: [ 10 20 30 40 50 ]\\nAfter (K=3): [ 30 20 10 40 50 ]","logicExplanation":"1. **Stack Dequeue**: Dequeue K items into stack.\\n2. **Stack Pop**: Pop stack items back into queue.","answerFile":"./answers/answer9.c","codeExplanation":"1. `reverse_first_k()`: Reverses first K queue items using stack buffer."},{"projectId":"STACK_QUEUE_010","title":"Stack Min Tracker in O(1) Time Complexity","difficulty":"Beginner","description":"Standard minimum searches take O(N) time. A Min Stack design tracks the minimum element in constant O(1) time using an auxiliary `min_stack` that records the running minimum at every push operation. In this project, you will build an O(1) Min Stack in C.","learningOutcome":"Auxiliary State Tracking, Running Minimum Invariants & O(1) Query Complexity","exampleText":"Push 18, 19, 29, 15","exampleOutput":"--- O(1) Min Stack Engine ---\\nCurrent Min: 15","logicExplanation":"1. **Dual Stack**: `main_stack` stores values, `min_stack` stores current min.\\n2. **Push Logic**: Push to `min_stack` if `val <= min_stack[top]`.","answerFile":"./answers/answer10.c","codeExplanation":"1. `push_min()` & `get_min()`: Maintains O(1) minimum query stack."},{"projectId":"STACK_QUEUE_011","title":"Infix to Postfix Expression Conversion Engine (Shunting-Yard Algorithm)","difficulty":"Intermediate","description":"Computers evaluate math expressions in Postfix (Reverse Polish Notation) to eliminate parenthesis ambiguity. Dijkstra\'s Shunting-Yard Algorithm converts Infix (`a+b*c`) to Postfix (`abc*+`) using an operator stack and precedence rules. In this project, you will build a Shunting-Yard Converter in C.","learningOutcome":"Shunting-Yard Algorithm, Operator Precedence Rules & Expression Parsing","exampleText":"Infix: a+b*(c^d-e)","exampleOutput":"--- Infix to Postfix Shunting-Yard ---\\nInfix  : a+b*(c^d-e)\\nPostfix: abcd^e-*+","logicExplanation":"1. **Operand**: Append directly to output.\\n2. **Operator**: Pop operators of higher/equal precedence to output, then push current operator.","answerFile":"./answers/answer11.c","codeExplanation":"1. `infix_to_postfix()`: Converts mathematical infix string to postfix RPN format."},{"projectId":"STACK_QUEUE_012","title":"Postfix Expression Evaluator using Stack","difficulty":"Intermediate","description":"Evaluating a Postfix expression (`231*+9-`) is performed using an operand stack. Scan tokens from left to right: if operand, push to stack; if operator, pop two operands, perform operation, and push result back. In this project, you will build a Postfix Evaluator in C.","learningOutcome":"Postfix RPN Evaluation, Stack Operand Operations & Compiler Expression Execution","exampleText":"Postfix: 231*+9-","exampleOutput":"--- Postfix Expression Evaluator ---\\nExpression: 231*+9-\\nEvaluated Result = -4","logicExplanation":"1. **Operand**: Push integer value to stack.\\n2. **Operator**: Pop `op2` and `op1`, compute `op1 op op2`, push result.","answerFile":"./answers/answer12.c","codeExplanation":"1. `evaluate_postfix()`: Computes mathematical value of postfix string."},{"projectId":"STACK_QUEUE_013","title":"Implement Queue using Two Stacks","difficulty":"Intermediate","description":"A FIFO Queue can be simulated using two LIFO Stacks (`stack_in` and `stack_out`). `enqueue` pushes to `stack_in`. `dequeue` pops from `stack_out`; if `stack_out` is empty, pop all items from `stack_in` into `stack_out` (reversing LIFO twice to recreate FIFO!). In this project, you will build a Queue from Two Stacks in C.","learningOutcome":"Double LIFO Inversion to FIFO, Amortized O(1) Operations & Dual Stack State","exampleText":"Enqueue 10, 20, Dequeue, Enqueue 30","exampleOutput":"--- Queue using Two Stacks ---\\nDequeued: 10\\nDequeued: 20","logicExplanation":"1. **Push**: Always push to `stack_in`.\\n2. **Pop**: If `stack_out` empty, transfer all from `stack_in` to `stack_out`, then pop `stack_out`.","answerFile":"./answers/answer13.c","codeExplanation":"1. `enqueue_q2s()` & `dequeue_q2s()`: Recreates FIFO queue behavior using 2 stacks."},{"projectId":"STACK_QUEUE_014","title":"Implement Stack using Two Queues","difficulty":"Intermediate","description":"A LIFO Stack can be simulated using two FIFO Queues. When pushing a new element into `q2`, dequeue all elements from `q1` into `q2`, then swap `q1` and `q2`. In this project, you will build a Stack from Two Queues in C.","learningOutcome":"FIFO to LIFO State Transformation, Queue Swapping & Functional Data Structure Simulation","exampleText":"Push 10, 20, 30, Pop","exampleOutput":"--- Stack using Two Queues ---\\nPopped: 30","logicExplanation":"1. **Push**: Enqueue `val` to `q2`, move all `q1` items to `q2`, swap `q1` & `q2`.\\n2. **Pop**: Dequeue from `q1`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `push_s2q()` & `pop_s2q()`: Simulates LIFO stack using 2 queues."},{"projectId":"STACK_QUEUE_015","title":"Next Greater Element (NGE) using Monotonic Stack","difficulty":"Intermediate","description":"For each element in an array, find the first element to its right that is strictly greater. Brute force takes O(N^2) time. A Monotonic Decreasing Stack solves this in linear O(N) time! Iterate right-to-left, popping stack elements smaller than `arr[i]`. In this project, you will build a Monotonic NGE Engine in C.","learningOutcome":"Monotonic Stack Pattern, Linear O(N) Next Element Search & Stack Pruning","exampleText":"Input: [4, 5, 2, 25, 7, 18]","exampleOutput":"--- Next Greater Element (Monotonic Stack) ---\\nElement  4 → NGE = 5\\nElement  5 → NGE = 25\\nElement  2 → NGE = 25\\nElement 25 → NGE = -1","logicExplanation":"1. **Right-to-Left**: Loop `i` from `N-1` down to 0.\\n2. **Pop Smaller**: Pop stack while `stack[top] <= arr[i]`.\\n3. **Set NGE**: `NGE[i] = stack[top]`, then push `arr[i]`.","answerFile":"./answers/answer15.c","codeExplanation":"1. `next_greater_element()`: Computes NGE array using monotonic stack in O(N) time."},{"projectId":"STACK_QUEUE_016","title":"Daily Temperatures / Next Warmer Day Index Finder","difficulty":"Intermediate","description":"Given an array of daily temperatures, find how many days you have to wait until a warmer temperature occurs. In this project, you will build a Monotonic Stack Temperature Index Finder in C that stores indices on a stack to find index differences in linear O(N) time.","learningOutcome":"Monotonic Index Stacks, Temperature Span Calculations & Range Processing","exampleText":"Temperatures: [73, 74, 75, 71, 69, 72, 76, 73]","exampleOutput":"--- Daily Temperatures / Next Warmer Day ---\\nDays to wait: [ 1 1 4 2 1 1 0 0 ]","logicExplanation":"1. **Index Stack**: Store index `i` on stack.\\n2. **Warmer Day Check**: Pop index `prev` while `temp[i] > temp[prev]`, set `ans[prev] = i - prev`.","answerFile":"./answers/answer16.c","codeExplanation":"1. `daily_temperatures()`: Solves daily warmer temperature distance using monotonic index stack."},{"projectId":"STACK_QUEUE_017","title":"Circular Tour / Gas Station Circuit Finder","difficulty":"Intermediate","description":"Suppose you have N gas stations on a circular route. Station `i` provides `gas[i]` fuel, and travel to next station costs `cost[i]` fuel. Find the starting gas station index from which you can travel full circuit once without running out of fuel. In this project, you will build a Gas Station Circuit Finder in C operating in O(N) time.","learningOutcome":"Greedy Fuel Accumulation, Circular Route Optimization & O(N) Single-Pass Circuit Search","exampleText":"Gas [1, 2, 3, 4, 5], Cost [3, 4, 5, 1, 2]","exampleOutput":"--- Gas Station Circular Circuit ---\\nStarting Gas Station Index = 3","logicExplanation":"1. **Accumulate Surplus**: `curr_surplus += gas[i] - cost[i]`.\\n2. **Reset Point**: If `curr_surplus < 0`, reset `start = i + 1` and `curr_surplus = 0`.\\n3. **Global Check**: Valid if total gas >= total cost.","answerFile":"./answers/answer17.c","codeExplanation":"1. `can_complete_circuit()`: Finds starting gas station index for circular tour."},{"projectId":"STACK_QUEUE_018","title":"First Non-Repeating Character in a Stream of Characters","difficulty":"Intermediate","description":"Given a continuous stream of characters, find the first non-repeating character after reading each character. In this project, you will build a Stream Processor in C combining a FIFO queue (storing order of characters) and a frequency array.","learningOutcome":"Stream Data Processing, Queue & Frequency Table Combination & Real-Time Filtering","exampleText":"Stream: aabccxb","exampleOutput":"--- First Non-Repeating Character in Stream ---\\nRead \'a\' → First Non-Repeating: \'a\'\\nRead \'a\' → First Non-Repeating: -1\\nRead \'b\' → First Non-Repeating: \'b\'","logicExplanation":"1. **Frequency Tally**: Increment `freq[char]++`, enqueue `char`.\\n2. **Queue Pruning**: Pop queue front while `freq[front] > 1`.\\n3. **Result**: `q.front` is first non-repeating character.","answerFile":"./answers/answer18.c","codeExplanation":"1. `first_non_repeating()`: Tracks real-time non-repeating character in data stream."},{"projectId":"STACK_QUEUE_019","title":"Sort a Stack using a Temporary Auxiliary Stack","difficulty":"Intermediate","description":"Given an unsorted stack, sort its elements so that the smallest values are at the top using only ONE auxiliary stack (`tmp_stack`). In this project, you will build an In-Place Stack Sorting Engine in C operating in O(N^2) time.","learningOutcome":"In-Place Stack Insertion Sort, Auxiliary Stack Transfers & Sorting Invariants","exampleText":"Unsorted Stack [34, 3, 31, 98, 92, 23]","exampleOutput":"--- Sort Stack using Auxiliary Stack ---\\nSorted Stack (Top to Bottom): 3 23 31 34 92 98","logicExplanation":"1. **Pop Target**: Pop `temp` from main stack.\\n2. **Prune Aux**: Pop `tmp_stack` back into main stack while `tmp_stack[top] > temp`.\\n3. **Push Temp**: Push `temp` into `tmp_stack`.","answerFile":"./answers/answer19.c","codeExplanation":"1. `sort_stack()`: Sorts stack elements using auxiliary stack."},{"projectId":"STACK_QUEUE_020","title":"Sliding Window Maximum using Monotonic Double-Ended Queue","difficulty":"Intermediate","description":"Given an array and window size K, find maximum value in every sliding window of size K as it moves left to right. Brute force takes O(N * K) time. A Monotonic Deque stores indices of potential maximums in decreasing order, solving this in O(N) linear time! In this project, you will build a Monotonic Deque Sliding Window Engine in C.","learningOutcome":"Monotonic Deque Window Tracking, Linear O(N) Sliding Max & Queue Index Pruning","exampleText":"Array [1, 3, -1, -3, 5, 3, 6, 7], K=3","exampleOutput":"--- Sliding Window Maximum (Monotonic Deque) ---\\nWindow Maxima (K=3): [ 3 3 5 5 6 7 ]","logicExplanation":"1. **Out of Window**: Pop deque front if `deque[front] <= i - k`.\\n2. **Prune Smaller**: Pop deque rear while `arr[deque[rear]] <= arr[i]`.\\n3. **Window Max**: `arr[deque[front]]` is max for current window.","answerFile":"./answers/answer20.c","codeExplanation":"1. `sliding_window_max()`: Computes sliding window maximums in linear O(N) time."},{"projectId":"STACK_QUEUE_021","title":"Largest Rectangle in Histogram (Monotonic Stack Boundary Engine)","difficulty":"Advanced","description":"Given an array of heights representing a histogram, find the area of the largest rectangle that can be formed within the histogram bars. Brute force takes O(N^2) time. A Monotonic Increasing Stack finds left and right smaller boundaries for each bar in O(N) linear time! In this project, you will build a Monotonic Histogram Engine in C.","learningOutcome":"Monotonic Stack Histogram Analysis, Width/Height Boundary Calculations & O(N) Area Search","exampleText":"Heights: [2, 1, 5, 6, 2, 3]","exampleOutput":"--- Largest Rectangle in Histogram ---\\nMaximum Rectangular Area = 10","logicExplanation":"1. **Monotonic Stack**: Push bar indices maintaining increasing heights.\\n2. **Pop & Calculate**: When encountering smaller height `h`, pop `stack` and compute `area = height * (i - stack[top] - 1)`.\\n3. **Max Area**: Track global maximum area.","answerFile":"./answers/answer21.c","codeExplanation":"1. `largest_rectangle_area()`: Calculates maximum histogram rectangle in O(N) time."},{"projectId":"STACK_QUEUE_022","title":"Maximal Binary Matrix Rectangle Finder (2D Monotonic Stack)","difficulty":"Advanced","description":"Given a 2D binary matrix filled with 0s and 1s, find the largest rectangle containing only 1s and return its area. By converting each matrix row into a histogram of consecutive 1s and running 1D Largest Rectangle in Histogram for each row, this problem is solved in O(R * C) time! In this project, you will build a 2D Maximal Matrix Rectangle Finder in C.","learningOutcome":"2D Grid Matrix to Histogram Reduction, Monotonic Stack Integration & O(R*C) Matrix Search","exampleText":"4x4 Binary Grid Matrix","exampleOutput":"--- Maximal Rectangle in Binary Matrix ---\\nMaximal Rectangle Area = 6","logicExplanation":"1. **Row Histograms**: Accumulate height of consecutive 1s for each column.\\n2. **Run Histogram Area**: Execute 1D Largest Histogram Area on accumulated height array for each row.\\n3. **Global Max**: Return max area found across all rows.","answerFile":"./answers/answer22.c","codeExplanation":"1. `maximal_rectangle()`: Computes largest binary matrix rectangle in O(R * C) time."},{"projectId":"STACK_QUEUE_023","title":"Circular Buffer Ring (Lock-Free Producer-Consumer Thread Communication)","difficulty":"Advanced","description":"In operating systems, real-time audio streams, and multi-threaded systems, a Lock-Free Ring Buffer passes data between a Producer thread and a Consumer thread without mutex locks. Maintain `head` and `tail` atomic/volatile indices. In this project, you will build a Lock-Free Circular Ring Buffer in C.","learningOutcome":"Lock-Free Data Structures, Atomic Head/Tail Ring Buffers & Thread Communications","exampleText":"Push 100, 200 to Ring Buffer, Pop","exampleOutput":"--- Lock-Free Circular Ring Buffer ---\\nPopped from Ring: 100","logicExplanation":"1. **Head/Tail Volatile**: `head` moved by Producer, `tail` moved by Consumer.\\n2. **Lock-Free Check**: `(head + 1) % N == tail` means full; `head == tail` means empty.","answerFile":"./answers/answer23.c","codeExplanation":"1. `ring_push()` & `ring_pop()`: Implements lock-free circular ring buffer."},{"projectId":"STACK_QUEUE_024","title":"Expression Tree Construction & Postorder Evaluation Engine","difficulty":"Advanced","description":"Compilers convert Postfix expressions into binary Expression Trees where internal nodes are operators (`+`, `-`, `*`, `/`) and leaf nodes are operands. Postorder traversal evaluates the tree. In this project, you will build an Expression Tree Builder and Evaluator in C.","learningOutcome":"Expression Tree Data Structures, Postfix Tree Building & Recursive Evaluation","exampleText":"Postfix: 53+82/*","exampleOutput":"--- Expression Tree Construction & Evaluation ---\\nPostfix: 53+82/*\\nTree Evaluated Result = 32","logicExplanation":"1. **Build Tree**: Scan postfix; operands pushed to stack as leaf nodes; operators pop 2 subtrees and push operator node.\\n2. **Evaluate Tree**: Recursively evaluate left and right subtrees and compute operator.","answerFile":"./answers/answer24.c","codeExplanation":"1. `build_expression_tree()` & `eval_tree()`: Builds and evaluates binary expression tree."},{"projectId":"STACK_QUEUE_025","title":"Min-Max Stack & Queue (O(1) Time Min, Max, Push, Pop Engine)","difficulty":"Advanced","description":"Build an advanced Stack data structure that supports `push()`, `pop()`, `get_min()`, AND `get_max()` all in O(1) constant time complexity! Maintain parallel running minimum and running maximum stacks alongside main value stack. In this project, you will build a Min-Max Stack in C.","learningOutcome":"Dual Running Invariant Tracking, O(1) Min/Max Query Design & Multi-Stack Architecture","exampleText":"Push 10, 40, 5, 30","exampleOutput":"--- O(1) Min-Max Stack Engine ---\\nCurrent Min = 5, Current Max = 40","logicExplanation":"1. **Triple Stack Invariant**: `val_stack`, `min_stack`, `max_stack` updated simultaneously.\\n2. **State Updates**: `min_stack[top] = min(val, min_stack[top-1])`, `max_stack[top] = max(val, max_stack[top-1])`.","answerFile":"./answers/answer25.c","codeExplanation":"1. `push_minmax()`, `get_min()`, `get_max()`: Performs O(1) min and max stack tracking."}]'),z={projectCategory:Me,subject:Re,board:Be,class:"Computer Science Core / BCA / B.Tech",tools:De,institute:Ue,projects:Qe};function Ve(){const[S,c]=s.useState(null),[A,T]=s.useState(!0);return s.useEffect(()=>{const b=Object.assign({"./topic6_files/answers/answer1.c":pe,"./topic6_files/answers/answer10.c":me,"./topic6_files/answers/answer11.c":he,"./topic6_files/answers/answer12.c":xe,"./topic6_files/answers/answer13.c":fe,"./topic6_files/answers/answer14.c":ge,"./topic6_files/answers/answer15.c":be,"./topic6_files/answers/answer16.c":ke,"./topic6_files/answers/answer17.c":ye,"./topic6_files/answers/answer18.c":we,"./topic6_files/answers/answer19.c":ve,"./topic6_files/answers/answer2.c":Se,"./topic6_files/answers/answer20.c":Ne,"./topic6_files/answers/answer21.c":_e,"./topic6_files/answers/answer22.c":Ce,"./topic6_files/answers/answer23.c":je,"./topic6_files/answers/answer24.c":Ee,"./topic6_files/answers/answer25.c":Ie,"./topic6_files/answers/answer3.c":Oe,"./topic6_files/answers/answer4.c":qe,"./topic6_files/answers/answer5.c":Ae,"./topic6_files/answers/answer6.c":Te,"./topic6_files/answers/answer7.c":Pe,"./topic6_files/answers/answer8.c":Le,"./topic6_files/answers/answer9.c":Fe}),r={};Object.keys(b).forEach(l=>{const _=l.split("/").pop();r[_]=b[l]});const N=z.projects.map(l=>{const a=(l.answerFile||"").split("/").pop(),p=r[a];return p||console.warn(`⚠ Missing C answer file: ${a}`),{...l,answer:p||`// Source file "${a}" not found in answers folder`}});c({...z,projects:N})},[]),S?e.jsxs("div",{className:"bg-slate-950 text-slate-100",children:[e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/25 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl",children:"🔄"}),e.jsxs("div",{children:[e.jsxs("h2",{className:"text-base sm:text-lg font-bold text-cyan-300",children:["Barrackpore Lab Quick-Check: Circular Queue Full vs Empty Ambiguity (",e.jsx("code",{className:"font-mono text-amber-300",children:"(rear + 1) % N == front"}),")"]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Before coding the 25 Stacks & Queues lab projects below, resolve why"," ",e.jsx("code",{className:"font-mono text-slate-300",children:"front == rear"})," cannot mean both Full and Empty!"]})]})]}),e.jsx("button",{type:"button",onClick:()=>T(b=>!b),className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-500 transition cursor-pointer",children:A?"Hide Dialogue ▲":"Show Dialogue ▼"})]}),A&&e.jsxs("div",{className:"mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center",children:[e.jsxs("div",{className:"lg:col-span-7 space-y-2.5 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:["“Sir, in a ring buffer of size ",e.jsx("code",{className:"font-mono",children:"N"}),", if we keep advancing"," ",e.jsx("code",{className:"font-mono",children:"rear = (rear + 1) % N"})," until all ",e.jsx("code",{className:"font-mono",children:"N"})," slots are filled,"," ",e.jsx("code",{className:"font-mono text-rose-300",children:"front == rear"})," happens both when the queue is EMPTY and when it is FULL!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:["“Sharp catch, Swadeep! There are ",e.jsx("code",{className:"font-mono",children:"N + 1"})," possible sizes (",e.jsx("code",{className:"font-mono",children:"0..N"}),"), but only ",e.jsx("code",{className:"font-mono",children:"N"})," possible relative gaps between ",e.jsx("code",{className:"font-mono",children:"front"})," and"," ",e.jsx("code",{className:"font-mono",children:"rear"}),". Either sacrifice 1 empty sentinel slot so"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"(rear + 1) % N == front"})," means Full (storing"," ",e.jsx("code",{className:"font-mono",children:"N - 1"})," items), or track an explicit"," ",e.jsx("code",{className:"font-mono text-emerald-300",children:"count"})," variable!”"]})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsxs("em",{children:["“So with the 1-slot sentinel, ",e.jsx("code",{className:"font-mono",children:"front == rear"})," is ALWAYS Empty and"," ",e.jsx("code",{className:"font-mono text-amber-300",children:"(rear + 1) % N == front"})," is ALWAYS Full—even in lock-free single-producer/single-consumer ring buffers where no shared ",e.jsx("code",{className:"font-mono",children:"count"})," is allowed!”"]})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 rounded-xl border border-slate-800 p-3.5 font-mono text-xs space-y-2",children:[e.jsx("div",{className:"text-amber-300",children:"// Option A: 1-Slot Sentinel (Max N - 1 items)"}),e.jsxs("div",{className:"text-slate-300",children:["isEmpty: front == rear",e.jsx("br",{}),"isFull : (rear + 1) % N == front"]}),e.jsx("div",{className:"text-emerald-400 pt-1",children:"// Option B: Explicit count (Max N items)"}),e.jsxs("div",{className:"text-emerald-200",children:["isEmpty: count == 0",e.jsx("br",{}),"isFull : count == N"]})]})]})]})}),e.jsx(ae,{data:S})]}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Stacks & Queues Practical Lab Projects..."})]})})}const ze=Object.freeze(Object.defineProperty({__proto__:null,default:Ve},Symbol.toStringTag,{value:"Module"}));export{We as T,ze as a};
