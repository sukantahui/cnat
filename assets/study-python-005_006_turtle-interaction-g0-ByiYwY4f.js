import{b as c,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as w,P as _,T as j}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as u}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const T=[{question:"What is Event-Driven Programming?",shortAnswer:"A programming paradigm where program flow is determined by user actions (mouse clicks, keypresses) or timer events rather than a sequential script.",explanation:"Event-driven systems register listener callbacks and wait for event triggers.",hint:"What programming model responds to user actions asynchronously?",level:"basic",codeExample:`screen.onclick(handle_click)
screen.mainloop()`},{question:"What is a Callback Function in Python?",shortAnswer:"A function passed as an argument to another function, intended to be executed when a specific event occurs.",explanation:"Callbacks allow frameworks like Turtle and Tkinter to call your custom logic upon user interaction.",hint:"What is a function passed as an argument to be called later called?",level:"basic",codeExample:`def on_click(x, y): print(x, y)
screen.onclick(on_click)`},{question:"Why must callback function names be passed WITHOUT parentheses `()` in event bindings?",shortAnswer:"Passing `func()` executes the function immediately once and binds its return value (`None`); passing `func` binds the function reference.",explanation:"This is the #1 beginner bug in Python event programming.",hint:"What happens if you include parentheses when binding an event handler?",level:"basic",codeExample:`# CORRECT: screen.onclick(my_func)
# BUG: screen.onclick(my_func())`},{question:"What role does the Event Queue play in graphical applications?",shortAnswer:"A FIFO buffer that collects OS hardware input events (clicks, keystrokes) until the event loop dispatches them to registered callbacks.",explanation:"Prevents missed inputs when the CPU is briefly busy with rendering.",hint:"What data structure stores incoming hardware input events?",level:"moderate",codeExample:"# OS Event Queue: [Click(100,50), Key('a'), Move(102,52)]"},{question:"What does `screen.mainloop()` do?",shortAnswer:"Enters Tkinter's persistent event listening loop, keeping the window open and actively processing user interactions.",explanation:"`mainloop()` blocks linear script exit, waiting continuously for user inputs.",hint:"What function starts the main GUI event dispatcher loop?",level:"basic",codeExample:"screen.mainloop()"},{question:"How do you pass extra arguments to a callback function when binding an event in Python?",shortAnswer:"Use a `lambda` expression or `functools.partial`: `screen.onkeypress(lambda: draw(color), 'c')`.",explanation:"Anonymous functions wrap parameterized calls into zero-argument callable references.",hint:"What Python keyword creates inline wrapper functions for parameterized callbacks?",level:"moderate",codeExample:"screen.onkeypress(lambda: set_color('red'), 'r')"},{question:"What are First-Class Functions in Python?",shortAnswer:"Functions that can be assigned to variables, passed as arguments to other functions, and returned from functions like any other data type.",explanation:"First-class functions make event-driven callback architectures possible in Python.",hint:"What property allows Python functions to be treated like regular objects and variables?",level:"moderate",codeExample:`handler = my_func
screen.onclick(handler)`},{question:"What is the difference between Polling and Event-Driven architecture?",shortAnswer:"Polling constantly checks state in a tight loop (`is_key_down?`); event-driven waits idly until the OS notifies the handler.",explanation:"Event-driven design consumes 0% CPU when idle compared to busy-waiting polling loops.",hint:"Which architecture waits idly for notifications instead of continuous checking?",level:"moderate",codeExample:"# Polling: while True: check_input() | Event: onkeypress(handler)"},{question:"What happens if a long-running computation is placed inside a callback function?",shortAnswer:"It blocks the event loop, freezing the GUI window and making it say 'Not Responding'.",explanation:"Callbacks must complete quickly (in milliseconds) to keep the user interface fluid.",hint:"Why should callbacks never execute 10-second heavy loops?",level:"moderate",codeExample:"# Keep callbacks lightweight to prevent UI freezing"},{question:"How do you bind a mouse click handler that receives click coordinates `(x, y)`?",shortAnswer:"Define a 2-parameter function `def on_click(x, y):` and pass it to `screen.onclick(on_click)`.",explanation:"Turtle automatically passes the clicked canvas coordinates `x` and `y` into the callback.",hint:"How many arguments does screen.onclick pass to its callback?",level:"basic",codeExample:`def handle_click(x, y):
    t.goto(x, y)
screen.onclick(handle_click)`},{question:"What is an Anonymous Function (`lambda`) in Python?",shortAnswer:"A small, single-line function defined without a name using the `lambda` keyword.",explanation:"Lambdas are frequently used for concise event callback adapters.",hint:"What keyword defines single-expression anonymous functions?",level:"basic",codeExample:"lambda: draw_circle(50)"},{question:"Why is `screen.listen()` mandatory before keyboard callbacks will work?",shortAnswer:"It gives window focus to the Turtle canvas so operating system keystrokes are routed to the Python process.",explanation:"Without focus, keyboard events are ignored or sent to other background apps.",hint:"What method requests keyboard window focus in Turtle?",level:"basic",codeExample:"screen.listen()"},{question:"What is Inversion of Control (IoC) in event-driven frameworks?",shortAnswer:"The framework (Tkinter/Turtle) calls your code, rather than your code calling the framework sequentially.",explanation:"Also known as the 'Hollywood Principle' ('Don't call us, we'll call you').",hint:"What architectural principle states the framework calls user code upon events?",level:"advanced",codeExample:"# Inversion of Control: Framework dispatches callbacks"},{question:"How do you unbind or disable an event listener in Python Turtle?",shortAnswer:"Pass `None` as the callback function: `screen.onclick(None)` or `screen.onkeypress(None, 'space')`.",explanation:"Passing `None` detaches the event handler from the event dispatcher.",hint:"What value unbinds an active event listener in Turtle?",level:"moderate",codeExample:"screen.onkeypress(None, 'space')  # Unbinds spacebar"},{question:"What is a State Machine in event-driven applications?",shortAnswer:"A computational model with discrete states where events trigger transitions from one state to another (e.g. Red → Green → Yellow).",explanation:"State machines organize complex event interactions cleanly.",hint:"What model represents discrete states and event transitions?",level:"advanced",codeExample:"# State Machine: 'menu' → 'playing' → 'game_over'"},{question:"How does `functools.partial` compare to `lambda` for event binding?",shortAnswer:"`partial` binds argument values at definition time, avoiding late-binding closure bugs often encountered in `lambda` loops.",explanation:"`partial(func, arg)` is cleaner and more robust for parameter binding.",hint:"What standard library module creates partially applied function references?",level:"advanced",codeExample:`from functools import partial
screen.onkeypress(partial(draw, 'blue'), 'b')`},{question:"How do you handle keyboard shortcuts with modifier keys (e.g. Shift + Key)?",shortAnswer:"Bind both lowercase and uppercase characters: `screen.onkeypress(func, 'a')` and `screen.onkeypress(func, 'A')`.",explanation:"Tkinter distinguishes uppercase characters when Shift or Caps Lock is engaged.",hint:"How do you bind both uppercase and lowercase keys in Turtle?",level:"moderate",codeExample:"screen.onkeypress(undo, 'u'); screen.onkeypress(undo, 'U')"},{question:"What is the Publish-Subscribe (Pub/Sub) pattern in event architecture?",shortAnswer:"Publishers emit named events, and multiple subscriber functions execute in response without direct coupling.",explanation:"Decouples event emitters from event consumers across large codebases.",hint:"What design pattern decouples event producers from consumers?",level:"expert",codeExample:"# EventBus.publish('player_died') → [play_sound, update_ui, show_gameover]"},{question:"Why should mutable global variables be encapsulated in a state dictionary for callbacks?",shortAnswer:"Dictionaries can be modified inside callbacks without needing the `global` keyword: `state['score'] += 10`.",explanation:"Dictionary state encapsulation prevents messy global variable declarations.",hint:"How does dictionary state avoid using the global keyword inside callbacks?",level:"moderate",codeExample:`state = {'score': 0}
def on_hit(): state['score'] += 10`},{question:"What happens if two different functions are bound to the exact same key?",shortAnswer:"The second binding overwrites the first; only the most recently registered callback will fire.",explanation:"Event registration keys map to a single active callback in standard Turtle.",hint:"Does registering a key a second time add to or replace the previous handler?",level:"moderate",codeExample:"# The latest binding overrides earlier bindings"},{question:"How do you create an interactive paint program using event callbacks?",shortAnswer:"Bind `screen.ondrag(t.goto)` for drawing, `screen.onclick(t.penup)` for picking up pen, and keys for color swaps.",explanation:"Combining mouse drag and keypress events creates a fully functional digital drawing canvas.",hint:"What 3 events assemble a basic interactive paint app?",level:"basic",codeExample:"t.ondrag(t.goto)"},{question:"What is Debouncing in event handling?",shortAnswer:"Limiting the rate at which a callback can fire, ignoring rapid repeated triggers until a time threshold passes.",explanation:"Debouncing prevents double-click glitches and keypress spamming.",hint:"What technique ignores rapid repeated event triggers?",level:"advanced",codeExample:"# Debounce: if time.time() - last_click > 0.3: fire()"},{question:"Why is `turtle.done()` interchangeable with `screen.mainloop()`?",shortAnswer:"In Python Turtle's source code, `turtle.done()` is simply an alias that calls `Tkinter.mainloop()`.",explanation:"Both enter the underlying Tkinter main event dispatcher.",hint:"Is turtle.done() an alias for mainloop()?",level:"basic",codeExample:"turtle.done()  # Alias for screen.mainloop()"},{question:"How do you bind arrow keys (`Up`, `Down`, `Left`, `Right`) in Python Turtle?",shortAnswer:"Use capitalized key names: `'Up'`, `'Down'`, `'Left'`, `'Right'`.",explanation:"Tkinter key naming conventions require capitalized arrow key identifiers.",hint:"How are arrow key strings formatted in onkeypress?",level:"basic",codeExample:"screen.onkeypress(move_up, 'Up')"},{question:"What is Event Bubbling in GUI widget hierarchies?",shortAnswer:"When an event on a child element (e.g. button) propagates upward to parent containers (e.g. canvas/window) if unhandled.",explanation:"Widget event propagation allows centralized event handling.",hint:"What term describes events traveling upward through widget hierarchies?",level:"advanced",codeExample:"# Event bubbling from child widget to parent canvas"},{question:"How do you bind the Spacebar and Escape keys in Turtle?",shortAnswer:"Use `'space'` (lowercase) and `'Escape'` (capitalized E).",explanation:"Standard Tkinter keysym strings define special keyboard keys.",hint:"What are the exact key names for Space and Escape in Turtle?",level:"basic",codeExample:"screen.onkeypress(fire, 'space'); screen.onkeypress(quit, 'Escape')"},{question:"Why is event-driven programming the foundation of all modern web and mobile apps?",shortAnswer:"Because modern graphical UIs are inherently reactive—waiting for user taps, clicks, swipes, and network responses.",explanation:"React, Flutter, iOS, Android, and JavaScript all use the event-driven callback model.",hint:"Why is event-driven architecture universal across frontend software?",level:"basic",codeExample:"# Universal reactive UI architecture"},{question:"How do you trace and debug which event callbacks are firing in real time?",shortAnswer:"Add logging statements `print(f'[EVENT] {event_name} at {time.time()}')` inside callback entry points.",explanation:"Event logging reveals event sequence and dispatch timings during development.",hint:"How do you inspect callback execution order?",level:"basic",codeExample:"def on_key(): print('[EVENT] Key pressed')"},{question:"What is the 3-step Golden Rule for Event-Driven Programming in Python Turtle?",shortAnswer:"1. Define callback functions | 2. Register bindings with `onclick()` / `onkeypress()` and `screen.listen()` | 3. Start `screen.mainloop()`.",explanation:"This 3-step blueprint forms the backbone of all interactive graphical software.",hint:"What 3 steps build interactive event-driven Turtle programs?",level:"basic",codeExample:"# 1. Define callbacks → 2. Bind & listen() → 3. mainloop()"},{question:"How does mastering event callbacks accelerate a student's career into full-stack development?",shortAnswer:"Because concepts of asynchronous callbacks, event listeners, state machines, and debouncing directly map to React, Node.js, and cloud event architectures.",explanation:"Event-driven programming is one of the most transferable skills in computer science.",hint:"How do Turtle event concepts connect to React and Node.js?",level:"basic",codeExample:"# Direct mapping to React onClick and Node.js EventEmitter"}],E=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 0 - Event-driven programming model concepts\r
File: event_driven_paradigm_intro.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates the Event-Driven Programming Model:\r
- Traditional Sequential: Program dictates exact execution order from top to bottom.\r
- Event-Driven: Program registers callback listeners and yields control to Tkinter's\r
  event dispatcher (\`screen.mainloop()\`), waiting for user triggers (clicks, keys, timers).\r
"""\r
\r
import turtle\r
\r
def run_event_driven_demo():\r
    screen = turtle.Screen()\r
    screen.title("Event-Driven Programming Model - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.speed(0)\r
    t.pensize(3)\r
\r
    # Initial instruction text\r
    t.penup(); t.goto(0, 180); t.pendown()\r
    t.color("#38bdf8")\r
    t.write("EVENT DISPATCHER ACTIVE\\nClick Anywhere or Press 'C' for Color Cycle", align="center", font=("Arial", 12, "bold"))\r
\r
    colors = ["#f43f5e", "#fbbf24", "#34d399", "#38bdf8", "#a855f7"]\r
    color_idx = [0]\r
\r
    # Callback 1: Mouse Click Event Handler\r
    def on_canvas_click(x, y):\r
        """Asynchronous callback executed when the user clicks the mouse."""\r
        t.penup(); t.goto(x, y); t.pendown()\r
        current_color = colors[color_idx[0]]\r
        t.color(current_color, current_color)\r
        t.begin_fill(); t.circle(20); t.end_fill()\r
\r
    # Callback 2: Keypress Event Handler\r
    def on_change_color():\r
        """Asynchronous callback executed when the user presses 'C'."""\r
        color_idx[0] = (color_idx[0] + 1) % len(colors)\r
        t.penup(); t.goto(0, -220); t.pendown()\r
        t.color(colors[color_idx[0]])\r
        t.write(f"Active Brush: {colors[color_idx[0]]}", align="center", font=("Arial", 11, "bold"))\r
\r
    # Register Event Listeners\r
    screen.onclick(on_canvas_click)\r
    screen.onkeypress(on_change_color, "c")\r
    screen.onkeypress(on_change_color, "C")\r
\r
    # Give focus to event queue\r
    screen.listen()\r
\r
    # Hand control over to the Tkinter Event Loop\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_event_driven_demo()\r
`,S=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 0 - Event-driven programming model concepts\r
File: callbacks_first_class_functions.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Deep dive into First-Class Functions and Callbacks:\r
- Function references passed as arguments WITHOUT execution parentheses:\r
  \`screen.onclick(handle_click)\` vs \`screen.onclick(handle_click())\` [BUG!]\r
- Using \`functools.partial\` and \`lambda\` for parameterized event dispatch.\r
"""\r
\r
import turtle\r
from functools import partial\r
\r
def draw_shape(t, shape_type, color):\r
    """Parameterized shape renderer."""\r
    t.clear()\r
    t.penup(); t.goto(0, -50); t.pendown()\r
    t.color("white", color)\r
    t.begin_fill()\r
    if shape_type == "circle":\r
        t.circle(60)\r
    elif shape_type == "square":\r
        for _ in range(4): t.forward(100); t.left(90)\r
    elif shape_type == "triangle":\r
        for _ in range(3): t.forward(120); t.left(120)\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Callbacks as First-Class Functions - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    t = turtle.Turtle(); t.hideturtle(); t.speed(0); t.pensize(3)\r
\r
    # HUD\r
    t.penup(); t.goto(0, 180); t.pendown()\r
    t.color("#38bdf8")\r
    t.write("PRESS: [1] Circle | [2] Square | [3] Triangle", align="center", font=("Arial", 12, "bold"))\r
\r
    # Passing parameterized callbacks using lambda & functools.partial\r
    screen.onkeypress(lambda: draw_shape(t, "circle", "#f43f5e"), "1")\r
    screen.onkeypress(partial(draw_shape, t, "square", "#38bdf8"), "2")\r
    screen.onkeypress(lambda: draw_shape(t, "triangle", "#34d399"), "3")\r
\r
    screen.listen()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    main()\r
`,C=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 0 - Event-driven programming model concepts\r
File: interactive_traffic_light_controller.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Interactive Traffic Light State Machine:\r
Demonstrates how user event triggers transition internal state\r
and trigger clean redraws.\r
"""\r
\r
import turtle\r
\r
def run_traffic_light_demo():\r
    screen = turtle.Screen()\r
    screen.title("Event-Driven Traffic Light Controller - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=600)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
\r
    state = {"active_light": "red"}  # "red", "yellow", "green"\r
\r
    def render_traffic_light():\r
        t.clear()\r
\r
        # Traffic Housing\r
        t.penup(); t.goto(-50, -180); t.pendown()\r
        t.color("#475569", "#0f172a"); t.pensize(3); t.begin_fill()\r
        for _ in range(2): t.forward(100); t.left(90); t.forward(300); t.left(90)\r
        t.end_fill()\r
\r
        # Lights configuration: (name, y, on_color, off_color)\r
        lights = [\r
            ("red", 60, "#ef4444", "#450a0a"),\r
            ("yellow", -30, "#eab308", "#422006"),\r
            ("green", -120, "#22c55e", "#052e16")\r
        ]\r
\r
        for name, ly, on_col, off_col in lights:\r
            t.penup(); t.goto(0, ly); t.pendown()\r
            col = on_col if state["active_light"] == name else off_col\r
            t.color(col, col); t.begin_fill(); t.circle(30); t.end_fill()\r
\r
        # Instructions\r
        t.penup(); t.goto(0, 180); t.pendown()\r
        t.color("#38bdf8")\r
        t.write("PRESS SPACEBAR TO ADVANCE LIGHT CYCLE", align="center", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
\r
    def advance_light():\r
        order = {"red": "green", "green": "yellow", "yellow": "red"}\r
        state["active_light"] = order[state["active_light"]]\r
        render_traffic_light()\r
\r
    # Initial Render\r
    render_traffic_light()\r
\r
    # Bind Event\r
    screen.onkeypress(advance_light, "space")\r
    screen.listen()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_traffic_light_demo()\r
`,A=`================================================================================\r
  TOPIC 0: EVENT-DRIVEN PROGRAMMING MODEL CONCEPTS\r
  MODULE: 005_006 - Event Handling & User Interaction\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. SEQUENTIAL VS EVENT-DRIVEN PARADIGM\r
--------------------------------------------------------------------------------\r
- Sequential Programming:\r
  Code runs top-to-bottom in a strict, predetermined linear sequence.\r
\r
- Event-Driven Programming:\r
  Program registers callback handlers for specific events (clicks, keypresses, timers)\r
  and hands execution over to an Event Dispatcher Loop (\`screen.mainloop()\`).\r
  The user's actions dictate when and in what order code executes!\r
\r
2. THE EVENT-DRIVEN TRIAD\r
--------------------------------------------------------------------------------\r
1. Event: An external action (e.g. Mouse click at \`(x, y)\`, Keypress \`'space'\`).\r
2. Listener / Binding: Connects an event type to a Python function reference:\r
   \`screen.onclick(handle_click)\`\r
3. Callback Function: The Python function executed asynchronously when the event fires.\r
\r
3. FIRST-CLASS FUNCTIONS & CALLBACK RULES\r
--------------------------------------------------------------------------------\r
- Pass the function name WITHOUT parentheses:\r
  \`screen.onclick(my_function)\`  → CORRECT (Passes reference)\r
  \`screen.onclick(my_function())\` → BUG (Calls immediately and passes None)\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,D=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseSignal {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); filter: drop-shadow(0 0 12px currentColor); }
}
`,I=()=>{const[s,y]=c.useState("red"),[l,m]=c.useState([{id:1,type:"INITIALIZE",msg:"screen.listen() engaged - Event queue active"}]),[f,d]=c.useState([{x:120,y:70,color:"#f43f5e",shape:"circle"},{x:220,y:90,color:"#38bdf8",shape:"square"}]),h=()=>{const t={red:"green",green:"yellow",yellow:"red"}[s];y(t),m(i=>[{id:Date.now(),type:"KEYPRESS ('space')",msg:`State Transition: ${s.toUpperCase()} → ${t.toUpperCase()}`},...i.slice(0,4)])},b=n=>{const t=n.currentTarget.getBoundingClientRect(),i=n.clientX-t.left,p=n.clientY-t.top,a=["#f43f5e","#fbbf24","#34d399","#38bdf8","#a855f7"],r=a[Math.floor(Math.random()*a.length)];d(o=>[...o.slice(-6),{x:i,y:p,color:r,shape:"circle"}]),m(o=>[{id:Date.now(),type:"ONCLICK",msg:`Dispatched on_click(${i.toFixed(0)}, ${p.toFixed(0)}) → Stamp Created`},...o.slice(0,4)])},k=[{name:"screen.onclick(fun)",returnType:"Mouse Event Listener",purpose:"Binds a 2-parameter callback `fun(x, y)` to canvas mouse clicks.",usage:"screen.onclick(on_canvas_click)"},{name:"screen.onkeypress(fun, key)",returnType:"Keyboard Event Listener",purpose:"Binds a parameterless callback `fun` to a specific keyboard key string.",usage:"screen.onkeypress(advance_light, 'space')"},{name:"screen.listen()",returnType:"Focus Dispatcher",purpose:"Gives window focus to Tkinter canvas so keyboard events are actively captured.",usage:"screen.listen()"},{name:"screen.mainloop()",returnType:"Event Loop Dispatcher",purpose:"Enters the persistent event listening loop, keeping the window alive and responsive.",usage:"screen.mainloop()"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:D}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_006 · Event Handling & Interaction · Topic 0"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Event-Driven Programming Model Concepts"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Transition from linear scripts to reactive software. Master the ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Event Queue"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"First-Class Callback Functions"}),", ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Inversion of Control (IoC)"}),", and ",e.jsx("span",{className:"text-purple-400 font-semibold",children:"Asynchronous State Machines"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⚡ Asynchronous Event Listeners"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎯 First-Class Callback References"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🚦 Event-Driven State Machines"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Interactive Event Dispatcher & State Machine"]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Click anywhere on the canvas to trigger asynchronous ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"onclick(x, y)"})," callbacks, or trigger the Traffic Light event state transition."]})]}),e.jsxs("button",{onClick:h,className:"px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 transition cursor-pointer flex items-center gap-2",children:[e.jsx("span",{children:"🚦"})," Trigger Spacebar Event (Advance Light)"]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Interactive Canvas (Click to trigger onclick callback)"}),e.jsxs("svg",{viewBox:"0 0 320 190",xmlns:"http://www.w3.org/2000/svg",onClick:b,className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg cursor-crosshair border border-slate-800",children:[e.jsx("rect",{x:"25",y:"25",width:"55",height:"140",rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),e.jsx("circle",{cx:"52",cy:"50",r:"16",fill:s==="red"?"#ef4444":"#450a0a",className:s==="red"?"animate-[pulseSignal_2s_infinite] text-red-500":""}),e.jsx("circle",{cx:"52",cy:"95",r:"16",fill:s==="yellow"?"#eab308":"#422006",className:s==="yellow"?"animate-[pulseSignal_2s_infinite] text-yellow-500":""}),e.jsx("circle",{cx:"52",cy:"140",r:"16",fill:s==="green"?"#22c55e":"#052e16",className:s==="green"?"animate-[pulseSignal_2s_infinite] text-green-500":""}),f.map((n,t)=>e.jsx("circle",{cx:n.x,cy:n.y,r:"12",fill:n.color,stroke:"#ffffff",strokeWidth:"1.5",className:"transition-all duration-300"},t)),e.jsx("text",{x:"195",y:"170",fill:"#64748b",fontSize:"8.5",textAnchor:"middle",fontFamily:"monospace",children:"CLICK CANVAS TO STAMP"})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"OS Event Queue Telemetry"}),e.jsx("span",{className:"font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300",children:"Event Loop: RUNNING"})]}),e.jsx("div",{className:"space-y-2 max-h-36 overflow-y-auto pr-1",children:l.map(n=>e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded-lg border border-slate-800 flex items-start justify-between gap-2",children:[e.jsx("span",{className:"font-mono text-[10px] text-amber-300 font-bold shrink-0",children:n.type}),e.jsx("span",{className:"text-[11px] text-slate-300 font-mono text-right",children:n.msg})]},n.id))}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Event Binding Blueprint"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`# 1. Bind Listeners (Pass reference WITHOUT ())
screen.onclick(on_canvas_click)
screen.onkeypress(advance_light, "space")
# 2. Give window focus
screen.listen()
# 3. Enter Event Dispatcher Loop
screen.mainloop()`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Event-Driven Architecture Core APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method / Keyword"}),e.jsx("th",{className:"py-3 px-4",children:"Event Domain"}),e.jsx("th",{className:"py-3 px-4",children:"Asynchronous Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:k.map((n,t)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:n.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:n.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:n.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:n.usage})]},t))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(u,{fileModule:E,title:"event_driven_paradigm_intro.py",highlightLines:[24,32,40,41,44,47]}),e.jsx(u,{fileModule:S,title:"callbacks_first_class_functions.py",highlightLines:[12,18,35,36,37,39,40]}),e.jsx(u,{fileModule:C,title:"interactive_traffic_light_controller.py",highlightLines:[18,20,39,40,46,47,48]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Barrackpore Digital Sketchbook"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Susmita built a digital drawing app in Barrackpore. When she mistakenly wrote ",e.jsx("code",{className:"text-rose-300 font-mono",children:"screen.onclick(draw_circle())"}),", the circle drew immediately at startup and failed on mouse clicks. Teacher Sukanta Hui helped her remove the parentheses (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.onclick(draw_circle)"}),"). Her sketchpad worked like magic!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🚦"})," Kolkata Smart Traffic Simulator"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Abhronila modeled a dynamic traffic signal junction in Kolkata. By binding pedestrian emergency pushbuttons to asynchronous event handlers with dictionary state transitions, her junction dynamically adjusted light cycles without freezing vehicle animation!"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Event-Driven Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Calling the Function in Event Binding"}),e.jsxs("p",{className:"text-slate-400",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"screen.onclick(my_func())"})," executes the function immediately once and binds ",e.jsx("code",{className:"text-rose-300 font-mono",children:"None"}),". Always pass the function reference ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.onclick(my_func)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Forgetting screen.listen()"}),e.jsxs("p",{className:"text-slate-400",children:["Registering keyboard handlers without calling ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.listen()"})," means the canvas never gains keyboard focus, ignoring all keystrokes."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Incorrect onclick Argument Count"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.onclick"})," always passes ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(x, y)"}),". Defining a 0-argument function ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def click():"})," raises a ",e.jsx("code",{className:"text-rose-300 font-mono",children:"TypeError: takes 0 positional arguments but 2 were given"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Heavy Blocking Loops Inside Callbacks"}),e.jsxs("p",{className:"text-slate-400",children:["Placing a 5-second computation or ",e.jsx("code",{className:"text-rose-300 font-mono",children:"time.sleep(5)"})," inside an event callback freezes the GUI thread, causing the window to crash and stop responding."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand the difference between linear sequential scripts and event-driven architecture","I know that callbacks are first-class function references passed without parentheses `()`","I always call `screen.listen()` to enable keyboard event capturing","I know that `screen.onclick` passes `(x, y)` coordinates to its callback function","I use `lambda` or `functools.partial` to pass custom parameters to event handlers","I understand that `screen.mainloop()` / `turtle.done()` keeps the event dispatcher alive"].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(w,{title:"Event-Driven Programming FAQs",questions:T})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:A,title:"Topic 0: Event-Driven Programming Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic0_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(j,{note:"Welcome to Module 005_006 at Coder & AccoTax in Barrackpore and Kolkata! This is where software becomes truly interactive. Up until now, your code told the computer what to do step-by-step; today, you teach your program how to listen and respond to the user. Master callback functions and event listeners, and you will be ready to build any interactive GUI, game, or web app!"})})]})]})},de=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),U=[{question:"What is the primary function of `screen.listen()` in Python Turtle?",shortAnswer:"It gives keyboard focus to the Turtle canvas window so that keypress events can be captured and dispatched to callbacks.",explanation:"Without `screen.listen()`, the operating system does not route keyboard inputs to the application.",hint:"What function claims keyboard focus for the Turtle window?",level:"basic",codeExample:"screen.listen()"},{question:"What happens if a program defines `screen.onkeypress(move, 'Up')` but forgets to call `screen.listen()`?",shortAnswer:"The program runs without errors, but pressing the Up arrow key does absolutely nothing because the canvas lacks keyboard focus.",explanation:"Missing `listen()` is the most common reason keyboard bindings fail in beginner projects.",hint:"Why do arrow keys fail to respond if listen() is omitted?",level:"basic",codeExample:"# Keypresses ignored without screen.listen()"},{question:"What does the term 'Keyboard Focus' mean in operating system window management?",shortAnswer:"The state of being the active GUI window selected by the OS to receive all physical keystroke events.",explanation:"Only one desktop window holds keyboard focus at any given moment.",hint:"What determines which desktop window receives your typing?",level:"basic",codeExample:"# OS routes keys to focused window only"},{question:"Why do mouse clicks (`screen.onclick`) often work even if `screen.listen()` was not called?",shortAnswer:"Because mouse clicks carry spatial `(x, y)` coordinate pointers directly to the window beneath the cursor, unlike keyboard events.",explanation:"Mouse events carry implicit coordinate targeting; keyboard events require explicit window focus.",hint:"Why do mouse events work without listen() while keyboard events fail?",level:"moderate",codeExample:"# Mouse clicks target window under pointer directly"},{question:"What is the 'Auto-Refocus' pattern in Python Turtle?",shortAnswer:"Calling `screen.listen()` inside `screen.onclick()` so clicking anywhere on canvas reclaims lost keyboard focus.",explanation:"Guarantees keyboard controls resume working if the user previously clicked an external window.",hint:"How does binding listen() to mouse clicks protect against lost focus?",level:"moderate",codeExample:`def on_click(x, y):
    screen.listen()  # Reclaims focus
    handle_click(x, y)`},{question:"Where in your code script should `screen.listen()` be called?",shortAnswer:"After defining your key bindings (`onkeypress`) and before starting the main event loop (`screen.mainloop()`).",explanation:"Calling `listen()` during window setup ensures focus is claimed immediately upon launch.",hint:"Where is listen() placed relative to onkeypress and mainloop?",level:"basic",codeExample:`screen.onkeypress(move, 'Up')
screen.listen()
screen.mainloop()`},{question:"What Tkinter underlying method does `screen.listen()` invoke?",shortAnswer:"`canvas.focus_force()` or `canvas.focus_set()`.",explanation:"`screen.listen()` is Turtle's wrapper around Tkinter's low-level widget focus API.",hint:"What Tkinter method does listen() wrap under the hood?",level:"advanced",codeExample:"# canvas.focus_force() in Tkinter"},{question:"Can `screen.listen()` be called multiple times during program execution?",shortAnswer:"Yes, calling `screen.listen()` multiple times is completely safe and ensures focus remains active.",explanation:"`listen()` is idempotent and causes zero negative side effects when called repeatedly.",hint:"Is it safe to call screen.listen() repeatedly?",level:"basic",codeExample:"screen.listen()  # Safe to call multiple times"},{question:"What causes a Turtle window to lose keyboard focus during runtime?",shortAnswer:"The user clicking on another application, a popup input dialog appearing, or interacting with the OS taskbar.",explanation:"Switching active applications shifts OS keyboard focus away from Turtle.",hint:"What user actions cause windows to drop focus?",level:"basic",codeExample:"# Focus lost when switching to browser/terminal"},{question:"How do you know if a Turtle window currently holds keyboard focus?",shortAnswer:"The window title bar is highlighted/active, and pressing bound keys immediately triggers their respective callbacks.",explanation:"Visual title bar styling and responsive callbacks confirm active focus.",hint:"What visual and behavioral cues indicate active window focus?",level:"basic",codeExample:"# Active title bar indicates focus"},{question:"How does `turtle.listen()` compare to `screen.listen()`?",shortAnswer:"They are aliases for the exact same function in Python's standard library.",explanation:"`turtle.listen()` delegates to the active `Screen` singleton.",hint:"Are turtle.listen() and screen.listen() identical?",level:"basic",codeExample:"screen.listen()  # Standard OOP style"},{question:"Why should `screen.listen()` be re-issued after using `turtle.textinput()` or `turtle.numinput()`?",shortAnswer:"Because the popup dialog box takes focus away from the main canvas; calling `screen.listen()` restores focus to the game.",explanation:"Dismissing dialogs leaves focus in an ambiguous state without explicit re-focusing.",hint:"Why re-call listen() after a popup input dialog closes?",level:"moderate",codeExample:`name = screen.textinput('Name', 'Enter:')
screen.listen()  # Restore focus!`},{question:"What is Window Focus Trapping in web and desktop UIs?",shortAnswer:"Constraining keyboard navigation (e.g. Tab/Esc) inside a modal dialog until the user completes or closes the prompt.",explanation:"Focus trapping is an essential accessibility pattern for modal interfaces.",hint:"What UI pattern confines keyboard focus inside modal windows?",level:"advanced",codeExample:"# Modal focus trap architecture"},{question:"Does `screen.listen()` need to be called inside a `while True:` loop?",shortAnswer:"No, calling `screen.listen()` once during initialization is sufficient; calling it inside a 60 FPS loop is redundant.",explanation:"Focus remains active until explicitly stolen by another application.",hint:"Should listen() be called repeatedly inside animation loops?",level:"moderate",codeExample:"# Call listen() once during setup"},{question:"How does `screen.listen()` interact with fullscreen mode?",shortAnswer:"In fullscreen mode, `screen.listen()` claims exclusive focus, preventing background apps from intercepting keys.",explanation:"Fullscreen mode secures uninterrupted keyboard game inputs.",hint:"How does listen() behave in fullscreen game displays?",level:"moderate",codeExample:"screen.setup(width=1.0, height=1.0); screen.listen()"},{question:"What is the Focus-In and Focus-Out event pair in GUI programming?",shortAnswer:"`<FocusIn>` fires when the window gains focus; `<FocusOut>` fires when the window loses focus (e.g. auto-pausing a game).",explanation:"Handling focus events allows games to automatically pause when minimized or tabbed out.",hint:"What events detect when a window gains or loses user attention?",level:"advanced",codeExample:"# Auto-pause game on <FocusOut>"},{question:"How can you auto-pause a Turtle game when the user clicks away from the window?",shortAnswer:"Bind Tkinter's `<FocusOut>` event to an `auto_pause()` callback using `screen.getcanvas().bind('<FocusOut>', on_focus_lost)`.",explanation:"Direct Tkinter widget binding enables low-level OS focus state detection.",hint:"How do you detect lost focus using Tkinter canvas bindings?",level:"expert",codeExample:"screen.getcanvas().bind('<FocusOut>', lambda e: pause_game())"},{question:"Why does clicking on the Turtle window title bar sometimes not transfer keyboard focus to the canvas?",shortAnswer:"Because clicking the title bar focuses the OS window frame rather than the inner Tkinter canvas widget.",explanation:"Calling `screen.listen()` forces focus directly onto the canvas widget itself.",hint:"Why is canvas-level focus distinct from window-frame focus?",level:"advanced",codeExample:"# canvas.focus_force() ensures canvas widget focus"},{question:"How do you verify in code that `screen.listen()` is functioning properly?",shortAnswer:"Bind a debug key (e.g. `screen.onkeypress(lambda: print('KEY_OK'), 'space')`) and test spacebar responses.",explanation:"Quick test callbacks confirm keyboard event capture pipeline integrity.",hint:"How do you test that listen() is capturing inputs successfully?",level:"basic",codeExample:"screen.onkeypress(lambda: print('OK'), 'space')"},{question:"What is the relationship between `screen.listen()` and `screen.tracer(0)`?",shortAnswer:"They operate independently; `tracer(0)` manages display double-buffering, while `listen()` manages keyboard event focus.",explanation:"Decoupling visual rendering from input focus allows simultaneous high-speed graphics and responsive controls.",hint:"Does tracer(0) affect how screen.listen() operates?",level:"moderate",codeExample:`screen.tracer(0)
screen.listen()`},{question:"How does `screen.listen()` handle non-English keyboard layouts (e.g. AZERTY, Cyrillic)?",shortAnswer:"It captures the Unicode keysym produced by the active OS keyboard layout.",explanation:"Tkinter resolves keys according to the operating system's active input method.",hint:"How are non-QWERTY keyboard layouts handled by listen()?",level:"moderate",codeExample:"# Resolves OS active keyboard layout keysyms"},{question:"Can multiple canvases in a multi-window Python app listen simultaneously?",shortAnswer:"No, only one canvas widget can hold active keyboard focus at any single instant.",explanation:"Focus must be transferred dynamically when users click between separate windows.",hint:"Can two windows hold keyboard focus at the exact same instant?",level:"moderate",codeExample:"# Focus shifts dynamically between windows"},{question:"What is a 'Phantom Key' issue when switching focus?",shortAnswer:"When a key is held down while focus is lost, causing the key to remain stuck in the 'down' state indefinitely.",explanation:"Releasing key states upon `<FocusOut>` prevents phantom sticky keys.",hint:"What happens if a key is held while alt-tabbing away from a game?",level:"advanced",codeExample:"def on_focus_lost(e): pressed_keys.clear()"},{question:"Why should games display a 'Click to Play' overlay when focus is lost?",shortAnswer:"To inform the user why controls aren't responding and prompt them to click to re-engage `screen.listen()`.",explanation:"Clear UX messaging prevents player confusion when focus drops.",hint:"Why do web and desktop games show 'Click to Resume' overlays?",level:"basic",codeExample:"# Show 'Click to Focus' overlay when unfocused"},{question:"How do you program a joystick or gamepad controller in Python Turtle?",shortAnswer:"Use a library like `pygame.joystick` or `inputs` in a timer loop, updating ship coordinates based on stick axis values.",explanation:"Timer loops can poll external hardware controllers alongside standard Turtle events.",hint:"How are external gamepads integrated into Turtle games?",level:"expert",codeExample:"# Poll pygame.joystick inside ontimer loop"},{question:"What is the difference between `canvas.focus_set()` and `canvas.focus_force()`?",shortAnswer:"`focus_set()` requests focus politely; `focus_force()` forcefully seizes focus even if another widget currently owns it.",explanation:"`screen.listen()` uses force-focus to ensure prompt input response.",hint:"Which focus method forcefully seizes keyboard attention?",level:"expert",codeExample:"# focus_force() guarantees immediate focus capture"},{question:"How do you bind hotkeys that work regardless of Caps Lock state?",shortAnswer:"Bind both lowercase and uppercase variants: `screen.onkeypress(fire, 'f'); screen.onkeypress(fire, 'F')`.",explanation:"Binding both cases ensures player controls work whether Caps Lock is on or off.",hint:"How do you ensure keys work regardless of Caps Lock?",level:"basic",codeExample:"screen.onkeypress(fire, 'f'); screen.onkeypress(fire, 'F')"},{question:"Why should `screen.listen()` always be paired with user instructions on screen?",shortAnswer:"So users immediately know which keys are bound and how to interact with the application.",explanation:"Displaying on-screen control guides improves user experience.",hint:"Why is displaying control instructions on screen a best practice?",level:"basic",codeExample:"t.write('Use Arrow Keys to Move')"},{question:"What is the 3-step Golden Rule for Keyboard Focus in Python Turtle?",shortAnswer:"1. Bind keys with `onkeypress()` | 2. Call `screen.listen()` | 3. Add auto-refocus inside `screen.onclick()`.",explanation:"This 3-step blueprint guarantees permanent, glitch-free keyboard responsiveness across all environments.",hint:"What 3 steps guarantee robust keyboard focus in Turtle?",level:"basic",codeExample:"# 1. Bind keys → 2. screen.listen() → 3. Auto-refocus on click"},{question:"How does understanding window focus prepare developers for web frontends?",shortAnswer:"Because web browsers manage focus across DOM elements using identical concepts: `element.focus()`, `element.blur()`, `tabIndex`, and focus traps.",explanation:"Window focus principles are universal across desktop and web application engineering.",hint:"How does desktop focus connect to DOM element.focus() in web development?",level:"basic",codeExample:"# Universal GUI window and DOM focus management"}],R=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 1 - Screen event listening: screen.listen()\r
File: screen_listen_focus_mechanics.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Deep dive into \`screen.listen()\` and GUI Window Focus:\r
- Why keystrokes fail without \`listen()\`: The OS does not route keyboard events\r
  to a window until it claims focus via Tkinter's \`focus_force()\` / \`listen()\`.\r
- Interactive steering demonstrator showing live key capture telemetry.\r
"""\r
\r
import turtle\r
\r
def run_listen_focus_demo():\r
    screen = turtle.Screen()\r
    screen.title("Screen Focus Mechanics - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
    ship = {"x": 0, "y": 0, "angle": 0, "speed": 10}\r
\r
    def render_scene():\r
        t.clear()\r
\r
        # Focus Status Banner\r
        t.penup(); t.goto(-320, 220); t.pendown()\r
        t.color("#34d399")\r
        t.write("FOCUS STATUS: LISTENING ACTIVE (screen.listen())", font=("Arial", 11, "bold"))\r
\r
        t.penup(); t.goto(-320, 190); t.pendown()\r
        t.color("#94a3b8")\r
        t.write("USE ARROWS: Left/Right to Rotate · Up to Move Forward", font=("Arial", 10))\r
\r
        # Ship Geometry\r
        t.penup(); t.goto(ship["x"], ship["y"]); t.setheading(ship["angle"]); t.pendown()\r
        t.color("#38bdf8", "#0284c7"); t.begin_fill()\r
        t.forward(30); t.left(140); t.forward(35); t.left(80); t.forward(35)\r
        t.end_fill()\r
\r
        screen.update()\r
\r
    def turn_left():\r
        ship["angle"] = (ship["angle"] + 15) % 360\r
        render_scene()\r
\r
    def turn_right():\r
        ship["angle"] = (ship["angle"] - 15) % 360\r
        render_scene()\r
\r
    def move_forward():\r
        rad = turtle.math.radians(ship["angle"])\r
        ship["x"] += ship["speed"] * turtle.math.cos(rad)\r
        ship["y"] += ship["speed"] * turtle.math.sin(rad)\r
        render_scene()\r
\r
    # Register Key Bindings\r
    screen.onkeypress(turn_left, "Left")\r
    screen.onkeypress(turn_right, "Right")\r
    screen.onkeypress(move_forward, "Up")\r
\r
    # CRITICAL: Claim keyboard focus!\r
    screen.listen()\r
\r
    render_scene()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_listen_focus_demo()\r
`,W=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 1 - Screen event listening: screen.listen()\r
File: auto_refocus_canvas_keeper.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates the Auto-Refocus pattern:\r
When users click outside the window or interact with dialogs, window focus is lost.\r
Binding \`screen.onclick\` to re-issue \`screen.listen()\` guarantees immediate keyboard recovery.\r
"""\r
\r
import turtle\r
\r
def run_auto_refocus_demo():\r
    screen = turtle.Screen()\r
    screen.title("Auto-Refocus Canvas Keeper - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    t = turtle.Turtle(); t.hideturtle(); t.speed(0); t.pensize(3)\r
\r
    state = {"count": 0}\r
\r
    def on_space():\r
        state["count"] += 1\r
        t.clear()\r
        t.penup(); t.goto(0, 0); t.pendown()\r
        t.color("#38bdf8")\r
        t.write(f"SPACE PRESSES: {state['count']}", align="center", font=("Arial", 16, "bold"))\r
\r
        t.penup(); t.goto(0, -50); t.pendown()\r
        t.color("#94a3b8")\r
        t.write("Click anywhere to guarantee focus is active", align="center", font=("Arial", 10))\r
\r
    def on_click(x, y):\r
        # Auto-Refocus Pattern: Re-claim window focus upon mouse click!\r
        screen.listen()\r
        t.penup(); t.goto(x, y); t.pendown()\r
        t.dot(12, "#34d399")\r
\r
    screen.onkeypress(on_space, "space")\r
    screen.onclick(on_click)\r
\r
    screen.listen()\r
    on_space()  # Draw initial UI\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_auto_refocus_demo()\r
`,M=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 1 - Screen event listening: screen.listen()\r
File: interactive_focus_status_dashboard.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Interactive Focus Dashboard demonstrating how the OS routes keyboard signals\r
only when the Turtle canvas holds active focus.\r
"""\r
\r
import turtle\r
\r
def run_focus_dashboard():\r
    screen = turtle.Screen()\r
    screen.title("Interactive Focus Status Dashboard - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
    history = []\r
\r
    def log_key(key_name):\r
        history.append(key_name)\r
        if len(history) > 8: history.pop(0)\r
\r
        t.clear()\r
        # Dashboard Header\r
        t.penup(); t.goto(0, 160); t.pendown()\r
        t.color("#38bdf8")\r
        t.write("FOCUS ACTIVE · KEYBOARD STREAM LIVE", align="center", font=("Arial", 12, "bold"))\r
\r
        # Render Key Stream Badges\r
        for i, k in enumerate(history):\r
            x = -240 + (i * 65)\r
            t.penup(); t.goto(x, 20); t.pendown()\r
            t.color("#334155", "#0f172a"); t.begin_fill()\r
            for _ in range(2): t.forward(55); t.left(90); t.forward(45); t.left(90)\r
            t.end_fill()\r
\r
            t.penup(); t.goto(x + 27, 32); t.pendown()\r
            t.color("#34d399")\r
            t.write(k, align="center", font=("Courier", 12, "bold"))\r
\r
        screen.update()\r
\r
    # Bind multiple test keys\r
    for k in ["W", "A", "S", "D", "w", "a", "s", "d", "space"]:\r
        screen.onkeypress(lambda key=k: log_key(key.upper()), k)\r
\r
    # Claim focus\r
    screen.listen()\r
    log_key("READY")\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_focus_dashboard()\r
`,P=`================================================================================\r
  TOPIC 1: SCREEN EVENT LISTENING: SCREEN.LISTEN()\r
  MODULE: 005_006 - Event Handling & User Interaction\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS WINDOW FOCUS?\r
--------------------------------------------------------------------------------\r
In modern windowed operating systems (Windows, macOS, Linux), multiple applications\r
exist simultaneously on screen, but only ONE window can hold Keyboard Focus at any time.\r
The OS directs physical keyboard keystrokes exclusively to the active focused window.\r
\r
2. WHAT DOES SCREEN.LISTEN() DO?\r
--------------------------------------------------------------------------------\r
- Tells Tkinter's internal canvas widget to request and claim operating system\r
  keyboard focus (\`canvas.focus_force()\`).\r
- Without calling \`screen.listen()\`, the window displays graphics normally,\r
  but completely ignores all keyboard event handlers (\`onkey\`, \`onkeypress\`).\r
\r
3. THE AUTO-REFOCUS BEST PRACTICE\r
--------------------------------------------------------------------------------\r
If a user clicks outside the window and returns, focus may be dropped.\r
Best practice: Add \`screen.listen()\` inside your mouse click handlers so that\r
any user click immediately re-claims keyboard focus!\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,H=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes focusRing {
  0%, 100% { border-color: rgba(56, 189, 248, 0.4); }
  50% { border-color: rgba(56, 189, 248, 0.9); filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.5)); }
}
`,F=()=>{const[s,y]=c.useState(!0),[l,m]=c.useState({x:160,y:90,angle:0}),[f,d]=c.useState("screen.listen() active"),h=n=>{if(!s){d("⚠️ KEY IGNORED - Canvas has LOST FOCUS! Click canvas to re-focus.");return}if(n==="left")m(t=>({...t,angle:(t.angle-25)%360})),d("Rotated Left (25°)");else if(n==="right")m(t=>({...t,angle:(t.angle+25)%360})),d("Rotated Right (25°)");else if(n==="forward"){const t=l.angle*Math.PI/180,i=Math.max(25,Math.min(295,l.x+Math.sin(t)*18)),p=Math.max(25,Math.min(155,l.y-Math.cos(t)*18));m(a=>({...a,x:i,y:p})),d(`Thrust Forward → (${i.toFixed(0)}, ${p.toFixed(0)})`)}},b=()=>{y(!0),d("✨ Auto-Refocus Triggered! screen.listen() re-engaged.")},k=[{name:"screen.listen()",returnType:"Keyboard Focus Seizure",purpose:"Requests and claims active OS window focus so keyboard events are dispatched to Python callbacks.",usage:"screen.listen()"},{name:"screen.onclick(refocus_handler)",returnType:"Auto-Refocus Binding",purpose:"Re-calls `screen.listen()` upon user canvas clicks, recovering lost keyboard focus instantly.",usage:"screen.onclick(lambda x, y: screen.listen())"},{name:"canvas.focus_force()",returnType:"Underlying Tkinter Focus",purpose:"Low-level Tkinter widget method invoked by `screen.listen()` to force OS focus state.",usage:"screen.getcanvas().focus_force()"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:H}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_006 · Event Handling & Interaction · Topic 1"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Screen Event Listening: screen.listen() & Window Focus"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Understand the mechanics of operating system window focus. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"screen.listen()"}),", prevent ",e.jsx("span",{className:"text-rose-400 font-semibold",children:"silent keyboard input failures"}),", and implement the ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"Auto-Refocus Architecture"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎯 OS Window Focus Mechanics"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🛡️ Auto-Refocus on Click Pattern"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🚀 Seamless Spacecraft Flight Controls"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎮"})," Interactive Window Focus & Keyboard Capture Lab"]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Toggle focus state to observe how keyboard events succeed with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.listen()"})," and fail silently when focus is lost."]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>y(!0),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${s?"bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"✅ Focused (screen.listen())"}),e.jsx("button",{onClick:()=>{y(!1),d("⚠️ Window lost focus (User clicked external app)")},className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${s?"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700":"bg-rose-500 text-white font-bold shadow-md shadow-rose-500/25"}`,children:"❌ Unfocused (Lost Focus)"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Flight Arena Viewport (Click to Re-Focus)"}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",onClick:b,className:`w-full max-w-sm h-auto bg-slate-950 rounded-lg cursor-pointer border-2 transition-all duration-300 ${s?"border-cyan-500/80 animate-[focusRing_3s_infinite]":"border-rose-500/60 opacity-70"}`,children:[e.jsx("line",{x1:"20",y1:"90",x2:"300",y2:"90",stroke:"#1e293b",strokeWidth:"1",strokeDasharray:"4 4"}),e.jsx("line",{x1:"160",y1:"20",x2:"160",y2:"160",stroke:"#1e293b",strokeWidth:"1",strokeDasharray:"4 4"}),e.jsxs("g",{transform:`translate(${l.x}, ${l.y}) rotate(${l.angle})`,children:[e.jsx("polygon",{points:"0,-16 -12,12 12,12",fill:s?"#38bdf8":"#64748b",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#020617"}),s&&e.jsx("polygon",{points:"-5,12 0,20 5,12",fill:"#fbbf24",opacity:"0.8"})]}),e.jsxs("g",{transform:"translate(15, 15)",children:[e.jsx("rect",{x:"0",y:"0",width:"130",height:"20",rx:"4",fill:"#0f172a",stroke:s?"#34d399":"#f43f5e",strokeWidth:"1"}),e.jsx("text",{x:"65",y:"14",fill:s?"#34d399":"#f43f5e",fontSize:"8.5",textAnchor:"middle",fontWeight:"bold",fontFamily:"monospace",children:s?"● FOCUS ACTIVE":"○ LOST FOCUS"})]}),!s&&e.jsx("text",{x:"160",y:"100",fill:"#f43f5e",fontSize:"10",textAnchor:"middle",fontWeight:"bold",fontFamily:"monospace",children:"CLICK CANVAS TO RESTORE FOCUS!"})]}),e.jsxs("div",{className:"flex items-center gap-2 mt-4",children:[e.jsx("button",{onClick:()=>h("left"),className:"px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 border border-cyan-500/40 transition cursor-pointer",children:"◀ Rotate Left"}),e.jsx("button",{onClick:()=>h("forward"),className:"px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/25 transition cursor-pointer",children:"▲ Thrust Forward"}),e.jsx("button",{onClick:()=>h("right"),className:"px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 border border-cyan-500/40 transition cursor-pointer",children:"Rotate Right ▶"})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Keyboard Input Stream Status"}),e.jsx("span",{className:`font-mono text-xs px-2 py-0.5 rounded ${s?"bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold":"bg-rose-500/10 border border-rose-500/30 text-rose-300"}`,children:s?"Event Queue: CAPTURING":"Event Queue: BLOCKED"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Last Input Event Action"}),e.jsx("div",{className:`text-xs font-mono font-bold mt-1 ${s?"text-cyan-300":"text-rose-400"}`,children:f})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# 3-Step Keyboard Focus Blueprint"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`# 1. Bind keys
screen.onkeypress(turn_left, "Left")
# 2. Claim OS keyboard focus!
screen.listen()
# 3. Auto-Refocus on click
screen.onclick(lambda x, y: screen.listen())`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Focus Management Core APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method / Hook"}),e.jsx("th",{className:"py-3 px-4",children:"Subsystem"}),e.jsx("th",{className:"py-3 px-4",children:"Focus Management Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:k.map((n,t)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:n.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:n.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:n.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:n.usage})]},t))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(u,{fileModule:R,title:"screen_listen_focus_mechanics.py",highlightLines:[22,33,44,48,52,54,57]}),e.jsx(u,{fileModule:W,title:"auto_refocus_canvas_keeper.py",highlightLines:[20,27,28,32,33,35]}),e.jsx(u,{fileModule:M,title:"interactive_focus_status_dashboard.py",highlightLines:[18,37,38,41,42]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"✈️"})," Barrackpore Flight Simulator: Silent Failure"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mahima spent 2 hours debugging her airplane flight simulator in Barrackpore. The code had zero syntax errors, but pressing arrow keys did nothing. Teacher Sukanta Hui spotted the missing ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.listen()"})," call. Adding this single line activated window focus and brought her airplane to life!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Kolkata Auto-Refocus Armor"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu in Kolkata created an arcade game with popup score dialogs. After typing a player name into ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"textinput()"}),", keyboard controls froze. By implementing the Auto-Refocus pattern (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"screen.onclick(lambda x, y: screen.listen())"}),"), clicking anywhere immediately re-claimed game focus!"]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Screen.listen() Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Omitting screen.listen() Completely"}),e.jsx("p",{className:"text-slate-400",children:"The program executes without throwing errors, but keyboard event handlers are never triggered because the OS doesn't route keystrokes to an unfocused canvas."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Lost Focus After Popup Dialogs"}),e.jsxs("p",{className:"text-slate-400",children:["Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"textinput()"})," or ",e.jsx("code",{className:"text-rose-300 font-mono",children:"numinput()"})," steals focus away to the modal dialog; always re-call ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.listen()"})," after the dialog closes."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Calling listen() Inside Tight Loops"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-amber-300 font-mono",children:"screen.listen()"})," 60 times per second inside the animation loop is redundant and wastes CPU cycles. Call it once during initialization."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Assuming Mouse Clicks Need listen()"}),e.jsxs("p",{className:"text-slate-400",children:["Mouse clicks carry implicit coordinate targeting, leading beginners to falsely assume keyboard inputs work without ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.listen()"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand that the OS directs keystrokes exclusively to the active focused window","I always call `screen.listen()` to claim keyboard focus for the Turtle canvas","I know that omitting `screen.listen()` causes keyboard events to fail silently","I implement the Auto-Refocus pattern inside `screen.onclick()` handlers","I re-call `screen.listen()` after using popup modal dialogs like `textinput()`","I know that `screen.listen()` wraps Tkinter's `canvas.focus_force()` method"].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(w,{title:"Screen.listen() & Focus FAQs",questions:U})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:P,title:"Topic 1: Screen.listen() Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic1_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(j,{note:"In my classroom at Coder & AccoTax in Barrackpore and Kolkata, the #1 question students ask when first writing interactive games is: 'Sir, why aren't my arrow keys working?' 99% of the time, the answer is a missing screen.listen(). Remember: binding keys tells your program what to do; screen.listen() tells the operating system to pay attention!"})})]})]})},pe=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),q=[{question:"What is the key difference between `screen.onkeypress()` and `screen.onkeyrelease()`?",shortAnswer:"`onkeypress()` fires the moment a key is depressed; `onkeyrelease()` fires when the physical key springs back up.",explanation:"Pairing press and release events enables continuous multi-key state tracking.",hint:"Which event fires on key down versus key up?",level:"basic",codeExample:`screen.onkeypress(press_handler, 'Up')
screen.onkeyrelease(release_handler, 'Up')`},{question:"Why does directly moving an object inside `onkeypress()` cause jerky, stuttering motion?",shortAnswer:"Because the OS introduces a 500ms initial repeat delay before sending repeated keystrokes.",explanation:"Direct event moving relies on OS typing repeat rates instead of the game's internal 60 FPS clock.",hint:"What OS typing behavior causes a stutter before continuous movement?",level:"basic",codeExample:"# BAD: def move_up(): t.forward(10)"},{question:"How do you achieve silky-smooth 60 FPS 8-directional movement in Python Turtle?",shortAnswer:"Maintain a `keys = {}` state dictionary toggled by `onkeypress`/`onkeyrelease`, and apply velocity inside a 16ms `ontimer` loop.",explanation:"Decoupling key state tracking from physics integration eliminates all input stutter.",hint:"What pattern tracks held keys for a 60 FPS physics loop?",level:"moderate",codeExample:`keys['Up'] = True
# in loop: if keys['Up']: y += speed`},{question:"What is the exact keysym string for the Spacebar in Python Turtle?",shortAnswer:"`'space'` (all lowercase).",explanation:"Tkinter requires `'space'` in lowercase; writing `'Space'` or `'SPACE'` causes the binding to be ignored.",hint:"Is Space capitalized or lowercase in Turtle?",level:"basic",codeExample:"screen.onkeypress(fire, 'space')"},{question:"How do you bind the Enter / Return key in Python Turtle?",shortAnswer:"`'Return'` (capitalized R).",explanation:"Tkinter uses the standard X11 keysym `'Return'` for the Enter key.",hint:"What is the exact keysym string for the Enter key?",level:"basic",codeExample:"screen.onkeypress(start_game, 'Return')"},{question:"How do you handle diagonal movement (e.g. moving Up and Right simultaneously)?",shortAnswer:"Check both `keys['Up']` and `keys['Right']` on the same frame, applying both `vy += speed` and `vx += speed`.",explanation:"Key state dictionaries allow any number of simultaneous keys to combine vectors naturally.",hint:"How does a key state dictionary enable diagonal movement?",level:"moderate",codeExample:`if keys['Up']: y += speed
if keys['Right']: x += speed`},{question:"What is the exact keysym string for the Escape key?",shortAnswer:"`'Escape'` (capitalized E).",explanation:"Standard Tkinter keysym string for the Esc key.",hint:"How is the Escape key formatted in Turtle?",level:"basic",codeExample:"screen.onkeypress(pause_game, 'Escape')"},{question:"Why should you bind both `'w'` and `'W'` for character movement?",shortAnswer:"Because keypress strings are case-sensitive; binding only `'w'` fails when the player has Caps Lock turned on.",explanation:"Binding both uppercase and lowercase variants prevents Caps Lock control lockouts.",hint:"Why is case sensitivity important for WASD controls?",level:"basic",codeExample:`screen.onkeypress(move_w, 'w')
screen.onkeypress(move_w, 'W')`},{question:"How do you bind the 4 Arrow Keys in Python Turtle?",shortAnswer:"`'Up'`, `'Down'`, `'Left'`, `'Right'` (all with capitalized initial letters).",explanation:"Tkinter standardizes arrow keys as title-cased direction names.",hint:"What are the keysym names for the 4 arrow keys?",level:"basic",codeExample:"for k in ['Up', 'Down', 'Left', 'Right']: screen.onkeypress(handlers[k], k)"},{question:"What is Key Ghosting / Key Jamming in hardware keyboards?",shortAnswer:"A hardware limitation where cheap keyboards cannot register more than 3 simultaneous keypresses in the same circuit zone.",explanation:"Gaming keyboards use anti-ghosting matrices to allow 10+ simultaneous keypresses.",hint:"What hardware limitation prevents multiple simultaneous keys from registering?",level:"advanced",codeExample:"# Hardware key ghosting limitation"},{question:"How do you normalize diagonal movement speed so diagonal flight isn't 41% faster?",shortAnswer:"If moving diagonally, divide displacement by `sqrt(2)` (~1.414) so total speed equals `speed`.",explanation:"Vector normalization prevents the classic diagonal speed boost exploit.",hint:"Why is vector normalization required for diagonal movement?",level:"moderate",codeExample:`if dx != 0 and dy != 0:
    dx *= 0.7071; dy *= 0.7071`},{question:"What is the keysym string for the Backspace key in Turtle?",shortAnswer:"`'BackSpace'` (capital B and capital S).",explanation:"Tkinter uses camel-cased `'BackSpace'` for the backspace key.",hint:"How is the Backspace key formatted in keysym strings?",level:"moderate",codeExample:"screen.onkeypress(delete_char, 'BackSpace')"},{question:"How do you bind the Tab key in Python Turtle?",shortAnswer:"`'Tab'` (capital T).",explanation:"Tkinter standard keysym for the tabulator key.",hint:"What is the keysym name for the Tab key?",level:"basic",codeExample:"screen.onkeypress(switch_target, 'Tab')"},{question:"How do you bind number keys (0 through 9) across the top of the keyboard?",shortAnswer:"Pass string literals `'0'`, `'1'`, `'2'`, ... `'9'` to `onkeypress`.",explanation:"Numeric keys match their single-character string representations.",hint:"How are numeric keys bound in onkeypress?",level:"basic",codeExample:"screen.onkeypress(select_weapon_1, '1')"},{question:"What is the difference between `screen.onkey(fun, key)` and `screen.onkeypress(fun, key)` in Python 3.12+?",shortAnswer:"In modern Python Turtle, `onkey` and `onkeypress` are identical aliases that bind keypress events.",explanation:"In historical Python 2.x, `onkey` bound to key release; modern versions standardized `onkey` to keypress.",hint:"Are onkey and onkeypress interchangeable in modern Python?",level:"moderate",codeExample:"screen.onkeypress(fn, 'space')"},{question:"How do you create an interactive cheat code sequence (e.g. Konami Code: Up Up Down Down)?",shortAnswer:"Append pressed keys to a `history` list and check if `history[-10:] == konami_sequence` on each keypress.",explanation:"Buffer slicing easily matches secret input sequences.",hint:"How are cheat code input sequences detected in code?",level:"advanced",codeExample:"if key_history[-4:] == ['Up', 'Up', 'Down', 'Down']: unlock_cheat()"},{question:"How do you bind function keys (`F1` through `F12`) in Turtle?",shortAnswer:"Use strings `'F1'`, `'F2'`, ... `'F12'` (capital F followed by number).",explanation:"Standard keysym names for keyboard function row keys.",hint:"How are F1 to F12 keys bound in Turtle?",level:"basic",codeExample:"screen.onkeypress(toggle_fullscreen, 'F11')"},{question:"Why does pressing and holding a key trigger multiple `onkeypress` events on Windows?",shortAnswer:"Windows OS fires repeated keydown messages based on system keyboard repeat delay settings.",explanation:"Key state dictionaries ignore duplicate keypress signals once `keys[k] = True` is already set.",hint:"Why does the OS send duplicate keydown messages during holds?",level:"advanced",codeExample:"# Key state dict naturally deduplicates OS key repeats"},{question:"How do you clear all active keys when the game is paused or loses focus?",shortAnswer:"`for k in keys: keys[k] = False` or `keys.clear()`.",explanation:"Wiping active key states prevents 'phantom sticky key' bugs upon resuming.",hint:"How do you reset all held keys upon pausing?",level:"basic",codeExample:"for k in keys_pressed: keys_pressed[k] = False"},{question:"How do you bind punctuation keys like Plus, Minus, Comma, Period?",shortAnswer:"Use their literal characters: `'+'`, `'-'`, `','`, `'.'`. (or keysyms `'plus'`, `'minus'`).",explanation:"Punctuation characters can be bound directly.",hint:"How are plus and minus keys bound in onkeypress?",level:"basic",codeExample:"screen.onkeypress(zoom_in, '+'); screen.onkeypress(zoom_out, '-')"},{question:"What is Key Mapping / Re-binding in game options menus?",shortAnswer:"Storing actions in a dictionary (e.g. `controls['jump'] = 'space'`) and dynamically rebinding `onkeypress` based on user config.",explanation:"Abstracting physical keys to logical actions allows custom player keybindings.",hint:"How do custom key remapping systems work in games?",level:"advanced",codeExample:"controls = {'jump': 'space', 'fire': 'f'}"},{question:"How do you create a smooth car steering system with acceleration and steering angle?",shortAnswer:"Up/Down adjusts `speed += acceleration`; Left/Right adjusts `heading += turn_speed`; position steps along `heading` vector.",explanation:"Car steering separates throttle acceleration from rotational angular velocity.",hint:"How does car steering physics differ from 4-directional grid movement?",level:"moderate",codeExample:`if keys['Up']: speed += 0.5
if keys['Left']: angle += 5`},{question:"What is the keysym string for the Delete key in Python Turtle?",shortAnswer:"`'Delete'` (capital D).",explanation:"Tkinter standard keysym for the forward delete key.",hint:"What is the keysym string for Delete?",level:"basic",codeExample:"screen.onkeypress(delete_selected, 'Delete')"},{question:"How do you bind mouse buttons alongside keyboard inputs?",shortAnswer:"Use `screen.onclick()` for left click, `screen.onclick(fun, 2)` for middle click, and `screen.onclick(fun, 3)` for right click.",explanation:"Turtle supports all 3 primary mouse buttons.",hint:"How do you bind middle and right mouse clicks in Turtle?",level:"moderate",codeExample:`screen.onclick(primary_fire, 1)
screen.onclick(alt_fire, 3)`},{question:"Why should player movement speeds be expressed in pixels-per-second rather than pixels-per-frame?",shortAnswer:"To ensure that multiplying by delta-time `dt` produces identical real-world movement speed across all computer displays.",explanation:"Framerate-independent kinematic design guarantees fair multiplayer and consistent gameplay.",hint:"Why express movement in pixels/sec with delta time?",level:"moderate",codeExample:"x += speed_px_per_sec * dt"},{question:"How do you bind WASD controls efficiently using a loop?",shortAnswer:"`for k in ['w', 'a', 's', 'd']: screen.onkeypress(partial(set_key, k, True), k); screen.onkeyrelease(partial(set_key, k, False), k)`.",explanation:"Loops combined with `functools.partial` bind multi-key pairs cleanly in 2 lines.",hint:"How can a loop bind WASD press and release pairs compactly?",level:"advanced",codeExample:"for k in ['w','a','s','d']: bind_press_release(k)"},{question:"What is the difference between Discrete Actions (e.g. jump/fire) and Continuous Actions (e.g. walk/steer)?",shortAnswer:"Discrete actions execute once per key tap; continuous actions require holding the key down over multiple animation frames.",explanation:"Discrete actions use single callbacks; continuous actions use key state dictionaries.",hint:"How do one-shot actions differ from continuous held movement?",level:"basic",codeExample:"# Discrete: fire_bullet() | Continuous: keys['Right'] = True"},{question:"How do you implement rapid-fire automatic weapons while spacebar is held down?",shortAnswer:"Set `keys['space'] = True` on press; inside the 60 FPS loop, fire a bullet every 10 frames if `keys['space']` is True.",explanation:"Cooldown frame timers combined with key state tracking create automatic firing mechanisms.",hint:"How do cooldown timers create automatic firing loops?",level:"moderate",codeExample:"if keys['space'] and cooldown == 0: fire(); cooldown = 10"},{question:"What is the 3-step Golden Rule for Professional Keyboard Input in Python Turtle?",shortAnswer:"1. Maintain a `keys` state dictionary | 2. Bind `onkeypress` to True and `onkeyrelease` to False | 3. Update physics in 60 FPS `ontimer` loop.",explanation:"This 3-step blueprint guarantees butter-smooth, arcade-grade multi-key control.",hint:"What 3 steps build professional multi-key flight controls in Turtle?",level:"basic",codeExample:"# 1. Key dict → 2. onkeypress/onkeyrelease pairs → 3. 60 FPS loop"},{question:"How does key state dictionary tracking prepare developers for game development in PyGame and Unity?",shortAnswer:"Because PyGame's `pygame.key.get_pressed()` and Unity's `Input.GetKey()` use the exact same continuous boolean state polling architecture.",explanation:"Continuous input architecture is universal across all commercial game engines.",hint:"How does Turtle key state tracking map to PyGame and Unity input systems?",level:"basic",codeExample:"# Direct mapping to PyGame and Unity input architecture"}],L=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 2 - Keyboard input binding: screen.onkey() and screen.onkeypress()\r
File: onkey_vs_onkeypress_comparison.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Comparison between Keyboard Input Binding Methods:\r
1. Discrete Staccato Trigger: \`onkeypress(step_move, 'Up')\`\r
   - Moves only once per physical keypress or suffers from OS key-repeat stutter delay.\r
2. Continuous Smooth Movement: Key State Dictionary (\`keys['Up'] = True/False\`)\r
   - Binds \`onkeypress\` to set \`True\` and \`onkeyrelease\` to set \`False\`.\r
   - Physics loop applies continuous velocity every 16 ms tick for butter-smooth movement!\r
"""\r
\r
import turtle\r
\r
def run_keyboard_binding_demo():\r
    screen = turtle.Screen()\r
    screen.title("Keyboard Binding Mechanics - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
\r
    # Ship Kinematic State\r
    ship = {"x": 0.0, "y": 0.0, "vx": 0.0, "vy": 0.0, "speed": 5.0}\r
\r
    # Key State Dictionary (Multi-key tracking)\r
    keys_pressed = {"Up": False, "Down": False, "Left": False, "Right": False}\r
\r
    # Key Press / Release Handlers\r
    def press_up(): keys_pressed["Up"] = True\r
    def release_up(): keys_pressed["Up"] = False\r
\r
    def press_down(): keys_pressed["Down"] = True\r
    def release_down(): keys_pressed["Down"] = False\r
\r
    def press_left(): keys_pressed["Left"] = True\r
    def release_left(): keys_pressed["Left"] = False\r
\r
    def press_right(): keys_pressed["Right"] = True\r
    def release_right(): keys_pressed["Right"] = False\r
\r
    # Bind Press and Release Pairs\r
    screen.onkeypress(press_up, "Up")\r
    screen.onkeyrelease(release_up, "Up")\r
\r
    screen.onkeypress(press_down, "Down")\r
    screen.onkeyrelease(release_down, "Down")\r
\r
    screen.onkeypress(press_left, "Left")\r
    screen.onkeyrelease(release_left, "Left")\r
\r
    screen.onkeypress(press_right, "Right")\r
    screen.onkeyrelease(release_right, "Right")\r
\r
    screen.listen()\r
\r
    # 60 FPS Game Loop\r
    def game_loop():\r
        t.clear()\r
\r
        # Update ship from active key states (Supports diagonal movement!)\r
        ship["vx"] = 0\r
        ship["vy"] = 0\r
        if keys_pressed["Up"]:    ship["vy"] += ship["speed"]\r
        if keys_pressed["Down"]:  ship["vy"] -= ship["speed"]\r
        if keys_pressed["Left"]:  ship["vx"] -= ship["speed"]\r
        if keys_pressed["Right"]: ship["vx"] += ship["speed"]\r
\r
        ship["x"] = max(-330, min(330, ship["x"] + ship["vx"]))\r
        ship["y"] = max(-230, min(230, ship["y"] + ship["vy"]))\r
\r
        # Draw Ship\r
        t.penup(); t.goto(ship["x"], ship["y"]); t.pendown()\r
        t.color("white", "#38bdf8"); t.begin_fill(); t.circle(18); t.end_fill()\r
\r
        # Telemetry HUD\r
        active_keys = [k for k, v in keys_pressed.items() if v]\r
        t.penup(); t.goto(-330, 230); t.pendown()\r
        t.color("#34d399")\r
        t.write(f"ACTIVE KEYS: {active_keys or 'None'} | POS: ({ship['x']:.0f}, {ship['y']:.0f})", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
        screen.ontimer(game_loop, 16)\r
\r
    game_loop()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_keyboard_binding_demo()\r
`,O=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 2 - Keyboard input binding: screen.onkey() and screen.onkeypress()\r
File: continuous_multikey_arcade_movement.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Professional Arcade 8-Directional Flight Engine:\r
Supports simultaneous multi-key combinations (e.g., Up + Right = Diagonal Flight,\r
Spacebar = Weapon Fire) with zero input delay or OS key-repeat stutter.\r
"""\r
\r
import turtle\r
\r
def run_arcade_flight_engine():\r
    screen = turtle.Screen()\r
    screen.title("8-Directional Flight Engine - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
\r
    player = {"x": 0.0, "y": 0.0, "angle": 0, "speed": 6.0}\r
    bullets = []\r
    keys = {"w": False, "s": False, "a": False, "d": False}\r
\r
    # Bind WASD Press and Release\r
    for k in ["w", "s", "a", "d"]:\r
        screen.onkeypress(lambda key=k: keys.update({key: True}), k)\r
        screen.onkeyrelease(lambda key=k: keys.update({key: False}), k)\r
\r
    def fire_bullet():\r
        bullets.append({"x": player["x"], "y": player["y"] + 20, "vy": 12})\r
\r
    screen.onkeypress(fire_bullet, "space")\r
    screen.listen()\r
\r
    def main_tick():\r
        t.clear()\r
\r
        # Update Player Motion\r
        dx = (1 if keys["d"] else 0) - (1 if keys["a"] else 0)\r
        dy = (1 if keys["w"] else 0) - (1 if keys["s"] else 0)\r
\r
        player["x"] = max(-330, min(330, player["x"] + dx * player["speed"]))\r
        player["y"] = max(-230, min(230, player["y"] + dy * player["speed"]))\r
\r
        # Update Bullets\r
        active_b = []\r
        for b in bullets:\r
            b["y"] += b["vy"]\r
            if b["y"] < 250:\r
                active_b.append(b)\r
                t.penup(); t.goto(b["x"], b["y"]); t.pendown()\r
                t.color("#fbbf24"); t.pensize(3); t.forward(10); t.pensize(1)\r
        bullets[:] = active_b\r
\r
        # Draw Player Ship\r
        t.penup(); t.goto(player["x"] - 15, player["y"] - 15); t.pendown()\r
        t.color("#38bdf8", "#0284c7"); t.begin_fill()\r
        t.forward(30); t.left(120); t.forward(30); t.left(120); t.forward(30); t.left(120)\r
        t.end_fill()\r
\r
        # Telemetry\r
        t.penup(); t.goto(-330, 230); t.pendown(); t.color("#34d399")\r
        t.write(f"WASD: 8-WAY FLIGHT | SPACE: FIRE BULLETS ({len(bullets)} ACTIVE)", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
        screen.ontimer(main_tick, 16)\r
\r
    main_tick()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_arcade_flight_engine()\r
`,B=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 2 - Keyboard input binding: screen.onkey() and screen.onkeypress()\r
File: interactive_keysym_inspector.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Interactive Keysym Inspector:\r
Displays exact Tkinter keysym names for common keys:\r
- Arrow keys: "Up", "Down", "Left", "Right"\r
- Actions: "space", "Return", "Escape", "Tab", "BackSpace"\r
- Letters: "w", "a", "s", "d" / "W", "A", "S", "D"\r
"""\r
\r
import turtle\r
\r
def run_keysym_inspector():\r
    screen = turtle.Screen()\r
    screen.title("Interactive Keysym Inspector - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
    active_keys = []\r
\r
    def handle_key(name):\r
        active_keys.append(name)\r
        if len(active_keys) > 6: active_keys.pop(0)\r
\r
        t.clear()\r
        t.penup(); t.goto(0, 150); t.pendown()\r
        t.color("#38bdf8")\r
        t.write("KEYSYM INSPECTOR ACTIVE · PRESS ANY KEY", align="center", font=("Arial", 12, "bold"))\r
\r
        # Render Detected Key Badges\r
        for idx, k in enumerate(active_keys):\r
            y = 60 - (idx * 38)\r
            t.penup(); t.goto(-140, y); t.pendown()\r
            t.color("#334155", "#0f172a"); t.pensize(2); t.begin_fill()\r
            for _ in range(2): t.forward(280); t.left(90); t.forward(30); t.left(90)\r
            t.end_fill()\r
\r
            t.penup(); t.goto(0, y + 8); t.pendown()\r
            t.color("#34d399")\r
            t.write(f"KEYSYM DETECTED: '{k}'", align="center", font=("Courier", 11, "bold"))\r
\r
        screen.update()\r
\r
    # Bind broad spectrum of keysyms\r
    test_keys = [\r
        "Up", "Down", "Left", "Right", "space", "Return", "Escape", "Tab",\r
        "w", "s", "a", "d", "W", "S", "A", "D", "r", "R", "c", "C"\r
    ]\r
\r
    for k in test_keys:\r
        screen.onkeypress(lambda key=k: handle_key(key), k)\r
\r
    screen.listen()\r
    handle_key("START")\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_keysym_inspector()\r
`,z='================================================================================\r\n  TOPIC 2: KEYBOARD INPUT BINDING: SCREEN.ONKEY() AND SCREEN.ONKEYPRESS()\r\n  MODULE: 005_006 - Event Handling & User Interaction\r\n  COURSE: Python Creative Graphics & Foundations\r\n  TEACHER & MENTOR: Sukanta Hui\r\n================================================================================\r\n\r\n1. ONKEY VS ONKEYPRESS VS ONKEYRELEASE\r\n--------------------------------------------------------------------------------\r\n- `screen.onkeypress(fun, key)`:\r\n  Fires immediately when the physical key is pressed down.\r\n\r\n- `screen.onkeyrelease(fun, key)`:\r\n  Fires when the user releases the physical key.\r\n\r\n- `screen.onkey(fun, key)`:\r\n  In modern Python Turtle, acts as a convenience alias for `onkeyrelease` or `onkeypress`.\r\n\r\n2. STACCATO VS CONTINUOUS MULTI-KEY STATE TRACKING\r\n--------------------------------------------------------------------------------\r\n- Beginner Anti-Pattern (Staccato):\r\n  Directly calling `t.forward(10)` inside `onkeypress`. Causes a 500ms OS key-repeat\r\n  stutter and cannot handle diagonal multi-key movement (e.g. Up + Right).\r\n\r\n- Professional Best Practice (Key State Dictionary):\r\n  Set `keys[\'Up\'] = True` on press and `keys[\'Up\'] = False` on release.\r\n  A 60 FPS `ontimer` physics loop checks active keys and applies smooth velocity!\r\n\r\n3. COMMON KEYSYM STRINGS\r\n--------------------------------------------------------------------------------\r\n- Arrows: `"Up"`, `"Down"`, `"Left"`, `"Right"`\r\n- Controls: `"space"`, `"Return"`, `"Escape"`, `"Tab"`, `"BackSpace"`\r\n- Characters: `"w"`, `"a"`, `"s"`, `"d"` (case-sensitive!)\r\n\r\n================================================================================\r\n  END OF NOTE - Coder & AccoTax Classroom Reference Series\r\n================================================================================',K=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseKey {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.6)); }
}
`,G=()=>{const[s,y]=c.useState({Up:!1,Down:!1,Left:!1,Right:!1,space:!1}),[l,m]=c.useState({x:160,y:90}),[f,d]=c.useState([]);c.useEffect(()=>{const n=setInterval(()=>{m(t=>{let i=0,p=0;const a=4.5;return s.Up&&(p-=a),s.Down&&(p+=a),s.Left&&(i-=a),s.Right&&(i+=a),i!==0&&p!==0&&(i*=.7071,p*=.7071),{x:Math.max(25,Math.min(295,t.x+i)),y:Math.max(25,Math.min(155,t.y+p))}}),d(t=>t.map(i=>({...i,y:i.y-8})).filter(i=>i.y>15))},25);return()=>clearInterval(n)},[s]);const h=n=>{y(t=>({...t,[n]:!t[n]}))},b=()=>{d(n=>[...n,{x:l.x,y:l.y-12}])},k=[{name:"screen.onkeypress(fun, key)",returnType:"Key Down Listener",purpose:"Binds callback `fun` to physical key depression event (e.g. `keys['Up'] = True`).",usage:"screen.onkeypress(lambda: set_k('Up', True), 'Up')"},{name:"screen.onkeyrelease(fun, key)",returnType:"Key Up Listener",purpose:"Binds callback `fun` to physical key release event (e.g. `keys['Up'] = False`).",usage:"screen.onkeyrelease(lambda: set_k('Up', False), 'Up')"},{name:"Key State Dictionary Pattern",returnType:"Continuous Input Architecture",purpose:"Tracks boolean state of all active keys, enabling fluid 8-directional diagonal movement.",usage:`if keys['Up'] and keys['Right']:
    move_diagonal()`},{name:"Keysym String Standard",returnType:"Input Identifiers",purpose:"Exact case-sensitive Tkinter keysym names: 'space', 'Return', 'Escape', 'Up', 'Down'.",usage:"screen.onkeypress(fire, 'space')"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:K}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_006 · Event Handling & Interaction · Topic 2"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Keyboard Input Binding: onkey() & onkeypress()"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Eliminate OS typing delay stutter. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Continuous Multi-Key State Dictionaries"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"8-Directional Diagonal Flight"}),", ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"onkeypress / onkeyrelease pairs"}),", and ",e.jsx("span",{className:"text-purple-400 font-semibold",children:"Exact Keysym Mapping"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎮 Continuous 60 FPS Key State Dict"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🕹️ 8-Directional Diagonal Flight"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⌨️ Exact Keysym Syntax ('space', 'Return', 'Escape')"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🕹️"})," Interactive Multi-Key State & Flight Lab"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Toggle multiple direction keys simultaneously to observe fluid diagonal flight, or press Space to fire lasers."})]}),e.jsxs("button",{onClick:b,className:"px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 transition cursor-pointer flex items-center gap-2",children:[e.jsx("span",{children:"🔥"})," Fire Weapon (space)"]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Flight Arena Viewport (Multi-Key Kinematics)"}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("line",{x1:"20",y1:"90",x2:"300",y2:"90",stroke:"#1e293b",strokeWidth:"1",strokeDasharray:"4 4"}),e.jsx("line",{x1:"160",y1:"20",x2:"160",y2:"160",stroke:"#1e293b",strokeWidth:"1",strokeDasharray:"4 4"}),f.map((n,t)=>e.jsx("line",{x1:n.x,y1:n.y,x2:n.x,y2:n.y-8,stroke:"#fbbf24",strokeWidth:"2.5",strokeLinecap:"round"},t)),e.jsxs("g",{transform:`translate(${l.x}, ${l.y})`,children:[e.jsx("polygon",{points:"0,-14 -12,10 12,10",fill:"#38bdf8",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#020617"}),(s.Up||s.Down||s.Left||s.Right)&&e.jsx("polygon",{points:"-4,10 0,16 4,10",fill:"#fbbf24",opacity:"0.8"})]}),e.jsxs("text",{x:"25",y:"25",fill:"#94a3b8",fontSize:"8.5",fontFamily:"monospace",children:["POS: (",l.x.toFixed(0),", ",l.y.toFixed(0),") | BULLETS: ",f.length]})]}),e.jsxs("div",{className:"flex flex-col items-center gap-1.5 mt-4",children:[e.jsx("button",{onClick:()=>h("Up"),className:`w-12 h-9 rounded-lg text-xs font-bold font-mono transition cursor-pointer border ${s.Up?"bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md":"bg-gray-800 text-slate-300 border-slate-700"}`,children:"▲ Up"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>h("Left"),className:`w-14 h-9 rounded-lg text-xs font-bold font-mono transition cursor-pointer border ${s.Left?"bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md":"bg-gray-800 text-slate-300 border-slate-700"}`,children:"◀ Left"}),e.jsx("button",{onClick:()=>h("Down"),className:`w-12 h-9 rounded-lg text-xs font-bold font-mono transition cursor-pointer border ${s.Down?"bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md":"bg-gray-800 text-slate-300 border-slate-700"}`,children:"▼ Down"}),e.jsx("button",{onClick:()=>h("Right"),className:`w-14 h-9 rounded-lg text-xs font-bold font-mono transition cursor-pointer border ${s.Right?"bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md":"bg-gray-800 text-slate-300 border-slate-700"}`,children:"Right ▶"})]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Key State Dictionary Inspector"}),e.jsx("span",{className:"font-mono text-xs text-emerald-300",children:"Continuous 60 FPS"})]}),e.jsx("div",{className:"grid grid-cols-2 gap-2 pt-1",children:Object.entries(s).map(([n,t])=>e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded-lg border border-slate-800 flex justify-between items-center",children:[e.jsxs("span",{className:"font-mono text-slate-400 font-bold",children:['keys["',n,'"]']}),e.jsx("span",{className:`font-mono font-bold text-[11px] px-2 py-0.5 rounded ${t?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800 text-slate-500"}`,children:String(t).toUpperCase()})]},n))}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Press / Release Binding Architecture"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`# 1. Bind Press / Release Pairs
screen.onkeypress(lambda: set_k("Up", True), "Up")
screen.onkeyrelease(lambda: set_k("Up", False), "Up")

# 2. In 60 FPS ontimer loop:
if keys["Up"]:    ship_y += speed
if keys["Right"]: ship_x += speed`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Keyboard Event Binding Specifications"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method / Concept"}),e.jsx("th",{className:"py-3 px-4",children:"Event Trigger"}),e.jsx("th",{className:"py-3 px-4",children:"Input Handling Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:k.map((n,t)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:n.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:n.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:n.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:n.usage})]},t))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(u,{fileModule:L,title:"onkey_vs_onkeypress_comparison.py",highlightLines:[23,26,27,36,37,56,57,58,59,74]}),e.jsx(u,{fileModule:O,title:"continuous_multikey_arcade_movement.py",highlightLines:[21,25,26,35,36,43,56]}),e.jsx(u,{fileModule:B,title:"interactive_keysym_inspector.py",highlightLines:[18,20,39,40,44]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🚀"})," Barrackpore Space Shooter: Diagonal Flight"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu built a space combat game in Barrackpore. When he used basic ",e.jsx("code",{className:"text-rose-300 font-mono",children:"onkeypress(move)"}),", holding Up and Right only moved the ship in one direction with severe stutter. Teacher Sukanta Hui guided him to build a ",e.jsx("strong",{children:"Key State Dictionary"})," with press/release pairs. His ship flew diagonally with butter-smooth 60 FPS agility!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"⌨️"})," Kolkata Keysym Debugging"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mamata in Kolkata spent an afternoon wondering why ",e.jsx("code",{className:"text-rose-300 font-mono",children:"onkeypress(fire, 'Space')"})," was ignored. By checking the exact Keysym specification, she changed it to lowercase ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"'space'"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'Return'"})," for Enter. Her game controls reacted instantly!"]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Keyboard Binding Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Capitalizing 'Space' or 'escape'"}),e.jsxs("p",{className:"text-slate-400",children:["Tkinter keysyms are strictly case-sensitive: Space must be ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'space'"})," (lowercase), while Escape must be ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'Escape'"})," and Enter is ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'Return'"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Moving Directly Inside onkeypress"}),e.jsx("p",{className:"text-slate-400",children:"Direct movement commands inside keypress callbacks suffer from the operating system's 500ms keyboard repeat delay, creating stuttering jerky controls."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Binding Only Lowercase WASD"}),e.jsxs("p",{className:"text-slate-400",children:["Binding only ",e.jsx("code",{className:"text-rose-300 font-mono",children:"'w'"})," stops working whenever Caps Lock is turned on. Always bind both ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'w'"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'W'"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Un-normalized Diagonal Speed"}),e.jsxs("p",{className:"text-slate-400",children:["Moving both ",e.jsx("code",{className:"text-amber-300 font-mono",children:"dx"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"dy"})," at full speed makes diagonal movement 41% faster than orthogonal flight. Multiply diagonals by ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"0.7071"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know the difference between discrete key taps and continuous key state tracking","I use `onkeypress` to set key state to `True` and `onkeyrelease` to set it to `False`","I know the exact keysym names: `'space'`, `'Return'`, `'Escape'`, `'Up'`, `'Down'`","I bind both uppercase and lowercase keys (`'w'` and `'W'`) for Caps Lock safety","I normalize diagonal movement speeds by multiplying by `0.7071` (`1 / sqrt(2)`)","I update entity positions inside a 16 ms 60 FPS `ontimer` physics loop"].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(w,{title:"Keyboard Input Binding FAQs",questions:q})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:z,title:"Topic 2: Keyboard Input Binding Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic2_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(j,{note:"When we teach game controls at Coder & AccoTax in Barrackpore and Kolkata, I show students the Key State Dictionary pattern. When they feel the dramatic difference between stuttery onkeypress movement and fluid 60 FPS multi-key flight, they realize how professional game physics are engineered. Keep your input state clean, your bindings paired, and your loops fast!"})})]})]})},ue=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})),Y=[{question:"What is the primary difference between `screen.onclick()` and `turtle.onclick()`?",shortAnswer:"`screen.onclick()` triggers anywhere on canvas background; `turtle.onclick()` triggers only when clicking that specific turtle's visible sprite.",explanation:"Allows separating global canvas interactions from individual clickable buttons and game entities.",hint:"Which method clicks global canvas versus a specific sprite?",level:"basic",codeExample:`screen.onclick(stamp_bg)
target_turtle.onclick(hit_target)`},{question:"What arguments are automatically passed to an `onclick` callback function?",shortAnswer:"Two floats representing the `x` and `y` Cartesian coordinates of the mouse click: `def on_click(x, y):`.",explanation:"Turtle passes clicked coordinates directly to the handler.",hint:"How many coordinate arguments does onclick pass to its callback?",level:"basic",codeExample:`def on_click(x, y):
    print(f'Clicked at ({x}, {y})')`},{question:"What do the `btn` argument numbers 1, 2, and 3 correspond to in `screen.onclick(fun, btn=1)`?",shortAnswer:"1 = Left click, 2 = Middle click (scroll wheel click), 3 = Right click.",explanation:"Standard Unix/X11 mouse button index convention.",hint:"Which number corresponds to Left, Middle, and Right mouse buttons?",level:"basic",codeExample:`screen.onclick(left_click, 1)
screen.onclick(right_click, 3)`},{question:"Why must a turtle be visible (`t.isvisible() == True`) for `turtle.onclick()` to trigger?",shortAnswer:"Because Tkinter cannot detect clicks on hidden or zero-size bounding regions (`hideturtle()`).",explanation:"Clicks on hidden turtles do not intersect a visible polygon hit box.",hint:"Can users click on a hidden turtle with turtle.onclick?",level:"basic",codeExample:"# Turtle must be visible to receive clicks"},{question:"How do you increase the clickable hit-box area of an interactive Turtle button?",shortAnswer:"Use `t.shapesize(width_scale, length_scale)` to enlarge the turtle's visible sprite polygon.",explanation:"Enlarging the shape size proportionally expands the clickable boundary area.",hint:"What method enlarges the physical clickable dimensions of a turtle?",level:"moderate",codeExample:"t.shapesize(3, 6)  # 3x height, 6x width hit box"},{question:"What is Point-and-Click Adventure game mechanics in Python Turtle?",shortAnswer:"Gameplay driven by clicking interactive sprites (`turtle.onclick`) and terrain (`screen.onclick`) to navigate and interact with the world.",explanation:"Point-and-click mechanics form the core of classics like Monkey Island and Myst.",hint:"What genre of games relies entirely on mouse click event interactions?",level:"moderate",codeExample:"# Point-and-click NPC interaction"},{question:"How do you bind different actions to Left Click and Right Click simultaneously?",shortAnswer:"Call `screen.onclick(left_handler, btn=1)` and `screen.onclick(right_handler, btn=3)`.",explanation:"Separate `btn` indices register independent callbacks for each mouse button.",hint:"How are Left and Right mouse buttons bound independently?",level:"basic",codeExample:"screen.onclick(draw, 1); screen.onclick(erase, 3)"},{question:"How do you pass extra parameters (like an entity ID) to a `turtle.onclick` handler?",shortAnswer:"Use a closure factory `def make_handler(obj_id): return lambda x, y: do_action(obj_id, x, y)`.",explanation:"Closure factories capture specific instance parameters for individual sprite callbacks.",hint:"What function pattern creates custom callback handlers for specific entities?",level:"advanced",codeExample:"t.onclick(lambda x, y, id=i: on_hit(id, x, y))"},{question:"What happens if a user clicks on an overlapping cluster of multiple turtles?",shortAnswer:"The topmost turtle in the Z-order stack receives the click event.",explanation:"Tkinter canvas event routing dispatches clicks to the highest visible polygon layer.",hint:"Which turtle receives the click when multiple turtles overlap?",level:"advanced",codeExample:"# Topmost turtle in z-index receives the click"},{question:"How do you create an interactive Whack-A-Mole game in Python Turtle?",shortAnswer:"Spawn mole turtles in random holes on a timer, bind `mole.onclick()` to award score and hide the mole upon click.",explanation:"Timer-based spawning combined with `turtle.onclick` drives Whack-A-Mole gameplay.",hint:"How is Whack-a-mole constructed in Turtle?",level:"moderate",codeExample:"mole_t.onclick(lambda x, y: score_hit(mole_t))"},{question:"Why should `screen.listen()` be included inside `screen.onclick()` handlers?",shortAnswer:"To ensure that clicking the canvas background immediately re-claims keyboard focus if lost.",explanation:"Auto-refocusing ensures uninterrupted keyboard controls after mouse clicks.",hint:"Why call listen() inside onclick handlers?",level:"basic",codeExample:"def on_click(x, y): screen.listen()"},{question:"What is Hit Testing in computer graphics?",shortAnswer:"The geometric process of determining whether a mouse coordinate `(x, y)` intersects an on-screen graphical object or shape.",explanation:"Hit testing is the underlying algorithm powering `turtle.onclick`.",hint:"What is the technical term for testing if a point lies within a shape boundary?",level:"advanced",codeExample:"# Hit testing: is_inside_polygon(mx, my, poly)"},{question:"How do you disable a `turtle.onclick()` handler after an item is collected?",shortAnswer:"Call `t.onclick(None)`.",explanation:"Passing `None` detaches the event handler, preventing further clicks.",hint:"How do you unbind click listeners from a collected coin or item?",level:"basic",codeExample:"coin_t.onclick(None)"},{question:"What is Raycasting in 3D point-and-click games?",shortAnswer:"Projecting a virtual ray from the camera through the mouse cursor to detect which 3D object the ray intersects.",explanation:"3D raycasting is the three-dimensional extension of 2D screen coordinate hit testing.",hint:"What 3D technique determines which object is beneath the mouse pointer?",level:"expert",codeExample:"# Raycast hit detection from screen to world"},{question:"How do you draw a connecting line from the turtle's current position to wherever the user clicks?",shortAnswer:"In `on_screen_click(x, y)`: call `t.pendown(); t.goto(x, y)`.",explanation:"Directing the turtle to click coordinates draws interactive connector vectors.",hint:"How do you make the turtle draw a line to mouse click coordinates?",level:"basic",codeExample:"def on_click(x, y): t.goto(x, y)"},{question:"How do you measure double-clicks versus single-clicks in Python Turtle?",shortAnswer:"Track `last_click_time = time.time()`; if `time.time() - last_click_time < 0.3` seconds, trigger double-click logic.",explanation:"Delta-time threshold checks differentiate single clicks from rapid double-clicks.",hint:"How is double-click timing detected in code?",level:"moderate",codeExample:"if time.time() - last_t < 0.3: double_click()"},{question:"Can custom vector shapes (like houses or stars) registered with `screen.register_shape()` receive `turtle.onclick()` events?",shortAnswer:"Yes, custom polygon shapes registered with `register_shape()` inherit full click hit-testing capabilities.",explanation:"Turtle creates accurate polygon bounding hit areas for all custom shapes.",hint:"Do custom registered shapes support turtle.onclick?",level:"moderate",codeExample:`screen.register_shape('star', poly)
star_t.shape('star')
star_t.onclick(hit)`},{question:"How do you animate a button depression visual feedback effect when a turtle is clicked?",shortAnswer:"Temporarily shrink `t.shapesize(0.9 * scale)` and restore full size after 100ms using `screen.ontimer()`.",explanation:"Visual scaling feedback gives buttons a satisfying tactile, physical feel.",hint:"How do you create tactile click animations for Turtle buttons?",level:"moderate",codeExample:"t.shapesize(2.7, 2.7); screen.ontimer(lambda: t.shapesize(3, 3), 100)"},{question:"Why should drawing operations inside click callbacks avoid heavy recursive fractals?",shortAnswer:"Because long recursive drawing inside callbacks freezes the main event queue, preventing other clicks from responding.",explanation:"Heavy computations should be decomposed into timer steps or pre-rendered.",hint:"Why should heavy recursive drawings be avoided in click handlers?",level:"moderate",codeExample:"# Keep click callbacks lightweight and fast"},{question:"How do you create a Color Picker Palette using clickable turtles?",shortAnswer:"Place 5 colored circle turtles along the bottom edge, each bound with `t.onclick(lambda x,y, c=color: set_brush(c))`.",explanation:"Clickable color swatch turtles form a digital art toolbar palette.",hint:"How are clickable color swatch palettes assembled?",level:"moderate",codeExample:"for c in palette: make_color_swatch(c)"},{question:"What is Cursor Hover (Mouse-Over) detection in Turtle?",shortAnswer:"Detecting when the mouse enters a button area; achieved in Tkinter by binding `<Enter>` and `<Leave>` events to the canvas.",explanation:"Hover states allow buttons to glow before being clicked.",hint:"What events detect mouse enter and leave states?",level:"advanced",codeExample:"canvas.bind('<Enter>', on_hover)"},{question:"How do you calculate distance from click coordinate `(x, y)` to an object `(ox, oy)`?",shortAnswer:"`dist = math.hypot(x - ox, y - oy)`.",explanation:"Euclidean distance formula checks proximity to target objects.",hint:"What formula calculates distance from click to target?",level:"basic",codeExample:"dist = math.hypot(x - target_x, y - target_y)"},{question:"How do you prevent rapid clicking from spamming sound effects or weapon fire?",shortAnswer:"Implement a cooldown timestamp: `if time.time() < cooldown_end: return; cooldown_end = time.time() + 0.25`.",explanation:"Cooldown timers debounce rapid clicks.",hint:"How do cooldown timers prevent click spamming?",level:"moderate",codeExample:"if now < next_click_time: return"},{question:"What is Context Menu invocation using Right Click (`btn=3`)?",shortAnswer:"Opening an options or actions menu at mouse click `(x, y)` coordinates upon right-clicking.",explanation:"Right click standardly summons context-sensitive command menus.",hint:"What menu is standardly summoned by Right Click (btn=3)?",level:"basic",codeExample:"screen.onclick(open_context_menu, 3)"},{question:"How do you build an interactive Chess or Checkers board in Turtle?",shortAnswer:"Draw the grid; calculate clicked square `(col, row) = (x // tile_size, y // tile_size)` inside `screen.onclick`.",explanation:"Mathematical grid cell division maps continuous click coordinates to discrete board matrix indices.",hint:"How do you convert continuous click coordinates to discrete grid square columns and rows?",level:"moderate",codeExample:"col = int((x + 200) // 50); row = int((y + 200) // 50)"},{question:"Why is `turtle.onclick()` superior to calculating bounding boxes manually for circular sprites?",shortAnswer:"`turtle.onclick()` handles polygon hit-testing and transformation matrices automatically via Tkinter's native C implementation.",explanation:"Native hit-testing is faster and requires fewer lines of boilerplate code.",hint:"Why prefer turtle.onclick over manual bounding box math?",level:"basic",codeExample:"# Native Tkinter hit-testing"},{question:"How do you create an interactive soundboard where clicking instruments plays audio?",shortAnswer:"Create clickable instrument turtles; invoke audio playback libraries (`playsound` or `pygame.mixer`) inside their `onclick` callbacks.",explanation:"Binding audio playback to sprite clicks creates interactive soundboards.",hint:"How are audio soundboards constructed in Turtle?",level:"moderate",codeExample:"piano_t.onclick(lambda x,y: play_note('C4'))"},{question:"What is the 3-step Golden Rule for Mouse Click Handling in Python Turtle?",shortAnswer:"1. Define callback receiving `(x, y)` | 2. Choose `screen.onclick` (canvas) vs `turtle.onclick` (sprite) | 3. Start `screen.mainloop()`.",explanation:"This 3-step blueprint guarantees clean, intuitive mouse interaction architecture.",hint:"What 3 steps build interactive mouse-driven software in Turtle?",level:"basic",codeExample:"# 1. def click(x,y) → 2. bind screen/turtle.onclick → 3. mainloop()"},{question:"How does mouse click handling prepare students for modern web and mobile apps?",shortAnswer:"Because `screen.onclick(x, y)` directly translates to JavaScript `addEventListener('click', e => ...)` and React `onClick={(e) => ...}`.",explanation:"Mouse event architectures are universal across desktop and web applications.",hint:"How do Turtle click handlers map to web JavaScript and React?",level:"basic",codeExample:"# Direct mapping to React onClick and DOM event listeners"},{question:"Why is point-and-click UI design critical for modern software usability?",shortAnswer:"Because graphical click interfaces allow users of any age to navigate and control complex systems intuitively without memorizing text commands.",explanation:"Direct visual manipulation is the cornerstone of modern user interface design.",hint:"Why is intuitive point-and-click interaction essential in software design?",level:"basic",codeExample:"# Direct visual manipulation UI foundations"}],$=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 3 - Mouse click event handling: screen.onclick() and turtle.onclick()\r
File: screen_vs_turtle_onclick_mechanics.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Direct comparison between two mouse click targets:\r
1. \`screen.onclick(fun)\`: Fires when user clicks ANYWHERE on the global canvas background.\r
   Callback receives \`(x, y)\` canvas coordinates.\r
2. \`turtle.onclick(fun)\`: Fires ONLY when the user clicks directly on that specific Turtle's shape/sprite!\r
   Callback receives \`(x, y)\` relative to turtle.\r
"""\r
\r
import turtle\r
import random\r
\r
def run_onclick_comparison():\r
    screen = turtle.Screen()\r
    screen.title("Screen vs Turtle onclick Mechanics - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    # 1. Global Canvas Stamp Turtle\r
    brush_t = turtle.Turtle()\r
    brush_t.hideturtle()\r
    brush_t.speed(0)\r
\r
    # 2. Interactive Target Turtle (Sprite Click Target)\r
    target_t = turtle.Turtle()\r
    target_t.shape("circle")\r
    target_t.shapesize(3, 3)\r
    target_t.color("#f43f5e", "#fbbf24")\r
    target_t.penup()\r
    target_t.goto(0, 50)\r
\r
    # Instructions\r
    info_t = turtle.Turtle(); info_t.hideturtle()\r
    info_t.penup(); info_t.goto(0, 200); info_t.pendown()\r
    info_t.color("#38bdf8")\r
    info_t.write("Click Background: Stamp Star  |  Click Target Turtle: Spin & Relocate", align="center", font=("Arial", 11, "bold"))\r
\r
    # Handler 1: Screen Click Callback (Fires on canvas background)\r
    def on_screen_clicked(x, y):\r
        brush_t.penup(); brush_t.goto(x, y); brush_t.pendown()\r
        brush_t.color("#38bdf8", "#0284c7"); brush_t.begin_fill()\r
        for _ in range(5): brush_t.forward(15); brush_t.right(144)\r
        brush_t.end_fill()\r
\r
    # Handler 2: Turtle Click Callback (Fires ONLY when clicking the target turtle)\r
    def on_target_clicked(x, y):\r
        # Animate Spin & Relocate\r
        for _ in range(12):\r
            target_t.right(30)\r
        nx = random.randint(-250, 250)\r
        ny = random.randint(-150, 150)\r
        target_t.goto(nx, ny)\r
\r
    # Bind Events\r
    screen.onclick(on_screen_clicked)\r
    target_t.onclick(on_target_clicked)\r
\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_onclick_comparison()\r
`,V=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 3 - Mouse click event handling: screen.onclick() and turtle.onclick()\r
File: multi_button_mouse_dispatcher.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Multi-Button Mouse Event Dispatching:\r
- Left Click (btn=1): Stamps a vibrant circle\r
- Middle Click / Scroll Wheel (btn=2): Clears canvas\r
- Right Click (btn=3): Stamps an emerald square\r
"""\r
\r
import turtle\r
\r
def run_multi_button_demo():\r
    screen = turtle.Screen()\r
    screen.title("Multi-Button Mouse Dispatcher - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    t = turtle.Turtle(); t.hideturtle(); t.speed(0); t.pensize(2)\r
\r
    # Header HUD\r
    t.penup(); t.goto(0, 200); t.pendown()\r
    t.color("#38bdf8")\r
    t.write("LEFT CLICK: Circle  |  RIGHT CLICK: Square  |  MIDDLE CLICK: Clear", align="center", font=("Arial", 11, "bold"))\r
\r
    # Handler 1: Left Click (Button 1)\r
    def on_left_click(x, y):\r
        t.penup(); t.goto(x, y); t.pendown()\r
        t.color("#f43f5e", "#fbbf24"); t.begin_fill(); t.circle(20); t.end_fill()\r
\r
    # Handler 2: Right Click (Button 3)\r
    def on_right_click(x, y):\r
        t.penup(); t.goto(x - 20, y - 20); t.pendown()\r
        t.color("#34d399", "#059669"); t.begin_fill()\r
        for _ in range(4): t.forward(40); t.left(90)\r
        t.end_fill()\r
\r
    # Handler 3: Middle Click (Button 2)\r
    def on_middle_click(x, y):\r
        t.clear()\r
        t.penup(); t.goto(0, 200); t.pendown()\r
        t.color("#38bdf8")\r
        t.write("CANVAS CLEARED · LEFT: Circle | RIGHT: Square | MIDDLE: Clear", align="center", font=("Arial", 11, "bold"))\r
\r
    # Bind Mouse Buttons\r
    screen.onclick(on_left_click, btn=1)\r
    screen.onclick(on_middle_click, btn=2)\r
    screen.onclick(on_right_click, btn=3)\r
\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_multi_button_demo()\r
`,Q=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 3 - Mouse click event handling: screen.onclick() and turtle.onclick()\r
File: interactive_point_and_click_target.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Point-and-Click Shooting Target Mini-Game:\r
- Multiple target turtles wander or jump randomly.\r
- Clicking a target invokes its specific \`turtle.onclick()\` handler, awarding points\r
  and playing a hit animation.\r
"""\r
\r
import turtle\r
import random\r
\r
def run_shooting_gallery():\r
    screen = turtle.Screen()\r
    screen.title("Point-and-Click Target Gallery - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    score_t = turtle.Turtle(); score_t.hideturtle()\r
    state = {"score": 0, "hits": 0}\r
\r
    def update_score_hud():\r
        score_t.clear()\r
        score_t.penup(); score_t.goto(-320, 220); score_t.pendown()\r
        score_t.color("#38bdf8")\r
        score_t.write(f"SCORE: {state['score']} pts  |  TARGETS HIT: {state['hits']}", font=("Arial", 12, "bold"))\r
\r
    # Spawn 3 Target Turtles\r
    targets = []\r
    colors = ["#f43f5e", "#fbbf24", "#34d399"]\r
\r
    for i in range(3):\r
        t = turtle.Turtle()\r
        t.shape("circle")\r
        t.shapesize(2.5, 2.5)\r
        t.color("white", colors[i])\r
        t.penup()\r
        t.goto(-200 + (i * 200), random.randint(-100, 100))\r
\r
        # Define handler for this target\r
        def make_hit_handler(target_turtle):\r
            def on_target_hit(x, y):\r
                state["score"] += 100\r
                state["hits"] += 1\r
                # Jump to new random location\r
                target_turtle.goto(random.randint(-280, 280), random.randint(-160, 160))\r
                update_score_hud()\r
            return on_target_hit\r
\r
        t.onclick(make_hit_handler(t))\r
        targets.append(t)\r
\r
    update_score_hud()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_shooting_gallery()\r
`,X=`================================================================================\r
  TOPIC 3: MOUSE CLICK EVENT HANDLING: SCREEN.ONCLICK() AND TURTLE.ONCLICK()\r
  MODULE: 005_006 - Event Handling & User Interaction\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. SCREEN.ONCLICK VS TURTLE.ONCLICK\r
--------------------------------------------------------------------------------\r
- \`screen.onclick(fun, btn=1)\`:\r
  Global listener. Fires whenever the user clicks anywhere on the canvas background.\r
  Useful for drawing tools, spawning objects, or global UI clicks.\r
\r
- \`turtle.onclick(fun, btn=1)\`:\r
  Object-specific listener. Fires ONLY when the user clicks directly on that\r
  particular Turtle's visible shape polygon.\r
  Useful for buttons, interactive NPCs, targets, and draggable sprites!\r
\r
2. MULTI-BUTTON MOUSE DISPATCHING\r
--------------------------------------------------------------------------------\r
- \`btn=1\`: Left mouse button (primary action / draw)\r
- \`btn=2\`: Middle mouse button / scroll wheel click (auxiliary / clear)\r
- \`btn=3\`: Right mouse button (context menu / alt-fire / secondary action)\r
\r
3. COORDINATE PARAMETERS\r
--------------------------------------------------------------------------------\r
Both \`screen.onclick\` and \`turtle.onclick\` pass the exact \`(x, y)\` canvas coordinates\r
of the click event directly into the bound callback function: \`def on_click(x, y):\`\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,J=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes targetPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); filter: drop-shadow(0 0 10px rgba(244, 63, 94, 0.7)); }
}
`,Z=()=>{const[s,y]=c.useState(0),[l,m]=c.useState(0),[f,d]=c.useState([{id:1,x:70,y:70,color:"#f43f5e",r:16},{id:2,x:160,y:110,color:"#fbbf24",r:16},{id:3,x:250,y:60,color:"#34d399",r:16}]),[h,b]=c.useState([]),[k,n]=c.useState("Click targets or background");c.useEffect(()=>{const a=setInterval(()=>{d(r=>r.map(o=>({...o,x:Math.max(30,Math.min(290,o.x+(Math.random()-.5)*30)),y:Math.max(30,Math.min(140,o.y+(Math.random()-.5)*30))})))},1500);return()=>clearInterval(a)},[]);const t=(a,r)=>{r.stopPropagation(),y(o=>o+100),m(o=>o+1),n(`🎯 TURTLE.ONCLICK: Hit Target #${a}! (+100 pts)`),d(o=>o.map(g=>g.id===a?{...g,x:Math.random()*240+40,y:Math.random()*100+40}:g))},i=a=>{const r=a.currentTarget.getBoundingClientRect(),o=a.clientX-r.left,g=a.clientY-r.top;b(v=>[...v.slice(-6),{x:o,y:g,color:"#38bdf8"}]),n(`✨ SCREEN.ONCLICK: Stamped Star at (${o.toFixed(0)}, ${g.toFixed(0)})`)},p=[{name:"screen.onclick(fun, btn=1)",returnType:"Canvas Background Listener",purpose:"Fires when user clicks anywhere on the canvas background, passing (x, y) coordinates.",usage:"screen.onclick(on_canvas_click, btn=1)"},{name:"turtle.onclick(fun, btn=1)",returnType:"Sprite-Specific Listener",purpose:"Fires ONLY when clicking that specific visible turtle's shape polygon (hit-box).",usage:"target_turtle.onclick(on_hit)"},{name:"Multi-Button Mouse Indices",returnType:"Button Dispatching",purpose:"btn=1 (Left Click), btn=2 (Middle Scroll Wheel Click), btn=3 (Right Click).",usage:`screen.onclick(left_click, 1)
screen.onclick(right_click, 3)`},{name:"e.stopPropagation()",returnType:"Event Isolation",purpose:"Prevents a sprite click from bubbling through to trigger background screen clicks.",usage:"target_turtle.onclick(hit_handler)"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:J}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_006 · Event Handling & Interaction · Topic 3"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent",children:"Mouse Click Handling: screen.onclick() & turtle.onclick()"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Build interactive point-and-click software. Master the critical difference between ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"screen.onclick() (Global Canvas)"})," and ",e.jsx("span",{className:"text-rose-400 font-semibold",children:"turtle.onclick() (Sprite Hit-Testing)"}),", multi-button bindings, and arcade shooting galleries."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎯 turtle.onclick() Sprite Hit-Testing"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🖱️ Left / Middle / Right Click Dispatching"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎮 Point-and-Click Shooting Gallery"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Interactive Point-and-Click Shooting Gallery"]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Click moving targets directly to trigger ",e.jsx("code",{className:"text-rose-400 font-mono",children:"turtle.onclick()"}),", or click the background canvas to trigger ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.onclick()"}),"."]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-cyan-300 font-bold",children:["SCORE: ",s," pts"]}),e.jsxs("span",{className:"px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-emerald-300 font-bold",children:["HITS: ",l]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Shooting Gallery Arena (Click Targets / Background)"}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",onClick:i,className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg cursor-crosshair border border-slate-800",children:[h.map((a,r)=>e.jsx("g",{transform:`translate(${a.x}, ${a.y})`,children:e.jsx("polygon",{points:"0,-8 2,-2 8,-2 3,2 5,8 0,4 -5,8 -3,2 -8,-2 -2,-2",fill:a.color,opacity:"0.8"})},r)),f.map(a=>e.jsxs("g",{transform:`translate(${a.x}, ${a.y})`,onClick:r=>t(a.id,r),className:"cursor-pointer transition-all duration-500 animate-[targetPulse_2s_infinite]",children:[e.jsx("circle",{cx:"0",cy:"0",r:a.r,fill:a.color,stroke:"#ffffff",strokeWidth:"2"}),e.jsx("circle",{cx:"0",cy:"0",r:a.r*.5,fill:"#ffffff"}),e.jsx("circle",{cx:"0",cy:"0",r:a.r*.25,fill:a.color})]},a.id)),e.jsx("text",{x:"160",y:"168",fill:"#64748b",fontSize:"8",textAnchor:"middle",fontFamily:"monospace",children:"CLICK TARGET = turtle.onclick() | CLICK BG = screen.onclick()"})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Mouse Event Dispatch Telemetry"}),e.jsx("span",{className:"font-mono text-xs text-emerald-300",children:"Hit-Testing ACTIVE"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Last Mouse Dispatch Event"}),e.jsx("div",{className:"text-xs font-mono font-bold mt-1 text-cyan-300",children:k})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Screen vs Turtle Click Architecture"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`# 1. Global Canvas Background Clicks
screen.onclick(stamp_star, btn=1)

# 2. Specific Interactive Sprite Clicks
target_turtle.onclick(handle_target_hit)`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Mouse Click Event Core APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method Signature"}),e.jsx("th",{className:"py-3 px-4",children:"Scope"}),e.jsx("th",{className:"py-3 px-4",children:"Event Dispatch Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:p.map((a,r)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:a.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:a.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:a.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:a.usage})]},r))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(u,{fileModule:$,title:"screen_vs_turtle_onclick_mechanics.py",highlightLines:[25,33,40,48,49]}),e.jsx(u,{fileModule:V,title:"multi_button_mouse_dispatcher.py",highlightLines:[19,24,30,36,37,38]}),e.jsx(u,{fileModule:Q,title:"interactive_point_and_click_target.py",highlightLines:[28,35,36,37,43,44]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-rose-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Barrackpore Duck Hunt: Hit-Testing"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mahima developed a retro Duck Hunt shooting gallery in Barrackpore. When flying ducks crossed the screen, she bound ",e.jsx("code",{className:"text-rose-400 font-mono",children:"duck_turtle.onclick()"})," to trigger quacking sound effects, award 200 points, and spawn falling feather animations upon direct hits!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Kolkata Digital Paint Studio"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Susmita in Kolkata constructed a graphic design paint app. By mapping Left Click (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"btn=1"}),") to brush strokes, Right Click (",e.jsx("code",{className:"text-amber-300 font-mono",children:"btn=3"}),") to color pickers, and Middle Click (",e.jsx("code",{className:"text-rose-300 font-mono",children:"btn=2"}),") to clear canvas, she built an intuitive multi-tool painting workstation!"]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Mouse Click Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Attempting to Click Hidden Turtles"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.onclick()"})," on a hidden turtle (",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.hideturtle()"}),") never triggers because Tkinter cannot hit-test invisible polygons."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Defining 0-Argument Click Handlers"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-cyan-300 font-mono",children:"onclick"})," automatically passes ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(x, y)"}),". Defining ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def click():"})," raises a ",e.jsx("code",{className:"text-rose-300 font-mono",children:"TypeError: takes 0 positional arguments but 2 were given"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Small Clickable Hit-Boxes"}),e.jsxs("p",{className:"text-slate-400",children:["Default 20px turtles are frustratingly tiny to click on high-DPI screens. Always scale interactive button shapes using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"t.shapesize(2.5, 5)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Confusing Mouse Button Indices"}),e.jsxs("p",{className:"text-slate-400",children:["Setting ",e.jsx("code",{className:"text-rose-300 font-mono",children:"btn=2"})," expecting right click fails because 2 is the middle scroll wheel. Right click is strictly ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"btn=3"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know the difference between `screen.onclick` (canvas) and `turtle.onclick` (sprite)","I understand that `onclick` callbacks automatically receive `(x, y)` coordinates","I know the mouse button indices: `btn=1` (Left), `btn=2` (Middle), `btn=3` (Right)","I ensure turtles are visible (`t.isvisible()`) before attaching `turtle.onclick()`","I scale button hit boxes using `t.shapesize()` for comfortable clicking","I can build point-and-click target shooting games and interactive digital paint tools"].map((a,r)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:a})]},r))})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(w,{title:"Mouse Click Handling FAQs",questions:Y})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:X,title:"Topic 3: Mouse Click Handling Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic3_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(j,{note:"When we teach point-and-click mechanics at Coder & AccoTax in Barrackpore and Kolkata, students love building interactive target games and digital artboards. Always remember: screen.onclick is for the world; turtle.onclick is for the actors in that world. Combine both, and you have the complete toolkit for rich interactive software!"})})]})]})},he=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})),ee=[{question:"What is `turtle.ondrag()` used for in Python graphics?",shortAnswer:"Binding a callback function that executes continuously while the user clicks and drags a specific turtle across the screen.",explanation:"Allows building freehand painting pens, draggable sliders, and movable puzzle sprites.",hint:"What method listens to mouse drag interactions on a turtle?",level:"basic",codeExample:"t.ondrag(t.goto)"},{question:"Why should `t.ondrag(None)` be called at the start of a drag callback function?",shortAnswer:"To temporarily unbind the event and prevent rapid mouse movements from overwhelming the Tkinter event queue with hundreds of queued moves.",explanation:"The unbind-rebind pattern prevents sluggish drag lag and UI freezing.",hint:"How do you prevent event queue flooding during high-speed dragging?",level:"moderate",codeExample:`def on_drag(x, y):
    t.ondrag(None)
    t.goto(x, y)
    t.ondrag(on_drag)`},{question:"What coordinates are passed into the `ondrag` callback function?",shortAnswer:"Two float values representing the current `(x, y)` Cartesian coordinates of the mouse cursor.",explanation:"Turtle passes the real-time mouse position directly to the drag callback.",hint:"What parameters are supplied to an ondrag callback?",level:"basic",codeExample:`def handle_drag(x, y):
    t.goto(x, y)`},{question:"How do you create a 1D horizontal slider using `ondrag()`?",shortAnswer:"Clamp the `x` coordinate between minimum and maximum bounds and lock the `y` coordinate to zero: `t.goto(max(min_x, min(max_x, x)), 0)`.",explanation:"Locking the unused axis creates clean linear 1D slider widgets.",hint:"How do you constrain a draggable turtle to a horizontal line?",level:"moderate",codeExample:`clamped_x = max(-100, min(100, x))
t.goto(clamped_x, 0)`},{question:"What is Snap-to-Grid snapping in puzzle games and level editors?",shortAnswer:"Rounding the dropped coordinate to the nearest grid increment: `snap_x = round(x / grid_size) * grid_size`.",explanation:"Grid snapping aligns objects neatly into discrete board slots.",hint:"What formula snaps continuous coordinates to grid multiples?",level:"basic",codeExample:`snap_x = round(x / 50) * 50
snap_y = round(y / 50) * 50`},{question:"What does `turtle.onrelease()` do in drag-and-drop mechanics?",shortAnswer:"Fires a callback when the user releases the mouse button after dragging, ideal for snapping puzzle pieces into place.",explanation:"Complements `ondrag` by handling drop validation and placement.",hint:"What method detects when a dragged turtle is released?",level:"basic",codeExample:"t.onrelease(snap_to_target)"},{question:"How do you implement freehand brush size adjustments in a drawing app?",shortAnswer:"Bind `+` and `-` keys to increment/decrement `t.pensize(size)`.",explanation:"Dynamic pen size adjustments allow fine sketching and broad shading.",hint:"What method alters line thickness during freehand drawing?",level:"basic",codeExample:"def thicker(): t.pensize(t.pensize() + 2)"},{question:"Why should `t.speed(0)` be set for drawing pen turtles?",shortAnswer:"To eliminate turn and walk animation pauses, ensuring the pen follows the mouse cursor instantaneously without lag.",explanation:"`speed(0)` delivers zero-latency cursor tracking.",hint:"Why is speed(0) essential for freehand drawing pens?",level:"basic",codeExample:"pen.speed(0)"},{question:"What is Bezier Curve Smoothing in digital whiteboard software?",shortAnswer:"Interpolating raw mouse drag points with quadratic or cubic Bezier curves to eliminate jagged corner artifacts.",explanation:"Vector curve smoothing creates polished calligraphy strokes.",hint:"What mathematical technique transforms jagged mouse paths into smooth curves?",level:"advanced",codeExample:"# Bezier stroke smoothing algorithm"},{question:"How do you create an interactive color palette for a whiteboard app?",shortAnswer:"Bind number keys `1`-`5` or create clickable color swatch turtles that call `pen.color(chosen_color)`.",explanation:"Palette switching provides dynamic color selection.",hint:"How are brush colors switched dynamically in painting apps?",level:"basic",codeExample:"screen.onkeypress(lambda: pen.color('red'), '1')"},{question:"What is Bounding Box Clamping during sprite dragging?",shortAnswer:"Restricting dragged sprite coordinates so they cannot escape the visible screen arena: `x = max(min_x, min(max_x, x))`.",explanation:"Prevents users from accidentally dragging pieces offscreen.",hint:"What technique prevents dragging objects off the screen?",level:"basic",codeExample:"x = max(-300, min(300, x))"},{question:"How do you implement an Eraser Tool in a Turtle whiteboard?",shortAnswer:"Set the pen color to the background color (`pen.color(bg_color)`) and increase `pen.pensize(20)`.",explanation:"Drawing with background color functions as a digital eraser.",hint:"How is an eraser implemented in canvas drawing apps?",level:"basic",codeExample:"def set_eraser(): pen.color(bg_color); pen.pensize(20)"},{question:"What is Drag Threshold / Deadzone in UI controls?",shortAnswer:"Requiring the mouse to move at least 3 to 5 pixels before interpreting a mouse press as a drag rather than a static click.",explanation:"Deadzone thresholds prevent accidental micro-drags when clicking buttons.",hint:"What mechanism distinguishes intentional drags from static clicks?",level:"advanced",codeExample:"if math.hypot(dx, dy) > 5: start_dragging()"},{question:"How do you build a multi-piece jigsaw puzzle in Python Turtle?",shortAnswer:"Create 4-9 separate turtle shapes, attach `ondrag` and `onrelease` to each, checking if each piece is dropped near its target slot.",explanation:"Independent draggable turtles represent separate movable puzzle pieces.",hint:"How are multi-piece puzzle games constructed?",level:"moderate",codeExample:"for piece in pieces: piece.ondrag(drag); piece.onrelease(check_slot)"},{question:"What is Rubber-banding in box-selection tools?",shortAnswer:"Drawing an interactive expanding dashed rectangle from initial click `(x0, y0)` to current drag `(x1, y1)` to select multiple objects.",explanation:"Standard multi-item selection technique in desktop operating systems.",hint:"What is the term for rectangular drag-selection boxes?",level:"advanced",codeExample:"# Rubber-band box selection rectangle"},{question:"Why should `pen.penup()` be used when jumping the pen cursor without drawing?",shortAnswer:"To prevent unwanted stray connector lines between separate drawing strokes.",explanation:"`penup()` lifts the virtual pen off the digital paper.",hint:"How do you reposition the brush without drawing lines?",level:"basic",codeExample:"pen.penup(); pen.goto(new_x, new_y); pen.pendown()"},{question:"How do you calculate the percentage value `(0% - 100%)` from a slider knob's `x` position?",shortAnswer:"`pct = ((x - min_x) / (max_x - min_x)) * 100`.",explanation:"Linear normalization maps physical pixel ranges to logical 0-100% metrics.",hint:"What formula normalizes slider knob position to a 0-100 percentage?",level:"basic",codeExample:"pct = int(((x + 150) / 300) * 100)"},{question:"How do you export or save a freehand Turtle drawing to an image file?",shortAnswer:"Use `screen.getcanvas().postscript(file='drawing.eps')` or convert with PIL / Ghostscript.",explanation:"Tkinter canvas natively exports vector EPS PostScript files.",hint:"What method exports Turtle canvas graphics to PostScript EPS files?",level:"moderate",codeExample:"screen.getcanvas().postscript(file='art.eps')"},{question:"How do you implement Undo functionality for a freehand drawing canvas?",shortAnswer:"Store stroke coordinates in a list; on Undo keypress, clear canvas and replay all strokes except the last one.",explanation:"Stroke replay buffers implement non-destructive undo and redo stacks.",hint:"How is Undo history implemented for freehand drawings?",level:"advanced",codeExample:"strokes.pop(); redraw_all(strokes)"},{question:"Can multiple sliders (e.g. Red, Green, Blue) coexist on the same screen?",shortAnswer:"Yes, each slider uses its own draggable knob turtle clamped to its respective Y horizontal track.",explanation:"Separate knob turtles allow building complex multi-slider control panels.",hint:"How do multiple RGB sliders coexist on one canvas?",level:"moderate",codeExample:"# r_knob at y=50, g_knob at y=0, b_knob at y=-50"},{question:"What is Delta Drag Tracking (`dx, dy`)?",shortAnswer:"Calculating displacement relative to the previous frame's mouse position (`dx = x - prev_x`) rather than absolute coordinates.",explanation:"Delta tracking simplifies relative movement for complex compound objects.",hint:"What technique computes movement relative to previous mouse positions?",level:"advanced",codeExample:"dx = x - last_x; dy = y - last_y"},{question:"How do you animate dragging with a physics spring / elastic tether?",shortAnswer:"Apply spring force `fx = -k * (pos - mouse_pos)` every tick, accelerating the object smoothly toward the mouse cursor.",explanation:"Spring physics adds satisfying weight and momentum to draggable objects.",hint:"How do spring equations create elastic dragging physics?",level:"expert",codeExample:"ax = -k * (x - target_x) - damping * vx"},{question:"Why does dragging feel sluggish if `screen.tracer(0)` and `screen.update()` are not used properly?",shortAnswer:"Without tracer synchronization, Tkinter animates every microscopic sub-step of the turtle's movement.",explanation:"Double-buffering guarantees immediate, instant visual drag updates.",hint:"Why is tracer management important for smooth dragging?",level:"moderate",codeExample:"screen.tracer(0); # in drag: update(); screen.update()"},{question:"How do you create a draggable circular dial / knob that rotates around a pivot?",shortAnswer:"Compute angle using `theta = math.atan2(y - pivot_y, x - pivot_x)` and rotate the turtle heading to `theta`.",explanation:"Trigonometric arctangent converts mouse drag coordinates to rotational angles.",hint:"What trigonometric function converts drag coordinates to rotation angles?",level:"advanced",codeExample:"angle = math.degrees(math.atan2(y - cy, x - cx))"},{question:"How do you bind different drag behaviors to Left Button vs Right Button?",shortAnswer:"Specify `btn=1` or `btn=3`: `t.ondrag(drag_draw, btn=1)` and `t.ondrag(drag_erase, btn=3)`.",explanation:"Button index arguments support multi-button drag workflows.",hint:"How are multi-button drags configured in ondrag?",level:"moderate",codeExample:"t.ondrag(brush_drag, 1); t.ondrag(erase_drag, 3)"},{question:"What is Card Deck Drag-and-Drop in solitaire or trading card games?",shortAnswer:"Dragging card turtles between tableau stacks, validating target stack rules upon `onrelease`.",explanation:"Drag and drop forms the core interaction model for card and board games.",hint:"What game genre relies on card drag and drop validation?",level:"moderate",codeExample:"card_t.ondrag(drag_card); card_t.onrelease(drop_card)"},{question:"How do you provide visual feedback (like a drop-shadow) while dragging a sprite?",shortAnswer:"Scale `shapesize(1.15)` and draw a faint grey shadow polygon slightly offset beneath the dragged sprite.",explanation:"Visual elevation cues simulate picking up a physical card or tile.",hint:"How do drop shadows and scaling simulate physical elevation during drags?",level:"moderate",codeExample:"t.shapesize(2.8, 2.8)  # Elevate on drag"},{question:"What is the 3-step Golden Rule for Drag-and-Drop Interactions in Python Turtle?",shortAnswer:"1. Bind `t.ondrag(drag_fn)` with the unbind-rebind pattern | 2. Apply spatial bounds / clamping | 3. Bind `t.onrelease(drop_fn)` for snap alignment.",explanation:"This 3-step blueprint guarantees rock-solid, glitch-free dragging and snapping.",hint:"What 3 steps build robust drag and drop interactions in Turtle?",level:"basic",codeExample:"# 1. ondrag + unbind → 2. clamp bounds → 3. onrelease snap"},{question:"How does learning `ondrag()` prepare students for modern frontend and mobile development?",shortAnswer:"Because touch gestures (drag, swipe, pan), HTML5 Drag-and-Drop API, and React Native PanResponder use identical spatial event concepts.",explanation:"Drag-and-drop mechanics are foundational across all modern GUI and mobile platforms.",hint:"How does ondrag connect to HTML5 Drag-and-Drop and React Native gestures?",level:"basic",codeExample:"# Direct mapping to HTML5 Drag-and-Drop and mobile touch gestures"},{question:"Why are custom interactive widgets (sliders, knobs, color pickers) better than OS default widgets in game development?",shortAnswer:"Because custom graphical widgets can be fully styled with theme graphics, custom fonts, animations, and sound effects matching the game's aesthetic.",explanation:"Custom game UI widgets maintain visual immersion compared to standard OS grey dialogs.",hint:"Why do game developers build custom canvas sliders rather than default OS controls?",level:"basic",codeExample:"# Immersive themed custom GUI widgets"}],ne=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 4 - Mouse drag events with ondrag() for freehand drawing\r
File: freehand_drawing_canvas_ondrag.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Freehand Digital Whiteboard using \`turtle.ondrag(fun)\`:\r
- Drags pen cursor following mouse coordinates in real time.\r
- Color switching palette via number keys.\r
- Clear canvas on spacebar.\r
"""\r
\r
import turtle\r
\r
def run_freehand_canvas():\r
    screen = turtle.Screen()\r
    screen.title("Freehand Digital Whiteboard - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    # Drawing Pen Turtle\r
    pen = turtle.Turtle()\r
    pen.shape("circle")\r
    pen.shapesize(0.8, 0.8)\r
    pen.color("#38bdf8")\r
    pen.pensize(4)\r
    pen.speed(0)\r
\r
    # Palette\r
    colors = {"1": "#38bdf8", "2": "#34d399", "3": "#fbbf24", "4": "#f43f5e", "5": "#a855f7"}\r
\r
    def set_color(c):\r
        pen.color(c)\r
        pen.pencolor(c)\r
\r
    def on_drag(x, y):\r
        # Continuous mouse dragging callback\r
        pen.ondrag(None)  # Temporarily disable to prevent event queue buildup\r
        pen.goto(x, y)\r
        pen.ondrag(on_drag)\r
\r
    def on_space():\r
        pen.clear()\r
\r
    # Bind Drag Callback\r
    pen.ondrag(on_drag)\r
\r
    # Bind Keyboard Palette\r
    for k, col in colors.items():\r
        screen.onkeypress(lambda c=col: set_color(c), k)\r
    screen.onkeypress(on_space, "space")\r
\r
    screen.listen()\r
\r
    # HUD\r
    hud = turtle.Turtle(); hud.hideturtle()\r
    hud.penup(); hud.goto(0, 220); hud.pendown()\r
    hud.color("#94a3b8")\r
    hud.write("DRAG MOUSE: Draw  |  KEYS [1-5]: Colors  |  SPACE: Clear", align="center", font=("Arial", 11, "bold"))\r
\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_freehand_canvas()\r
`,te=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 4 - Mouse drag events with ondrag() for freehand drawing\r
File: drag_and_drop_puzzle_piece.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Drag-and-Drop Puzzle Piece with Snap-to-Grid Mechanics:\r
- Drag pieces smoothly across the screen.\r
- On mouse release, snap position to the nearest 50px grid cell.\r
"""\r
\r
import turtle\r
\r
def run_puzzle_game():\r
    screen = turtle.Screen()\r
    screen.title("Drag and Drop Snap-to-Grid Puzzle - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    # 1. Draw Target Grid Slots\r
    grid_t = turtle.Turtle(); grid_t.hideturtle(); grid_t.speed(0)\r
    for gx in [-100, 0, 100]:\r
        for gy in [-50, 50]:\r
            grid_t.penup(); grid_t.goto(gx - 25, gy - 25); grid_t.pendown()\r
            grid_t.color("#334155"); grid_t.pensize(2)\r
            for _ in range(4): grid_t.forward(50); grid_t.left(90)\r
\r
    # 2. Create Draggable Puzzle Block\r
    block = turtle.Turtle()\r
    block.shape("square")\r
    block.shapesize(2.5, 2.5)\r
    block.color("#38bdf8", "#0284c7")\r
    block.penup()\r
    block.goto(-220, -120)\r
\r
    def on_drag_block(x, y):\r
        block.ondrag(None)\r
        block.goto(x, y)\r
        block.ondrag(on_drag_block)\r
\r
    def on_release_block(x, y):\r
        # Snap to nearest 50px grid point\r
        snap_x = round(x / 50.0) * 50\r
        snap_y = round(y / 50.0) * 50\r
        block.goto(snap_x, snap_y)\r
\r
    block.ondrag(on_drag_block)\r
    block.onrelease(on_release_block)\r
\r
    # HUD\r
    hud = turtle.Turtle(); hud.hideturtle()\r
    hud.penup(); hud.goto(0, 210); hud.pendown()\r
    hud.color("#34d399")\r
    hud.write("DRAG THE BLUE BLOCK INTO ANY GRID SLOT (AUTO-SNAPS)", align="center", font=("Arial", 11, "bold"))\r
\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_puzzle_game()\r
`,se=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 4 - Mouse drag events with ondrag() for freehand drawing\r
File: interactive_draggable_slider_ui.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Custom Draggable GUI Slider Widget:\r
- Constrains horizontal dragging between -150 and +150 px.\r
- Maps slider knob position to a 0% - 100% value readout.\r
"""\r
\r
import turtle\r
\r
def run_slider_widget():\r
    screen = turtle.Screen()\r
    screen.title("Draggable GUI Slider Widget - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    # 1. Slider Track Background\r
    track_t = turtle.Turtle(); track_t.hideturtle(); track_t.speed(0)\r
    track_t.penup(); track_t.goto(-150, 0); track_t.pendown()\r
    track_t.color("#334155"); track_t.pensize(8); track_t.forward(300)\r
\r
    # 2. Draggable Knob Turtle\r
    knob = turtle.Turtle()\r
    knob.shape("circle")\r
    knob.shapesize(1.6, 1.6)\r
    knob.color("white", "#38bdf8")\r
    knob.penup()\r
    knob.goto(0, 0)\r
\r
    # 3. Readout Display Turtle\r
    readout_t = turtle.Turtle(); readout_t.hideturtle(); readout_t.speed(0)\r
\r
    def update_readout(knob_x):\r
        # Map [-150, 150] -> [0%, 100%]\r
        pct = int(((knob_x + 150) / 300.0) * 100)\r
        readout_t.clear()\r
        readout_t.penup(); readout_t.goto(0, 80); readout_t.pendown()\r
        readout_t.color("#34d399")\r
        readout_t.write(f"VOLUME LEVEL: {pct}%", align="center", font=("Arial", 16, "bold"))\r
\r
    def on_drag_knob(x, y):\r
        knob.ondrag(None)\r
        # Constrain X to slider bounds [-150, 150] and lock Y = 0\r
        clamped_x = max(-150, min(150, x))\r
        knob.goto(clamped_x, 0)\r
        update_readout(clamped_x)\r
        knob.ondrag(on_drag_knob)\r
\r
    knob.ondrag(on_drag_knob)\r
    update_readout(0)\r
\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_slider_widget()\r
`,re=`================================================================================\r
  TOPIC 4: MOUSE DRAG EVENTS WITH ONDRAG() FOR FREEHAND DRAWING\r
  MODULE: 005_006 - Event Handling & User Interaction\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS TURTLE.ONDRAG()?\r
--------------------------------------------------------------------------------\r
\`turtle.ondrag(fun, btn=1)\` binds a callback function that executes continuously\r
as the user clicks and drags that specific turtle across the canvas.\r
The callback automatically receives the mouse's current \`(x, y)\` Cartesian coordinates.\r
\r
2. PREVENTING EVENT QUEUE BUILDUP (THE UNBIND-REBIND PATTERN)\r
--------------------------------------------------------------------------------\r
Moving a turtle takes several milliseconds. If the user drags rapidly, thousands of\r
drag events flood the queue, causing lag.\r
Best Practice Pattern:\r
\`\`\`python\r
def on_drag(x, y):\r
    t.ondrag(None)      # Temporarily pause drag events\r
    t.goto(x, y)        # Perform move\r
    t.ondrag(on_drag)   # Re-enable drag events\r
\`\`\`\r
\r
3. DRAG CONSTRAINTS & GRID SNAPPING\r
--------------------------------------------------------------------------------\r
- 1D Axis Sliders: Clamp \`x\` between \`[min_x, max_x]\` and lock \`y = 0\`.\r
- Snap to Grid: \`snap_x = round(x / grid_size) * grid_size\`.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,ae=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes glowKnob {
  0%, 100% { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.4)); }
  50% { filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.9)); }
}
`,oe=()=>{const[s,y]=c.useState(65),[l,m]=c.useState("#38bdf8"),[f,d]=c.useState([]),[h,b]=c.useState(!1),k=["#38bdf8","#34d399","#fbbf24","#f43f5e","#a855f7"],n=r=>{b(!0);const o=r.currentTarget.getBoundingClientRect(),g=r.clientX-o.left,v=r.clientY-o.top;d(x=>[...x,[{x:g,y:v,color:l}]])},t=r=>{if(!h)return;const o=r.currentTarget.getBoundingClientRect(),g=r.clientX-o.left,v=r.clientY-o.top;d(x=>{if(x.length===0)return x;const N=[...x[x.length-1],{x:g,y:v,color:l}];return[...x.slice(0,-1),N]})},i=()=>{b(!1)},p=()=>{d([])},a=[{name:"turtle.ondrag(fun, btn=1)",returnType:"Mouse Drag Listener",purpose:"Binds callback `fun(x, y)` executing continuously while dragging that specific turtle sprite.",usage:"pen.ondrag(on_drag)"},{name:"turtle.onrelease(fun, btn=1)",returnType:"Drag Release Listener",purpose:"Fires callback when mouse button is released after dragging, ideal for snap-to-grid logic.",usage:"block.onrelease(snap_to_grid)"},{name:"Unbind-Rebind Pattern",returnType:"Queue Overflow Prevention",purpose:"Calls `ondrag(None)` → moves turtle → re-enables `ondrag(handler)` to prevent lag.",usage:`t.ondrag(None)
t.goto(x, y)
t.ondrag(on_drag)`},{name:"1D Axis Clamping",returnType:"Widget Constraint Math",purpose:"Locks orthogonal axis and clamps X between `[min_x, max_x]` for GUI sliders.",usage:"clamped_x = max(-150, min(150, x))"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:ae}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_006 · Event Handling & Interaction · Topic 4"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-400 via-cyan-300 to-sky-400 bg-clip-text text-transparent",children:"Mouse Drag Events: turtle.ondrag() & Freehand Drawing"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Build interactive whiteboards and drag-and-drop mechanics. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"turtle.ondrag()"}),", the ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"Unbind-Rebind Performance Pattern"}),", ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Snap-to-Grid Puzzles"}),", and ",e.jsx("span",{className:"text-purple-400 font-semibold",children:"Custom GUI Sliders"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎨 Freehand Digital Whiteboard"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🧩 Drag-and-Drop Grid Snapping"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎚️ 1D Clamped GUI Slider Widget"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Interactive Whiteboard & Custom Slider Studio"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Click and drag on the canvas to draw freehand strokes, choose palette colors, or adjust the live GUI slider widget below."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"flex items-center gap-1.5 p-1 bg-slate-950 rounded-lg border border-slate-800",children:k.map(r=>e.jsx("button",{onClick:()=>m(r),style:{backgroundColor:r},className:`w-6 h-6 rounded-full cursor-pointer transition transform ${l===r?"scale-110 ring-2 ring-white":"opacity-80 hover:opacity-100"}`},r))}),e.jsx("button",{onClick:p,className:"px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 border border-rose-500/40 transition cursor-pointer",children:"Clear Board"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Freehand Drawing Surface (Click & Drag Mouse)"}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",onMouseDown:n,onMouseMove:t,onMouseUp:i,onMouseLeave:i,className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg cursor-crosshair border border-slate-800 select-none",children:[f.map((r,o)=>{if(r.length===0)return null;const g=r.reduce((v,x,N)=>N===0?`M ${x.x} ${x.y}`:`${v} L ${x.x} ${x.y}`,"");return e.jsx("path",{d:g,stroke:r[0].color,strokeWidth:"3.5",strokeLinecap:"round",strokeLinejoin:"round",fill:"none"},o)}),f.length===0&&e.jsx("text",{x:"160",y:"95",fill:"#475569",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"CLICK & DRAG TO DRAW WITH ondrag()"})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Custom Draggable Slider Widget"}),e.jsxs("span",{className:"font-mono text-xs text-emerald-300 font-bold",children:[s,"% Level"]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col items-center space-y-3",children:[e.jsxs("div",{className:"w-full flex items-center justify-between text-[11px] text-slate-400 font-mono",children:[e.jsx("span",{children:"0% (MIN)"}),e.jsx("span",{className:"text-cyan-300 font-bold",children:"1D CLAMPED TRACK"}),e.jsx("span",{children:"100% (MAX)"})]}),e.jsx("input",{type:"range",min:"0",max:"100",value:s,onChange:r=>y(parseInt(r.target.value)),className:"w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-400",children:["knob_x = ",(s/100*300-150).toFixed(0)," px | status: ONDRAG_CONNECTED"]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Unbind-Rebind Drag Blueprint"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`def on_drag(x, y):
    pen.ondrag(None)  # 1. Unbind (prevent queue flooding)
    pen.goto(x, y)    # 2. Update coordinate
    pen.ondrag(on_drag) # 3. Rebind handler`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Drag & Drop Architectural APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method / Keyword"}),e.jsx("th",{className:"py-3 px-4",children:"Lifecycle Phase"}),e.jsx("th",{className:"py-3 px-4",children:"Spatial Interaction Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:a.map((r,o)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:r.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:r.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:r.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:r.usage})]},o))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(u,{fileModule:ne,title:"freehand_drawing_canvas_ondrag.py",highlightLines:[29,30,31,32,37,40]}),e.jsx(u,{fileModule:te,title:"drag_and_drop_puzzle_piece.py",highlightLines:[32,33,34,38,39,42,43]}),e.jsx(u,{fileModule:se,title:"interactive_draggable_slider_ui.py",highlightLines:[31,32,38,40,41,44]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🧩"})," Barrackpore Jigsaw Puzzle Game"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Abhronila built a 6-piece jigsaw puzzle in Barrackpore. When players dragged puzzle pieces across the screen, she used ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"piece.onrelease()"})," to check if the piece was within 30px of its target slot, snapping it perfectly into place with a chime sound effect!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎚️"})," Kolkata RGB Color Synthesizer"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mahima in Kolkata developed a custom graphics tool with 3 draggable RGB sliders. By mapping each slider knob's ",e.jsx("code",{className:"text-amber-300 font-mono",children:"x"})," coordinate from ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"[-150, 150]"})," to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"[0, 255]"}),", she synthesized live background colors dynamically in real time!"]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Mouse Drag Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Event Queue Overflow (Drag Lag)"}),e.jsxs("p",{className:"text-slate-400",children:["Rapid mouse dragging without the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"t.ondrag(None)"})," unbind pattern queues thousands of moves, making the cursor lag 3 seconds behind the physical mouse."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Forgetting pen.speed(0)"}),e.jsxs("p",{className:"text-slate-400",children:["If the drawing pen turtle has default animation speed, it animates each crawl step slowly, destroying freehand drawing fluidity. Always set ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"speed(0)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Dragging Sliders Off Track"}),e.jsxs("p",{className:"text-slate-400",children:["Failing to lock ",e.jsx("code",{className:"text-amber-300 font-mono",children:"y = 0"})," allows users to drag horizontal slider knobs vertically all over the screen. Always lock the inactive axis."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Dragging Hidden Turtles"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-rose-300 font-mono",children:"ondrag()"})," requires a visible turtle shape to register mouse interaction; hidden turtles cannot be dragged."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know that `turtle.ondrag()` fires continuously while clicking and dragging a turtle","I implement the `t.ondrag(None)` unbind-rebind pattern to eliminate queue lag","I set `pen.speed(0)` for zero-latency freehand brush drawing","I use `round(x / grid_size) * grid_size` to snap draggable puzzle pieces to grids","I clamp 1D slider knobs using `max(min_x, min(max_x, x))` and lock the Y axis","I use `turtle.onrelease()` to detect mouse button releases after dragging"].map((r,o)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:r})]},o))})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(w,{title:"Mouse Drag & ondrag() FAQs",questions:ee})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:re,title:"Topic 4: Mouse Drag Events Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic4_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(j,{note:"Freehand drawing with turtle.ondrag() is one of the most exciting projects for our students at Coder & AccoTax in Barrackpore and Kolkata. Just remember my golden rule: always unbind ondrag before moving the turtle to prevent event queue flooding! With that simple trick, your digital whiteboard will glide as smoothly as silk!"})})]})]})},me=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));export{de as T,pe as a,ue as b,he as c,me as d};
