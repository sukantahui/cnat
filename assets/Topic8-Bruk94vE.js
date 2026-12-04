import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as t}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as n}from"./FAQTemplate-16IfroqC.js";import{P as s}from"./PlainTextPrint-C6NaUtnE.js";import{P as i}from"./PythonFileLoader-DZ61U3Y_.js";import{af as r,R as a,a1 as o,bk as l,L as c,Z as p,ap as d,a9 as h}from"./vendor-icons-JkhsCBm6.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const u=[{id:1,question:"What control structure provides the continuous menu execution in a Python stack program?",options:["for i in range(10):","while True:","if True:","try-finally:"],correctAnswer:1,explanation:"An infinite 'while True:' loop keeps the user interface responsive until an explicit exit break.",hint:"while True: loop."},{id:2,question:"What statement terminates the while True menu loop when the user chooses 'Exit'?",options:["continue","break","pass","exit() only"],correctAnswer:1,explanation:"'break' exits the enclosing while loop immediately.",hint:"break."},{id:3,question:"Why is menu input checked as strings ('1', '2', etc.) rather than int(input()) in robust programs?",options:["Comparing strings avoids crashing with ValueError if the user enters letters or symbols","Strings run 10x faster","Python forbids integers in menus","Because stacks only store strings"],correctAnswer:0,explanation:"String comparisons gracefully handle non-numeric keys without unhandled ValueError exceptions.",hint:"Avoids ValueError on non-numeric input."},{id:4,question:"Where should the stack list 'stack = []' be initialized relative to the while loop?",options:["Inside the while loop on line 1 of each iteration","Outside the while loop before it starts","Inside the Push function only","In a text file"],correctAnswer:1,explanation:"Initializing outside preserves pushed elements across iterations; initializing inside would wipe the stack on every turn.",hint:"Outside the while loop."},{id:5,question:"What happens if a student initializes 'stack = []' inside the while loop?",options:["Works normally","The stack resets to an empty list on every loop turn, wiping out all previously pushed elements","Raises SyntaxError","Overflow occurs"],correctAnswer:1,explanation:"Re-assigning stack = [] inside resets the collection on each menu choice.",hint:"Resets to empty list on every iteration."},{id:6,question:"In the menu, what should be done after calling Peek(stack)?",options:["Print the returned top value if it is not None","Call pop() immediately","Clear the list","Exit"],correctAnswer:0,explanation:"Displaying the returned element allows the user to see the top value.",hint:"Print returned top value if not None."},{id:7,question:"How many choices does a standard CBSE stack menu provide?",options:["Only 1 (Push)","4 or 5 (Push, Pop, Peek, Display, Exit)","10 choices","20 choices"],correctAnswer:1,explanation:"A standard menu provides Push, Pop, Peek, Display, and Exit.",hint:"Push, Pop, Peek, Display, Exit."},{id:8,question:"What should be displayed if the user enters choice '9' in a 1-5 menu?",options:["Delete the stack","Display 'Invalid Choice! Please enter 1 to 5'","Crash Python","Exit program"],correctAnswer:1,explanation:"The 'else' branch should display a friendly validation message.",hint:"Invalid Choice message."},{id:9,question:"Can both numbers and strings be accepted in the same menu-driven stack?",options:["No, lists only accept one datatype","Yes, Python lists are dynamic and heterogeneous","Only with typecasting","Only if stored in binary"],correctAnswer:1,explanation:"Python lists can hold numbers, strings, and records simultaneously.",hint:"Yes, heterogeneous types supported."},{id:10,question:"What is the role of strip() in choice = input().strip()?",options:["Removes accidental leading and trailing spaces from input","Converts to int","Encrypts choice","Deletes input"],correctAnswer:0,explanation:"strip() removes whitespace, ensuring exact matching with '1', '2', etc.",hint:"Removes leading/trailing whitespace."},{id:11,question:"In practical examinations, what is the weightage of a complete menu-driven stack program?",options:["1 mark","4 to 8 marks (in lab project / practical exam)","25 marks","30 marks"],correctAnswer:1,explanation:"Menu-driven data structure programs form a central part of board lab practicals (4 to 8 marks).",hint:"4 to 8 marks."},{id:12,question:"What happens if the user selects 'Pop' when the stack is empty?",options:["The program crashes with IndexError","The Underflow guard catches it, prints 'Underflow' and keeps the menu active","The computer shuts down","The stack becomes None"],correctAnswer:1,explanation:"A proper underflow guard displays an error and allows the user to continue using the menu.",hint:"Underflow guard catches it and continues menu."},{id:13,question:"Why should modular functions (Push, Pop, Peek, Display) be used instead of writing everything inside the while loop?",options:["Functions improve readability, reusability, testing, and directly match CBSE board question requirements","Functions make code slower","Python requires at least 10 functions","To use more disk space"],correctAnswer:0,explanation:"Modular functions keep code structured, clean, and directly testable.",hint:"Improves readability, reusability & matches CBSE format."},{id:14,question:"Consider: while True: ... elif ch == '5': break. What code runs after break?",options:["Code immediately after the while block (e.g. exit message)","The while loop restarts","Push executes","None"],correctAnswer:0,explanation:"Execution jumps to the first statement following the while loop.",hint:"Code immediately following while loop."},{id:15,question:"How can you display the total number of items currently in the stack within the menu?",options:["print('Count:', len(stack))","print('Count:', stack.count())","print('Count:', stack.size)","print('Count:', stack.depth)"],correctAnswer:0,explanation:"len(stack) returns the current number of elements.",hint:"len(stack)."},{id:16,question:"What is printed if Display is chosen on stack = ['Maths', 'Physics', 'CS']?",options:["CS <-- TOP \\n Physics \\n Maths","Maths <-- TOP \\n Physics \\n CS","Physics \\n Maths \\n CS","CS Maths Physics"],correctAnswer:0,explanation:"'CS' is at the TOP (end of list) and is printed first with pointer.",hint:"CS <-- TOP followed by Physics and Maths."},{id:17,question:"Can user input inside Push be cast to int() for numeric stacks?",options:["Yes, val = int(input('Enter integer: '))","No, input must remain string","Only with float","Only if negative"],correctAnswer:0,explanation:"Casting with int() ensures numeric values are stored.",hint:"Yes, int(input())."},{id:18,question:"What exception handling can be added around int(input()) to prevent crashes on non-numeric input?",options:["try ... except ValueError:","try ... except IndexError:","try ... except TypeError:","try ... except ZeroDivisionError:"],correctAnswer:0,explanation:"Catching ValueError prevents invalid non-integer inputs from crashing the program.",hint:"try ... except ValueError."},{id:19,question:"Consider: def Pop(stk): if not stk: print('Underflow') else: return stk.pop(). If called as x = Pop(stack) on empty stack, what is x?",options:["None","0","'Underflow'","Error"],correctAnswer:0,explanation:"Without an explicit return in the if branch, Python functions return None by default.",hint:"None."},{id:20,question:"Why is Peek useful in a menu-driven application?",options:["It lets the user verify what is currently at the top before deciding whether to Pop it","It deletes duplicates","It encrypts records","It prints in color"],correctAnswer:0,explanation:"Peek gives visibility into the top item without committing to deletion.",hint:"Verifies top value before deciding to Pop."},{id:21,question:"What does the expression 'stack = None' do if assigned inside a menu?",options:["Destroys the list object, causing future calls like stack.append() to crash with AttributeError","Empties the stack cleanly","Resets to 0","Saves to file"],correctAnswer:0,explanation:"Setting stack = None destroys the list reference and causes crashes on subsequent operations.",hint:"Destroys list reference causing AttributeError."},{id:22,question:"How do you properly clear all elements from the stack in a menu choice 'Clear Stack'?",options:["stack.clear() or stack = []","stack = None","del stack","stack = 0"],correctAnswer:0,explanation:"stack.clear() empties the existing list safely in-place.",hint:"stack.clear() or stack = []."},{id:23,question:"In CBSE board practicals, what is an examiner looking for in the menu interface?",options:["Clean prompt, clear options, defensive underflow handling, and accurate LIFO display","Graphic 3D animations","Sound effects","Network connections"],correctAnswer:0,explanation:"Examiners evaluate correctness of LIFO behavior, error guards, and clean modular code.",hint:"LIFO behavior, error guards & modular functions."},{id:24,question:"Can multiple elements be pushed in a single menu session?",options:["Yes, the user can choose option 1 as many times as desired in the while loop","No, maximum 1 push per program","Only up to 3 pushes","Only if stack is empty"],correctAnswer:0,explanation:"The while loop enables arbitrary repeated pushes and pops.",hint:"Yes, repeated operations supported."},{id:25,question:"Which pattern best prevents infinite recursion in a menu program?",options:["Use an iterative while loop rather than calling menu() recursively from within itself","Never use functions","Use C++ instead","Reboot after every choice"],correctAnswer:0,explanation:"Calling menu() recursively inside itself consumes stack frames; an iterative while loop is clean and robust.",hint:"Use iterative while loop."}],m=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
SEGMENT 3: DATA STRUCTURES (LINEAR LISTS & STACKS)\r
TOPIC 8: MENU-DRIVEN STACK IMPLEMENTATION\r
\r
1. ARCHITECTURE OF A MENU-DRIVEN PROGRAM:\r
- An interactive continuous loop using while True:\r
  * Option 1: PUSH (Take input, append to stack)\r
  * Option 2: POP (Check underflow, remove and display popped value)\r
  * Option 3: PEEK (Check underflow, view top value without removing)\r
  * Option 4: DISPLAY (Check underflow, traverse top-to-bottom)\r
  * Option 5: EXIT (Break loop cleanly)\r
\r
2. CORE CODE SKELETON:\r
  def Push(stk, item):\r
      stk.append(item)\r
\r
  def Pop(stk):\r
      if len(stk) == 0:\r
          print("Underflow: Stack is empty")\r
          return None\r
      return stk.pop()\r
\r
  def Peek(stk):\r
      if len(stk) == 0:\r
          print("Stack is empty")\r
          return None\r
      return stk[-1]\r
\r
  def Display(stk):\r
      if len(stk) == 0:\r
          print("Stack is empty")\r
          return\r
      top = len(stk) - 1\r
      print(stk[top], "<-- TOP")\r
      for i in range(top - 1, -1, -1):\r
          print(stk[i])\r
\r
  stack = []\r
  while True:\r
      print("1.Push  2.Pop  3.Peek  4.Display  5.Exit")\r
      ch = input("Enter choice: ")\r
      if ch == '1':\r
          val = input("Enter value: ")\r
          Push(stack, val)\r
      elif ch == '2':\r
          Pop(stack)\r
      elif ch == '3':\r
          print("Top element:", Peek(stack))\r
      elif ch == '4':\r
          Display(stack)\r
      elif ch == '5':\r
          break`,x=`"""\r
CBSE Class 12 Computer Science - Data Structures\r
Topic 8: Full Menu-Driven Stack Implementation\r
Author: Sukanta Hui, Senior CS Educator, Coder & AccoTax\r
"""\r
\r
def Push(stk, item):\r
    stk.append(item)\r
    print(f"Successfully pushed '{item}' onto stack.")\r
\r
def Pop(stk):\r
    if len(stk) == 0:\r
        print("Underflow: Stack is empty! Cannot POP.")\r
        return None\r
    val = stk.pop()\r
    print(f"Popped element: {val}")\r
    return val\r
\r
def Peek(stk):\r
    if len(stk) == 0:\r
        print("Stack is empty! Nothing to peek.")\r
        return None\r
    return stk[-1]\r
\r
def Display(stk):\r
    if len(stk) == 0:\r
        print("Stack is empty! Nothing to display.")\r
        return\r
    top = len(stk) - 1\r
    print(f"{stk[top]} <-- TOP")\r
    for i in range(top - 1, -1, -1):\r
        print(stk[i])\r
\r
def stack_menu():\r
    stack = []\r
    while True:\r
        print("\\n=============================")\r
        print("    STACK OPERATIONS MENU    ")\r
        print("=============================")\r
        print("1. PUSH Element")\r
        print("2. POP Element")\r
        print("3. PEEK (Top Element)")\r
        print("4. DISPLAY Stack")\r
        print("5. EXIT")\r
        choice = input("Enter your choice (1-5): ").strip()\r
        \r
        if choice == '1':\r
            item = input("Enter element to push: ").strip()\r
            Push(stack, item)\r
        elif choice == '2':\r
            Pop(stack)\r
        elif choice == '3':\r
            top_val = Peek(stack)\r
            if top_val is not None:\r
                print(f"Top element is: {top_val}")\r
        elif choice == '4':\r
            Display(stack)\r
        elif choice == '5':\r
            print("Exiting Stack Application. Goodbye!")\r
            break\r
        else:\r
            print("Invalid choice! Please select between 1 and 5.")\r
\r
if __name__ == "__main__":\r
    stack_menu()`;function P(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Segment 3 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Interactive System Architecture"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Menu-Driven Stack Implementation for Numeric and String Elements"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Synthesize all core stack operations into a unified, interactive console application. Master the continuous ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"while True"})," event loop, defensive menu selection, and modular function dispatching."]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400 w-fit",children:e.jsx(r,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"1. Push Option"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Takes user value and appends to the top of the stack."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-rose-500/10 rounded-xl text-rose-400 w-fit",children:e.jsx(a,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"2. Pop Option"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Guards underflow, pops top item, and displays removed value."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-sky-500/10 rounded-xl text-sky-400 w-fit",children:e.jsx(o,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"3. Peek Option"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Reads top element without modifying stack depth."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 rounded-xl text-amber-400 w-fit",children:e.jsx(l,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"4. Display Option"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Traverses and prints elements from TOP down to bottom."})]})]}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(c,{className:"text-indigo-400",size:22}),"Complete Menu Event Loop Architecture"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-xs sm:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"text-slate-400 font-semibold",children:"stack = []  # Initialized OUTSIDE the loop!"}),e.jsxs("p",{children:[e.jsx("span",{className:"text-purple-400",children:"while"})," ",e.jsx("span",{className:"text-emerald-400",children:"True"}),":"]}),e.jsxs("p",{className:"pl-4",children:["print(",e.jsx("span",{className:"text-indigo-300",children:'"1.Push  2.Pop  3.Peek  4.Display  5.Exit"'}),")"]}),e.jsxs("p",{className:"pl-4",children:["choice = input(",e.jsx("span",{className:"text-indigo-300",children:'"Choice (1-5): "'}),").strip()"]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"if"})," choice == ",e.jsx("span",{className:"text-emerald-300",children:"'1'"}),": Push(stack, input(",e.jsx("span",{className:"text-indigo-300",children:'"Enter: "'}),"))"]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"elif"})," choice == ",e.jsx("span",{className:"text-emerald-300",children:"'2'"}),": Pop(stack)"]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"elif"})," choice == ",e.jsx("span",{className:"text-emerald-300",children:"'3'"}),": print(Peek(stack))"]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"elif"})," choice == ",e.jsx("span",{className:"text-emerald-300",children:"'4'"}),": Display(stack)"]}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"elif"})," choice == ",e.jsx("span",{className:"text-emerald-300",children:"'5'"}),": ",e.jsx("span",{className:"text-purple-400",children:"break"}),"  ",e.jsx("span",{className:"text-slate-500",children:"# Exits cleanly"})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(p,{className:"text-amber-400",size:20}),"Practical Lab Demonstration"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"stack_menu_driven_system_lab.py"})]}),e.jsx(i,{code:x,fileName:"stack_menu_driven_system_lab.py",title:"Complete Menu-Driven Stack Application"})]}),e.jsxs("div",{className:"bg-amber-950/20 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx(d,{size:22}),"Common Pitfall: Initializing Stack Inside the Loop"]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20 text-xs sm:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-bold text-red-400",children:"Never place stack = [] inside while True:"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed font-mono",children:["If ",e.jsx("code",{className:"text-red-400",children:"stack = []"})," is placed inside the while loop, your stack will be wiped clean back to zero elements on every single iteration! Always declare ",e.jsx("code",{className:"text-emerald-300",children:"stack = []"})," BEFORE entering the while loop!"]})]})]}),e.jsx(t,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"For your Class 12 board practical examination, writing a clean menu-driven stack program with proper function headers (Push, Pop, Peek, Display) is an examiner favorite. Always format your output cleanly and handle empty inputs gracefully!"}),e.jsx(s,{content:m,filename:"cbse_class12_stack_menu_driven.txt",title:"Download Topic 8 Concise Revision Notes"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-indigo-500/10 rounded-xl text-indigo-400",children:e.jsx(h,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(n,{questions:u})]})]})})}export{P as default};
