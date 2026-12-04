import{b as x,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as W}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as X}from"./FAQTemplate-16IfroqC.js";import{P as H}from"./PlainTextPrint-C6NaUtnE.js";import{E as U}from"./EditableCCodeBlock-D9fKez7r.js";import"./vendor-icons-JkhsCBm6.js";import"./vendor-monaco-COHU6k20.js";const V=[{id:1,question:"Who invented the Shunting-Yard algorithm for converting Infix expressions to Postfix?",options:["Edsger W. Dijkstra","Donald Knuth","Dennis Ritchie","Alan Turing"],answer:"Edsger W. Dijkstra",explanation:"Edsger W. Dijkstra named the Shunting-Yard algorithm after railway shunting yards where train cars are temporarily parked on a siding track (the operator stack)."},{id:2,question:"What is the Postfix (Reverse Polish Notation) form of '(A + B) * C - D'?",options:["A B + C * D -","A B C * + D -","A B + C D - *","A + B * C - D"],answer:"A B + C * D -",explanation:"Parentheses force A + B first (A B +), then multiply by C (A B + C *), and finally subtract D (A B + C * D -)."},{id:3,question:"Why do compilers and stack-based virtual machines prefer Postfix over Infix?",options:["Postfix removes all parentheses and precedence ambiguity in a single left-to-right scan","Postfix always uses fewer characters than Infix even without parentheses","Postfix requires no stack during evaluation","Postfix prevents integer overflow automatically"],answer:"Postfix removes all parentheses and precedence ambiguity in a single left-to-right scan",explanation:"In Postfix, operator order is encoded directly by position, so evaluation needs only one value stack and no precedence checks or parentheses."},{id:4,question:"In the Shunting-Yard algorithm, what happens immediately when an operand (like 'A' or '42') is read?",options:["It is appended directly to the Postfix output","It is pushed onto the operator stack","It is discarded until a closing parenthesis arrives","It swaps places with the previous operator"],answer:"It is appended directly to the Postfix output",explanation:"Relative order of operands never changes between Infix and Postfix, so operands pass straight through to the output."},{id:5,question:"What is the value of the Postfix expression '3 4 + 2 * 5 -'?",options:["9","6","19","2"],answer:"9",explanation:"3 + 4 = 7, then 7 * 2 = 14, then 14 - 5 = 9. This matches the Infix expression '(3 + 4) * 2 - 5'."},{id:6,question:"Which Postfix expression corresponds to 'A ^ B ^ C' given that '^' is right-associative?",options:["A B C ^ ^","A B ^ C ^","A ^ B C ^","C B A ^ ^"],answer:"A B C ^ ^",explanation:"Because '^' is right-associative, A ^ B ^ C means A ^ (B ^ C). When the second '^' arrives, we do NOT pop the first '^', producing 'A B C ^ ^'."},{id:7,question:"During Postfix evaluation of '10 3 -', which operand is popped FIRST from the value stack?",options:["3 (the right-hand operand)","10 (the left-hand operand)","'-' (the operator)","Both are popped simultaneously in C"],answer:"3 (the right-hand operand)",explanation:"10 was pushed first, then 3 on top. Because a stack is LIFO, the first pop returns 3 (right operand) and the second pop returns 10 (left operand), computing 10 - 3 = 7."},{id:8,question:"In Shunting-Yard, when a right parenthesis ')' is encountered, what happens to the matching '(' on the stack?",options:["Operators are popped to output until '(' is reached, then '(' is popped and discarded","'(' is appended to the Postfix output string","Both '(' and ')' are pushed onto the stack together","The entire output buffer is reversed"],answer:"Operators are popped to output until '(' is reached, then '(' is popped and discarded",explanation:"Parentheses never appear in Postfix notation. '(' only acts as a barrier on the operator stack until ')' clears the sub-expression."},{id:9,question:"When an operator 'op' arrives and the stack top is '+' (same precedence as '-'), what does Shunting-Yard do for 'A + B - C'?",options:["Pop '+' to output first, then push '-' onto the stack","Push '-' directly on top of '+' without popping","Discard '+' because '-' arrived later","Pop both '+' and '-' immediately"],answer:"Pop '+' to output first, then push '-' onto the stack",explanation:"'+' and '-' are left-associative with equal precedence, so the earlier '+' must finish before '-' starts, giving 'A B + C -'."},{id:10,question:"What is the Postfix form of 'A + B * C - D / E'?",options:["A B C * + D E / -","A B + C * D - E /","A B C * D E / + -","A B + C D - * E /"],answer:"A B C * + D E / -",explanation:"B * C and D / E have higher precedence than + and -. '+' is popped before '-' arrives, yielding 'A B C * + D E / -'."},{id:11,question:"What is the Prefix (Polish) form of '(A + B) * (C - D)'?",options:["* + A B - C D","+ A B * - C D","* + A B C - D","- * + A B C D"],answer:"* + A B - C D",explanation:"Top-level operator is '*', its left child is '+ A B', and its right child is '- C D', producing '* + A B - C D'."},{id:12,question:"Which 4-step trick converts an Infix expression to Prefix using Shunting-Yard?",options:["Reverse infix, swap '(' and ')', run modified Shunting-Yard, then reverse the result","Run Shunting-Yard normally, then swap all operands with operators","Reverse infix, run normal Shunting-Yard without swapping brackets, stop","Push operands onto the stack and operators to the output"],answer:"Reverse infix, swap '(' and ')', run modified Shunting-Yard, then reverse the result",explanation:"Reversing flips '(' and ')' roles and reverses evaluation order; flipping the associativity check for equal-precedence operators and reversing the result yields valid Prefix."},{id:13,question:"What is the asymptotic time complexity of converting an N-token Infix expression to Postfix using Shunting-Yard?",options:["O(N)","O(N log N)","O(N^2)","O(2^N)"],answer:"O(N)",explanation:"Although there is an inner while loop, every operator and parenthesis is pushed onto the stack at most once and popped at most once, giving amortized O(N) time."},{id:14,question:"Evaluate the Postfix expression: '5 1 2 + 4 * + 3 -'",options:["14","21","11","27"],answer:"14",explanation:"1 + 2 = 3; 3 * 4 = 12; 5 + 12 = 17; 17 - 3 = 14."},{id:15,question:"In the C implementation of Shunting-Yard, what bug occurs if you convert '12 + 3' into '123+' without spaces?",options:["The Postfix evaluator cannot tell whether '123' is one number or '12' and '3'","The C compiler refuses to compile strings containing digits","The '+' operator gets evaluated before '12'","The stack overflows immediately"],answer:"The Postfix evaluator cannot tell whether '123' is one number or '12' and '3'",explanation:"Multi-digit numbers require token delimiters (such as spaces) in Postfix output so '12 3 +' stays distinct from '123 +'."},{id:16,question:"How do you detect mismatched parentheses such as '(A + B' or 'A + B)' in Shunting-Yard?",options:["For ')', stack empties without finding '('; at end of input, '(' still remains on stack","The output length becomes odd","Two operands appear consecutively in the output","The precedence function returns 1"],answer:"For ')', stack empties without finding '('; at end of input, '(' still remains on stack",explanation:"An unmatched ')' causes the pop loop to hit an empty stack without seeing '(', while an unclosed '(' remains on the stack during final flushing."},{id:17,question:"What is the maximum number of operators simultaneously on the stack while converting 'A + B * C ^ D'?",options:["3","1","2","4"],answer:"3",explanation:"Precedence strictly increases (+ is 1, * is 2, ^ is 3), so '+', '*', and '^' all stay stacked together until the end of the expression."},{id:18,question:"What does the Prefix expression '- * + 3 4 2 5' evaluate to?",options:["9","19","-9","11"],answer:"9",explanation:"Scanning right-to-left: + 3 4 = 7, * 7 2 = 14, - 14 5 = 9."},{id:19,question:"When evaluating a Prefix expression with a single stack, in which direction should you scan tokens?",options:["Right to Left (and first pop is the LEFT operand)","Left to Right (and first pop is the RIGHT operand)","Inside out starting from the middle token","Operators first, then operands"],answer:"Right to Left (and first pop is the LEFT operand)",explanation:"Prefix puts operators before operands; scanning Right to Left pushes operands first and pops leftOp before rightOp when an operator arrives."},{id:20,question:"What happens if an operator '+' arrives when the stack top is '('?",options:["'+' is pushed onto the stack on top of '(' without popping '('","'(' is popped and discarded immediately","'+' is sent directly to the Postfix output","'(' has higher precedence than '+' so it gets popped to output"],answer:"'+' is pushed onto the stack on top of '(' without popping '('",explanation:"'(' acts as a protected floor on the stack; operators inside parentheses wait above '(' until the matching ')' arrives."},{id:21,question:"Which value does '2 3 2 ^ ^' evaluate to?",options:["512","64","12","81"],answer:"512",explanation:"Pop 2 and 3 -> 3 ^ 2 = 9. Then pop 9 and 2 -> 2 ^ 9 = 512. This matches right-associative 2 ^ (3 ^ 2)."},{id:22,question:"Which statement correctly compares Postfix and Prefix expressions?",options:["Both eliminate parentheses, but Postfix places operators after operands while Prefix places operators before operands","Postfix needs parentheses while Prefix does not","Prefix is always O(N^2) to evaluate while Postfix is O(N)","Postfix only works for addition and subtraction"],answer:"Both eliminate parentheses, but Postfix places operators after operands while Prefix places operators before operands",explanation:"Postfix (post-order traversal of the expression tree) puts operators last; Prefix (pre-order traversal) puts operators first. Neither uses parentheses."},{id:23,question:"What is the Postfix form of '((A))'?",options:["A","(A)","A ()","Empty string"],answer:"A",explanation:"Both pairs of '(' are pushed and then discarded when matching ')' tokens arrive, leaving only the operand 'A'."},{id:24,question:"If a Postfix expression has K binary operators (all valid), how many operands must it contain?",options:["K + 1","K - 1","2 * K","K"],answer:"K + 1",explanation:"Each binary operator consumes 2 values and pushes 1 result (net stack change of -1). Starting from 0 and ending with 1 final answer requires K + 1 operands."},{id:25,question:"In the expression '(8 / 2) * (5 - 1)', what is the Postfix string and final evaluated result?",options:["Postfix: '8 2 / 5 1 - *', Result: 16","Postfix: '8 2 5 1 - * /', Result: 1","Postfix: '8 2 / 5 - 1 *', Result: -1","Postfix: '8 2 * 5 1 - /', Result: 4"],answer:"Postfix: '8 2 / 5 1 - *', Result: 16",explanation:"8 / 2 = 4 and 5 - 1 = 4, then 4 * 4 = 16. The Postfix tokens are '8 2 / 5 1 - *'."}],G=`================================================================================\r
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
`,B=`#include <stdio.h>\r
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
`,K=[{label:"(A+B)*C-D",expr:"(A+B)*C-D",tag:"Classic Symbolic"},{label:"(3+4)*2-5",expr:"(3+4)*2-5",tag:"Evaluatable"},{label:"A^B^C+D*E",expr:"A^B^C+D*E",tag:"Right-Assoc ^"},{label:"(12+3)*4-10/2",expr:"(12+3)*4-10/2",tag:"Multi-Digit"}],_=new Set(["+","-","*","/","^"]);function P(d){return d==="+"||d==="-"?1:d==="*"||d==="/"?2:d==="^"?3:0}function I(d){return d==="^"}function D(d){const l=[];let t=0;for(;t<d.length;){const s=d[t];if(/\s/.test(s)){t++;continue}if(/[0-9]/.test(s)){let n="";for(;t<d.length&&/[0-9]/.test(d[t]);)n+=d[t],t++;l.push({type:"operand",value:n,isNumeric:!0});continue}if(/[A-Za-z]/.test(s)){let n="";for(;t<d.length&&/[A-Za-z0-9]/.test(d[t]);)n+=d[t],t++;l.push({type:"operand",value:n,isNumeric:!1});continue}if(s==="("){l.push({type:"lparen",value:"("}),t++;continue}if(s===")"){l.push({type:"rparen",value:")"}),t++;continue}if(_.has(s)){l.push({type:"op",value:s}),t++;continue}return{error:`Unsupported character '${s}'. Use operands, +, -, *, /, ^, and ( ).`,tokens:[]}}if(l.length===0)return{error:"Please enter an infix expression such as (3+4)*2-5.",tokens:[]};let i=0;for(let s=0;s<l.length;s++){const n=l[s],a=s>0?l[s-1]:null;if(n.type==="lparen"){if(i++,a&&(a.type==="operand"||a.type==="rparen"))return{error:"Missing operator before '('. Try writing A*(B+C) instead of A(B+C).",tokens:[]}}else if(n.type==="rparen"){if(i--,i<0)return{error:"Unmatched ')' found. Check your parentheses balance.",tokens:[]};if(!a||a.type==="lparen"||a.type==="op")return{error:"Invalid token before ')'. Avoid empty () or trailing operators.",tokens:[]}}else if(n.type==="op"){if(!a||a.type==="lparen"||a.type==="op")return{error:`Operator '${n.value}' is missing a left operand.`,tokens:[]};if(s===l.length-1)return{error:`Expression cannot end with operator '${n.value}'.`,tokens:[]}}else if(n.type==="operand"&&a&&(a.type==="operand"||a.type==="rparen"))return{error:`Missing operator before '${n.value}'.`,tokens:[]}}return i!==0?{error:"Unclosed '(' found. Add a matching ')' before converting.",tokens:[]}:{error:null,tokens:l}}function z(d){const l=[],t=[],i=[];l.push({tokenIdx:-1,currentToken:null,stack:[],output:[],ruleTag:"READY",message:"Ready to scan left-to-right. Operator stack and Postfix output are empty."});for(let s=0;s<d.length;s++){const n=d[s];if(n.type==="operand")i.push(n),l.push({tokenIdx:s,currentToken:n,stack:[...t],output:[...i],ruleTag:"OPERAND → OUTPUT",message:`Operand '${n.value}' rolls straight onto the Postfix output track.`});else if(n.type==="lparen")t.push(n.value),l.push({tokenIdx:s,currentToken:n,stack:[...t],output:[...i],ruleTag:"PUSH '(' BARRIER",message:"Left parenthesis '(' pushed onto the operator stack as a temporary wall."});else if(n.type==="rparen"){for(;t.length>0&&t[t.length-1]!=="(";){const a=t.pop();i.push({type:"op",value:a}),l.push({tokenIdx:s,currentToken:n,stack:[...t],output:[...i],ruleTag:"POP UNTIL '('",message:`Saw ')': popped '${a}' from stack to output while hunting for '('.`})}t.length>0&&t[t.length-1]==="("&&(t.pop(),l.push({tokenIdx:s,currentToken:n,stack:[...t],output:[...i],ruleTag:"DISCARD '('",message:"Matched '(' found on stack: popped and discarded both parentheses!"}))}else if(n.type==="op"){for(;t.length>0&&t[t.length-1]!=="(";){const u=t[t.length-1],b=P(u),m=P(n.value);if(!(b>m||b===m&&!I(n.value)))break;t.pop(),i.push({type:"op",value:u}),l.push({tokenIdx:s,currentToken:n,stack:[...t],output:[...i],ruleTag:b>m?"HIGHER PREC POP":"LEFT-ASSOC POP",message:b>m?`'${u}' (prec ${b}) beats '${n.value}' (prec ${m}) → pop '${u}' to output.`:`Equal prec (${b}) & left-associative '${n.value}' → pop '${u}' to output first.`})}const a=t.length>0?t[t.length-1]:null,c=a&&a!=="("&&P(a)===P(n.value)&&I(n.value);t.push(n.value),l.push({tokenIdx:s,currentToken:n,stack:[...t],output:[...i],ruleTag:c?"RIGHT-ASSOC PUSH":"PUSH OPERATOR",message:c?`'${n.value}' is right-associative, so we keep '${a}' waiting and push '${n.value}' above it.`:`Pushed operator '${n.value}' (prec ${P(n.value)}) onto the operator stack.`})}}for(;t.length>0;){const s=t.pop();i.push({type:"op",value:s}),l.push({tokenIdx:d.length,currentToken:null,stack:[...t],output:[...i],ruleTag:"FLUSH STACK",message:`End of expression: flushed remaining operator '${s}' from stack to output.`})}return l}function Q(d){const l=[...d].reverse().map(s=>s.type==="lparen"?{type:"rparen",value:")"}:s.type==="rparen"?{type:"lparen",value:"("}:s),t=[],i=[];for(const s of l)if(s.type==="operand")i.push(s.value);else if(s.type==="lparen")t.push("(");else if(s.type==="rparen"){for(;t.length>0&&t[t.length-1]!=="(";)i.push(t.pop());t.length>0&&t.pop()}else if(s.type==="op"){for(;t.length>0&&t[t.length-1]!=="(";){const n=t[t.length-1],a=P(n),c=P(s.value);if(a>c||a===c&&I(s.value))i.push(t.pop());else break}t.push(s.value)}for(;t.length>0;)i.push(t.pop());return i.reverse().join(" ")}function Z(d){const l=[],t=[];l.push({tokenIdx:-1,currentToken:null,valStack:[],operationText:null,ruleTag:"READY",message:"Value stack is empty. Scan Postfix tokens left-to-right to evaluate."});for(let i=0;i<d.length;i++){const s=d[i];if(s.type==="operand"){const n=Number(s.value);t.push(n),l.push({tokenIdx:i,currentToken:s,valStack:[...t],operationText:null,ruleTag:"PUSH NUMBER",message:`Read operand ${n} → pushed ${n} onto the value stack.`})}else if(s.type==="op"){const n=t.pop(),a=t.pop();let c=0;s.value==="+"?c=a+n:s.value==="-"?c=a-n:s.value==="*"?c=a*n:s.value==="/"?c=n===0?NaN:Math.trunc(a/n):s.value==="^"&&(c=Math.pow(a,n)),t.push(c);const u=Number.isNaN(c)?`${a} / 0 = Undefined`:`${a} ${s.value} ${n} = ${c}`;l.push({tokenIdx:i,currentToken:s,valStack:[...t],operationText:{left:a,op:s.value,right:n,res:c,text:u},ruleTag:"POP 2 → COMPUTE",message:`Operator '${s.value}': 1st pop = ${n} (right), 2nd pop = ${a} (left) → ${u}. Pushed ${c}.`})}}return l}function oe(){const d=x.useRef([]),[l,t]=x.useState("(A+B)*C-D"),[i,s]=x.useState("(A+B)*C-D"),[n,a]=x.useState(null),[c,u]=x.useState("convert"),[b,m]=x.useState(0),[C,k]=x.useState(0),[T,v]=x.useState(!1);x.useEffect(()=>{const r=new IntersectionObserver(o=>{o.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.08});return d.current.forEach(o=>{o&&r.observe(o)}),()=>r.disconnect()},[]);const j=r=>{r&&!d.current.includes(r)&&d.current.push(r)},y=x.useMemo(()=>D(i),[i]),f=x.useMemo(()=>z(y.tokens),[y.tokens]),A=x.useMemo(()=>f.length>0?f[f.length-1].output:[],[f]),L=x.useMemo(()=>y.tokens.length>0?Q(y.tokens):"",[y.tokens]),S=x.useMemo(()=>y.tokens.length>0&&y.tokens.every(r=>r.type!=="operand"||r.isNumeric),[y.tokens]),N=x.useMemo(()=>S?Z(A):[],[S,A]),g=f[Math.min(b,f.length-1)]||f[0],p=N[Math.min(C,Math.max(N.length-1,0))];x.useEffect(()=>{if(!T)return;const r=setInterval(()=>{c==="convert"?m(o=>o>=f.length-1?(v(!1),o):o+1):k(o=>o>=N.length-1?(v(!1),o):o+1)},850);return()=>clearInterval(r)},[T,c,f.length,N.length]);const O=(r,o="convert")=>{const h=D(r);if(h.error){a(h.error),v(!1);return}a(null),t(r),s(r),m(0),k(0),v(!1),u(o)},M=r=>{r.preventDefault(),O(l,"convert")},$=()=>{v(!1),c==="convert"?m(r=>Math.min(r+1,f.length-1)):k(r=>Math.min(r+1,N.length-1))},Y=()=>{v(!1),c==="convert"?m(r=>Math.max(r-1,0)):k(r=>Math.max(r-1,0))},F=()=>{v(!1),c==="convert"?m(0):k(0)},q=()=>{v(!1),c==="convert"?m(f.length-1):k(N.length-1)},E=b===f.length-1,R=N.length>0&&C===N.length-1;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🚂"}),e.jsx("span",{children:"DSA Module 001_003 · Topic 1"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight",children:"Expression Parsing Engine: Infix to Postfix/Prefix Conversion & Postfix Evaluation"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Discover how Dijkstra's Shunting-Yard Algorithm uses a single operator stack to strip away parentheses, obey precedence, and prepare math expressions for blazing-fast stack evaluation."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🛤️"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: The Railway Shunting-Yard Analogy"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Plain-English Intuition & Barrackpore Lab Discussion"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"1. Main Track (Operands)"}),e.jsxs("p",{className:"leading-relaxed",children:["Numbers and variables like ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"A, B, 3, 4"})," are cargo wagons. They never wait on the siding—they roll straight onto the ",e.jsx("strong",{children:"Postfix Output Track"})," in the exact order they arrive!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-amber-400 font-bold",children:"2. Siding Track (Operator Stack)"}),e.jsxs("p",{className:"leading-relaxed",children:["Operators (",e.jsx("code",{className:"text-amber-300 font-mono",children:"+ - * / ^"}),") are engines parked on a dead-end siding track. A weak engine like ",e.jsx("code",{className:"font-mono",children:"+"})," cannot jump ahead of ",e.jsx("code",{className:"font-mono",children:"*"}),"; ",e.jsx("code",{className:"font-mono",children:"*"})," must leave the siding first!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. Why Postfix Wins"}),e.jsxs("p",{className:"leading-relaxed",children:["Once converted to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"A B + C * D -"}),", there are ",e.jsx("strong",{children:"zero parentheses"})," and ",e.jsx("strong",{children:"zero precedence rules"})," left. A CPU evaluates it in one clean pass!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:[`"Sir, why can't a computer just solve `,e.jsx("code",{className:"text-cyan-300 font-mono",children:"(3+4)*2-5"}),' directly from left to right?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"If a dumb left-to-right scanner sees ',e.jsx("code",{className:"font-mono",children:"3 + 4 * 2"}),", it would add ",e.jsx("code",{className:"font-mono",children:"3 + 4 = 7"})," before noticing ",e.jsx("code",{className:"font-mono",children:"* 2"})," waiting ahead! Putting ",e.jsx("code",{className:"font-mono",children:"+"})," on a stack delays it until ",e.jsx("code",{className:"font-mono",children:"4 * 2"}),' finishes."']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-sky-400",children:"Tuhina:"})," ",e.jsxs("em",{children:['"And what about ',e.jsx("code",{className:"text-amber-300 font-mono",children:"A ^ B ^ C"}),"? Shouldn't the second ",e.jsx("code",{className:"font-mono",children:"^"})," pop the first ",e.jsx("code",{className:"font-mono",children:"^"})," just like ",e.jsx("code",{className:"font-mono",children:"+"})," pops ",e.jsx("code",{className:"font-mono",children:"+"}),'?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Great catch, Tuhina! Power ',e.jsx("code",{className:"font-mono",children:"^"})," is ",e.jsx("strong",{children:"right-associative"}),": ",e.jsx("code",{className:"font-mono",children:"2^3^2"})," means ",e.jsx("code",{className:"font-mono",children:"2^(3^2) = 512"}),", not ",e.jsx("code",{className:"font-mono",children:"(2^3)^2 = 64"}),". So when ",e.jsx("code",{className:"font-mono",children:"^"})," meets ",e.jsx("code",{className:"font-mono",children:"^"}),', we do NOT pop!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-amber-300",children:"Abhronila:"})," ",e.jsxs("em",{children:['"And when evaluating ',e.jsx("code",{className:"font-mono",children:"10 3 -"}),", Debangshu got ",e.jsx("code",{className:"font-mono",children:"-7"})," yesterday because he popped ",e.jsx("code",{className:"font-mono",children:"left"})," first instead of ",e.jsx("code",{className:"font-mono",children:"right"}),'!"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-purple-300",children:"Debangshu:"})," ",e.jsxs("em",{children:['"Lesson learned forever: the first value popped from the stack is ALWAYS the ',e.jsx("strong",{children:"right"})," operand, and the second pop is the ",e.jsx("strong",{children:"left"}),' operand!"']})]})]})]})]})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Step-by-Step Shunting-Yard Converter & Postfix Evaluator"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Pick a preset or type your own infix expression to trace the current token, operator stack, postfix output, and numeric evaluation."})]}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{onClick:()=>{v(!1),u("convert")},className:`px-3 py-1.5 rounded-lg text-xs font-bold transition ${c==="convert"?"bg-cyan-500 text-slate-950 shadow":"text-slate-400 hover:text-slate-200"}`,children:"1. Infix → Postfix"}),e.jsx("button",{onClick:()=>{S&&(v(!1),u("evaluate"))},disabled:!S,title:S?"Step through Postfix Evaluation":"Switch to a numeric preset like (3+4)*2-5 to evaluate",className:`px-3 py-1.5 rounded-lg text-xs font-bold transition ${c==="evaluate"?"bg-emerald-500 text-slate-950 shadow":S?"text-emerald-300 hover:bg-emerald-950/50":"text-slate-600 cursor-not-allowed"}`,children:"2. Evaluate Postfix"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 mr-1",children:"Presets:"}),K.map(r=>{const o=i===r.expr;return e.jsxs("button",{onClick:()=>O(r.expr,"convert"),className:`px-3 py-1.5 rounded-xl text-xs font-mono border transition flex items-center gap-2 ${o?"bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-md":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[e.jsx("span",{className:"font-bold",children:r.label}),e.jsxs("span",{className:"text-[10px] text-slate-400 hidden sm:inline",children:["(",r.tag,")"]})]},r.expr)})]}),e.jsxs("form",{onSubmit:M,className:"flex flex-wrap items-center gap-2",children:[e.jsx("input",{type:"text",value:l,onChange:r=>t(r.target.value),placeholder:"Type infix, e.g. (3+4)*2-5 or A+B*C","aria-label":"Infix expression input",className:"flex-1 min-w-[220px] bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"}),e.jsx("button",{type:"submit",className:"px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Load Expression"})]}),n&&e.jsxs("div",{className:"p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs font-mono",children:["⚠️ ",n]})]}),c==="convert"?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"INFIX INPUT TAPE (LEFT → RIGHT)"}),e.jsxs("span",{children:["Step ",b," / ",f.length-1]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:y.tokens.map((r,o)=>{const h=g.tokenIdx===o,w=g.tokenIdx>o;return e.jsxs("div",{className:`relative px-3 py-2 rounded-xl font-mono text-sm font-bold border transition-all duration-200 ${h?"bg-cyan-500/20 border-cyan-400 text-cyan-200 scale-110 shadow-lg shadow-cyan-950/70":w?"bg-slate-900/50 border-slate-800 text-slate-500":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[h&&e.jsx("span",{className:"absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded bg-cyan-400 text-slate-950 text-[9px] font-extrabold uppercase",children:"Curr"}),r.value]},`${r.value}-${o}`)})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-4",children:[e.jsxs("div",{className:"md:col-span-3 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-3",children:[e.jsx("div",{className:"text-[11px] font-mono text-slate-400 uppercase tracking-wider",children:"Current Token"}),e.jsx("div",{className:"flex items-center justify-center py-3",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-cyan-950/60 border-2 border-cyan-400/80 flex items-center justify-center text-2xl font-mono font-extrabold text-cyan-200 shadow-inner",children:g.currentToken?g.currentToken.value:b===0?"…":"END"})}),e.jsx("div",{className:"text-center",children:e.jsx("span",{className:"inline-block px-2.5 py-1 rounded-full bg-sky-950 border border-sky-700/60 text-sky-300 text-[10px] font-mono font-bold",children:g.ruleTag})})]}),e.jsxs("div",{className:"md:col-span-4 bg-slate-950 border border-amber-500/30 rounded-2xl p-4 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[e.jsx("span",{className:"text-amber-300 uppercase tracking-wider font-bold",children:"Operator Stack (LIFO)"}),e.jsx("span",{className:"text-slate-500",children:"Top ↑"})]}),e.jsx("div",{className:"min-h-[130px] flex flex-col-reverse justify-start gap-1.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80",children:g.stack.length===0?e.jsx("div",{className:"m-auto text-xs font-mono text-slate-500 italic",children:"[ Stack Empty ]"}):g.stack.map((r,o)=>{const h=o===g.stack.length-1,w=r==="(";return e.jsxs("div",{className:`flex items-center justify-between px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${h?"bg-amber-500/20 border-amber-400 text-amber-200":w?"bg-indigo-950/60 border-indigo-500/50 text-indigo-300":"bg-slate-800 border-slate-700 text-slate-300"}`,children:[e.jsx("span",{children:r}),e.jsx("span",{className:"text-[10px] text-slate-400",children:h?"← TOP":w?"wall":`prec ${P(r)}`})]},`${r}-${o}`)})})]}),e.jsxs("div",{className:"md:col-span-5 bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[e.jsx("span",{className:"text-emerald-300 uppercase tracking-wider font-bold",children:"Postfix Output (RPN)"}),e.jsxs("span",{className:"text-slate-500",children:[g.output.length," tokens"]})]}),e.jsx("div",{className:"min-h-[130px] p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-wrap content-start gap-2",children:g.output.length===0?e.jsx("div",{className:"m-auto text-xs font-mono text-slate-500 italic",children:"[ Output Empty ]"}):g.output.map((r,o)=>e.jsx("span",{className:`px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${r.type==="operand"?"bg-emerald-950/70 border-emerald-500/50 text-emerald-200":"bg-sky-950/70 border-sky-500/50 text-sky-200"}`,children:r.value},`${r.value}-${o}`))}),e.jsxs("div",{className:"text-xs font-mono text-slate-400 flex items-center justify-between",children:[e.jsx("span",{children:"String:"}),e.jsx("code",{className:"text-emerald-300 font-bold",children:g.output.map(r=>r.value).join(" ")||"—"})]})]})]}),E&&e.jsxs("div",{className:"bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"space-y-1 text-xs font-mono",children:[e.jsx("div",{className:"text-emerald-300 font-bold",children:"✅ Conversion Complete!"}),e.jsxs("div",{className:"text-slate-200",children:["Postfix: ",e.jsx("span",{className:"text-emerald-300 font-bold",children:A.map(r=>r.value).join(" ")})," · ","Prefix: ",e.jsx("span",{className:"text-sky-300 font-bold",children:L})]})]}),S?e.jsx("button",{onClick:()=>{k(0),u("evaluate")},className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Evaluate This Postfix Step-by-Step →"}):e.jsx("button",{onClick:()=>O("(3+4)*2-5","evaluate"),className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 font-semibold text-xs transition",children:"Try Numeric (3+4)*2-5 in Evaluator →"})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400",children:[e.jsx("span",{children:"POSTFIX TOKENS TO EVALUATE (LEFT → RIGHT)"}),e.jsxs("span",{children:["Step ",C," / ",Math.max(N.length-1,0)]})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:A.map((r,o)=>{const h=p&&p.tokenIdx===o,w=p&&p.tokenIdx>o;return e.jsxs("div",{className:`relative px-3 py-2 rounded-xl font-mono text-sm font-bold border transition-all duration-200 ${h?"bg-emerald-500/20 border-emerald-400 text-emerald-200 scale-110 shadow-lg":w?"bg-slate-900/50 border-slate-800 text-slate-500":"bg-slate-900 border-slate-700 text-slate-200"}`,children:[h&&e.jsx("span",{className:"absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 rounded bg-emerald-400 text-slate-950 text-[9px] font-extrabold uppercase",children:"Curr"}),r.value]},`${r.value}-${o}`)})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-4",children:[e.jsxs("div",{className:"md:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-sky-300 font-bold uppercase",children:"Stack ALU Operation"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px]",children:p?.ruleTag})]}),p?.operationText?e.jsxs("div",{className:"p-4 rounded-xl bg-sky-950/40 border border-sky-500/40 space-y-2 font-mono text-center",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"2nd Pop (Left)  |  Op  |  1st Pop (Right)"}),e.jsxs("div",{className:"text-xl sm:text-2xl font-extrabold text-white",children:[e.jsx("span",{className:"text-cyan-300",children:p.operationText.left})," ",e.jsx("span",{className:"text-amber-300",children:p.operationText.op})," ",e.jsx("span",{className:"text-rose-300",children:p.operationText.right})," ","="," ",e.jsx("span",{className:"text-emerald-300",children:p.operationText.res})]})]}):e.jsx("div",{className:"p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-xs font-mono text-slate-400",children:p?.currentToken?`Pushing integer ${p.currentToken.value} directly onto Value Stack.`:"Click Step Forward to push the first operand!"}),R&&e.jsxs("div",{className:"p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/50 text-center font-mono text-sm text-emerald-200 font-bold",children:["Final Evaluated Result: ",p.valStack[0]]})]}),e.jsxs("div",{className:"md:col-span-6 bg-slate-950 border border-emerald-500/30 rounded-2xl p-5 flex flex-col justify-between space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-emerald-300 font-bold uppercase",children:"Value Stack (LIFO)"}),e.jsx("span",{className:"text-slate-500",children:"Top ↑"})]}),e.jsx("div",{className:"min-h-[140px] flex flex-col-reverse justify-start gap-1.5 p-3 rounded-xl bg-slate-900/70 border border-slate-800",children:!p||p.valStack.length===0?e.jsx("div",{className:"m-auto text-xs font-mono text-slate-500 italic",children:"[ Value Stack Empty ]"}):p.valStack.map((r,o)=>{const h=o===p.valStack.length-1;return e.jsxs("div",{className:`flex items-center justify-between px-4 py-2 rounded-lg font-mono text-sm font-bold border ${h?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-slate-800 border-slate-700 text-slate-300"}`,children:[e.jsx("span",{children:r}),e.jsx("span",{className:"text-[10px] text-slate-400",children:h?"← TOP":`slot ${o}`})]},`${r}-${o}`)})})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[e.jsx("button",{onClick:Y,disabled:c==="convert"?b===0:C===0,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition",children:"◀ Step Back"}),e.jsx("button",{onClick:$,disabled:c==="convert"?E:R,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"Step Forward ▶"}),e.jsx("button",{onClick:()=>{c==="convert"&&E&&m(0),c==="evaluate"&&R&&k(0),v(r=>!r)},className:"px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition",children:T?"⏸ Pause":"▶ Auto-Play"}),e.jsx("button",{onClick:q,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-sky-300 border border-slate-800 text-xs sm:text-sm font-semibold transition",children:"Skip to End ⏭"}),e.jsx("button",{onClick:F,className:"px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-xs sm:text-sm transition",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{className:"leading-relaxed",children:c==="convert"?g.message:p?.message})]})]})}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Core Mechanics, Prefix Bridge & Common Traps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-400",children:"1️⃣ The 4 Shunting-Yard Rules"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Operand:"})," Append immediately to Postfix output."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Left Bracket ",e.jsx("code",{className:"font-mono text-indigo-300",children:"("}),":"]})," Push onto operator stack."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Right Bracket ",e.jsx("code",{className:"font-mono text-indigo-300",children:")"}),":"]})," Pop to output until ",e.jsx("code",{className:"font-mono",children:"("}),", then discard ",e.jsx("code",{className:"font-mono",children:"("}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Operator ",e.jsx("code",{className:"font-mono text-amber-300",children:"op"}),":"]})," Pop while stack top has higher precedence, OR equal precedence and ",e.jsx("code",{className:"font-mono",children:"op"})," is left-associative (",e.jsx("code",{className:"font-mono",children:"+ - * /"}),"); then push ",e.jsx("code",{className:"font-mono",children:"op"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-sky-400",children:"2️⃣ Infix → Prefix (4-Step Reversal Trick)"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Reuse Shunting-Yard to produce Prefix (",e.jsx("code",{className:"font-mono text-sky-300",children:"* + A B C"}),") in 4 quick steps:"]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("div",{children:"1. Reverse infix: (A+B)*C → C*)B+A("}),e.jsx("div",{children:"2. Swap brackets: C*(B+A)"}),e.jsx("div",{children:"3. Run modified Postfix: C B A + *"}),e.jsx("div",{children:"4. Reverse result: * + A B C"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-400",children:"3️⃣ Precedence & Associativity Table"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-3",children:"Operator"}),e.jsx("th",{className:"py-2 pr-3",children:"Level"}),e.jsx("th",{className:"py-2",children:"Associativity"})]})}),e.jsxs("tbody",{className:"text-slate-200 divide-y divide-slate-800/70",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3 text-amber-300 font-bold",children:"^ (Power)"}),e.jsx("td",{className:"py-2 pr-3",children:"3 (Highest)"}),e.jsx("td",{className:"py-2 text-rose-300",children:"Right-to-Left"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3 text-sky-300 font-bold",children:"*  /"}),e.jsx("td",{className:"py-2 pr-3",children:"2"}),e.jsx("td",{className:"py-2 text-emerald-300",children:"Left-to-Right"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-3 text-cyan-300 font-bold",children:"+  -"}),e.jsx("td",{className:"py-2 pr-3",children:"1 (Lowest)"}),e.jsx("td",{className:"py-2 text-emerald-300",children:"Left-to-Right"})]})]})]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-rose-400",children:"4️⃣ Beginner Traps to Avoid"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Swapping operands on ",e.jsx("code",{className:"font-mono",children:"-"})," or ",e.jsx("code",{className:"font-mono",children:"/"}),":"]})," In Postfix evaluation, 1st pop is ",e.jsx("code",{className:"text-rose-300 font-mono",children:"right"}),", 2nd pop is ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"left"}),"!"]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Popping on ",e.jsx("code",{className:"font-mono",children:"^"})," vs ",e.jsx("code",{className:"font-mono",children:"^"}),":"]})," ",e.jsx("code",{className:"font-mono",children:"A^B^C"})," must become ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"A B C ^ ^"}),", not ",e.jsx("code",{className:"text-rose-300 font-mono",children:"A B ^ C ^"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Gluing multi-digit numbers:"})," Always emit spaces between Postfix tokens so ",e.jsx("code",{className:"font-mono",children:"12+3"})," becomes ",e.jsx("code",{className:"font-mono",children:"12 3 +"})," instead of ",e.jsx("code",{className:"font-mono",children:"123+"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"⏱️ Time & Space Complexity Summary"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300",children:["Even though Shunting-Yard has a ",e.jsx("code",{className:"font-mono text-amber-300",children:"while"})," loop inside a ",e.jsx("code",{className:"font-mono text-cyan-300",children:"for"})," loop, each operator is pushed at most once and popped at most once—guaranteeing linear time!"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-2 pr-4",children:"Operation"}),e.jsx("th",{className:"py-2 pr-4",children:"Time Complexity"}),e.jsx("th",{className:"py-2",children:"Auxiliary Space"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/70 text-slate-200",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4",children:"Infix → Postfix (Shunting-Yard)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-sky-300",children:"O(N) operator stack"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4",children:"Infix → Prefix (Reverse + Shunting-Yard)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-sky-300",children:"O(N) string + stack"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2.5 pr-4",children:"Postfix Evaluation (Single Scan)"}),e.jsx("td",{className:"py-2.5 pr-4 text-emerald-300 font-bold",children:"O(N)"}),e.jsx("td",{className:"py-2.5 text-sky-300",children:"O(N) value stack"})]})]})]})})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation"]}),e.jsx(U,{code:B,initialCode:B,title:"infix_postfix_demo.c"})]}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(X,{questions:V})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(H,{content:G,title:"DSA Topic Note: Expression Parsing Engine — Infix, Postfix, Prefix & Shunting-Yard"})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(W,{})})]})]})}export{oe as default};
