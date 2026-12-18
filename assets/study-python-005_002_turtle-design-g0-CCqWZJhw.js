import{b as d,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as p,P as h,T as u}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const x=[{question:"What does turtle.penup() do?",shortAnswer:"Lifts the pen off the canvas so movements do not draw lines.",explanation:"When penup() is active, commands like forward() and goto() change the turtle's position without leaving ink on the canvas.",hint:"Think about lifting a pen off a sheet of paper.",level:"basic",codeExample:`t.penup()
t.goto(100, 100)  # No line drawn!
t.pendown()`},{question:"What does turtle.pendown() do?",shortAnswer:"Lowers the pen back onto the canvas so subsequent movements draw lines.",explanation:"pendown() restores the default drawing behavior after a penup() call.",hint:"What is the opposite of penup?",level:"basic",codeExample:`t.pendown()
t.forward(50)  # Draws a 50px line`},{question:"What are the common shorthand aliases for penup() and pendown()?",shortAnswer:"t.up() / t.pu() for penup(), and t.down() / t.pd() for pendown().",explanation:"Python's turtle module provides convenient 2-letter and short method aliases.",hint:"What are the 2-letter abbreviations of pen up and pen down?",level:"basic",codeExample:`t.pu()  # penup
t.pd()  # pendown`},{question:"How do you set the thickness of a drawn line in Turtle?",shortAnswer:"Using turtle.pensize(width) or turtle.width(width).",explanation:"pensize(width) takes a positive integer representing the line width in screen pixels.",hint:"Which method sets the pen size in pixels?",level:"basic",codeExample:`t.pensize(5)  # 5-pixel thick line
t.forward(100)`},{question:"How do you check whether the pen is currently down or up?",shortAnswer:"Using the boolean method turtle.isdown().",explanation:"t.isdown() returns True if the pen is down and drawing, and False if it is lifted.",hint:"What boolean query checks pen state?",level:"moderate",codeExample:`if not t.isdown():
    t.pendown()`},{question:"What is the default pensize when a new Turtle is created?",shortAnswer:"1 pixel.",explanation:"Every new Turtle instance initializes with a default stroke width of 1 pixel.",hint:"What is the thinnest single-pixel stroke?",level:"basic",codeExample:"print(t.pensize())  # 1"},{question:"How do you draw a dashed line with Turtle?",shortAnswer:"By looping forward with pen down, then forward with pen up repeatedly.",explanation:"Alternating between pendown() and penup() inside a loop creates regular dashed patterns.",hint:"How do you create alternating line and blank space?",level:"moderate",codeExample:`for _ in range(10):
    t.pendown()
    t.forward(15)
    t.penup()
    t.forward(10)`},{question:"What happens if you pass a float like 3.5 to pensize()?",shortAnswer:"Turtle accepts floating-point widths and renders anti-aliased strokes accordingly.",explanation:"Tkinter canvas lines can accept floating values, though integer pixels are standard.",hint:"Can line thickness have decimal precision?",level:"moderate",codeExample:"t.pensize(2.5)"},{question:"How do you move the turtle to (x, y) without drawing a transit line?",shortAnswer:"Call penup(), then goto(x, y), then pendown().",explanation:"This 3-step 'island hopping' pattern is the foundational idiom for repositioning turtles.",hint:"What must you do before and after goto(x, y)?",level:"basic",codeExample:`t.penup()
t.goto(-150, 200)
t.pendown()`},{question:"Does penup() affect the turtle.dot() command?",shortAnswer:"No, dot() stamps a circular point at the turtle's location even if the pen is up.",explanation:"turtle.dot(diameter, color) is an instantaneous stamp operation independent of pen trail state.",hint:"Does stamping a dot require dragging the pen?",level:"advanced",codeExample:`t.penup()
t.goto(0, 0)
t.dot(20, 'red')  # Renders successfully!`},{question:"Does penup() affect turtle.write() for rendering text?",shortAnswer:"No, write() renders text on the canvas regardless of whether the pen is up or down.",explanation:"Text rendering is an overlay operation and does not require active pen dragging.",hint:"Can text be printed on screen when pen is up?",level:"moderate",codeExample:`t.penup()
t.write('Hello Jadavpur!', font=('Arial', 14, 'normal'))`},{question:"Can pensize() be called with no arguments to get current width?",shortAnswer:"Yes, `t.pensize()` with no arguments returns the current pen size integer.",explanation:"Like many Turtle methods, pensize() acts as a getter when called without arguments.",hint:"How do you inspect the current line thickness?",level:"moderate",codeExample:"current_width = t.pensize()"},{question:"What error occurs if you pass a negative number or zero to pensize()?",shortAnswer:"Passing non-positive sizes or invalid types can cause visual anomalies or errors.",explanation:"Standard pen thickness should always be positive (>= 1).",hint:"Can physical pens have negative thickness?",level:"moderate",codeExample:"# Always use positive width: t.pensize(4)"},{question:"How can you create a line with gradually increasing thickness (calligraphy effect)?",shortAnswer:"Increase pensize inside a forward loop.",explanation:"Incrementing `t.pensize(i)` by 1 on each step creates a tapering geometric effect.",hint:"How does loop index i change line thickness over time?",level:"moderate",codeExample:`for i in range(1, 20):
    t.pensize(i)
    t.forward(10)`},{question:"What is penstate preservation in modular drawing functions?",shortAnswer:"Recording whether the pen was up/down before drawing and restoring that state on exit.",explanation:"This ensures that calling a helper function like `draw_star()` does not accidentally leave the pen in an unexpected state for the caller.",hint:"How do clean functions clean up after themselves?",level:"expert",codeExample:`was_down = t.isdown()
# do work...
if not was_down: t.penup()`},{question:"How do you draw a dotted line (points instead of dashes)?",shortAnswer:"Lift pen, move forward in steps, and call t.dot() at each step.",explanation:"Using `t.dot(size)` with `t.penup()` creates perfectly round dotted lines.",hint:"What method places a circular dot on canvas?",level:"moderate",codeExample:`t.penup()
for _ in range(15):
    t.dot(6, 'cyan')
    t.forward(20)`},{question:"Does changing pensize() retroactively change lines already drawn?",shortAnswer:"No, pensize() only affects lines drawn after the method call.",explanation:"Canvas drawings are permanent vector line segments. Changing pen attributes applies only forward in time.",hint:"Does changing your physical pen alter drawings already made on paper?",level:"basic",codeExample:`t.pensize(2); t.forward(50)  # 2px
t.pensize(10); t.forward(50) # 10px`},{question:"What is the function of turtle.pen()?",shortAnswer:"It returns or sets a dictionary containing all pen state attributes simultaneously.",explanation:"`t.pen()` manages shown, pendown, pencolor, fillcolor, pensize, speed, and resizemode in a single dictionary.",hint:"Which method returns all pen settings in a single dictionary?",level:"advanced",codeExample:`state = t.pen()
print(state['pensize'], state['pendown'])`},{question:"How can you restore an entire pen state from a dictionary?",shortAnswer:"Pass the saved dictionary to `t.pen(saved_dict)`.",explanation:"Calling `t.pen(old_state)` restores all attributes (color, size, up/down) in one command.",hint:"How do you unpack a saved state back into the pen?",level:"expert",codeExample:`old_state = t.pen()
# modify pen...
t.pen(old_state) # Restored!`},{question:"Why is pen control crucial for drawing coordinate axes (X and Y axes)?",shortAnswer:"To position the turtle at (-X, 0) and (0, -Y) without drawing diagonal lines from the origin.",explanation:"Drawing coordinate systems requires lifting the pen to navigate to the axis extremities cleanly.",hint:"How do you jump to axis start points without leaving marks?",level:"moderate",codeExample:"t.penup(); t.goto(-300, 0); t.pendown(); t.forward(600)"},{question:"What is the difference between `t.pensize(w)` and `t.shapesize(w)`?",shortAnswer:"pensize() alters drawn line thickness; shapesize() scales the turtle cursor icon.",explanation:"pensize modifies drawing ink, while shapesize modifies the visual size of the turtle shape itself.",hint:"One scales the ink, the other scales the cursor.",level:"moderate",codeExample:`t.pensize(5)   # Thick line
t.shapesize(2) # 2x larger turtle icon`},{question:"How do you draw a grid of dots across the entire screen?",shortAnswer:"Use nested loops over X and Y coordinates with penup() and dot().",explanation:"Iterate across x in range(-200, 201, 40) and y in range(-200, 201, 40) with `t.goto(x,y); t.dot(4)`.",hint:"What structure generates a 2D matrix of points?",level:"advanced",codeExample:`t.penup()
for x in range(-200, 201, 50):
    for y in range(-200, 201, 50):
        t.goto(x, y); t.dot(4, 'white')`},{question:"Does turtle.stamp() depend on penup() or pendown()?",shortAnswer:"No, stamp() leaves an impression of the turtle cursor regardless of pen state.",explanation:"Stamp creates a static copy of the turtle shape at its current position and heading.",hint:"Does stamping a rubber stamp require drawing a line?",level:"moderate",codeExample:"t.penup(); t.goto(100, 50); t.stamp()"},{question:"Can multiple Turtle instances have different pensizes simultaneously?",shortAnswer:"Yes, each Turtle instance encapsulates its own independent pen state.",explanation:"Turtle A can have `pensize(2)` and red color while Turtle B has `pensize(8)` and green color.",hint:"Are pen attributes global or object-specific?",level:"basic",codeExample:`t1 = turtle.Turtle(); t1.pensize(2)
t2 = turtle.Turtle(); t2.pensize(8)`},{question:"Why should you lift the pen when generating random scatter plots?",shortAnswer:"To prevent random connecting zigzag lines between discrete data points.",explanation:"Scatter plots represent individual points; drawing lines between them misleads the visualization.",hint:"Do scatter plots connect points with lines?",level:"moderate",codeExample:`t.penup()
for x, y in data_points:
    t.goto(x, y); t.dot(6, 'orange')`},{question:"What is the return type of t.isdown()?",shortAnswer:"Boolean (True or False).",explanation:"t.isdown() returns True if the pen is down, False if it is up.",hint:"Is it a string, number, or boolean?",level:"basic",codeExample:"state = t.isdown()  # True / False"},{question:"How does setting pensize(10) affect sharp polygon corners?",shortAnswer:"It produces rounded/mitered corner joins rendered by the underlying Tkinter engine.",explanation:"Thick lines emphasize the joint geometry between intersecting segments.",hint:"What happens when thick line strokes meet at an angle?",level:"advanced",codeExample:`t.pensize(15)
for _ in range(3): t.forward(100); t.left(120)`},{question:"What is the best practice for resetting pen attributes back to defaults?",shortAnswer:"Call `t.pensize(1)` and `t.pendown()` explicitly, or `t.reset()`.",explanation:"Explicit reset ensures subsequent drawings start with predictable standard attributes.",hint:"How do you ensure clean state across functions?",level:"basic",codeExample:`t.pensize(1)
t.pendown()`},{question:"How do you draw concentric circles with increasing line weights?",shortAnswer:"Loop over increasing radius values while adjusting `t.pensize()` and repositioning with `penup()`.",explanation:"Reposition to `(0, -radius)` with penup(), then draw circle with adjusted pensize.",hint:"How do you center concentric circles without transit lines?",level:"moderate",codeExample:`for r in range(20, 120, 20):
    t.penup(); t.goto(0, -r); t.pendown()
    t.pensize(r // 15); t.circle(r)`},{question:"What is the summary golden rule of pen control?",shortAnswer:"Always lift the pen before moving to a new starting location, and set pensize before drawing strokes.",explanation:"This simple habit eliminates 99% of accidental stray lines in Turtle graphical programming.",hint:"What two actions keep drawings clean and sharp?",level:"basic",codeExample:`# Golden Rule:
# 1. t.penup() → 2. t.goto() → 3. t.pensize() → 4. t.pendown()`}],m=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 0 - Pen Control: penup(), pendown(), and pensize()\r
File: pen_control_basics.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates basic pen state management in Python Turtle:\r
lifting the pen to move without drawing, placing the pen down,\r
and modifying line width dynamically.\r
"""\r
\r
import turtle\r
\r
def demonstrate_pen_control():\r
    # 1. Canvas Setup\r
    screen = turtle.Screen()\r
    screen.title("Pen Control: penup(), pendown() & pensize() - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
    screen.setup(width=700, height=600)\r
\r
    # 2. Artist Setup\r
    t = turtle.Turtle()\r
    t.shape("turtle")\r
    t.color("#38bdf8")\r
    t.speed(3)\r
\r
    # 3. Draw a solid line with pensize 2\r
    t.pensize(2)\r
    t.forward(120)\r
\r
    # 4. Lift pen (penup) and relocate without drawing\r
    print("Pen lifted. Moving to new coordinate without drawing line...")\r
    t.penup()\r
    t.forward(60)\r
\r
    # 5. Place pen down (pendown) and draw thick line\r
    print("Pen placed down. Resuming drawing with pensize 6...")\r
    t.pendown()\r
    t.pensize(6)\r
    t.color("#34d399")\r
    t.forward(120)\r
\r
    # 6. Check pen state using isdown()\r
    print(f"Is pen currently drawing? {t.isdown()}")\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    demonstrate_pen_control()\r
`,g=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 0 - Pen Control: penup(), pendown(), and pensize()\r
File: dotted_dashed_lines.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Shows how to draw patterned dashed and dotted borders using\r
iterative penup() and pendown() cycles.\r
"""\r
\r
import turtle\r
\r
def draw_dashed_border():\r
    screen = turtle.Screen()\r
    screen.title("Dashed and Dotted Geometry - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
\r
    t = turtle.Turtle()\r
    t.speed(0)\r
    t.color("#fbbf24")\r
    t.pensize(3)\r
\r
    # Move to starting corner\r
    t.penup()\r
    t.goto(-200, 200)\r
\r
    # Draw a 400x400 dashed square\r
    for side in range(4):\r
        # 10 dashes of 20px line + 20px gap per side\r
        for dash in range(10):\r
            t.pendown()\r
            t.forward(20)\r
            t.penup()\r
            t.forward(20)\r
        t.right(90)\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_dashed_border()\r
`,f=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 0 - Pen Control: penup(), pendown(), and pensize()\r
File: island_hopping_shapes.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates drawing multiple disconnected geometric shapes across\r
the canvas without leaving connecting transit lines.\r
"""\r
\r
import turtle\r
\r
def draw_polygon(t, x, y, sides, radius, line_color, line_width):\r
    """Helper function to draw a polygon at an absolute coordinate."""\r
    t.penup()\r
    t.goto(x, y)\r
    t.setheading(0)\r
    t.color(line_color)\r
    t.pensize(line_width)\r
    t.pendown()\r
\r
    angle = 360 / sides\r
    for _ in range(sides):\r
        t.forward(radius)\r
        t.left(angle)\r
\r
def draw_island_composition():\r
    screen = turtle.Screen()\r
    screen.title("Multi-Island Geometry - Coder & AccoTax")\r
    screen.bgcolor("#090d16")\r
    screen.setup(width=750, height=600)\r
\r
    t = turtle.Turtle()\r
    t.speed(6)\r
\r
    # 1. Draw Triangle at Top-Left\r
    draw_polygon(t, -200, 100, sides=3, radius=80, line_color="#38bdf8", line_width=4)\r
\r
    # 2. Draw Square at Center\r
    draw_polygon(t, -40, -40, sides=4, radius=80, line_color="#34d399", line_width=3)\r
\r
    # 3. Draw Hexagon at Bottom-Right\r
    draw_polygon(t, 140, -150, sides=6, radius=60, line_color="#f43f5e", line_width=5)\r
\r
    # 4. Stamp center point\r
    t.penup()\r
    t.goto(0, 0)\r
    t.dot(15, "#fbbf24")\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_island_composition()\r
`,w=`================================================================================\r
  TOPIC 0: PEN CONTROL: PENUP(), PENDOWN(), AND PENSIZE()\r
  MODULE: 005_002 - Turtle Design & Aesthetic Customization\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS PEN CONTROL IN TURTLE GRAPHICS?\r
--------------------------------------------------------------------------------\r
By default, whenever a Turtle moves across the screen, it leaves a continuous\r
trail behind it (as if dragging an active pen against paper). Pen control allows\r
programmers to manipulate this drawing behavior dynamically:\r
\r
1. \`t.penup()\` (or \`t.up()\`, \`t.pu()\`):\r
   - Lifts the virtual pen off the canvas.\r
   - Any subsequent movement (\`forward\`, \`goto\`, \`setposition\`) will change\r
     the turtle's coordinates WITHOUT leaving a visible line.\r
\r
2. \`t.pendown()\` (or \`t.down()\`, \`t.pd()\`):\r
   - Lowers the virtual pen back onto the canvas.\r
   - Movement commands will resume drawing lines.\r
\r
3. \`t.pensize(width)\` (or \`t.width(width)\`):\r
   - Sets the line thickness in integer pixels (e.g., \`pensize(5)\` draws a\r
     5-pixel wide stroke).\r
\r
4. \`t.isdown()\`:\r
   - Returns boolean \`True\` if the pen is currently drawing, or \`False\` if lifted.\r
\r
2. CORE USE CASES OF PEN CONTROL\r
--------------------------------------------------------------------------------\r
1. Disconnected Shapes (Island Hopping):\r
   Moving the turtle to separate quadrants of the screen to draw multiple\r
   independent figures without trailing connecting lines.\r
\r
2. Dashed and Dotted Lines:\r
   Iteratively toggling \`pendown()\` (move 20px) and \`penup()\` (move 15px) inside\r
   a loop to create perforated borders and technical gridlines.\r
\r
3. Dynamic Line Width Gradients:\r
   Increasing or decreasing \`pensize(i)\` inside iterative spiraling loops to create\r
   calligraphic or 3D depth illusions.\r
\r
3. GOLDEN RULES FOR CLEAN PEN MANAGEMENT\r
--------------------------------------------------------------------------------\r
- Always pair repositioning with \`penup()\` → \`goto(x, y)\` → \`pendown()\`.\r
- Check \`t.isdown()\` before running nested subroutines if a function requires\r
  restoring the original pen state.\r
- Set \`pensize()\` before starting complex geometric loops for consistent stroke weight.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================\r
`,b=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 15px rgba(56, 189, 248, 0.2); }
  50% { box-shadow: 0 0 25px rgba(56, 189, 248, 0.4); }
}
`,y=()=>{const[t,l]=d.useState("down"),[s,o]=d.useState(4),i=[{name:"turtle.penup() / turtle.up() / turtle.pu()",returnType:"None",purpose:"Lifts the pen off the canvas. Subsequent movements do not draw lines.",usage:"t.penup()"},{name:"turtle.pendown() / turtle.down() / turtle.pd()",returnType:"None",purpose:"Lowers the pen back onto the canvas so movements resume drawing lines.",usage:"t.pendown()"},{name:"turtle.pensize(width) / turtle.width(w)",returnType:"int / None",purpose:"Sets the line drawing thickness in integer pixels (default is 1).",usage:"t.pensize(5)"},{name:"turtle.isdown()",returnType:"bool",purpose:"Returns True if the pen is currently down; False if lifted.",usage:"if not t.isdown(): t.pendown()"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:b}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_002 · Turtle Design & Aesthetic Customization · Topic 0"}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent",children:["Pen Control: ",e.jsx("span",{className:"font-mono",children:"penup()"}),", ",e.jsx("span",{className:"font-mono",children:"pendown()"})," & ",e.jsx("span",{className:"font-mono",children:"pensize()"})]}),e.jsx("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:"Master the art of canvas navigation without stray marks. Learn how to lift the pen for island-hopping, create patterned dashed lines, and dynamically alter stroke widths."}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"✒️ Stroke Thickness"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🦘 Island Hopping (penup)"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"〰️ Dashed & Dotted Patterns"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Interactive Pen Control Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Toggle pen states and adjust stroke width to observe how Turtle renders vector paths."})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{onClick:()=>l(t==="down"?"up":"down"),className:`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${t==="down"?"bg-emerald-500 text-white shadow-lg shadow-emerald-500/25":"bg-rose-500 text-white shadow-lg shadow-rose-500/25"}`,children:e.jsx("span",{children:t==="down"?"🖊️ Pen DOWN (Drawing)":"✋ Pen UP (Lifted)"})}),e.jsxs("div",{className:"flex items-center gap-2 bg-gray-900 px-3 py-1.5 rounded-xl border border-slate-700",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"pensize:"}),e.jsx("input",{type:"range",min:"1",max:"12",value:s,onChange:r=>o(Number(r.target.value)),className:"w-24 accent-sky-400 cursor-pointer"}),e.jsxs("span",{className:"font-mono text-xs text-sky-400 font-bold w-4",children:[s,"px"]})]})]})]}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 700 180",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-3xl h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"680",height:"160",rx:"12",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("line",{x1:"50",y1:"90",x2:"220",y2:"90",stroke:"#38bdf8",strokeWidth:s,strokeLinecap:"round"}),e.jsx("circle",{cx:"50",cy:"90",r:"5",fill:"#38bdf8"}),e.jsx("text",{x:"135",y:"65",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"1. pendown()"}),e.jsxs("text",{x:"135",y:"125",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:["Solid Line (pensize=",s,")"]}),e.jsx("line",{x1:"230",y1:"90",x2:"380",y2:"90",stroke:"#64748b",strokeWidth:"1.5",strokeDasharray:"4,4"}),e.jsx("text",{x:"305",y:"65",fill:"#f43f5e",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"2. penup()"}),e.jsx("text",{x:"305",y:"125",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Clean Gap (No Ink!)"}),e.jsx("line",{x1:"390",y1:"90",x2:"560",y2:"90",stroke:t==="down"?"#34d399":"#475569",strokeWidth:t==="down"?s:1,strokeDasharray:t==="down"?"none":"2,2",strokeLinecap:"round"}),e.jsx("circle",{cx:"560",cy:"90",r:"6",fill:t==="down"?"#34d399":"#94a3b8"}),e.jsxs("text",{x:"475",y:"65",fill:t==="down"?"#34d399":"#94a3b8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:["3. ",t==="down"?"Drawing Resumed":"Pen is Lifted"]}),e.jsx("text",{x:"475",y:"125",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:t==="down"?"Active Canvas Ink":"Invisible Transit"}),e.jsx("g",{transform:`translate(${t==="down"?560:380}, 90)`,children:e.jsx("polygon",{points:"0,-10 15,0 0,10 4,0",fill:"#fbbf24"})})]})})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Pen Control Method Prototypes & Syntax"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method Name & Aliases"}),e.jsx("th",{className:"py-3 px-4",children:"Return"}),e.jsx("th",{className:"py-3 px-4",children:"Functionality"}),e.jsx("th",{className:"py-3 px-4",children:"Code Pattern"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:i.map((r,n)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-sky-300 font-bold text-xs",children:r.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-emerald-400 text-xs",children:r.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:r.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:r.usage})]},n))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Practical Python Scripts for Pen Control"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(a,{fileModule:m,title:"pen_control_basics.py",highlightLines:[14,21,28,33]}),e.jsx(a,{fileModule:g,title:"dotted_dashed_lines.py",highlightLines:[14,21,23,25]}),e.jsx(a,{fileModule:f,title:"island_hopping_shapes.py",highlightLines:[12,17,27,30,33]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-sky-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Jadavpur University: Coordinate Grid Plotter"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Student Mamata plots disconnected data points across 4 quadrants. By calling ",e.jsx("code",{className:"text-sky-300",children:"penup()"})," before jumping to each coordinate, she renders a clean Cartesian grid without unwanted diagonal lines connecting the origin to each point."]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🚂"})," Barrackpore Station: Railway Track Pattern"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu uses alternating ",e.jsx("code",{className:"text-emerald-300",children:"pendown()"})," and ",e.jsx("code",{className:"text-emerald-300",children:"penup()"})," cycles inside a loop to draw railway sleeper ties and dashed road lanes across a 500-pixel street scene."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Pen Control Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Forgetting to Lower the Pen"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-amber-300",children:"penup()"})," and forgetting ",e.jsx("code",{className:"text-emerald-300",children:"pendown()"})," results in the turtle moving invisibly without drawing any shapes."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Forgetting to Lift Before goto()"}),e.jsx("p",{className:"text-slate-400",children:"Moving to a new starting point while the pen is down leaves an ugly diagonal line directly through your artwork."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Passing 0 or Negative pensize"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-rose-300",children:"pensize(0)"})," causes inconsistent rendering across platforms. Always use positive integers ",e.jsx("code",{className:"text-emerald-300",children:"pensize(1)"})," or higher."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Global Pen State Side-Effects"}),e.jsx("p",{className:"text-slate-400",children:"Modifying pensize inside a helper function without resetting it causes subsequent drawings to inherit thick strokes unintentionally."})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-emerald-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know how to lift the pen using penup() to reposition without drawing","I can lower the pen using pendown() to resume drawing lines","I can change line thickness dynamically using pensize(pixels)","I understand how to create dashed borders by alternating penup and pendown","I can check active pen drawing state using the isdown() query","I always lift the pen before using goto() to start a new disconnected shape"].map((r,n)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:r})]},n))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," Why architectural blueprints and CAD tools separate geometry into discrete stroke weights (fine gridlines vs bold outer walls)."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How ",e.jsx("code",{className:"text-sky-300",children:"t.dot()"})," stamps perfect circular points even when the pen is lifted with ",e.jsx("code",{className:"text-sky-300",children:"t.penup()"}),"."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Increase ",e.jsx("code",{className:"text-amber-300",children:"pensize(i)"})," inside a spiral loop to create calligraphic 3D depth effects."]})]}),e.jsxs("div",{className:"bg-purple-900/20 rounded-2xl p-5 border border-purple-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-purple-300",children:"🚀 Expert Mindset"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In professional computer graphics and SVG rendering, path commands are divided into ",e.jsx("strong",{children:"MoveTo (M)"})," and ",e.jsx("strong",{children:"LineTo (L)"})," instructions. In Turtle, ",e.jsx("code",{className:"text-purple-300",children:"penup() + goto()"})," represents MoveTo, while ",e.jsx("code",{className:"text-purple-300",children:"pendown() + forward()"})," represents LineTo. Mastering this distinction unlocks the mental model for 2D vector engines."]})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(p,{title:"Pen Control & pensize() FAQs",questions:x})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(h,{content:w,title:"Topic 0: Pen Control Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic0_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(u,{note:"When teaching graphics in Barrackpore and Kolkata, I always emphasize that pen control is what separates messy beginner sketches from clean, professional vector art. Always drill into students the 3-step mantra: 'Pen UP → Goto Coordinates → Pen DOWN'. Once this habit is second nature, students can place complex buildings, celestial constellations, and multi-colored mandalas across their canvas with pinpoint mathematical precision."})})]})]})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),v=[{question:"What does turtle.pensize(width) do?",shortAnswer:"Sets the line drawing thickness in integer screen pixels.",explanation:"pensize() defines the diameter of the circular virtual brush tip used when drawing strokes.",hint:"How do you make lines thicker or thinner?",level:"basic",codeExample:`t.pensize(8)
t.forward(100)`},{question:"What is the alias for turtle.pensize()?",shortAnswer:"turtle.width(w).",explanation:"t.width() and t.pensize() are identical aliases in Python's turtle library.",hint:"What word describes the thickness of a line?",level:"basic",codeExample:"t.width(5)  # Same as t.pensize(5)"},{question:"What does turtle.shapesize() control?",shortAnswer:"The visual size and scale factors of the turtle cursor icon.",explanation:"shapesize(stretch_wid, stretch_len, outline) scales the cursor representation on canvas without changing line drawing width.",hint:"Does it scale the ink or the cursor shape?",level:"basic",codeExample:"t.shapesize(2, 2, 1)  # 2x cursor scaling"},{question:"What are the three arguments of shapesize(stretch_wid, stretch_len, outline)?",shortAnswer:"Height multiplier, width multiplier, and cursor outline border width.",explanation:"Default cursor size is 20x20 pixels; multipliers scale from that baseline.",hint:"Think about vertical scale, horizontal scale, and outline border.",level:"moderate",codeExample:"t.shapesize(stretch_wid=3, stretch_len=1.5, outline=2)"},{question:"What is the alias for turtle.shapesize()?",shortAnswer:"turtle.turtlesize().",explanation:"turtlesize() and shapesize() are identical methods in Python Turtle.",hint:"What is the alternative method name with 'turtle' in it?",level:"basic",codeExample:"t.turtlesize(2, 2)"},{question:"What does t.pen() return when called with no arguments?",shortAnswer:"A complete dictionary of all current pen state attributes.",explanation:"Returns keys like 'shown', 'pendown', 'pencolor', 'fillcolor', 'pensize', 'speed', etc.",hint:"What Python collection type stores key-value pairs?",level:"moderate",codeExample:`pen_dict = t.pen()
print(pen_dict['pensize'])`},{question:"How do you pass a complete pen dictionary to update all settings simultaneously?",shortAnswer:"By passing the dictionary to `t.pen(pen_dict)`.",explanation:"t.pen() accepts keyword arguments or a dictionary to batch-update pen configuration.",hint:"How do you apply a dictionary of settings?",level:"advanced",codeExample:"t.pen(pensize=4, pencolor='orange', speed=0)"},{question:"How do line joints and corner caps behave with very thick pensize (e.g. pensize=20)?",shortAnswer:"Tkinter renders rounded caps and smooth miter joins at segment intersections.",explanation:"Because Turtle's virtual pen has a circular brush tip, thick strokes produce rounded corner geometry.",hint:"Is the pen tip circular or square?",level:"advanced",codeExample:`t.pensize(20)
t.forward(100); t.right(90); t.forward(100)`},{question:"What is stroke hierarchy in graphical design?",shortAnswer:"Using varied line weights to convey foreground prominence vs background context.",explanation:"Thick lines draw immediate viewer attention, while thin lines provide subtle guidelines.",hint:"Why do artists use fine pens for backgrounds and bold markers for outlines?",level:"moderate",codeExample:"# 1px grid, 4px shape, 10px frame"},{question:"How can you create a dynamic tapering line in Turtle?",shortAnswer:"Change `t.pensize()` on each iteration of a step loop.",explanation:"Modulating width with an expression or mathematical function on each small step creates tapered strokes.",hint:"How do you vary thickness over distance?",level:"moderate",codeExample:`for w in range(1, 15):
    t.pensize(w); t.forward(10)`},{question:"Does changing pensize affect the turtle cursor shape?",shortAnswer:"No, pensize only affects drawn line strokes; use shapesize to change cursor size.",explanation:"Line stroke properties and cursor visual properties are completely decoupled.",hint:"Are cursor scale and line thickness the same property?",level:"basic",codeExample:`t.pensize(10)   # Cursor remains normal size
t.shapesize(3) # Cursor becomes 3x larger`},{question:"What is `t.resizemode()` in Turtle?",shortAnswer:"Controls how the turtle shape resizes: 'auto', 'user', or 'noresize'.",explanation:"'auto' adjusts shape with pensize, 'user' resizes by shapesize(), and 'noresize' locks shape dimensions.",hint:"Which method defines the resize behavior mode?",level:"advanced",codeExample:"t.resizemode('user')"},{question:"What happens if pensize is set to a floating point value like 4.7?",shortAnswer:"It works; Tkinter accepts float values and anti-aliases the stroke edges.",explanation:"While integer pixels are most common, fractional stroke weights are valid.",hint:"Can stroke widths have decimal places?",level:"moderate",codeExample:"t.pensize(4.5)"},{question:"How do you query the current shapesize scale values?",shortAnswer:"Call `t.shapesize()` without arguments.",explanation:"Returns a tuple: `(stretch_wid, stretch_len, outline)`.",hint:"How do getters work in Turtle?",level:"moderate",codeExample:"wid, len, outline = t.shapesize()"},{question:"Why should you avoid extremely large pensize values (e.g. pensize=200) for small polygons?",shortAnswer:"The stroke thickness will swallow the internal area and distort the geometry.",explanation:"If stroke width exceeds polygon side length, the inner shape is completely filled by overlapping line ink.",hint:"What happens when ink width is larger than the shape dimensions?",level:"moderate",codeExample:"# Side length 50 with pensize 80 produces a solid blob"},{question:"How do you draw concentric squares with alternating stroke weights?",shortAnswer:"Loop over increasing side sizes while alternating `pensize()` values.",explanation:"Toggling between 2px and 6px pensize creates optical contrast patterns.",hint:"How do you create visual rhythm in geometric patterns?",level:"moderate",codeExample:`for i, size in enumerate(range(40, 200, 40)):
    t.pensize(2 if i % 2 == 0 else 6)
    # draw square`},{question:"What is the visual effect of setting cursor outline in `shapesize(outline=5)`?",shortAnswer:"It draws a bold 5px border around the turtle cursor shape.",explanation:"The outline parameter modifies the stroke border around the cursor icon.",hint:"What does the third argument of shapesize control?",level:"moderate",codeExample:"t.shapesize(2, 2, outline=4)"},{question:"How can you create a 3D isometric box illusion with line thickness?",shortAnswer:"Draw foreground edges with thick pensize (8px) and background/depth edges with fine pensize (2px).",explanation:"Simulating atmospheric perspective using stroke weight gives 2D drawings a 3D depth feel.",hint:"Which lines in a 3D cube appear closer to the viewer?",level:"advanced",codeExample:`# Foreground edges: pensize(8)
# Receding edges: pensize(2)`},{question:"Can you change pensize while drawing a single circle?",shortAnswer:"No, circle() completes with the active pensize; to vary width, draw multiple small arcs with different pensize.",explanation:"A single `circle()` call uses the width active at the start of the command.",hint:"How do you segment a circle to change stroke mid-way?",level:"advanced",codeExample:`for _ in range(36):
    t.pensize(t.pensize() + 0.2)
    t.circle(100, 10) # 10-degree arc`},{question:"How do you create a calligraphy brush effect using angle-dependent stroke width?",shortAnswer:"Set pensize based on current heading: `pensize(2 + 8 * abs(sin(heading)))`.",explanation:"Real nib pens draw thin vertical strokes and thick horizontal strokes; calculating width from heading simulates this.",hint:"How does a physical calligraphy nib change thickness based on drawing direction?",level:"expert",codeExample:`import math
# Vary thickness by heading angle`},{question:"What is the default cursor size in pixels before scaling?",shortAnswer:"20 pixels by 20 pixels.",explanation:"Base vector shapes in Turtle (turtle, arrow, circle, square, triangle) are 20x20 units.",hint:"What is the standard base resolution of turtle cursors?",level:"basic",codeExample:"# shapesize(1, 1) = 20x20 pixels"},{question:"What happens when you stretch a cursor non-uniformly (e.g. shapesize(1, 4))?",shortAnswer:"The cursor elongates horizontally into an oblong spear or needle.",explanation:"Different stretch_wid and stretch_len values allow custom cursor aspect ratios.",hint:"What happens when width scale != length scale?",level:"moderate",codeExample:"t.shapesize(1, 4)  # Elongated pointer"},{question:"How do you restore default pensize after custom function drawing?",shortAnswer:"Set `t.pensize(1)` explicitly at the end of the function.",explanation:"Explicit reset avoids leaky state across drawing subroutines.",hint:"What is the standard baseline width?",level:"basic",codeExample:"t.pensize(1)"},{question:"Does `t.clear()` reset pensize?",shortAnswer:"No, clear() only erases drawings; it preserves pensize, color, and coordinates.",explanation:"To reset pen attributes as well, use `t.reset()`.",hint:"Does clear() erase lines only or reset the entire turtle?",level:"moderate",codeExample:`t.clear() # Keeps current pensize
t.reset() # Resets pensize to 1`},{question:"What is the difference between stroke color and cursor color?",shortAnswer:"pencolor() sets stroke and cursor outline; fillcolor() sets cursor interior; color(pen, fill) sets both.",explanation:"Turtle color methods control both the drawn strokes and the cursor icon colors.",hint:"How do pencolor and fillcolor affect cursor appearance?",level:"moderate",codeExample:"t.color('red', 'yellow') # Red outline, yellow interior"},{question:"Why does pensize affect rendering speed in complex 10,000-line fractals?",shortAnswer:"Thick strokes require more polygon rasterization overhead by the graphics driver.",explanation:"1px lines are rendered faster as single raster primitives compared to thick anti-aliased polygons.",hint:"Do thick strokes require more pixel rasterization than 1px lines?",level:"expert",codeExample:"# For max fractal speed, keep pensize(1) and tracer(0)"},{question:"How do you draw a multi-layered neon glowing line effect?",shortAnswer:"Draw a thick semi-transparent outer line, then overlay thinner brighter lines on top.",explanation:"Layering pensize(12) deep blue → pensize(6) light blue → pensize(2) white creates a neon glow illusion.",hint:"How do glow shaders work in 2D graphic design?",level:"advanced",codeExample:"# Layered stroke technique"},{question:"Can pensize be bound to mouse scroll events in interactive applications?",shortAnswer:"Yes, using Tkinter canvas event bindings on Button-4 and Button-5.",explanation:"Binding scroll events allows dynamic brush size adjustment in paint programs.",hint:"Can user input dynamically alter pensize in real time?",level:"expert",codeExample:"# Dynamic brush size in interactive drawing apps"},{question:"What is the relationship between pensize and turtle.stamp()?",shortAnswer:"stamp() size is determined by shapesize(), NOT pensize().",explanation:"Stamp size matches the cursor shape scale, completely ignoring line stroke width.",hint:"Does stamping use the line thickness or the cursor size?",level:"moderate",codeExample:`t.pensize(20)
t.stamp() # Stamp size remains shapesize()!`},{question:"What is the summary rule for professional stroke styling?",shortAnswer:"Use thin lines (1-2px) for grids, medium lines (3-5px) for geometry, and thick lines (8-15px) for emphasis.",explanation:"Thoughtful stroke hierarchy turns flat drawings into visually compelling illustrations.",hint:"What rule governs professional graphic stroke hierarchy?",level:"basic",codeExample:"# 1-2px: Guide | 3-5px: Shape | 8-15px: Border"}],_=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 1 - Line thickness, pensize, and cap styling\r
File: line_thickness_progression.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates a multi-tier stroke hierarchy ranging from fine 1px gridlines\r
to bold 15px structural boundaries in Python Turtle.\r
"""\r
\r
import turtle\r
\r
def draw_stroke_hierarchy():\r
    screen = turtle.Screen()\r
    screen.title("Line Thickness Progression - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=700, height=600)\r
\r
    t = turtle.Turtle()\r
    t.speed(5)\r
\r
    strokes = [\r
        (1, "#94a3b8", "1px - Fine Grid / Axis Guide"),\r
        (3, "#38bdf8", "3px - Standard Vector Outline"),\r
        (6, "#34d399", "6px - Medium Architectural Feature"),\r
        (10, "#fbbf24", "10px - Heavy Foreground Boundary"),\r
        (15, "#f43f5e", "15px - Bold Structural Element")\r
    ]\r
\r
    start_y = 150\r
    for width, color, label in strokes:\r
        t.penup()\r
        t.goto(-250, start_y)\r
        t.pendown()\r
        t.pensize(width)\r
        t.color(color)\r
        t.forward(200)\r
\r
        # Write label beside stroke\r
        t.penup()\r
        t.forward(20)\r
        t.write(f"pensize({width}) -> {label}", font=("Arial", 10, "normal"))\r
\r
        start_y -= 60\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_stroke_hierarchy()\r
`,j=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 1 - Line thickness, pensize, and cap styling\r
File: tapered_calligraphy_pen.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates dynamic calligraphic stroke tapering where pensize increases\r
and decreases dynamically across a continuous mathematical curve.\r
"""\r
\r
import turtle\r
import math\r
\r
def draw_calligraphic_spiral():\r
    screen = turtle.Screen()\r
    screen.title("Calligraphic Tapered Spiral - Coder & AccoTax")\r
    screen.bgcolor("#090d16")\r
\r
    t = turtle.Turtle()\r
    t.speed(0)\r
    t.hideturtle()\r
    t.color("#a78bfa")  # Purple pastel\r
\r
    # Draw expanding and tapering spiral\r
    for i in range(120):\r
        # Calculate dynamic thickness using sine curve (1px to 10px)\r
        dynamic_width = max(1, int(1 + 9 * math.sin(i * math.pi / 60)))\r
        t.pensize(dynamic_width)\r
        t.forward(i * 1.5)\r
        t.left(35)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_calligraphic_spiral()\r
`,k=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 1 - Line thickness, pensize, and cap styling\r
File: shape_scale_and_cursor_styling.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates turtle.shapesize() / turtlesize() for scaling the cursor\r
and turtle.pen() dictionary attribute manipulation.\r
"""\r
\r
import turtle\r
\r
def style_cursor_and_pen():\r
    screen = turtle.Screen()\r
    screen.title("Cursor Scaling & Pen State Dictionary - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
\r
    t = turtle.Turtle()\r
    t.shape("turtle")\r
    t.color("#38bdf8", "#0284c7")  # Outline sky-blue, fill ocean-blue\r
\r
    # Scale the turtle cursor: stretch_wid, stretch_len, outline\r
    t.shapesize(stretch_wid=3, stretch_len=3, outline=2)\r
\r
    # Inspect the full pen state dictionary\r
    current_pen_dict = t.pen()\r
    print("Full Pen Dictionary State:")\r
    for k, v in current_pen_dict.items():\r
        print(f"  {k:<12}: {v}")\r
\r
    # Draw scaled triangle with thick pensize\r
    t.pensize(5)\r
    for _ in range(3):\r
        t.forward(150)\r
        t.left(120)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    style_cursor_and_pen()\r
`,N=`================================================================================\r
  TOPIC 1: LINE THICKNESS, PENSIZE, AND CAP STYLING\r
  MODULE: 005_002 - Turtle Design & Aesthetic Customization\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS STROKE WEIGHT AND PENSIZE?\r
--------------------------------------------------------------------------------\r
Line thickness (stroke weight) establishes visual hierarchy in computer\r
graphics. In Turtle, \`t.pensize(width)\` (or \`t.width(width)\`) sets the line\r
diameter in screen pixels.\r
\r
Visual Hierarchy Guidelines:\r
- 1px - 2px: Subtle guidelines, background grids, and coordinate ticks.\r
- 3px - 4px: Standard geometric wireframes and polygon outlines.\r
- 6px - 8px: Emphasized focal shapes, borders, and character features.\r
- 10px - 20px: Heavy structural frames, bold calligraphic strokes, and posters.\r
\r
2. PEN STATE DICTIONARY (t.pen())\r
--------------------------------------------------------------------------------\r
The \`t.pen()\` method manages all styling attributes in a single dictionary:\r
- \`shown\`: (bool) whether the cursor is visible.\r
- \`pendown\`: (bool) whether drawing is active.\r
- \`pencolor\`: (str/tuple) stroke color.\r
- \`fillcolor\`: (str/tuple) interior fill color.\r
- \`pensize\`: (int) line stroke width.\r
- \`speed\`: (int) movement animation speed.\r
- \`resizemode\`: (str) auto/user/noresize.\r
\r
3. TURTLE CURSOR SCALING (t.shapesize())\r
--------------------------------------------------------------------------------\r
\`t.shapesize(stretch_wid, stretch_len, outline)\` (or \`t.turtlesize()\`):\r
- \`stretch_wid\`: Vertical scale factor (relative to default 20px).\r
- \`stretch_len\`: Horizontal scale factor (relative to default 20px).\r
- \`outline\`: Border thickness of the cursor icon in pixels.\r
\r
4. BEST PRACTICES & CLASSROOM TIPS\r
--------------------------------------------------------------------------------\r
- Use modular helper functions that accept a \`stroke_weight\` parameter.\r
- When creating calligraphic tapering, calculate width using trigonometric\r
  curves (\`math.sin\`) for organic stroke modulation.\r
- Remember: \`shapesize()\` modifies the cursor, while \`pensize()\` modifies the ink!\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================\r
`,T=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes strokeGlow {
  0%, 100% { filter: drop-shadow(0 0 5px rgba(56, 189, 248, 0.4)); }
  50% { filter: drop-shadow(0 0 15px rgba(56, 189, 248, 0.8)); }
}
`,S=()=>{const[t,l]=d.useState(6),s=[{name:"turtle.pensize(width) / turtle.width(w)",returnType:"int / None",purpose:"Sets or queries the line drawing stroke thickness in integer screen pixels.",usage:"t.pensize(6)"},{name:"turtle.shapesize(wid, len, outline) / turtlesize()",returnType:"tuple / None",purpose:"Scales the visual dimensions and outline border of the turtle cursor icon.",usage:"t.shapesize(2, 2, outline=3)"},{name:"turtle.pen(**kwargs)",returnType:"dict / None",purpose:"Returns or updates the complete dictionary of pen attributes simultaneously.",usage:"t.pen(pensize=4, pencolor='cyan')"},{name:"turtle.resizemode(rmode)",returnType:"str / None",purpose:"Sets cursor resize behavior ('auto', 'user', or 'noresize').",usage:"t.resizemode('user')"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:T}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_002 · Turtle Design & Aesthetic Customization · Topic 1"}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-sky-300 to-teal-300 bg-clip-text text-transparent",children:["Line Thickness, ",e.jsx("span",{className:"font-mono",children:"pensize()"})," & Cursor Scaling"]}),e.jsx("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:"Establish professional visual hierarchy in your Python graphics. Discover stroke weight hierarchies, calligraphic dynamic tapering, and cursor geometry customization."}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"📏 Stroke Hierarchy (1px – 15px)"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🖋️ Calligraphy Nib Tapering"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🐢 shapesize() Cursor Scale"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Interactive Stroke Weight & Join Studio"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select different stroke weights to see how stroke thickness transforms geometry and visual prominence."})]}),e.jsx("div",{className:"flex items-center gap-2 flex-wrap",children:[1,3,6,10,15].map(o=>e.jsxs("button",{onClick:()=>l(o),className:`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${t===o?"bg-sky-500 text-white shadow-lg shadow-sky-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:["pensize(",o,")"]},o))})]}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 700 200",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-3xl h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"680",height:"180",rx:"12",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("rect",{x:"80",y:"40",width:"120",height:"120",fill:"none",stroke:"#38bdf8",strokeWidth:t,strokeLinecap:"round",strokeLinejoin:"round"}),e.jsxs("text",{x:"140",y:"105",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:[t,"px Stroke"]}),e.jsx("circle",{cx:"360",cy:"100",r:"50",fill:"none",stroke:"#34d399",strokeWidth:t}),e.jsx("circle",{cx:"360",cy:"100",r:"25",fill:"none",stroke:"#34d399",strokeWidth:Math.max(1,t/2)}),e.jsx("text",{x:"360",y:"175",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:"Circle Vector"}),e.jsxs("g",{transform:"translate(560, 100)",children:[e.jsx("polygon",{points:"0,-25 35,0 0,25 8,0",fill:"#0284c7",stroke:"#38bdf8",strokeWidth:Math.max(1,t/2),transform:`scale(${Math.max(.8,t/4)})`}),e.jsxs("text",{x:"0",y:"55",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:["shapesize(",(t/4).toFixed(1),")"]})]})]})})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Line Thickness & Cursor Method Signatures"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method Name & Aliases"}),e.jsx("th",{className:"py-3 px-4",children:"Return Type"}),e.jsx("th",{className:"py-3 px-4",children:"Purpose"}),e.jsx("th",{className:"py-3 px-4",children:"Code Pattern"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:s.map((o,i)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-sky-300 font-bold text-xs",children:o.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-emerald-400 text-xs",children:o.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:o.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:o.usage})]},i))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Code for Stroke Styling"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(a,{fileModule:_,title:"line_thickness_progression.py",highlightLines:[16,28,30]}),e.jsx(a,{fileModule:j,title:"tapered_calligraphy_pen.py",highlightLines:[15,20,22]}),e.jsx(a,{fileModule:k,title:"shape_scale_and_cursor_styling.py",highlightLines:[14,18,22,27]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-sky-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Jadavpur Tech Festival: Isometric Poster Design"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mamata and Mahima design an event poster featuring 3D isometric cubes. By applying ",e.jsx("code",{className:"text-sky-300",children:"pensize(8)"})," for the nearest front vertices and ",e.jsx("code",{className:"text-slate-400",children:"pensize(2)"})," for the receding back lines, they create depth perception without complex 3D libraries."]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🖋️"})," Barrackpore Calligraphy Studio: Ribbon Spirals"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Susmita writes an algorithmic calligraphy script that modulates ",e.jsx("code",{className:"text-emerald-300",children:"pensize()"})," based on mathematical sine functions. The resulting ribbon spirals simulate traditional Asian ink brush calligraphy with organic stroke pressure."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Stroke Styling Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Confusing pensize with shapesize"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-amber-300",children:"pensize()"})," changes line width. ",e.jsx("code",{className:"text-sky-300",children:"shapesize()"})," changes the cursor icon size. They are completely independent."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Overly Thick Strokes Swallowing Shapes"}),e.jsxs("p",{className:"text-slate-400",children:["Drawing a 20px polygon with ",e.jsx("code",{className:"text-rose-300",children:"pensize(30)"})," swallows the internal shape area, turning your geometry into an unrecognizable blob."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Expecting pensize to Change Stamps"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-amber-300",children:"t.stamp()"})," size is governed by ",e.jsx("code",{className:"text-sky-300",children:"shapesize()"}),", not by ",e.jsx("code",{className:"text-amber-300",children:"pensize()"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Monolithic Stroke Weight Everywhere"}),e.jsx("p",{className:"text-slate-400",children:"Using default 1px lines for every element results in flat, amateurish graphics. Always establish a clear stroke hierarchy."})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-emerald-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know that pensize(w) and width(w) set line stroke thickness","I know that shapesize(wid, len, outline) scales the cursor representation","I can inspect and batch-update pen state using the t.pen() dictionary","I understand how stroke hierarchy (1px, 4px, 10px) improves visual clarity","I can generate calligraphic tapering effects by varying pensize in loops","I understand why stamp() depends on shapesize rather than pensize"].map((o,i)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:o})]},i))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How road maps use thin 1px lines for footpaths, 3px lines for city streets, and 8px double lines for national highways."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How setting ",e.jsx("code",{className:"text-sky-300",children:"t.shapesize(3, 3, outline=4)"})," creates a prominent cursor that helps students follow live classroom demonstrations."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Create a neon glowing effect by drawing a line with ",e.jsx("code",{className:"text-amber-300",children:"pensize(12)"})," in dark blue, then overdrawing it with ",e.jsx("code",{className:"text-emerald-300",children:"pensize(2)"})," in bright cyan!"]})]}),e.jsxs("div",{className:"bg-purple-900/20 rounded-2xl p-5 border border-purple-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-purple-300",children:"🚀 Expert Mindset"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In professional vector graphics engines like Adobe Illustrator, Figma, and Cairo, stroke cap joins (Round, Miter, Bevel) and stroke weight calibration form the bedrock of digital illustration. In Turtle, mastering ",e.jsx("code",{className:"text-purple-300 font-mono",children:"pensize()"})," and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"t.pen()"})," dictionary state transitions builds the essential foundation for procedural rendering."]})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(p,{title:"Line Thickness & Cursor Styling FAQs",questions:v})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(h,{content:N,title:"Topic 1: Line Thickness & Pen Styling Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic1_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(u,{note:"When we teach geometry and vector graphics at Coder & AccoTax in Barrackpore and Kolkata, line weight is the secret sauce that brings drawings to life. Don't let students draw everything with default 1px lines! Challenge them to use 3 tiers of stroke thickness in every project: 1px for helper grids, 4px for primary shapes, and 8px for bold title frames. It instantly makes student work look published and professional."})})]})]})},Z=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),z=[{question:"What is the default colormode in Python Turtle?",shortAnswer:"colormode(1.0) — where RGB values are floats from 0.0 to 1.0.",explanation:"By default, Turtle expects RGB tuples to contain floats within [0.0, 1.0].",hint:"Are RGB channels floats (0.0 to 1.0) or integers (0 to 255) by default?",level:"basic",codeExample:"t.color((0.5, 0.2, 0.8))  # Default float mode"},{question:"How do you enable standard 0-255 integer RGB mode in Turtle?",shortAnswer:"Call `screen.colormode(255)` or `turtle.colormode(255)`.",explanation:"Setting colormode(255) allows passing standard 8-bit integer RGB tuples like `(255, 128, 0)`.",hint:"What method changes the color representation scale?",level:"basic",codeExample:`screen = turtle.Screen()
screen.colormode(255)
t.color((255, 128, 0))`},{question:"What exception occurs if you pass `(255, 0, 0)` while colormode is 1.0?",shortAnswer:"TurtleGraphicsError: bad color sequence: (255, 0, 0).",explanation:"Because 255 exceeds the maximum allowed float value of 1.0, Turtle raises a runtime graphics error.",hint:"What happens when a value exceeds 1.0 in 1.0 mode?",level:"moderate",codeExample:`# Causes error without colormode(255):
t.color((255, 0, 0))`},{question:"Can you pass hexadecimal color codes like '#38bdf8' to Turtle?",shortAnswer:"Yes, 6-digit hex color strings are supported directly.",explanation:"Hex strings work seamlessly with pencolor(), fillcolor(), and screen.bgcolor().",hint:"Do web hex codes starting with '#' work in Turtle?",level:"basic",codeExample:`t.color('#38bdf8')
screen.bgcolor('#0f172a')`},{question:"What is the difference between `t.color('red')` and `t.pencolor('red')`?",shortAnswer:"`color()` sets both pen stroke and fill color; `pencolor()` sets only stroke color.",explanation:"pencolor modifies only the drawn line, while color() updates both stroke and interior fill.",hint:"Which method updates both stroke and fill simultaneously?",level:"basic",codeExample:`t.pencolor('red')  # Stroke only
t.color('red')     # Stroke AND Fill`},{question:"How do you set pencolor and fillcolor in a single line using color()?",shortAnswer:"Pass two arguments: `t.color(pencolor, fillcolor)`.",explanation:"`t.color('blue', 'yellow')` sets the pen stroke to blue and fill color to yellow.",hint:"How does color() accept two distinct color arguments?",level:"basic",codeExample:"t.color('#38bdf8', '#0284c7')"},{question:"What Python standard library module is used for generating smooth rainbow color gradients?",shortAnswer:"The `colorsys` module.",explanation:"`colorsys.hsv_to_rgb(h, s, v)` converts continuous Hue angles (0.0 to 1.0) into RGB color channels.",hint:"What built-in module converts between HSV and RGB color spaces?",level:"moderate",codeExample:`import colorsys
r, g, b = colorsys.hsv_to_rgb(0.5, 1.0, 1.0)`},{question:"What are named colors in Turtle?",shortAnswer:"Predefined Tkinter color strings like 'gold', 'coral', 'midnight blue', 'dark turquoise'.",explanation:"Tkinter includes hundreds of human-readable X11/web color names.",hint:"What standard color names can you type as plain text strings?",level:"basic",codeExample:"t.color('forest green')"},{question:"How do you query the current pencolor and fillcolor of a Turtle?",shortAnswer:"Call `t.pencolor()` and `t.fillcolor()` with no arguments.",explanation:"Calling color methods without arguments returns their current string or RGB tuple value.",hint:"How do getter methods work in Turtle?",level:"moderate",codeExample:`pen_c = t.pencolor()
fill_c = t.fillcolor()`},{question:"How do you set the background color of the canvas window?",shortAnswer:"Using `screen.bgcolor(color)` or `turtle.bgcolor(color)`.",explanation:"bgcolor() modifies the entire canvas background color using names, hex, or RGB tuples.",hint:"Which method sets the background color?",level:"basic",codeExample:"screen.bgcolor('#020617')"},{question:"What happens to the cursor shape color when you change fillcolor?",shortAnswer:"The interior body of the turtle cursor updates to match the new fillcolor.",explanation:"The cursor icon reflects the active pencolor (outline) and fillcolor (body).",hint:"Does the turtle cursor icon display the active fill color?",level:"moderate",codeExample:"t.fillcolor('yellow')  # Turtle body turns yellow"},{question:"How do you convert hex '#FFFFFF' to integer RGB (255, 255, 255) in Python?",shortAnswer:"Using `tuple(int(hex_str[i:i+2], 16) for i in (1, 3, 5))`.",explanation:"Slice 2 hex characters at a time and parse in base 16.",hint:"How do you parse hex strings in base 16?",level:"advanced",codeExample:`hex_c = '#38bdf8'
rgb = tuple(int(hex_c[i:i+2], 16) for i in (1, 3, 5))`},{question:"Can colormode be set to custom numbers like colormode(100)?",shortAnswer:"No, Turtle only officially supports colormode(1.0) and colormode(255).",explanation:"Passing values other than 1.0 or 255 can cause internal Tkinter color mapping errors.",hint:"What are the only two valid colormode scale targets?",level:"moderate",codeExample:`screen.colormode(255) # Valid
screen.colormode(1.0) # Valid`},{question:"How do you create a linear color gradient between two colors across N steps?",shortAnswer:"Interpolate RGB channels linearly using `r = r1 + (r2 - r1) * (i / N)`.",explanation:"Linear interpolation (lerp) smoothly transitions red, green, and blue channels step by step.",hint:"What mathematical formula blends between two numbers?",level:"advanced",codeExample:`# Linear interpolation (lerp)
r = int(r1 + (r2 - r1) * (i / n))`},{question:"Why are hex colors preferred in modern web and UI styling with Turtle?",shortAnswer:"Because they allow exact 24-bit color fidelity matching CSS tokens like Tailwind color palettes.",explanation:"Hex codes give exact cross-platform color matching without ambiguity.",hint:"Why do web designers use hex codes instead of color names?",level:"basic",codeExample:"t.color('#38bdf8')  # Tailwind Sky 400"},{question:"What is the result of `t.color()` with no arguments?",shortAnswer:"A tuple containing `(pencolor, fillcolor)`.",explanation:"Calling `t.color()` returns a 2-element tuple of current stroke and fill colors.",hint:"What does calling color() as a getter return?",level:"moderate",codeExample:"p_col, f_col = t.color()"},{question:"Does changing bgcolor() erase drawings on the canvas?",shortAnswer:"No, bgcolor() only recolors the background canvas without affecting drawn vector lines.",explanation:"Drawn paths remain intact on top of the new background color.",hint:"Does changing canvas background delete your drawing?",level:"basic",codeExample:"screen.bgcolor('black')  # Drawings remain intact"},{question:"How do you cycle through a list of 5 brand colors in a drawing loop?",shortAnswer:"Use modulo indexing: `color_list[i % len(color_list)]`.",explanation:"Modulo indexing prevents IndexError and creates recurring cyclic color patterns.",hint:"What operator wraps list indices within bounds?",level:"basic",codeExample:`palette = ['#38bdf8', '#34d399', '#fbbf24', '#f43f5e', '#a78bfa']
t.color(palette[i % len(palette)])`},{question:"What is alpha transparency in Python Turtle?",shortAnswer:"Tkinter canvas does not natively support RGBA alpha transparency channels.",explanation:"Colors in standard Turtle are strictly opaque RGB (no 4th alpha channel in standard Tkinter canvas).",hint:"Does standard Turtle canvas support transparent RGBA colors?",level:"expert",codeExample:"# Turtle colors must be RGB (no alpha channel)"},{question:"How do you generate a pastel color palette programmatically?",shortAnswer:"In HSV space, use high Value (0.9-1.0) and moderate Saturation (0.3-0.5).",explanation:"Reducing saturation produces soft pastel shades while preserving hue variety.",hint:"How does lowering saturation affect color vibrance?",level:"advanced",codeExample:"r, g, b = colorsys.hsv_to_rgb(hue, 0.4, 0.95)"},{question:"Can multiple turtles draw with different colors simultaneously?",shortAnswer:"Yes, each Turtle instance maintains its own independent pencolor and fillcolor.",explanation:"Object-oriented Turtle encapsulation allows distinct colors per artist instance.",hint:"Are color properties object-scoped or global?",level:"basic",codeExample:"t1.color('red'); t2.color('blue')"},{question:"What happens if you supply an invalid color name like 'super_blue'?",shortAnswer:"Turtle raises `TurtleGraphicsError: bad color string: super_blue`.",explanation:"Tkinter validates color names against its internal registry.",hint:"What happens when an unrecognized color name is passed?",level:"basic",codeExample:"# Raises TurtleGraphicsError"},{question:"How do you calculate complementary colors in Python?",shortAnswer:"Shift hue by 0.5 (180 degrees) in HSV space: `comp_hue = (hue + 0.5) % 1.0`.",explanation:"Complementary colors sit exactly opposite each other on the 360-degree color wheel.",hint:"How far apart are complementary colors on the color wheel?",level:"expert",codeExample:"comp_hue = (hue + 0.5) % 1.0"},{question:"What is the difference between `screen.colormode()` and `turtle.colormode()`?",shortAnswer:"They both access the same global Screen singleton colormode.",explanation:"colormode is a Screen-level setting shared across all turtle instances on that canvas.",hint:"Is colormode per-turtle or per-screen?",level:"moderate",codeExample:"turtle.colormode(255) # Same as screen.colormode(255)"},{question:"How do you draw a shaded sphere illusion with color rings?",shortAnswer:"Draw concentric filled circles transitioning from dark outline colors to bright highlight colors.",explanation:"Modulating brightness/value creates depth and lighting gradient illusions.",hint:"How do 2D graphics simulate spherical lighting?",level:"advanced",codeExample:"# Concentric gradient circles"},{question:"What is the return type of `t.pencolor()` when in `colormode(255)`?",shortAnswer:"An integer RGB tuple `(r, g, b)` if set via RGB, or string if set via string.",explanation:"Returns the representation used when setting, or converted RGB tuple.",hint:"Does it return a string or tuple?",level:"moderate",codeExample:"print(t.pencolor())"},{question:"Why should `colormode(255)` be set at the very beginning of a script?",shortAnswer:"To avoid 'bad color sequence' errors before any RGB color assignments run.",explanation:"Setting colormode early ensures all subsequent function calls have the correct color scale.",hint:"Where in the setup phase should colormode be configured?",level:"basic",codeExample:`# Setup phase:
screen = turtle.Screen()
screen.colormode(255)`},{question:"How do you create random vibrant colors in Turtle?",shortAnswer:"Generate random RGB integers: `(random.randint(50, 255), random.randint(50, 255), random.randint(50, 255))`.",explanation:"Keeping channel minimums above 50 ensures bright, vibrant tones on dark backgrounds.",hint:"How does random integer generation produce RGB colors?",level:"moderate",codeExample:`import random
t.color(random.randint(50, 255), random.randint(50, 255), random.randint(50, 255))`},{question:"What is the role of `turtle.dot(size, color)` in color palettes?",shortAnswer:"It stamps a solid circular swatch of the specified color without changing active pen color.",explanation:"dot() accepts an optional color argument for quick palette swatches.",hint:"Can dot() use an independent color parameter?",level:"moderate",codeExample:"t.dot(30, '#38bdf8') # Stamps sky-blue dot"},{question:"What is the summary rule for Turtle color management?",shortAnswer:"Use hex codes (`#RRGGBB`) for exact design fidelity, and `colormode(255)` with `colorsys` for algorithmic gradients.",explanation:"This combination provides complete artistic control and mathematically sound gradients.",hint:"What two color approaches give maximum design and algorithmic power?",level:"basic",codeExample:"# Hex for UI + colormode(255) for HSV gradients"}],A=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 2 - Color systems (RGB 0-255 vs 0-1, hex codes, named colors)\r
File: color_systems_rgb_hex_named.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates all 4 primary color specification modes in Python Turtle:\r
1. Named string colors ('coral', 'midnight blue', 'gold')\r
2. Hexadecimal string codes ('#38bdf8', '#34d399')\r
3. Normalized RGB float tuples (0.0 to 1.0) with colormode(1.0)\r
4. Integer RGB tuples (0 to 255) with colormode(255)\r
"""\r
\r
import turtle\r
\r
def demonstrate_color_systems():\r
    screen = turtle.Screen()\r
    screen.title("Color Systems in Python Turtle - Coder & AccoTax")\r
    screen.bgcolor("#020617")  # Hex background\r
    screen.setup(width=750, height=600)\r
\r
    t = turtle.Turtle()\r
    t.speed(5)\r
    t.pensize(5)\r
\r
    # 1. Named String Colors (Tkinter Standard Names)\r
    t.penup()\r
    t.goto(-300, 150)\r
    t.pendown()\r
    t.color("coral")\r
    t.forward(120)\r
    t.penup(); t.forward(15)\r
    t.write("1. Named: 'coral'", font=("Arial", 10, "bold"))\r
\r
    # 2. Hexadecimal Color Codes\r
    t.penup()\r
    t.goto(-300, 70)\r
    t.pendown()\r
    t.color("#38bdf8")  # Sky Blue Hex\r
    t.forward(120)\r
    t.penup(); t.forward(15)\r
    t.write("2. Hex: '#38bdf8'", font=("Arial", 10, "bold"))\r
\r
    # 3. Normalized RGB Float Mode (0.0 to 1.0) - Default Mode\r
    screen.colormode(1.0)\r
    t.penup()\r
    t.goto(-300, -10)\r
    t.pendown()\r
    t.color((0.2, 0.8, 0.6))  # Teal RGB float\r
    t.forward(120)\r
    t.penup(); t.forward(15)\r
    t.write("3. Float RGB: (0.2, 0.8, 0.6)", font=("Arial", 10, "bold"))\r
\r
    # 4. Standard 8-bit Integer RGB Mode (0 to 255)\r
    screen.colormode(255)\r
    t.penup()\r
    t.goto(-300, -90)\r
    t.pendown()\r
    t.color((251, 191, 36))  # Amber RGB (251, 191, 36)\r
    t.forward(120)\r
    t.penup(); t.forward(15)\r
    t.write("4. Int RGB: (251, 191, 36) [colormode(255)]", font=("Arial", 10, "bold"))\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    demonstrate_color_systems()\r
`,C=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 2 - Color systems (RGB 0-255 vs 0-1, hex codes, named colors)\r
File: hsv_rainbow_wheel.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates dynamic rainbow color cycling using colorsys.hsv_to_rgb()\r
and screen.colormode(255) for smooth hue modulation.\r
"""\r
\r
import turtle\r
import colorsys\r
\r
def draw_rainbow_rosette():\r
    screen = turtle.Screen()\r
    screen.title("HSV Rainbow Hue Cycle - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.colormode(255)  # Enable 0-255 integer RGB\r
\r
    t = turtle.Turtle()\r
    t.speed(0)\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    total_petals = 72\r
    for i in range(total_petals):\r
        # Calculate Hue from 0.0 to 1.0\r
        hue = i / total_petals\r
        # Convert HSV (Hue, Saturation 1.0, Value 1.0) to RGB floats\r
        r_f, g_f, b_f = colorsys.hsv_to_rgb(hue, 1.0, 1.0)\r
        # Convert to 0-255 integers\r
        r, g, b = int(r_f * 255), int(g_f * 255), int(b_f * 255)\r
\r
        t.color((r, g, b))\r
        t.circle(120)\r
        t.left(360 / total_petals)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_rainbow_rosette()\r
`,E=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 2 - Color systems (RGB 0-255 vs 0-1, hex codes, named colors)\r
File: dual_pencolor_fillcolor.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates decoupling stroke color (pencolor) and interior fill color (fillcolor),\r
including the dual-argument color(pen, fill) signature.\r
"""\r
\r
import turtle\r
\r
def draw_styled_badges():\r
    screen = turtle.Screen()\r
    screen.title("Dual Color System: Pencolor vs Fillcolor - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
\r
    t = turtle.Turtle()\r
    t.speed(3)\r
    t.pensize(4)\r
\r
    # Shape 1: Direct pencolor() and fillcolor() calls\r
    t.penup(); t.goto(-180, 0); t.pendown()\r
    t.pencolor("#38bdf8")  # Sky Blue Stroke\r
    t.fillcolor("#0369a1")  # Deep Blue Fill\r
\r
    t.begin_fill()\r
    for _ in range(4):\r
        t.forward(100)\r
        t.left(90)\r
    t.end_fill()\r
\r
    # Shape 2: Dual color(pen, fill) signature\r
    t.penup(); t.goto(80, 0); t.pendown()\r
    t.color("#f43f5e", "#ffe4e6")  # Rose stroke, soft blush fill\r
\r
    t.begin_fill()\r
    for _ in range(4):\r
        t.forward(100)\r
        t.left(90)\r
    t.end_fill()\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_styled_badges()\r
`,I=`================================================================================\r
  TOPIC 2: COLOR SYSTEMS (RGB 0-255 VS 0-1, HEX CODES, NAMED COLORS)\r
  MODULE: 005_002 - Turtle Design & Aesthetic Customization\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. THE 4 WAYS TO SPECIFY COLORS IN PYTHON TURTLE\r
--------------------------------------------------------------------------------\r
1. Standard Tkinter Color Names:\r
   - Case-insensitive string names (e.g. "red", "navy", "dark orange", "gold").\r
   - Simple and immediate for beginner sketches.\r
\r
2. Hexadecimal String Codes:\r
   - 6-digit hex format: \`"#RRGGBB"\` (e.g. \`"#38bdf8"\`, \`"#34d399"\`).\r
   - Ideal for matching web palettes, Tailwind CSS tokens, and branding.\r
\r
3. Normalized RGB Float Mode (0.0 to 1.0):\r
   - Default Turtle mode (\`screen.colormode(1.0)\`).\r
   - Triple tuple of floats: \`(0.2, 0.6, 1.0)\`.\r
\r
4. 8-Bit Integer RGB Mode (0 to 255):\r
   - Requires setting \`screen.colormode(255)\`.\r
   - Standard 24-bit color channel values: \`(255, 128, 0)\`.\r
   - Required when integrating with external libraries or \`colorsys\` conversions.\r
\r
2. PENCOLOR VS FILLCOLOR VS COLOR()\r
--------------------------------------------------------------------------------\r
- \`t.pencolor(c)\`: Sets the stroke outline color and cursor outline.\r
- \`t.fillcolor(c)\`: Sets the interior fill color and cursor body.\r
- \`t.color(c)\`: Sets BOTH pencolor and fillcolor to the same color.\r
- \`t.color(pen_c, fill_c)\`: Sets pencolor and fillcolor in one single call.\r
\r
3. DYNAMIC COLOR MODULATION WITH COLORSYS\r
--------------------------------------------------------------------------------\r
To generate smooth rainbow cycles:\r
1. Set \`screen.colormode(255)\`\r
2. Import Python's built-in \`colorsys\` module\r
3. Calculate hue (0.0 to 1.0)\r
4. Convert HSV to RGB: \`r, g, b = [int(x*255) for x in colorsys.hsv_to_rgb(hue, 1.0, 1.0)]\`\r
5. Apply: \`t.color((r, g, b))\`\r
\r
4. CRITICAL PITFALL\r
--------------------------------------------------------------------------------\r
Passing integer RGB values like \`(255, 0, 0)\` without calling \`screen.colormode(255)\`\r
raises \`TurtleGraphicsError: bad color sequence: (255, 0, 0)\`! Always set\r
colormode(255) first.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================\r
`,W=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes colorRotate {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}
`,q=()=>{const[t,l]=d.useState("hex"),[s,o]=d.useState("#38bdf8"),i=[{name:"screen.colormode(cmode) / turtle.colormode()",returnType:"1.0 / 255 / None",purpose:"Configures RGB scale mode: 1.0 (float range 0.0-1.0) or 255 (integer range 0-255).",usage:"screen.colormode(255)"},{name:"turtle.pencolor(color)",returnType:"str / tuple / None",purpose:"Sets or queries the line drawing stroke color and cursor outline.",usage:"t.pencolor('#38bdf8')"},{name:"turtle.fillcolor(color)",returnType:"str / tuple / None",purpose:"Sets or queries the interior shape fill color and cursor body.",usage:"t.fillcolor('#0369a1')"},{name:"turtle.color(pen, fill=None)",returnType:"tuple / None",purpose:"Convenience method that sets both pencolor and fillcolor simultaneously.",usage:"t.color('coral', 'gold')"}],r=[{name:"Sky Blue",hex:"#38bdf8",rgbInt:"(56, 189, 248)",rgbFloat:"(0.22, 0.74, 0.97)"},{name:"Emerald",hex:"#34d399",rgbInt:"(52, 211, 153)",rgbFloat:"(0.20, 0.83, 0.60)"},{name:"Amber Gold",hex:"#fbbf24",rgbInt:"(251, 191, 36)",rgbFloat:"(0.98, 0.75, 0.14)"},{name:"Rose Pink",hex:"#f43f5e",rgbInt:"(244, 63, 94)",rgbFloat:"(0.96, 0.25, 0.37)"},{name:"Purple",hex:"#a78bfa",rgbInt:"(167, 139, 250)",rgbFloat:"(0.65, 0.55, 0.98)"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:W}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_002 · Turtle Design & Aesthetic Customization · Topic 2"}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent",children:["Color Systems: ",e.jsx("span",{className:"font-mono",children:"RGB (0-255 vs 1.0)"}),", Hex & Named Colors"]}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Unlock the full spectrum of digital color. Learn how to toggle 8-bit RGB modes with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"colormode(255)"}),", apply precision hex codes, decouple stroke and fill colors, and generate smooth HSV rainbow gradients."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌈 RGB 0-255 vs 0.0-1.0"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎨 Hex & Named Tokens"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🔄 HSV Rainbow Gradients"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Interactive Color System Inspector"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Click any swatch to inspect its representation across all four Python Turtle color modes."})]}),e.jsx("div",{className:"flex items-center gap-2",children:["hex","rgb255","rgbFloat"].map(n=>e.jsx("button",{onClick:()=>l(n),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${t===n?"bg-emerald-500 text-white shadow-lg shadow-emerald-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:n==="hex"?"Hex Codes":n==="rgb255"?"colormode(255)":"colormode(1.0)"},n))})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-3",children:r.map(n=>e.jsxs("button",{onClick:()=>o(n.hex),className:`p-3 rounded-xl border text-left transition cursor-pointer ${s===n.hex?"bg-slate-900 border-sky-400 ring-2 ring-sky-400/20":"bg-gray-900/60 border-slate-800 hover:border-slate-700"}`,children:[e.jsx("div",{className:"w-full h-8 rounded-lg mb-2 shadow-inner",style:{backgroundColor:n.hex}}),e.jsx("div",{className:"font-bold text-xs text-slate-200",children:n.name}),e.jsx("div",{className:"font-mono text-[10px] text-slate-400 truncate",children:t==="hex"?n.hex:t==="rgb255"?n.rgbInt:n.rgbFloat})]},n.hex))}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 700 160",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-3xl h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"680",height:"140",rx:"12",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(140, 80)",children:[e.jsx("polygon",{points:"0,-35 10,-10 35,-10 15,5 22,30 0,15 -22,30 -15,5 -35,-10 -10,-10",fill:s,stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("text",{x:"0",y:"50",fill:s,fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Active Fill Color"})]}),e.jsx("rect",{x:"280",y:"30",width:"370",height:"100",rx:"8",fill:"#090d16",stroke:"#334155"}),e.jsx("text",{x:"300",y:"60",fill:"#38bdf8",fontSize:"11","font-family":"monospace",children:"# Python Turtle Command:"}),e.jsx("text",{x:"300",y:"85",fill:"#34d399",fontSize:"12","font-family":"monospace",fontWeight:"bold",children:t==="hex"?`t.color("${s}")`:t==="rgb255"?`screen.colormode(255)
t.color(${r.find(n=>n.hex===s)?.rgbInt})`:`screen.colormode(1.0)
t.color(${r.find(n=>n.hex===s)?.rgbFloat})`})]})})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Color System Method Prototypes"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method Name"}),e.jsx("th",{className:"py-3 px-4",children:"Return Type"}),e.jsx("th",{className:"py-3 px-4",children:"Functionality"}),e.jsx("th",{className:"py-3 px-4",children:"Code Pattern"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:i.map((n,c)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-emerald-300 font-bold text-xs",children:n.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-sky-400 text-xs",children:n.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:n.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:n.usage})]},c))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Color Management Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(a,{fileModule:A,title:"color_systems_rgb_hex_named.py",highlightLines:[19,27,33,40]}),e.jsx(a,{fileModule:C,title:"hsv_rainbow_wheel.py",highlightLines:[14,21,23,27]}),e.jsx(a,{fileModule:E,title:"dual_pencolor_fillcolor.py",highlightLines:[16,17,26]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Jadavpur Tech Lab: Solar Flare Spectrum Wheel"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Student Mamata models astronomical solar flares. By looping through 360 degrees and calculating HSV hue transitions using ",e.jsx("code",{className:"text-emerald-300",children:"colorsys.hsv_to_rgb()"}),", she renders an organic rainbow corona with seamless spectral transitions."]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-sky-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Kolkata Design Studio: Corporate Brand Palette"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu builds vector logo assets for a Kolkata startup. Using exact hex strings like ",e.jsx("code",{className:"text-sky-300 font-mono",children:'"#38bdf8"'})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"#059669"'}),", he ensures that the Turtle drawing matches the brand's official corporate identity guidelines."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Color System Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Passing (255,0,0) in 1.0 Mode"}),e.jsxs("p",{className:"text-slate-400",children:["Default colormode is 1.0. Passing integers without calling ",e.jsx("code",{className:"text-amber-300",children:"screen.colormode(255)"})," raises a ",e.jsx("code",{className:"text-rose-300",children:"TurtleGraphicsError"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Missing '#' in Hex Codes"}),e.jsxs("p",{className:"text-slate-400",children:["Passing ",e.jsx("code",{className:"text-rose-300",children:'"38bdf8"'})," instead of ",e.jsx("code",{className:"text-emerald-300",children:'"#38bdf8"'})," causes Tkinter to treat it as an invalid color name."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Assuming Alpha Transparency Exists"}),e.jsx("p",{className:"text-slate-400",children:"Standard Tkinter canvas does not support 4-channel RGBA transparent colors; Turtle colors must be opaque."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Leaky Color State Across Functions"}),e.jsx("p",{className:"text-slate-400",children:"Changing pencolor inside a shape function without restoring it recolors all subsequent artwork unexpectedly."})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-emerald-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know how to enable 0-255 RGB mode using screen.colormode(255)","I can use 6-digit hex color strings like '#38bdf8' for exact palette matching","I know the difference between t.pencolor() (stroke) and t.fillcolor() (interior)","I can set both stroke and fill colors in one line using t.color(pen, fill)","I can convert HSV color angles into RGB rainbow gradients with colorsys","I understand why passing (255, 0, 0) fails without calling colormode(255) first"].map((n,c)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:n})]},c))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," Why web design tokens (Hex/RGB) are superior to simple color names like 'blue' or 'green' when crafting modern interfaces."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How setting dark canvas background ",e.jsx("code",{className:"text-sky-300",children:'screen.bgcolor("#020617")'})," makes neon hex strokes glow with high contrast."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Use ",e.jsx("code",{className:"text-amber-300",children:"colorsys.hsv_to_rgb(hue, 0.4, 0.95)"})," to produce soft, aesthetic pastel color wheels."]})]}),e.jsxs("div",{className:"bg-purple-900/20 rounded-2xl p-5 border border-purple-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-purple-300",children:"🚀 Expert Mindset"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Color is the most emotionally powerful attribute in computer graphics. Moving beyond hardcoded primary colors into ",e.jsx("strong",{children:"parametric color spaces (HSV/HSL)"})," allows you to write algorithmic shaders, procedural landscapes, and generative art that evolve dynamically across thousands of iterations."]})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(p,{title:"Turtle Color Systems FAQs",questions:z})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(h,{content:I,title:"Topic 2: Turtle Color Systems Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic2_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(u,{note:"During our classes in Barrackpore and Kolkata, the 'bad color sequence' error is the single most common stumbling block when students try using RGB values from Photoshop or Figma. I always teach students to write 'screen.colormode(255)' at line 2 of every creative script! Once colormode(255) is enabled, students can harness the infinite mathematical beauty of colorsys HSV loops."})})]})]})},ee=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),D=[{question:"What are the two mandatory methods used to fill a shape with color in Turtle?",shortAnswer:"turtle.begin_fill() and turtle.end_fill().",explanation:"begin_fill() marks the starting vertex of the fill path, and end_fill() renders the interior color.",hint:"What pair of functions starts and finishes a fill operation?",level:"basic",codeExample:`t.begin_fill()
for _ in range(4): t.forward(100); t.left(90)
t.end_fill()`},{question:"What happens if you forget to call turtle.end_fill()?",shortAnswer:"The shape is never filled, remaining a hollow line outline.",explanation:"Tkinter only calculates and fills polygon raster data when end_fill() is explicitly invoked.",hint:"Will the color appear if the fill is never ended?",level:"basic",codeExample:"# Missing end_fill() → Shape remains hollow"},{question:"How do you set the fill color independently from the stroke color?",shortAnswer:"Use `turtle.fillcolor(color)`.",explanation:"fillcolor() specifies the interior color while preserving the current pencolor() stroke.",hint:"Which method specifically sets only the interior color?",level:"basic",codeExample:`t.pencolor('black')
t.fillcolor('cyan')`},{question:"What does turtle.filling() return?",shortAnswer:"A boolean indicating whether a fill operation is currently active (between begin_fill and end_fill).",explanation:"t.filling() returns True if begin_fill() was called without matching end_fill().",hint:"What query checks if a fill path is currently open?",level:"moderate",codeExample:"print(t.filling()) # True / False"},{question:"What happens if end_fill() is called on an unclosed polygon path?",shortAnswer:"Turtle automatically connects the last coordinate back to the begin_fill() coordinate with an invisible line and fills it.",explanation:"The graphics engine always closes the polygon automatically before filling.",hint:"Does Turtle automatically close unclosed paths when filling?",level:"moderate",codeExample:"# 3 lines of a square + end_fill() fills the triangular closure"},{question:"How does the Even-Odd winding rule affect self-intersecting stars?",shortAnswer:"Overlapping regions may be left unfilled if the winding number parity is even.",explanation:"Complex self-crossing polygons alternate filled and hollow interior pockets based on parity ray-casting.",hint:"Why is the center of a 5-pointed star sometimes unfilled?",level:"advanced",codeExample:"# 5-pointed star winding behavior"},{question:"Can multiple nested begin_fill() calls be active simultaneously?",shortAnswer:"No, calling begin_fill() while already filling resets the active fill path buffer.",explanation:"Always pair exactly one `begin_fill()` with one `end_fill()` before starting a new shape.",hint:"Can fill paths be nested or must they be sequential?",level:"moderate",codeExample:"# Always pair begin_fill() → draw → end_fill()"},{question:"How do you draw a filled circle in Turtle?",shortAnswer:"Call `t.begin_fill()`, then `t.circle(radius)`, then `t.end_fill()`.",explanation:"The circle curve forms a closed loop that is filled smoothly upon calling end_fill().",hint:"How do you wrap circle() with fill commands?",level:"basic",codeExample:`t.begin_fill()
t.circle(60)
t.end_fill()`},{question:"Does `t.penup()` cancel an active `begin_fill()`?",shortAnswer:"No, vertex points continue to be recorded even if the pen is up during movement.",explanation:"The fill polygon buffer records all coordinate movements between begin_fill and end_fill regardless of penup.",hint:"Does lifting the pen clear the fill vertex buffer?",level:"advanced",codeExample:`t.begin_fill()
t.forward(100); t.penup(); t.left(90); t.forward(100); t.pendown()
t.end_fill() # Fills the full polygon!`},{question:"How do you create a shape with no visible outline stroke, only solid fill?",shortAnswer:"Set `t.pencolor('')` or set `t.pencolor()` to the same color as `t.fillcolor()` or canvas background.",explanation:"Matching pencolor to fillcolor eliminates visual boundary stroke contrast.",hint:"How do you make the outline invisible against the fill?",level:"moderate",codeExample:"t.color('#38bdf8', '#38bdf8') # Same pen & fill"},{question:"What is the recommended design pattern for drawing multi-part composite scenes (e.g. house, car)?",shortAnswer:"Draw and fill each sub-component (base, roof, windows) with separate begin_fill()/end_fill() pairs.",explanation:"Breaking illustrations into modular filled polygons prevents unwanted color bleeding across shapes.",hint:"Should an entire town scene use one fill or multiple separate fills?",level:"basic",codeExample:`# Part 1: Roof → end_fill()
# Part 2: Walls → end_fill()`},{question:"Why should you avoid drawing complex 1000-line fractals inside a single begin_fill()?",shortAnswer:"Complex self-intersecting paths cause heavy CPU rasterization slowdowns and distorted fill artifacts.",explanation:"Filling thousands of self-intersecting edges forces Tkinter to calculate complex polygon triangulation.",hint:"What happens to performance when filling thousands of self-crossing lines?",level:"advanced",codeExample:"# Keep fractals wireframe or fill simple sub-polygons"},{question:"How do you fill an irregular hand-drawn polygon defined by an arbitrary list of (x, y) coordinates?",shortAnswer:"Call begin_fill(), iterate through coordinate points with goto(x, y), and call end_fill().",explanation:"Iterating through point lists creates custom freeform vector shapes.",hint:"How do you traverse a list of vertices with Turtle?",level:"moderate",codeExample:`t.begin_fill()
for x, y in polygon_vertices:
    t.goto(x, y)
t.end_fill()`},{question:"Can fillcolor be an RGB tuple like `(56, 189, 248)`?",shortAnswer:"Yes, provided `screen.colormode(255)` is enabled.",explanation:"fillcolor supports named strings, hex strings, and RGB tuples in either 1.0 or 255 modes.",hint:"Does fillcolor accept the same color formats as pencolor?",level:"basic",codeExample:`screen.colormode(255)
t.fillcolor((56, 189, 248))`},{question:"What happens if you change `fillcolor()` while inside a `begin_fill()` block?",shortAnswer:"The final color active at the exact moment `end_fill()` is called will be used for the entire shape.",explanation:"Fill color is evaluated at the conclusion of the fill operation.",hint:"Does the fill color apply when starting or when finishing?",level:"moderate",codeExample:`t.begin_fill()
t.fillcolor('red')
# draw...
t.fillcolor('blue')
t.end_fill() # Entire shape fills BLUE!`},{question:"How do you draw a semi-circular filled arc (pie slice or crescent)?",shortAnswer:"Move from center to perimeter, draw arc with `t.circle(r, extent)`, return to center, and call `end_fill()`.",explanation:"Combining radial straight lines with curved arc segments creates pie slices and wedges.",hint:"How do you close a pie wedge path back to the origin?",level:"moderate",codeExample:`t.begin_fill()
t.forward(100); t.left(90)
t.circle(100, 60); t.goto(0, 0)
t.end_fill()`},{question:"What is the result of `t.fillcolor()` with no arguments?",shortAnswer:"Returns the current fill color as a string or RGB tuple.",explanation:"Like all Turtle color methods, it functions as a getter when called without arguments.",hint:"What does calling fillcolor without arguments return?",level:"basic",codeExample:"current_fill = t.fillcolor()"},{question:"How do you draw a checkerboard grid with alternating black and white filled tiles?",shortAnswer:"Use 2D nested loops for row and column coordinates, filling each tile with `row + col % 2` color logic.",explanation:"Alternating fills across a 2D coordinate grid produces clean checkerboards.",hint:"What mathematical formula alternates between two states on a 2D grid?",level:"advanced",codeExample:"# Checkerboard generator"},{question:"Does `t.reset()` clear the active fill color?",shortAnswer:"Yes, reset() restores fillcolor back to default 'black' and pencolor to 'black'.",explanation:"reset() clears all drawings and restores initial turtle attribute states.",hint:"Does reset() restore factory default colors?",level:"moderate",codeExample:"t.reset() # fillcolor becomes 'black'"},{question:"How do you fill a donut shape (a shape with a hollow hole inside)?",shortAnswer:"Draw the outer shape and fill it, then draw and fill a smaller inner shape matching the canvas background color.",explanation:"Overdrawing with the background color creates the visual illusion of a hollow donut or aperture.",hint:"How do you punch a visual hole in a solid 2D shape?",level:"advanced",codeExample:"# Outer filled circle in gold → Inner circle in bgcolor"},{question:"What is the difference between filling convex vs concave polygons?",shortAnswer:"Convex polygons fill uniformly without ambiguity; concave polygons may produce complex internal winding triangles.",explanation:"Tkinter's polygon rasterizer handles concave shapes using the standard non-zero/even-odd winding algorithm.",hint:"Do concave shapes have internal indentations?",level:"expert",codeExample:"# Concave polygon fill"},{question:"Can two different turtles draw into the same begin_fill() path?",shortAnswer:"No, each Turtle instance maintains its own private vertex buffer.",explanation:"Fill paths are strictly encapsulated within the specific Turtle instance that invoked begin_fill().",hint:"Are fill buffers shared across multiple turtles?",level:"advanced",codeExample:"# Each turtle manages its own independent fill"},{question:"How do you create a stylized badge with a 4px black border and glowing cyan fill?",shortAnswer:"Set `t.pensize(4)`, `t.pencolor('black')`, `t.fillcolor('#38bdf8')`, and wrap drawing with `begin_fill()`/`end_fill()`.",explanation:"Combining pensize and dual colors creates professional vector UI components.",hint:"How do you configure stroke weight, stroke color, and fill color together?",level:"basic",codeExample:"t.pensize(4); t.color('black', '#38bdf8')"},{question:"What happens if an exception occurs between `begin_fill()` and `end_fill()`?",shortAnswer:"Execution halts immediately, leaving the incomplete fill path dangling without rendering color.",explanation:"Uncaught errors abort the Python process before reaching end_fill().",hint:"Will color render if code crashes before end_fill?",level:"moderate",codeExample:"# Aborted fill due to error"},{question:"How do you fill an equilateral triangle centered on the canvas?",shortAnswer:"Position turtle at `(0, -radius)`, wrap a 3-iteration loop with `begin_fill()` and `end_fill()`.",explanation:"3 sides with 120-degree exterior turns produce a closed equilateral triangle.",hint:"What exterior turn angle creates an equilateral triangle?",level:"basic",codeExample:`t.begin_fill()
for _ in range(3): t.forward(100); t.left(120)
t.end_fill()`},{question:"Why should `t.speed(0)` or `screen.tracer(0)` be used when filling complex multi-petal flowers?",shortAnswer:"To eliminate animation delays and render dozens of filled petals instantaneously.",explanation:"Instant rendering avoids waiting for each fill rasterization step during procedural generation.",hint:"How do you speed up rendering for complex filled geometry?",level:"moderate",codeExample:`screen.tracer(0)
# draw 50 filled petals
screen.update()`},{question:"How do you fill a regular octagon (stop sign shape)?",shortAnswer:"Wrap an 8-iteration loop with forward and 45-degree turns inside `begin_fill()` and `end_fill()`.",explanation:"360 / 8 = 45-degree exterior angles form a closed 8-sided polygon.",hint:"What angle is 360 divided by 8?",level:"basic",codeExample:`t.begin_fill()
for _ in range(8): t.forward(50); t.left(45)
t.end_fill()`},{question:"What is the effect of changing `t.pencolor()` during drawing while inside `begin_fill()`?",shortAnswer:"Individual line segments will have different stroke colors, while the interior is filled with a single solid `fillcolor`.",explanation:"Line stroke colors update per segment, but the interior fill uses one unified fillcolor.",hint:"Can a shape have a multi-colored outline with a solid filled center?",level:"advanced",codeExample:"# Multi-colored perimeter with solid center fill"},{question:"How do you draw a heart shape with smooth red fill in Turtle?",shortAnswer:"Combine left straight line, left 180-degree circular arc, right 180-degree circular arc, and right straight line inside fill commands.",explanation:"A classic Turtle geometry problem combining 2 straight lines and 2 semi-circles.",hint:"What geometric parts make up a standard 2D heart?",level:"advanced",codeExample:"# Classic Turtle Heart Shape"},{question:"What is the summary golden rule of Turtle fill mechanics?",shortAnswer:"Always explicitly set `fillcolor()`, call `begin_fill()` before the first vertex, draw a closed path, and call `end_fill()` immediately after the final vertex.",explanation:"Following this 4-step sequence guarantees perfect, artifact-free vector fills in every Python graphics program.",hint:"What 4 steps guarantee reliable filled shapes?",level:"basic",codeExample:"# 1. fillcolor() → 2. begin_fill() → 3. closed path → 4. end_fill()"}],H=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 3 - Fill mechanics: begin_fill(), end_fill(), fillcolor()\r
File: fill_mechanics_basic.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates the fundamental begin_fill() and end_fill() lifecycle in Python Turtle.\r
"""\r
\r
import turtle\r
\r
def draw_filled_shapes():\r
    screen = turtle.Screen()\r
    screen.title("Turtle Fill Mechanics - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=600)\r
\r
    t = turtle.Turtle()\r
    t.speed(4)\r
    t.pensize(3)\r
\r
    # Shape 1: Solid Filled Emerald Pentagon\r
    t.penup(); t.goto(-200, 50); t.pendown()\r
    t.pencolor("#34d399")\r
    t.fillcolor("#065f46")  # Dark emerald fill\r
\r
    t.begin_fill()\r
    for _ in range(5):\r
        t.forward(90)\r
        t.left(72)\r
    t.end_fill()\r
\r
    # Shape 2: Filled Golden Star with Overlapping Fill\r
    t.penup(); t.goto(100, 50); t.pendown()\r
    t.pencolor("#fbbf24")\r
    t.fillcolor("#d97706")  # Amber fill\r
\r
    t.begin_fill()\r
    for _ in range(5):\r
        t.forward(120)\r
        t.right(144)\r
    t.end_fill()\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_filled_shapes()\r
`,P=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 3 - Fill mechanics: begin_fill(), end_fill(), fillcolor()\r
File: multi_color_house_composite.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates combining multiple distinct filled components (walls, roof, door, window)\r
to compose a complete multi-colored illustration.\r
"""\r
\r
import turtle\r
\r
def draw_composite_house():\r
    screen = turtle.Screen()\r
    screen.title("Multi-Component Filled House - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
\r
    t = turtle.Turtle()\r
    t.speed(5)\r
    t.pensize(2)\r
\r
    # 1. Base Wall (Blue Rectangle)\r
    t.penup(); t.goto(-100, -100); t.pendown()\r
    t.color("#0284c7", "#0369a1")\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(200)\r
        t.left(90)\r
        t.forward(150)\r
        t.left(90)\r
    t.end_fill()\r
\r
    # 2. Roof (Rose Red Triangle)\r
    t.penup(); t.goto(-120, 50); t.pendown()\r
    t.color("#f43f5e", "#be123c")\r
    t.begin_fill()\r
    t.goto(0, 150)\r
    t.goto(120, 50)\r
    t.goto(-120, 50)\r
    t.end_fill()\r
\r
    # 3. Door (Amber Rectangle)\r
    t.penup(); t.goto(-30, -100); t.pendown()\r
    t.color("#fbbf24", "#b45309")\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(60)\r
        t.left(90)\r
        t.forward(90)\r
        t.left(90)\r
    t.end_fill()\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_composite_house()\r
`,R=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 3 - Fill mechanics: begin_fill(), end_fill(), fillcolor()\r
File: star_polygon_winding_fill.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates self-intersecting polygon fill rules (even-odd winding rule)\r
when filling complex star polygons in Python Turtle.\r
"""\r
\r
import turtle\r
\r
def draw_winding_stars():\r
    screen = turtle.Screen()\r
    screen.title("Winding Rule & Self-Intersecting Fills - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
\r
    t = turtle.Turtle()\r
    t.speed(6)\r
    t.pensize(3)\r
\r
    # 5-pointed star: Center is filled depending on parity\r
    t.penup(); t.goto(-180, 0); t.pendown()\r
    t.color("#38bdf8", "#0284c7")\r
    t.begin_fill()\r
    for _ in range(5):\r
        t.forward(140)\r
        t.right(144)\r
    t.end_fill()\r
\r
    # 8-pointed star: Complex interior geometry\r
    t.penup(); t.goto(100, 0); t.pendown()\r
    t.color("#f43f5e", "#9f1239")\r
    t.begin_fill()\r
    for _ in range(8):\r
        t.forward(120)\r
        t.left(135)\r
    t.end_fill()\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    draw_winding_stars()\r
`,M=`================================================================================\r
  TOPIC 3: FILL MECHANICS: BEGIN_FILL(), END_FILL(), AND FILLCOLOR()\r
  MODULE: 005_002 - Turtle Design & Aesthetic Customization\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS FILL MECHANICS IN TURTLE GRAPHICS?\r
--------------------------------------------------------------------------------\r
By default, drawing commands only produce hollow line strokes (wireframes).\r
To create solid colored geometric figures, Turtle uses a 3-step fill protocol:\r
\r
1. \`t.fillcolor(color)\`:\r
   - Sets the active interior color (using color names, hex, or RGB tuples).\r
\r
2. \`t.begin_fill()\`:\r
   - Records the start of a closed polygon path.\r
   - Turtle tracks all subsequent vertices.\r
\r
3. \`t.end_fill()\`:\r
   - Automatically connects the current position back to the \`begin_fill()\` origin.\r
   - Fills the enclosed internal area with the active \`fillcolor\`.\r
\r
2. THE CLOSURE RULE & UNCLOSED SHAPES\r
--------------------------------------------------------------------------------\r
If you call \`end_fill()\` on a non-closed path (such as a 3-sided open triangle),\r
Turtle automatically draws an invisible straight line connecting the end point\r
back to the start point and fills that triangular area.\r
Best practice: Always explicitly close your geometric paths before calling \`end_fill()\`.\r
\r
3. FILLING SELF-INTERSECTING POLYGONS (WINDING RULE)\r
--------------------------------------------------------------------------------\r
When filling self-crossing stars (such as a 5-pointed star drawn with 144° turns),\r
Tkinter applies the Even-Odd parity rule:\r
- Outer star points are filled with color.\r
- The central pentagon may be left hollow or filled depending on coordinate parity.\r
\r
4. COMMON PITFALLS\r
--------------------------------------------------------------------------------\r
- Forgetting \`end_fill()\`: The shape remains hollow and no color appears.\r
- Calling \`begin_fill()\` multiple times without matching \`end_fill()\`: Causes\r
  merged distorted fills across multiple disconnected shapes.\r
- Changing \`fillcolor()\` AFTER \`end_fill()\`: Only shapes drawn afterwards will\r
  use the new fill color.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================\r
`,F=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fillPulse {
  0%, 100% { fill-opacity: 0.8; }
  50% { fill-opacity: 1; }
}
`,L=()=>{const[t,l]=d.useState(!0),[s,o]=d.useState("pentagon"),i=[{name:"turtle.begin_fill()",returnType:"None",purpose:"Marks the starting vertex of a closed polygon path for color filling.",usage:"t.begin_fill()"},{name:"turtle.end_fill()",returnType:"None",purpose:"Renders the interior color and completes the active fill path buffer.",usage:"t.end_fill()"},{name:"turtle.fillcolor(color)",returnType:"str / tuple / None",purpose:"Sets or queries the interior shape fill color.",usage:"t.fillcolor('#065f46')"},{name:"turtle.filling()",returnType:"bool",purpose:"Returns True if begin_fill() is currently active without matching end_fill().",usage:"if not t.filling(): t.begin_fill()"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:F}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_002 · Turtle Design & Aesthetic Customization · Topic 3"}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-400 via-emerald-300 to-teal-300 bg-clip-text text-transparent",children:["Fill Mechanics: ",e.jsx("span",{className:"font-mono",children:"begin_fill()"}),", ",e.jsx("span",{className:"font-mono",children:"end_fill()"})," & Fills"]}),e.jsx("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:"Transform wireframe outlines into solid, vibrant illustrations. Learn the vertex recording protocol, automatic polygon closure, multi-component composition, and winding rules."}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🟢 begin_fill() & end_fill()"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🏠 Multi-Part Composite Art"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⭐ Self-Intersecting Star Parity"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Interactive Polygon Fill Mechanics Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Toggle the fill state to observe how Python Turtle handles internal rasterization and wireframe outlines."})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsx("button",{onClick:()=>l(!t),className:`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${t?"bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25":"bg-gray-800 text-slate-400 border border-slate-700 hover:bg-gray-700"}`,children:e.jsx("span",{children:t?"✔ end_fill() Active":"⭕ Wireframe Only (No Fill)"})}),e.jsx("div",{className:"flex bg-gray-900 p-1 rounded-xl border border-slate-700",children:["pentagon","star","house"].map(r=>e.jsx("button",{onClick:()=>o(r),className:`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition cursor-pointer ${s===r?"bg-sky-500 text-white":"text-slate-400 hover:text-white"}`,children:r},r))})]})]}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 700 220",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-3xl h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"680",height:"200",rx:"12",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),s==="pentagon"&&e.jsxs("g",{transform:"translate(350, 110)",children:[e.jsx("polygon",{points:"0,-75 71,-23 44,61 -44,61 -71,-23",fill:t?"#065f46":"none",stroke:"#34d399",strokeWidth:"4",strokeLinejoin:"round"}),e.jsx("text",{x:"0",y:"5",fill:"#ffffff",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:t?"Filled Pentagon":"Wireframe Pentagon"}),e.jsx("text",{x:"0",y:"25",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:t?"fillcolor('#065f46')":"begin_fill() omitted"})]}),s==="star"&&e.jsxs("g",{transform:"translate(350, 115)",children:[e.jsx("polygon",{points:"0,-70 20,-20 70,-20 30,10 45,60 0,30 -45,60 -30,10 -70,-20 -20,-20",fill:t?"#d97706":"none",stroke:"#fbbf24",strokeWidth:"3",strokeLinejoin:"round"}),e.jsxs("text",{x:"0",y:"85",fill:"#fbbf24",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:["5-Pointed Star (",t?"Solid Fill":"Hollow Stroke",")"]})]}),s==="house"&&e.jsxs("g",{transform:"translate(350, 120)",children:[e.jsx("rect",{x:"-80",y:"-30",width:"160",height:"80",fill:t?"#0369a1":"none",stroke:"#38bdf8",strokeWidth:"3"}),e.jsx("polygon",{points:"-95,-30 0,-85 95,-30",fill:t?"#be123c":"none",stroke:"#f43f5e",strokeWidth:"3"}),e.jsx("rect",{x:"-20",y:"10",width:"40",height:"40",fill:t?"#b45309":"none",stroke:"#fbbf24",strokeWidth:"2"}),e.jsx("text",{x:"0",y:"75",fill:"#94a3b8",fontSize:"11",textAnchor:"middle",children:"Composite Multi-Part Fills"})]})]})})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Fill Mechanics Method Prototypes"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method Name"}),e.jsx("th",{className:"py-3 px-4",children:"Return Type"}),e.jsx("th",{className:"py-3 px-4",children:"Functionality"}),e.jsx("th",{className:"py-3 px-4",children:"Code Pattern"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:i.map((r,n)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 font-bold text-xs",children:r.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-emerald-400 text-xs",children:r.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:r.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-sky-300 text-xs",children:r.usage})]},n))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Practical Python Fill Mechanics Code Files"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(a,{fileModule:H,title:"fill_mechanics_basic.py",highlightLines:[18,19,23,29,33]}),e.jsx(a,{fileModule:P,title:"multi_color_house_composite.py",highlightLines:[18,24,29,34,39,45]}),e.jsx(a,{fileModule:R,title:"star_polygon_winding_fill.py",highlightLines:[18,22,27,31]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-amber-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Jadavpur Architecture Project: Village Landscape"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mamata and Mahima design a detailed landscape scene with hills, trees, and cottages. By isolating each component with its own ",e.jsx("code",{className:"text-amber-300 font-mono",children:"begin_fill()"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"end_fill()"})," pair, they compose multi-layered scenes without color bleeding."]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-teal-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🇮🇳"})," Barrackpore National Pride: Tiranga Flag Generator"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Debangshu codes the Indian National Flag in Python Turtle. He renders three distinct filled rectangles (Saffron, White, Green) and overlays the 24-spoke navy blue Ashoka Chakra in the center with mathematical precision."})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Fill Mechanics Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Forgetting end_fill()"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-amber-300",children:"begin_fill()"})," without ",e.jsx("code",{className:"text-emerald-300",children:"end_fill()"})," leaves the polygon buffer open and no color will ever render!"]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Shared Fill Across Multiple Shapes"}),e.jsxs("p",{className:"text-slate-400",children:["Moving to a second shape before calling ",e.jsx("code",{className:"text-emerald-300",children:"end_fill()"})," joins both shapes into one distorted, merged polygon fill."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Changing fillcolor After end_fill()"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-sky-300",children:"fillcolor()"})," must be set *before* or during the fill path; changing it after has zero effect on the completed shape."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Winding Rule Surprises in Star Shapes"}),e.jsx("p",{className:"text-slate-400",children:"Self-intersecting paths may leave inner star holes uncolored due to the even-odd parity rule. Use convex outer vertices for solid stars."})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-emerald-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know the 3-step fill sequence: fillcolor() → begin_fill() → draw → end_fill()","I understand that end_fill() automatically closes unclosed polygon endpoints","I can check whether a fill is currently active using the t.filling() boolean query","I know to isolate each sub-component in composite illustrations with its own fill pair","I understand how the even-odd winding rule behaves with self-intersecting stars","I can create borderless solid color fills by matching pencolor to fillcolor"].map((r,n)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:r})]},n))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," Why 2D vector graphic formats (SVG) separate path strokes (`stroke`) from interior area fills (`fill`)."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How calling ",e.jsx("code",{className:"text-sky-300",children:"t.circle(r)"})," inside ",e.jsx("code",{className:"text-sky-300",children:"begin_fill()"})," and ",e.jsx("code",{className:"text-sky-300",children:"end_fill()"})," renders perfectly smooth solid disks."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Build a crescent moon by drawing a large white circle, then overlaying an offset circle filled with the dark canvas background color!"]})]}),e.jsxs("div",{className:"bg-purple-900/20 rounded-2xl p-5 border border-purple-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-purple-300",children:"🚀 Expert Mindset"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In game engines and vector rasterizers, polygon rasterization converts vector vertex coordinates into filled pixel buffers via scanline or triangulation algorithms. In Turtle, mastering ",e.jsx("code",{className:"text-purple-300 font-mono",children:"begin_fill()"})," and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"end_fill()"})," gives you the foundational mental model for sprite rendering, CAD solid modeling, and procedural vector geometry."]})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(p,{title:"Turtle Fill Mechanics FAQs",questions:D})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(h,{content:M,title:"Topic 3: Turtle Fill Mechanics Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic3_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(u,{note:"When we build graphic applications at Coder & AccoTax in Barrackpore and Kolkata, students often forget that Turtle connects the beginning and end of a fill with an invisible straight line. I always remind students: 'Every begin_fill() MUST have its own end_fill() before you pick up the pen to start the next shape!' Once students master modular component fills, they can build stunning castles, solar systems, and interactive board games."})})]})]})},te=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})),O=[{question:"What does screen.setup(width, height) do in Python Turtle?",shortAnswer:"Sets the dimensions and optional position of the Turtle graphics window on the desktop.",explanation:"setup() configures the initial size of the OS application window in pixels or fractional percentages.",hint:"Which method initializes the window's pixel dimensions?",level:"basic",codeExample:`screen = turtle.Screen()
screen.setup(width=800, height=600)`},{question:"How do you set a custom title bar caption for the graphics window?",shortAnswer:"Using `screen.title('Your Title Text')`.",explanation:"title() updates the top operating system window frame caption string.",hint:"What method sets the text in the window title bar?",level:"basic",codeExample:"screen.title('AccoTax Graphics Studio - Barrackpore')"},{question:"How do you set the canvas background color in Turtle?",shortAnswer:"Using `screen.bgcolor(color)`.",explanation:"bgcolor() accepts color names, hex codes, or RGB tuples to fill the canvas background.",hint:"What method modifies the background color?",level:"basic",codeExample:"screen.bgcolor('#020617')"},{question:"What is the difference between `screen.setup()` and `screen.screensize()`?",shortAnswer:"setup() controls the outer OS viewport window size; screensize() controls the scrollable canvas drawing area inside.",explanation:"screensize defines the internal world coordinate bounds, which can be larger than the visible window.",hint:"One defines the outer window, the other defines the internal canvas.",level:"moderate",codeExample:`screen.setup(800, 600)      # Outer window
screen.screensize(1600, 1200) # Inner scrollable canvas`},{question:"How do you query the visible window width and height dynamically?",shortAnswer:"Using `screen.window_width()` and `screen.window_height()`.",explanation:"These methods return the active viewport dimensions in integer pixels.",hint:"What getter methods return window width and height?",level:"basic",codeExample:`w = screen.window_width()
h = screen.window_height()`},{question:"What coordinate bounds exist for a window created with `screen.setup(800, 600)`?",shortAnswer:"X-axis spans from -400 to +400; Y-axis spans from -300 to +300 with (0,0) at the center.",explanation:"Turtle uses a centered Cartesian coordinate plane where origin (0,0) is in the exact middle.",hint:"How is the center origin (0,0) related to window width and height?",level:"basic",codeExample:"# Left: -400, Right: +400, Top: +300, Bottom: -300"},{question:"What do the optional `startx` and `starty` parameters in `screen.setup()` control?",shortAnswer:"The desktop screen pixel position where the window opens.",explanation:"startx/starty position the top-left corner of the window relative to the monitor display.",hint:"What parameters position the window on the physical monitor screen?",level:"moderate",codeExample:"screen.setup(600, 400, startx=50, starty=50)"},{question:"Can percentage fractions like `screen.setup(0.8, 0.8)` be used?",shortAnswer:"Yes, float values between 0.0 and 1.0 represent fractions of the total monitor resolution.",explanation:"setup(0.8, 0.8) opens a window taking up 80% of the screen width and height.",hint:"Can setup() accept decimals between 0.0 and 1.0?",level:"moderate",codeExample:"screen.setup(0.75, 0.75) # 75% of monitor resolution"},{question:"How do you set a background image file in Turtle?",shortAnswer:"Using `screen.bgpic('image.gif')`.",explanation:"bgpic() loads and centers a GIF image as the canvas backdrop.",hint:"What image format does standard Tkinter Turtle support for bgpic()?",level:"moderate",codeExample:"screen.bgpic('space_background.gif')"},{question:"Why does `screen.bgpic()` only support GIF images in default Python?",shortAnswer:"Because Tkinter's underlying PhotoImage class natively supports only GIF and PPM/PGM formats without PIL/Pillow.",explanation:"To load PNG/JPEG images, the Pillow library is required to convert image data first.",hint:"What format limitation exists in standard Tkinter PhotoImage?",level:"advanced",codeExample:"# Standard Turtle supports .gif backgrounds"},{question:"How do you remove a background image previously loaded with `bgpic()`?",shortAnswer:"Call `screen.bgpic('nopic')`.",explanation:"Passing the special keyword string 'nopic' clears the background image.",hint:"What special string keyword removes the background picture?",level:"moderate",codeExample:"screen.bgpic('nopic')"},{question:"How do you calculate margin coordinates dynamically for any screen size?",shortAnswer:"Use `margin_x = screen.window_width() // 2 - padding`.",explanation:"Dynamic bounds calculation prevents hardcoded coordinate clipping across different screen setups.",hint:"How do you find the edge of the screen using window_width?",level:"moderate",codeExample:"edge_x = screen.window_width() // 2 - 20"},{question:"What happens if a turtle travels past the visible window boundary?",shortAnswer:"The turtle continues drawing in off-screen coordinate space; lines can be viewed by scrolling if screensize is larger.",explanation:"Turtle coordinates are unbounded mathematical floats; the window is merely a viewing portal.",hint:"Does Turtle crash if it moves off-screen?",level:"basic",codeExample:"t.goto(1000, 1000) # Continues drawing off-screen"},{question:"What is `screen.setworldcoordinates(llx, lly, urx, ury)`?",shortAnswer:"Remaps the canvas coordinate system to custom user-defined axes (lower-left and upper-right points).",explanation:"Allows placing (0,0) at the bottom-left corner for standard mathematical plotting or custom scales.",hint:"Which method remaps origin (0,0) from the center to custom bounds?",level:"expert",codeExample:"screen.setworldcoordinates(0, 0, 100, 100) # (0,0) is now bottom-left!"},{question:"Why should `screen.tracer(0)` be used when drawing complex procedural backgrounds?",shortAnswer:"To disable frame-by-frame animation delays and render thousands of background elements instantly.",explanation:"tracer(0) pauses visual redraws until `screen.update()` is called.",hint:"How do you render complex backdrops without watching every individual line?",level:"moderate",codeExample:`screen.tracer(0)
# draw 200 stars
screen.update()`},{question:"How do you query the current background color of the screen?",shortAnswer:"Call `screen.bgcolor()` with no arguments.",explanation:"Returns the active background color string or RGB tuple.",hint:"How do getters work for screen properties?",level:"basic",codeExample:"bg = screen.bgcolor()"},{question:"How do you draw a border frame along the exact perimeter of the window?",shortAnswer:"Calculate `hw = screen.window_width()//2 - 10` and `hh = screen.window_height()//2 - 10` and draw a rectangle.",explanation:"Using dynamic half-dimensions creates responsive canvas framing.",hint:"How do half-width and half-height define the window perimeter?",level:"moderate",codeExample:"# Responsive canvas perimeter border"},{question:"Does `turtle.clearscreen()` reset window dimensions or background color?",shortAnswer:"It deletes all drawings and resets background color back to white.",explanation:"clearscreen() completely resets the screen back to initial factory state.",hint:"Does clearscreen reset the canvas background?",level:"moderate",codeExample:"screen.clearscreen()"},{question:"What is the difference between `t.clear()` and `screen.clearscreen()`?",shortAnswer:"`t.clear()` removes drawings made by that turtle; `screen.clearscreen()` resets the entire canvas and all turtles.",explanation:"t.clear() is turtle-scoped, while clearscreen() is canvas-wide.",hint:"Which one resets all turtles and the background color?",level:"basic",codeExample:`t.clear()           # Local to turtle
screen.clearscreen() # Global canvas reset`},{question:"How do you create a split dual-color canvas background (half blue sky, half green grass)?",shortAnswer:"Draw two filled rectangles covering the top half and bottom half of the screen coordinates.",explanation:"Drawing large background shapes over coordinates [-hw, 0] to [hw, hh] creates multi-tone environments.",hint:"How do you draw horizon landscapes in Turtle?",level:"moderate",codeExample:"# Sky rectangle (Y > 0) + Grass rectangle (Y < 0)"},{question:"Can multiple windows be opened simultaneously in standard Turtle?",shortAnswer:"Standard Turtle module is built around a single Screen singleton per process.",explanation:"Tkinter Turtle manages one active root window; for multiple canvases, direct Tkinter Canvas widgets are used.",hint:"Is Screen a singleton or can you instantiate multiple screens?",level:"advanced",codeExample:"# Standard Turtle uses single Screen singleton"},{question:"How do you access the underlying Tkinter canvas object from Turtle?",shortAnswer:"Using `screen.getcanvas()` or `screen.cv`.",explanation:"Returns the native tkinter.Canvas object, enabling low-level Tkinter widget bindings.",hint:"What method exposes the underlying Tkinter widget?",level:"expert",codeExample:"tk_canvas = screen.getcanvas()"},{question:"How do you hide the operating system mouse cursor over the canvas?",shortAnswer:"Using `screen.getcanvas().config(cursor='none')`.",explanation:"Configuring the Tkinter canvas cursor attribute to 'none' hides the cursor for fullscreen game modes.",hint:"How do you configure Tkinter widget cursor properties?",level:"expert",codeExample:"screen.getcanvas().config(cursor='none')"},{question:"How do you maximize or make the window fullscreen in Turtle?",shortAnswer:"Using `screen.setup(1.0, 1.0)` or `screen.getcanvas().winfo_toplevel().attributes('-fullscreen', True)`.",explanation:"Passing 1.0 fractions to setup() or configuring the toplevel window attributes enables fullscreen display.",hint:"What fraction in setup() scales to full monitor size?",level:"advanced",codeExample:"screen.setup(1.0, 1.0)"},{question:"What is the default size of the Turtle canvas if `screen.setup()` is omitted?",shortAnswer:"50% width and 75% height of the monitor display.",explanation:"Default Turtle initialization calculates window dimensions based on display resolution.",hint:"Does Turtle pick a default percentage size if setup() is not called?",level:"basic",codeExample:"# Default setup is (0.5, 0.75)"},{question:"How do you draw a coordinate grid overlay with labeled axis numbers?",shortAnswer:"Loop across X and Y coordinate intervals with `t.goto()` and `t.write()`.",explanation:"Drawing gridlines every 50px creates a mathematical plotting workspace for students.",hint:"How do step loops draw evenly spaced axis lines?",level:"advanced",codeExample:"for x in range(-300, 301, 50): # draw vertical line"},{question:"How do you prevent the window from closing until the user clicks it?",shortAnswer:"Using `screen.exitonclick()`.",explanation:"exitonclick() binds the left mouse button to window termination and starts the mainloop.",hint:"What method exits when the user clicks anywhere on screen?",level:"basic",codeExample:"screen.exitonclick()"},{question:"What is the role of `screen.resetscreen()`?",shortAnswer:"Reinitializes all turtles on canvas back to origin (0,0) and initial headings.",explanation:"Resets all artist objects while preserving window setup.",hint:"What method resets all turtles back to starting position?",level:"moderate",codeExample:"screen.resetscreen()"},{question:"Why should `bgcolor()` be called before drawing foreground shapes?",shortAnswer:"To set the canvas color upfront and avoid visual flickering when background updates.",explanation:"Setting canvas properties first establishes the design theme before vector rendering begins.",hint:"Why should background be configured before foreground?",level:"basic",codeExample:"# Setup → bgcolor → draw geometry → done"},{question:"What is the summary golden rule of canvas window design?",shortAnswer:"Always configure `setup()`, `title()`, and `bgcolor()` in the initial initialization block, and use dynamic coordinate math (`window_width() // 2`) for responsive layouts.",explanation:"This guarantees professional presentation and prevents hardcoded boundary clipping on different screen resolutions.",hint:"What sequence guarantees clean window presentation?",level:"basic",codeExample:"# 1. screen.setup() → 2. screen.title() → 3. screen.bgcolor()"}],B=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 4 - Background canvas design and window customization\r
File: canvas_setup_and_window_customization.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates complete canvas window configuration:\r
- screen.setup(width, height, startx, starty)\r
- screen.title(title_string)\r
- screen.bgcolor(color)\r
- screen.screensize(canvwidth, canvheight)\r
"""\r
\r
import turtle\r
\r
def customize_canvas_window():\r
    # 1. Obtain the Screen singleton\r
    screen = turtle.Screen()\r
\r
    # 2. Window title and dimensions (800x600 centered on screen)\r
    screen.title("Deep Space Canvas Studio - Coder & AccoTax Barrackpore")\r
    screen.setup(width=800, height=600, startx=100, starty=100)\r
\r
    # 3. Canvas background color\r
    screen.bgcolor("#020617")  # Slate 950 deep cosmic blue\r
\r
    # 4. Logical scrollable world coordinate canvas\r
    screen.screensize(canvwidth=1200, canvheight=900, bg="#020617")\r
\r
    # 5. Draw decorative golden frame along screen margins\r
    t = turtle.Turtle()\r
    t.speed(0)\r
    t.hideturtle()\r
    t.color("#fbbf24")\r
    t.pensize(2)\r
\r
    t.penup(); t.goto(-380, 280); t.pendown()\r
    for _ in range(2):\r
        t.forward(760)\r
        t.right(90)\r
        t.forward(560)\r
        t.right(90)\r
\r
    # Title header text\r
    t.penup(); t.goto(0, 240)\r
    t.write("PROFESSIONAL CANVAS STYLING", align="center", font=("Arial", 14, "bold"))\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    customize_canvas_window()\r
`,U=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 4 - Background canvas design and window customization\r
File: dark_theme_space_backdrop.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates procedural night sky generation with random star fields,\r
nebula gradients, and moon glow across a dark custom canvas.\r
"""\r
\r
import turtle\r
import random\r
\r
def generate_cosmic_backdrop():\r
    screen = turtle.Screen()\r
    screen.title("Procedural Starfield Backdrop - Coder & AccoTax")\r
    screen.bgcolor("#030712")  # Deep space black\r
    screen.setup(width=750, height=600)\r
    screen.tracer(0)  # Instant generation\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    # 1. Scatter 100 random twinkling stars\r
    star_colors = ["#ffffff", "#fef08a", "#93c5fd", "#f472b6"]\r
    for _ in range(100):\r
        t.penup()\r
        x = random.randint(-360, 360)\r
        y = random.randint(-280, 280)\r
        t.goto(x, y)\r
        star_size = random.choice([2, 3, 4])\r
        t.dot(star_size, random.choice(star_colors))\r
\r
    # 2. Glowing Moon at Top-Right\r
    t.penup(); t.goto(220, 160); t.pendown()\r
    t.color("#fef9c3", "#fef08a")  # Pale yellow moon\r
    t.begin_fill()\r
    t.circle(45)\r
    t.end_fill()\r
\r
    # Render all vectors immediately\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    generate_cosmic_backdrop()\r
`,G=`"""\r
Module: 005_002_turtle-design\r
Topic: Topic 4 - Background canvas design and window customization\r
File: screen_dimension_and_scroll_canvas.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates querying window geometry attributes and understanding the distinction\r
between physical viewport window (setup) and logical canvas world (screensize).\r
"""\r
\r
import turtle\r
\r
def inspect_canvas_geometry():\r
    screen = turtle.Screen()\r
    screen.title("Geometry Inspector - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
\r
    # Set viewport to 700x500\r
    screen.setup(width=700, height=500)\r
\r
    # Query active screen properties\r
    win_w = screen.window_width()\r
    win_h = screen.window_height()\r
\r
    print("Screen Geometry Attributes:")\r
    print(f"  Viewport Width : {win_w}px (Half bounds: -{win_w//2} to +{win_w//2})")\r
    print(f"  Viewport Height: {win_h}px (Half bounds: -{win_h//2} to +{win_h//2})")\r
\r
    t = turtle.Turtle()\r
    t.color("#38bdf8")\r
    t.pensize(2)\r
\r
    # Draw Crosshair Center Lines\r
    t.penup(); t.goto(-win_w // 2, 0); t.pendown(); t.goto(win_w // 2, 0)\r
    t.penup(); t.goto(0, -win_h // 2); t.pendown(); t.goto(0, win_h // 2)\r
\r
    # Label Origin and Bounds\r
    t.penup(); t.goto(10, 10)\r
    t.write("Origin (0, 0)", font=("Arial", 11, "bold"))\r
\r
    t.hideturtle()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    inspect_canvas_geometry()\r
`,V=`================================================================================\r
  TOPIC 4: BACKGROUND CANVAS DESIGN AND WINDOW CUSTOMIZATION\r
  MODULE: 005_002 - Turtle Design & Aesthetic Customization\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS CANVAS WINDOW CUSTOMIZATION?\r
--------------------------------------------------------------------------------\r
The canvas window is the graphical viewport hosting all turtle drawing operations.\r
Customizing the window provides proper framing, branding, and color harmony:\r
\r
1. \`screen.setup(width, height, startx, starty)\`:\r
   - \`width\`, \`height\`: Viewport dimensions in integer pixels or float percentages.\r
   - \`startx\`, \`starty\`: Optional pixel position on the physical desktop monitor.\r
\r
2. \`screen.title("Title Text")\`:\r
   - Changes the OS title bar caption text.\r
\r
3. \`screen.bgcolor(color)\`:\r
   - Sets the background color of the canvas using names, hex codes, or RGB tuples.\r
\r
4. \`screen.screensize(canvwidth, canvheight, bg)\`:\r
   - Sets the internal scrollable canvas size (independent of the outer viewport).\r
\r
5. \`screen.window_width()\` and \`screen.window_height()\`:\r
   - Return active viewport dimensions in pixels.\r
\r
2. VIEWPORT VS LOGICAL CANVAS WORLD\r
--------------------------------------------------------------------------------\r
- \`screen.setup(800, 600)\`: Defines how large the OS window appears on screen.\r
  Coordinate space spans from X: [-400, +400] and Y: [-300, +300].\r
- \`screen.screensize(1600, 1200)\`: Defines how large the scrollable drawing area\r
  is inside that window.\r
\r
3. BEST PRACTICES FOR CANVAS STYLING\r
--------------------------------------------------------------------------------\r
- Always call \`screen.setup()\` and \`screen.title()\` as the first two statements\r
  after \`turtle.Screen()\` creation.\r
- Prefer modern dark theme backgrounds (e.g. \`"#020617"\`, \`"#0f172a"\`) to make\r
  vibrant vector lines stand out with high visual contrast.\r
- Calculate coordinate bounds dynamically using \`screen.window_width() // 2\`\r
  for responsive margin positioning.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================\r
`,Y=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes starTwinkle {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}
`,$=()=>{const[t,l]=d.useState("cosmic"),s=800,o=600,i=[{name:"screen.setup(width, height, startx, starty)",returnType:"None",purpose:"Configures physical OS window viewport dimensions and desktop monitor position.",usage:"screen.setup(800, 600, startx=100, starty=100)"},{name:"screen.title(titlestring)",returnType:"None",purpose:"Sets the text caption in the top OS window frame header.",usage:"screen.title('AccoTax Graphics Studio')"},{name:"screen.bgcolor(color)",returnType:"str / tuple / None",purpose:"Sets or queries the background canvas color.",usage:"screen.bgcolor('#020617')"},{name:"screen.screensize(canvwidth, canvheight, bg)",returnType:"tuple / None",purpose:"Sets the scrollable world coordinate canvas dimensions inside the window.",usage:"screen.screensize(1600, 1200)"}],r={cosmic:{bg:"#020617",border:"#38bdf8",star:"#fbbf24",label:"Cosmic Dark (Slate 950)"},cyberpunk:{bg:"#180828",border:"#f43f5e",star:"#34d399",label:"Cyberpunk Neon (#180828)"},blueprint:{bg:"#0c2340",border:"#60a5fa",star:"#93c5fd",label:"Architectural Blueprint"}};return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_002 · Turtle Design & Aesthetic Customization · Topic 4"}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent",children:["Canvas Design & ",e.jsx("span",{className:"font-mono",children:"Screen()"})," Window Customization"]}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Frame your vector artwork with professional window styling. Learn how to configure dimensions with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"setup()"}),", brand title headers, set cosmic dark themes with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"bgcolor()"}),", and master Cartesian coordinate boundaries."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🖼️ setup(width, height)"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌌 Procedural Backdrops"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"📐 Viewport vs Canvas World"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Interactive Window & Canvas Bounds Studio"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Switch canvas themes and explore Cartesian coordinate limits based on active window dimensions."})]}),e.jsx("div",{className:"flex items-center gap-2 flex-wrap",children:Object.keys(r).map(n=>e.jsx("button",{onClick:()=>l(n),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer capitalize ${t===n?"bg-sky-500 text-white shadow-lg shadow-sky-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:n},n))})]}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 700 240",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-3xl h-auto",children:[e.jsx("rect",{x:"20",y:"20",width:"660",height:"200",rx:"10",fill:r[t].bg,stroke:"#334155",strokeWidth:"2"}),e.jsx("rect",{x:"20",y:"20",width:"660",height:"30",rx:"10",fill:"#0f172a"}),e.jsx("circle",{cx:"40",cy:"35",r:"4.5",fill:"#f43f5e"}),e.jsx("circle",{cx:"55",cy:"35",r:"4.5",fill:"#fbbf24"}),e.jsx("circle",{cx:"70",cy:"35",r:"4.5",fill:"#34d399"}),e.jsx("text",{x:"350",y:"39",fill:"#94a3b8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:'screen.title("Deep Space Canvas Studio - Coder & AccoTax")'}),e.jsx("line",{x1:"50",y1:"135",x2:"650",y2:"135",stroke:"#475569",strokeWidth:"1",strokeDasharray:"3,3"}),e.jsx("line",{x1:"350",y1:"55",x2:"350",y2:"215",stroke:"#475569",strokeWidth:"1",strokeDasharray:"3,3"}),e.jsx("circle",{cx:"350",cy:"135",r:"4",fill:r[t].border}),e.jsx("text",{x:"360",y:"130",fill:r[t].border,fontSize:"11",fontWeight:"bold",children:"Origin (0,0)"}),e.jsxs("text",{x:"50",y:"150",fill:"#94a3b8",fontSize:"10",children:["X: -",s/2]}),e.jsxs("text",{x:"610",y:"150",fill:"#94a3b8",fontSize:"10",children:["X: +",s/2]}),e.jsxs("text",{x:"355",y:"70",fill:"#94a3b8",fontSize:"10",children:["Y: +",o/2]}),e.jsxs("text",{x:"355",y:"210",fill:"#94a3b8",fontSize:"10",children:["Y: -",o/2]}),e.jsx("circle",{cx:"350",cy:"135",r:"40",fill:"none",stroke:r[t].border,strokeWidth:"2"}),e.jsx("polygon",{points:"350,110 360,125 375,125 363,135 368,150 350,140 332,150 337,135 325,125 340,125",fill:r[t].star})]})})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Canvas Window Method Signatures"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method Name"}),e.jsx("th",{className:"py-3 px-4",children:"Return Type"}),e.jsx("th",{className:"py-3 px-4",children:"Functionality"}),e.jsx("th",{className:"py-3 px-4",children:"Code Pattern"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:i.map((n,c)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-sky-300 font-bold text-xs",children:n.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-emerald-400 text-xs",children:n.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:n.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:n.usage})]},c))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Canvas Setup Code Files"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(a,{fileModule:B,title:"canvas_setup_and_window_customization.py",highlightLines:[14,18,21,24]}),e.jsx(a,{fileModule:U,title:"dark_theme_space_backdrop.py",highlightLines:[14,16,17,24,34]}),e.jsx(a,{fileModule:G,title:"screen_dimension_and_scroll_canvas.py",highlightLines:[15,18,19,29,30]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-sky-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Jadavpur Astronomy Lab: Planetary Orbit Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Student Mamata models elliptical planetary orbits. By calling ",e.jsx("code",{className:"text-sky-300 font-mono",children:'screen.bgcolor("#030712")'})," and scattering 150 randomized star dots across the background with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"screen.tracer(0)"}),", she creates an immersive cosmic backdrop before launching real-time orbital animations."]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-purple-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎮"})," Barrackpore Arcade: Fullscreen Retro Pong Game"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu uses ",e.jsx("code",{className:"text-purple-300 font-mono",children:"screen.setup(800, 600)"})," with dynamically computed boundary walls (",e.jsx("code",{className:"text-slate-300 font-mono",children:"hw = screen.window_width() // 2"}),") to ensure paddles and the bouncing ball collide accurately on all student monitor resolutions."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Canvas Setup Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Calling setup() Late in Script"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-amber-300",children:"setup()"})," after drawing has begun can resize the window and trigger unwanted viewport recalculations. Always call it on line 2!"]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Hardcoding Coordinate Bounds"}),e.jsxs("p",{className:"text-slate-400",children:["Assuming the screen is always 400px wide leads to clipped shapes. Always calculate bounds dynamically with ",e.jsx("code",{className:"text-emerald-300",children:"screen.window_width() // 2"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Passing Non-GIF Images to bgpic()"}),e.jsxs("p",{className:"text-slate-400",children:["Standard Turtle only supports ",e.jsx("code",{className:"text-rose-300",children:".gif"})," backdrops. Passing a PNG or JPEG without PIL conversion raises a ",e.jsx("code",{className:"text-rose-300",children:"TclError"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Confusing setup() with screensize()"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-sky-300",children:"setup()"})," controls the outer application window, while ",e.jsx("code",{className:"text-amber-300",children:"screensize()"})," controls the inner scrollable canvas."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-emerald-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know how to configure window dimensions using screen.setup(width, height)","I can brand my application window title using screen.title('Caption')","I can set custom dark theme canvas backgrounds using screen.bgcolor('#020617')","I understand Cartesian bounds: X spans [-w/2, +w/2], Y spans [-h/2, +h/2]","I can query active viewport dimensions dynamically using window_width() and window_height()","I know that procedural backgrounds should be rendered with tracer(0) for speed"].map((n,c)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:n})]},c))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," Why professional video games always display custom window captions and themed backgrounds before rendering the main menu."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How setting fractional values like ",e.jsx("code",{className:"text-sky-300",children:"screen.setup(0.8, 0.8)"})," creates a responsive window that adapts to 1080p, 2K, and 4K displays automatically."]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Use ",e.jsx("code",{className:"text-amber-300",children:"screen.setworldcoordinates(0, 0, 100, 100)"})," to map the screen into a percentage-based 0-100 coordinate grid!"]})]}),e.jsxs("div",{className:"bg-purple-900/20 rounded-2xl p-5 border border-purple-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-purple-300",children:"🚀 Expert Mindset"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Every GUI framework—from desktop Tkinter and Qt to web HTML Canvas and mobile game engines—begins with ",e.jsx("strong",{children:"Viewport Configuration & World Space Mapping"}),". In Turtle, mastering ",e.jsx("code",{className:"text-purple-300 font-mono",children:"setup()"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"screensize()"}),", and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"bgcolor()"})," provides the architectural mental model for responsive 2D coordinate spaces and camera viewports."]})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(p,{title:"Canvas Design & Window Customization FAQs",questions:O})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(h,{content:V,title:"Topic 4: Canvas Design & Window Setup Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic4_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(u,{note:"When we teach graphic design and game development at Coder & AccoTax in Barrackpore and Kolkata, the first habit I instill in students is: 'Never settle for default white canvas windows!' A customized window title, tailored resolution (800x600), and sleek dark background immediately transform a student assignment into a polished, professional software showcase."})})]})]})},ne=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"}));export{Q as T,Z as a,ee as b,te as c,ne as d};
