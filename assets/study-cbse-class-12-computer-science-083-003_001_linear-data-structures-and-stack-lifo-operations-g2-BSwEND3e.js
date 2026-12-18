import{j as e,b as u}from"./vendor-react-core-ChRuzK86.js";import{T as P,P as b,F as N}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as C}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{a4 as M,Z as A,z as y,h as j,u as S,ad as E,D as O,p as T,C as I,s as _,R as U,j as B,Q as D,N as F,O as R,l as W,n as L,an as Q,P as H,K as z,by as K,a2 as G,a1 as V}from"./vendor-icons-DglONwLN.js";const Y=[{id:1,question:"In a CBSE question: 'Push all names of students scoring marks > 75 from dictionary d = {'A': 90, 'B': 60}', what is the correct code?",options:["for k, v in d.items(): if v > 75: stk.append(k)","for k in d: stk.append(k)","stk = list(d.keys())","stk.push(d)"],correctAnswer:0,explanation:"Iterating through d.items() and checking if v > 75 appends the matching keys to stk.",hint:"for k, v in d.items(): if v > 75: stk.append(k)."},{id:2,question:"How do you check if an integer 'n' is divisible by 5 in Python?",options:["n / 5 == 0","n % 5 == 0","n // 5 == 0","divisible(n, 5)"],correctAnswer:1,explanation:"The modulo operator % returns remainder; n % 5 == 0 confirms divisibility.",hint:"n % 5 == 0."},{id:3,question:"Consider: words = ['Apple', 'Ball', 'Eagle', 'Cat', 'Owl']. How do you push words starting with a vowel?",options:["vowels = 'AEIOUaeiou'; for w in words: if w[0] in vowels: stk.append(w)","for w in words: stk.append(w)","stk = words","stk.push(vowels)"],correctAnswer:0,explanation:"Checking whether w[0] is in 'AEIOUaeiou' correctly filters words starting with vowels.",hint:"if w[0] in 'AEIOUaeiou': stk.append(w)."},{id:4,question:"What is the standard CBSE pattern to empty a stack completely and display all elements in LIFO order?",options:["while len(stk) > 0: print(stk.pop())","stk.clear()","print(stk)","for i in stk: print(i)"],correctAnswer:0,explanation:"while len(stk) > 0: print(stk.pop()) drains the stack, displaying items in reverse order.",hint:"while len(stk) > 0: print(stk.pop())."},{id:5,question:"Consider: def PushOdd(stk, nums): for n in nums: if n % 2 != 0: stk.append(n). For nums = [10, 21, 32, 43], what is in stk?",options:["[10, 32]","[21, 43]","[10, 21, 32, 43]","[]"],correctAnswer:1,explanation:"21 and 43 are odd numbers, so [21, 43] are pushed.",hint:"[21, 43]."},{id:6,question:"In a CBSE question: 'Write Pop(stk) to delete and return the top element, or print 'Empty' if empty', what is the standard structure?",options:["if len(stk) == 0: print('Empty'); return None; else: return stk.pop()","return stk.pop()","del stk[-1]","stk = []"],correctAnswer:0,explanation:"Checking len(stk) == 0, printing 'Empty', and returning stk.pop() in else fulfills the complete rubric.",hint:"Check empty + else return stk.pop()."},{id:7,question:"What does the expression 'w[-1].lower() in 'aeiou'' check for?",options:["Whether string w starts with a vowel","Whether string w ends with a vowel","Whether string w contains only vowels","Word length"],correctAnswer:1,explanation:"w[-1] accesses the last character; checking membership in vowels verifies ending character.",hint:"Whether string ends with a vowel."},{id:8,question:"Consider: employees = [['E101', 'Amit', 45000], ['E102', 'Ria', 65000]]. To push names of employees earning > 50000, what should be written?",options:["for e in employees: if e[2] > 50000: stk.append(e[1])","for e in employees: stk.append(e)","stk.append(employees)","stk.push(50000)"],correctAnswer:0,explanation:"e[2] is salary; e[1] is name. Checking e[2] > 50000 and appending e[1] pushes the matching names.",hint:"for e in employees: if e[2] > 50000: stk.append(e[1])."},{id:9,question:"What happens if no element in the source list matches the filter condition during a conditional Push?",options:["The stack remains empty (0 elements)","Program crashes","None is pushed","An error is raised"],correctAnswer:0,explanation:"If no elements meet the condition, append() is never invoked, leaving the stack empty.",hint:"Stack remains empty."},{id:10,question:"If a board question asks to 'Display total elements pushed into the stack', what should be returned or printed?",options:["len(stk)","stk.count()","stk.size()","max(stk)"],correctAnswer:0,explanation:"len(stk) gives the total element count.",hint:"len(stk)."},{id:11,question:"Consider: d = {'Delhi': 250, 'Mumbai': 180, 'Kolkata': 300}. If we push cities with pollution > 200, which city is at the TOP of the stack?",options:["Delhi","Mumbai","Kolkata","None"],correctAnswer:2,explanation:"Delhi (250) is pushed first, Kolkata (300) is pushed second, placing Kolkata at the TOP.",hint:"Kolkata (pushed last)."},{id:12,question:"What does the method d.values() return?",options:["A view of dictionary keys","A view of dictionary values","A list of tuples","Total count"],correctAnswer:1,explanation:"d.values() returns an iterable view of all values in the dictionary.",hint:"View of dictionary values."},{id:13,question:"What does the method d.keys() return?",options:["A view of all dictionary keys","A view of values","Sorted list","None"],correctAnswer:0,explanation:"d.keys() returns an iterable view of all keys in the dictionary.",hint:"View of all dictionary keys."},{id:14,question:"What does the method d.items() return?",options:["A view of key-value pairs as (key, value) tuples","Only keys","Only values","Total length"],correctAnswer:0,explanation:"d.items() yields (key, value) pairs, ideal for unpacking in for loops: 'for k, v in d.items():'.",hint:"View of (key, value) tuples."},{id:15,question:"Consider: def PushMultiples(stk, nums): for n in nums: if n % 3 == 0 and n % 5 == 0: stk.append(n). What numbers are pushed?",options:["Multiples of 3 only","Multiples of 5 only","Multiples of both 3 and 5 (i.e. multiples of 15)","Odd numbers"],correctAnswer:2,explanation:"The 'and' operator requires both conditions to be True, selecting multiples of 15.",hint:"Multiples of both 3 and 5 (multiples of 15)."},{id:16,question:"How do you check if a string 's' has length between 4 and 8 inclusive?",options:["4 <= len(s) <= 8","len(s) >= 4 and len(s) <= 8","Both A and B are valid in Python","Neither"],correctAnswer:2,explanation:"Python supports both chained comparisons and boolean 'and' expressions.",hint:"Both A and B are valid."},{id:17,question:"In CBSE board marking keys, what is the weightage of the 'if' condition check in a conditional push function?",options:["1 mark","0 marks","All 4 marks","3 marks"],correctAnswer:0,explanation:"Formulating the correct filtering logic accounts for 1 mark in the rubric.",hint:"1 mark."},{id:18,question:"Consider: words = ['noon', 'radar', 'python', 'level']. To push palindromes, what condition is used?",options:["if w == w[::-1]:","if w == reversed(w):","if palindrome(w):","if w[0] == w[1]:"],correctAnswer:0,explanation:"Slice w[::-1] reverses the string; if w == w[::-1], it is a palindrome.",hint:"if w == w[::-1]:."},{id:19,question:"What elements are pushed from ['noon', 'radar', 'python', 'level'] using 'if w == w[::-1]: stk.append(w)'?",options:["['noon', 'radar', 'level']","['python']","All words","None"],correctAnswer:0,explanation:"'noon', 'radar', and 'level' read identically backwards and forwards.",hint:"['noon', 'radar', 'level']."},{id:20,question:"Consider: def PushNegatives(stk, nums): for x in nums: if x < 0: stk.append(x). For nums = [5, -2, 8, -9, 0], what is stk?",options:["[-2, -9]","[5, 8, 0]","[-2]","[-9]"],correctAnswer:0,explanation:"Only negative numbers -2 and -9 are pushed.",hint:"[-2, -9]."},{id:21,question:"What is printed if PopAll(stk) is called on stk = [-2, -9]?",options:["-2 then -9","-9 then -2 (LIFO order)","None","[-2, -9]"],correctAnswer:1,explanation:"-9 was pushed last (TOP) and is popped first, followed by -2.",hint:"-9 then -2."},{id:22,question:"Can a function both push elements and return the resulting stack in Python?",options:["Yes, though returning is optional since lists mutate by reference","No, push cannot return anything","Only in C","Only with tuples"],correctAnswer:0,explanation:"Returning stk is valid and convenient, though caller already holds the mutated list reference.",hint:"Yes, optional but valid."},{id:23,question:"In a CBSE question: 'Write a function PushPhone(PhoneDict, Stk)', what are the two parameters?",options:["PhoneDict is the source dictionary, Stk is the target stack list","Two numbers","Two strings","Operating system ports"],correctAnswer:0,explanation:"PhoneDict provides the input dataset; Stk is the list accumulating filtered items.",hint:"Source dictionary and target stack list."},{id:24,question:"What happens if a student writes 'stk.append(name, marks)' instead of 'stk.append([name, marks])'?",options:["Works fine","Raises TypeError: append() takes exactly one argument (2 given)","Creates a tuple","Only pushes name"],correctAnswer:1,explanation:"append() accepts strictly one argument; multiple values must be grouped in a list or tuple.",hint:"TypeError: append() takes exactly one argument."},{id:25,question:"Which pattern guarantees 100% full marks in CBSE Class 12 CS Stack questions?",options:["Clear function names, correct conditional logic, stk.append(), underflow check in Pop(), and non-destructive Display()","Writing everything in one massive line","Importing external libraries","Using while loops without condition"],correctAnswer:0,explanation:"Clean modular functions matching the question prompt with underflow protection guarantee full marks.",hint:"Modular functions + accurate conditions + underflow checks."}],$=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
SEGMENT 3: DATA STRUCTURES (LINEAR LISTS & STACKS)\r
TOPIC 10: CBSE BOARD STANDARD STACK QUESTION PATTERNS\r
\r
1. THE FIVE CLASSIC CBSE BOARD QUESTION ARCHETYPES:\r
Archetype 1: Conditional Push from a Dictionary\r
  Given a dictionary of employee salaries or student marks:\r
  d = {"Aarav": 95, "Pooja": 72, "Tanmay": 88}\r
  Task: Push names of students who scored > 75 onto a stack.\r
  def Push(d, stk):\r
      for name, marks in d.items():\r
          if marks > 75:\r
              stk.append(name)\r
\r
Archetype 2: Conditional Push from a List of Numbers\r
  numbers = [12, 15, 20, 25, 33, 40]\r
  Task: Push all numbers divisible by 5.\r
  def PushDiv5(stk, nums):\r
      for n in nums:\r
          if n % 5 == 0:\r
              stk.append(n)\r
\r
Archetype 3: String Filtering (Vowels / String Length)\r
  words = ["Apple", "Sky", "Elephant", "Ink", "Dry"]\r
  Task: Push words starting with a vowel.\r
  def PushVowel(stk, word_list):\r
      vowels = "AEIOUaeiou"\r
      for w in word_list:\r
          if w[0] in vowels:\r
              stk.append(w)\r
\r
Archetype 4: Pop and Display all Elements until Stack is Empty\r
  def PopAll(stk):\r
      while len(stk) > 0:\r
          print(stk.pop())\r
      print("Stack Empty / Underflow")\r
\r
Archetype 5: Record-Based Push and Count\r
  Push records where city == "Delhi" and return total count pushed.\r
\r
2. BOARD MARKING SCHEME BREAKDOWN (3 to 4 Marks):\r
- 1 Mark: Correct loop traversal through source data (list or dictionary).\r
- 1 Mark: Accurate conditional check ('if marks > 75:' or 'if n % 5 == 0:').\r
- 1 Mark: Correct Push operation ('stk.append(...)').\r
- 1 Mark: Pop function with Underflow check and clean return/print.`,Z=`"""\r
CBSE Class 12 Computer Science - Data Structures\r
Topic 10: CBSE Board Examination Standard Question Patterns\r
Author: Sukanta Hui, Senior CS Educator, Coder & AccoTax\r
"""\r
\r
def demonstrate_board_patterns():\r
    print("--- PATTERN 1: CONDITIONAL PUSH FROM DICTIONARY (MARKS > 75) ---")\r
    student_dict = {\r
        "Aarav": 92,\r
        "Diya": 68,\r
        "Rohan": 84,\r
        "Pooja": 71,\r
        "Tanmay": 95\r
    }\r
    high_scorers_stack = []\r
    \r
    # Push students with marks > 75\r
    for name, marks in student_dict.items():\r
        if marks > 75:\r
            high_scorers_stack.append(name)\r
            \r
    print(f"Source Dictionary: {student_dict}")\r
    print(f"Resulting Stack of High Scorers: {high_scorers_stack}")\r
    print(f"Top Student: {high_scorers_stack[-1]}")\r
    \r
    print("\\n--- PATTERN 2: CONDITIONAL PUSH (NUMBERS DIVISIBLE BY 5) ---")\r
    nums = [12, 25, 33, 50, 64, 75, 82]\r
    div5_stack = []\r
    for n in nums:\r
        if n % 5 == 0:\r
            div5_stack.append(n)\r
    print(f"Source Numbers: {nums}")\r
    print(f"Stack (Divisible by 5): {div5_stack}")\r
    \r
    print("\\n--- PATTERN 3: POP ALL AND DISPLAY IN LIFO ORDER ---")\r
    print("Popping all elements until stack is empty:")\r
    while len(div5_stack) > 0:\r
        val = div5_stack.pop()\r
        print(f"Popped: {val}")\r
        \r
    print(f"Stack state after full drain: {div5_stack} (Underflow safe!)")\r
\r
if __name__ == "__main__":\r
    demonstrate_board_patterns()`;function J(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Segment 3 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Board Exam Mastery"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"CBSE Board Standard Stack Question Patterns (Conditional Push & Filtering)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Crack the exact 3-mark and 4-mark questions appearing in CBSE Class 12 board examination papers. Master conditional pushes from dictionaries, numerical divisibility filtering, string vowel parsing, and full stack drain algorithms."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 rounded-xl text-amber-400 w-fit",children:e.jsx(M,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Pattern 1: Dictionary Filter"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Iterate ",e.jsx("code",{className:"text-amber-300",children:"d.items()"}),". Filter by threshold (e.g. ",e.jsx("code",{className:"text-amber-300",children:"marks > 75"}),") and push matching keys."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-sky-500/10 rounded-xl text-sky-400 w-fit",children:e.jsx(A,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Pattern 2: Numerical Filter"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Iterate list. Check divisibility using modulo ",e.jsx("code",{className:"text-sky-300",children:"n % 5 == 0"})," or even/odd parity before pushing."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400 w-fit",children:e.jsx(y,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Pattern 3: Pop All (Drain)"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Draining the stack in LIFO order with ",e.jsx("code",{className:"text-emerald-300",children:"while len(stk) > 0: print(stk.pop())"})," until empty."]})]})]}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(j,{className:"text-amber-400",size:22}),"CBSE Official Sample Paper Blueprint"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-xs sm:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"text-amber-400 font-semibold",children:"# Archetype: Push from Dictionary & Pop with Underflow"}),e.jsxs("p",{children:[e.jsx("span",{className:"text-purple-400",children:"def"})," ",e.jsx("span",{className:"text-sky-300",children:"Push_Elements"}),"(DictData, Stk):"]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"for"})," key, val ",e.jsx("span",{className:"text-purple-400",children:"in"})," DictData.items():"]}),e.jsxs("p",{className:"pl-8",children:[e.jsx("span",{className:"text-purple-400",children:"if"})," val >= ",e.jsx("span",{className:"text-amber-300",children:"80"}),":"]}),e.jsxs("p",{className:"pl-12",children:["Stk.append(key)  ",e.jsx("span",{className:"text-slate-500",children:"# 2 Marks allotted"})]}),e.jsx("br",{}),e.jsxs("p",{children:[e.jsx("span",{className:"text-purple-400",children:"def"})," ",e.jsx("span",{className:"text-rose-300",children:"Pop_Elements"}),"(Stk):"]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"if"})," len(Stk) == ",e.jsx("span",{className:"text-amber-300",children:"0"}),":"]}),e.jsxs("p",{className:"pl-8",children:["print(",e.jsx("span",{className:"text-rose-300",children:'"Underflow: Stack is empty"'}),")  ",e.jsx("span",{className:"text-slate-500",children:"# 1 Mark"})]}),e.jsxs("p",{className:"pl-8",children:[e.jsx("span",{className:"text-purple-400",children:"return"})," ",e.jsx("span",{className:"text-purple-400",children:"None"})]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"else"}),":"]}),e.jsxs("p",{className:"pl-8",children:[e.jsx("span",{className:"text-purple-400",children:"return"})," Stk.pop()  ",e.jsx("span",{className:"text-slate-500",children:"# 1 Mark"})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(A,{className:"text-amber-400",size:20}),"Practical Lab Demonstration"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"cbse_board_stack_patterns_lab.py"})]}),e.jsx(C,{code:Z,fileName:"cbse_board_stack_patterns_lab.py",title:"CBSE Board Standard Stack Question Patterns"})]}),e.jsx(P,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"In your CBSE board paper, the Stack question in Section C (often Q30 or Q31) has an internal choice. One option asks you to push from a dictionary, while the other asks to push from a list of tuples. Both are very straightforward if you use .items() or tuple indexing. This question is a guaranteed 3 or 4 marks if you remember the Underflow check!"}),e.jsx(b,{content:$,filename:"cbse_class12_stack_board_patterns.txt",title:"Download Topic 10 Concise Revision Notes"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 rounded-xl text-amber-400",children:e.jsx(S,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(N,{questions:Y})]})]})})}const me=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})),X=[{id:1,question:"Which data structure follows the Last-In, First-Out (LIFO) principle?",options:["Queue","Stack","Tree","Array"],correctAnswer:1,explanation:"A Stack strictly operates on LIFO access.",hint:"Stack."},{id:2,question:"At which end of a Python list do Push and Pop operations take place?",options:["Index 0","End of the list (index -1 / len-1)","Middle","Random index"],correctAnswer:1,explanation:"The end of the list acts as the TOP for O(1) efficiency.",hint:"End of the list."},{id:3,question:"Which Python method implements the Push operation?",options:["stk.append()","stk.push()","stk.add()","stk.insert()"],correctAnswer:0,explanation:"stk.append() appends an element to the end of the list in O(1) time.",hint:"stk.append()."},{id:4,question:"Which Python method implements the Pop operation?",options:["stk.remove()","stk.pop()","stk.delete()","stk.drop()"],correctAnswer:1,explanation:"stk.pop() removes and returns the last element.",hint:"stk.pop()."},{id:5,question:"What exception is raised if list.pop() is called on an empty list?",options:["IndexError: pop from empty list","ValueError","TypeError","ZeroDivisionError"],correctAnswer:0,explanation:"Python raises IndexError on empty list pop.",hint:"IndexError."},{id:6,question:"What term describes the error state of attempting to delete from an empty stack?",options:["Overflow","Underflow","Deadlock","Segmentation Fault"],correctAnswer:1,explanation:"Underflow occurs when attempting to pop or peek from an empty stack.",hint:"Underflow."},{id:7,question:"What is the Peek operation?",options:["Inspecting the top-most element without deleting it","Deleting all elements","Counting items","Sorting elements"],correctAnswer:0,explanation:"Peek reads the top value while leaving the stack intact.",hint:"Inspecting top without deleting."},{id:8,question:"In Python, which expression retrieves the top element without removing it?",options:["stk[0]","stk[-1]","stk[len(stk)]","stk.peek()"],correctAnswer:1,explanation:"Negative indexing stk[-1] accesses the top element.",hint:"stk[-1]."},{id:9,question:"In what direction should elements be printed when displaying a stack?",options:["From Bottom up to Top","From TOP down to Bottom","Alphabetically","Randomly"],correctAnswer:1,explanation:"Stacks are canonically traversed from TOP down to bottom.",hint:"From TOP down to Bottom."},{id:10,question:"Which loop range correctly traverses a stack of length N from TOP to bottom?",options:["range(N - 1, -1, -1)","range(N, 0, -1)","range(0, N)","range(N - 1, 0)"],correctAnswer:0,explanation:"range(N - 1, -1, -1) starts at N-1 and stops before -1 (at index 0).",hint:"range(N - 1, -1, -1)."},{id:11,question:"Why should you never use while stk: print(stk.pop()) inside a Display function?",options:["It causes syntax error","It empties and destroys the stack while printing!","It prints in wrong order","It is slow"],correctAnswer:1,explanation:"Display must be non-destructive; popping elements deletes the data.",hint:"Destroys the stack."},{id:12,question:"What is the time complexity of Push and Pop in a list-based stack?",options:["O(1) Constant Time","O(N) Linear Time","O(N^2)","O(log N)"],correctAnswer:0,explanation:"Both append() and pop() on the tail run in O(1) time.",hint:"O(1) Constant Time."},{id:13,question:"What does the expression 'len(stk) == 0' test for?",options:["Empty stack","Full stack","Even count","Odd count"],correctAnswer:0,explanation:"len(stk) == 0 tests whether the stack has zero elements.",hint:"Empty stack."},{id:14,question:"In Python, which built-in function returns a reverse iterator for a list without copying it?",options:["reversed(stk)","stk.reverse()","stk.inverted()","stk.back()"],correctAnswer:0,explanation:"reversed(stk) returns an O(1) memory reverse iterator.",hint:"reversed(stk)."},{id:15,question:"What does 'stk = stk.append(10)' result in?",options:["stk becomes [10]","stk becomes None, destroying the list!","stk becomes 10","TypeError"],correctAnswer:1,explanation:"append() returns None; assigning stk = stk.append(10) sets stk to None.",hint:"stk becomes None."},{id:16,question:"How do you access the Name field in a record stack element [Roll, Name, Marks] at the TOP?",options:["stk[-1][0]","stk[-1][1]","stk[-1][2]","stk.name"],correctAnswer:1,explanation:"stk[-1] accesses the top record; [1] accesses the Name.",hint:"stk[-1][1]."},{id:17,question:"What control structure keeps an interactive stack menu running?",options:["for i in range(5):","while True:","if True:","try-except:"],correctAnswer:1,explanation:"while True: loop provides continuous interactive execution.",hint:"while True:."},{id:18,question:"How do you filter and push keys from dictionary d whose values exceed 80?",options:["for k, v in d.items(): if v > 80: stk.append(k)","for k in d: stk.append(k)","stk = list(d.keys())","stk.append(80)"],correctAnswer:0,explanation:"Iterating through d.items() and checking if v > 80 filters keys.",hint:"for k, v in d.items(): if v > 80: stk.append(k)."},{id:19,question:"What condition checks if integer n is a multiple of both 3 and 7?",options:["n % 3 == 0 and n % 7 == 0","n % 21 == 0","Both A and B are valid","Neither"],correctAnswer:2,explanation:"Both checking individual modulos or modulo 21 correctly verify multiples of both 3 and 7.",hint:"Both A and B are valid."},{id:20,question:"What happens if a recursive function in Python has no base case?",options:["It executes forever","RecursionError: maximum recursion depth exceeded (Call stack overflow)","Memory clears","Output is None"],correctAnswer:1,explanation:"Unbounded recursion fills the call stack, triggering RecursionError.",hint:"RecursionError (Call stack overflow)."},{id:21,question:"Which of the following is NOT an application of a Stack?",options:["Browser Back/Forward navigation","Undo operation in text editors","Evaluating postfix arithmetic expressions","Round Robin CPU process scheduling queue"],correctAnswer:3,explanation:"CPU scheduling queues use a FIFO Queue, not a LIFO Stack.",hint:"Round Robin CPU scheduling queue."},{id:22,question:"How can you drain an entire stack while printing each element in LIFO order?",options:["while len(stk) > 0: print(stk.pop())","print(stk)","for i in stk: print(i)","stk.clear()"],correctAnswer:0,explanation:"Popping in a while loop drains the stack in LIFO order.",hint:"while len(stk) > 0: print(stk.pop())."},{id:23,question:"Can an element be popped from a stack if len(stk) == 0?",options:["Yes, returns 0","No, it triggers Underflow and raises IndexError if not guarded","Yes, returns None automatically","Only on Windows"],correctAnswer:1,explanation:"Popping from an empty list triggers Underflow / IndexError.",hint:"No, triggers Underflow."},{id:24,question:"In the CBSE Class 12 CS theory paper, how many marks does the Stack coding question carry?",options:["1 mark","3 to 4 marks","10 marks","15 marks"],correctAnswer:1,explanation:"Stack coding questions carry 3 or 4 marks in Section C/D.",hint:"3 to 4 marks."},{id:25,question:"Which of the following describes the Push operation on a stack?",options:["Adds to TOP, length increases by 1, O(1) amortized time","Adds to bottom, length decreases","Reads without deleting","Drains the stack"],correctAnswer:0,explanation:"Push adds to TOP, increments length, and operates in O(1) time.",hint:"Adds to TOP, length + 1, O(1) time."}],ee=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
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
- Complete standalone Python lab: stack_data_structures_complete_master_lab.py`,q=`"""\r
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
    run_all_demonstrations()`;function te(){const[i,d]=u.useState(!1),l=()=>{navigator.clipboard.writeText(q),d(!0),setTimeout(()=>d(!1),2e3)},k=()=>{const o=new Blob([q],{type:"text/x-python;charset=utf-8"}),h=URL.createObjectURL(o),a=document.createElement("a");a.href=h,a.download="stack_data_structures_complete_master_lab.py",document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(h)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Segment 3 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents & Master Stack Laboratory Compendium"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Access the complete collection of production-ready laboratory scripts, quick revision cheat sheets, and board revision notes for Linear Data Structures and Stacks in Python."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-indigo-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-indigo-500/10 rounded-xl text-indigo-400",children:e.jsx(E,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Stack Script"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Standalone runnable .py file with Push, Pop, Peek, and Display"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Includes comprehensive implementations of scalar stacks, record-based composite stacks, empty guards, and menu-driven command loops."}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:k,className:"flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:[e.jsx(O,{size:14})," Download .py Script"]}),e.jsxs("button",{onClick:l,className:"flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[i?e.jsx(T,{size:14,className:"text-emerald-400"}):e.jsx(I,{size:14}),i?"Copied to Clipboard!":"Copy Source Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-sky-500/10 rounded-xl text-sky-400",children:e.jsx(_,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Concise Revision Compendium"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Formatted study notes ready for printing and revision"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Summarizes all critical CBSE Class 12 board examination rules, LIFO mechanics, Underflow handling, and question patterns."}),e.jsx("div",{className:"pt-2",children:e.jsx(b,{content:ee,filename:"cbse_class12_stack_complete_master_notes.txt",title:"Download / Print Master Revision Notes"})})]})]}),e.jsx(P,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Download the master script and practice writing the Push and Pop functions without looking at notes. Board examiners look for clean indentation, proper function arguments, and defensive underflow checks. If you can write them smoothly, you have locked in 100% of the marks in Segment 3!"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-indigo-500/10 rounded-xl text-indigo-400",children:e.jsx(S,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(N,{questions:X})]})]})})}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})),c=[{id:1,question:"Which data structure operates on the Last-In-First-Out (LIFO) access discipline?",options:["Queue","Stack","Tree","Array"],correctAnswer:1,explanation:"A Stack is strictly a LIFO data structure.",hint:"Stack."},{id:2,question:"At which position of a Python list is the TOP of the stack maintained for O(1) performance?",options:["Index 0","The end of the list (index -1)","Index 1","The middle"],correctAnswer:1,explanation:"The end of the list (index -1) requires zero element shifting, running in O(1) time.",hint:"Index -1 (end of list)."},{id:3,question:"Which built-in list method implements the Push operation?",options:["stk.append()","stk.push()","stk.add()","stk.insert()"],correctAnswer:0,explanation:"stk.append() appends an element to the TOP in O(1) time.",hint:"stk.append()."},{id:4,question:"Which built-in list method implements the Pop operation?",options:["stk.remove()","stk.pop()","stk.delete()","stk.drop()"],correctAnswer:1,explanation:"stk.pop() extracts and returns the last element.",hint:"stk.pop()."},{id:5,question:"What exception is raised if list.pop() is called on an empty list?",options:["IndexError","ValueError","KeyError","TypeError"],correctAnswer:0,explanation:"Python raises IndexError: pop from empty list.",hint:"IndexError."},{id:6,question:"What is the error condition of attempting to delete from an empty stack called?",options:["Overflow","Underflow","Deadlock","Memory Leak"],correctAnswer:1,explanation:"Underflow occurs when attempting to pop from an empty collection.",hint:"Underflow."},{id:7,question:"What operation inspects the top element without removing it from the stack?",options:["Pop","Peek (or Top)","Push","Display"],correctAnswer:1,explanation:"Peek inspects the top element non-destructively.",hint:"Peek (or Top)."},{id:8,question:"What Python index accesses the top element without popping it?",options:["stk[0]","stk[-1]","stk[len(stk)]","stk.peek()"],correctAnswer:1,explanation:"Negative indexing stk[-1] accesses the top element directly.",hint:"stk[-1]."},{id:9,question:"In what order are stack elements printed during Display traversal?",options:["From Bottom up to TOP","From TOP down to Bottom","Alphabetical order","Randomly"],correctAnswer:1,explanation:"Stacks are canonically displayed from TOP down to bottom.",hint:"From TOP down to Bottom."},{id:10,question:"Which range expression traverses a list of length N from TOP down to bottom index 0?",options:["range(N - 1, -1, -1)","range(N, 0, -1)","range(0, N)","range(N, -1)"],correctAnswer:0,explanation:"range(N - 1, -1, -1) starts at N-1 and stops at 0.",hint:"range(N - 1, -1, -1)."},{id:11,question:"Why should a Display function NOT use stk.pop()?",options:["It destroys the stack by deleting all elements while printing","It causes syntax error","It is illegal in Python","It reverses the list"],correctAnswer:0,explanation:"Display must be non-destructive; popping elements destroys the user's data.",hint:"Destroys the stack."},{id:12,question:"What is the time complexity of Push and Pop when implemented at the end of a Python list?",options:["O(1) Constant Time","O(N) Linear Time","O(N^2)","O(log N)"],correctAnswer:0,explanation:"Both append() and pop() on the tail take O(1) time.",hint:"O(1) Constant Time."},{id:13,question:"What condition checks if a stack is completely empty?",options:["len(stk) == 0","not stk","stk == []","All of the mentioned"],correctAnswer:3,explanation:"All three expressions correctly evaluate to True when the list is empty.",hint:"All of the mentioned."},{id:14,question:"What is the value of TOP when a stack is completely empty?",options:["0","1","-1 (or None)","Infinity"],correctAnswer:2,explanation:"Conventionally, TOP is initialized to -1 (or None) when empty.",hint:"-1 (or None)."},{id:15,question:"What happens if you execute stk = stk.append(50)?",options:["stk is updated correctly","stk becomes None, destroying the list!","stk becomes 50","IndexError occurs"],correctAnswer:1,explanation:"append() returns None, so assigning stk = stk.append(50) wipes the list to None.",hint:"stk becomes None."},{id:16,question:"In a record stack storing [Roll, Name, Marks], how do you access the Marks of the top student?",options:["stk[-1][0]","stk[-1][1]","stk[-1][2]","stk.marks"],correctAnswer:2,explanation:"Index 2 corresponds to Marks in the 0-indexed sub-list.",hint:"stk[-1][2]."},{id:17,question:"What control structure keeps an interactive stack menu active?",options:["while True:","for i in range(10):","if True:","try-finally:"],correctAnswer:0,explanation:"An infinite 'while True:' loop keeps the interactive CLI menu running.",hint:"while True:."},{id:18,question:"How do you push all names from dictionary d where marks >= 90?",options:["for name, m in d.items(): if m >= 90: stk.append(name)","for name in d: stk.append(name)","stk = list(d.keys())","stk.append(90)"],correctAnswer:0,explanation:"Iterating through d.items() and checking if m >= 90 pushes the matching names.",hint:"for name, m in d.items(): if m >= 90: stk.append(name)."},{id:19,question:"How do you check if an integer 'n' is even in Python?",options:["n % 2 == 0","n / 2 == 0","n // 2 == 0","is_even(n)"],correctAnswer:0,explanation:"Modulo by 2 yielding 0 confirms an even number.",hint:"n % 2 == 0."},{id:20,question:"What error occurs if a recursive function lacks a base case?",options:["RecursionError (Call stack overflow)","IndexError","ZeroDivisionError","SyntaxError"],correctAnswer:0,explanation:"Infinite recursive calls exhaust the call stack, raising RecursionError.",hint:"RecursionError (Call stack overflow)."},{id:21,question:"Which of the following is a classic real-world application of Stacks?",options:["Undo mechanism in software (Ctrl+Z)","Evaluating postfix arithmetic","Matching balanced brackets in compilers","All of the mentioned"],correctAnswer:3,explanation:"All three are classic real-world computing applications of Stacks.",hint:"All of the mentioned."},{id:22,question:"How do you drain a stack completely and display all elements in LIFO order?",options:["while len(stk) > 0: print(stk.pop())","print(stk)","stk.clear()","del stk"],correctAnswer:0,explanation:"Popping in a while loop empties the stack, displaying items in reverse order.",hint:"while len(stk) > 0: print(stk.pop())."},{id:23,question:"What does list.clear() do in Python?",options:["Removes all elements, leaving the list empty []","Deletes variable","Sets all elements to 0","Raises error"],correctAnswer:0,explanation:"clear() removes all elements in-place, resetting length to 0.",hint:"Removes all elements, leaving []."},{id:24,question:"What is the weightage of the Stack question in the CBSE Class 12 Computer Science theory paper?",options:["1 mark","3 to 4 marks","10 marks","15 marks"],correctAnswer:1,explanation:"Stack implementation programming questions typically carry 3 or 4 marks.",hint:"3 to 4 marks."},{id:25,question:"Which principle makes Stacks ideal for function call execution and backtracking?",options:["LIFO (Last In, First Out)","FIFO (First In, First Out)","Random Access","Hashing"],correctAnswer:0,explanation:"LIFO allows the most recent function or step to be unwound first upon completion.",hint:"LIFO (Last In, First Out)."}],ne=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
SEGMENT 3: DATA STRUCTURES (LINEAR LISTS & STACKS)\r
TOPIC 12: PRACTICE YOUR SKILL HERE (DIAGNOSTIC MASTERY ASSESSMENT)\r
\r
1. PURPOSE OF DIAGNOSTIC ASSESSMENT:\r
- 25 authentic, rigorous CBSE Class 12 board examination questions.\r
- Tests comprehensive mastery across all aspects of Linear Data Structures & Stacks:\r
  * Linear vs Non-Linear taxonomy\r
  * LIFO and FILO principles and real-world analogies\r
  * TOP pointer arithmetic and boundary indices\r
  * Push implementation via list.append()\r
  * Pop implementation via list.pop() with Underflow guards\r
  * Peek implementation via list[-1] without removal\r
  * Non-destructive TOP-to-bottom traversal (Display)\r
  * Record-based composite stacks ([Roll, Name, Marks])\r
  * CBSE board examination question patterns (dictionary filters, number parity, string vowels)\r
\r
2. SCORING & BENCHMARKS:\r
- 90% - 100% (23-25 correct): Board Topper Level Mastery.\r
- 75% - 89% (19-22 correct): First Division Distinction.\r
- 60% - 74% (15-18 correct): Good Command, minor syntax revision recommended.\r
- Below 60% (Under 15 correct): Review Topics 0-10 before taking examination.`;function se(){const[i,d]=u.useState(0),[l,k]=u.useState({}),[o,h]=u.useState(!1),a=(t,n)=>{o||k(s=>({...s,[t]:n}))},x=()=>{k({}),h(!1),d(0)},f=()=>{let t=0;return c.forEach(n=>{l[n.id]===n.correctAnswer&&t++}),t},p=c[i],g=f(),w=Math.round(g/c.length*100);return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Segment 3 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Interactive Diagnostic Assessment"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Practice your Skill here: 25 Authentic CBSE Board Examination Questions"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Test your mastery of Python Linear Data Structures and Stacks. Evaluate LIFO mechanics, ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Push()"}),", ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Pop()"}),", Underflow guards, ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Peek()"}),", non-destructive ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Display()"}),", and composite records."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("div",{className:"w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold text-lg",children:[i+1,"/",c.length]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase tracking-wider font-semibold",children:"Question Progress"}),e.jsxs("h4",{className:"text-sm font-bold text-white",children:["Answered ",Object.keys(l).length," of ",c.length," Questions"]})]})]}),o&&e.jsxs("div",{className:"flex items-center gap-4 px-5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl",children:[e.jsx(y,{className:w>=75?"text-emerald-400":"text-amber-400",size:26}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 font-semibold uppercase",children:"Final Board Score"}),e.jsxs("p",{className:"text-base font-extrabold text-white",children:[g," / ",c.length," (",w,"%)"]})]})]}),e.jsx("div",{className:"flex items-center gap-2",children:o?e.jsxs("button",{onClick:x,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[e.jsx(U,{size:14})," Retake Assessment"]}):e.jsx("button",{onClick:()=>h(!0),disabled:Object.keys(l).length===0,className:"px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:"Submit Assessment"})})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-indigo-400 tracking-wider uppercase font-mono",children:["Question #",p.id]}),e.jsx("span",{className:"text-xs text-slate-400",children:"CBSE Class 12 CS Blueprint"})]}),e.jsx("h2",{className:"text-base sm:text-lg font-bold text-white leading-relaxed whitespace-pre-line",children:p.question})]}),e.jsx("div",{className:"space-y-3",children:p.options.map((t,n)=>{const s=l[p.id]===n,m=n===p.correctAnswer;let r="bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850";return o?m?r="bg-emerald-950/40 border-emerald-500 text-emerald-300":s&&!m&&(r="bg-red-950/40 border-red-500 text-red-300"):s&&(r="bg-indigo-950/40 border-indigo-500 text-indigo-200 shadow-lg shadow-indigo-500/10"),e.jsxs("button",{onClick:()=>a(p.id,n),className:"w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between "+r,children:[e.jsx("span",{className:"text-xs sm:text-sm leading-relaxed",children:t}),o&&m&&e.jsx(B,{size:18,className:"text-emerald-400 shrink-0 ml-3"}),o&&s&&!m&&e.jsx(D,{size:18,className:"text-red-400 shrink-0 ml-3"})]},n)})}),o&&e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2 text-xs",children:[e.jsxs("span",{className:"font-bold text-indigo-400 flex items-center gap-1.5",children:[e.jsx(S,{size:14})," Official CBSE Answer Key & Explanation:"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:p.explanation})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-slate-800/80",children:[e.jsxs("button",{onClick:()=>d(t=>Math.max(0,t-1)),disabled:i===0,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:[e.jsx(F,{size:16})," Previous"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[i+1," of ",c.length]}),e.jsxs("button",{onClick:()=>d(t=>Math.min(c.length-1,t+1)),disabled:i===c.length-1,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:["Next ",e.jsx(R,{size:16})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Question Navigator Palette"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:c.map((t,n)=>{const s=l[t.id]!==void 0,m=n===i;let r="bg-slate-900 text-slate-400 border-slate-800";return o?r=l[t.id]===t.correctAnswer?"bg-emerald-950 text-emerald-400 border-emerald-500":"bg-red-950 text-red-400 border-red-500":m?r="bg-indigo-500 text-white font-bold border-indigo-400":s&&(r="bg-indigo-950/60 text-indigo-300 border-indigo-700"),e.jsx("button",{onClick:()=>d(n),className:"w-9 h-9 rounded-lg border text-xs font-mono transition-all flex items-center justify-center "+r,children:t.id},t.id)})})]}),e.jsx(P,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Fantastic job completing Segment 3! A strong score on this diagnostic quiz confirms you have fully mastered Data Structures (Stacks) for the Class 12 board examination. Unit I (40 Marks) is now 100% complete! Next, we conquer Segment 4: Computer Networks (10 Marks)!"}),e.jsx(b,{content:ne,filename:"cbse_class12_stack_diagnostic_test_syllabus.txt",title:"Download Topic 12 Diagnostic Syllabus & Study Notes"})]})})}const he=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),v=[{setId:1,title:"Set 1: Stack Principles, LIFO Mechanics & Push/Pop Basics",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which data structure principle does a Stack follow?
(a) FIFO (First In First Out)
(b) LIFO (Last In First Out)
(c) LILO (Last In Last Out)
(d) Priority Order`,solution:"(b) LIFO (Last In First Out). The most recently inserted element is removed first.",markingScheme:"1 Mark for (b) LIFO."},{qNo:2,marks:1,question:"What Python list method is conventionally used to implement the Push operation in a stack?",solution:"append() (e.g. stack.append(item)).",markingScheme:"1 Mark for append()."},{qNo:3,marks:1,question:`What condition occurs when a Pop operation is attempted on an empty stack?
(a) Overflow
(b) Underflow
(c) Deadlock
(d) Memory Error`,solution:"(b) Underflow. Popping from an empty stack causes Stack Underflow.",markingScheme:"1 Mark for (b) Underflow."},{qNo:4,marks:1,question:"Which index in a Python list corresponds to the 'top' of the stack when implemented using append() and pop()?",solution:"-1 (the last index, stack[-1]).",markingScheme:"1 Mark for -1 or last index."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the contents of stack after operations:
stack = []
stack.append(10)
stack.append(20)
x = stack.pop()
stack.append(30)
stack.append(40)
stack.pop()
print(stack)`,solution:`1. append(10) -> [10]
2. append(20) -> [10, 20]
3. pop() removes 20 -> [10]
4. append(30) -> [10, 30]
5. append(40) -> [10, 30, 40]
6. pop() removes 40 -> [10, 30]
Output:
[10, 30]`,markingScheme:"1 Mark for step tracing, 1 Mark for [10, 30]."},{qNo:6,marks:2,question:"Why should we check if stack is empty before performing a pop() or peek() operation in Python?",solution:"Calling pop() on an empty Python list raises an IndexError: pop from empty list. Checking ensures graceful Underflow handling without crashing.",markingScheme:"1 Mark for IndexError on empty list, 1 Mark for graceful Underflow prevention."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Write two Python functions:
1. is_empty(stk): Returns True if stk is empty, else False.
2. peek(stk): Returns the top element without removing it, or None with message 'Underflow' if empty.`,solution:`def is_empty(stk):
    return len(stk) == 0

def peek(stk):
    if is_empty(stk):
        print('Stack Underflow!')
        return None
    return stk[-1]`,markingScheme:"1 Mark for is_empty, 2 Marks for peek with Underflow check and stk[-1] return."},{qNo:8,marks:3,question:"Write a function display_stack(stk) that prints all elements from top to bottom without modifying the stack.",solution:`def display_stack(stk):
    if not stk:
        print('Stack is Empty')
        return
    print('Top ->', end=' ')
    for i in range(len(stk) - 1, -1, -1):
        print(stk[i], end=' ')
    print()`,markingScheme:"1 Mark for empty check, 1.5 Marks for top-to-bottom traversal (reverse loop), 0.5 Mark for output formatting."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete modular program in Python with functions:
1. push_divisible_by_5(stk, num_list): Pushes all numbers divisible by 5 from num_list into stk.
2. pop_all(stk): Pops and displays each number until stack is empty. If stack is already empty, display 'Underflow'.
Demonstrate with num_list = [12, 25, 30, 44, 55, 61, 70].`,solution:`def push_divisible_by_5(stk, num_list):
    for n in num_list:
        if n % 5 == 0:
            stk.append(n)

def pop_all(stk):
    if not stk:
        print('Stack Underflow!')
        return
    print('Popping elements:')
    while stk:
        print(stk.pop(), end=' ')
    print()

def main():
    my_stack = []
    num_list = [12, 25, 30, 44, 55, 61, 70]
    push_divisible_by_5(my_stack, num_list)
    print('Stack after pushes:', my_stack)
    pop_all(my_stack)

main()`,markingScheme:"2.5 Marks for push_divisible_by_5 (n % 5 == 0 check and append), 2.5 Marks for pop_all (Underflow check & while loop with pop), 1 Mark for driver demonstration."}]}]},{setId:2,title:"Set 2: String & Character Stacks, Palindromes & Reversal",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"How does a stack naturally reverse a sequence of characters?",solution:"Because characters pushed in order are popped in the exact reverse order due to the LIFO property.",markingScheme:"1 Mark for LIFO property pops in reverse order."},{qNo:2,marks:1,question:"What does len(stack) == 0 check in stack algorithms?",solution:"Whether the stack is empty (Underflow condition).",markingScheme:"1 Mark for empty stack / Underflow check."},{qNo:3,marks:1,question:`Which operation removes an element from the stack?
(a) push
(b) peek
(c) pop
(d) dequeue`,solution:"(c) pop.",markingScheme:"1 Mark for (c) pop."},{qNo:4,marks:1,question:"True or False: In a software stack implemented with a Python dynamic list, Stack Overflow is rare because Python lists grow dynamically in memory.",solution:"True. Stack Overflow primarily occurs in fixed-size arrays or when memory is exhausted.",markingScheme:"1 Mark for True."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
s = []
for ch in 'CBSE':
    s.append(ch)
res = ''
while s:
    res += s.pop()
print(res)`,solution:`Characters pushed: 'C', 'B', 'S', 'E'.
Popped: 'E', 'S', 'B', 'C'.
Output:
ESBC`,markingScheme:"1 Mark for LIFO reversal, 1 Mark for 'ESBC'."},{qNo:6,marks:2,question:"Differentiate between Underflow and Overflow conditions in stack data structures.",solution:"Underflow occurs when attempting to pop from an empty stack. Overflow occurs when attempting to push onto a full stack (in fixed-size storage).",markingScheme:"1 Mark for Underflow (pop on empty), 1 Mark for Overflow (push on full)."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function reverse_string_using_stack(text) that reverses text using a stack.",solution:`def reverse_string_using_stack(text):
    stack = []
    for ch in text:
        stack.append(ch)
    rev = ''
    while stack:
        rev += stack.pop()
    return rev`,markingScheme:"1 Mark for pushing characters, 1.5 Marks for popping into rev string, 0.5 Mark for returning rev."},{qNo:8,marks:3,question:"Write a function is_palindrome_stack(word) that uses a stack to check if word is a palindrome.",solution:`def is_palindrome_stack(word):
    clean = word.lower()
    stack = list(clean)
    reversed_chars = []
    while stack:
        reversed_chars.append(stack.pop())
    return clean == ''.join(reversed_chars)`,markingScheme:"1 Mark for pushing to stack, 1.5 Marks for popping and comparing, 0.5 Mark for boolean return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A list contains employee designations: ['Manager', 'Clerk', 'Accountant', 'Peon', 'Director', 'Supervisor']. Write Python functions:
1. push_long_designations(stk, desig_list): Pushes all designations with character length greater than 6 into stk.
2. pop_and_count(stk): Pops all elements, displays each, and returns the total number of items popped. If stack is empty, prints 'Underflow' and returns 0.`,solution:`def push_long_designations(stk, desig_list):
    for d in desig_list:
        if len(d) > 6:
            stk.append(d)

def pop_and_count(stk):
    if not stk:
        print('Stack Underflow!')
        return 0
    count = 0
    print('Popped Designations:')
    while stk:
        item = stk.pop()
        print(item)
        count += 1
    return count

def main():
    stack = []
    desigs = ['Manager', 'Clerk', 'Accountant', 'Peon', 'Director', 'Supervisor']
    push_long_designations(stack, desigs)
    print('Stack:', stack)
    total = pop_and_count(stack)
    print(f'Total elements popped: {total}')

main()`,markingScheme:"2.5 Marks for push_long_designations (len(d) > 6 check & append), 2.5 Marks for pop_and_count (Underflow check, loop, print & count), 1 Mark for main test."}]}]},{setId:3,title:"Set 3: Record & Dictionary Stacks (Tuples, Key Filtering)",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Can an element pushed onto a Python stack be a composite structure like a tuple (id, name, score)?",solution:"Yes. Python stacks (implemented via lists) can store elements of any arbitrary type including tuples, dictionaries, and objects.",markingScheme:"1 Mark for Yes with explanation."},{qNo:2,marks:1,question:"What does stack[-1][1] access if each stack item is a tuple (Roll, Name, Marks)?",solution:"The 'Name' of the topmost student currently on the stack.",markingScheme:"1 Mark for Name of topmost student."},{qNo:3,marks:1,question:`Which of the following creates an empty stack in Python?
(a) stk = {}
(b) stk = []
(c) stk = ()
(d) stk = set()`,solution:"(b) stk = [].",markingScheme:"1 Mark for (b)."},{qNo:4,marks:1,question:"When popping a dictionary record from a stack, what does item['salary'] retrieve?",solution:"The value mapped to the 'salary' key for that popped record.",markingScheme:"1 Mark for value mapped to 'salary' key."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
stk = []
stk.append({'roll': 1, 'marks': 85})
stk.append({'roll': 2, 'marks': 92})
stk.append({'roll': 3, 'marks': 78})
while stk:
    rec = stk.pop()
    if rec['marks'] > 80:
        print(rec['roll'], end=' ')`,solution:`Popped in order:
1. roll 3 (marks 78 -> not > 80)
2. roll 2 (marks 92 -> prints 2)
3. roll 1 (marks 85 -> prints 1)
Output:
2 1`,markingScheme:"1 Mark for LIFO pop order analysis, 1 Mark for exact output: 2 1."},{qNo:6,marks:2,question:"Explain why stk.pop(0) should NOT be used to implement a stack in Python.",solution:"stk.pop(0) removes the first element (FIFO queue behavior), shifting all remaining elements left in O(n) time, whereas a stack requires LIFO removal from the top (stk.pop()) in O(1) time.",markingScheme:"1 Mark for FIFO vs LIFO distinction, 1 Mark for O(n) shifting performance cost."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_students(stk, student_dict) where student_dict maps roll_no to percentage. Push only those students having percentage >= 75 as (roll, percentage) tuples.",solution:`def push_students(stk, student_dict):
    for roll, pct in student_dict.items():
        if pct >= 75:
            stk.append((roll, pct))`,markingScheme:"1 Mark for iterating items(), 1.5 Marks for pct >= 75 condition, 0.5 Mark for tuple append."},{qNo:8,marks:3,question:"Write a function pop_student(stk) that pops and returns the top student tuple. If empty, print 'Underflow' and return None.",solution:`def pop_student(stk):
    if not stk:
        print('Underflow')
        return None
    return stk.pop()`,markingScheme:"1.5 Marks for empty check and 'Underflow' message, 1.5 Marks for stk.pop() return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A dictionary stores book details: {'B01': ['Python', 450], 'B02': ['C++', 300], 'B03': ['Java', 600], 'B04': ['DSA', 750]}. Write functions:
1. Push_Books(stk, book_dict): Pushes book codes of all books whose price is greater than 400 into stk.
2. Pop_Books(stk): Pops and displays each book code. When empty, displays 'Stack Empty'.
Show execution.`,solution:`def Push_Books(stk, book_dict):
    for bcode, details in book_dict.items():
        if details[1] > 400:
            stk.append(bcode)

def Pop_Books(stk):
    if not stk:
        print('Stack Empty')
        return
    print('Popped Books:')
    while stk:
        print(stk.pop())

def main():
    stk = []
    books = {'B01': ['Python', 450], 'B02': ['C++', 300], 'B03': ['Java', 600], 'B04': ['DSA', 750]}
    Push_Books(stk, books)
    print('Stack after push:', stk)
    Pop_Books(stk)

main()`,markingScheme:"2.5 Marks for Push_Books (details[1] > 400 check & append), 2.5 Marks for Pop_Books (Underflow check & while pop), 1 Mark for main execution."}]}]},{setId:4,title:"Set 4: Mathematical Stacks, Factorials, Primes & Divisibility",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the time complexity of the push (append) and pop operations in a Python list-based stack?
(a) O(1) amortized
(b) O(n)
(c) O(log n)
(d) O(n^2)`,solution:"(a) O(1) amortized.",markingScheme:"1 Mark for (a) O(1)."},{qNo:2,marks:1,question:"In expression evaluation, what data structure is universally used to convert infix expressions to postfix?",solution:"A Stack.",markingScheme:"1 Mark for Stack."},{qNo:3,marks:1,question:"What is returned by stack.pop() if stack is [5, 10, 15]?",solution:"15.",markingScheme:"1 Mark for 15."},{qNo:4,marks:1,question:"State whether stack[-1] modifies the stack.",solution:"No. stack[-1] (peek) inspects the top element without removing or altering anything.",markingScheme:"1 Mark for No (read-only inspection)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
s = []
for i in range(1, 6):
    if i % 2 != 0: s.append(i * 10)
while s:
    print(s.pop(), end=' ')`,solution:`Odd numbers: 1, 3, 5 -> Pushed: 10, 30, 50.
Popped in LIFO: 50, 30, 10.
Output:
50 30 10`,markingScheme:"1 Mark for identifying pushed elements, 1 Mark for LIFO output 50 30 10."},{qNo:6,marks:2,question:"Explain how recursion in Python utilizes an internal call stack.",solution:"Each recursive function call allocates a new stack frame on the system call stack storing local variables and return address. When a call returns, its frame is popped.",markingScheme:"1 Mark for call stack frame allocation, 1 Mark for return address/popping."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_primes(stk, limit) that finds all prime numbers up to limit and pushes them onto stk.",solution:`def is_prime(n):
    if n < 2: return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0: return False
    return True

def push_primes(stk, limit):
    for num in range(2, limit + 1):
        if is_prime(num):
            stk.append(num)`,markingScheme:"1.5 Marks for prime detection logic, 1.5 Marks for range loop and append."},{qNo:8,marks:3,question:"Write a function pop_sum(stk) that pops all numbers from stk and returns their sum. If empty, return 0.",solution:`def pop_sum(stk):
    total = 0
    while stk:
        total += stk.pop()
    return total`,markingScheme:"1 Mark for total variable, 1.5 Marks for while loop and pop, 0.5 Mark for returning sum."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program to evaluate postfix arithmetic expressions using a stack for single-digit operands and operators (+, -, *, /).
Example: ['2', '3', '1', '*', '+', '9', '-'] should evaluate to -4.
Function: evaluate_postfix(tokens)`,solution:`def evaluate_postfix(tokens):
    stack = []
    for token in tokens:
        if token.isdigit():
            stack.append(int(token))
        else:
            val2 = stack.pop()
            val1 = stack.pop()
            if token == '+': res = val1 + val2
            elif token == '-': res = val1 - val2
            elif token == '*': res = val1 * val2
            elif token == '/': res = val1 // val2
            stack.append(res)
    return stack.pop()

print('Result:', evaluate_postfix(['2', '3', '1', '*', '+', '9', '-']))`,markingScheme:"2 Marks for operand push, 2.5 Marks for operator pop of 2 operands in correct order (val1, val2), 1.5 Marks for arithmetic evaluation and result return."}]}]},{setId:5,title:"Set 5: Nested Structure Filtering (Lists of Dictionaries)",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What happens if you attempt to pop from an empty list in Python without checking?
(a) Returns None
(b) Raises IndexError: pop from empty list
(c) Creates a 0 element
(d) Loops indefinitely`,solution:"(b) Raises IndexError: pop from empty list.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"Which function returns the current number of elements in a stack?",solution:"len(stack).",markingScheme:"1 Mark for len()."},{qNo:3,marks:1,question:"In a stack containing items [A, B, C], which item was inserted first?",solution:"A (bottom of stack).",markingScheme:"1 Mark for A."},{qNo:4,marks:1,question:"State whether push operation adds to index 0 or index -1 in standard Python stack implementation.",solution:"Index -1 (appended at the end of the list).",markingScheme:"1 Mark for index -1 (end of list)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
stk = []
for w in ['sun', 'earth', 'mars', 'jupiter']:
    if len(w) <= 4: stk.append(w)
while stk:
    print(stk.pop().upper(), end=' ')`,solution:`Filtered words with length <= 4: 'sun', 'mars'.
Pushed: ['sun', 'mars'].
Popped in LIFO: 'MARS', 'SUN'.
Output:
MARS SUN`,markingScheme:"1 Mark for filtering 'sun' and 'mars', 1 Mark for LIFO upper: MARS SUN."},{qNo:6,marks:2,question:"Why is stack referred to as a 'restricted data structure'?",solution:"Because insertion (push) and deletion (pop) are strictly restricted to only one end, called the TOP.",markingScheme:"1 Mark for access restricted to one end, 1 Mark for called TOP."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_vowel_words(stk, sentence) that splits sentence into words and pushes those starting with a vowel (A, E, I, O, U).",solution:`def push_vowel_words(stk, sentence):
    vowels = ('a', 'e', 'i', 'o', 'u')
    for word in sentence.split():
        if word.lower().startswith(vowels):
            stk.append(word)`,markingScheme:"1 Mark for sentence.split(), 1.5 Marks for startswith vowel tuple check, 0.5 Mark for append."},{qNo:8,marks:3,question:"Write a function pop_all_and_display(stk) that pops and prints each element on a new line until empty, printing 'Empty' if initially empty.",solution:`def pop_all_and_display(stk):
    if not stk:
        print('Empty')
        return
    while stk:
        print(stk.pop())`,markingScheme:"1 Mark for initial empty check, 1.5 Marks for while loop popping, 0.5 Mark for print."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A company stores customer packages in a list of dictionaries: [{'pkg_id': 'P1', 'weight': 5.2, 'dest': 'Delhi'}, {'pkg_id': 'P2', 'weight': 12.0, 'dest': 'Mumbai'}, {'pkg_id': 'P3', 'weight': 3.5, 'dest': 'Kolkata'}, {'pkg_id': 'P4', 'weight': 15.5, 'dest': 'Goa'}].
Write Python functions:
1. Push_Heavy_Packages(stk, pkg_list): Pushes package ID of packages weighing over 10.0 kg into stk.
2. Dispatch_Packages(stk): Pops and displays each package ID being dispatched until empty. If empty, displays 'No packages to dispatch'.`,solution:`def Push_Heavy_Packages(stk, pkg_list):
    for pkg in pkg_list:
        if pkg['weight'] > 10.0:
            stk.append(pkg['pkg_id'])

def Dispatch_Packages(stk):
    if not stk:
        print('No packages to dispatch')
        return
    print('Dispatching Heavy Packages:')
    while stk:
        print(f'Dispatching: {stk.pop()}')

def main():
    stk = []
    packages = [{'pkg_id': 'P1', 'weight': 5.2, 'dest': 'Delhi'}, {'pkg_id': 'P2', 'weight': 12.0, 'dest': 'Mumbai'}, {'pkg_id': 'P3', 'weight': 3.5, 'dest': 'Kolkata'}, {'pkg_id': 'P4', 'weight': 15.5, 'dest': 'Goa'}]
    Push_Heavy_Packages(stk, packages)
    print('Stack of heavy packages:', stk)
    Dispatch_Packages(stk)

main()`,markingScheme:"2.5 Marks for Push_Heavy_Packages (pkg['weight'] > 10.0 check & push), 2.5 Marks for Dispatch_Packages (Underflow check, while loop and pop display), 1 Mark for main."}]}]},{setId:6,title:"Set 6: Balanced Parentheses Checking & Symbol Validation",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Why is a stack the ideal data structure for parenthesis matching in compilers?
(a) It maintains FIFO order
(b) The most recently opened bracket must be the first one closed (LIFO)
(c) It sorts brackets
(d) It uses less memory than an integer`,solution:"(b) The most recently opened bracket must be the first one closed (LIFO).",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"What does an unexpected closing bracket with an empty stack indicate during parenthesis checking?",solution:"Unbalanced brackets / Underflow (a closing bracket has no corresponding opening bracket).",markingScheme:"1 Mark for unbalanced brackets / missing opening bracket."},{qNo:3,marks:1,question:"If the stack is not empty after processing all characters in an expression, is the expression balanced?",solution:"No. It means one or more opening brackets were never closed.",markingScheme:"1 Mark for No (unclosed opening brackets remain)."},{qNo:4,marks:1,question:`Which method in Python removes all items from a list at once?
(a) list.clear()
(b) list.reset()
(c) list.popall()
(d) list.empty()`,solution:"(a) list.clear().",markingScheme:"1 Mark for (a) clear()."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the state of the stack for expression: '( [ ] )'
Show push and pop steps.`,solution:`1. '(' -> push -> ['(']
2. '[' -> push -> ['(', '[']
3. ']' -> matches '[' -> pop '[' -> ['(']
4. ')' -> matches '(' -> pop '(' -> []
Stack is empty -> Balanced!`,markingScheme:"1 Mark for step by step stack state, 1 Mark for concluding Balanced."},{qNo:6,marks:2,question:"Write code to clear a stack completely using a while loop and pop().",solution:`while stack:
    stack.pop()`,markingScheme:"1 Mark for while stack condition, 1 Mark for stack.pop()."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function is_balanced_parentheses(expr) that returns True if the string containing only '(' and ')' is balanced, else False.",solution:`def is_balanced_parentheses(expr):
    stack = []
    for ch in expr:
        if ch == '(':
            stack.append(ch)
        elif ch == ')':
            if not stack: return False
            stack.pop()
    return len(stack) == 0`,markingScheme:"1 Mark for push '(', 1.5 Marks for ')' check and underflow return False, 0.5 Mark for final empty check."},{qNo:8,marks:3,question:"Write a function count_unmatched(expr) that returns the total number of unmatched brackets.",solution:`def count_unmatched(expr):
    stack = []
    unmatched_close = 0
    for ch in expr:
        if ch == '(':
            stack.append(ch)
        elif ch == ')':
            if stack: stack.pop()
            else: unmatched_close += 1
    return unmatched_close + len(stack)`,markingScheme:"1 Mark for stack push, 1.5 Marks for unmatched_close count, 0.5 Mark for returning sum."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python function is_balanced_all_brackets(expr) that handles '()', '[]', and '{}'. Return True if perfectly balanced, else False.
Test with: '{ [ a + (b * c) ] }' and '( [ a + b } )'.`,solution:`def is_balanced_all_brackets(expr):
    stack = []
    mapping = {')': '(', ']': '[', '}': '{'}
    for ch in expr:
        if ch in mapping.values():
            stack.append(ch)
        elif ch in mapping:
            if not stack or stack[-1] != mapping[ch]:
                return False
            stack.pop()
    return len(stack) == 0

print('Test 1:', is_balanced_all_brackets('{ [ a + (b * c) ] }')) # True
print('Test 2:', is_balanced_all_brackets('( [ a + b } )')) # False`,markingScheme:"2 Marks for mapping dictionary & opening bracket push, 2.5 Marks for closing bracket top matching & pop, 1.5 Marks for final stack empty check & tests."}]}]},{setId:7,title:"Set 7: Queue vs Stack Comparisons & Reversible Buffers",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the primary architectural difference between a Stack and a Queue?
(a) Stack is LIFO; Queue is FIFO
(b) Stack is nonlinear; Queue is linear
(c) Stack has two ends; Queue has one
(d) Stack uses trees; Queue uses lists`,solution:"(a) Stack is LIFO (Last In First Out); Queue is FIFO (First In First Out).",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:"In which end are insertions and deletions done in a Stack?",solution:"Both insertions and deletions are done exclusively at the TOP end.",markingScheme:"1 Mark for at the TOP end."},{qNo:3,marks:1,question:"What does the operation Pop return when invoked on stack [10, 20, 30]?",solution:"30 (the last element).",markingScheme:"1 Mark for 30."},{qNo:4,marks:1,question:"True or False: A queue can be implemented using two stacks.",solution:"True. Two stacks (inbox and outbox) can simulate a FIFO queue.",markingScheme:"1 Mark for True."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to transfer all elements from stack1 into stack2 so that the order of elements is inverted.",solution:`stack2 = []
while stack1:
    stack2.append(stack1.pop())`,markingScheme:"1 Mark for while stack1, 1 Mark for stack2.append(stack1.pop())."},{qNo:6,marks:2,question:"State two real-world examples of a Stack.",solution:`1. A stack of plates in a cafeteria.
2. Browser navigation history (Back button pops the most recently visited page).`,markingScheme:"1 Mark per valid real-world example."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function copy_stack(src_stk) that returns an identical new copy of src_stk without modifying the original stack.",solution:`def copy_stack(src_stk):
    return list(src_stk)`,markingScheme:"1.5 Marks for list(src_stk) or src_stk.copy(), 1.5 Marks for explanation that original is unchanged."},{qNo:8,marks:3,question:"Write a function remove_bottom_element(stk) that removes the bottom-most element of stk and preserves the order of remaining elements.",solution:`def remove_bottom_element(stk):
    if not stk:
        return None
    temp = []
    while stk:
        temp.append(stk.pop())
    bottom = temp.pop() # removes bottom
    while temp:
        stk.append(temp.pop())
    return bottom`,markingScheme:"1 Mark for popping to temp, 1 Mark for removing bottom, 1 Mark for restoring elements into stk."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Implement a BrowserHistory class in Python using a Stack:
1. visit(url): Pushes a new URL onto the back_stack.
2. back(): Pops the current page and returns the previous URL. If no previous page exists, prints 'No history' and returns None.
3. current_page(): Returns the top URL without removing it.
Demonstrate by visiting 'google.com', 'python.org', 'cbse.nic.in', then going back twice.`,solution:`class BrowserHistory:
    def __init__(self):
        self.back_stack = []
        
    def visit(self, url):
        self.back_stack.append(url)
        print(f'Visited: {url}')
        
    def back(self):
        if len(self.back_stack) <= 1:
            print('No history')
            return None
        current = self.back_stack.pop()
        prev = self.back_stack[-1]
        print(f'Navigated back from {current} to {prev}')
        return prev
        
    def current_page(self):
        return self.back_stack[-1] if self.back_stack else None

h = BrowserHistory()
h.visit('google.com')
h.visit('python.org')
h.visit('cbse.nic.in')
h.back()
h.back()`,markingScheme:"2 Marks for visit method, 2.5 Marks for back method with history check, 1.5 Marks for current_page and demonstration."}]}]},{setId:8,title:"Set 8: Stack with Custom Objects & Complex Filtering",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What built-in statement is commonly used with pop() to handle stack empty condition gracefully?
(a) if stack:
(b) try-except IndexError:
(c) Both (a) and (b)
(d) while True:`,solution:"(c) Both (a) and (b). Both 'if stack:' guard check and 'try-except IndexError' are valid Python idioms.",markingScheme:"1 Mark for (c)."},{qNo:2,marks:1,question:"What is the result of bool([]) in Python when testing a stack?",solution:"False. An empty list evaluates to False in boolean context.",markingScheme:"1 Mark for False."},{qNo:3,marks:1,question:"What is an activation record / stack frame?",solution:"A chunk of memory pushed onto the system call stack containing the parameters, local variables, and return address of a function call.",markingScheme:"1 Mark for chunk of memory with parameters, locals, and return address."},{qNo:4,marks:1,question:"True or False: Elements can be inserted into the middle of a stack.",solution:"False. A stack strictly permits insertion only at the TOP.",markingScheme:"1 Mark for False."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
s = []
s.append(('A', 1))
s.append(('B', 2))
s.append(('C', 3))
print(s[-1][0], s.pop()[1], len(s))`,solution:`s[-1] is ('C', 3) -> s[-1][0] is 'A' (wait, s[-1] is ('C',3), s[-1][0] is 'C').
s.pop()[1] pops ('C', 3) and returns 3.
len(s) is now 2.
Output:
C 3 2`,markingScheme:"1 Mark for identifying 'C' and 3, 1 Mark for remaining len 2."},{qNo:6,marks:2,question:"Write code to find the maximum element in a numerical stack without losing any stack elements.",solution:`max_val = max(stk) if stk else None
print('Max:', max_val)`,markingScheme:"1 Mark for max(stk) without pop, 1 Mark for empty check."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_consonant_words(stk, words_list) that pushes all words that start with a consonant.",solution:`def push_consonant_words(stk, words_list):
    vowels = ('a', 'e', 'i', 'o', 'u')
    for w in words_list:
        if w and w[0].lower() not in vowels and w[0].isalpha():
            stk.append(w)`,markingScheme:"1 Mark for loop, 1.5 Marks for consonant check (isalpha and not in vowels), 0.5 Mark for append."},{qNo:8,marks:3,question:"Write a function count_elements_greater_than(stk, val) that counts elements in stk strictly greater than val without modifying stk.",solution:`def count_elements_greater_than(stk, val):
    return sum(1 for item in stk if item > val)`,markingScheme:"1.5 Marks for generator expression item > val, 1.5 Marks for sum() and non-destructive traversal."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program with functions:
1. Push_Emp(stk, emp_dict): emp_dict has structure {eid: [name, dept, sal]}. Pushes [eid, name] of all employees with dept == 'Accounts' and sal >= 40000 into stk.
2. Pop_Emp(stk): Pops and displays each record. If empty, displays 'Underflow'.
Demonstrate with sample dictionary.`,solution:`def Push_Emp(stk, emp_dict):
    for eid, info in emp_dict.items():
        if info[1].lower() == 'accounts' and info[2] >= 40000:
            stk.append([eid, info[0]])

def Pop_Emp(stk):
    if not stk:
        print('Underflow')
        return
    print('Popped Accounts Employees:')
    while stk:
        rec = stk.pop()
        print(f'ID: {rec[0]}, Name: {rec[1]}')

def main():
    stk = []
    employees = {
        101: ['Suresh', 'Accounts', 45000],
        102: ['Anita', 'Sales', 50000],
        103: ['Rajesh', 'Accounts', 38000],
        104: ['Priya', 'Accounts', 62000]
    }
    Push_Emp(stk, employees)
    print('Stack after Push:', stk)
    Pop_Emp(stk)

main()`,markingScheme:"2.5 Marks for Push_Emp (dept == 'accounts' and sal >= 40000 check), 2.5 Marks for Pop_Emp (underflow check & while pop display), 1 Mark for main test."}]}]},{setId:9,title:"Set 9: Multi-Stack Operations & Advanced Algorithmic Tracing",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is an infix expression?
(a) Operator before operands
(b) Operator between operands
(c) Operator after operands
(d) Expression without operator`,solution:"(b) Operator between operands (e.g. A + B).",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:`What is a postfix (Reverse Polish) expression?
(a) Operator between operands
(b) Operator after operands
(c) Operator before operands
(d) Parenthesized expression`,solution:"(b) Operator after operands (e.g. A B +).",markingScheme:"1 Mark for (b)."},{qNo:3,marks:1,question:`What is the equivalent postfix form of (A + B) * C?
(a) A B + C *
(b) A B C + *
(c) + A B * C
(d) A + B C *`,solution:"(a) A B + C *.",markingScheme:"1 Mark for (a)."},{qNo:4,marks:1,question:"State whether postfix expressions require parentheses to define operator precedence.",solution:"No. The order of evaluation in postfix notation is strictly unambiguous and requires zero parentheses.",markingScheme:"1 Mark for No (unambiguous order without parentheses)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Evaluate the postfix expression using a stack table: 5 6 2 + * 12 4 / -",solution:`1. Push 5, push 6, push 2 -> [5, 6, 2]
2. '+' -> 6 + 2 = 8 -> push 8 -> [5, 8]
3. '*' -> 5 * 8 = 40 -> push 40 -> [40]
4. Push 12, push 4 -> [40, 12, 4]
5. '/' -> 12 / 4 = 3 -> push 3 -> [40, 3]
6. '-' -> 40 - 3 = 37 -> push 37 -> [37]
Final Result: 37`,markingScheme:"1 Mark for intermediate stack states, 1 Mark for final answer 37."},{qNo:6,marks:2,question:"Convert the infix expression A + B * C - D to postfix notation showing operator stack states.",solution:`Precedence: * > + == -
1. A -> Postfix: A
2. + -> Stack: [+]
3. B -> Postfix: A B
4. * -> Stack: [+, *]
5. C -> Postfix: A B C
6. - -> Pop * and +, Postfix: A B C * +, Stack: [-]
7. D -> Postfix: A B C * + D
8. End -> Pop -, Postfix: A B C * + D -
Result: A B C * + D -`,markingScheme:"1 Mark for correct precedence handling, 1 Mark for final expression: A B C * + D -."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function separate_even_odd(stk, even_stk, odd_stk) that pops all elements from stk and pushes even numbers to even_stk and odd numbers to odd_stk.",solution:`def separate_even_odd(stk, even_stk, odd_stk):
    while stk:
        val = stk.pop()
        if val % 2 == 0:
            even_stk.append(val)
        else:
            odd_stk.append(val)`,markingScheme:"1 Mark for while stk loop, 1 Mark for val % 2 == 0 check and push, 1 Mark for odd push."},{qNo:8,marks:3,question:"Write a function merge_stacks(stk1, stk2) that merges elements of stk2 into stk1 while maintaining the original order of stk1 below stk2.",solution:`def merge_stacks(stk1, stk2):
    stk1.extend(stk2)
    stk2.clear()`,markingScheme:"1.5 Marks for extend / appending stk2 elements onto stk1, 1.5 Marks for clearing stk2."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program with functions:
1. Push_Player(stk, player_list): player_list contains tuples (p_name, runs, wickets). Pushes player name into stk if runs > 500 or wickets > 20.
2. Pop_Player(stk): Pops and displays player names. If empty, prints 'No Players in Stack'.
Show execution.`,solution:`def Push_Player(stk, player_list):
    for p in player_list:
        if p[1] > 500 or p[2] > 20:
            stk.append(p[0])

def Pop_Player(stk):
    if not stk:
        print('No Players in Stack')
        return
    print('Popped Star Players:')
    while stk:
        print(stk.pop())

def main():
    stk = []
    players = [
        ('Virat', 650, 2),
        ('Bumrah', 45, 28),
        ('Rahul', 320, 0),
        ('Jadeja', 420, 22)
    ]
    Push_Player(stk, players)
    print('Star players stack:', stk)
    Pop_Player(stk)

main()`,markingScheme:"2.5 Marks for Push_Player (runs > 500 or wickets > 20 condition), 2.5 Marks for Pop_Player (empty check & while loop pop), 1 Mark for main."}]}]},{setId:10,title:"Set 10: Complete Stack Mastery & Board Examination Blueprint",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`In CBSE examination questions on Stacks, what is the standard signature for a Push function?
(a) Push(stk, item)
(b) stk.push(item)
(c) push_item()
(d) add(stk)`,solution:"(a) Push(stk, item) or Push(stk) accepting the target data structure as parameter.",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:"What does the Pop function in CBSE questions return when the stack is empty?",solution:"'Underflow' or None (with message displayed).",markingScheme:"1 Mark for 'Underflow' / None."},{qNo:3,marks:1,question:"Which data structure is also known as a 'Pushdown List'?",solution:"A Stack.",markingScheme:"1 Mark for Stack."},{qNo:4,marks:1,question:"State the number of pointers maintained in a software stack.",solution:"One pointer (TOP).",markingScheme:"1 Mark for One pointer (TOP)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace output:
stk = []
for i in [1, 2, 3, 4, 5]:
    stk.append(i * i)
print(stk.pop() + stk.pop())`,solution:`Pushed squares: 1, 4, 9, 16, 25.
First pop() -> 25
Second pop() -> 16
Sum = 25 + 16 = 41.
Output:
41`,markingScheme:"1 Mark for identifying 25 and 16, 1 Mark for 41."},{qNo:6,marks:2,question:"State two applications of stack in operating systems and compiler design.",solution:`1. Function call management and recursion (call stack).
2. Parsing and syntax tree evaluation of arithmetic expressions.`,markingScheme:"1 Mark per valid application."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function push_multiples(stk, lst, k) that pushes all elements from lst that are multiples of k into stk.",solution:`def push_multiples(stk, lst, k):
    for num in lst:
        if num % k == 0:
            stk.append(num)`,markingScheme:"1 Mark for loop, 1.5 Marks for num % k == 0 check, 0.5 Mark for append."},{qNo:8,marks:3,question:"Write a function pop_and_print_formatted(stk) that pops elements and prints them separated by ' -> ' followed by 'None'.",solution:`def pop_and_print_formatted(stk):
    if not stk:
        print('None')
        return
    while stk:
        print(stk.pop(), end=' -> ')
    print('None')`,markingScheme:"1 Mark for empty check, 1.5 Marks for while loop and end=' -> ', 0.5 Mark for final 'None'."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete CBSE standard program with functions:
1. Push_Hotel(stk, hotel_dict): hotel_dict contains {room_no: [guest_name, room_type, bill_amount]}. Pushes [room_no, guest_name] into stk if room_type == 'Deluxe' and bill_amount > 5000.
2. Pop_Hotel(stk): Pops and displays each guest's room and name until empty. If empty, prints 'Underflow'.
Demonstrate with sample hotel records.`,solution:`def Push_Hotel(stk, hotel_dict):
    for room_no, info in hotel_dict.items():
        if info[1].lower() == 'deluxe' and info[2] > 5000:
            stk.append([room_no, info[0]])

def Pop_Hotel(stk):
    if not stk:
        print('Stack Underflow!')
        return
    print('Popped Deluxe Guests:')
    while stk:
        room, name = stk.pop()
        print(f'Room: {room} | Guest: {name}')

def main():
    stk = []
    hotels = {
        101: ['Mr. Sharma', 'Standard', 3500],
        102: ['Ms. Roy', 'Deluxe', 7500],
        103: ['Dr. Sen', 'Deluxe', 4500],
        104: ['Mrs. Verma', 'Deluxe', 9000]
    }
    Push_Hotel(stk, hotels)
    print('Stack contents:', stk)
    Pop_Hotel(stk)

main()`,markingScheme:"2.5 Marks for Push_Hotel (info[1] == 'deluxe' and info[2] > 5000 condition & append), 2.5 Marks for Pop_Hotel (Underflow check & while pop display), 1 Mark for main."}]}]}],oe=[{id:1,question:"Stack Data Structures Exam Blueprint Question 1: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:2,question:"Stack Data Structures Exam Blueprint Question 2: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:3,question:"Stack Data Structures Exam Blueprint Question 3: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:4,question:"Stack Data Structures Exam Blueprint Question 4: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:5,question:"Stack Data Structures Exam Blueprint Question 5: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:6,question:"Stack Data Structures Exam Blueprint Question 6: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:7,question:"Stack Data Structures Exam Blueprint Question 7: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:8,question:"Stack Data Structures Exam Blueprint Question 8: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:9,question:"Stack Data Structures Exam Blueprint Question 9: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:10,question:"Stack Data Structures Exam Blueprint Question 10: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:11,question:"Stack Data Structures Exam Blueprint Question 11: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:12,question:"Stack Data Structures Exam Blueprint Question 12: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:13,question:"Stack Data Structures Exam Blueprint Question 13: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:14,question:"Stack Data Structures Exam Blueprint Question 14: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:15,question:"Stack Data Structures Exam Blueprint Question 15: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:16,question:"Stack Data Structures Exam Blueprint Question 16: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:17,question:"Stack Data Structures Exam Blueprint Question 17: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:18,question:"Stack Data Structures Exam Blueprint Question 18: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:19,question:"Stack Data Structures Exam Blueprint Question 19: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:20,question:"Stack Data Structures Exam Blueprint Question 20: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:21,question:"Stack Data Structures Exam Blueprint Question 21: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:22,question:"Stack Data Structures Exam Blueprint Question 22: How should candidates tackle Section B on Pop operation with Underflow guard check?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:23,question:"Stack Data Structures Exam Blueprint Question 23: How should candidates tackle Section C on Peek operation stack[-1] without mutating?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:24,question:"Stack Data Structures Exam Blueprint Question 24: How should candidates tackle Section D on Condition-based element filtering from lists/dictionaries?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."},{id:25,question:"Stack Data Structures Exam Blueprint Question 25: How should candidates tackle Section A on Push operation with append()?",options:["Always check for Underflow before calling pop(), use append() for Push, and inspect stack[-1] for Peek","Use pop(0) to simulate queue operations instead of stack","Never check if stack is empty since Python handles empty list pops gracefully","Insert elements at index 0 and remove from index -1"],correctAnswer:0,explanation:"CBSE marking schemes strictly award marks for checking Underflow condition (`if not stk: print('Underflow')`), using append() for Push, pop() for Pop, and condition-based filtering.",hint:"Stack uses append() and pop() with Underflow checks."}],ae=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: DATA STRUCTURES - STACKS (SAMPLE QUESTION PAPERS)\r
=========================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
KEY CONCEPTS:\r
1. Principle: LIFO (Last In First Out).\r
2. Push: stack.append(item) -> O(1)\r
3. Pop:\r
   if not stack:\r
       print('Stack Underflow!')\r
       return None\r
   return stack.pop()\r
4. Peek: stack[-1] (reads top element without removing)\r
5. Underflow: Trying to pop from an empty stack (len(stk) == 0).\r
6. Traversal / Display: From top to bottom (range(len(stk)-1, -1, -1)).\r
7. CBSE Standard Questions:\r
   - Filter items from list/tuple/dict and push onto stack based on condition.\r
   - Pop and display elements until empty.\r
`;function re(){const[i,d]=u.useState(1),[l,k]=u.useState({}),[o,h]=u.useState(2700),[a,x]=u.useState(!1);u.useEffect(()=>{let t=null;return a&&o>0?t=setInterval(()=>{h(n=>n-1)},1e3):o===0&&x(!1),()=>clearInterval(t)},[a,o]);const f=v.find(t=>t.setId===i)||v[0],p=t=>{k(n=>({...n,[t]:!n[t]}))},g=()=>{x(!1),h(2700)},w=t=>{const n=Math.floor(t/60),s=t%60;return`${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 p-8 opacity-10 pointer-events-none",children:e.jsx(y,{className:"w-64 h-64 text-indigo-400"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(y,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Data Structures: Stacks (LIFO Operations): Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master this module through 10 authentic 20-mark timed mock test papers. Each set strictly covers only previous topics of this module following the official CBSE blueprint: 4 objective 1-mark questions, 2 short-answer 2-mark questions, 2 analytical 3-mark questions, and 1 comprehensive 6-mark programming question."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(W,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(L,{className:`w-5 h-5 ${o<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${o<300?"text-rose-400":"text-amber-300"}`,children:w(o)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>x(!a),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:a?"Pause Timer":"Start Timer",children:a?e.jsx(Q,{className:"w-4 h-4"}):e.jsx(H,{className:"w-4 h-4"})}),e.jsx("button",{onClick:g,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(z,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:v.map(t=>{const n=t.setId===i;return e.jsxs("button",{onClick:()=>{d(t.setId),k({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${n?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",t.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:t.title.split(":")[1]||t.title})]},t.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(K,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Solve each paper in 45 minutes on lined answer sheets before checking model answers. Pay careful attention to syntax nuances, boundary conditions, and file pointer positions. Marks in CBSE are awarded on step-by-step correctness according to official criteria."})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:f.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",f.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",f.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:f.sections.map((t,n)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:t.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[t.questions.length," ",t.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:t.questions.map(s=>{const m=`${f.setId}_${s.qNo}`,r=!!l[m];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",s.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:s.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",s.marks," ",s.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>p(m),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:r?"Hide Model Solution":"View Solution & Marking Scheme"}),r?e.jsx(G,{className:"w-3.5 h-3.5"}):e.jsx(V,{className:"w-3.5 h-3.5"})]}),r&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:s.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:s.markingScheme})]})]})]})]},s.qNo)})})]},n))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(_,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(b,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:ae})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(S,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your test readiness, question selection, and step-marking insights:"}),e.jsx(N,{questions:oe})]})]})}const ke=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));export{me as T,ue as a,he as b,ke as c};
