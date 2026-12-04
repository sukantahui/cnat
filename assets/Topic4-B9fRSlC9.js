import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as t}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as n}from"./FAQTemplate-16IfroqC.js";import{P as i}from"./PlainTextPrint-C6NaUtnE.js";import{P as s}from"./PythonFileLoader-DZ61U3Y_.js";import{a3 as r,a1 as a}from"./vendor-icons-JkhsCBm6.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const o=[{id:1,question:"What error occurs if you write `if x = 5:` in Python?",options:["SyntaxError: invalid syntax","TypeError","ValueError","NameError"],correctAnswer:0,explanation:"`=` is the assignment operator. Equality comparison requires `==`. Using `=` in an if condition raises SyntaxError.",hint:"Assignment vs comparison operator."},{id:2,question:"How does Python resolve which `if` an `else` block belongs to?",options:["It always binds to the first `if`","Strictly by the indentation level","By curly braces","By line number"],correctAnswer:1,explanation:"Python uses indentation to determine block structure and associative grouping.",hint:"Whitespace and indentation."},{id:3,question:"What is the output of: `x = 0; if x: print('Yes'); else: print('No')`?",options:["Yes","No","SyntaxError","None"],correctAnswer:1,explanation:"Numeric 0 evaluates to False in boolean context, so the `else` block executes printing 'No'.",hint:"Truthiness of 0."},{id:4,question:"In an `if-elif-else` ladder, what happens once a condition evaluates to True?",options:["All remaining elif conditions are still evaluated","The matching block executes and the entire ladder is exited","The program restarts","The else block always executes"],correctAnswer:1,explanation:"Python evaluates elif conditions sequentially. As soon as one is True, its suite executes and control jumps past the entire construct.",hint:"Mutual exclusivity of branches."},{id:5,question:"What is the output of `res = 100 if 5 > 10 else 200; print(res)`?",options:["100","200","True","False"],correctAnswer:1,explanation:"`5 > 10` is False, so the ternary expression returns the value after `else`, which is 200.",hint:"Ternary operator evaluation."},{id:6,question:"Which of the following is equivalent to `if not (a == b):`?",options:["if a != b:","if a === b:","if a <> b:","if a is b:"],correctAnswer:0,explanation:"`not (a == b)` evaluates to True whenever `a != b`.",hint:"Negation of equality."},{id:7,question:"What will happen if every condition in an `if-elif` ladder is False and there is NO `else` clause?",options:["SyntaxError","Program crashes with IndexError","The entire construct is bypassed without executing any block","The first if block executes"],correctAnswer:2,explanation:"Without an else clause, if no condition matches, execution simply moves to the statement following the construct.",hint:"Optional nature of else."},{id:8,question:"What is the output of: `a = 15; if a > 10: if a > 20: print('High') else: print('Mid') else: print('Low')`?",options:["High","Mid","Low","SyntaxError"],correctAnswer:1,explanation:"`a > 10` is True, entering the outer if. `a > 20` is False, entering the inner else, printing 'Mid'.",hint:"Nested conditional trace."},{id:9,question:"Can an `elif` statement appear before an `if` statement?",options:["Yes","No, an elif must always follow an if statement","Only inside a loop","Yes, with special import"],correctAnswer:1,explanation:"An `elif` is an 'else if' continuation and must strictly follow an initial `if` statement.",hint:"Grammar requirement."},{id:10,question:'What is the boolean value of an empty string `""` in an if statement?',options:["True","False","None","Error"],correctAnswer:1,explanation:'Empty string `""` is falsy in Python.',hint:"Empty string truthiness."},{id:11,question:"What is the output of: `x = 5; y = 10; if x < 10 and y > 5: print('Valid')`?",options:["Valid","No output","SyntaxError","False"],correctAnswer:0,explanation:"Both `x < 10` (5 < 10 = True) and `y > 5` (10 > 5 = True) are True. `True and True = True`, printing 'Valid'.",hint:"Logical and condition."},{id:12,question:"What token MUST conclude every if, elif, and else header line?",options:["Semicolon (;)","Colon (:)","Curly brace ({)","Arrow (->)"],correctAnswer:1,explanation:"In Python syntax, compound statement headers must end with a colon (:).",hint:"Header punctuator."},{id:13,question:"What is the output of: `val = None; if val is None: print('Empty')`?",options:["Empty","None","False","Error"],correctAnswer:0,explanation:"`val is None` evaluates to True, executing the print statement.",hint:"Identity test with None."},{id:14,question:"What is the output of: `x = 2; print('Even' if x % 2 == 0 else 'Odd')`?",options:["Even","Odd","2","True"],correctAnswer:0,explanation:"`2 % 2 == 0` is True, so 'Even' is printed.",hint:"Even parity check."},{id:15,question:"Which year is NOT a leap year?",options:["2000","2024","1900","2028"],correctAnswer:2,explanation:"Century years must be divisible by 400 to be leap years. 1900 is divisible by 100 but not by 400, so it is NOT a leap year.",hint:"Centurial leap year rule."},{id:16,question:"What error is raised if two consecutive lines in an if suite have inconsistent indentation?",options:["TabError or IndentationError","SyntaxError only","ValueError","TypeError"],correctAnswer:0,explanation:"Inconsistent indentation within a suite raises `IndentationError` (or `TabError` if mixing tabs and spaces).",hint:"Indentation violation."},{id:17,question:"What does `pass` do when used inside an if block?",options:["Exits the program","Acts as a syntactic placeholder that does nothing","Skips to the else block","Returns True"],correctAnswer:1,explanation:"`pass` is a null statement used when a statement is required syntactically but no code needs to execute.",hint:"Null placeholder."},{id:25,question:"Why is `if a == True:` considered bad practice compared to `if a:`?",options:["It runs slower and violates PEP 8 pythonic conventions for boolean testing","It causes a compiler error","It inverts the logic","It only works for strings"],correctAnswer:0,explanation:"Directly testing `if a:` is more concise, idiomatic, and works for all truthy values.",hint:"Idiomatic boolean testing."},{id:18,question:"What will `if []: print('A') elif [0]: print('B')` output?",options:["A","B","AB","Nothing"],correctAnswer:1,explanation:"`[]` is empty (False). `[0]` has one item (0), which makes the list non-empty and truthy, printing 'B'.",hint:"Non-empty collection truthiness."},{id:19,question:"What is the output of: `x = 7; if 1 <= x <= 10: print('In Range')`?",options:["In Range","SyntaxError","No output","False"],correctAnswer:0,explanation:"Python chained comparisons are evaluated as `1 <= x and x <= 10`, which is True for x = 7.",hint:"Chained range check."},{id:20,question:"Can an `else` block have a conditional expression attached to it (like `else x > 5:`)?",options:["Yes","No, else cannot take a condition (use elif instead)","Only in Python 3.12+","Yes, if enclosed in brackets"],correctAnswer:1,explanation:"`else:` cannot have a condition. To test another condition, use `elif condition:`.",hint:"Else does not accept expressions."},{id:21,question:"What is the output of: `a = 10; b = 20; m = a if a > b else b; print(m)`?",options:["10","20","None","Error"],correctAnswer:1,explanation:"`a > b` (10 > 20) is False, so the expression yields `b`, which is 20.",hint:"Max value ternary logic."},{id:22,question:"What does the statement `if x in [1, 2, 3]:` check?",options:["Checks if x is equal to the list","Checks if x is one of the elements inside the list","Checks the memory address of x","Returns the index of x"],correctAnswer:1,explanation:"The `in` membership operator returns True if `x` matches any item in the sequence.",hint:"Membership check."},{id:23,question:"What is the output of: `if not None: print('Passed')`?",options:["Passed","None","Failed","SyntaxError"],correctAnswer:0,explanation:"`None` evaluates to False. `not False` is True, so 'Passed' is printed.",hint:"Negation of None."},{id:24,question:"How many times will 'Hit' be printed: `if True: print('Hit'); if True: print('Hit')`?",options:["0","1","2","Infinite"],correctAnswer:2,explanation:"These are two independent `if` statements; both conditions are True, so 'Hit' is printed twice.",hint:"Independent if statements."}],l=`===============================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE 083) - QUICK REVISION NOTE\r
TOPIC 4: CONDITIONAL EXECUTION (NESTED IF-ELIF-ELSE DECISION TREES)\r
Author: Sukanta Hui | Institute: Coder & AccoTax\r
===============================================================================\r
\r
1. CONDITIONAL STRUCTURES IN PYTHON:\r
   - if statement: Simple single-alternative selection.\r
   - if-else statement: Dual-alternative selection.\r
   - if-elif-else ladder: Multi-alternative selection. Evaluated top-to-bottom; once a condition is True, subsequent elif/else blocks are SKIPPED.\r
   - Nested if: An if statement placed inside the suite of another if, elif, or else block.\r
\r
2. THE "DANGLING ELSE" RESOLUTION IN PYTHON:\r
   - In languages like C/Java, an 'else' matches the closest unmatched 'if'.\r
   - In Python, INDENTATION unequivocally binds the 'else' to its parent 'if'.\r
   - Changing indentation alters program execution logic completely!\r
\r
3. TERNARY CONDITIONAL OPERATOR:\r
   - Syntax: variable = value_if_true if condition else value_if_false\r
   - Example: status = "Pass" if marks >= 33 else "Fail"\r
\r
4. COMMON BOARD EXAMINATION ERRORS:\r
   - Using '=' instead of '==' in conditions ('if x = 10:' raises SyntaxError).\r
   - Forgetting the trailing colon (':') at the end of if/elif/else statements.\r
   - Misaligned indentation tabs/spaces causing IndentationError.\r
===============================================================================`,c=`# =====================================================================\r
# CBSE Class 12 Computer Science (083) - Revision Lab\r
# Topic 4: Conditional Execution: Nested if-elif-else Decision Trees\r
# =====================================================================\r
\r
# 1. Single-way, Two-way, and Multi-way Branching\r
marks = 88\r
\r
if marks >= 90:\r
    grade = 'A1'\r
elif marks >= 80:\r
    grade = 'A2'\r
elif marks >= 70:\r
    grade = 'B1'\r
elif marks >= 60:\r
    grade = 'B2'\r
elif marks >= 33:\r
    grade = 'Passed'\r
else:\r
    grade = 'Essential Repeat'\r
\r
print(f"Marks: {marks} -> Awarded Grade: {grade}")\r
\r
# 2. Nested Decision Tree: Leap Year Algorithm\r
def is_leap_year(year):\r
    if year % 4 == 0:\r
        if year % 100 == 0:\r
            if year % 400 == 0:\r
                return True\r
            else:\r
                return False\r
        else:\r
            return True\r
    else:\r
        return False\r
\r
test_years = [1900, 2000, 2024, 2025, 2026]\r
for y in test_years:\r
    print(f"Year {y} is Leap Year? {is_leap_year(y)}")\r
\r
# 3. Dangling-Else Pitfall & Indentation Semantics\r
# In Python, indentation dictates which 'if' an 'else' belongs to!\r
x = 10\r
y = 5\r
\r
print("\\n--- Indentation Scenarios ---")\r
if x > 5:\r
    if y > 10:\r
        print("x > 5 and y > 10")\r
    else:\r
        print("x > 5 and y <= 10 (else binds to INNER if)")\r
\r
# 4. Ternary Conditional Expression\r
age = 18\r
eligibility = "Eligible to Vote" if age >= 18 else "Minor"\r
print(f"\\nAge {age}: {eligibility}")\r
`;function b(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Control Flow"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Conditional Execution: Nested if-elif-else Decision Trees"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master algorithmic branching in Python. Understand single-way, two-way, and multi-alternative selections, nested conditionals, dangling else elimination via indentation, and ternary expressions."})]})]}),e.jsxs("div",{className:"bg-slate-950/90 rounded-2xl p-6 border border-slate-800 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(r,{size:18,className:"text-sky-400"})," Control Branching Architectures"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-sky-400 font-bold block uppercase",children:"1. if-elif-else Ladder"}),e.jsxs("p",{className:"text-slate-300",children:["Evaluates top-down.",e.jsx("br",{}),"First True branch executes.",e.jsx("br",{}),"All other branches skipped!"]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-amber-400 font-bold block uppercase",children:"2. Nested Conditionals"}),e.jsxs("p",{className:"text-slate-300",children:["An if inside another if.",e.jsx("br",{}),"Outer condition MUST be True to evaluate inner condition."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold block uppercase",children:"3. Ternary Operator"}),e.jsxs("p",{className:"text-slate-300",children:["Single line conditional:",e.jsx("br",{}),e.jsx("code",{className:"text-emerald-300",children:"val = X if cond else Y"})]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(a,{size:18,className:"text-sky-400"}),e.jsx("h2",{className:"text-lg font-bold text-white",children:"Executable Laboratory Script: Conditional Logic & Decision Trees"})]}),e.jsx(s,{fileModule:c,title:"conditional_decision_trees_lab.py",highlightLines:[9,11,23,24,25,43]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(n,{title:"CBSE Class XII CS (083) – 25 Diagnostic Questions: Conditionals",questions:o})}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{note:"CBSE board examiners frequently test output tracing with nested if conditions where indentation is subtle. Always align your eyes vertically from the 'else' to locate the exact 'if' it belongs to! — Sukanta Hui"}),e.jsx(i,{content:l,title:"CBSE Class XII CS 083 – Quick Revision Document (Topic 4)",filename:"topic4_conditionals_decision_notes.txt"})]})]})})}export{b as default};
