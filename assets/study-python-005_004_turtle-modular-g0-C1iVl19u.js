import{b as i,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as b,P as _,T as v}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as p}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const W=[{question:"What is the primary benefit of wrapping drawing commands inside a Python function?",shortAnswer:"Reusability, parameterization, and eliminating code duplication.",explanation:"Functions allow you to draw the same shape in any size, position, and color with a single line call.",hint:"What principle eliminates copy-pasting drawing code?",level:"basic",codeExample:"def draw_circle(t, x, y, radius): ..."},{question:"Why should a drawing function accept the turtle instance `t` as its first parameter?",shortAnswer:"It allows the function to operate on any turtle instance and avoids reliance on global state.",explanation:"Passing the turtle object explicitly makes the function pure, decoupled, and testable.",hint:"Why avoid using global turtle variables in functions?",level:"basic",codeExample:"def draw_square(t, x, y, size): ..."},{question:"What should always be done before moving the turtle to `(x, y)` inside a shape function?",shortAnswer:"Call `t.penup()`.",explanation:"Calling `penup()` prevents unwanted stray drag lines across the canvas when repositioning.",hint:"How do you avoid drawing unwanted lines during repositioning?",level:"basic",codeExample:`t.penup()
t.goto(x, y)
t.pendown()`},{question:"Why is resetting the heading with `t.setheading(0)` important inside a modular drawing function?",shortAnswer:"It guarantees that the shape is drawn upright regardless of what angle the previous function left the turtle at.",explanation:"Enforcing a known initial heading ensures predictable, repeatable geometry.",hint:"How do you ensure shapes don't end up drawn tilted?",level:"basic",codeExample:"t.setheading(0)"},{question:"What is a Composite Drawing Function?",shortAnswer:"A high-level function that draws complex objects by calling simpler atomic functions.",explanation:"For example, `draw_house()` calls `draw_rectangle()` for walls, `draw_triangle()` for roof, and `draw_square()` for windows.",hint:"What do you call a function that combines smaller drawing functions?",level:"moderate",codeExample:`def draw_house(t, x, y, size):
    draw_rectangle(t, x, y, size, size*0.8)
    draw_roof(t, x, y+size*0.8, size)`},{question:"How do default parameter values improve drawing function design in Python?",shortAnswer:"They provide sensible standard sizes and colors while allowing callers to override them when needed.",explanation:"Default arguments reduce boilerplate while preserving maximum flexibility.",hint:"How can function arguments have fallback values?",level:"moderate",codeExample:"def draw_star(t, x, y, size=50, color='gold'): ..."},{question:"How does procedural composition help in drawing entire landscapes?",shortAnswer:"It allows a `main()` function to orchestrate loops over coordinate lists, placing houses, stars, and trees across the canvas.",explanation:"Separating scene layout data from shape rendering logic creates clean, scalable graphic programs.",hint:"How do you render a village with 5 houses and 20 stars cleanly?",level:"moderate",codeExample:`for x, y in star_coords:
    draw_star(t, x, y, size=15)`},{question:"What is the DRY principle and how does it apply to Turtle graphics?",shortAnswer:"'Don't Repeat Yourself' — every unique shape logic should exist in one authoritative function.",explanation:"If you need to change how a roof or star is drawn, you edit one function instead of 50 copy-pasted lines.",hint:"What acronym represents avoiding code duplication?",level:"basic",codeExample:"# DRY: Define draw_tree() once, call it 10 times"},{question:"Why should `screen.update()` typically be kept outside drawing functions?",shortAnswer:"Drawing functions should focus purely on geometry; buffer flushing is the responsibility of the scene orchestrator.",explanation:"Calling `screen.update()` inside every small helper function destroys the performance gains of double buffering.",hint:"Where should screen buffer updates be handled?",level:"moderate",codeExample:"# Keep screen.update() in main() loop"},{question:"What is the recommended coordinate origin convention for a shape function?",shortAnswer:"Bottom-left corner or geometric center `(x, y)`.",explanation:"Consistently choosing bottom-left or center ensures intuitive spatial layout when combining shapes.",hint:"What standard reference points are used for shape anchors?",level:"moderate",codeExample:"# (x, y) = bottom-left anchor"},{question:"How do you calculate relative child element offsets inside a composite shape like `draw_house`?",shortAnswer:"Multiply the base `size` parameter by proportional factors (e.g. `door_width = size * 0.25`).",explanation:"Proportional scaling ensures the door and windows scale harmoniously whenever the house size changes.",hint:"How do you keep windows proportional when scaling a house?",level:"moderate",codeExample:`win_size = size * 0.2
win_x = x + size * 0.6`},{question:"What happens if a function forgets to call `t.end_fill()`?",shortAnswer:"The fill remains unclosed and bleeds unexpectedly into shapes drawn by subsequent functions.",explanation:"Every `begin_fill()` must have a matching `end_fill()` in the same function scope.",hint:"What happens if begin_fill() is never closed?",level:"basic",codeExample:`t.begin_fill()
# ... draw ...
t.end_fill()  # Required`},{question:"How can you pass keyword arguments `**kwargs` into Turtle drawing functions?",shortAnswer:"Use `**kwargs` to forward optional pen and style configurations to underlying turtle methods.",explanation:"Keyword forwarding allows callers to specify pensize, speed, and capstyle dynamically.",hint:"How do you accept arbitrary styling arguments in Python?",level:"advanced",codeExample:"def draw_circle(t, x, y, r, **styles): ..."},{question:"How does functional decomposition simplify debugging in graphical programs?",shortAnswer:"If a window is drawn crooked, you only need to inspect and isolate `draw_window()`, rather than scrolling through 500 lines of code.",explanation:"Isolating visual components makes unit testing and visual debugging fast and pinpointed.",hint:"Why is modular code easier to debug?",level:"moderate",codeExample:"# Test draw_window(t, 0, 0, 50) in isolation"},{question:"How do you draw a polygon with an arbitrary number of sides `n` using a single function?",shortAnswer:"Loop `n` times with `forward(size)` and `left(360 / n)`.",explanation:"The exterior angle rule enables a single function `draw_regular_polygon(t, x, y, n, size)` to draw triangles, squares, octagons, etc.",hint:"What function can draw any regular polygon?",level:"moderate",codeExample:`def draw_polygon(t, x, y, n, size):
    # loop n times with turn 360/n`},{question:"Why is hardcoding coordinates inside drawing functions considered a severe anti-pattern?",shortAnswer:"Because it prevents drawing the shape anywhere else on the canvas.",explanation:"Hardcoded coordinates make functions completely non-reusable across different scenes.",hint:"Why should (x, y) coordinates always be passed as parameters?",level:"basic",codeExample:`# BAD: t.goto(100, 200)
# GOOD: t.goto(x, y)`},{question:"How do you document a reusable drawing function using Python Docstrings?",shortAnswer:'Use triple quotes `"""` beneath the `def` statement describing parameters, coordinate anchor, and side effects.',explanation:"Clear docstrings help other developers and IDE autocomplete understand required inputs.",hint:"What standard documentation format describes function parameters in Python?",level:"moderate",codeExample:`def draw_star(t, x, y, size):
    """Draws a 5-pointed star at (x,y)."""`},{question:"How do you test a drawing function independently in its own file?",shortAnswer:"Place unit test code inside `if __name__ == '__main__':` block.",explanation:"This allows the file to be imported as a library module without executing test drawings immediately.",hint:"What Python idiom allows a file to be both a module and a script?",level:"moderate",codeExample:`if __name__ == '__main__':
    main()`},{question:"What is the single-responsibility principle (SRP) in graphics programming?",shortAnswer:"Each function should do exactly one thing well (e.g. `draw_door` only draws a door).",explanation:"Small, single-purpose functions are easiest to reuse, compose, and maintain.",hint:"What software principle states each unit should have one clear job?",level:"advanced",codeExample:"# draw_door, draw_window, draw_chimney"},{question:"How do you create an arch or rounded doorway in a modular house function?",shortAnswer:"Draw vertical side rectangles and top it with `t.circle(radius, extent=180)`.",explanation:"Combining linear lines with partial circle arcs produces classic architectural arches.",hint:"What parameter in turtle.circle draws half a circle for an arch?",level:"advanced",codeExample:"t.circle(radius, 180)"},{question:"How can list unpacking `*coords` be used to render multiple trees efficiently?",shortAnswer:"Store coordinates as `[(x1, y1), (x2, y2)]` and call `draw_tree(t, *pt)` in a loop.",explanation:"Unpacking tuples cleanly separates coordinate datasets from rendering calls.",hint:"How do you unpack (x, y) tuples into function arguments in Python?",level:"moderate",codeExample:`for pt in tree_coords:
    draw_tree(t, *pt)`},{question:"What is the difference between absolute positioning `goto(x, y)` and relative movement `forward(d)` inside shape functions?",shortAnswer:"Absolute positioning sets the starting anchor `(x, y)`; relative movement constructs the shape perimeter from that anchor.",explanation:"Anchor positioning sets context; relative turtle geometry builds local shape features.",hint:"Which commands establish the starting position vs the outline?",level:"moderate",codeExample:`t.goto(x, y)  # Absolute anchor
t.forward(50)  # Relative stroke`},{question:"How do you draw a flower using modular functions?",shortAnswer:"Define `draw_petal()` and call it in a loop with radial rotation `t.left(360 / num_petals)`.",explanation:"Radial repetition of a modular petal function creates realistic floral geometry.",hint:"How do you compose a flower from a single petal function?",level:"moderate",codeExample:"for _ in range(8): draw_petal(t); t.left(45)"},{question:"How can functions return graphical metadata, such as bounding boxes?",shortAnswer:"A drawing function can return a tuple `(min_x, min_y, max_x, max_y)` indicating the shape's bounds.",explanation:"Returning bounding box metadata allows parent orchestrators to perform collision detection or alignment.",hint:"How can functions communicate shape boundaries back to the caller?",level:"advanced",codeExample:"return (x, y, x + width, y + height)"},{question:"Why should `pensize()` be parameterized with a default value?",shortAnswer:"So the caller can draw delicate hairline accents (pensize=1) or bold comic outlines (pensize=4).",explanation:"Parametric stroke weight gives the artist control over visual hierarchy.",hint:"Why allow customizable stroke thickness?",level:"basic",codeExample:"def draw_box(t, x, y, size, pensize=2): ..."},{question:"How do you draw a night cityscape using modular functions?",shortAnswer:"Loop across the x-axis, calling `draw_building(t, x, y, width, height, num_floors)` with randomized heights.",explanation:"Parameterized building functions make generating skyline silhouettes effortless.",hint:"How do you generate skyline silhouettes with modular functions?",level:"advanced",codeExample:`for x in range(-300, 300, 80):
    draw_building(t, x, -150, 70, random.randint(150, 300))`},{question:"What is functional recursion in Turtle graphics?",shortAnswer:"A function that calls itself with smaller parameter values to produce fractal structures like trees or snowflakes.",explanation:"Recursion is the natural mathematical extension of modular graphic functions.",hint:"What do you call a function that calls itself with decreasing scale?",level:"advanced",codeExample:`def draw_branch(t, length):
    draw_branch(t, length * 0.7)`},{question:"How do you handle color contrast between base walls and roofs in modular houses?",shortAnswer:"Provide distinct default parameters (e.g. wall='#3b82f6', roof='#ef4444') and validate contrast.",explanation:"Pairing complementary or high-contrast palette values ensures distinct visual silhouette recognition.",hint:"How do you ensure house components are visually distinct?",level:"moderate",codeExample:"draw_house(t, x, y, wall_color='skyblue', roof_color='crimson')"},{question:"Why is creating a custom graphics module (`shapes.py`) beneficial for large projects?",shortAnswer:"It allows multiple developers or scenes to `import shapes` and share a standardized library of geometric primitives.",explanation:"Module packaging fosters team collaboration, reusability, and clean project architecture.",hint:"Why organize drawing functions into an imported module?",level:"advanced",codeExample:"from shapes import draw_star, draw_house, draw_tree"},{question:"What is the 5-step checklist for writing a flawless reusable drawing function?",shortAnswer:"1. Accept `t, x, y, size` | 2. `t.penup(); t.goto(x, y)` | 3. `t.setheading(0)` | 4. `t.pendown()` | 5. Close `end_fill()`.",explanation:"Following these 5 steps guarantees reproducible, leak-free modular graphics anywhere on canvas.",hint:"What 5 steps guarantee clean modular drawing functions?",level:"basic",codeExample:"# 1. params | 2. goto | 3. heading | 4. pendown | 5. end_fill"}],D=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 0 - Writing reusable drawing functions\r
File: reusable_shapes_primitives.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates decomposing complex drawings into clean, parameterized,\r
reusable drawing primitive functions in Python Turtle.\r
"""\r
\r
import turtle\r
\r
def draw_square(t, x, y, size, fill_color, border_color="white"):\r
    """Draws a solid colored square positioned at bottom-left (x, y)."""\r
    t.penup()\r
    t.goto(x, y)\r
    t.setheading(0)\r
    t.pendown()\r
    t.color(border_color, fill_color)\r
    t.begin_fill()\r
    for _ in range(4):\r
        t.forward(size)\r
        t.left(90)\r
    t.end_fill()\r
\r
def draw_triangle(t, x, y, size, fill_color, border_color="white"):\r
    """Draws an equilateral triangle positioned at (x, y)."""\r
    t.penup()\r
    t.goto(x, y)\r
    t.setheading(0)\r
    t.pendown()\r
    t.color(border_color, fill_color)\r
    t.begin_fill()\r
    for _ in range(3):\r
        t.forward(size)\r
        t.left(120)\r
    t.end_fill()\r
\r
def draw_star(t, x, y, size, fill_color):\r
    """Draws a 5-pointed star centered approximately at (x, y)."""\r
    t.penup()\r
    t.goto(x, y)\r
    t.setheading(0)\r
    t.pendown()\r
    t.color(fill_color, fill_color)\r
    t.begin_fill()\r
    for _ in range(5):\r
        t.forward(size)\r
        t.right(144)\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Reusable Shape Primitives - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Draw reusable primitives at various coordinates\r
    draw_square(t, -220, -50, 90, "#38bdf8")\r
    draw_triangle(t, -60, -50, 100, "#f43f5e")\r
    draw_star(t, 120, 20, 100, "#fbbf24")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,M=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 0 - Writing reusable drawing functions\r
File: composite_house_builder.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates composite functional architecture: building a high-level \`draw_house()\`\r
function composed of reusable lower-level functions (\`draw_rectangle\`, \`draw_roof\`, \`draw_window\`).\r
"""\r
\r
import turtle\r
\r
def draw_rectangle(t, x, y, width, height, fill_color, border_color="white"):\r
    """Draws a parameterized rectangle."""\r
    t.penup()\r
    t.goto(x, y)\r
    t.setheading(0)\r
    t.pendown()\r
    t.color(border_color, fill_color)\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(width)\r
        t.left(90)\r
        t.forward(height)\r
        t.left(90)\r
    t.end_fill()\r
\r
def draw_roof(t, x, y, width, height, fill_color):\r
    """Draws a triangular roof over a house base."""\r
    t.penup()\r
    t.goto(x, y)\r
    t.pendown()\r
    t.color("white", fill_color)\r
    t.begin_fill()\r
    t.goto(x + width / 2, y + height)\r
    t.goto(x + width, y)\r
    t.goto(x, y)\r
    t.end_fill()\r
\r
def draw_house(t, x, y, size=100, wall_color="#3b82f6", roof_color="#ef4444"):\r
    """Draws a complete composite house with walls, roof, door, and window."""\r
    # 1. House Base Walls\r
    draw_rectangle(t, x, y, size, size * 0.8, wall_color)\r
\r
    # 2. Roof\r
    draw_roof(t, x - size * 0.1, y + size * 0.8, size * 1.2, size * 0.5, roof_color)\r
\r
    # 3. Door\r
    door_w, door_h = size * 0.25, size * 0.45\r
    draw_rectangle(t, x + size * 0.15, y, door_w, door_h, "#78350f")\r
\r
    # 4. Window\r
    win_size = size * 0.25\r
    draw_rectangle(t, x + size * 0.55, y + size * 0.35, win_size, win_size, "#fef08a")\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Composite House Builder - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Draw 3 different houses of varying sizes and colors\r
    draw_house(t, -260, -100, size=110, wall_color="#0284c7", roof_color="#f43f5e")\r
    draw_house(t, -70, -100, size=140, wall_color="#059669", roof_color="#eab308")\r
    draw_house(t, 140, -100, size=90, wall_color="#7c3aed", roof_color="#fb923c")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,q=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 0 - Writing reusable drawing functions\r
File: modular_village_landscape.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Combines modular drawing functions (stars, houses, pine trees, and moon)\r
into a cohesive nighttime landscape scene.\r
"""\r
\r
import turtle\r
import math\r
\r
def draw_star(t, x, y, size, color="#fef08a"):\r
    t.penup(); t.goto(x, y); t.setheading(0); t.pendown()\r
    t.color(color, color)\r
    t.begin_fill()\r
    for _ in range(5):\r
        t.forward(size)\r
        t.right(144)\r
    t.end_fill()\r
\r
def draw_tree(t, x, y, size=60):\r
    """Draws a pine tree with a trunk and layered green triangular canopies."""\r
    # Trunk\r
    t.penup(); t.goto(x - size*0.1, y); t.setheading(0); t.pendown()\r
    t.color("#78350f", "#78350f")\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(size * 0.2); t.left(90)\r
        t.forward(size * 0.4); t.left(90)\r
    t.end_fill()\r
\r
    # Foliage layers\r
    foliage_colors = ["#14532d", "#15803d", "#22c55e"]\r
    for i, col in enumerate(foliage_colors):\r
        layer_y = y + size * 0.3 + (i * size * 0.25)\r
        layer_w = size * (0.8 - i * 0.15)\r
        t.penup(); t.goto(x - layer_w/2, layer_y); t.pendown()\r
        t.color(col, col)\r
        t.begin_fill()\r
        t.goto(x, layer_y + size * 0.4)\r
        t.goto(x + layer_w/2, layer_y)\r
        t.goto(x - layer_w/2, layer_y)\r
        t.end_fill()\r
\r
def draw_house(t, x, y, size=80, wall="#0369a1", roof="#e11d48"):\r
    # Base\r
    t.penup(); t.goto(x, y); t.setheading(0); t.pendown()\r
    t.color("white", wall)\r
    t.begin_fill()\r
    for _ in range(4):\r
        t.forward(size); t.left(90)\r
    t.end_fill()\r
\r
    # Roof\r
    t.penup(); t.goto(x - size*0.1, y + size); t.pendown()\r
    t.color("white", roof)\r
    t.begin_fill()\r
    t.goto(x + size*0.5, y + size * 1.5)\r
    t.goto(x + size*1.1, y + size)\r
    t.goto(x - size*0.1, y + size)\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Modular Village Landscape - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=800, height=600)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Night Sky Stars\r
    star_coords = [(-300, 220), (-180, 260), (-40, 210), (120, 250), (280, 230), (320, 160)]\r
    for sx, sy in star_coords:\r
        draw_star(t, sx, sy, 18)\r
\r
    # Ground Baseline\r
    t.penup(); t.goto(-400, -120); t.pendown()\r
    t.color("#334155"); t.pensize(3); t.forward(800)\r
\r
    # Houses\r
    draw_house(t, -260, -120, size=90, wall="#0284c7", roof="#f43f5e")\r
    draw_house(t, 60, -120, size=110, wall="#4f46e5", roof="#f59e0b")\r
\r
    # Trees\r
    draw_tree(t, -120, -120, size=80)\r
    draw_tree(t, -40, -120, size=95)\r
    draw_tree(t, 240, -120, size=75)\r
    draw_tree(t, 320, -120, size=90)\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,R=`================================================================================\r
  TOPIC 0: WRITING REUSABLE DRAWING FUNCTIONS\r
  MODULE: 005_004 - Modular Graphics with Functions\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. THE PHILOSOPHY OF FUNCTIONAL MODULARITY\r
--------------------------------------------------------------------------------\r
In beginner code, drawing operations are written sequentially in hundreds of\r
repetitive lines. If a scene requires 10 houses, beginners copy-paste code 10 times.\r
Functional modularity replaces this with parameterized reusable functions:\r
\`def draw_house(t, x, y, size, wall_color, roof_color):\`\r
\r
2. PRINCIPLES OF ROBUST DRAWING FUNCTIONS\r
--------------------------------------------------------------------------------\r
1. Parameterize Geometry:\r
   Take turtle instance \`t\`, origin \`(x, y)\`, and dimensions (\`size\`, \`width\`, \`height\`).\r
\r
2. Enforce Isolation & Determinism:\r
   Always lift the pen before moving to (x, y) with \`penup()\`, set heading \`setheading(0)\`,\r
   and put \`pendown()\` to guarantee no unintentional stray lines or skewed rotations.\r
\r
3. Composite Architecture:\r
   Build complex objects (houses, cars, trees) by calling simpler atomic functions\r
   (\`draw_rectangle\`, \`draw_triangle\`, \`draw_circle\`).\r
\r
4. Separation of Concerns:\r
   Keep drawing logic inside functions; keep screen setup, orchestration, and loop\r
   coordinates inside \`main()\`.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,L=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseGlow {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.5)); }
}
`,F=()=>{const[r,m]=i.useState(100),[d,y]=i.useState("#0284c7"),[c,a]=i.useState("#f43f5e"),[n,x]=i.useState(!0),[l,f]=i.useState(!0),h=[{name:"def draw_square(t, x, y, size, fill_color)",returnType:"Void Primitive",purpose:"Draws a 4-sided closed square anchored at bottom-left (x, y) with specified dimensions and fill.",usage:"draw_square(t, -100, 50, 80, '#38bdf8')"},{name:"def draw_triangle(t, x, y, size, fill_color)",returnType:"Void Primitive",purpose:"Draws an equilateral 3-sided triangle anchored at (x, y) for roofs, arrows, and mountains.",usage:"draw_triangle(t, 0, 100, 90, '#f43f5e')"},{name:"def draw_star(t, x, y, size, color)",returnType:"Void Primitive",purpose:"Draws a 5-pointed self-intersecting star centered approximately at (x, y).",usage:"draw_star(t, 120, 180, 25, '#fbbf24')"},{name:"def draw_house(t, x, y, size, wall_col, roof_col)",returnType:"Composite Function",purpose:"Composes base walls, triangular roof, door, and illuminated window into a single unified object.",usage:"draw_house(t, -200, -80, size=110)"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:L}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_004 · Modular Graphics with Functions · Topic 0"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Writing Reusable Drawing Functions"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Decompose monolithic spaghetti code into elegant, parameterized building blocks. Master functional composition by creating ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"draw_square"}),", ",e.jsx("code",{className:"text-rose-300 font-mono",children:"draw_star"}),", and composite ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"draw_house"})," primitives."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🧩 Parameterized Primitives"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🏠 Composite Functional Architecture"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌲 Scalable Scene Orchestration"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Interactive Modular Scene Composer"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Adjust function parameters to see how parameterized functions generate responsive vector geometry in real time."})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("label",{className:"flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:n,onChange:t=>x(t.target.checked),className:"rounded text-cyan-500 focus:ring-0"}),"Trees"]}),e.jsxs("label",{className:"flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:l,onChange:t=>f(t.target.checked),className:"rounded text-amber-500 focus:ring-0"}),"Stars"]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Rendered Canvas View (Modular Composition)"}),e.jsxs("svg",{viewBox:"0 0 320 220",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[l&&e.jsxs(e.Fragment,{children:[e.jsx("polygon",{points:"40,25 43,33 51,33 45,38 47,46 40,41 33,46 35,38 29,33 37,33",fill:"#fbbf24"}),e.jsx("polygon",{points:"120,40 122,46 128,46 123,50 125,56 120,52 115,56 117,50 112,46 118,46",fill:"#fef08a"}),e.jsx("polygon",{points:"220,20 222,26 228,26 223,30 225,36 220,32 215,36 217,30 212,26 218,26",fill:"#fbbf24"}),e.jsx("polygon",{points:"280,45 282,51 288,51 283,55 285,61 280,57 275,61 277,55 272,51 278,51",fill:"#fef08a"})]}),e.jsx("line",{x1:"10",y1:"180",x2:"310",y2:"180",stroke:"#334155",strokeWidth:"3"}),n&&e.jsxs(e.Fragment,{children:[e.jsx("rect",{x:"35",y:"155",width:"10",height:"25",fill:"#78350f"}),e.jsx("polygon",{points:"40,110 20,145 60,145",fill:"#15803d"}),e.jsx("polygon",{points:"40,130 25,160 55,160",fill:"#166534"}),e.jsx("rect",{x:"265",y:"155",width:"10",height:"25",fill:"#78350f"}),e.jsx("polygon",{points:"270,110 250,145 290,145",fill:"#15803d"}),e.jsx("polygon",{points:"270,130 255,160 285,160",fill:"#166534"})]}),e.jsx("rect",{x:160-r*.5,y:180-r*.8,width:r,height:r*.8,fill:d,stroke:"#ffffff",strokeWidth:"2",className:"transition-all duration-300"}),e.jsx("polygon",{points:`
                    160,${180-r*1.3}
                    ${160-r*.6},${180-r*.8}
                    ${160+r*.6},${180-r*.8}
                  `,fill:c,stroke:"#ffffff",strokeWidth:"2",className:"transition-all duration-300"}),e.jsx("rect",{x:160-r*.35,y:180-r*.45,width:r*.25,height:r*.45,fill:"#78350f",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("rect",{x:160+r*.1,y:180-r*.65,width:r*.25,height:r*.25,fill:"#fef08a",stroke:"#ffffff",strokeWidth:"1"})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsx("div",{className:"text-sm font-bold text-cyan-400",children:"Function Arguments & Live Python Invocation"}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsxs("span",{children:["Parameter: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"size"})]}),e.jsxs("span",{className:"font-mono font-bold text-cyan-400",children:[r," px"]})]}),e.jsx("input",{type:"range",min:"60",max:"140",value:r,onChange:t=>m(Number(t.target.value)),className:"w-full accent-cyan-500 cursor-pointer"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-2",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-slate-400 mb-1",children:"Wall Color (wall_color):"}),e.jsx("div",{className:"flex gap-1.5",children:["#0284c7","#059669","#7c3aed","#e11d48"].map(t=>e.jsx("button",{onClick:()=>y(t),className:`w-6 h-6 rounded-full border transition cursor-pointer ${d===t?"border-white scale-110 shadow-md":"border-transparent opacity-70"}`,style:{backgroundColor:t}},t))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-slate-400 mb-1",children:"Roof Color (roof_color):"}),e.jsx("div",{className:"flex gap-1.5",children:["#f43f5e","#eab308","#fb923c","#10b981"].map(t=>e.jsx("button",{onClick:()=>a(t),className:`w-6 h-6 rounded-full border transition cursor-pointer ${c===t?"border-white scale-110 shadow-md":"border-transparent opacity-70"}`,style:{backgroundColor:t}},t))})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Live Python Function Call"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`draw_house(
    t,
    x=0, y=-120,
    size=${r},
    wall_color="${d}",
    roof_color="${c}"
)`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Modular Drawing Function Architecture"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Function Signature"}),e.jsx("th",{className:"py-3 px-4",children:"Type"}),e.jsx("th",{className:"py-3 px-4",children:"Architectural Purpose"}),e.jsx("th",{className:"py-3 px-4",children:"Sample Invocation"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:h.map((t,u)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:t.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:t.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:t.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:t.usage})]},u))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(p,{fileModule:D,title:"reusable_shapes_primitives.py",highlightLines:[12,13,23,24,34,35]}),e.jsx(p,{fileModule:M,title:"composite_house_builder.py",highlightLines:[12,23,33,36,39,43,47]}),e.jsx(p,{fileModule:q,title:"modular_village_landscape.py",highlightLines:[11,19,39,61,62,69,73]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Barrackpore School Project: The 300-Line Refactor"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mamata wrote a 450-line script to draw a miniature neighborhood in Barrackpore. When the teacher requested changing the roof style from triangular to rounded tile, she had to manually edit 12 different sections. After refactoring her drawing code into a modular ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"draw_house()"})," function, she changed the roof style across all 12 houses in just ",e.jsx("strong",{children:"2 lines of code"}),"!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-indigo-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🌆"})," Kolkata Generative Art: Procedural Skylines"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu in Kolkata created an animated nighttime city skyline by writing a single ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"draw_building(t, x, y, width, height, floors)"})," function and feeding it a list of randomized coordinates. What used to take hours of manual coordinate math now renders dynamically in 0.05 seconds."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Modular Graphics Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Forgetting penup() Before Repositioning"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.goto(x, y)"})," without calling ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"t.penup()"})," leaves unwanted diagonal drag lines connecting consecutive shapes."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Neglecting Heading Reset (setheading)"}),e.jsxs("p",{className:"text-slate-400",children:["If a preceding function leaves the turtle facing at 45°, calling ",e.jsx("code",{className:"text-amber-300 font-mono",children:"draw_square()"})," without ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"t.setheading(0)"})," produces a tilted diamond instead of an upright square."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Hardcoding Coordinates Inside Functions"}),e.jsxs("p",{className:"text-slate-400",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.goto(100, 200)"})," inside a function completely destroys reusability. Always accept ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(x, y)"})," as arguments."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Unmatched begin_fill() / end_fill()"}),e.jsxs("p",{className:"text-slate-400",children:["Leaving ",e.jsx("code",{className:"text-amber-300 font-mono",children:"t.begin_fill()"})," unclosed causes fill colors to bleed uncontrollably across unrelated objects drawn later in the program."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I always pass the turtle instance `t` as the first argument to drawing functions","I lift the pen with `penup()` before moving to the starting anchor `(x, y)`","I enforce upright alignment by calling `t.setheading(0)` inside shape functions","I understand how composite functions build complex scenes from simpler primitives","I use default arguments to provide flexible yet convenient styling options","I keep `screen.update()` in the scene orchestrator rather than inside individual helpers"].map((t,u)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:t})]},u))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-sky-900/20 rounded-2xl p-5 border border-sky-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-sky-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How video games like Minecraft or Terraria build entire procedural worlds by stamping modular tile functions across coordinate grids!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How passing ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"size=120"})," vs ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"size=60"})," automatically scales the walls, roof, doors, and windows proportionately without recalculating manual offsets!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Add a chimney function ",e.jsx("code",{className:"text-amber-300 font-mono",children:"draw_chimney(t, x, y, width, height)"})," and call it inside ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"draw_house()"}),"!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Software engineering is the art of abstraction. When you transform raw sequential turtle movements into clean, parameterized geometric abstractions, you transition from simply drawing on a canvas to designing scalable, professional graphic systems and rendering engines."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(b,{title:"Modular Drawing Functions FAQs",questions:W})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:R,title:"Topic 0: Modular Drawing Functions Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic0_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"In Module 005_004 at Coder & AccoTax in Barrackpore and Kolkata, this topic represents a major cognitive milestone. When students stop thinking in 'steps' and start thinking in 'reusable modular shapes', their code shrinks by 70% while their graphical capabilities expand tenfold. Always remember the Golden Rule of Modular Drawing: decouple state, parameterize coordinates, and restore heading!"})})]})]})},we=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),O=[{question:"What are the four primary parameters in 2D graphic function design?",shortAnswer:"Position (x, y), Scale (radius/size), Orientation (rotation angle), and Color (fill/stroke).",explanation:"These four attributes form the complete mathematical specification for rendering 2D vector primitives.",hint:"What four properties fully describe a 2D shape on screen?",level:"basic",codeExample:"def draw_shape(t, x, y, size, rotation, color): ..."},{question:"How do you apply a rotation parameter to a shape in Python Turtle?",shortAnswer:"Call `t.setheading(rotation)` after moving to `(x, y)` and before drawing.",explanation:"Setting the heading aligns the turtle's forward vector with the desired angular orientation.",hint:"Which command sets absolute orientation before drawing starts?",level:"basic",codeExample:"t.setheading(rotation)"},{question:"How do you implement proportional scaling across a complex multi-segment shape?",shortAnswer:"Multiply all internal lengths, radii, and offsets by a uniform `scale` or `size` parameter.",explanation:"Uniform multiplication preserves the aspect ratio and relative component alignments of the shape.",hint:"How do you keep all parts proportional when resizing?",level:"basic",codeExample:`t.forward(40 * scale)
t.circle(10 * scale)`},{question:"What is an Affine Transformation in computer graphics?",shortAnswer:"A geometric transformation that preserves collinearity and ratios of distances (e.g. Translation, Rotation, Scaling).",explanation:"Parameterized functions implement affine transformations directly through Turtle commands.",hint:"What mathematical term encompasses translation, rotation, and scaling?",level:"moderate",codeExample:"# Translation → goto | Rotation → setheading | Scale → multiplier"},{question:"Why should rotation default to 0 in function signatures?",shortAnswer:"So the shape is drawn upright by default without forcing the caller to specify an angle every time.",explanation:"Sensible default arguments keep common use cases concise while enabling advanced rotations.",hint:"What is the standard default angle for upright shapes?",level:"basic",codeExample:"def draw_arrow(t, x, y, rotation=0): ..."},{question:"How do you calculate the side length of a regular polygon given its circumscribed radius `r` and side count `n`?",shortAnswer:"`side_length = 2 * r * sin(180 / n)`.",explanation:"Trigonometric chord formula accurately computes side lengths for any polygon radius.",hint:"What trigonometric formula relates polygon radius to side length?",level:"advanced",codeExample:"side = 2 * radius * math.sin(math.radians(180 / sides))"},{question:"How do you rotate a regular polygon around its geometric center rather than its bottom vertex?",shortAnswer:"Calculate the first vertex offset using polar coordinates `(x + r*cos(theta), y + r*sin(theta))`.",explanation:"Centering the anchor on the geometric centroid ensures rotational symmetry around `(x, y)`.",hint:"How do you offset the starting vertex for centroid-centered rotation?",level:"advanced",codeExample:"start_x = x + r * math.cos(math.radians(rotation))"},{question:"What is the difference between passing named colors ('cyan') vs hex codes ('#06b6d4')?",shortAnswer:"Named colors are limited to Tkinter presets; hex codes give access to over 16.7 million 24-bit TrueColor hues.",explanation:"Hex color parameterization enables curated modern color palettes.",hint:"Why are hex codes preferred for modern UI color styling?",level:"basic",codeExample:"draw_star(t, 0, 0, fill_color='#06b6d4')"},{question:"How can you parameterize stroke thickness in a drawing function?",shortAnswer:"Accept a `pensize` parameter and call `t.pensize(pensize)` at the start of the function.",explanation:"Allowing dynamic stroke weight enables both hairline accents and bold cartoon silhouettes.",hint:"Which parameter controls line stroke thickness?",level:"basic",codeExample:"def draw_rect(t, x, y, w, h, pensize=2): ..."},{question:"How do you draw a rotating pinwheel garden using parameterized functions?",shortAnswer:"Loop over coordinate positions and pass incrementing `rotation` and varying `petal_color` values.",explanation:"Looping over parameterized functions creates dynamic, varied procedural layouts.",hint:"How do you generate diverse flowers from a single function?",level:"moderate",codeExample:`for i, pt in enumerate(points):
    draw_flower(t, *pt, rotation=i*30)`},{question:"What happens if a negative radius is passed to `draw_circle` or `t.circle()`?",shortAnswer:"Turtle draws the circle in the opposite direction (to the right of the turtle instead of the left).",explanation:"Negative radii invert the curvature direction in Turtle graphics.",hint:"How does a negative radius alter circle curvature?",level:"moderate",codeExample:"t.circle(-50)  # Curves rightwards"},{question:"How do you validate parameter types and bounds inside a robust graphics function?",shortAnswer:"Use `isinstance()` checks and assertion bounds (e.g. `assert radius > 0`).",explanation:"Defensive input validation prevents cryptic visual bugs and infinite loops.",hint:"How do you ensure radius is positive and non-zero?",level:"advanced",codeExample:"if radius <= 0: raise ValueError('Radius must be positive')"},{question:"Why should `fill_color` and `border_color` be separate parameters?",shortAnswer:"To give callers the freedom to create filled shapes with contrasting, colored borders or transparent fills.",explanation:"Separating stroke and fill parameters provides complete styling flexibility.",hint:"Why distinguish fill color from border stroke color?",level:"basic",codeExample:"def draw_poly(t, x, y, fill_color, border_color='white'): ..."},{question:"How do you implement non-uniform scaling (stretching width and height independently)?",shortAnswer:"Accept separate `width` and `height` parameters or `scale_x` and `scale_y` multipliers.",explanation:"Independent axis scaling enables creating ellipses, rectangles, and stretched banners.",hint:"What parameters allow independent horizontal and vertical stretching?",level:"moderate",codeExample:"def draw_oval(t, x, y, width, height): ..."},{question:"How can you pass a list of points `[(x1, y1), (x2, y2)]` to draw a custom parameterized polygon?",shortAnswer:"Accept `points` as a list of tuples, move to `points[0]`, and loop `goto(px, py)` for subsequent points.",explanation:"Point array parameterization allows rendering arbitrary arbitrary vector meshes.",hint:"How do you render arbitrary vertex lists with Turtle?",level:"advanced",codeExample:`def draw_mesh(t, points):
    for pt in points: t.goto(*pt)`},{question:"What is polar coordinate conversion and why is it useful in parameterized circular arrays?",shortAnswer:"`x = cx + r * cos(theta)`, `y = cy + r * sin(theta)`; it places items evenly along a circular perimeter.",explanation:"Trigonometric polar conversion is the foundation for radial menus, clock ticks, and flowers.",hint:"What math converts radius and angle into Cartesian (x, y)?",level:"moderate",codeExample:`x = cx + r * math.cos(rad)
y = cy + r * math.sin(rad)`},{question:"How do default keyword arguments allow backward-compatible function enhancements?",shortAnswer:"Adding new parameters with default values (e.g. `rotation=0`) does not break existing calls that omit them.",explanation:"Default parameters maintain API compatibility across evolving codebases.",hint:"Why do default arguments prevent breaking existing function calls?",level:"advanced",codeExample:"def draw_house(t, x, y, size, rotation=0): ..."},{question:"How do you animate a rotating parameterized shape in a loop?",shortAnswer:"In a loop, call `t.clear()`, `draw_shape(t, x, y, rotation=angle)`, `screen.update()`, and increment `angle`.",explanation:"Passing an updated rotation angle in each frame produces fluid real-time animation.",hint:"How do you create rotation animation using parameterized functions?",level:"moderate",codeExample:`for angle in range(0, 360, 5):
    t.clear(); draw_shape(t, 0, 0, rotation=angle); screen.update()`},{question:"How do you draw a parameterized speedometer needle in Python Turtle?",shortAnswer:"Calculate angle based on value: `angle = min_angle + (val / max_val) * span`; call `draw_needle(t, x, y, rotation=angle)`.",explanation:"Mapping numeric data to rotation angles transforms Turtle into a dashboard visualization engine.",hint:"How is data value mapped to a rotating gauge needle?",level:"advanced",codeExample:"theta = 180 - (speed / 120.0) * 180"},{question:"What is the advantage of using Python's `math.radians()` before calling `math.cos()` or `math.sin()`?",shortAnswer:"Python's `math` functions require radians, while Turtle and humans work in degrees (0°-360°).",explanation:"`math.radians(deg)` converts degrees to radians (`deg * pi / 180`) preventing math domain errors.",hint:"Why must degrees be converted to radians for math.sin()?",level:"basic",codeExample:"rad = math.radians(rotation_degrees)"},{question:"How can you create a parameterized star with an arbitrary number of points `p`?",shortAnswer:"Accept `num_points` parameter, compute outer and inner radius vertices, and alternate between them.",explanation:"Radius alternating geometry generates stars with any number of points (4, 6, 8, 12).",hint:"How do you construct an n-pointed star parametrically?",level:"advanced",codeExample:"def draw_n_star(t, x, y, points=5, r_outer=50, r_inner=20): ..."},{question:"What is the computational benefit of parameterizing color palettes as tuple/list arguments?",shortAnswer:"It allows passing pre-calculated color theme arrays into functions without recomputing HSV conversions.",explanation:"Palette decoupling enables instant theme switching (Dark Mode, Cyberpunk, Solarized).",hint:"How does passing color lists enable instant theme switching?",level:"moderate",codeExample:"draw_mandala(t, x, y, palette=CYBERPUNK_PALETTE)"},{question:"Why should `t.speed()` generally NOT be changed inside a parameterized drawing function?",shortAnswer:"Changing speed inside a function overrides global animation settings and causes unexpected delays.",explanation:"Speed is a global environment configuration best managed in `main()`.",hint:"Why avoid mutating turtle speed inside reusable functions?",level:"moderate",codeExample:"# Set t.speed() once in main(), not in draw_shape()"},{question:"How do you draw a parameterized 3D isometric cube in Turtle?",shortAnswer:"Draw 3 parameterized rhombuses for top, left, and right faces with 30° and 150° slant angles.",explanation:"Composing 3 parameterized polygons produces convincing isometric 3D visuals.",hint:"Which 3 faces compose an isometric 3D cube?",level:"advanced",codeExample:"# top_face, left_face, right_face"},{question:"How do you implement a scale factor `scale=1.0` that supports zooming in and out?",shortAnswer:"Multiply all base coordinate dimensions by `scale` (e.g. `size * scale`).",explanation:"A single scalar multiplier allows seamless camera zoom effects.",hint:"How does a scalar multiplier facilitate camera zoom?",level:"moderate",codeExample:"draw_character(t, x, y, scale=0.5)  # 50% mini scale"},{question:"What is the recommended argument order for parameterized graphics functions in Python?",shortAnswer:"1. `t` (turtle) → 2. `x, y` (position) → 3. `size/radius` (scale) → 4. `rotation` → 5. `colors/styles`.",explanation:"Following standard spatial precedence (Target → Space → Scale → Angle → Style) provides an intuitive API.",hint:"What is the standard argument order from spatial anchor to style?",level:"advanced",codeExample:"def draw_icon(t, x, y, size=50, rotation=0, fill='gold', border='white'):"},{question:"How can you draw a series of concentric rotating stars with increasing size?",shortAnswer:"Loop `for i in range(5): draw_star(t, x, y, size=20 + i*15, rotation=i*10)`.",explanation:"Varying scale and rotation parameters concurrently produces rich optical illusions.",hint:"How do loops over scale and rotation create optical depth?",level:"basic",codeExample:`for i in range(5):
    draw_star(t, 0, 0, size=20*(i+1), rotation=i*15)`},{question:"What is the difference between local coordinate space and global world coordinate space?",shortAnswer:"Local space is relative to the shape's anchor `(x, y)`; global world space is the entire canvas coordinate grid.",explanation:"Parameterized functions convert local geometric offsets into global world coordinates.",hint:"What coordinate space is relative to the shape's anchor?",level:"advanced",codeExample:"# Local (0, 0) maps to World (x, y)"},{question:"How do you create a directional compass or clock hand using parameterized functions?",shortAnswer:"Draw an elongated triangle/arrow pointing along heading 0°, then rotate with `setheading(rotation)`.",explanation:"Orientation parameterization naturally models clock hands and navigational compass needles.",hint:"How do you draw clock hands pointing to different hours?",level:"moderate",codeExample:"draw_hand(t, 0, 0, length=80, rotation=hour_angle)"},{question:"What is the core benefit of parameterized graphics for UI component design?",shortAnswer:"It allows building reusable icon and badge systems where size, orientation, and color adapt dynamically to UI state.",explanation:"Parameterization bridges algorithmic drawing with modern modular UI design.",hint:"How does parameterization support adaptable UI icon libraries?",level:"basic",codeExample:"# UI Badge: draw_badge(t, x, y, status='success')"}],U=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 1 - Parameterized graphics (position x, y, radius, color, rotation)\r
File: parameterized_polygon_rotator.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates designing fully parameterized graphic functions accepting\r
anchor (x, y), side count, radius/scale, orientation angle, and dual-tone colors.\r
"""\r
\r
import turtle\r
import math\r
\r
def draw_parameterized_polygon(t, x, y, sides, radius, rotation=0, fill_color="#38bdf8", border_color="white", pensize=2):\r
    """\r
    Draws a regular polygon centered at (x, y) with specified radius,\r
    initial rotation offset, fill, and border colors.\r
    """\r
    t.penup()\r
    t.pensize(pensize)\r
\r
    # Calculate starting vertex with rotation offset\r
    angle_step = 360 / sides\r
    start_rad = math.radians(rotation)\r
    start_x = x + radius * math.cos(start_rad)\r
    start_y = y + radius * math.sin(start_rad)\r
\r
    t.goto(start_x, start_y)\r
    t.setheading(rotation + 90 + angle_step / 2)\r
    t.pendown()\r
\r
    t.color(border_color, fill_color)\r
    t.begin_fill()\r
    side_length = 2 * radius * math.sin(math.radians(180 / sides))\r
    for _ in range(sides):\r
        t.forward(side_length)\r
        t.left(angle_step)\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Parameterized Polygons - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    # Draw varying shapes with distinct parameters\r
    # 1. Triangle rotated 30 deg\r
    draw_parameterized_polygon(t, -220, 0, sides=3, radius=70, rotation=30, fill_color="#f43f5e")\r
\r
    # 2. Square rotated 45 deg (Diamond)\r
    draw_parameterized_polygon(t, -70, 0, sides=4, radius=65, rotation=45, fill_color="#fbbf24")\r
\r
    # 3. Hexagon upright\r
    draw_parameterized_polygon(t, 80, 0, sides=6, radius=70, rotation=0, fill_color="#34d399")\r
\r
    # 4. Octagon rotated 15 deg\r
    draw_parameterized_polygon(t, 230, 0, sides=8, radius=65, rotation=15, fill_color="#a855f7")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 1 - Parameterized graphics (position x, y, radius, color, rotation)\r
File: multi_scale_flower_pinwheel.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates parametric floral generation: scaling and rotating petals around\r
a central hub across multiple garden coordinates.\r
"""\r
\r
import turtle\r
import math\r
\r
def draw_petal(t, radius, angle=60, fill_color="#ec4899"):\r
    """Draws a single curved petal using two symmetric circle arcs."""\r
    t.color("white", fill_color)\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.circle(radius, angle)\r
        t.left(180 - angle)\r
    t.end_fill()\r
\r
def draw_flower(t, x, y, num_petals=8, petal_radius=50, rotation=0, petal_color="#ec4899", center_color="#fbbf24"):\r
    """Draws a fully parameterized flower with rotating petals and center pistil."""\r
    t.penup()\r
    t.goto(x, y)\r
\r
    # 1. Radial Petals\r
    turn_step = 360 / num_petals\r
    for i in range(num_petals):\r
        t.penup()\r
        t.goto(x, y)\r
        t.setheading(rotation + i * turn_step)\r
        t.pendown()\r
        draw_petal(t, petal_radius, angle=60, fill_color=petal_color)\r
\r
    # 2. Central Core Pistil\r
    t.penup()\r
    core_radius = petal_radius * 0.25\r
    t.goto(x, y - core_radius)\r
    t.setheading(0)\r
    t.pendown()\r
    t.color("white", center_color)\r
    t.begin_fill()\r
    t.circle(core_radius)\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Multi-Scale Parametric Garden - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Parametric flowers across coordinates with distinct scales and rotations\r
    draw_flower(t, -220, 40, num_petals=6, petal_radius=40, rotation=15, petal_color="#f43f5e", center_color="#fef08a")\r
    draw_flower(t, -60, -30, num_petals=10, petal_radius=60, rotation=45, petal_color="#06b6d4", center_color="#fbbf24")\r
    draw_flower(t, 120, 60, num_petals=8, petal_radius=50, rotation=0, petal_color="#a855f7", center_color="#facc15")\r
    draw_flower(t, 250, -40, num_petals=12, petal_radius=35, rotation=30, petal_color="#10b981", center_color="#ffffff")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,G=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 1 - Parameterized graphics (position x, y, radius, color, rotation)\r
File: interactive_transform_studio.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Interactive Transformation Engine showing the 3 Fundamental 2D Affine Transforms:\r
1. Translation: Moving shape origin to (x, y)\r
2. Scaling: Multiplying primitive dimensions by scale_factor\r
3. Rotation: Orienting the local coordinate system by theta degrees\r
"""\r
\r
import turtle\r
\r
def draw_arrow_compass(t, x, y, scale=1.0, rotation=0, color="#38bdf8"):\r
    """Draws a transformable directional arrow compass."""\r
    t.penup()\r
    t.goto(x, y)\r
    t.setheading(rotation)\r
    t.pendown()\r
    t.color("white", color)\r
    t.begin_fill()\r
\r
    # Arrowhead + stem geometry scaled proportionally\r
    t.forward(60 * scale)\r
    t.left(90); t.forward(15 * scale)\r
    t.right(120); t.forward(40 * scale)\r
    t.right(120); t.forward(40 * scale)\r
    t.right(120); t.forward(15 * scale)\r
    t.left(90); t.forward(60 * scale)\r
    t.right(90); t.forward(20 * scale)\r
\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("2D Affine Transform Studio - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # 1. Base scale at 0 rotation\r
    draw_arrow_compass(t, -200, 0, scale=0.8, rotation=0, color="#38bdf8")\r
\r
    # 2. Scaled 1.2x at 90 deg rotation\r
    draw_arrow_compass(t, -50, -50, scale=1.2, rotation=90, color="#fbbf24")\r
\r
    # 3. Scaled 1.0x at 180 deg rotation\r
    draw_arrow_compass(t, 100, 50, scale=1.0, rotation=180, color="#f43f5e")\r
\r
    # 4. Scaled 0.7x at 270 deg rotation\r
    draw_arrow_compass(t, 220, 0, scale=0.7, rotation=270, color="#34d399")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=`================================================================================\r
  TOPIC 1: PARAMETERIZED GRAPHICS (POSITION X, Y, RADIUS, COLOR, ROTATION)\r
  MODULE: 005_004 - Modular Graphics with Functions\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS PARAMETERIZATION?\r
--------------------------------------------------------------------------------\r
Parameterization is the practice of replacing fixed constants in drawing algorithms\r
with variable function inputs. A fully parameterized graphical function controls:\r
- Translation: \`(x, y)\` coordinate position\r
- Scaling: \`size\`, \`radius\`, or \`scale_factor\`\r
- Rotation: \`rotation\` or \`heading_angle\`\r
- Appearance: \`fill_color\`, \`border_color\`, \`pensize\`\r
\r
2. THE 3 CORE AFFINE TRANSFORMATIONS IN TURTLE\r
--------------------------------------------------------------------------------\r
1. Translation (Positioning):\r
   \`t.penup(); t.goto(x, y); t.pendown()\`\r
\r
2. Rotation (Orientation):\r
   \`t.setheading(rotation)\`\r
\r
3. Scaling (Dilation):\r
   Multiplying every \`forward()\` distance and \`radius\` by a proportional scale multiplier.\r
\r
3. GOLDEN SIGNATURE PATTERN\r
--------------------------------------------------------------------------------\r
\`\`\`python\r
def draw_shape(t, x, y, scale=1.0, rotation=0, fill_color="cyan", border_color="white"):\r
    t.penup()\r
    t.goto(x, y)\r
    t.setheading(rotation)\r
    t.pendown()\r
    # draw relative geometry scaled by scale factor...\r
\`\`\`\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,Y=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`,V=()=>{const[r,m]=i.useState(0),[d,y]=i.useState(0),[c,a]=i.useState(60),[n,x]=i.useState(6),[l,f]=i.useState(30),[h,t]=i.useState("#06b6d4"),u=(s,w,k,S,E)=>{const T=[],I=E*Math.PI/180,P=2*Math.PI/S;for(let N=0;N<S;N++){const A=I+N*P,C=s+k*Math.cos(A),H=w+k*Math.sin(A);T.push(`${C.toFixed(1)},${H.toFixed(1)}`)}return T.join(" ")},o=160+r*.6,g=110-d*.6,j=u(o,g,c*.8,n,l),z=[{name:"draw_parameterized_polygon(t, x, y, sides, radius, rotation, fill_color)",returnType:"2D Affine Primitive",purpose:"Draws regular polygon with customizable vertex count, radius, orientation angle, and fill.",usage:"draw_parameterized_polygon(t, 0, 0, sides=6, radius=70, rotation=30)"},{name:"draw_flower(t, x, y, num_petals, petal_radius, rotation, petal_color)",returnType:"Radial Array Primitive",purpose:"Renders multi-petal floral arrays with concentric center pistil and rotational offset.",usage:"draw_flower(t, 100, -50, num_petals=8, petal_radius=50, rotation=45)"},{name:"draw_arrow_compass(t, x, y, scale, rotation, color)",returnType:"Vector Needle Primitive",purpose:"Generates transformable directional indicators for dashboards, gauges, and compasses.",usage:"draw_arrow_compass(t, -150, 20, scale=1.2, rotation=90)"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_004 · Modular Graphics with Functions · Topic 1"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent",children:"Parameterized Graphics: Position, Scale, Color & Rotation"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Unlock complete 2D Affine Transformation control. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Translation (x, y)"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"Scaling (radius)"}),", ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Rotation (θ)"}),", and ",e.jsx("span",{className:"text-purple-300 font-semibold",children:"Color Palettes"})," in clean Python functions."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"📐 2D Affine Transformations"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🔄 Centroid-Centric Rotation"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎨 Dynamic Palette Binding"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Interactive Affine Transformation Laboratory"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Experiment with translation, scaling, side count, rotation angle, and color to inspect the underlying Python API call."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Active Side Count:"}),e.jsxs("span",{className:"px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono font-bold text-xs",children:[n,"-Gon (",n===3?"Triangle":n===4?"Square/Diamond":n===5?"Pentagon":n===6?"Hexagon":n===8?"Octagon":`${n}-Gon`,")"]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"2D Cartesian Viewport (Origin [0, 0] Centered)"}),e.jsxs("svg",{viewBox:"0 0 320 220",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsx("line",{x1:"160",y1:"10",x2:"160",y2:"210",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),e.jsx("line",{x1:"10",y1:"110",x2:"310",y2:"110",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),e.jsx("text",{x:"165",y:"25",fill:"#64748b",fontSize:"9",fontFamily:"monospace",children:"+Y"}),e.jsx("text",{x:"295",y:"105",fill:"#64748b",fontSize:"9",fontFamily:"monospace",children:"+X"}),e.jsx("text",{x:"165",y:"122",fill:"#64748b",fontSize:"9",fontFamily:"monospace",children:"(0,0)"}),e.jsx("circle",{cx:o,cy:g,r:c*.8,fill:"none",stroke:"#475569",strokeWidth:"1",strokeDasharray:"2 2"}),e.jsx("circle",{cx:o,cy:g,r:"3",fill:"#ffffff"}),e.jsx("line",{x1:o,y1:g,x2:o+c*.8*Math.cos(l*Math.PI/180),y2:g+c*.8*Math.sin(l*Math.PI/180),stroke:"#fbbf24",strokeWidth:"2",strokeLinecap:"round"}),e.jsx("polygon",{points:j,fill:h,stroke:"#ffffff",strokeWidth:"2",fillOpacity:"0.85",className:"transition-all duration-150"})]})]}),e.jsxs("div",{className:"space-y-3 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Transformation Parameters"}),e.jsxs("span",{className:"font-mono text-xs text-amber-300",children:["θ = ",l,"°"]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"X Translation:"}),e.jsx("span",{className:"font-mono text-cyan-300",children:r})]}),e.jsx("input",{type:"range",min:"-80",max:"80",value:r,onChange:s=>m(Number(s.target.value)),className:"w-full accent-cyan-500 cursor-pointer"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"Y Translation:"}),e.jsx("span",{className:"font-mono text-cyan-300",children:d})]}),e.jsx("input",{type:"range",min:"-60",max:"60",value:d,onChange:s=>y(Number(s.target.value)),className:"w-full accent-cyan-500 cursor-pointer"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"Scale (radius):"}),e.jsxs("span",{className:"font-mono text-emerald-300",children:[c," px"]})]}),e.jsx("input",{type:"range",min:"30",max:"90",value:c,onChange:s=>a(Number(s.target.value)),className:"w-full accent-emerald-500 cursor-pointer"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"Sides (n):"}),e.jsx("span",{className:"font-mono text-emerald-300",children:n})]}),e.jsx("input",{type:"range",min:"3",max:"10",value:n,onChange:s=>x(Number(s.target.value)),className:"w-full accent-emerald-500 cursor-pointer"})]})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"Rotation (degrees):"}),e.jsxs("span",{className:"font-mono text-amber-300",children:[l,"°"]})]}),e.jsx("input",{type:"range",min:"0",max:"360",value:l,onChange:s=>f(Number(s.target.value)),className:"w-full accent-amber-500 cursor-pointer"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-slate-400 mb-1 text-[11px]",children:"Fill Color (fill_color):"}),e.jsx("div",{className:"flex gap-2",children:["#06b6d4","#10b981","#f43f5e","#fbbf24","#a855f7"].map(s=>e.jsx("button",{onClick:()=>t(s),className:`w-6 h-6 rounded-full border transition cursor-pointer ${h===s?"border-white scale-110 shadow-md":"border-transparent opacity-70"}`,style:{backgroundColor:s}},s))})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Generated Python Function Call"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`draw_parameterized_polygon(
    t,
    x=${r}, y=${d},
    sides=${n},
    radius=${c},
    rotation=${l},
    fill_color="${h}"
)`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Parameterized Transform API Specifications"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Function Signature"}),e.jsx("th",{className:"py-3 px-4",children:"Transform Category"}),e.jsx("th",{className:"py-3 px-4",children:"Mathematical Behavior"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Call"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:z.map((s,w)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:s.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:s.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:s.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:s.usage})]},w))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(p,{fileModule:U,title:"parameterized_polygon_rotator.py",highlightLines:[12,13,19,20,24,28]}),e.jsx(p,{fileModule:B,title:"multi_scale_flower_pinwheel.py",highlightLines:[12,20,25,29,36,40]}),e.jsx(p,{fileModule:G,title:"interactive_transform_studio.py",highlightLines:[14,15,17,22,23,24,25]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🧭"})," Barrackpore Robotics: The Compass Gauge Challenge"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mahima was building a telemetry dashboard for a simulated drone. By parameterizing her ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"draw_arrow_compass(t, x, y, rotation=heading)"})," function, she mapped live sensor azimuth angles (0° to 360°) directly to the onscreen needle, rendering smooth 60 FPS real-time directional updates."]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🌸"})," Ichapur Botanical Art: Generative Parametric Gardens"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Susmita in Ichapur generated a field of 50 unique blooming flowers by wrapping ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"draw_flower()"})," in a loop. By feeding randomized scales (0.5 to 1.3), petal counts (6 to 12), and rotation offsets, she created a rich botanical tapestry without duplicating a single line of geometry code."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Parameterization Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Forgetting math.radians() in Polar Math"}),e.jsxs("p",{className:"text-slate-400",children:["Passing raw degrees (e.g. 45) to ",e.jsx("code",{className:"text-rose-300 font-mono",children:"math.cos(45)"})," fails because Python trig functions expect radians. Always write ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"math.radians(45)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Non-Centroid Centric Rotation"}),e.jsx("p",{className:"text-slate-400",children:"Rotating a shape starting from its bottom-left corner causes the shape to orbit around an eccentric pivot rather than spinning symmetrically on its own axis."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Hardcoding Stroke Weights"}),e.jsxs("p",{className:"text-slate-400",children:["Setting ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.pensize(2)"})," inside a function without making it a parameter prevents callers from rendering delicate hairline accents or bold outlines."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Global Variable State Leaks"}),e.jsxs("p",{className:"text-slate-400",children:["Referencing a global variable ",e.jsx("code",{className:"text-rose-300 font-mono",children:"MY_COLOR"})," inside a function rather than accepting it as an argument breaks function portability across other modules."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand how (x, y) translation positions the shape anchor in 2D Cartesian space","I can scale multi-segment geometry proportionally using a single size or scale factor","I know how to set rotational orientation with `t.setheading(rotation)`","I always convert degrees to radians using `math.radians()` for polar calculations","I provide separate parameters for fill color and border stroke color","I assign sensible default values to optional styling parameters"].map((s,w)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:s})]},w))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How 3D rendering engines like Blender and Maya represent 3D models using Translation, Rotation, and Scale (TRS) matrices!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How changing ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"sides"})," from 3 to 8 smoothly transitions the geometry from an equilateral triangle to a stop-sign octagon!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Animate a rotating solar system by parameterizing both orbit radius and spin rotation over time!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In professional computer graphics, hardcoded shapes are obsolete. Everything is a parameterized entity. Mastering parameterization is what allows graphics engineers to proceduralize millions of trees in an open-world game, generate custom charts on the fly, and build dynamic UI component libraries."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(b,{title:"Parameterized Graphics FAQs",questions:O})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:$,title:"Topic 1: Parameterized Graphics Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic1_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"When teaching parameterized graphics in Kolkata and Barrackpore, I emphasize that parameters are the steering wheel and throttle of your drawing engine. A function without parameters is a train trapped on a single track. Add (x, y), scale, rotation, and color, and suddenly your function can roam the entire infinite plane of creative graphics!"})})]})]})},be=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})),Z=[{question:"What is Turtle State Pollution?",shortAnswer:"When a helper function modifies position, heading, or pen attributes without restoring them, breaking subsequent caller drawing.",explanation:"Unrestored mutations cause unpredictable side effects in complex scenes.",hint:"What do you call unintended side effects left behind by a drawing function?",level:"basic",codeExample:"# Unrestored heading causes subsequent lines to be skewed"},{question:"Which methods return the turtle's current position, heading, and pen status?",shortAnswer:"`t.position()` (or `t.pos()`), `t.heading()`, and `t.isdown()`.",explanation:"These getter methods inspect the current kinematic state of the turtle.",hint:"What three methods read position, angle, and pen contact?",level:"basic",codeExample:`pos = t.pos()
head = t.heading()
is_down = t.isdown()`},{question:"Why must `t.penup()` be called when returning to a saved position `t.goto(saved_pos)`?",shortAnswer:"To prevent drawing an unwanted return stroke line across the canvas when moving back.",explanation:"Moving the turtle back to its saved anchor while the pen is down leaves a visible streak.",hint:"How do you prevent visible streaks during state restoration?",level:"basic",codeExample:`t.penup()
t.goto(saved_pos)
if saved_down: t.pendown()`},{question:"How does Python's `contextlib.contextmanager` simplify Turtle state preservation?",shortAnswer:"It allows wrapping drawing code inside a `with preserve_turtle(t):` block, guaranteeing cleanup via the `finally` block.",explanation:"Context managers guarantee state restoration even if exceptions or early returns occur.",hint:"What Python feature enables the `with` statement for automatic cleanup?",level:"moderate",codeExample:`with preserve_turtle(t):
    t.left(45)
    t.forward(50)`},{question:"What is a State Stack in recursive graphics programming?",shortAnswer:"A Last-In, First-Out (LIFO) list where turtle state tuples are pushed before branching and popped after returning.",explanation:"State stacks enable arbitrary-depth recursive structures like fractal trees and L-systems.",hint:"What data structure manages nested recursive snapshots?",level:"advanced",codeExample:`stack.append((t.pos(), t.heading()))
# ... branch ...
pos, head = stack.pop()`},{question:"Which getter methods read the turtle's current pen and fill colors?",shortAnswer:"`t.pencolor()` and `t.fillcolor()` (or `t.color()`).",explanation:"Calling `color()` without arguments returns `(pencolor, fillcolor)` as strings or tuples.",hint:"What getter returns current stroke and fill colors?",level:"basic",codeExample:"pen_col, fill_col = t.color()"},{question:"How do you read the current stroke width in Turtle graphics?",shortAnswer:"`t.pensize()` (or `t.width()`).",explanation:"Calling `pensize()` without arguments returns the current integer stroke width in pixels.",hint:"What method retrieves current line thickness?",level:"basic",codeExample:"current_size = t.pensize()"},{question:"Why is stack-based state management preferred over calculating manual return steps `backward()` / `right()` in fractal trees?",shortAnswer:"Because floating-point trigonometric rounding errors accumulate over deep recursion, causing the turtle to drift off-target.",explanation:"`goto(saved_pos)` is mathematically exact and immune to accumulated float errors.",hint:"Why does t.backward() drift compared to t.goto(saved_pos)?",level:"advanced",codeExample:"# Exact restore: t.goto(saved_pos)"},{question:"What is an Invariant in computer graphics programming?",shortAnswer:"A condition that remains true before and after a function executes (e.g. 'turtle returns to starting pos and heading').",explanation:"Establishing state invariants makes drawing functions robust, predictable, and composable.",hint:"What term describes a state property guaranteed to remain unchanged?",level:"advanced",codeExample:"# Invariant: Function leaves turtle exactly where it started"},{question:"How does the `try...finally` block in a context manager protect against state leakage?",shortAnswer:"The `finally` block executes unconditionally, ensuring state is restored even if an error occurs inside the `with` body.",explanation:"`finally` guarantees cleanup execution under all execution circumstances.",hint:"Why does `finally` guarantee state restoration?",level:"moderate",codeExample:`try:
    yield t
finally:
    # restore state guaranteed`},{question:"How can you snapshot all Turtle attributes into a Python dictionary?",shortAnswer:"Store keys for `'pos'`, `'heading'`, `'isdown'`, `'color'`, `'pensize'`, and `'visible'` in a dict.",explanation:"A dictionary snapshot packages complete turtle state into a clean, serializable structure.",hint:"How can you store comprehensive turtle state in a single variable?",level:"moderate",codeExample:"snapshot = {'pos': t.pos(), 'head': t.heading(), 'size': t.pensize()}"},{question:"What happens if a recursive function pops from an empty state stack?",shortAnswer:"An `IndexError: pop from empty list` exception is raised.",explanation:"Stack operations must ensure matching pairs of push and pop calls.",hint:"What error occurs when popping an empty list?",level:"moderate",codeExample:`if stack:
    state = stack.pop()`},{question:"How do L-Systems (Lindenmayer Systems) use '[' and ']' characters for state preservation?",shortAnswer:"'[' corresponds to `push_state()`, and ']' corresponds to `pop_state()`.",explanation:"L-Systems use bracket notation to generate complex botanical and fractal models.",hint:"What do brackets signify in Turtle L-System grammars?",level:"expert",codeExample:"# '[' → push_state | ']' → pop_state"},{question:"Why should visibility status `t.isvisible()` also be preserved in general-purpose utilities?",shortAnswer:"So that if a helper temporarily shows or hides the turtle cursor, the caller's visibility preference is respected.",explanation:"Complete state preservation includes visual sprite visibility.",hint:"What getter returns whether the turtle cursor is currently visible?",level:"moderate",codeExample:"was_visible = t.isvisible()"},{question:"How do you preserve speed setting `t.speed()` across functions?",shortAnswer:"Read `current_speed = t.speed()`, perform time-critical drawing, and restore `t.speed(current_speed)`.",explanation:"Calling `speed()` without parameters returns the active integer speed level (0-10).",hint:"How do you read current animation speed in Turtle?",level:"moderate",codeExample:`spd = t.speed()
# ... draw ...
t.speed(spd)`},{question:"How does state preservation enable drawing concentric multi-layered emblems easily?",shortAnswer:"The turtle returns to the exact center anchor after drawing each outer ring, ready to draw the next inner ring.",explanation:"Returning to origin center anchor prevents manual recentering calculations between layers.",hint:"How does resetting to center anchor simplify concentric shapes?",level:"basic",codeExample:`for r in [80, 60, 40, 20]:
    with preserve_turtle(t): draw_ring(t, r)`},{question:"What is the computational cost of saving and restoring turtle state?",shortAnswer:"Virtually zero (a few microsecond dictionary/tuple allocations).",explanation:"State restoration overhead is negligible compared to screen rendering time.",hint:"Is saving turtle state CPU-expensive?",level:"basic",codeExample:"# Negligible microsecond overhead"},{question:"How do you restore colors when `colormode(255)` vs `colormode(1.0)` is used?",shortAnswer:"Turtle's `pencolor()` returns a format matching the active `colormode()`, allowing direct restoration.",explanation:"Passing the captured color tuple directly to `t.color()` works seamlessly in either color mode.",hint:"Does pencolor() preserve the active colormode format?",level:"moderate",codeExample:"t.color(saved_pencolor, saved_fillcolor)"},{question:"What is the difference between local state restoration and global canvas reset `screen.reset()`?",shortAnswer:"Local restoration resets a single turtle's pose without erasing the screen; `screen.reset()` wipes all drawings and all turtles.",explanation:"State preservation preserves existing canvas artwork while resetting the pen cursor.",hint:"Which reset preserves existing drawings on screen?",level:"basic",codeExample:"# Local restore: preserves canvas | screen.reset(): wipes canvas"},{question:"How can decorators `@preserve_state` be used to automatically wrap drawing functions in Python?",shortAnswer:"A decorator captures state before calling `func(t, *args, **kwargs)` and restores state in a `finally` block.",explanation:"Function decorators provide clean declarative state preservation without boilerplate inside function bodies.",hint:"What Python feature uses '@' syntax to wrap functions automatically?",level:"expert",codeExample:`@preserve_state
def draw_ornament(t, x, y): ...`},{question:"Why should `t.tiltangle()` be tracked in 3D-like turtle extensions?",shortAnswer:"Because custom turtle cursor shapes can have independent tilt angles that alter drawing projections.",explanation:"Tilt angles control shape transformation matrices in advanced extensions.",hint:"What method tracks cursor polygon tilt angle?",level:"expert",codeExample:"tilt = t.tiltangle()"},{question:"How do you draw clock hour marks around a dial using state preservation?",shortAnswer:"For each hour: save state at center, rotate angle, move outward to radius, draw tick mark, restore to center.",explanation:"Centroid restoration makes drawing 12 evenly spaced radial tick marks trivial.",hint:"How does returning to dial center make drawing clock marks easy?",level:"moderate",codeExample:`for hr in range(12):
    with preserve_turtle(t):
        t.right(hr * 30); t.forward(100); t.dot(6)`},{question:"What is the Golden Rule of Turtle Functional Hygiene?",shortAnswer:"Leave the turtle in the exact state you found it, or explicitly document why the state was moved.",explanation:"Strict functional hygiene prevents bugs in collaborative and multi-module graphic codebases.",hint:"What rule governs clean modular graphics state management?",level:"basic",codeExample:"# Invariant: Zero side-effect state footprint"},{question:"How does state restoration prevent cumulative rotation drift in procedural games?",shortAnswer:"By snapping to absolute heading anchors rather than accumulating hundreds of relative `t.left()` turns.",explanation:"Restoring absolute heading anchors prevents floating-point angular inaccuracies.",hint:"How does restoring saved heading eliminate angular drift?",level:"advanced",codeExample:"t.setheading(saved_heading)"},{question:"How can you test if a drawing function properly restores state?",shortAnswer:"Assert that `t.pos() == initial_pos` and `t.heading() == initial_heading` after calling the function.",explanation:"Automated unit tests can verify state preservation by comparing before-and-after snapshots.",hint:"How do you unit test state preservation in Python?",level:"advanced",codeExample:`assert t.pos() == start_pos
assert t.heading() == start_heading`},{question:"Why is `t.home()` NOT a valid substitute for state restoration?",shortAnswer:"`t.home()` resets position to `(0, 0)` and heading to 0°, destroying any intermediate caller position.",explanation:"State restoration must return to the *caller's* position, which is rarely `(0, 0)`.",hint:"Why is t.home() dangerous inside helper functions?",level:"basic",codeExample:"# BAD: t.home() → jumps to (0, 0) and loses caller position"},{question:"How do you manage state when multiple turtles `[t1, t2]` are drawing concurrently?",shortAnswer:"Maintain independent state contexts or stacks keyed by each turtle instance.",explanation:"Independent state encapsulation prevents cross-turtle state collisions in multi-agent scenes.",hint:"How do you isolate state when using multiple turtles?",level:"advanced",codeExample:`with preserve_turtle(t1): ...
with preserve_turtle(t2): ...`},{question:"How do snowflake crystals benefit from recursive branch state preservation?",shortAnswer:"Each sub-crystal needle can branch out at 60° and restore to the main arm without manual back-tracing.",explanation:"State preservation enables symmetric hexagonal crystal fractal growth.",hint:"How does state restoration create intricate snowflake branches?",level:"moderate",codeExample:"with preserve_turtle(t): t.left(60); t.forward(20)"},{question:"What is the 4-step checklist for building a zero-side-effect drawing function?",shortAnswer:"1. Capture state | 2. Execute drawing | 3. Move pen up before return | 4. Restore position, heading, colors, and pen status.",explanation:"Applying this 4-step framework guarantees bug-free composability across large projects.",hint:"What 4 steps guarantee zero-side-effect drawing functions?",level:"basic",codeExample:"# 1. save | 2. draw | 3. penup | 4. restore"},{question:"What Python standard library module provides `@contextmanager`?",shortAnswer:"`contextlib`.",explanation:"`from contextlib import contextmanager` allows creating lightweight Pythonic context managers easily.",hint:"Which standard module defines the @contextmanager decorator?",level:"basic",codeExample:"from contextlib import contextmanager"}],K=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 2 - Preserving turtle position and heading with state restore functions\r
File: turtle_state_save_restore_basics.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates explicit state preservation: capturing position, heading, pen status,\r
and colors before drawing sub-features and restoring them completely upon completion.\r
"""\r
\r
import turtle\r
\r
def draw_decorated_branch(t, length, decoration_color="#f43f5e"):\r
    """\r
    Draws a main stem, branches off to draw an ornament, and restores\r
    the turtle's exact position, heading, and pen status.\r
    """\r
    t.forward(length)\r
\r
    # 1. CAPTURE STATE\r
    saved_pos = t.position()\r
    saved_head = t.heading()\r
    saved_pen_down = t.isdown()\r
    saved_pencolor = t.pencolor()\r
    saved_fillcolor = t.fillcolor()\r
\r
    # 2. DRAW SUB-DECORATION (MODIFIES STATE)\r
    t.left(45)\r
    t.penup()\r
    t.forward(30)\r
    t.pendown()\r
    t.color("white", decoration_color)\r
    t.begin_fill()\r
    t.circle(12)\r
    t.end_fill()\r
\r
    # 3. RESTORE EXACT STATE\r
    t.penup()\r
    t.goto(saved_pos)\r
    t.setheading(saved_head)\r
    t.color(saved_pencolor, saved_fillcolor)\r
    if saved_pen_down:\r
        t.pendown()\r
\r
    # Continue drawing along original stem trajectory seamlessly!\r
    t.forward(length * 0.5)\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Turtle State Save and Restore - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(3)\r
    t.color("#38bdf8")\r
\r
    # Draw 4 branches radiating outward from center\r
    for angle in [0, 90, 180, 270]:\r
        t.penup()\r
        t.goto(0, 0)\r
        t.setheading(angle)\r
        t.pendown()\r
        t.color("#38bdf8")\r
        draw_decorated_branch(t, 80, decoration_color="#fbbf24")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,X=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 2 - Preserving turtle position and heading with state restore functions\r
File: turtle_state_context_manager.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Professional Pythonic pattern: building a reusable \`@contextmanager\` that automatically\r
preserves and restores Turtle position, heading, pen state, and pensize using the \`with\` statement.\r
"""\r
\r
import turtle\r
from contextlib import contextmanager\r
\r
@contextmanager\r
def preserve_turtle(t):\r
    """\r
    Context manager that saves Turtle position, heading, pen status,\r
    colors, and pensize upon enter and restores them upon exit.\r
    """\r
    saved_state = {\r
        "pos": t.position(),\r
        "heading": t.heading(),\r
        "is_down": t.isdown(),\r
        "pencolor": t.pencolor(),\r
        "fillcolor": t.fillcolor(),\r
        "pensize": t.pensize()\r
    }\r
    try:\r
        yield t\r
    finally:\r
        t.penup()\r
        t.goto(saved_state["pos"])\r
        t.setheading(saved_state["heading"])\r
        t.color(saved_state["pencolor"], saved_state["fillcolor"])\r
        t.pensize(saved_state["pensize"])\r
        if saved_state["is_down"]:\r
            t.pendown()\r
\r
def draw_snowflake_crystal(t, length=100):\r
    """Draws a 6-arm snowflake utilizing the preserve_turtle context manager."""\r
    for _ in range(6):\r
        t.forward(length)\r
\r
        # Draw left and right crystal needles safely inside isolated contexts\r
        with preserve_turtle(t):\r
            t.left(45)\r
            t.forward(length * 0.4)\r
\r
        with preserve_turtle(t):\r
            t.right(45)\r
            t.forward(length * 0.4)\r
\r
        # Draw sub-crystals halfway along arm\r
        with preserve_turtle(t):\r
            t.backward(length * 0.5)\r
            t.left(60)\r
            t.forward(length * 0.3)\r
\r
        with preserve_turtle(t):\r
            t.backward(length * 0.5)\r
            t.right(60)\r
            t.forward(length * 0.3)\r
\r
        t.backward(length)\r
        t.right(60)\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Pythonic State Context Manager - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
    t.color("#38bdf8")\r
\r
    draw_snowflake_crystal(t, length=120)\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,Q=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 2 - Preserving turtle position and heading with state restore functions\r
File: fractal_branch_state_stack.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates stack-based Push/Pop State Architecture for recursive branching trees:\r
- push_state(t, stack): saves current snapshot\r
- pop_state(t, stack): restores last saved snapshot\r
"""\r
\r
import turtle\r
\r
def push_state(t, stack):\r
    """Pushes a snapshot of current turtle state onto the stack."""\r
    state = (t.position(), t.heading(), t.isdown(), t.pencolor(), t.pensize())\r
    stack.append(state)\r
\r
def pop_state(t, stack):\r
    """Pops and restores the most recent turtle state snapshot."""\r
    if not stack:\r
        return\r
    pos, head, is_down, p_col, p_size = stack.pop()\r
    t.penup()\r
    t.goto(pos)\r
    t.setheading(head)\r
    t.color(p_col)\r
    t.pensize(p_size)\r
    if is_down:\r
        t.pendown()\r
\r
def draw_recursive_tree(t, branch_len, depth, stack):\r
    """Draws a branching fractal tree using push_state and pop_state."""\r
    if depth == 0:\r
        return\r
\r
    # Color shift based on depth: brown trunk to vibrant green leaves\r
    colors = ["#15803d", "#22c55e", "#84cc16", "#a16207", "#78350f"]\r
    t.color(colors[min(depth, len(colors) - 1)])\r
    t.pensize(max(1, depth * 2))\r
\r
    t.forward(branch_len)\r
\r
    # 1. Left Branch\r
    push_state(t, stack)\r
    t.left(30)\r
    draw_recursive_tree(t, branch_len * 0.72, depth - 1, stack)\r
    pop_state(t, stack)\r
\r
    # 2. Right Branch\r
    push_state(t, stack)\r
    t.right(30)\r
    draw_recursive_tree(t, branch_len * 0.72, depth - 1, stack)\r
    pop_state(t, stack)\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Stack-Based Fractal Tree - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    state_stack = []\r
\r
    # Position at bottom center\r
    t.penup()\r
    t.goto(0, -220)\r
    t.setheading(90)\r
    t.pendown()\r
\r
    draw_recursive_tree(t, branch_len=90, depth=6, stack=state_stack)\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,J=`================================================================================\r
  TOPIC 2: PRESERVING TURTLE POSITION AND HEADING WITH STATE RESTORE FUNCTIONS\r
  MODULE: 005_004 - Modular Graphics with Functions\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. THE PROBLEM OF STATE MUTATION\r
--------------------------------------------------------------------------------\r
In procedural turtle programming, calling a helper function often alters the turtle's:\r
- Position \`(x, y)\`\r
- Heading angle\r
- Pen status (up/down)\r
- Stroke and fill colors\r
- Stroke width (pensize)\r
\r
If the helper function does not restore these values, subsequent caller commands\r
will draw in the wrong location at an unpredictable angle.\r
\r
2. THE 3 STATE RESTORATION STRATEGIES\r
--------------------------------------------------------------------------------\r
Strategy 1: Manual Variable Capture & Restore\r
Capture \`pos = t.position()\`, \`head = t.heading()\`, \`is_down = t.isdown()\`.\r
Restore with \`t.penup(); t.goto(pos); t.setheading(head); if is_down: t.pendown()\`.\r
\r
Strategy 2: Context Manager Pattern (Pythonic)\r
\`\`\`python\r
@contextmanager\r
def preserve_turtle(t):\r
    state = (t.position(), t.heading(), t.isdown(), t.pencolor(), t.pensize())\r
    try:\r
        yield t\r
    finally:\r
        # restore all state elements\r
\`\`\`\r
\r
Strategy 3: Stack-Based Push/Pop Architecture\r
Essential for recursive hierarchies (fractal trees, L-systems).\r
\`push_state(t, stack)\` saves the snapshot before descending;\r
\`pop_state(t, stack)\` restores it upon returning.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,ee=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseRing {
  0% { transform: scale(0.95); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.6)); }
  100% { transform: scale(0.95); opacity: 0.8; }
}
`,te=()=>{const[r,m]=i.useState("preserved"),[d,y]=i.useState(3),c=[{name:"t.position() / t.heading()",returnType:"(float, float) / float",purpose:"Queries the turtle's active 2D world coordinates and current steering orientation angle.",usage:"saved_pos = t.pos(); saved_head = t.heading()"},{name:"with preserve_turtle(t):",returnType:"Context Manager",purpose:"Encapsulates sub-drawing inside an isolated scope that auto-restores state upon block exit.",usage:`with preserve_turtle(t):
    t.left(45); t.forward(30)`},{name:"push_state(t, stack) / pop_state(t, stack)",returnType:"Stack Operations",purpose:"LIFO state snapshot management for arbitrary-depth recursive fractal trees and L-systems.",usage:"push_state(t, stack); ...; pop_state(t, stack)"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_004 · Modular Graphics with Functions · Topic 2"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Preserving Turtle Position, Heading & State Restores"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Eliminate state pollution and angle drift. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"state encapsulation"}),", Pythonic ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"@contextmanager"})," blocks, and ",e.jsx("span",{className:"text-purple-300 font-semibold",children:"LIFO State Stacks"})," for recursive fractal branching."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🛡️ Zero State Pollution"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🐍 Pythonic Context Managers"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌲 LIFO Stack Fractal Branching"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," State Mutation & Restoration Comparator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Compare unrestored state pollution (causing cumulative skew and drift) against strict state preservation."})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{onClick:()=>m("leaked"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${r==="leaked"?"bg-rose-500 text-white shadow-lg shadow-rose-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"❌ Unrestored State (Leaked Drift)"}),e.jsx("button",{onClick:()=>m("preserved"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${r==="preserved"?"bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 font-bold":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"✅ Preserved State (Perfect Snowflake)"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:["Geometric Result: ",r==="preserved"?"Hexagonal Radial Symmetry":"Drifting Broken Geometry"]}),e.jsxs("svg",{viewBox:"0 0 320 220",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsx("circle",{cx:"160",cy:"110",r:"5",fill:"#38bdf8"}),r==="preserved"?e.jsx("g",{stroke:"#38bdf8",strokeWidth:"2",strokeLinecap:"round",children:[0,60,120,180,240,300].map(a=>{const n=a*Math.PI/180,x=160+75*Math.cos(n),l=110+75*Math.sin(n),f=160+45*Math.cos(n),h=110+45*Math.sin(n),t=(a-45)*Math.PI/180,u=(a+45)*Math.PI/180;return e.jsxs("g",{children:[e.jsx("line",{x1:"160",y1:"110",x2:x,y2:l,stroke:"#38bdf8",strokeWidth:"2.5"}),e.jsx("line",{x1:x,y1:l,x2:x+18*Math.cos(t),y2:l+18*Math.sin(t),stroke:"#34d399"}),e.jsx("line",{x1:x,y1:l,x2:x+18*Math.cos(u),y2:l+18*Math.sin(u),stroke:"#34d399"}),e.jsx("line",{x1:f,y1:h,x2:f+14*Math.cos(t),y2:h+14*Math.sin(t),stroke:"#fbbf24"}),e.jsx("line",{x1:f,y1:h,x2:f+14*Math.cos(u),y2:h+14*Math.sin(u),stroke:"#fbbf24"})]},a)})}):e.jsxs("g",{stroke:"#f43f5e",strokeWidth:"2",strokeLinecap:"round",children:[e.jsx("path",{d:"M 160,110 L 230,110 L 250,90 M 230,110 L 245,135 L 210,180 L 190,195 M 210,180 L 225,200 L 150,210 L 130,225 L 90,180 L 70,170",fill:"none",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("circle",{cx:"70",cy:"170",r:"4",fill:"#fbbf24"}),e.jsx("text",{x:"75",y:"165",fill:"#f43f5e",fontSize:"10",fontFamily:"monospace",children:"Turtle Lost!"})]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Turtle State Hygiene Analysis"}),e.jsx("span",{className:`font-mono text-xs px-2 py-0.5 rounded ${r==="preserved"?"bg-emerald-500/10 border border-emerald-500/30 text-emerald-300":"bg-rose-500/10 border border-rose-500/30 text-rose-300"}`,children:r==="preserved"?"Invariant Maintained":"State Leaked"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Positional Anchor"}),e.jsx("div",{className:"text-sm font-mono font-bold text-sky-400",children:r==="preserved"?"(0.0, 0.0) [Exact]":"(142.6, -88.4) [Drifted]"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"t.position()"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Heading Orientation"}),e.jsx("div",{className:"text-sm font-mono font-bold text-amber-400",children:r==="preserved"?"60° [Consistent]":"173.4° [Skewed]"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"t.heading()"})]})]}),e.jsxs("div",{className:"space-y-1 pt-1",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"Fractal Stack Depth:"}),e.jsxs("span",{className:"font-mono text-purple-300",children:[d," Levels"]})]}),e.jsx("input",{type:"range",min:"1",max:"6",value:d,onChange:a=>y(Number(a.target.value)),className:"w-full accent-purple-500 cursor-pointer"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Recommended Pythonic Pattern"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`with preserve_turtle(t):
    t.left(45)
    t.forward(30)
# Automatically restored to center anchor!`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," State Preservation APIs & Patterns"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Pattern / API"}),e.jsx("th",{className:"py-3 px-4",children:"Classification"}),e.jsx("th",{className:"py-3 px-4",children:"State Elements Handled"}),e.jsx("th",{className:"py-3 px-4",children:"Python Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:c.map((a,n)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:a.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:a.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:a.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:a.usage})]},n))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(p,{fileModule:K,title:"turtle_state_save_restore_basics.py",highlightLines:[18,19,20,31,32,33]}),e.jsx(p,{fileModule:X,title:"turtle_state_context_manager.py",highlightLines:[13,23,26,27,28,41,45]}),e.jsx(p,{fileModule:Q,title:"fractal_branch_state_stack.py",highlightLines:[12,18,41,44,47,50]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"❄️"})," Barrackpore Snowflake Competition"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Abhronila was creating a 6-fold crystal snowflake in Barrackpore. Because her sub-needle drawing function left the turtle at a 45° angle, the 2nd through 6th arms rotated into a chaotic, tangled web. Teacher Sukanta Hui introduced her to the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"with preserve_turtle(t):"})," context manager. The snowflake snapped into breathtaking, crystalline hexagonal symmetry!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-purple-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🌳"})," Jadavpur Algorithmics: 8-Level Fractal Tree"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu attempted to draw an 8-level binary tree by manually calculating ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.backward()"})," and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.right()"})," steps. Due to accumulated floating-point rounding errors, the trunk tilted by 18° at the base. Switching to an explicit ",e.jsx("code",{className:"text-purple-300 font-mono",children:"push_state() / pop_state()"})," stack eliminated all floating-point drift."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 State Management Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Returning with Pen Down"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t.goto(saved_pos)"})," while the pen is still down draws a stray return line right through the center of your artwork. Always call ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"t.penup()"})," first."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Using t.home() for Restoration"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-rose-300 font-mono",children:"t.home()"})," teleports the turtle to origin (0, 0) and heading 0°, wiping out wherever the caller actually was in the scene."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Forgetting Pen Colors and Pensize"}),e.jsxs("p",{className:"text-slate-400",children:["Restoring position and heading while forgetting to restore ",e.jsx("code",{className:"text-amber-300 font-mono",children:"t.pencolor()"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"t.pensize()"})," causes subsequent caller strokes to inherit unexpected colors and thicknesses."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Unbalanced State Stack Pushes/Pops"}),e.jsxs("p",{className:"text-slate-400",children:["Missing a ",e.jsx("code",{className:"text-purple-300 font-mono",children:"pop_state()"})," inside an early return branch causes the stack to grow indefinitely, eventually crashing with an ",e.jsx("code",{className:"text-rose-300 font-mono",children:"IndexError"})," or mismatched alignment."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know how to read current position `t.position()` and heading `t.heading()`","I always lift the pen with `t.penup()` before moving back to a saved anchor","I understand why the Python context manager `@contextmanager` guarantees state restoration","I can implement a LIFO State Stack for recursive fractal trees and branch structures","I preserve stroke color, fill color, and pensize alongside position and heading","I understand why `t.goto(saved_pos)` eliminates trigonometric floating-point drift"].map((a,n)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:a})]},n))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How modern web browsers implement HTML5 Canvas ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"ctx.save()"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"ctx.restore()"})," to push and pop transformation matrices!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How snowflake crystals drawn with state preservation radiate outward with effortless 6-fold mathematical harmony!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Build a custom function decorator ",e.jsx("code",{className:"text-purple-300 font-mono",children:"@preserve_state"})," to auto-wrap any drawing function!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In large software systems, side effects are the number one source of elusive bugs. By enforcing strict state invariants—leaving the turtle in the exact position, heading, and color state you found it—you build bulletproof, composable graphics software that seamlessly scales to thousands of visual elements."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(b,{title:"State Preservation & Restoration FAQs",questions:Z})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:J,title:"Topic 2: State Preservation Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic2_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"State preservation is the secret ingredient behind all majestic recursive graphics, from botanical fractal trees to Islamic arabesque rosettes. When my students in Barrackpore and Kolkata master the push/pop state pattern, they stop fearing complex drawings and start commanding recursive mathematical geometry with absolute confidence!"})})]})]})},_e=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})),re=[{question:"What is the purpose of creating a dedicated custom shape library module?",shortAnswer:"To organize reusable vector drawing functions in a single `.py` file that can be imported across any project.",explanation:"Modular libraries eliminate code duplication and create standardized graphical APIs.",hint:"Why place drawing functions in a standalone .py file?",level:"basic",codeExample:"from custom_shapes import draw_gear, draw_shield"},{question:"Why must library modules protect demo code inside `if __name__ == '__main__':`?",shortAnswer:"To prevent the showcase window from opening whenever another script imports the library.",explanation:"Importing a module executes top-level code; the `__name__` guard ensures silent definitions upon import.",hint:"How do you prevent code from executing on import?",level:"basic",codeExample:`if __name__ == '__main__':
    main()`},{question:"How do you calculate tooth coordinates when drawing a mechanical gear icon?",shortAnswer:"Alternate between outer radius and inner radius at angles `i * (360 / (teeth * 2))`.",explanation:"Trigonometric radial alternation creates precise gear teeth profiles.",hint:"How do you alternate outer and inner radius for gear teeth?",level:"moderate",codeExample:`r = outer_r if i % 2 == 0 else inner_r
x = cx + r * math.cos(rad)`},{question:"How do you construct a smooth cardiovascular heart icon using Turtle primitives?",shortAnswer:"Tilt 50°, draw a straight diagonal line, sweep two 200° circle arcs, and return with a symmetric diagonal line.",explanation:"Combining linear lines with two symmetric circle arcs forms a classic heart silhouette.",hint:"What combinations of lines and circle arcs create a heart shape?",level:"moderate",codeExample:"t.forward(size); t.circle(r, 200); t.right(140); t.circle(r, 200); t.forward(size)"},{question:"What is API consistency in a graphics library?",shortAnswer:"Maintaining identical argument order and parameter naming conventions across all library functions.",explanation:"Consistent parameter order (e.g. `t, x, y, size, fill, border`) makes libraries intuitive to learn and use.",hint:"Why should all library functions follow identical argument orders?",level:"basic",codeExample:`draw_gear(t, x, y, ...)
draw_shield(t, x, y, ...)`},{question:"How do you draw a rounded pill/capsule badge in Turtle?",shortAnswer:"Draw two parallel straight lines connected at the ends by two 180° semi-circular arcs with `extent=180`.",explanation:"Two parallel lines capped with semicircles form a smooth rounded pill container.",hint:"What geometric parts make up a rounded pill capsule?",level:"moderate",codeExample:"t.forward(w); t.circle(h/2, 180); t.forward(w); t.circle(h/2, 180)"},{question:"How can you implement a status dictionary for themeable UI components in Python?",shortAnswer:"Map status keys (`'success'`, `'danger'`) to tuples of background, border, and text colors.",explanation:"Theme dictionaries decouple visual styling from drawing geometry.",hint:"How do you map status names to color palettes in Python?",level:"moderate",codeExample:"themes = {'success': ('#064e3b', '#34d399'), 'danger': ('#881337', '#fb7185')}"},{question:"Why should library drawing functions avoid calling `turtle.done()`?",shortAnswer:"`turtle.done()` blocks execution in the event loop; only the top-level main application should control the event lifecycle.",explanation:"Library functions must return control immediately to the calling script.",hint:"Where should turtle.done() be invoked?",level:"basic",codeExample:"# Keep turtle.done() strictly in main application entry point"},{question:"How do you draw a sun icon with radiating rays using a custom library function?",shortAnswer:"Calculate ray endpoints using polar coordinates `(r, r + ray_len)` at angle intervals `360 / num_rays`.",explanation:"Radiating radial lines around a central disc create crisp sun icons.",hint:"How are sun rays positioned around a center circle?",level:"moderate",codeExample:"x2 = cx + (r + ray_len) * math.cos(rad)"},{question:"How do you create a package of multiple shape modules in Python?",shortAnswer:"Place the modules in a directory containing an `__init__.py` file.",explanation:"`__init__.py` marks the folder as an importable Python package.",hint:"What special file turns a folder into a Python package?",level:"moderate",codeExample:"# graphics/__init__.py"},{question:"What is the benefit of `__all__` in a library module?",shortAnswer:"It defines the public export list when a user performs `from module import *`.",explanation:"`__all__ = ['draw_gear', 'draw_shield']` encapsulates internal helper functions.",hint:"What module variable controls wildcard exports?",level:"advanced",codeExample:"__all__ = ['draw_gear', 'draw_shield', 'draw_heart']"},{question:"How do you draw a battery charge level indicator with modular library functions?",shortAnswer:"Draw an outer rectangular container with terminal nub, then render filled green fill bars proportional to percentage.",explanation:"Parameterized fill bars convert numeric telemetry values into intuitive visual gauges.",hint:"How is percentage charge rendered in a battery graphic?",level:"advanced",codeExample:"charge_width = (pct / 100.0) * inner_width"},{question:"Why should anchor conventions (e.g. Center vs Top-Left) be documented in docstrings?",shortAnswer:"So consumers know exactly how `(x, y)` aligns relative to the drawn shape boundary.",explanation:"Knowing whether (x, y) is the center or corner prevents alignment errors during scene assembly.",hint:"Why document the anchor point of a library icon?",level:"basic",codeExample:'"""Draws a shield anchored at top-center (x, y)."""'},{question:"How do you render a cybersecurity shield badge with an inner checkmark?",shortAnswer:"Draw the shield polygon outline with `draw_shield()`, then render a checkmark using `t.goto()` points.",explanation:"Composing the shield icon with vector glyphs produces verified trust badges.",hint:"How do you add an inner checkmark to a shield?",level:"advanced",codeExample:"# draw_shield() + inner checkmark path"},{question:"How can you create a cloud icon using overlapping circular arcs?",shortAnswer:"Draw a horizontal flat base line, then connect sequential `circle(r, 120)` arcs of varying radii.",explanation:"Sequential tangent circle arcs create fluffy cartoon cloud profiles.",hint:"How do you create fluffy cloud outlines with Turtle?",level:"moderate",codeExample:"t.circle(r1, 180); t.circle(r2, 120); t.circle(r3, 120)"},{question:"How do you distribute an icon library across multiple classroom students?",shortAnswer:"Save it as `turtle_icons.py` in the shared Python path or project root directory.",explanation:"Placing the module in the project root makes `import turtle_icons` work automatically.",hint:"Where do you save a module so Python can find it?",level:"basic",codeExample:"import turtle_icons as icons"},{question:"What is semantic versioning in graphics libraries?",shortAnswer:"Labeling releases as `MAJOR.MINOR.PATCH` (e.g. `1.2.0`) to track backwards-compatible features and breaking changes.",explanation:"Semantic versioning maintains stability as new shapes and icons are added over time.",hint:"What standard version format uses 3 numbers separated by dots?",level:"moderate",codeExample:"__version__ = '1.2.0'"},{question:"How do you draw a metric card in a telemetry dashboard using library icons?",shortAnswer:"Draw a dark rounded rectangle card, render the appropriate library icon at top-left, and print text metrics on the right.",explanation:"Modular icon libraries allow rapid assembly of enterprise-style dashboard widgets.",hint:"How do you combine background cards, icons, and text in a dashboard?",level:"moderate",codeExample:"draw_card(t, x, y); draw_shield(t, x+30, y+50); t.write('99.9%')"},{question:"Why should library functions avoid hardcoding specific font names?",shortAnswer:"Different operating systems (Windows, macOS, Linux) have different available system fonts.",explanation:"Using standard cross-platform fonts (e.g. Arial, Helvetica, Courier) prevents rendering failures.",hint:"Why use standard fonts in cross-platform libraries?",level:"moderate",codeExample:"font=('Arial', 10, 'normal')"},{question:"How can you test all library functions automatically in a test suite?",shortAnswer:"Write a script that iterates over all functions in `custom_shapes` and calls each with standard parameters on an offscreen canvas.",explanation:"Automated regression testing ensures new changes don't break existing shapes.",hint:"How do you verify all library shapes render without exceptions?",level:"advanced",codeExample:"for fn in [draw_gear, draw_shield, draw_heart]: fn(t, 0, 0)"},{question:"What is Namespace Pollution and how does a well-designed library avoid it?",shortAnswer:"Dumping hundreds of global variables into the consumer scope; avoid it with `__all__` and proper module scoping.",explanation:"Encapsulating functions inside clean module namespaces keeps client scripts organized.",hint:"What happens when a library exports too many internal variables?",level:"advanced",codeExample:"from shapes import draw_gear  # Clean namespace"},{question:"How do you create an audio/speaker volume icon with wave arcs?",shortAnswer:"Draw a trapezoidal speaker cone, followed by concentric arcs using `t.circle(r, extent=60)`.",explanation:"Combining a polygon horn with radial circular arcs creates standard volume indicators.",hint:"How are sound wave arcs drawn next to a speaker cone?",level:"moderate",codeExample:"t.circle(20, 60); t.circle(35, 60)"},{question:"Why is modular library architecture crucial for game UI development?",shortAnswer:"It allows separating HUD (Heads-Up Display) health bars, minimap icons, and inventory slots from core game loop physics.",explanation:"Separation of concerns keeps game logic fast, modular, and maintainable.",hint:"Why separate HUD drawing from game physics?",level:"advanced",codeExample:"# HUD: draw_heart_hud(t, player.hp)"},{question:"How do you handle default parameters when callers pass `None`?",shortAnswer:"Use sentinel checks: `if fill_color is None: fill_color = '#38bdf8'`.",explanation:"Sentinel handling provides robust fallback behavior for optional arguments.",hint:"How do you handle optional parameters that receive None?",level:"basic",codeExample:"if color is None: color = '#38bdf8'"},{question:"How do you draw a toggle switch UI component using library primitives?",shortAnswer:"Draw a rounded pill base in green or gray, and draw a solid white circle knob at the active offset position.",explanation:"Pill capsules combined with circular knobs model iOS/Android toggle switches.",hint:"What primitives create an ON/OFF toggle switch?",level:"moderate",codeExample:"# Pill capsule + circle knob at (x_offset, y)"},{question:"What is an icon sprite sheet?",shortAnswer:"A single layout or module providing a grid of pre-rendered or procedural vector icons for quick lookup.",explanation:"Sprite sheets catalog all available icons in a single visual reference gallery.",hint:"What do you call a visual catalog displaying all available icons?",level:"moderate",codeExample:"# Gallery rendering all icons in a grid"},{question:"How do you draw an interconnected flowchart using a custom shape library?",shortAnswer:"Call `draw_rect_node(t, x1, y1)` and `draw_diamond_node(t, x2, y2)` and connect them with `draw_arrow()`.",explanation:"Modular shape libraries turn Turtle into an automated diagram and flowchart generator.",hint:"How do library primitives enable automated flowchart rendering?",level:"advanced",codeExample:"draw_node(t, 0, 100); draw_arrow(t, 0, 80, 0, 20); draw_node(t, 0, 0)"},{question:"Why should library functions be pure and avoid modifying caller-supplied mutable objects?",shortAnswer:"To prevent unexpected side effects and mutation bugs in consumer applications.",explanation:"Pure functions ensure predictability and thread safety.",hint:"Why should functions avoid mutating input data structures?",level:"advanced",codeExample:"# Pure functions produce predictable output without mutating inputs"},{question:"What is the ultimate 5-point quality checklist for a published Turtle shape library?",shortAnswer:"1. Zero top-level execution | 2. Consistent signatures | 3. Complete state restoration | 4. Full docstrings | 5. `__all__` export list.",explanation:"Adhering to this standard ensures production-ready, professional graphics modules.",hint:"What 5 standards define a production-grade graphics library?",level:"basic",codeExample:"# 1. no leak | 2. standard API | 3. state hygiene | 4. docs | 5. __all__"},{question:"How do you import only specific icons from a shape library module?",shortAnswer:"Use `from custom_shapes import draw_gear, draw_shield`.",explanation:"Explicit named imports clearly document dependencies and keep namespaces uncluttered.",hint:"What import syntax imports only selected functions?",level:"basic",codeExample:"from custom_shapes import draw_gear"}],ne=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 3 - Building an extensible custom Shape & Icon Library\r
File: custom_shapes_icon_library.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Professional, reusable Turtle icon & shape library providing standardized\r
API methods for rendering UI vector icons:\r
- draw_gear(t, x, y, radius, teeth, color)\r
- draw_shield(t, x, y, width, height, color)\r
- draw_heart(t, x, y, size, color)\r
- draw_cloud(t, x, y, size, color)\r
- draw_sun(t, x, y, radius, rays, color)\r
"""\r
\r
import turtle\r
import math\r
\r
def draw_gear(t, x, y, radius=40, teeth=8, fill_color="#38bdf8", border_color="white"):\r
    """Draws a mechanical gear icon centered at (x, y)."""\r
    t.penup(); t.goto(x, y); t.setheading(0); t.pendown()\r
    t.color(border_color, fill_color)\r
    t.begin_fill()\r
\r
    outer_r = radius\r
    inner_r = radius * 0.75\r
    angle_step = 360 / (teeth * 2)\r
\r
    for i in range(teeth * 2):\r
        r = outer_r if i % 2 == 0 else inner_r\r
        rad = math.radians(i * angle_step)\r
        t.goto(x + r * math.cos(rad), y + r * math.sin(rad))\r
    t.goto(x + outer_r, y)\r
    t.end_fill()\r
\r
    # Center bore hole\r
    t.penup(); t.goto(x, y - radius * 0.25); t.setheading(0); t.pendown()\r
    t.color("white", "#020617")\r
    t.begin_fill()\r
    t.circle(radius * 0.25)\r
    t.end_fill()\r
\r
def draw_shield(t, x, y, width=60, height=80, fill_color="#10b981", border_color="white"):\r
    """Draws a cybersecurity/security badge shield anchored at top-center (x, y)."""\r
    t.penup(); t.goto(x - width/2, y); t.setheading(0); t.pendown()\r
    t.color(border_color, fill_color)\r
    t.begin_fill()\r
    t.forward(width)\r
    t.right(90)\r
    t.forward(height * 0.5)\r
    # Tapering to shield point\r
    t.goto(x, y - height)\r
    t.goto(x - width/2, y - height * 0.5)\r
    t.goto(x - width/2, y)\r
    t.end_fill()\r
\r
def draw_heart(t, x, y, size=50, fill_color="#f43f5e"):\r
    """Draws a smooth cardiovascular heart icon anchored at bottom point (x, y)."""\r
    t.penup(); t.goto(x, y); t.setheading(0); t.pendown()\r
    t.color("white", fill_color)\r
    t.begin_fill()\r
    t.left(50)\r
    t.forward(size)\r
    t.circle(size * 0.35, 200)\r
    t.right(140)\r
    t.circle(size * 0.35, 200)\r
    t.forward(size)\r
    t.end_fill()\r
\r
def draw_cloud(t, x, y, size=60, fill_color="#0ea5e9"):\r
    """Draws a fluffy cloud icon using overlapping circular arcs."""\r
    t.penup(); t.goto(x - size*0.6, y); t.setheading(0); t.pendown()\r
    t.color("white", fill_color)\r
    t.begin_fill()\r
    t.forward(size * 1.2)\r
    t.circle(size * 0.35, 180)\r
    t.circle(size * 0.45, 120)\r
    t.circle(size * 0.35, 120)\r
    t.end_fill()\r
\r
def draw_sun(t, x, y, radius=30, rays=8, fill_color="#fbbf24"):\r
    """Draws a bright sun icon with radiating rays."""\r
    # Rays\r
    ray_len = radius * 0.5\r
    for i in range(rays):\r
        angle = i * (360 / rays)\r
        rad = math.radians(angle)\r
        x1 = x + radius * math.cos(rad)\r
        y1 = y + radius * math.sin(rad)\r
        x2 = x + (radius + ray_len) * math.cos(rad)\r
        y2 = y + (radius + ray_len) * math.sin(rad)\r
        t.penup(); t.goto(x1, y1); t.pendown()\r
        t.color(fill_color); t.pensize(3)\r
        t.goto(x2, y2)\r
\r
    # Core Disc\r
    t.penup(); t.goto(x, y - radius); t.setheading(0); t.pendown()\r
    t.color("white", fill_color); t.pensize(2)\r
    t.begin_fill()\r
    t.circle(radius)\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Custom Shape & Icon Library Showcase - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    # Render gallery of library icons\r
    draw_gear(t, -250, 0, radius=45, teeth=8, fill_color="#38bdf8")\r
    draw_shield(t, -120, 40, width=65, height=85, fill_color="#10b981")\r
    draw_heart(t, 20, -35, size=45, fill_color="#f43f5e")\r
    draw_cloud(t, 150, 0, size=50, fill_color="#06b6d4")\r
    draw_sun(t, 260, 10, radius=25, rays=8, fill_color="#fbbf24")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,ae=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 3 - Building an extensible custom Shape & Icon Library\r
File: library_client_dashboard_demo.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Client application consuming the custom shape library (\`custom_shapes_icon_library.py\`)\r
to render a modern telemetry status dashboard in Python Turtle.\r
"""\r
\r
import turtle\r
from custom_shapes_icon_library import draw_gear, draw_shield, draw_cloud, draw_heart\r
\r
def draw_metric_card(t, x, y, width, height, title, value, icon_type, icon_color):\r
    """Draws a modern telemetry card featuring a customized vector icon."""\r
    # 1. Card Background\r
    t.penup(); t.goto(x, y); t.setheading(0); t.pendown()\r
    t.color("#334155", "#0f172a")\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(width); t.left(90)\r
        t.forward(height); t.left(90)\r
    t.end_fill()\r
\r
    # 2. Render Icon based on type\r
    icon_center_x = x + 35\r
    icon_center_y = y + height - 40\r
    if icon_type == "gear":\r
        draw_gear(t, icon_center_x, icon_center_y, radius=20, teeth=6, fill_color=icon_color)\r
    elif icon_type == "shield":\r
        draw_shield(t, icon_center_x, icon_center_y + 15, width=32, height=40, fill_color=icon_color)\r
    elif icon_type == "cloud":\r
        draw_cloud(t, icon_center_x, icon_center_y, size=24, fill_color=icon_color)\r
    elif icon_type == "heart":\r
        draw_heart(t, icon_center_x, icon_center_y - 15, size=20, fill_color=icon_color)\r
\r
    # 3. Text Labels\r
    t.penup(); t.goto(x + 75, y + height - 35); t.pendown()\r
    t.color("#94a3b8")\r
    t.write(title, font=("Arial", 10, "normal"))\r
\r
    t.penup(); t.goto(x + 75, y + 18); t.pendown()\r
    t.color("#f8fafc")\r
    t.write(value, font=("Arial", 14, "bold"))\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Telemetry Dashboard Client - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=850, height=450)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Render 4 Dashboard Cards\r
    draw_metric_card(t, -380, -50, 175, 110, "SYSTEM HEALTH", "99.98%", "shield", "#10b981")\r
    draw_metric_card(t, -185, -50, 175, 110, "CPU UTILIZATION", "42.5%", "gear", "#38bdf8")\r
    draw_metric_card(t, 10, -50, 175, 110, "CLOUD STORAGE", "1.24 TB", "cloud", "#06b6d4")\r
    draw_metric_card(t, 205, -50, 175, 110, "USER SATISFACTION", "4.9 / 5.0", "heart", "#f43f5e")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,se=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 3 - Building an extensible custom Shape & Icon Library\r
File: themeable_badge_system.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates designing an extensible themeable Badge & Pill component\r
system for UI notification alerts using the custom shape library.\r
"""\r
\r
import turtle\r
\r
def draw_pill_badge(t, x, y, text, status="success"):\r
    """\r
    Renders a modern rounded UI pill badge with status-aware color schemes:\r
    - 'success': emerald green\r
    - 'warning': amber gold\r
    - 'danger': rose red\r
    - 'info': sky blue\r
    """\r
    theme_colors = {\r
        "success": ("#064e3b", "#34d399", "✓"),\r
        "warning": ("#78350f", "#fbbf24", "⚠"),\r
        "danger":  ("#881337", "#fb7185", "✖"),\r
        "info":    ("#0c4a6e", "#38bdf8", "ℹ")\r
    }\r
\r
    bg_col, text_col, icon_symbol = theme_colors.get(status, theme_colors["info"])\r
\r
    width, height = 150, 36\r
    radius = height / 2\r
\r
    # Draw rounded pill capsule\r
    t.penup(); t.goto(x + radius, y); t.setheading(0); t.pendown()\r
    t.color(text_col, bg_col)\r
    t.begin_fill()\r
    t.forward(width - 2 * radius)\r
    t.circle(radius, 180)\r
    t.forward(width - 2 * radius)\r
    t.circle(radius, 180)\r
    t.end_fill()\r
\r
    # Draw text and icon inside badge\r
    t.penup(); t.goto(x + 18, y + 9); t.pendown()\r
    t.color(text_col)\r
    t.write(f"{icon_symbol}  {text.upper()}", font=("Arial", 9, "bold"))\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Themeable Status Badges - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Render Badges\r
    draw_pill_badge(t, -260, 40, "Verified Pass", status="success")\r
    draw_pill_badge(t, -80, 40, "Disk Space Low", status="warning")\r
    draw_pill_badge(t, 100, 40, "Auth Failure", status="danger")\r
    draw_pill_badge(t, -80, -40, "Update Ready", status="info")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,oe=`================================================================================\r
  TOPIC 3: BUILDING AN EXTENSIBLE CUSTOM SHAPE & ICON LIBRARY\r
  MODULE: 005_004 - Modular Graphics with Functions\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS A GRAPHICS LIBRARY MODULE?\r
--------------------------------------------------------------------------------\r
A Python graphics library module (e.g. \`icons.py\` or \`custom_shapes.py\`) is a\r
dedicated \`.py\` file containing standardized, reusable drawing functions that can\r
be imported across multiple separate game, visualization, or UI applications:\r
\`from icons import draw_gear, draw_shield, draw_heart\`\r
\r
2. PRINCIPLES OF PROFESSIONAL LIBRARY DESIGN\r
--------------------------------------------------------------------------------\r
1. Standardized Function Signatures:\r
   Always follow \`(t, x, y, size/radius, fill_color, border_color, ...)\`.\r
\r
2. Zero Top-Level Execution:\r
   Protect interactive showcase code inside \`if __name__ == '__main__':\`.\r
   When the file is imported by a client, it should define functions silently\r
   without opening a Turtle window.\r
\r
3. Clear Docstrings:\r
   Every function should document coordinate anchors, default values, and visual features.\r
\r
4. Component Decoupling:\r
   Functions should only draw geometry—they should never assume screen size or call\r
   \`turtle.done()\` or \`screen.update()\`.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,ie=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes spinGear {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`,le=()=>{const[r,m]=i.useState("gallery"),[d,y]=i.useState("gear"),c=[{name:"draw_gear(t, x, y, radius, teeth, fill_color)",returnType:"Library Primitive",purpose:"Renders mechanical cog/gear icon with center bore hole using radial vertex alternation.",usage:"draw_gear(t, -100, 0, radius=40, teeth=8)"},{name:"draw_shield(t, x, y, width, height, fill_color)",returnType:"Library Primitive",purpose:"Renders cybersecurity verification shield badge anchored at top-center (x, y).",usage:"draw_shield(t, 0, 50, width=60, height=80)"},{name:"draw_heart(t, x, y, size, fill_color)",returnType:"Library Primitive",purpose:"Renders cardiovascular heart icon combining 50° tangent vectors and twin 200° arcs.",usage:"draw_heart(t, 100, -20, size=45)"},{name:"draw_pill_badge(t, x, y, text, status)",returnType:"Themeable Component",purpose:"Renders rounded pill status badge with status-aware color themes (success, danger, info).",usage:"draw_pill_badge(t, 0, 0, 'Verified', status='success')"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:ie}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_004 · Modular Graphics with Functions · Topic 3"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Building an Extensible Shape & Icon Library"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Package vector primitives into a production-grade Python module. Build reusable ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Gears"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"Shields"}),", ",e.jsx("span",{className:"text-rose-300 font-semibold",children:"Hearts"}),", and themeable ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"UI Badges"})," for client dashboards."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"📦 Standalone Module Architecture"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🛡️ Standardized Vector UI Icons"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"📊 Live Telemetry Client App"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Interactive Icon Library Studio & Dashboard Client"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Switch between the Library Sprite Gallery and the assembled Live Telemetry Dashboard client."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>m("gallery"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${r==="gallery"?"bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"📦 Shape Library Gallery"}),e.jsx("button",{onClick:()=>m("dashboard"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${r==="dashboard"?"bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"📊 Telemetry Dashboard Client"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:r==="gallery"?"Library Icon Showcase View":"Client Dashboard Telemetry View"}),r==="gallery"?e.jsxs("svg",{viewBox:"0 0 320 200",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsxs("g",{transform:"translate(35, 45)",children:[e.jsx("circle",{cx:"25",cy:"25",r:"22",fill:"#38bdf8",stroke:"#ffffff",strokeWidth:"2"}),e.jsx("circle",{cx:"25",cy:"25",r:"7",fill:"#020617",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("text",{x:"25",y:"60",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"draw_gear"})]}),e.jsxs("g",{transform:"translate(135, 30)",children:[e.jsx("polygon",{points:"25,5 50,5 50,30 25,50 0,30 0,5",fill:"#10b981",stroke:"#ffffff",strokeWidth:"2"}),e.jsx("path",{d:"M 18,25 L 23,32 L 34,18",fill:"none",stroke:"#ffffff",strokeWidth:"2",strokeLinecap:"round"}),e.jsx("text",{x:"25",y:"75",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"draw_shield"})]}),e.jsxs("g",{transform:"translate(235, 35)",children:[e.jsx("path",{d:"M 25,42 L 5,20 A 10,10 0 0,1 25,8 A 10,10 0 0,1 45,20 Z",fill:"#f43f5e",stroke:"#ffffff",strokeWidth:"2"}),e.jsx("text",{x:"25",y:"70",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"draw_heart"})]}),e.jsxs("g",{transform:"translate(75, 125)",children:[e.jsx("path",{d:"M 10,35 L 50,35 A 12,12 0 0,0 50,15 A 16,16 0 0,0 22,12 A 12,12 0 0,0 10,35 Z",fill:"#06b6d4",stroke:"#ffffff",strokeWidth:"2"}),e.jsx("text",{x:"30",y:"55",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"draw_cloud"})]}),e.jsxs("g",{transform:"translate(195, 125)",children:[e.jsx("circle",{cx:"30",cy:"25",r:"14",fill:"#fbbf24",stroke:"#ffffff",strokeWidth:"2"}),[0,45,90,135,180,225,270,315].map(a=>{const n=a*Math.PI/180;return e.jsx("line",{x1:30+17*Math.cos(n),y1:25+17*Math.sin(n),x2:30+24*Math.cos(n),y2:25+24*Math.sin(n),stroke:"#fbbf24",strokeWidth:"2",strokeLinecap:"round"},a)}),e.jsx("text",{x:"30",y:"55",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"draw_sun"})]})]}):e.jsxs("svg",{viewBox:"0 0 320 200",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg p-2",children:[e.jsxs("g",{transform:"translate(10, 15)",children:[e.jsx("rect",{x:"0",y:"0",width:"140",height:"75",rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("polygon",{points:"20,15 35,15 35,30 20,40 5,30 5,15",fill:"#10b981",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"24",fill:"#94a3b8",fontSize:"8",fontFamily:"sans-serif",children:"SYSTEM HEALTH"}),e.jsx("text",{x:"45",y:"45",fill:"#34d399",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:"99.98%"})]}),e.jsxs("g",{transform:"translate(165, 15)",children:[e.jsx("rect",{x:"0",y:"0",width:"140",height:"75",rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("circle",{cx:"20",cy:"27",r:"14",fill:"#38bdf8",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("circle",{cx:"20",cy:"27",r:"5",fill:"#0f172a"}),e.jsx("text",{x:"45",y:"24",fill:"#94a3b8",fontSize:"8",fontFamily:"sans-serif",children:"CPU LOAD"}),e.jsx("text",{x:"45",y:"45",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:"42.5%"})]}),e.jsxs("g",{transform:"translate(10, 105)",children:[e.jsx("rect",{x:"0",y:"0",width:"140",height:"75",rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("path",{d:"M 10,35 L 32,35 A 7,7 0 0,0 32,23 A 10,10 0 0,0 16,20 A 7,7 0 0,0 10,35 Z",fill:"#06b6d4",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"24",fill:"#94a3b8",fontSize:"8",fontFamily:"sans-serif",children:"STORAGE"}),e.jsx("text",{x:"45",y:"45",fill:"#06b6d4",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:"1.24 TB"})]}),e.jsxs("g",{transform:"translate(165, 105)",children:[e.jsx("rect",{x:"0",y:"0",width:"140",height:"75",rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("path",{d:"M 20,38 L 8,24 A 6,6 0 0,1 20,17 A 6,6 0 0,1 32,24 Z",fill:"#f43f5e",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("text",{x:"45",y:"24",fill:"#94a3b8",fontSize:"8",fontFamily:"sans-serif",children:"UPTIME SCORE"}),e.jsx("text",{x:"45",y:"45",fill:"#fb7185",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:"4.9 / 5.0"})]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Library API Specification"}),e.jsx("span",{className:"font-mono text-xs text-emerald-300",children:"from shapes import *"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"block text-slate-400 text-[11px]",children:"Inspect Library Primitive:"}),e.jsx("div",{className:"flex gap-2 flex-wrap",children:["gear","shield","heart","cloud","sun"].map(a=>e.jsx("button",{onClick:()=>y(a),className:`px-3 py-1 rounded-md capitalize text-xs font-mono transition cursor-pointer ${d===a?"bg-cyan-500 text-slate-950 font-bold":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:a},a))})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Clean Import & Usage Pattern"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`from custom_shapes_icon_library import draw_${d}

# Draw modular vector icon in client app:
draw_${d}(t, x=0, y=0)`})]}),e.jsxs("div",{className:"text-[11px] text-slate-400 leading-relaxed",children:["💡 ",e.jsx("strong",{children:"Architectural Tip:"})," Library modules never invoke ",e.jsx("code",{className:"text-amber-300 font-mono",children:"turtle.done()"})," or ",e.jsx("code",{className:"text-amber-300 font-mono",children:"screen.setup()"})," at the top level. They define clean mathematical drawing functions and protect demo code under ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"if __name__ == '__main__':"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Shape Library API Standard"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Library Function"}),e.jsx("th",{className:"py-3 px-4",children:"Category"}),e.jsx("th",{className:"py-3 px-4",children:"Geometric Anchor & Math"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Call"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:c.map((a,n)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:a.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:a.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:a.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:a.usage})]},n))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(p,{fileModule:ne,title:"custom_shapes_icon_library.py",highlightLines:[18,19,39,40,52,53,65,75,95]}),e.jsx(p,{fileModule:ae,title:"library_client_dashboard_demo.py",highlightLines:[11,14,25,27,29,31,51,52,53,54]}),e.jsx(p,{fileModule:se,title:"themeable_badge_system.py",highlightLines:[12,19,20,21,22,33,35,49,50,51]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Kolkata Fintech Dashboard"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mahima in Kolkata was tasked with building a real-time server health monitor. Instead of rewriting shapes inside each card widget, she built a standalone ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"custom_shapes_icon_library.py"}),". By importing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"draw_shield"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"draw_gear"}),", she assembled a 4-card enterprise dashboard in under 30 minutes!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-purple-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎮"})," Barrackpore Game UI: HUD Badges"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Susmita developed an RPG game heads-up display (HUD). Using the themeable badge system with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"draw_pill_badge()"})," and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"draw_heart()"}),", she dynamically updated player health, armor levels, and inventory alerts with seamless color-coded state transitions."]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Library Design Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Omitting `__name__ == '__main__'`"}),e.jsx("p",{className:"text-slate-400",children:"Placing test drawings at the root level of a library module causes an empty turtle window to pop up every time a consumer imports the file."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Inconsistent Anchor Conventions"}),e.jsxs("p",{className:"text-slate-400",children:["If ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"draw_gear"})," anchors at center while ",e.jsx("code",{className:"text-rose-300 font-mono",children:"draw_shield"})," anchors at bottom-left without clear documentation, client layouts will misalign horribly."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Calling turtle.done() in Libraries"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"turtle.done()"})," inside a helper blocks the caller from rendering subsequent elements. Keep ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"turtle.done()"})," exclusively in the client entry point."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Hardcoding Colors Inside Primitives"}),e.jsxs("p",{className:"text-slate-400",children:["Failing to accept ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"fill_color"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"border_color"})," parameters prevents consumers from adapting icons to custom light or dark themes."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know how to structure a reusable Python graphics library module (`shapes.py`)","I protect interactive demonstration code using `if __name__ == '__main__':`","I maintain consistent parameter signatures across all library icon functions","I understand how theme dictionaries map UI statuses (success/warning/danger) to palettes","I can construct gears, shields, hearts, and clouds using mathematical vector primitives","I keep `turtle.done()` and `screen.setup()` strictly in client application files"].map((a,n)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:a})]},n))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How open-source icon libraries like FontAwesome, Lucide, and Material Icons distribute thousands of standardized vector icons across the web!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How the telemetry dashboard seamlessly incorporates gears, shields, clouds, and hearts into unified metric cards!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Add a new ",e.jsx("code",{className:"text-amber-300 font-mono",children:"draw_battery(t, x, y, percentage)"})," icon function to your library and render it on a dashboard card!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Great software engineers do not write one-off code; they create tools, packages, and libraries that empower other developers. Building an extensible vector icon library teaches you API design, interface stability, documentation standards, and the software engineering principles that power modern open-source ecosystems."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(b,{title:"Custom Shape & Icon Library FAQs",questions:re})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:oe,title:"Topic 3: Shape Library Design Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic3_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"Packaging your drawing functions into an importable module like `custom_shapes_icon_library.py` is the transition from student scriptwriter to software library author. When our students in Kolkata and Barrackpore import their own custom libraries into their game and dashboard projects, they experience firsthand the joy of clean, professional modular architecture!"})})]})]})},ve=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})),de=[{question:"What is Z-Index in 2D graphical scene composition?",shortAnswer:"The depth order in which layers are drawn from back to front (background drawn first, foreground last).",explanation:"Because later draw calls overwrite earlier pixels (Painter's Algorithm), background elements must be drawn before foreground objects.",hint:"What concept dictates which objects appear in front of others?",level:"basic",codeExample:"# 1. Sky → 2. Mountains → 3. Houses → 4. Trees"},{question:"What is the Painter's Algorithm?",shortAnswer:"A rendering technique where distant objects are painted first, and closer objects are painted on top of them.",explanation:"Simulates optical occlusion naturally without complex 3D depth buffer clipping.",hint:"What classic graphics algorithm paints background before foreground?",level:"basic",codeExample:"# Painter's Algorithm: Far to Near"},{question:"How do you create mountain silhouettes using list vertices in Python Turtle?",shortAnswer:"Pass a list of peak `(x, y)` tuples to `t.goto()` inside a `begin_fill()` polygon.",explanation:"Vertex list polygons easily model jagged mountain horizons.",hint:"How are jagged mountain ridges drawn from coordinate lists?",level:"moderate",codeExample:"for x, y in mountain_peaks: t.goto(x, y)"},{question:"Why should `random.seed(42)` be set before generating procedural skylines?",shortAnswer:"To ensure that the procedural layout generates the exact same deterministic city every time it runs.",explanation:"Seeding pseudo-random number generators makes procedural generation reproducible and testable.",hint:"How do you make randomized procedural layouts repeatable?",level:"moderate",codeExample:`import random
random.seed(1234)`},{question:"How do you implement time-of-day lighting themes (Day, Sunset, Night) across a complex scene?",shortAnswer:"Store color palettes in a dictionary keyed by theme name and look up sky, mountain, and building colors.",explanation:"Theme dictionary configurations allow swapping daytime sunshine for neon nighttime cyberpunk in a single parameter change.",hint:"How can a scene switch between daylight and nighttime palettes?",level:"moderate",codeExample:`cfg = themes['sunset']
draw_sky(cfg['sky_col'])`},{question:"How do you draw a road with dashed lane dividers?",shortAnswer:"Draw an asphalt base rectangle, then loop across the x-axis drawing short yellow line segments with `penup()` gaps.",explanation:"Iterative linear stepping with alternating pen states creates standard roadway lane markings.",hint:"How are dashed center highway lines drawn?",level:"basic",codeExample:`for x in range(-400, 400, 40):
    t.penup(); t.goto(x, y); t.pendown(); t.forward(20)`},{question:"What is Atmospheric Perspective (aerial perspective) in landscape rendering?",shortAnswer:"Distant objects appear lighter, less saturated, and cooler in color than crisp, high-contrast foreground objects.",explanation:"Simulating haze and contrast attenuation adds immense visual depth to 2D vector scenes.",hint:"Why should distant mountains be more faded than foreground trees?",level:"advanced",codeExample:"# Far: #312e81 (faded) | Near: #0f291e (rich contrast)"},{question:"How do you render illuminated skyscraper window matrices efficiently?",shortAnswer:"Loop over rows and columns, calculating window `(wx, wy)` offsets and randomly toggling yellow fill color.",explanation:"Nested coordinate loops over building dimensions generate realistic illuminated office grids.",hint:"How are grid windows positioned across skyscraper facades?",level:"moderate",codeExample:`for r in range(rows):
    for c in range(cols):
        if random.random() > 0.4: draw_win(t, wx, wy)`},{question:"Why should background elements (e.g. stars) NOT overlap foreground elements (e.g. houses)?",shortAnswer:"Drawing background elements after foreground objects creates visual artifacts where stars appear inside living rooms.",explanation:"Strict z-index layering preserves physical visual realism.",hint:"What happens if stars are drawn after houses?",level:"basic",codeExample:"# Always draw sky and stars before houses"},{question:"What is a Scene Graph in computer graphics?",shortAnswer:"A tree-structured representation of all visual entities, nodes, and transformations in a scene.",explanation:"Organizing functions hierarchically simplifies complex multi-object scene orchestration.",hint:"What data structure models visual hierarchy in games and rendering engines?",level:"advanced",codeExample:"# Scene → [SkyNode, TerrainNode, CityNode, RoadNode]"},{question:"How do you draw water reflections beneath mountains or skylines?",shortAnswer:"Draw the water basin rectangle, and render inverted, lower-opacity horizontal strokes of the skyline colors.",explanation:"Inverted geometric projections create realistic lake and river surface reflections.",hint:"How are landscape reflections rendered on water surfaces?",level:"advanced",codeExample:"# Render inverted geometry below baseline with darker tint"},{question:"How can you place trees along an irregular hillside curve?",shortAnswer:"Calculate the hill elevation `y = f(x)` for each tree `x` position and call `draw_tree(t, x, y)`.",explanation:"Mathematical terrain functions position vegetation accurately along sloping ridgelines.",hint:"How do you position trees on sloping hill terrain?",level:"advanced",codeExample:`for x in tree_xs:
    y = get_hill_height(x)
    draw_tree(t, x, y)`},{question:"Why should `screen.tracer(0)` and a single `screen.update()` be used for full landscape scenes?",shortAnswer:"Rendering hundreds of windows, stars, and trees sequentially takes minutes without double buffering.",explanation:"Double buffering renders the entire multi-thousand segment landscape instantaneously in milliseconds.",hint:"How do you prevent rendering delay across complex town scenes?",level:"basic",codeExample:`screen.tracer(0)
# ... render all 5 layers ...
screen.update()`},{question:"How do you scale tree sizes based on distance to simulate depth?",shortAnswer:"Assign smaller `size` parameters to trees with higher y-coordinates (further back on horizon).",explanation:"Distance-based scaling enforces perspective foreshortening.",hint:"How does tree scale relate to vertical horizon placement?",level:"moderate",codeExample:"size = base_size * (1.0 - (y - min_y) / span)"},{question:"How do you draw a crescent moon in a nighttime town scene?",shortAnswer:"Draw a bright circle, then overlay an offset circle matching the sky background color to bite out the crescent.",explanation:"Constructive solid geometry (CSG) overlay creates classic crescent moon silhouettes.",hint:"How do two overlapping circles create a crescent moon?",level:"moderate",codeExample:"draw_moon_disc(t, x, y, 'white'); draw_moon_disc(t, x+15, y, '#020617')"},{question:"How do you organize a large multi-scene project cleanly into separate files?",shortAnswer:"Put shape primitives in `primitives.py`, scenery functions in `scenery.py`, and orchestration in `main.py`.",explanation:"Separating primitives, scene builders, and entry points follows clean software architecture.",hint:"What 3 files cleanly separate primitives, scenes, and execution?",level:"moderate",codeExample:"# primitives.py | scenery.py | main.py"},{question:"How do you add street lamps with glowing conical light beams?",shortAnswer:"Draw a vertical pole, a lamp head, and a translucent yellow triangular polygon spreading down to the road.",explanation:"Transparent fill cones simulate illuminated nocturnal spotlighting.",hint:"What geometric shape models street lamp light cones?",level:"advanced",codeExample:"draw_pole(t, x, y); draw_light_cone(t, x, y+80, fill='#fef08a')"},{question:"What is Parallax Scrolling in 2D game backgrounds?",shortAnswer:"Moving background layers (mountains) slower than foreground layers (trees) as the camera pans.",explanation:"Layer velocity differentials create convincing optical illusions of 3D depth.",hint:"What 2D game technique moves background layers slower than foreground?",level:"expert",codeExample:"sky_x -= speed * 0.1; hill_x -= speed * 0.5; ground_x -= speed * 1.0"},{question:"How do you draw an antenna mast with flashing beacon dots on skyscrapers?",shortAnswer:"Draw a vertical line from rooftop center, and call `t.dot(6, 'red')` at the peak.",explanation:"Small accent details like rooftop aviation beacons add immense visual polish.",hint:"What method draws small warning beacon dots atop spires?",level:"basic",codeExample:"t.goto(x, y + height + 30); t.dot(6, 'red')"},{question:"How do you draw an arched stone bridge over a river?",shortAnswer:"Draw horizontal bridge deck rectangle and subtract an arc opening using `t.circle(r, 180)`.",explanation:"Combining horizontal deck slabs with circular underpass arches forms classic stone bridges.",hint:"How are stone river bridge arches constructed?",level:"moderate",codeExample:"draw_deck(t); draw_arch_cutout(t)"},{question:"Why should color palettes be limited to 4-6 harmonious colors per scene?",shortAnswer:"Too many random colors cause visual noise and ruin aesthetic cohesion.",explanation:"A disciplined, curated color palette creates professional, eye-catching digital artwork.",hint:"Why avoid using dozens of random colors in a single scene?",level:"basic",codeExample:"# Curate cohesive 5-color theme palette"},{question:"How do you draw smoke plumes rising from cottage chimneys?",shortAnswer:"Render sequential translucent circular puffs of increasing radius drifted rightwards by wind offset.",explanation:"Offset circles with increasing radius model rising chimney smoke puffs.",hint:"How are chimney smoke puffs drawn sequentially?",level:"advanced",codeExample:"for i in range(4): draw_puff(t, x + i*6, y + i*15, r=8 + i*4)"},{question:"How can you proceduralize village building positions without overlaps?",shortAnswer:"Maintain a running `current_x` coordinate, adding building width and spacing offset on each step.",explanation:"Accumulative spacing loops prevent building collisions across the street.",hint:"How do you prevent procedural houses from colliding?",level:"moderate",codeExample:`x = start_x
for w in widths: draw_house(t, x, y, w); x += w + margin`},{question:"What is the difference between a Backdrop and an Interactive Object in game scenes?",shortAnswer:"Backdrops are static scenery with zero collision logic; interactive objects track player collisions and physics.",explanation:"Layered architecture isolates static vector backgrounds from dynamic game entities.",hint:"Which layer contains static scenery versus playable objects?",level:"moderate",codeExample:"# Backdrop: mountain, sky | Interactive: player, coin"},{question:"How do you draw a windmill with rotating sails in a Dutch countryside scene?",shortAnswer:"Draw a tapered trapezoidal tower body, then rotate 4 sail blades with `with preserve_turtle(t): t.right(i*90 + angle)`.",explanation:"State-preserved radial rotation models rotating windmill blades.",hint:"How do you draw 4 symmetric windmill blades around a hub?",level:"advanced",codeExample:"for i in range(4): with preserve_turtle(t): t.right(i*90); draw_blade(t)"},{question:"How do you draw clouds casting shadows on the ground?",shortAnswer:"Draw the cloud in the sky in white/cyan, and draw an elongated semi-transparent dark oval on the ground below.",explanation:"Ground shadow projections connect aerial objects to the terrestrial environment.",hint:"How do ground shadows enhance aerial objects like clouds?",level:"advanced",codeExample:"draw_cloud(t, x, 200); draw_shadow(t, x+30, -120)"},{question:"What is Chunking in large procedural world generation?",shortAnswer:"Dividing a large infinite world into discrete spatial blocks and only rendering visible chunks within the camera viewport.",explanation:"Spatial chunking keeps memory and CPU rendering bounded in massive procedural scenes.",hint:"What technique divides infinite worlds into manageable grid squares?",level:"expert",codeExample:"# Chunking: render only chunks in [cam_x - w, cam_x + w]"},{question:"How do you draw a lighthouse beam scanning across an ocean night scene?",shortAnswer:"Draw a rotating triangular translucent light beam polygon originating from the lighthouse lantern room.",explanation:"Rotating polygon fans create dynamic rotating searchlight beams.",hint:"How do you render a rotating lighthouse beacon cone?",level:"advanced",codeExample:"draw_light_cone(t, lx, ly, rotation=scan_angle)"},{question:"What is the 5-layer pipeline rule for assembling complex Python Turtle scenes?",shortAnswer:"1. Sky/Celestial → 2. Far Topography → 3. Midground Terrain → 4. Architecture/Props → 5. Foreground Infrastructure.",explanation:"Adhering to this structured pipeline guarantees depth, optical occlusion, and visual clarity.",hint:"What 5 layers assemble a complete natural or urban landscape?",level:"basic",codeExample:"# 1. Sky | 2. Mountains | 3. Hills | 4. Town | 5. Road"},{question:"How do you create an animated daytime-to-nighttime transition cycle?",shortAnswer:"In a timer loop, interpolate color palettes from Day → Sunset → Night and re-render the scene graph.",explanation:"Palette interpolation animates smooth diurnal lighting cycles.",hint:"How do you animate day to night cycles in Turtle?",level:"expert",codeExample:"# Interpolate theme colors over 24-hour simulation loop"}],ce=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 4 - Combining multiple modular shapes into complex town and nature scenes\r
File: layered_mountain_sunset_landscape.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates multi-layered procedural landscape composition:\r
1. Sky Gradient & Setting Sun (Background)\r
2. Distant Snowcapped Mountain Ranges (Midground Layer 1)\r
3. Rolling Foothills (Midground Layer 2)\r
4. Pine Forest & Lake Reflection (Foreground)\r
"""\r
\r
import turtle\r
import math\r
\r
def draw_sun(t, x, y, radius=40, color="#f97316"):\r
    t.penup(); t.goto(x, y - radius); t.setheading(0); t.pendown()\r
    t.color(color, color)\r
    t.begin_fill(); t.circle(radius); t.end_fill()\r
\r
def draw_mountain_range(t, points, fill_color, border_color="#334155"):\r
    """Renders a continuous mountain silhouette from a list of peak vertices."""\r
    t.penup(); t.goto(points[0][0], -250); t.pendown()\r
    t.color(border_color, fill_color)\r
    t.begin_fill()\r
    for x, y in points:\r
        t.goto(x, y)\r
    t.goto(points[-1][0], -250)\r
    t.goto(points[0][0], -250)\r
    t.end_fill()\r
\r
def draw_pine_tree(t, x, y, size=50):\r
    """Draws a layered pine tree."""\r
    # Trunk\r
    t.penup(); t.goto(x - size*0.08, y); t.setheading(0); t.pendown()\r
    t.color("#451a03", "#451a03")\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(size*0.16); t.left(90); t.forward(size*0.3); t.left(90)\r
    t.end_fill()\r
\r
    # Needles\r
    foliage = ["#064e3b", "#047857", "#10b981"]\r
    for i, col in enumerate(foliage):\r
        ly = y + size*0.25 + (i * size*0.22)\r
        lw = size * (0.7 - i*0.15)\r
        t.penup(); t.goto(x - lw/2, ly); t.pendown()\r
        t.color(col, col)\r
        t.begin_fill()\r
        t.goto(x, ly + size*0.35)\r
        t.goto(x + lw/2, ly)\r
        t.goto(x - lw/2, ly)\r
        t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Layered Mountain Sunset Landscape - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
    screen.setup(width=850, height=600)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # 1. Background Setting Sun\r
    draw_sun(t, 120, 80, radius=50, color="#fb923c")\r
\r
    # 2. Far Mountain Range (Cool Dark Indigo)\r
    far_mountains = [(-425, -250), (-300, 120), (-140, 20), (0, 160), (180, 40), (320, 140), (425, -250)]\r
    draw_mountain_range(t, far_mountains, fill_color="#1e1b4b")\r
\r
    # 3. Near Mountain Range (Deep Forest Slate)\r
    near_mountains = [(-425, -250), (-240, 40), (-100, -60), (60, 60), (220, -40), (380, 50), (425, -250)]\r
    draw_mountain_range(t, near_mountains, fill_color="#0f291e")\r
\r
    # 4. Foreground Lake Basin\r
    t.penup(); t.goto(-425, -120); t.pendown()\r
    t.color("#0284c7", "#0c4a6e")\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(850); t.right(90); t.forward(130); t.right(90)\r
    t.end_fill()\r
\r
    # 5. Foreground Pine Forest Along Shoreline\r
    tree_coords = [(-380, -120), (-320, -120), (-250, -120), (-180, -120), (140, -120), (220, -120), (290, -120), (360, -120)]\r
    for tx, ty in tree_coords:\r
        draw_pine_tree(t, tx, ty, size=65)\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,pe=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 4 - Combining multiple modular shapes into complex town and nature scenes\r
File: procedural_metropolis_skyline.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Procedural Metropolis generator:\r
1. Moon & Starfield\r
2. Distant Dark Skyscraper Silhouettes\r
3. Foreground Tower Blocks with Grid Windows\r
4. Road with Dashed Center Lane Lines & Street Lamps\r
"""\r
\r
import turtle\r
import random\r
\r
def draw_star(t, x, y, size=10):\r
    t.penup(); t.goto(x, y); t.pendown()\r
    t.color("#fef08a", "#fef08a")\r
    t.begin_fill()\r
    for _ in range(5):\r
        t.forward(size); t.right(144)\r
    t.end_fill()\r
\r
def draw_skyscraper(t, x, y, width, height, body_color="#1e293b", has_spire=False):\r
    """Draws a modern skyscraper with antenna spire and illuminated window matrix."""\r
    # 1. Building Body\r
    t.penup(); t.goto(x, y); t.setheading(0); t.pendown()\r
    t.color("#475569", body_color)\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(width); t.left(90)\r
        t.forward(height); t.left(90)\r
    t.end_fill()\r
\r
    # 2. Spire if requested\r
    if has_spire:\r
        t.penup(); t.goto(x + width/2, y + height); t.pendown()\r
        t.color("#ef4444"); t.pensize(2)\r
        t.goto(x + width/2, y + height + 35)\r
        t.dot(6, "#ef4444")\r
        t.pensize(1)\r
\r
    # 3. Window Grid\r
    cols = max(2, int(width // 14))\r
    rows = max(3, int(height // 18))\r
    win_w = (width - (cols + 1) * 3) / cols\r
    win_h = 7\r
\r
    for r in range(rows):\r
        for c in range(cols):\r
            # 60% chance of illuminated window\r
            if random.random() > 0.35:\r
                wx = x + 3 + c * (win_w + 3)\r
                wy = y + 8 + r * (win_h + 8)\r
                t.penup(); t.goto(wx, wy); t.pendown()\r
                t.color("#fef08a", "#fef08a")\r
                t.begin_fill()\r
                for _ in range(2):\r
                    t.forward(win_w); t.left(90); t.forward(win_h); t.left(90)\r
                t.end_fill()\r
\r
def draw_road(t, y=-150, height=80):\r
    """Draws an asphalt roadway with dashed yellow center dividing lines."""\r
    # Asphalt\r
    t.penup(); t.goto(-425, y); t.setheading(0); t.pendown()\r
    t.color("#0f172a", "#1e293b")\r
    t.begin_fill()\r
    for _ in range(2):\r
        t.forward(850); t.right(90); t.forward(height); t.right(90)\r
    t.end_fill()\r
\r
    # Dashed Yellow Stripe\r
    dash_y = y - height / 2\r
    t.penup(); t.goto(-425, dash_y); t.pendown()\r
    t.color("#fbbf24"); t.pensize(3)\r
    for x in range(-425, 425, 40):\r
        t.penup(); t.goto(x, dash_y); t.pendown()\r
        t.forward(20)\r
\r
def main():\r
    random.seed(42)  # Deterministic procedural layout\r
    screen = turtle.Screen()\r
    screen.title("Procedural Metropolis Skyline - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=850, height=600)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    # 1. Starfield\r
    for _ in range(25):\r
        draw_star(t, random.randint(-400, 400), random.randint(50, 270), random.randint(6, 12))\r
\r
    # 2. Moon\r
    t.penup(); t.goto(-280, 200); t.pendown()\r
    t.color("#ffffff", "#f8fafc"); t.begin_fill(); t.circle(35); t.end_fill()\r
\r
    # 3. Distant Skyline Layer (Dark Blue-Gray)\r
    for x in range(-420, 400, 65):\r
        h = random.randint(140, 260)\r
        draw_skyscraper(t, x, -150, width=60, height=h, body_color="#091428", has_spire=False)\r
\r
    # 4. Foreground Tower Blocks (Vibrant Illuminated)\r
    for x in range(-400, 380, 85):\r
        h = random.randint(180, 320)\r
        draw_skyscraper(t, x, -150, width=75, height=h, body_color="#0f172a", has_spire=(h > 260))\r
\r
    # 5. Road\r
    draw_road(t, y=-150, height=90)\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,he=`"""\r
Module: 005_004_turtle-modular\r
Topic: Topic 4 - Combining multiple modular shapes into complex town and nature scenes\r
File: interactive_scene_graph_orchestrator.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates Scene Graph Architecture: organizing modular drawing functions\r
into ordered z-index rendering layers:\r
Layer 0: Celestial & Sky (Sun/Moon/Stars)\r
Layer 1: Distant Topography (Mountains/Hills)\r
Layer 2: Architecture & Structures (Houses/Buildings)\r
Layer 3: Props & Nature (Trees/Fences/Streetlamps)\r
Layer 4: Foreground Infrastructure (Roads/Sidewalks)\r
"""\r
\r
import turtle\r
\r
def render_scene_graph(t, time_of_day="sunset"):\r
    """Orchestrates multi-layered rendering based on theme configurations."""\r
    themes = {\r
        "day": {"sky": "#38bdf8", "sun": "#fbbf24", "mountain": "#64748b", "hill": "#15803d", "wall": "#0284c7"},\r
        "sunset": {"sky": "#f97316", "sun": "#f43f5e", "mountain": "#312e81", "hill": "#064e3b", "wall": "#7c3aed"},\r
        "night": {"sky": "#020617", "sun": "#f8fafc", "mountain": "#090d16", "hill": "#031a10", "wall": "#1e293b"}\r
    }\r
    cfg = themes.get(time_of_day, themes["sunset"])\r
\r
    # 1. Sky & Sun\r
    t.penup(); t.goto(150, 80); t.pendown()\r
    t.color(cfg["sun"], cfg["sun"])\r
    t.begin_fill(); t.circle(45); t.end_fill()\r
\r
    # 2. Mountains\r
    t.penup(); t.goto(-400, -100); t.pendown()\r
    t.color(cfg["mountain"], cfg["mountain"])\r
    t.begin_fill()\r
    for x, y in [(-400, -100), (-250, 90), (-100, -30), (50, 110), (200, 20), (350, 80), (400, -100)]:\r
        t.goto(x, y)\r
    t.end_fill()\r
\r
    # 3. Rolling Foothill\r
    t.penup(); t.goto(-400, -100); t.pendown()\r
    t.color(cfg["hill"], cfg["hill"])\r
    t.begin_fill()\r
    t.goto(-400, -150); t.goto(400, -150); t.goto(400, -30); t.goto(100, -70); t.goto(-200, -40); t.goto(-400, -100)\r
    t.end_fill()\r
\r
    # 4. Cottage House\r
    t.penup(); t.goto(-140, -150); t.setheading(0); t.pendown()\r
    t.color("white", cfg["wall"])\r
    t.begin_fill()\r
    for _ in range(4): t.forward(90); t.left(90)\r
    t.end_fill()\r
\r
    # Roof\r
    t.penup(); t.goto(-150, -60); t.pendown()\r
    t.color("white", "#ef4444")\r
    t.begin_fill()\r
    t.goto(-95, 0); t.goto(-40, -60); t.goto(-150, -60)\r
    t.end_fill()\r
\r
def main():\r
    screen = turtle.Screen()\r
    screen.title("Scene Graph Orchestrator - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    render_scene_graph(t, time_of_day="sunset")\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    main()\r
`,ue=`================================================================================\r
  TOPIC 4: COMBINING MULTIPLE MODULAR SHAPES INTO COMPLEX TOWN AND NATURE SCENES\r
  MODULE: 005_004 - Modular Graphics with Functions\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS SCENE GRAPH COMPOSITION?\r
--------------------------------------------------------------------------------\r
Complex environments (townscapes, mountain ranges, procedural cities) are constructed\r
by combining individual modular drawing functions into an ordered pipeline.\r
Instead of random drawing order, professional graphics follow a Layered Z-Index hierarchy.\r
\r
2. THE 5-LAYER Z-INDEX RENDERING PIPELINE\r
--------------------------------------------------------------------------------\r
1. Layer 0 (Backdrop): Sky gradient, Sun, Moon, Starfields.\r
2. Layer 1 (Far Distance): Distant mountains, hazy horizons.\r
3. Layer 2 (Midground): Rolling hills, riverbanks, forest silhouettes.\r
4. Layer 3 (Subject Architecture): Houses, skyscrapers, bridges.\r
5. Layer 4 (Foreground Props): Streetlamps, pine trees, roads, pedestrians.\r
\r
3. PROCEDURAL PARAMETRIC GENERATION\r
--------------------------------------------------------------------------------\r
By using \`random.randint()\` or mathematical functions inside coordinate loops,\r
a single \`draw_skyscraper()\` or \`draw_tree()\` function can generate infinite\r
unique city skylines and lush nature scenes with deterministic seeds (\`random.seed()\`).\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,me=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes floatSun {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}
`,xe=()=>{const[r,m]=i.useState("sunset"),[d,y]=i.useState(!0),[c,a]=i.useState(!0),[n,x]=i.useState(!0),[l,f]=i.useState(!0),h={day:{sky:"#38bdf8",sun:"#fbbf24",mountainFar:"#64748b",mountainNear:"#15803d",building:"#0284c7",buildingWin:"#fef08a",road:"#334155",tree:"#166534"},sunset:{sky:"#f97316",sun:"#f43f5e",mountainFar:"#312e81",mountainNear:"#064e3b",building:"#4f46e5",buildingWin:"#fbbf24",road:"#1e293b",tree:"#14532d"},night:{sky:"#020617",sun:"#f8fafc",mountainFar:"#090d16",mountainNear:"#031a10",building:"#0f172a",buildingWin:"#fef08a",road:"#090d16",tree:"#052e16"},cyberpunk:{sky:"#18032b",sun:"#f43f5e",mountainFar:"#3b0764",mountainNear:"#09021e",building:"#06b6d4",buildingWin:"#ec4899",road:"#050505",tree:"#8b5cf6"}},t=h[r]||h.sunset,u=[{name:"draw_mountain_range(t, points, fill_color)",returnType:"Topography Primitive",purpose:"Renders multi-vertex mountain ridges and rolling foothills with smooth baseline closure.",usage:"draw_mountain_range(t, points, fill_color='#1e1b4b')"},{name:"draw_skyscraper(t, x, y, width, height, body_color, has_spire)",returnType:"Urban Architecture",purpose:"Renders modern multi-story high-rise tower blocks with rooftop antenna spires and grid window matrices.",usage:"draw_skyscraper(t, -120, -150, 75, 240, has_spire=True)"},{name:"draw_road(t, y, height)",returnType:"Infrastructure Layer",purpose:"Draws asphalt roadway with dashed yellow center dividing lines.",usage:"draw_road(t, y=-150, height=90)"},{name:"render_scene_graph(t, time_of_day)",returnType:"Scene Orchestrator",purpose:"Orchestrates 5-layer Z-index rendering pipeline according to theme configuration.",usage:"render_scene_graph(t, time_of_day='sunset')"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:me}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_004 · Modular Graphics with Functions · Topic 4"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Combining Modular Shapes: Townscapes & Nature Scenes"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Assemble multi-layered panoramic landscapes. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Z-Index Layering (Painter's Algorithm)"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"Procedural City Skylines"}),", and ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Diurnal Lighting Cycles"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌄 5-Layer Z-Index Pipeline"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🏙️ Procedural Metropolis Skylines"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌅 Day / Sunset / Night Theme Engine"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🏙️"})," Scene Graph Orchestrator & Lighting Engine"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Toggle individual Z-index rendering layers and switch diurnal lighting themes to inspect the live composition pipeline."})]}),e.jsx("div",{className:"flex items-center gap-1.5 flex-wrap",children:["day","sunset","night","cyberpunk"].map(o=>e.jsx("button",{onClick:()=>m(o),className:`px-2.5 py-1 rounded-lg text-xs font-bold transition capitalize cursor-pointer ${r===o?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:o},o))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:["Composite Scene Viewport (Theme: ",r.toUpperCase(),")"]}),e.jsxs("svg",{viewBox:"0 0 320 220",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsx("rect",{x:"0",y:"0",width:"320",height:"220",fill:t.sky,className:"transition-colors duration-500"}),e.jsx("circle",{cx:"250",cy:"45",r:"24",fill:t.sun,className:"animate-[floatSun_4s_ease-in-out_infinite] transition-colors duration-500"}),d&&e.jsxs(e.Fragment,{children:[e.jsx("polygon",{points:"0,150 40,75 110,130 180,60 250,120 320,80 320,170 0,170",fill:t.mountainFar,className:"transition-colors duration-500"}),e.jsx("polygon",{points:"0,165 70,115 140,150 220,105 320,155 320,180 0,180",fill:t.mountainNear,className:"transition-colors duration-500"})]}),c&&e.jsxs("g",{className:"transition-all duration-300",children:[e.jsx("rect",{x:"25",y:"80",width:"45",height:"95",fill:t.building,stroke:"#334155",strokeWidth:"1"}),e.jsx("rect",{x:"32",y:"90",width:"8",height:"6",fill:t.buildingWin}),e.jsx("rect",{x:"45",y:"90",width:"8",height:"6",fill:t.buildingWin}),e.jsx("rect",{x:"32",y:"105",width:"8",height:"6",fill:t.buildingWin}),e.jsx("rect",{x:"58",y:"105",width:"8",height:"6",fill:t.buildingWin}),e.jsx("rect",{x:"45",y:"120",width:"8",height:"6",fill:t.buildingWin}),e.jsx("rect",{x:"80",y:"55",width:"55",height:"120",fill:t.building,stroke:"#334155",strokeWidth:"1"}),e.jsx("line",{x1:"107",y1:"55",x2:"107",y2:"35",stroke:"#ef4444",strokeWidth:"1.5"}),e.jsx("circle",{cx:"107",cy:"35",r:"2.5",fill:"#ef4444"}),e.jsx("rect",{x:"88",y:"65",width:"10",height:"7",fill:t.buildingWin}),e.jsx("rect",{x:"104",y:"65",width:"10",height:"7",fill:t.buildingWin}),e.jsx("rect",{x:"120",y:"65",width:"10",height:"7",fill:t.buildingWin}),e.jsx("rect",{x:"88",y:"80",width:"10",height:"7",fill:t.buildingWin}),e.jsx("rect",{x:"120",y:"80",width:"10",height:"7",fill:t.buildingWin}),e.jsx("rect",{x:"145",y:"110",width:"50",height:"65",fill:"#0284c7",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("polygon",{points:"170,85 140,110 200,110",fill:"#f43f5e"}),e.jsx("rect",{x:"155",y:"145",width:"12",height:"30",fill:"#78350f"}),e.jsx("rect",{x:"175",y:"125",width:"12",height:"12",fill:"#fef08a"})]}),n&&e.jsxs("g",{className:"transition-all duration-300",children:[e.jsx("rect",{x:"210",y:"145",width:"6",height:"20",fill:"#451a03"}),e.jsx("polygon",{points:"213,115 198,145 228,145",fill:t.tree}),e.jsx("polygon",{points:"213,125 202,152 224,152",fill:t.tree}),e.jsx("rect",{x:"235",y:"140",width:"7",height:"25",fill:"#451a03"}),e.jsx("polygon",{points:"238,105 220,140 256,140",fill:t.tree}),e.jsx("polygon",{points:"238,118 225,148 251,148",fill:t.tree})]}),l&&e.jsxs("g",{className:"transition-all duration-300",children:[e.jsx("rect",{x:"0",y:"175",width:"320",height:"45",fill:t.road}),e.jsx("line",{x1:"10",y1:"197",x2:"50",y2:"197",stroke:"#fbbf24",strokeWidth:"2",strokeDasharray:"12 12"}),e.jsx("line",{x1:"80",y1:"197",x2:"310",y2:"197",stroke:"#fbbf24",strokeWidth:"2",strokeDasharray:"12 12"})]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Z-Index Layer Pipeline Controls"}),e.jsx("span",{className:"font-mono text-xs text-amber-300",children:"5-Stage Pipeline"})]}),e.jsx("div",{className:"grid grid-cols-2 gap-2 pt-1",children:[{label:"Layer 1: Mountains",checked:d,setter:y},{label:"Layer 2: Architecture",checked:c,setter:a},{label:"Layer 3: Nature/Trees",checked:n,setter:x},{label:"Layer 4: Roadway",checked:l,setter:f}].map((o,g)=>e.jsxs("label",{className:"flex items-center gap-2 p-2 rounded bg-slate-950 border border-slate-800 cursor-pointer text-slate-300 hover:border-slate-700",children:[e.jsx("input",{type:"checkbox",checked:o.checked,onChange:j=>o.setter(j.target.checked),className:"rounded text-cyan-500 focus:ring-0"}),e.jsx("span",{className:"text-[11px]",children:o.label})]},g))}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Layered Orchestrator Invocation"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`# Render Complete Townscape
render_scene_graph(
    t,
    time_of_day="${r}"
)`})]}),e.jsxs("div",{className:"text-[11px] text-slate-400 leading-relaxed",children:["💡 ",e.jsx("strong",{children:"Painter's Algorithm:"})," Background elements (Sky, Mountains) must always be rendered before Midground (Buildings) and Foreground (Roads, Trees) to ensure proper optical occlusion without clipping artifacts."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Scene Graph Pipeline API Standard"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Pipeline Function"}),e.jsx("th",{className:"py-3 px-4",children:"Z-Index Tier"}),e.jsx("th",{className:"py-3 px-4",children:"Occlusion Role"}),e.jsx("th",{className:"py-3 px-4",children:"Sample Call"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:u.map((o,g)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:o.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:o.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:o.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:o.usage})]},g))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(p,{fileModule:ce,title:"layered_mountain_sunset_landscape.py",highlightLines:[12,17,26,56,59,63,67,74]}),e.jsx(p,{fileModule:pe,title:"procedural_metropolis_skyline.py",highlightLines:[12,20,29,39,49,78,83,87]}),e.jsx(p,{fileModule:he,title:"interactive_scene_graph_orchestrator.py",highlightLines:[14,15,16,21,26,33,40,47]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🌆"})," Barrackpore Skyline Competition"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Debangshu entered a procedural city generation challenge. By structuring his code into an ordered scene graph—rendering the starry night sky first, then dark background high-rises, followed by illuminated foreground towers and a dashed roadway—he generated 100 completely unique city skylines at the touch of a key, winning 1st prize!"})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏞️"})," Kolkata Landscape Simulator"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Mamata built a dynamic weather landscape in Kolkata. By binding her scene graph to a time-of-day configuration dictionary, she smoothly transitioned her mountain lake scene from vibrant golden sunrise to misty dusk with atmospheric mountain color fading."})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Scene Graph Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Inverting Z-Index Layer Order"}),e.jsx("p",{className:"text-slate-400",children:"Drawing houses before mountains causes the mountain base polygon to draw right over the rooftops, completely burying the houses."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Non-Seeded Randomness in Animations"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"random.randint()"})," without ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"random.seed()"})," inside an animation loop causes buildings to flicker and change heights randomly on every frame."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Hardcoding Canvas Boundaries"}),e.jsx("p",{className:"text-slate-400",children:"Hardcoding mountain widths to 400px when the screen is resized to 1000px leaves jarring blank white gaps on the canvas edges. Always scale terrain to screen width."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Overlapping Coordinate Collisions"}),e.jsx("p",{className:"text-slate-400",children:"Randomizing building positions without spacing offsets causes skyscrapers to generate directly on top of each other, creating messy z-fighting visual artifacts."})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand the Painter's Algorithm and the 5-layer Z-index pipeline","I render background elements (sky, mountains) before midground and foreground","I use deterministic seeds (`random.seed()`) for repeatable procedural cityscapes","I know how to implement theme dictionaries for Day/Sunset/Night lighting transitions","I can generate procedural window grids across skyscrapers using nested coordinate loops","I always use `screen.tracer(0)` and `screen.update()` for sub-second scene rendering"].map((o,g)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:o})]},g))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How 2D game classics like Super Mario and Hollow Knight build immersive game worlds through layered parallax scrolling!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How switching between Day, Sunset, Night, and Cyberpunk themes instantly transforms the entire emotional mood of the scene!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Add a shimmering river reflection layer beneath the mountains by rendering inverted dark shapes!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In computer graphics, a masterpiece is not a single drawing—it is an orchestrated hierarchy of smaller components cooperating across space, depth, and time. Structuring your code into clean scene graphs gives you the power to generate infinite, living virtual worlds from pure mathematical logic."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(b,{title:"Scene Graph Composition FAQs",questions:de})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:ue,title:"Topic 4: Scene Graph Composition Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic4_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"Combining modular shapes into panoramic townscapes and mountain sunset scenes is one of the most rewarding milestones in our curriculum at Coder & AccoTax in Barrackpore and Kolkata. When students watch their individual houses, mountains, trees, and roads assemble into a living, breathing landscape, they realize that any visual world can be built through clean, disciplined functional composition!"})})]})]})},je=Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"}));export{we as T,be as a,_e as b,ve as c,je as d};
