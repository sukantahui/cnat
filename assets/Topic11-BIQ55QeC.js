import{b as d,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as c}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as p}from"./FAQTemplate-16IfroqC.js";import{P as m}from"./PlainTextPrint-C6NaUtnE.js";import{bB as h,D as u,f as k,g as x,F as g,a9 as f}from"./vendor-icons-JkhsCBm6.js";const y=[{id:1,question:"Which data structure follows the Last-In, First-Out (LIFO) principle?",options:["Queue","Stack","Tree","Array"],correctAnswer:1,explanation:"A Stack strictly operates on LIFO access.",hint:"Stack."},{id:2,question:"At which end of a Python list do Push and Pop operations take place?",options:["Index 0","End of the list (index -1 / len-1)","Middle","Random index"],correctAnswer:1,explanation:"The end of the list acts as the TOP for O(1) efficiency.",hint:"End of the list."},{id:3,question:"Which Python method implements the Push operation?",options:["stk.append()","stk.push()","stk.add()","stk.insert()"],correctAnswer:0,explanation:"stk.append() appends an element to the end of the list in O(1) time.",hint:"stk.append()."},{id:4,question:"Which Python method implements the Pop operation?",options:["stk.remove()","stk.pop()","stk.delete()","stk.drop()"],correctAnswer:1,explanation:"stk.pop() removes and returns the last element.",hint:"stk.pop()."},{id:5,question:"What exception is raised if list.pop() is called on an empty list?",options:["IndexError: pop from empty list","ValueError","TypeError","ZeroDivisionError"],correctAnswer:0,explanation:"Python raises IndexError on empty list pop.",hint:"IndexError."},{id:6,question:"What term describes the error state of attempting to delete from an empty stack?",options:["Overflow","Underflow","Deadlock","Segmentation Fault"],correctAnswer:1,explanation:"Underflow occurs when attempting to pop or peek from an empty stack.",hint:"Underflow."},{id:7,question:"What is the Peek operation?",options:["Inspecting the top-most element without deleting it","Deleting all elements","Counting items","Sorting elements"],correctAnswer:0,explanation:"Peek reads the top value while leaving the stack intact.",hint:"Inspecting top without deleting."},{id:8,question:"In Python, which expression retrieves the top element without removing it?",options:["stk[0]","stk[-1]","stk[len(stk)]","stk.peek()"],correctAnswer:1,explanation:"Negative indexing stk[-1] accesses the top element.",hint:"stk[-1]."},{id:9,question:"In what direction should elements be printed when displaying a stack?",options:["From Bottom up to Top","From TOP down to Bottom","Alphabetically","Randomly"],correctAnswer:1,explanation:"Stacks are canonically traversed from TOP down to bottom.",hint:"From TOP down to Bottom."},{id:10,question:"Which loop range correctly traverses a stack of length N from TOP to bottom?",options:["range(N - 1, -1, -1)","range(N, 0, -1)","range(0, N)","range(N - 1, 0)"],correctAnswer:0,explanation:"range(N - 1, -1, -1) starts at N-1 and stops before -1 (at index 0).",hint:"range(N - 1, -1, -1)."},{id:11,question:"Why should you never use while stk: print(stk.pop()) inside a Display function?",options:["It causes syntax error","It empties and destroys the stack while printing!","It prints in wrong order","It is slow"],correctAnswer:1,explanation:"Display must be non-destructive; popping elements deletes the data.",hint:"Destroys the stack."},{id:12,question:"What is the time complexity of Push and Pop in a list-based stack?",options:["O(1) Constant Time","O(N) Linear Time","O(N^2)","O(log N)"],correctAnswer:0,explanation:"Both append() and pop() on the tail run in O(1) time.",hint:"O(1) Constant Time."},{id:13,question:"What does the expression 'len(stk) == 0' test for?",options:["Empty stack","Full stack","Even count","Odd count"],correctAnswer:0,explanation:"len(stk) == 0 tests whether the stack has zero elements.",hint:"Empty stack."},{id:14,question:"In Python, which built-in function returns a reverse iterator for a list without copying it?",options:["reversed(stk)","stk.reverse()","stk.inverted()","stk.back()"],correctAnswer:0,explanation:"reversed(stk) returns an O(1) memory reverse iterator.",hint:"reversed(stk)."},{id:15,question:"What does 'stk = stk.append(10)' result in?",options:["stk becomes [10]","stk becomes None, destroying the list!","stk becomes 10","TypeError"],correctAnswer:1,explanation:"append() returns None; assigning stk = stk.append(10) sets stk to None.",hint:"stk becomes None."},{id:16,question:"How do you access the Name field in a record stack element [Roll, Name, Marks] at the TOP?",options:["stk[-1][0]","stk[-1][1]","stk[-1][2]","stk.name"],correctAnswer:1,explanation:"stk[-1] accesses the top record; [1] accesses the Name.",hint:"stk[-1][1]."},{id:17,question:"What control structure keeps an interactive stack menu running?",options:["for i in range(5):","while True:","if True:","try-except:"],correctAnswer:1,explanation:"while True: loop provides continuous interactive execution.",hint:"while True:."},{id:18,question:"How do you filter and push keys from dictionary d whose values exceed 80?",options:["for k, v in d.items(): if v > 80: stk.append(k)","for k in d: stk.append(k)","stk = list(d.keys())","stk.append(80)"],correctAnswer:0,explanation:"Iterating through d.items() and checking if v > 80 filters keys.",hint:"for k, v in d.items(): if v > 80: stk.append(k)."},{id:19,question:"What condition checks if integer n is a multiple of both 3 and 7?",options:["n % 3 == 0 and n % 7 == 0","n % 21 == 0","Both A and B are valid","Neither"],correctAnswer:2,explanation:"Both checking individual modulos or modulo 21 correctly verify multiples of both 3 and 7.",hint:"Both A and B are valid."},{id:20,question:"What happens if a recursive function in Python has no base case?",options:["It executes forever","RecursionError: maximum recursion depth exceeded (Call stack overflow)","Memory clears","Output is None"],correctAnswer:1,explanation:"Unbounded recursion fills the call stack, triggering RecursionError.",hint:"RecursionError (Call stack overflow)."},{id:21,question:"Which of the following is NOT an application of a Stack?",options:["Browser Back/Forward navigation","Undo operation in text editors","Evaluating postfix arithmetic expressions","Round Robin CPU process scheduling queue"],correctAnswer:3,explanation:"CPU scheduling queues use a FIFO Queue, not a LIFO Stack.",hint:"Round Robin CPU scheduling queue."},{id:22,question:"How can you drain an entire stack while printing each element in LIFO order?",options:["while len(stk) > 0: print(stk.pop())","print(stk)","for i in stk: print(i)","stk.clear()"],correctAnswer:0,explanation:"Popping in a while loop drains the stack in LIFO order.",hint:"while len(stk) > 0: print(stk.pop())."},{id:23,question:"Can an element be popped from a stack if len(stk) == 0?",options:["Yes, returns 0","No, it triggers Underflow and raises IndexError if not guarded","Yes, returns None automatically","Only on Windows"],correctAnswer:1,explanation:"Popping from an empty list triggers Underflow / IndexError.",hint:"No, triggers Underflow."},{id:24,question:"In the CBSE Class 12 CS theory paper, how many marks does the Stack coding question carry?",options:["1 mark","3 to 4 marks","10 marks","15 marks"],correctAnswer:1,explanation:"Stack coding questions carry 3 or 4 marks in Section C/D.",hint:"3 to 4 marks."},{id:25,question:"Which of the following describes the Push operation on a stack?",options:["Adds to TOP, length increases by 1, O(1) amortized time","Adds to bottom, length decreases","Reads without deleting","Drains the stack"],correctAnswer:0,explanation:"Push adds to TOP, increments length, and operates in O(1) time.",hint:"Adds to TOP, length + 1, O(1) time."}],w=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
SEGMENT 3: DATA STRUCTURES (LINEAR LISTS & STACKS)\r
TOPIC 11: DOWNLOADABLE DOCUMENTS & COMPLETE STACK MASTER COMPENDIUM\r
\r
1. COMPLETE SEGMENT REVISION SUMMARY:\r
- Data Structure Taxonomy: Primitive (int, float, str, bool) vs Non-Primitive (linear: lists, stacks, queues; non-linear: trees, graphs).\r
- Stack Definition: Linear data structure adhering strictly to LIFO (Last In First Out) / FILO (First In Last Out) principle.\r
- TOP Pointer: Single accessible endpoint where all Push and Pop operations take place (index -1 in Python).\r
- Core Operations:\r
  * Push: stk.append(item) -> O(1) amortized time.\r
  * Pop: stk.pop() -> O(1) constant time with Underflow guard.\r
  * Peek: stk[-1] -> O(1) read-only inspection with empty guard.\r
  * Display: Traversal in reverse order from index len(stk)-1 down to 0, marking '<-- TOP'.\r
- Empty Guard: if len(stk) == 0: or if not stk: prevents IndexError crashes.\r
- Record Stacks: Storing composite records [Roll, Name, Marks] as nested sub-lists or tuples.\r
- Board Exam Patterns: Filtering dictionaries (d.items()), numbers (% 5 == 0), strings (vowel start/end), and draining stacks.\r
\r
2. MASTER LAB SCRIPT:\r
- Complete standalone Python lab: stack_data_structures_complete_master_lab.py`,o=`"""\r
CBSE Class 12 Computer Science (Code 083) - Unit I: Data Structures\r
Module: Linear Data Structures & Stack (LIFO) - Complete Master Lab Script\r
Author: Sukanta Hui, Senior CS Educator, Coder & AccoTax, Barrackpore\r
"""\r
\r
def isEmpty(stk):\r
    return len(stk) == 0\r
\r
def Push(stk, item):\r
    stk.append(item)\r
    print(f"PUSH: Added {item} | Stack: {stk} | TOP: {stk[-1]}")\r
\r
def Pop(stk):\r
    if isEmpty(stk):\r
        print("UNDERFLOW: Cannot POP from empty stack!")\r
        return None\r
    val = stk.pop()\r
    print(f"POP: Removed {val} | Remaining: {stk}")\r
    return val\r
\r
def Peek(stk):\r
    if isEmpty(stk):\r
        print("Stack is empty! No element to peek.")\r
        return None\r
    return stk[-1]\r
\r
def Display(stk):\r
    if isEmpty(stk):\r
        print("Stack is empty! Nothing to display.")\r
        return\r
    top = len(stk) - 1\r
    print("\\n--- CURRENT STACK (TOP -> BOTTOM) ---")\r
    print(f"{stk[top]} <-- TOP")\r
    for i in range(top - 1, -1, -1):\r
        print(stk[i])\r
    print("-" * 35)\r
\r
def run_all_demonstrations():\r
    print("=== CBSE CLASS 12 DATA STRUCTURES: COMPLETE STACK LAB ===")\r
    my_stack = []\r
    \r
    # 1. Testing Empty State\r
    print("\\n1. Testing Empty Guards:")\r
    Pop(my_stack)\r
    Peek(my_stack)\r
    Display(my_stack)\r
    \r
    # 2. Pushing Elements\r
    print("\\n2. Testing Push Operations:")\r
    Push(my_stack, 10)\r
    Push(my_stack, 20)\r
    Push(my_stack, 30)\r
    \r
    # 3. Peek and Display\r
    print("\\n3. Testing Peek & Display:")\r
    print(f"Top element: {Peek(my_stack)}")\r
    Display(my_stack)\r
    \r
    # 4. Record-Based Stack Demonstration\r
    print("\\n4. Testing Record-Based Stack:")\r
    rec_stack = []\r
    Push(rec_stack, [101, "Aarav Sharma", 95.5])\r
    Push(rec_stack, [102, "Pooja Roy", 88.0])\r
    Display(rec_stack)\r
    Pop(rec_stack)\r
    Display(rec_stack)\r
\r
if __name__ == "__main__":\r
    run_all_demonstrations()`;function T(){const[n,s]=d.useState(!1),i=()=>{navigator.clipboard.writeText(o),s(!0),setTimeout(()=>s(!1),2e3)},a=()=>{const l=new Blob([o],{type:"text/x-python;charset=utf-8"}),r=URL.createObjectURL(l),t=document.createElement("a");t.href=r,t.download="stack_data_structures_complete_master_lab.py",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(r)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Segment 3 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents & Master Stack Laboratory Compendium"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Access the complete collection of production-ready laboratory scripts, quick revision cheat sheets, and board revision notes for Linear Data Structures and Stacks in Python."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-indigo-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-indigo-500/10 rounded-xl text-indigo-400",children:e.jsx(h,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Stack Script"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Standalone runnable .py file with Push, Pop, Peek, and Display"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Includes comprehensive implementations of scalar stacks, record-based composite stacks, empty guards, and menu-driven command loops."}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:a,className:"flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:[e.jsx(u,{size:14})," Download .py Script"]}),e.jsxs("button",{onClick:i,className:"flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[n?e.jsx(k,{size:14,className:"text-emerald-400"}):e.jsx(x,{size:14}),n?"Copied to Clipboard!":"Copy Source Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-sky-500/10 rounded-xl text-sky-400",children:e.jsx(g,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Concise Revision Compendium"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Formatted study notes ready for printing and revision"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Summarizes all critical CBSE Class 12 board examination rules, LIFO mechanics, Underflow handling, and question patterns."}),e.jsx("div",{className:"pt-2",children:e.jsx(m,{content:w,filename:"cbse_class12_stack_complete_master_notes.txt",title:"Download / Print Master Revision Notes"})})]})]}),e.jsx(c,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Download the master script and practice writing the Push and Pop functions without looking at notes. Board examiners look for clean indentation, proper function arguments, and defensive underflow checks. If you can write them smoothly, you have locked in 100% of the marks in Segment 3!"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-indigo-500/10 rounded-xl text-indigo-400",children:e.jsx(f,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(p,{questions:y})]})]})})}export{T as default};
