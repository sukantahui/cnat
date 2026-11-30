import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as t}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as n}from"./FAQTemplate-16IfroqC.js";import{P as i}from"./PlainTextPrint-C6NaUtnE.js";import{P as r}from"./PythonFileLoader-DZ61U3Y_.js";import{a1 as o}from"./vendor-icons-C-6Ij7BC.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const s=[{id:1,question:"What is the value of the expression `2 ** 3 ** 2` in Python?",options:["64","512","36","18"],correctAnswer:1,explanation:"The exponentiation operator `**` has right-to-left associativity: `2 ** (3 ** 2) = 2 ** 9 = 512`.",hint:"Right-to-left exponentiation."},{id:2,question:"What is the result of `-7 // 2` in Python?",options:["-3","-4","-3.5","-3.0"],correctAnswer:1,explanation:"Floor division `//` always rounds down to the nearest lower integer. `-3.5` rounded down is `-4`.",hint:"Rounds down towards negative infinity."},{id:3,question:"What is the output of `-7 % 2`?",options:["-1","1","0","-0.5"],correctAnswer:1,explanation:"Using the definition `a % b = a - (b * (a // b))`: `-7 - (2 * (-4)) = -7 - (-8) = 1`.",hint:"Remainder formula with negative dividend."},{id:4,question:"What does the expression `10 and 20` evaluate to?",options:["True","10","20","False"],correctAnswer:2,explanation:"`and` evaluates operands from left to right. Since 10 is truthy, it returns the second operand, 20.",hint:"Short-circuit behavior of `and`."},{id:5,question:"What does the expression `0 or 'Python'` evaluate to?",options:["0","'Python'","True","False"],correctAnswer:1,explanation:"In an `or` operation, if the first operand is falsy (0), it evaluates and returns the second operand ('Python').",hint:"Short-circuit behavior of `or`."},{id:6,question:"Which logical operator has the highest precedence in Python?",options:["and","or","not","Both and & or have equal precedence"],correctAnswer:2,explanation:"`not` has higher precedence than `and`, which in turn has higher precedence than `or`.",hint:"Highest logical precedence."},{id:7,question:"What is the output of `print(True + True * 3)`?",options:["6","4","True","3"],correctAnswer:1,explanation:"Multiplication precedes addition: `True * 3` is `1 * 3 = 3`. Then `True + 3` is `1 + 3 = 4`.",hint:"True evaluates as numeric 1."},{id:8,question:"What is the output of `5 < 10 < 15 < 20`?",options:["True","False","SyntaxError","20"],correctAnswer:0,explanation:"Python supports chained comparisons: equivalent to `5 < 10 and 10 < 15 and 15 < 20`, which is True.",hint:"Chained relational comparison."},{id:9,question:"What will `print(10 / 2)` output?",options:["5","5.0","5.00","Raises TypeError"],correctAnswer:1,explanation:"The true division operator `/` always returns a floating-point result in Python 3.",hint:"True division always returns float."},{id:10,question:"What will be printed by `print(bool([]))`?",options:["True","False","None","Error"],correctAnswer:1,explanation:"Empty collections, numeric zeros, and None evaluate to False.",hint:"Empty list falsiness."},{id:11,question:"What is the value of `16 // 3 * 3`?",options:["16","15","15.0","16.0"],correctAnswer:1,explanation:"`//` and `*` have equal precedence and associate left-to-right: `16 // 3` is 5; `5 * 3` is 15.",hint:"Left-to-right associativity."},{id:12,question:"What is the result of `not (5 > 2 and 3 < 1)`?",options:["True","False","None","Error"],correctAnswer:0,explanation:"`5 > 2` is True, `3 < 1` is False; `True and False` is False; `not False` is True.",hint:"Logical negation."},{id:13,question:"What does `False == 0` evaluate to?",options:["True","False","None","SyntaxError"],correctAnswer:0,explanation:"`bool` is a subclass of `int` where `False` has integer value 0 and `True` has integer value 1.",hint:"Numeric equivalence of False."},{id:14,question:"Which operator is evaluated FIRST in `x = 4 + 3 * 2 ** 2`?",options:["+","*","**","="],correctAnswer:2,explanation:"Exponentiation `**` has the highest precedence, evaluated before `*`, `+`, and `=`.",hint:"Highest precedence among arithmetic."},{id:15,question:"What is the value of `4 + 3 * 2 ** 2`?",options:["28","16","49","100"],correctAnswer:1,explanation:"`2 ** 2 = 4`, then `3 * 4 = 12`, then `4 + 12 = 16`.",hint:"Step-by-step precedence."},{id:16,question:"What is short-circuit evaluation?",options:["Stopping expression evaluation as soon as the final truth value is determined","An electric fault in the CPU","A compiler optimization for loops","Using bitwise operators only"],correctAnswer:0,explanation:"Short-circuit evaluation means stopping evaluation of logical expressions as soon as the outcome is guaranteed.",hint:"Halting unnecessary evaluation."},{id:17,question:"What is the result of `(10 > 5) or (1 / 0)`?",options:["ZeroDivisionError","True","False","None"],correctAnswer:1,explanation:"Because `10 > 5` is True, Python short-circuits the `or` expression without evaluating `1 / 0`.",hint:"Short-circuit avoids division by zero."},{id:18,question:"What is the output of `round(2.5)` vs `round(3.5)` in Python 3?",options:["3 and 4","2 and 4","2 and 3","3 and 3"],correctAnswer:1,explanation:"Python 3 uses banker's rounding (round half to even). 2.5 rounds to 2, and 3.5 rounds to 4.",hint:"Round half to even."},{id:19,question:"What is the output of `print(10 != 10 or 20 == 20 and 30 != 30)`?",options:["True","False","Error","None"],correctAnswer:1,explanation:"`and` precedes `or`: `(20 == 20 and 30 != 30)` is `True and False = False`. Then `False or False = False`.",hint:"`and` has higher precedence than `or`."},{id:20,question:"What is the result of `divmod(17, 5)`?",options:["(3, 2)","(2, 3)","3.4","[3, 2]"],correctAnswer:0,explanation:"`divmod(a, b)` returns a tuple `(a // b, a % b)`. For 17 and 5: `(3, 2)`.",hint:"Quotient and remainder pair."},{id:21,question:"Which comparison operator checks if two references DO NOT point to the same object?",options:["!=","is not","not in","<>"],correctAnswer:1,explanation:"`is not` is the identity test operator that returns True if the references are distinct.",hint:"Identity negation."},{id:22,question:"What does `3 < 4 and 4 > 5 or 2 < 3` evaluate to?",options:["True","False","Error","None"],correctAnswer:0,explanation:"`3 < 4 and 4 > 5` is `True and False = False`. Then `False or (2 < 3)` is `False or True = True`.",hint:"Evaluate `and` first, then `or`."},{id:23,question:"What will `print('A' * 3 + 'B')` output?",options:["AAAB","AB * 3","TypeError","A3B"],correctAnswer:0,explanation:"String repetition `*` precedes string concatenation `+`: `'A' * 3` is `'AAA'`, then `'AAA' + 'B'` is `'AAAB'`.",hint:"String operators precedence."},{id:24,question:"What will `print(2 ** 0)` output?",options:["0","1","2","Error"],correctAnswer:1,explanation:"Any non-zero number raised to power 0 equals 1.",hint:"Zero exponent."},{id:25,question:"What is the output of `print(10 // -3)`?",options:["-3","-4","-3.33","Error"],correctAnswer:1,explanation:"10 / -3 is -3.333... Floor division rounds down towards negative infinity, yielding -4.",hint:"Floor rounding down with negative quotient."}],a=`===============================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE 083) - QUICK REVISION NOTE\r
TOPIC 3: OPERATORS & EXPRESSION EVALUATION (PRECEDENCE & SHORT-CIRCUIT)\r
Author: Sukanta Hui | Institute: Coder & AccoTax\r
===============================================================================\r
\r
1. OPERATOR PRECEDENCE TABLE (Highest to Lowest):\r
   1. Parentheses: ( )\r
   2. Exponentiation: ** (Right-to-Left Associativity!)\r
   3. Unary Operators: +x, -x, ~x\r
   4. Multiplication, Division, Floor Division, Modulo: *, /, //, % (Left-to-Right)\r
   5. Addition, Subtraction: +, -\r
   6. Bitwise Shifts: <<, >>\r
   7. Bitwise AND: &\r
   8. Bitwise XOR, OR: ^, |\r
   9. Comparison / Relational & Membership / Identity: ==, !=, <, <=, >, >=, is, in\r
   10. Logical NOT: not\r
   11. Logical AND: and\r
   12. Logical OR: or\r
   13. Assignment Operators: =, +=, -=, etc.\r
\r
2. VITAL BOARD EXAMINATION PITFALLS:\r
   a. Exponentiation Associativity:\r
      '2 ** 3 ** 2' evaluates from RIGHT to LEFT: 2 ** (3 ** 2) = 2 ** 9 = 512.\r
   b. Negative Floor Division (//):\r
      Floors towards negative infinity!\r
      '-7 // 2' yields '-4' (not -3!).\r
   c. Modulo Formula with Negatives:\r
      a % b = a - (b * (a // b))\r
      '-7 % 2' = -7 - (2 * (-4)) = -7 - (-8) = 1.\r
      '7 % -2' = 7 - (-2 * (-4)) = 7 - 8 = -1.\r
\r
3. SHORT-CIRCUIT EVALUATION:\r
   - In 'A and B', if A is falsy, Python returns A immediately without evaluating B.\r
   - In 'A or B', if A is truthy, Python returns A immediately without evaluating B.\r
   - Used to prevent runtime crashes: '(n != 0) and (total / n > 50)'.\r
===============================================================================`,l=`# =====================================================================\r
# CBSE Class 12 Computer Science (083) - Revision Lab\r
# Topic 3: Operators & Expression Evaluation: Precedence, Associativity & Short-Circuit\r
# =====================================================================\r
\r
# 1. Operator Precedence Hierarchy\r
# ** (Right-to-left) > *, /, //, % > +, - > Comparisons > not > and > or\r
\r
# Right-to-Left Associativity of Exponentiation:\r
# 2 ** 3 ** 2 is evaluated as 2 ** (3 ** 2) = 2 ** 9 = 512 (NOT (2**3)**2 = 64)\r
result_exp = 2 ** 3 ** 2\r
print(f"2 ** 3 ** 2 = {result_exp} (Right-to-left evaluation)")\r
\r
# 2. Floor Division with Negative Numbers\r
# Floor division always rounds DOWN towards negative infinity:\r
# 7 // 2 = 3\r
# -7 // 2 = -4 (since -3.5 rounded down is -4)\r
# 7 // -2 = -4\r
print(f"7 // 2 = {7 // 2}")\r
print(f"-7 // 2 = {-7 // 2}")\r
print(f"7 % 2 = {7 % 2}")\r
print(f"-7 % 2 = {-7 % 2} (Formula: r = a - (b * (a // b)) -> -7 - (2 * -4) = 1)")\r
\r
# 3. Short-Circuit Logic Evaluation\r
# 'and' returns the first falsy operand, or the last operand if all are truthy\r
# 'or' returns the first truthy operand, or the last operand if all are falsy\r
\r
print("\\n--- Short-Circuit Logic ---")\r
print("0 and 100:", 0 and 100)           # Returns 0 without evaluating 100\r
print("10 and 20:", 10 and 20)           # Returns 20 (last truthy)\r
print("0 or 'Python':", 0 or 'Python')   # Returns 'Python' (first truthy)\r
print("'' or None:", '' or None)         # Returns None (last falsy)\r
\r
# Preventing ZeroDivisionError using short-circuit:\r
divisor = 0\r
safe_check = (divisor != 0) and (100 / divisor > 5)\r
print(f"Safe check with divisor=0: {safe_check} (No crash!)")\r
`;function v(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Expression Evaluation"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Operators & Expression Evaluation: Precedence, Associativity & Short-Circuit Logic"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master arithmetic operator precedence, right-to-left associativity of exponentiation, negative floor division and modulo mechanics, and short-circuit boolean logic."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-sky-400 uppercase tracking-wider",children:"1. Exponentiation"}),e.jsxs("p",{className:"text-xs text-slate-300",children:[e.jsx("code",{className:"text-pink-400 font-bold",children:"**"})," associates ",e.jsx("strong",{children:"Right-to-Left"}),"!"]}),e.jsx("div",{className:"p-2.5 bg-slate-900 rounded-lg text-xs font-mono text-emerald-300",children:"2 ** 3 ** 2 = 2 ** (9) = 512"})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-400 uppercase tracking-wider",children:"2. Negative Floor Div"}),e.jsxs("p",{className:"text-xs text-slate-300",children:[e.jsx("code",{className:"text-amber-400 font-bold",children:"//"})," rounds ",e.jsx("strong",{children:"DOWN"})," towards -∞!"]}),e.jsx("div",{className:"p-2.5 bg-slate-900 rounded-lg text-xs font-mono text-amber-300",children:"-7 // 2 = -4 (NOT -3!)"})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400 uppercase tracking-wider",children:"3. Short-Circuit"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Stops evaluation as soon as result is guaranteed!"}),e.jsxs("div",{className:"p-2.5 bg-slate-900 rounded-lg text-xs font-mono text-emerald-300",children:["0 and 100 → 0",e.jsx("br",{}),"10 or crash() → 10"]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(o,{size:18,className:"text-sky-400"}),e.jsx("h2",{className:"text-lg font-bold text-white",children:"Executable Laboratory Script: Precedence & Short-Circuit Mechanics"})]}),e.jsx(r,{fileModule:l,title:"operator_precedence_short_circuit_lab.py",highlightLines:[9,17,18,27,28,33]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(n,{title:"CBSE Class XII CS (083) – 25 Diagnostic Questions: Operator Precedence",questions:s})}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{note:"Pay close attention to Section A questions featuring '-7 // 2' or '2 ** 3 ** 2'. Almost 40% of board examinees incorrectly answer -3 and 64 respectively! Remember: exponentiation is right-to-left, and floor division rounds down. — Sukanta Hui"}),e.jsx(i,{content:a,title:"CBSE Class XII CS 083 – Quick Revision Document (Topic 3)",filename:"topic3_operators_precedence_notes.txt"})]})]})})}export{v as default};
