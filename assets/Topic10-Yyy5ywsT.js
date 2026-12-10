import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as t}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as r}from"./FAQTemplate-16IfroqC.js";import{P as n}from"./PlainTextPrint-C6NaUtnE.js";import{P as s}from"./PythonFileLoader-VDf8uucH.js";import{aB as i,a1 as o}from"./vendor-icons-JkhsCBm6.js";import"./PythonCodeBlock-BVznkqXS.js";import"./vendor-prism-DAn--oov.js";const a=[{id:1,question:"What is the output of: `for i in range(1, 4): print(i * 2, end='#')`?",options:["2#4#6#","2#4#6","1#2#3#","2 4 6"],correctAnswer:0,explanation:"Loop iterates for i = 1, 2, 3. Each output is followed by '#', yielding '2#4#6#'.",hint:"Trailing end separator."},{id:2,question:"What is `ord('B') - ord('A')` in Python?",options:["1","0","65","66"],correctAnswer:0,explanation:"`ord('B')` is 66, `ord('A')` is 65; 66 - 65 = 1.",hint:"ASCII arithmetic."},{id:3,question:"What is the output of: `s = 'Go'; print(s * 2 + '!')`?",options:["GoGo!","Go!Go!","Go2!","Error"],correctAnswer:0,explanation:"Repetition `s * 2` yields 'GoGo', and concatenating '!' yields 'GoGo!'.",hint:"Operator precedence: * before +."},{id:4,question:"Given `L = [10, 20, 30]`, what is the output of `for i in range(len(L)): L[i] += i; print(L)`?",options:["[10, 21, 32]","[10, 20, 30]","[11, 22, 33]","[0, 1, 2]"],correctAnswer:0,explanation:"L[0] += 0 -> 10; L[1] += 1 -> 21; L[2] += 2 -> 32. Output: `[10, 21, 32]`.",hint:"Adding index to value."},{id:5,question:"What is the output of: `s = 'A1'; print(s.isalnum())`?",options:["True","False","None","Error"],correctAnswer:0,explanation:"'A1' contains only letters and numbers; `isalnum()` returns True.",hint:"Alphanumeric test."},{id:6,question:"What is the output of: `x = 10; y = 20; x, y = y, x + y; print(x, y)`?",options:["20 30","20 20","10 30","30 20"],correctAnswer:0,explanation:"RHS evaluates first: y is 20, x + y is 10 + 20 = 30. Then x = 20, y = 30.",hint:"Simultaneous assignment trace."},{id:7,question:"What will `print('PYTHON'[1:4])` output?",options:["YTH","PYT","YTHO","THO"],correctAnswer:0,explanation:"Indices 1, 2, 3: 'Y', 'T', 'H' -> 'YTH'.",hint:"Slice indices 1 to 3."},{id:8,question:"What is the output of: `for x in range(3, 0, -1): print(x, end=' ')`?",options:["3 2 1 ","3 2 1 0 ","1 2 3 ","3 2 "],correctAnswer:0,explanation:"Starts at 3, stops at 0 (exclusive), step -1: 3, 2, 1.",hint:"Negative step."},{id:9,question:"What is the output of: `d = {'a': 1}; d['b'] = d.get('b', 0) + 5; print(d['b'])`?",options:["5","0","KeyError","None"],correctAnswer:0,explanation:"`d.get('b', 0)` returns 0; 0 + 5 = 5. Value 5 is stored at key 'b'.",hint:"get with default addition."},{id:10,question:"What is the output of: `print('AB'.join(['1', '2', '3']))`?",options:["1AB2AB3","AB1AB2AB3","123AB","Error"],correctAnswer:0,explanation:"'AB' is inserted between each list element: '1AB2AB3'.",hint:"Join separator."},{id:11,question:"What will `print([x for x in range(5) if x % 2 == 0])` output?",options:["[0, 2, 4]","[2, 4]","[0, 1, 2, 3, 4]","[1, 3]"],correctAnswer:0,explanation:"Even integers in range(5) are 0, 2, 4.",hint:"Even filter including 0."},{id:12,question:"What is the output of: `s = 'Exam'; print(s[-2:])`?",options:["am","xa","Ex","m"],correctAnswer:0,explanation:"`s[-2:]` extracts from index -2 ('a') to the end ('m'): 'am'.",hint:"Negative slicing."},{id:13,question:"What is the output of: `a = [1, 2]; b = a * 2; b[0] = 9; print(a)`?",options:["[1, 2]","[9, 2]","[9, 2, 1, 2]","Error"],correctAnswer:0,explanation:"`a * 2` creates a new list `b = [1, 2, 1, 2]`. Mutating `b` does not affect `a`.",hint:"New list creation via repetition."},{id:14,question:"What will `print(bool('False'))` output?",options:["True","False","None","Error"],correctAnswer:0,explanation:"Any non-empty string in Python evaluates to True, even the string `'False'`!",hint:"Non-empty string truthiness."},{id:15,question:"What will `print(10 // 3, 10 % 3)` output?",options:["3 1","3.33 1","3 0","3.0 1"],correctAnswer:0,explanation:"Floor division 10 // 3 is 3; modulo 10 % 3 is 1.",hint:"Integer division and remainder."},{id:16,question:"What is the output of: `t = (1, 2, 3); print(t[1:])`?",options:["(2, 3)","[2, 3]","(1, 2)","2"],correctAnswer:0,explanation:"Slicing a tuple produces another tuple: `(2, 3)`.",hint:"Tuple slice type."},{id:17,question:"What will `print('Hello'.replace('l', 'w', 1))` output?",options:["Hewlo","Hewwo","Hello","wello"],correctAnswer:0,explanation:"The max count argument is 1, so only the first occurrence of 'l' is replaced: 'Hewlo'.",hint:"Replace with max count."},{id:18,question:"What is the output of: `x = 5; print(x > 2 and x < 4 or x == 5)`?",options:["True","False","Error","None"],correctAnswer:0,explanation:"`x > 2 and x < 4` is `True and False = False`. Then `False or (5 == 5)` is True.",hint:"Precedence of and over or."},{id:19,question:"What will `print(list('123'))` output?",options:["['1', '2', '3']","[1, 2, 3]","['123']","Error"],correctAnswer:0,explanation:"`list()` decomposes a string into a list of its individual characters: `['1', '2', '3']`.",hint:"Character list conversion."},{id:20,question:"What is the output of: `s = 'Python'; print(s[::2])`?",options:["Pto","yhn","Py","Error"],correctAnswer:0,explanation:"Characters at indices 0 ('P'), 2 ('t'), 4 ('o'): 'Pto'.",hint:"Step 2 slicing."},{id:21,question:"What will `a = [10]; a.extend('20'); print(a)` output?",options:["[10, '2', '0']","[10, '20']","[10, 20]","Error"],correctAnswer:0,explanation:"`extend()` treats the string `'20'` as an iterable and unpacks each character: `[10, '2', '0']`.",hint:"Extend with string argument."},{id:22,question:"What is the output of: `print(round(4.5), round(5.5))`?",options:["4 6","5 6","4 5","5 5"],correctAnswer:0,explanation:"Banker's rounding rounds half to nearest even integer: 4.5 -> 4, 5.5 -> 6.",hint:"Round half to even."},{id:23,question:"What is the output of: `x = [1, 2, 3]; del x[:2]; print(x)`?",options:["[3]","[1, 2]","[]","Error"],correctAnswer:0,explanation:"`del x[:2]` deletes elements at indices 0 and 1, leaving `[3]`.",hint:"Slice deletion."},{id:24,question:"What will `print('a' in {'a': 1, 'b': 2})` output?",options:["True","False","1","Error"],correctAnswer:0,explanation:"`in` checks dictionary keys by default; 'a' is a key, returning True.",hint:"Key membership."},{id:25,question:"Why do examiners deduct marks if you write `['a', 'b']` instead of `'a', 'b'` for a print output?",options:["Because print(*list) outputs space-separated elements without brackets; writing brackets indicates you confused string output with the internal object representation","Because lists are prohibited","Because Python ignores brackets","No marks are deducted"],correctAnswer:0,explanation:"Examiners evaluate whether students can accurately distinguish between formatted string output and internal container representations.",hint:"Exact string output representation."}],l=`===============================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE 083) - QUICK REVISION NOTE\r
TOPIC 10: SECTION A BOARD EXAM OUTPUT TRACING PROBLEMS & DRY-RUN TABLES\r
Author: Sukanta Hui | Institute: Coder & AccoTax\r
===============================================================================\r
\r
1. WHAT IS A DRY-RUN TABLE?\r
   - A tabular record constructed during examination to simulate the CPU execution cycle.\r
   - Essential columns:\r
     * Step / Line Number\r
     * Loop Variable(s)\r
     * Condition Evaluated (True/False)\r
     * Variable Mutations\r
     * Output Stream Generated\r
\r
2. COMMON SECTION A OUTPUT QUESTION PATTERNS:\r
   Pattern A: String Character-by-Character Transformation:\r
     - Tests isupper(), islower(), isdigit(), chr(), and ord().\r
     - Remember: ord('A')=65, ord('Z')=90; ord('a')=97, ord('z')=122; ord('0')=48, ord('9')=57.\r
   Pattern B: List in-place Modulo Mutation:\r
     - Tests if-elif-else priority inside range(len(L)).\r
     - Check: does an element satisfy MULTIPLE conditions? (elif ensures only first runs!).\r
   Pattern C: Reverse Step Loops:\r
     - range(start, stop, -step). Check boundary exclusions carefully!\r
\r
3. EXAM SUCCESS CHECKLIST:\r
   - Always copy the exact spacing and punctuation (sep and end values) into your final answer.\r
   - Do NOT omit '#' or newline characters when asked for exact output.\r
===============================================================================`,d=`# =====================================================================\r
# CBSE Class 12 Computer Science (083) - Revision Lab\r
# Topic 10: Section A Board Exam Output Tracing Problems & Dry-Run Tables\r
# =====================================================================\r
\r
# Problem 1: String Mutation with ord() and chr()\r
print("--- Problem 1: Character Shift Transformation ---")\r
def transform_string(s):\r
    result = ""\r
    for ch in s:\r
        if ch.isupper():\r
            result += chr(ord(ch) + 1)\r
        elif ch.islower():\r
            result += ch.upper()\r
        else:\r
            result += "#"\r
    return result\r
\r
p1_input = "Py@24"\r
p1_output = transform_string(p1_input)\r
print(f"Input: '{p1_input}' -> Output: '{p1_output}'")\r
# Dry-run:\r
# 'P' -> isupper() -> chr(ord('P')+1) = chr(80+1) = 'Q'\r
# 'y' -> islower() -> 'Y'\r
# '@' -> neither -> '#'\r
# '2' -> neither -> '#'\r
# '4' -> neither -> '#'\r
# Result: "QY###"\r
\r
# Problem 2: List Mutation in Loop with Modulo Logic\r
print("\\n--- Problem 2: List Mutation Trace ---")\r
def process_list(L):\r
    for i in range(len(L)):\r
        if L[i] % 5 == 0:\r
            L[i] //= 5\r
        elif L[i] % 3 == 0:\r
            L[i] //= 3\r
        else:\r
            L[i] *= 2\r
\r
num_list = [10, 9, 7, 25, 6]\r
process_list(num_list)\r
print(f"Processed List: {num_list}")\r
# Dry-run:\r
# 10 % 5 == 0 -> 10 // 5 = 2\r
# 9 % 3 == 0  -> 9 // 3 = 3\r
# 7 -> 7 * 2 = 14\r
# 25 % 5 == 0 -> 25 // 5 = 5\r
# 6 % 3 == 0  -> 6 // 3 = 2\r
# Result: [2, 3, 14, 5, 2]\r
\r
# Problem 3: Nested Loop Output Tracing\r
print("\\n--- Problem 3: Nested Loop Tracing ---")\r
out_stream = []\r
for i in range(1, 4):\r
    for j in range(i, 0, -1):\r
        out_stream.append(str(i * j))\r
print("Stream:", " # ".join(out_stream))\r
# Dry-run:\r
# i=1: j=1 -> 1*1 = 1\r
# i=2: j=2 -> 2*2=4; j=1 -> 2*1=2\r
# i=3: j=3 -> 3*3=9; j=2 -> 3*2=6; j=1 -> 3*1=3\r
# Result: 1 # 4 # 2 # 9 # 6 # 3\r
`;function g(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Exam Output Tracing"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Section A Board Exam Output Tracing Problems & Dry-Run Tables"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master the exact methodology for scoring full marks in CBSE Class 12 Section A output questions. Learn systematic dry-run table construction, ASCII character shift tracking, and loop mutation traps."})]})]}),e.jsxs("div",{className:"bg-slate-950/90 rounded-2xl p-6 border border-slate-800 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(i,{size:18,className:"text-sky-400"})," Standard 4-Column Examination Dry-Run Table"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse border border-slate-800",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 text-sky-400",children:[e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Step #"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Loop Variable"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Condition / Logic"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Variable State Mutation"}),e.jsx("th",{className:"p-2.5 border border-slate-800",children:"Output Stream"})]})}),e.jsxs("tbody",{className:"text-slate-300",children:[e.jsxs("tr",{className:"bg-slate-950",children:[e.jsx("td",{className:"p-2 border border-slate-800",children:"1"}),e.jsx("td",{className:"p-2 border border-slate-800 text-emerald-400",children:"ch = 'P'"}),e.jsx("td",{className:"p-2 border border-slate-800",children:"isupper() == True"}),e.jsx("td",{className:"p-2 border border-slate-800",children:"chr(ord('P')+1) = 'Q'"}),e.jsx("td",{className:"p-2 border border-slate-800 font-bold text-white",children:"'Q'"})]}),e.jsxs("tr",{className:"bg-slate-900/50",children:[e.jsx("td",{className:"p-2 border border-slate-800",children:"2"}),e.jsx("td",{className:"p-2 border border-slate-800 text-emerald-400",children:"ch = 'y'"}),e.jsx("td",{className:"p-2 border border-slate-800",children:"islower() == True"}),e.jsx("td",{className:"p-2 border border-slate-800",children:"'y'.upper() = 'Y'"}),e.jsx("td",{className:"p-2 border border-slate-800 font-bold text-white",children:"'QY'"})]}),e.jsxs("tr",{className:"bg-slate-950",children:[e.jsx("td",{className:"p-2 border border-slate-800",children:"3"}),e.jsx("td",{className:"p-2 border border-slate-800 text-emerald-400",children:"ch = '@'"}),e.jsx("td",{className:"p-2 border border-slate-800",children:"else branch"}),e.jsx("td",{className:"p-2 border border-slate-800",children:"result += '#'"}),e.jsx("td",{className:"p-2 border border-slate-800 font-bold text-white",children:"'QY#'"})]})]})]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(o,{size:18,className:"text-sky-400"}),e.jsx("h2",{className:"text-lg font-bold text-white",children:"Executable Laboratory Script: Board Exam Output Tracing Suite"})]}),e.jsx(s,{fileModule:d,title:"board_output_tracing_master_suite.py",highlightLines:[8,10,12,14,25,27,40]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(r,{title:"CBSE Class XII CS (083) – 25 Diagnostic Questions: Output Tracing",questions:a})}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{note:"When solving CBSE Section A output tracing questions, write the output exactly as it prints on screen. If there is a trailing '#' from end='#', include it! Omitting the final punctuation mark results in half a mark deducted by examiners. — Sukanta Hui"}),e.jsx(n,{content:l,title:"CBSE Class XII CS 083 – Quick Revision Document (Topic 10)",filename:"topic10_output_tracing_notes.txt"})]})]})})}export{g as default};
