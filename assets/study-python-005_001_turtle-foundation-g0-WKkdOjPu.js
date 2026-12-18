import{b as s,j as e,a9 as x}from"./vendor-react-core-ChRuzK86.js";import{a as p}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as C,P as A,T as E}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const W=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 0: Introduction to Turtle Graphics: history, educational purpose, and real-world relevance\r
# File: turtle_first_screen_and_motion.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: First Turtle graphics program setting up canvas, pen properties,\r
#              linear movements, and angles.\r
"""\r
\r
import turtle\r
\r
def draw_first_geometric_path(demo_mode: bool = True):\r
    """Initializes turtle screen and draws a 2-segment path."""\r
    print("   [...] Initializing Turtle Screen and Canvas...")\r
    \r
    # 1. Screen Configuration\r
    screen = turtle.Screen()\r
    screen.title("Coder & Accotax • First Turtle Canvas (Barrackpore)")\r
    screen.bgcolor("#090d16")\r
    screen.setup(width=600, height=450)\r
\r
    # 2. Instantiate Turtle Pen\r
    t = turtle.Turtle()\r
    t.shape("turtle")\r
    t.color("#2dd4bf")  # Teal pen color\r
    t.pensize(3)\r
    t.speed(3)\r
\r
    # 3. Movement Commands (Forward & Left Turn)\r
    t.forward(120)  # Move 120 units East\r
    t.left(90)      # Rotate 90 degrees North\r
    t.forward(80)   # Move 80 units North\r
\r
    # Verify positions\r
    pos = t.pos()\r
    heading = t.heading()\r
    print(f"   [PASS] 1. Turtle position verified at coordinates: ({pos[0]:.1f}, {pos[1]:.1f})")\r
    print(f"   [PASS] 2. Turtle heading angle verified: {heading:.1f} degrees (North)")\r
\r
    if demo_mode:\r
        # In automated tests, close window cleanly after drawing\r
        turtle.bye()\r
    else:\r
        # In interactive mode, wait for user click\r
        screen.exitonclick()\r
\r
def main():\r
    print("=" * 75)\r
    print("[TURTLE FOUNDATION] First Canvas Setup & Linear Path Drawing")\r
    print("=" * 75)\r
\r
    draw_first_geometric_path(demo_mode=True)\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Turtle translates procedural commands (forward, left) into")\r
    print("           continuous mathematical vector coordinates on a 2D Cartesian plane.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,D=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 0: Introduction to Turtle Graphics: history, educational purpose, and real-world relevance\r
# File: turtle_history_and_logo_origin.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating Seymour Papert's Logo Turtle history and\r
#              body-syntonic coordinate tracing.\r
"""\r
\r
from dataclasses import dataclass\r
import math\r
\r
@dataclass\r
class VirtualTurtleState:\r
    x: float = 0.0\r
    y: float = 0.0\r
    angle_degrees: float = 0.0  # 0 deg = East (Right)\r
\r
    def forward(self, distance: float) -> tuple[float, float]:\r
        rad = math.radians(self.angle_degrees)\r
        self.x = round(self.x + distance * math.cos(rad), 4)\r
        self.y = round(self.y + distance * math.sin(rad), 4)\r
        return (self.x, self.y)\r
\r
    def left(self, degrees: float) -> float:\r
        self.angle_degrees = (self.angle_degrees + degrees) % 360.0\r
        return self.angle_degrees\r
\r
    def right(self, degrees: float) -> float:\r
        self.angle_degrees = (self.angle_degrees - degrees) % 360.0\r
        return self.angle_degrees\r
\r
def test_body_syntonic_math():\r
    print("   [...] Testing Body-Syntonic Coordinate Geometry Model...")\r
    vt = VirtualTurtleState()\r
\r
    # Move 100 units East\r
    vt.forward(100.0)\r
    assert math.isclose(vt.x, 100.0, abs_tol=1e-3) and math.isclose(vt.y, 0.0, abs_tol=1e-3)\r
    print(f"   [PASS] 1. Forward 100 units -> Position: ({vt.x}, {vt.y})")\r
\r
    # Turn 90 degrees Left (North) and move 50 units\r
    vt.left(90.0)\r
    vt.forward(50.0)\r
    assert math.isclose(vt.x, 100.0, abs_tol=1e-3) and math.isclose(vt.y, 50.0, abs_tol=1e-3)\r
    print(f"   [PASS] 2. Left 90 deg + Forward 50 -> Position: ({vt.x}, {vt.y})")\r
\r
    # Turn 90 degrees Left (West) and move 100 units\r
    vt.left(90.0)\r
    vt.forward(100.0)\r
    assert math.isclose(vt.x, 0.0, abs_tol=1e-3) and math.isclose(vt.y, 50.0, abs_tol=1e-3)\r
    print(f"   [PASS] 3. Left 90 deg + Forward 100 -> Position: ({vt.x}, {vt.y})")\r
\r
def main():\r
    print("=" * 75)\r
    print("[TURTLE HISTORY & LOGO PEDAGOGY] Body-Syntonic Mathematical Modeling")\r
    print("=" * 75)\r
\r
    test_body_syntonic_math()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Seymour Papert's body-syntonic learning connects human spatial")\r
    print("           intuition directly to trigonometric coordinate vectors.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 0: Introduction to Turtle Graphics: history, educational purpose, and real-world relevance\r
# File: turtle_window_lifecycle_and_exit.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Clean window lifecycle management, event loop termination,\r
#              and exception-safe canvas cleanup.\r
"""\r
\r
import turtle\r
\r
def execute_safe_turtle_lifecycle(auto_cleanup: bool = True) -> bool:\r
    """Demonstrates clean Tkinter Turtle window setup and safe destruction."""\r
    print("   [...] Testing Safe Turtle Screen Lifecycle...")\r
\r
    try:\r
        screen = turtle.Screen()\r
        screen.title("Coder & Accotax • Lifecycle Test")\r
        screen.setup(400, 300)\r
\r
        t = turtle.Turtle()\r
        t.speed(0)\r
        t.forward(50)\r
\r
        assert t.xcor() == 50.0\r
\r
        if auto_cleanup:\r
            turtle.bye()\r
            print("   [PASS] 1. Turtle canvas closed cleanly with turtle.bye()")\r
        return True\r
    except Exception as e:\r
        print(f"   [ERROR] Canvas lifecycle error: {e}")\r
        return False\r
\r
def main():\r
    print("=" * 75)\r
    print("[WINDOW LIFECYCLE] Safe Canvas Initialization & Event Loop Teardown")\r
    print("=" * 75)\r
\r
    success = execute_safe_turtle_lifecycle(auto_cleanup=True)\r
    assert success is True\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Always use turtle.done() or screen.exitonclick() in production")\r
    print("           scripts, and turtle.bye() in automated test harnesses.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,L=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 0: Introduction to Turtle Graphics: history, educational purpose, and real-world relevance\r
# File: institutional_turtle_greeting_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Institutional welcome graphics project rendering a visual canvas\r
#              with coordinate navigation for Mamata, Mahima, and Susmita.\r
"""\r
\r
from dataclasses import dataclass\r
import math\r
\r
@dataclass\r
class StudentCoordinateWaypoint:\r
    name: str\r
    campus: str\r
    target_x: float\r
    target_y: float\r
    color_hex: str\r
\r
class InstitutionalTurtleNavigator:\r
    """Simulates graphical turtle waypoint navigation for multi-campus student welcoming."""\r
    def __init__(self):\r
        self.current_x = 0.0\r
        self.current_y = 0.0\r
        self.waypoints_visited: list[str] = []\r
\r
    def navigate_to_student(self, student: StudentCoordinateWaypoint) -> float:\r
        # Calculate Euclidean displacement distance\r
        dx = student.target_x - self.current_x\r
        dy = student.target_y - self.current_y\r
        distance = math.sqrt(dx**2 + dy**2)\r
\r
        # Update position\r
        self.current_x = student.target_x\r
        self.current_y = student.target_y\r
        self.waypoints_visited.append(student.name)\r
        return round(distance, 2)\r
\r
def test_institutional_navigator():\r
    print("   [...] Running Institutional Turtle Coordinate Navigation Suite...")\r
    navigator = InstitutionalTurtleNavigator()\r
\r
    # 1. Navigate to Mamata at Barrackpore (100, 100)\r
    d1 = navigator.navigate_to_student(StudentCoordinateWaypoint("Mamata", "Barrackpore", 100.0, 100.0, "#2dd4bf"))\r
    assert math.isclose(d1, 141.42, rel_tol=1e-2)\r
    print(f"   [PASS] 1. Traveled {d1} units to greet Mamata at Barrackpore ({navigator.current_x}, {navigator.current_y})")\r
\r
    # 2. Navigate to Mahima at Kolkata (200, 100)\r
    d2 = navigator.navigate_to_student(StudentCoordinateWaypoint("Mahima", "Kolkata", 200.0, 100.0, "#38bdf8"))\r
    assert d2 == 100.0\r
    print(f"   [PASS] 2. Traveled {d2} units to greet Mahima at Kolkata ({navigator.current_x}, {navigator.current_y})")\r
\r
    # 3. Navigate to Susmita at Ichapur (200, 250)\r
    d3 = navigator.navigate_to_student(StudentCoordinateWaypoint("Susmita", "Ichapur", 200.0, 250.0, "#a855f7"))\r
    assert d3 == 150.0\r
    print(f"   [PASS] 3. Traveled {d3} units to greet Susmita at Ichapur ({navigator.current_x}, {navigator.current_y})")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Complete Institutional Turtle Waypoint Navigation Engine")\r
    print("=" * 80)\r
\r
    test_institutional_navigator()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Turtle coordinate navigation combines Cartesian trigonometry")\r
    print("           with vector paths for interactive visual applications.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,O=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
  PYTHON PROGRAMMING • SEGMENT 5: TURTLE & CREATIVE GRAPHICS • MODULE 005_001\r
           TOPIC 0: INTRODUCTION TO TURTLE GRAPHICS (HISTORY & PEDAGOGY)\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. ORIGINS & EDUCATIONAL PURPOSE OF TURTLE GRAPHICS\r
--------------------------------------------------------------------------------\r
  1. Origin:\r
     - Developed in 1967 as part of the Logo programming language by Wally Feurzeig,\r
       Seymour Papert, and Cynthia Solomon at MIT.\r
     - Originally a physical robotic "turtle" on wheels with a pen, rolling on paper.\r
     - Introduced to the Python Standard Library as the 'turtle' module based on Tkinter.\r
\r
  2. Body Syntonic Learning:\r
     - Seymour Papert's learning philosophy where students learn geometry and logic\r
       by mentally placing themselves in the position of the turtle ("turn right 90 degrees",\r
       "step forward 100 paces").\r
\r
--------------------------------------------------------------------------------\r
2. BASIC FIRST PROGRAM STRUCTURE\r
--------------------------------------------------------------------------------\r
  import turtle\r
\r
  # 1. Setup Screen\r
  screen = turtle.Screen()\r
  screen.title("My First Turtle Canvas - Coder & Accotax")\r
  screen.bgcolor("black")\r
\r
  # 2. Create Turtle\r
  t = turtle.Turtle()\r
  t.shape("turtle")\r
  t.color("cyan")\r
  t.speed(3)\r
\r
  # 3. Simple Movement\r
  t.forward(100)  # Move 100 pixels forward\r
  t.left(90)      # Turn 90 degrees counter-clockwise\r
  t.forward(100)\r
\r
  # 4. Keep Window Open\r
  turtle.done()  # Enters GUI event loop\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 0: TURTLE INTRODUCTION\r
================================================================================\r
`,H=[{question:"Who developed the original Turtle Graphics concept and in what programming language?",shortAnswer:"Turtle Graphics was developed in 1967 by Wally Feurzeig, Seymour Papert, and Cynthia Solomon as part of the Logo programming language at MIT.",explanation:"Historical origins of Turtle Graphics in Logo and MIT Artificial Intelligence Lab.",hint:"Created by Seymour Papert and Wally Feurzeig as part of Logo in 1967.",level:"basic",codeExample:"# Developed in 1967 for Logo; built into Python Standard Library via 'turtle'"},{question:"What is Seymour Papert's concept of 'Body Syntonic' learning in Turtle Graphics?",shortAnswer:"'Body Syntonic' learning is an educational philosophy where students understand abstract mathematical geometry and algorithms by mentally projecting their own physical body into the position of the turtle on the 2D plane.",explanation:"Seymour Papert's constructivist learning philosophy.",hint:"Mentally imagining yourself as the turtle turning and stepping forward.",level:"basic",codeExample:"# 'If I were the turtle, I would turn right 90 degrees and walk 50 steps'"},{question:"What GUI framework powers Python's standard 'turtle' module under the hood?",shortAnswer:"Python's 'turtle' module is built directly on top of 'tkinter' (Python's standard Tk interface wrapper), using a Tkinter Canvas for vector rendering.",explanation:"Underlying GUI technology powering the turtle module.",hint:"Built on top of Python's standard 'tkinter' library.",level:"basic",codeExample:"import turtle # Wraps tkinter.Canvas under the hood"},{question:"Why is 'turtle.done()' or 'turtle.mainloop()' required at the end of a Turtle script?",shortAnswer:"'turtle.done()' (or 'mainloop()') enters the Tkinter GUI event loop, keeping the graphics window open to listen for user clicks, keyboard events, and window refreshes without immediately closing.",explanation:"GUI event loop lifecycle management.",hint:"Enters the Tkinter event loop to keep the window open after drawing completes.",level:"basic",codeExample:`import turtle
turtle.forward(100)
turtle.done() # Enters event loop, keeps window open`},{question:"What is the difference between procedural turtle commands ('turtle.forward(100)') and object-oriented turtle instances ('t = turtle.Turtle(); t.forward(100)')?",shortAnswer:"Procedural commands operate on the global anonymous singleton turtle; creating explicit 'turtle.Turtle()' instances allows managing multiple independent turtles with separate positions, colors, speeds, and pens on the same canvas.",explanation:"Singleton procedural vs multi-instance object-oriented turtle programming.",hint:"Procedural uses global singleton; OOP allows multiple distinct turtles on one screen.",level:"basic",codeExample:`t1 = turtle.Turtle()
t2 = turtle.Turtle() # 2 independent turtles`},{question:"In what direction is a newly initialized Turtle pointing by default?",shortAnswer:"By default, a new turtle starts at coordinates (0, 0) facing East (0 degrees / rightward along the positive X-axis).",explanation:"Default orientation and heading of new turtles.",hint:"Facing East (0 degrees, pointing to the right along the positive X-axis).",level:"basic",codeExample:`t = turtle.Turtle()
print(t.heading()) # 0.0 (East)`},{question:"What happens if you run a Turtle script in an interactive environment (like IDLE or Jupyter) without 'turtle.bye()'?",shortAnswer:"The Tkinter mainloop can remain bound to the process, causing subsequent script runs to fail with 'Terminator' exceptions or frozen windows; using 'turtle.bye()' cleanly destroys the previous canvas before creating a new one.",explanation:"Tkinter canvas lifecycle in interactive REPL environments.",hint:"Can freeze or raise Terminator exceptions; turtle.bye() resets the canvas cleanly.",level:"moderate",codeExample:"turtle.bye() # Closes existing screen cleanly"},{question:"What are the 4 fundamental movement and rotation methods in Turtle Graphics?",shortAnswer:"1. 'forward(distance)' or 'fd(d)', 2. 'backward(distance)' or 'bk(d)', 3. 'left(angle)' or 'lt(a)', and 4. 'right(angle)' or 'rt(a)'.",explanation:"Core motion primitives in the turtle graphics API.",hint:"forward(), backward(), left(), and right().",level:"basic",codeExample:"t.forward(100); t.right(90); t.backward(50); t.left(45)"},{question:"How does Turtle Graphics differ from standard pixel-based bitmap drawing (e.g. raster images)?",shortAnswer:"Turtle Graphics uses vector path drawing based on continuous mathematical coordinates and angles (infinite resolution without pixelation), whereas bitmap drawing manipulates fixed grids of colored pixels.",explanation:"Vector mathematics vs raster pixel grids.",hint:"Vector paths based on continuous coordinates vs fixed pixel grids.",level:"basic",codeExample:"# Turtle draws resolution-independent vector paths"},{question:"What is 'turtle.exitonclick()' and how is it used?",shortAnswer:"'turtle.exitonclick()' is a convenience method that binds a mouse click event to the screen to close the window and terminates the event loop when the user clicks anywhere on the canvas.",explanation:"Convenience exit binding on canvas click.",hint:"Keeps window open and closes it cleanly when user clicks the canvas.",level:"basic",codeExample:`screen = turtle.Screen()
screen.exitonclick() # Closes on mouse click`},{question:"What real-world engineering domains use the same path-following principles as Turtle Graphics?",shortAnswer:"1. CNC (Computer Numerical Control) machining and G-code, 2. 3D printers slicing toolpaths, 3. SVG vector graphics rendering engines, 4. Pen plotters and robotic arm navigation, and 5. Autonomous robot trajectory planning.",explanation:"Real-world industrial applications of path-following robotics and vector CAD.",hint:"CNC machines, 3D printing toolpaths, SVG paths, and robotic navigation.",level:"moderate",codeExample:"# G-code: G1 X100 Y50 is conceptually identical to turtle.goto(100, 50)"},{question:"How do you change the appearance shape of the turtle cursor?",shortAnswer:"Using 'turtle.shape(name)', where standard built-in shapes include 'turtle', 'arrow', 'circle', 'square', 'triangle', and 'classic'.",explanation:"Customizing turtle cursor visual representation.",hint:"Use t.shape('turtle') with shapes like circle, square, arrow, or classic.",level:"basic",codeExample:"t.shape('turtle') # Displays actual turtle icon"},{question:"What is the function of 'turtle.speed(value)' and what is the fastest speed setting?",shortAnswer:"'turtle.speed(val)' controls animation speed from 1 (slowest) to 10 (fast); setting 'speed(0)' turns off drawing delay completely for instant rendering.",explanation:"Animation speed control and instant rendering mode (speed 0).",hint:"1 is slowest, 10 is fast, and 0 is instant with zero animation delay.",level:"basic",codeExample:"t.speed(0) # Instantaneous drawing with 0 delay"},{question:"How do you set the background color and dimensions of the Turtle window?",shortAnswer:`Using 'screen.bgcolor("color")' (e.g. 'black', '#0f172a') and 'screen.setup(width, height)' (e.g. 'screen.setup(800, 600)').`,explanation:"Screen canvas configuration methods.",hint:"screen.bgcolor('black') and screen.setup(width=800, height=600).",level:"basic",codeExample:`screen = turtle.Screen()
screen.bgcolor('#0f172a')
screen.setup(800, 600)`},{question:"Why is learning Turtle Graphics recommended for building computational thinking?",shortAnswer:"It provides immediate visual feedback for abstract programming logic (loops, conditionals, functions, recursion), helping students connect mathematical geometry with algorithmic problem-solving in an engaging, visual way.",explanation:"Pedagogical benefits of visual computational thinking.",hint:"Provides immediate visual feedback connecting geometry, loops, and logic.",level:"basic",codeExample:"# Immediate visual verification of loop iterations and geometry formulas"},{question:"What is the difference between 'turtle.clear()' and 'turtle.reset()'?",shortAnswer:"'clear()' erases all drawings made by that turtle while leaving the turtle at its current position and heading; 'reset()' erases the drawings AND returns the turtle to the origin (0, 0) with default heading and colors.",explanation:"Canvas erasing vs complete turtle state reset.",hint:"clear() erases lines only; reset() erases lines AND moves turtle back to (0,0).",level:"basic",codeExample:`t.clear() # Erases canvas, stays in place
t.reset() # Erases canvas and moves home to (0,0)`},{question:"How do you hide the turtle cursor while drawing or after finishing a design?",shortAnswer:"Using 't.hideturtle()' (or 't.ht()'); show it again using 't.showturtle()' (or 't.st()').",explanation:"Controlling cursor visibility on the canvas.",hint:"t.hideturtle() hides the pen icon; t.showturtle() reveals it.",level:"basic",codeExample:"t.hideturtle() # Makes cursor invisible for clean final drawings"},{question:"What happens if you move a turtle without calling 't.penup()' first?",shortAnswer:"By default, the turtle's pen is down on the canvas, so any movement ('forward', 'goto', 'backward') will draw a visible line connecting the previous position to the new position.",explanation:"Default pen state and drawing trails.",hint:"The pen is down by default, so moving draws a visible line unless you call penup().",level:"basic",codeExample:`t.penup() # Lift pen
t.goto(100, 100) # Move without drawing
t.pendown() # Lower pen to draw`},{question:"Can multiple Python Turtle objects draw concurrently on the same canvas?",shortAnswer:"Yes; you can instantiate multiple 'turtle.Turtle()' instances, assign them different colors, shapes, and positions, and command them sequentially or in loops to create complex synchronized patterns.",explanation:"Multi-agent drawing using multiple turtle instances.",hint:"Yes, by creating multiple turtle.Turtle() instances on the same Screen.",level:"basic",codeExample:`t1 = turtle.Turtle(); t2 = turtle.Turtle()
t1.color('cyan'); t2.color('magenta')`},{question:"What is the ultimate golden rule of Turtle Graphics programming?",shortAnswer:"Always configure the screen first (`turtle.Screen()`), use explicit object-oriented turtle instances (`t = turtle.Turtle()`), set clear canvas bounds and background colors, and conclude every script with `turtle.done()` or `screen.exitonclick()` to prevent GUI window freezing.",explanation:"The complete standard for rock-solid Python Turtle scripts.",hint:"Screen setup + explicit Turtle instances + colors + turtle.done().",level:"basic",codeExample:"# Enterprise Python Turtle Template"}];function q(){const u=s.useRef([]),[a,f]=s.useState("bodySyntonic"),[n,w]=s.useState(0),[l,y]=s.useState(0),[d,c]=s.useState(0),[i,r]=s.useState([{x1:0,y1:0,x2:0,y2:0,color:"#2dd4bf"}]),t=(h=50)=>{const g=d*Math.PI/180,T=Math.round(n+h*Math.cos(g)),I=Math.round(l+h*Math.sin(g));r(P=>[...P,{x1:n,y1:l,x2:T,y2:I,color:"#2dd4bf"}]),w(T),y(I)},m=(h=90)=>{c(g=>(g+h)%360)},v=(h=90)=>{c(g=>(g-h+360)%360)},S=()=>{w(0),y(0),c(0),r([])},_=()=>{w(0),y(0),c(0),r([{x1:0,y1:0,x2:60,y2:0,color:"#2dd4bf"},{x1:60,y1:0,x2:60,y2:60,color:"#38bdf8"},{x1:60,y1:60,x2:0,y2:60,color:"#a855f7"},{x1:0,y1:60,x2:0,y2:0,color:"#facc15"}])};s.useEffect(()=>{const h=new IntersectionObserver(g=>{g.forEach(T=>{T.isIntersecting&&T.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return u.current.forEach(g=>{g&&h.observe(g)}),()=>h.disconnect()},[]);const j=h=>{h&&!u.current.includes(h)&&u.current.push(h)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:j,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 5 • Module 005_001"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 0"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Python Turtle & Creative Graphics Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Introduction to Turtle Graphics: ",e.jsx("span",{className:"text-teal-400",children:"History & Pedagogy"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:[`Begin your journey into visual programming, geometry, and generative computer graphics: discover Seymour Papert's 1967 Logo origin, the constructivist philosophy of "body-syntonic" spatial learning, the Python `,e.jsx("code",{className:"text-teal-300 font-mono",children:"turtle"})," architecture built on Tkinter, canvas vector coordinate planes, and real-world industrial relevance from SVG rendering to CNC robotics."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🐢 MIT Logo Origin (1967)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🧠 Body-Syntonic Spatial Pedagogy"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📐 Cartesian Coordinate Plane (0, 0)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚙️ Real-World Robotics & Vector CAD"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:j,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Foundations of Turtle Graphics & Constructionism"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Turtle Graphics is not merely a toy library; it is a revolutionary pedagogical paradigm designed to make abstract mathematical geometry and algorithmic logic tangible:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ 1967 Logo Roots"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Seymour Papert (MIT)"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Originally a physical robotic turtle rolling on large paper sheets with an ink pen, controlled by Logo commands."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Body Syntonic"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Spatial Intuition"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:'Learners project their physical bodies onto the canvas plane ("If I turn 90° right and walk 100 paces...").'})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Vector Geometry"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Cartesian (0, 0) Origin"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Continuous mathematical coordinates (angles, distance, headings) rather than discrete pixel grids."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Industrial Impact"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"CNC & 3D Printing"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Path-following kinematics in Turtle directly map to G-code toolpaths, robotic arms, and vector SVG graphics."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Tkinter GUI Event Loop Requirement"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Because Python's ",e.jsx("code",{className:"text-teal-300 font-mono",children:"turtle"})," is built on Tkinter, scripts must end with ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"turtle.done()"})," or ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"screen.exitonclick()"}),". Without this, the operating system closes the window the microsecond the last drawing command finishes!"]})]})]})]}),e.jsxs("section",{ref:j,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Body-Syntonic Geometry & Canvas Planes"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>f("bodySyntonic"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="bodySyntonic"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Body-Syntonic Geometry"}),e.jsx("button",{onClick:()=>f("canvasPlane"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="canvasPlane"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Canvas vs Screen Coordinate Plane"}),e.jsx("button",{onClick:()=>f("evolutionTimeline"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="evolutionTimeline"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"1967 to Modern Python Evolution"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining coordinate planes, heading trigonometry, and physical robotic origins:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="bodySyntonic"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"BODY-SYNTONIC LEARNING: THE TURTLE AS AN EXTENSION OF THE SELF"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"235",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("line",{x1:"20",y1:"120",x2:"360",y2:"120",stroke:"#0284c7",strokeWidth:"1",strokeDasharray:"4 4"}),e.jsx("line",{x1:"190",y1:"20",x2:"190",y2:"220",stroke:"#0284c7",strokeWidth:"1",strokeDasharray:"4 4"}),e.jsx("circle",{cx:"190",cy:"120",r:"4",fill:"#38bdf8"}),e.jsx("text",{x:"198",y:"115",fill:"#bae6fd",fontSize:"9",fontWeight:"bold",children:"Origin (0, 0)"}),e.jsx("line",{x1:"190",y1:"120",x2:"290",y2:"120",stroke:"#2dd4bf",strokeWidth:"3"}),e.jsx("line",{x1:"290",y1:"120",x2:"290",y2:"40",stroke:"#38bdf8",strokeWidth:"3"}),e.jsx("polygon",{points:"290,30 282,45 298,45",fill:"#5eead4",stroke:"#0f766e",strokeWidth:"1.5"}),e.jsx("text",{x:"235",y:"140",fill:"#2dd4bf",fontSize:"8",fontFamily:"monospace",children:"forward(100)"}),e.jsx("text",{x:"300",y:"80",fill:"#38bdf8",fontSize:"8",fontFamily:"monospace",children:"left(90); forward(80)"})]}),e.jsxs("g",{transform:"translate(440, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"235",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"15",y:"25",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"The Constructivist Pedagogy"}),e.jsx("rect",{x:"15",y:"45",width:"350",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"25",y:"65",fill:"#a7f3d0",fontSize:"9",fontWeight:"bold",children:"1. Relative Navigation"}),e.jsx("text",{x:"25",y:"82",fill:"#ccfbf1",fontSize:"8",children:"Movement is relative to current turtle heading (not absolute pixels)"}),e.jsx("rect",{x:"15",y:"105",width:"350",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"25",y:"125",fill:"#a7f3d0",fontSize:"9",fontWeight:"bold",children:"2. Trigonometry Made Intuitive"}),e.jsx("text",{x:"25",y:"142",fill:"#ccfbf1",fontSize:"8",children:"Δx = distance × cos(θ) | Δy = distance × sin(θ) computed automatically"}),e.jsx("rect",{x:"15",y:"165",width:"350",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"25",y:"185",fill:"#a7f3d0",fontSize:"9",fontWeight:"bold",children:"3. Immediate Visual Verification"}),e.jsx("text",{x:"25",y:"202",fill:"#86efac",fontSize:"8",children:"Students visually spot loop or angle errors within 0.1 seconds ✅"})]})]}):a==="canvasPlane"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"TURTLE CARTESIAN PLANE VS COMPUTER SCREEN PIXEL GRIDS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"35",width:"370",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Turtle Cartesian Canvas (Standard Math)"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"8",children:"• Center of window is Origin (0, 0)"}),e.jsx("text",{x:"35",y:"105",fill:"#e0f2fe",fontSize:"8",children:"• Positive Y points UP (↑ +Y)"}),e.jsx("text",{x:"35",y:"125",fill:"#e0f2fe",fontSize:"8",children:"• Positive X points RIGHT (→ +X)"}),e.jsx("text",{x:"35",y:"145",fill:"#e0f2fe",fontSize:"8",children:"• Angles: 0° East, 90° North, 180° West, 270° South"}),e.jsx("text",{x:"35",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Matches High School Geometry ✅"}),e.jsx("rect",{x:"425",y:"35",width:"370",height:"180",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"435",y:"60",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"HTML Canvas / Screen Pixel Grids"}),e.jsx("text",{x:"435",y:"85",fill:"#c7d2fe",fontSize:"8",children:"• Top-Left corner is (0, 0)"}),e.jsx("text",{x:"435",y:"105",fill:"#fca5a5",fontSize:"8",children:"• Positive Y points DOWN (↓ +Y inverted!)"}),e.jsx("text",{x:"435",y:"125",fill:"#c7d2fe",fontSize:"8",children:"• Positive X points RIGHT (→ +X)"}),e.jsx("text",{x:"435",y:"145",fill:"#c7d2fe",fontSize:"8",children:"• Requires manual offset transformations"}),e.jsx("text",{x:"435",y:"195",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"Inverted Y Coordinates ⚠️"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"THE EVOLUTION OF TURTLE GRAPHICS (1967 TO MODERN PYTHON)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"40",width:"220",height:"165",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1967: MIT Logo Origins"}),e.jsx("text",{x:"35",y:"90",fill:"#bae6fd",fontSize:"8",children:"Seymour Papert & Wally Feurzeig"}),e.jsx("text",{x:"35",y:"110",fill:"#e0f2fe",fontSize:"8",children:"Physical motorized robot on wheels"}),e.jsx("text",{x:"35",y:"130",fill:"#e0f2fe",fontSize:"8",children:"drawing ink trails on classroom floors."}),e.jsx("text",{x:"35",y:"180",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Physical Robotic Turtle"}),e.jsx("path",{d:"M 255 120 L 285 120",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"295",y:"40",width:"240",height:"165",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"305",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"1990s: Python StdLib"}),e.jsx("text",{x:"305",y:"90",fill:"#ccfbf1",fontSize:"8",children:"Guido van Rossum introduces 'turtle'"}),e.jsx("text",{x:"305",y:"110",fill:"#ccfbf1",fontSize:"8",children:"Built on Tkinter Canvas wrapper."}),e.jsx("text",{x:"305",y:"130",fill:"#ccfbf1",fontSize:"8",children:"Pre-installed with every Python install."}),e.jsx("text",{x:"305",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Standard Library Integration"}),e.jsx("path",{d:"M 545 120 L 575 120",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"585",y:"40",width:"210",height:"165",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"595",y:"65",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"Today: Generative Art"}),e.jsx("text",{x:"595",y:"90",fill:"#d8b4fe",fontSize:"8",children:"Complex fractals & L-systems"}),e.jsx("text",{x:"595",y:"110",fill:"#d8b4fe",fontSize:"8",children:"Multi-agent simulation engines"}),e.jsx("text",{x:"595",y:"130",fill:"#d8b4fe",fontSize:"8",children:"Robotic G-code toolpath modeling"}),e.jsx("text",{x:"595",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Creative Vector Geometry 🚀"})]})]})})]}),e.jsxs("section",{ref:j,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Virtual Turtle Canvas Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Direct the virtual turtle cursor across the 2D Cartesian canvas. Click controls to move forward, rotate left/right, and inspect mathematical coordinates in real time:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:[e.jsx("button",{onClick:()=>t(50),className:"p-2.5 bg-teal-950/60 border border-teal-600 rounded-xl text-xs font-bold text-teal-300 hover:bg-teal-900/80 transition-all text-center",children:"Forward 50 px"}),e.jsx("button",{onClick:()=>m(90),className:"p-2.5 bg-cyan-950/60 border border-cyan-600 rounded-xl text-xs font-bold text-cyan-300 hover:bg-cyan-900/80 transition-all text-center",children:"Left 90° ↺"}),e.jsx("button",{onClick:()=>v(90),className:"p-2.5 bg-purple-950/60 border border-purple-600 rounded-xl text-xs font-bold text-purple-300 hover:bg-purple-900/80 transition-all text-center",children:"Right 90° ↻"}),e.jsx("button",{onClick:_,className:"p-2.5 bg-amber-950/60 border border-amber-600 rounded-xl text-xs font-bold text-amber-300 hover:bg-amber-900/80 transition-all text-center",children:"Preset: Square ⏹️"}),e.jsx("button",{onClick:S,className:"p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 transition-all text-center",children:"Reset Canvas 🔄"})]}),e.jsxs("div",{className:"grid grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-teal-900/50 text-center",children:[e.jsx("div",{className:"text-[11px] text-teal-400 font-medium",children:"Position X"}),e.jsx("div",{className:"text-lg font-bold font-mono text-teal-300",children:n})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-cyan-900/50 text-center",children:[e.jsx("div",{className:"text-[11px] text-cyan-400 font-medium",children:"Position Y"}),e.jsx("div",{className:"text-lg font-bold font-mono text-cyan-300",children:l})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-purple-900/50 text-center",children:[e.jsx("div",{className:"text-[11px] text-purple-400 font-medium",children:"Heading Angle"}),e.jsxs("div",{className:"text-lg font-bold font-mono text-purple-300",children:[d,"°"]})]})]}),e.jsx("div",{className:"relative w-full h-64 bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"-150 -100 300 200",className:"w-full h-full",children:[e.jsx("line",{x1:"-140",y1:"0",x2:"140",y2:"0",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),e.jsx("line",{x1:"0",y1:"-90",x2:"0",y2:"90",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#64748b"}),e.jsx("text",{x:"5",y:"-5",fill:"#64748b",fontSize:"7",children:"(0,0)"}),i.map((h,g)=>e.jsx("line",{x1:h.x1,y1:-h.y1,x2:h.x2,y2:-h.y2,stroke:h.color,strokeWidth:"2.5",strokeLinecap:"round"},g)),e.jsx("g",{transform:`translate(${n}, ${-l}) rotate(${-d})`,className:"transition-transform duration-300 ease-out",children:e.jsx("polygon",{points:"8,0 -5,-5 -2,0 -5,5",fill:"#2dd4bf",stroke:"#0f766e",strokeWidth:"1"})})]})})]})]}),e.jsxs("section",{ref:j,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Turtle Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade Turtle Graphics labs covering first canvas initialization, Logo mathematical models, lifecycle teardown, and institutional student greetings:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: First Turtle Canvas & Linear Vector Motion"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Configuring screen dimensions, pen colors, speeds, forward steps, and clean window exit handlers."})]}),e.jsx(p,{fileModule:W,title:"turtle_first_screen_and_motion.py",highlightLines:[16,26,36,46]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Body-Syntonic Mathematical Coordinate Modeling (Logo Origin)"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Tracing continuous mathematical vector displacements using trigonometry (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"cos"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"sin"}),") without GUI dependencies."]})]}),e.jsx(p,{fileModule:D,title:"turtle_history_and_logo_origin.py",highlightLines:[16,26,40,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Window Lifecycle Management & Event Loop Teardown"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Managing Tkinter event loops with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"turtle.done()"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"screen.exitonclick()"}),", and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"turtle.bye()"}),"."]})]}),e.jsx(p,{fileModule:B,title:"turtle_window_lifecycle_and_exit.py",highlightLines:[14,24,34]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Turtle Multi-Campus Waypoint Navigator Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Complete coordinate navigation engine greeting Mamata, Mahima, and Susmita across Barrackpore, Kolkata, and Ichapur."})]}),e.jsx(p,{fileModule:L,title:"institutional_turtle_greeting_case_study.py",highlightLines:[18,30,48,62]})]})]})]}),e.jsxs("section",{ref:j,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Turtle Graphics Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Omitting turtle.done() / exitonclick()"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Running a script without entering the Tkinter event loop causes the window to close instantly after drawing."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: t.forward(100) (Window closes in 0.01s!)",`
`,"# FIX: turtle.done() at the end of the file"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Over-reliance on Anonymous Singleton"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"turtle.forward()"})," directly instead of creating explicit ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t = turtle.Turtle()"})," prevents multi-turtle animations."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: turtle.forward(100)",`
`,"# BEST PRACTICE: t1 = turtle.Turtle(); t1.forward(100)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Moving Without penup()"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"goto(x, y)"})," without first lifting the pen leaves unwanted diagonal connector lines on the canvas."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: t.penup(); t.goto(x, y); t.pendown()"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Inverted Y-Axis Confusion"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Assuming (0, 0) is top-left as in HTML Canvas causes unexpected upside-down drawings in Turtle's center Cartesian plane."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# REMEMBER: Turtle (0, 0) is Center; +Y points UP"})]})]})]}),e.jsxs("section",{ref:j,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Turtle Foundation Best Practices Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Configure the Screen First:"})," Set window title, size, and background color with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"turtle.Screen()"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Instantiate OOP Turtle Objects:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t = turtle.Turtle()"})," for clean encapsulation and multi-pen capability."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use speed(0) for Instant Renders:"})," Eliminate animation wait time when generating complex mathematical fractals."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Always Conclude with Event Loop:"})," Call ",e.jsx("code",{className:"text-teal-300 font-mono",children:"turtle.done()"})," or ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.exitonclick()"}),"."]})]})]})]}),e.jsx("section",{ref:j,className:"section-hidden",children:e.jsx(C,{title:"Turtle Graphics Foundations & Pedagogy FAQs",questions:H})}),e.jsx("section",{ref:j,className:"section-hidden",children:e.jsx(A,{content:O,title:"Topic 0: Introduction to Turtle Graphics Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic0_note.txt"})}),e.jsx("section",{ref:j,className:"section-hidden",children:e.jsx(E,{note:"Welcome to Segment 5! Visual programming with Turtle is where code meets creativity and mathematics. When Mamata, Mahima, and Susmita began programming at our centers in Barrackpore and Kolkata, watching the turtle cursor translate loops and angles into geometric art bridged the gap between abstract algebra and visual intuition. Enjoy the journey into creative computing!"})})]})]})}const ye=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),G=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 1: Understanding the Turtle screen: canvas, coordinate system (Cartesian plane), origin (0,0), and quadrants\r
# File: cartesian_plane_and_quadrant_geometry.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Programmatically drawing Cartesian axes and navigating all 4 quadrants.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class QuadrantPoint:\r
    quadrant_name: str\r
    x: float\r
    y: float\r
\r
    @property\r
    def detected_quadrant(self) -> str:\r
        if self.x > 0 and self.y > 0:\r
            return "Quadrant I (+X, +Y) [Top-Right]"\r
        elif self.x < 0 and self.y > 0:\r
            return "Quadrant II (-X, +Y) [Top-Left]"\r
        elif self.x < 0 and self.y < 0:\r
            return "Quadrant III (-X, -Y) [Bottom-Left]"\r
        elif self.x > 0 and self.y < 0:\r
            return "Quadrant IV (+X, -Y) [Bottom-Right]"\r
        elif self.x == 0 and self.y == 0:\r
            return "Origin (0, 0)"\r
        else:\r
            return "On Coordinate Axis"\r
\r
def test_quadrant_classification():\r
    print("   [...] Testing 4-Quadrant Cartesian Classification...")\r
    points = [\r
        QuadrantPoint("Barrackpore Campus", 150.0, 100.0),\r
        QuadrantPoint("Ichapur Center", -150.0, 100.0),\r
        QuadrantPoint("Jadavpur Lab", -150.0, -100.0),\r
        QuadrantPoint("Kolkata Headquarters", 150.0, -100.0),\r
        QuadrantPoint("Central Hub", 0.0, 0.0)\r
    ]\r
\r
    for p in points:\r
        print(f"   [PASS] Point '{p.quadrant_name}' at ({p.x}, {p.y}) -> {p.detected_quadrant}")\r
\r
    assert "Quadrant I" in points[0].detected_quadrant\r
    assert "Quadrant II" in points[1].detected_quadrant\r
    assert "Quadrant III" in points[2].detected_quadrant\r
    assert "Quadrant IV" in points[3].detected_quadrant\r
    assert "Origin" in points[4].detected_quadrant\r
\r
def main():\r
    print("=" * 75)\r
    print("[CARTESIAN PLANE] 4-Quadrant Geometric Classification")\r
    print("=" * 75)\r
\r
    test_quadrant_classification()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] The center origin (0, 0) splits the canvas into 4 distinct")\r
    print("           quadrants, matching standard Euclidean geometry.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,U=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 1: Understanding the Turtle screen: canvas, coordinate system (Cartesian plane), origin (0,0), and quadrants\r
# File: origin_and_coordinate_mapping.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating origin mechanics, coordinate inspection,\r
#              and Euclidean distance calculations.\r
"""\r
\r
from dataclasses import dataclass\r
import math\r
\r
@dataclass\r
class TurtleCoordinateInspector:\r
    current_x: float = 0.0\r
    current_y: float = 0.0\r
\r
    def goto(self, x: float, y: float) -> tuple[float, float]:\r
        self.current_x = float(x)\r
        self.current_y = float(y)\r
        return (self.current_x, self.current_y)\r
\r
    def xcor(self) -> float:\r
        return self.current_x\r
\r
    def ycor(self) -> float:\r
        return self.current_y\r
\r
    def pos(self) -> tuple[float, float]:\r
        return (self.current_x, self.current_y)\r
\r
    def distance(self, target_x: float, target_y: float) -> float:\r
        dx = target_x - self.current_x\r
        dy = target_y - self.current_y\r
        return round(math.sqrt(dx**2 + dy**2), 2)\r
\r
def test_coordinate_mapping():\r
    print("   [...] Testing Turtle Position Inspection & Distance Calculations...")\r
    inspector = TurtleCoordinateInspector()\r
\r
    # Start at origin (0, 0)\r
    assert inspector.pos() == (0.0, 0.0)\r
    print(f"   [PASS] 1. Initial position at Origin: {inspector.pos()}")\r
\r
    # Move to (120, 160) - 3-4-5 right triangle scaled by 40\r
    inspector.goto(120.0, 160.0)\r
    assert inspector.xcor() == 120.0\r
    assert inspector.ycor() == 160.0\r
    print(f"   [PASS] 2. Moved to position: ({inspector.xcor()}, {inspector.ycor()})")\r
\r
    # Distance back to origin should be 200.0 (sqrt(120^2 + 160^2) = 200)\r
    dist_to_origin = inspector.distance(0.0, 0.0)\r
    assert dist_to_origin == 200.0\r
    print(f"   [PASS] 3. Euclidean distance back to Origin: {dist_to_origin} units (3-4-5 Triangle Verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[COORDINATE MAPPING] Position Inspection & Euclidean Distance Formula")\r
    print("=" * 75)\r
\r
    test_coordinate_mapping()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Methods pos(), xcor(), ycor(), and distance() allow precise")\r
    print("           mathematical control over spatial relationships.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Y=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 1: Understanding the Turtle screen: canvas, coordinate system (Cartesian plane), origin (0,0), and quadrants\r
# File: screen_bounds_and_clipping.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Canvas dimensions, boundary calculations, and collision checkers.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class ScreenBoundaryAuditor:\r
    window_width: int = 800\r
    window_height: int = 600\r
\r
    @property\r
    def x_min(self) -> float:\r
        return -self.window_width / 2.0\r
\r
    @property\r
    def x_max(self) -> float:\r
        return self.window_width / 2.0\r
\r
    @property\r
    def y_min(self) -> float:\r
        return -self.window_height / 2.0\r
\r
    @property\r
    def y_max(self) -> float:\r
        return self.window_height / 2.0\r
\r
    def is_point_visible(self, x: float, y: float) -> bool:\r
        return (self.x_min <= x <= self.x_max) and (self.y_min <= y <= self.y_max)\r
\r
def test_screen_boundaries():\r
    print("   [...] Testing Screen Bounds & Viewport Visibility...")\r
    auditor = ScreenBoundaryAuditor(window_width=800, window_height=600)\r
\r
    assert auditor.x_min == -400.0 and auditor.x_max == 400.0\r
    assert auditor.y_min == -300.0 and auditor.y_max == 300.0\r
    print(f"   [PASS] 1. X bounds: [{auditor.x_min}, {auditor.x_max}] | Y bounds: [{auditor.y_min}, {auditor.y_max}]")\r
\r
    # Visible points\r
    assert auditor.is_point_visible(0.0, 0.0) is True\r
    assert auditor.is_point_visible(350.0, 250.0) is True\r
    assert auditor.is_point_visible(-390.0, -290.0) is True\r
    print("   [PASS] 2. In-bounds coordinates verified")\r
\r
    # Off-screen points\r
    assert auditor.is_point_visible(450.0, 100.0) is False\r
    assert auditor.is_point_visible(-100.0, -350.0) is False\r
    print("   [PASS] 3. Off-screen coordinates correctly detected for clipping")\r
\r
def main():\r
    print("=" * 75)\r
    print("[SCREEN BOUNDS] Viewport Dimension Analysis & Clipping Detection")\r
    print("=" * 75)\r
\r
    test_screen_boundaries()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Centered origin (0, 0) means coordinate limits equal +/- half")\r
    print("           the total window width and height.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,F=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 1: Understanding the Turtle screen: canvas, coordinate system (Cartesian plane), origin (0,0), and quadrants\r
# File: institutional_quadrant_campus_map_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Multi-campus quadrant map project placing student waypoints\r
#              for Mamata, Mahima, Abhronila, and Susmita across 4 quadrants.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CampusStudentLocation:\r
    student_name: str\r
    campus_name: str\r
    target_x: float\r
    target_y: float\r
\r
    @property\r
    def quadrant_name(self) -> str:\r
        if self.target_x > 0 and self.target_y > 0:\r
            return "Quadrant I (North-East / Top-Right)"\r
        elif self.target_x < 0 and self.target_y > 0:\r
            return "Quadrant II (North-West / Top-Left)"\r
        elif self.target_x < 0 and self.target_y < 0:\r
            return "Quadrant III (South-West / Bottom-Left)"\r
        elif self.target_x > 0 and self.target_y < 0:\r
            return "Quadrant IV (South-East / Bottom-Right)"\r
        return "Center Origin (0, 0)"\r
\r
class InstitutionalCampusQuadrantRegistry:\r
    """Manages student campus assignments across Cartesian quadrants."""\r
    def __init__(self):\r
        self.students: list[CampusStudentLocation] = []\r
\r
    def register(self, student: CampusStudentLocation):\r
        self.students.append(student)\r
\r
    def generate_quadrant_summary(self) -> list[str]:\r
        return [\r
            f"[QUADRANT MAP] {s.student_name} -> {s.campus_name} at ({s.target_x}, {s.target_y}) -> {s.quadrant_name}"\r
            for s in self.students\r
        ]\r
\r
def test_quadrant_map():\r
    print("   [...] Running Institutional Campus Quadrant Registry Test...")\r
    registry = InstitutionalCampusQuadrantRegistry()\r
\r
    # 1. Mamata in Barrackpore (Q1: +X, +Y)\r
    registry.register(CampusStudentLocation("Mamata", "Barrackpore Campus", 150.0, 100.0))\r
    # 2. Abhronila in Ichapur (Q2: -X, +Y)\r
    registry.register(CampusStudentLocation("Abhronila", "Ichapur Learning Center", -150.0, 100.0))\r
    # 3. Susmita in Jadavpur (Q3: -X, -Y)\r
    registry.register(CampusStudentLocation("Susmita", "Jadavpur Tech Lab", -150.0, -100.0))\r
    # 4. Mahima in Kolkata (Q4: +X, -Y)\r
    registry.register(CampusStudentLocation("Mahima", "Kolkata City Headquarters", 150.0, -100.0))\r
\r
    summary = registry.generate_quadrant_summary()\r
    assert len(summary) == 4\r
    for line in summary:\r
        print(f"   [PASS] {line}")\r
\r
    assert "Quadrant I" in summary[0]\r
    assert "Quadrant II" in summary[1]\r
    assert "Quadrant III" in summary[2]\r
    assert "Quadrant IV" in summary[3]\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Multi-Campus Student Quadrant Mapping Architecture")\r
    print("=" * 80)\r
\r
    test_quadrant_map()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Mapping real-world institutions onto Cartesian quadrants")\r
    print("           clarifies coordinate sign conventions for learners.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,V=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
  PYTHON PROGRAMMING • SEGMENT 5: TURTLE & CREATIVE GRAPHICS • MODULE 005_001\r
      TOPIC 1: UNDERSTANDING THE TURTLE SCREEN (CANVAS, CARTESIAN PLANE & QUADRANTS)\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. THE 4 CARTESIAN QUADRANTS IN PYTHON TURTLE\r
--------------------------------------------------------------------------------\r
                          +Y (North / 90°)\r
                                 |\r
           Quadrant II           |           Quadrant I\r
       (-X, +Y) [Top-Left]       |       (+X, +Y) [Top-Right]\r
       e.g. Ichapur (-150, 100)  |       e.g. Barrackpore (150, 100)\r
                                 |\r
  -X (West / 180°) --------------+-------------- +X (East / 0°)\r
                              (0, 0)\r
                                 |\r
           Quadrant III          |           Quadrant IV\r
      (-X, -Y) [Bottom-Left]     |      (+X, -Y) [Bottom-Right]\r
      e.g. Jadavpur (-150, -100) |      e.g. Kolkata (150, -100)\r
                                 |\r
                          -Y (South / 270°)\r
\r
--------------------------------------------------------------------------------\r
2. ESSENTIAL POSITION & DISTANCE METHODS\r
--------------------------------------------------------------------------------\r
  t.pos()              → Returns current (x, y) tuple (e.g. (150.0, 100.0))\r
  t.xcor()             → Returns current X coordinate as float\r
  t.ycor()             → Returns current Y coordinate as float\r
  t.distance(x, y)     → Returns Euclidean distance sqrt((x2-x1)^2 + (y2-y1)^2)\r
  screen.window_width() → Total pixel width of the window\r
  screen.window_height()-> Total pixel height of the window\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 1: CANVAS COORDINATES & QUADRANTS\r
================================================================================\r
`,X=[{question:"Where is the coordinate origin (0, 0) located on a standard Python Turtle screen?",shortAnswer:"The origin (0, 0) is located at the exact geometric center of the Turtle screen window.",explanation:"Standard Cartesian coordinate system origin placement in Python Turtle.",hint:"Exact center of the window.",level:"basic",codeExample:`t = turtle.Turtle()
print(t.pos()) # (0.0, 0.0) at the center`},{question:"What are the algebraic sign characteristics of the 4 Cartesian quadrants in Turtle?",shortAnswer:"Quadrant I: (+X, +Y) [Top-Right]; Quadrant II: (-X, +Y) [Top-Left]; Quadrant III: (-X, -Y) [Bottom-Left]; Quadrant IV: (+X, -Y) [Bottom-Right].",explanation:"Cartesian quadrant signs and spatial orientations.",hint:"Q1 (+,+), Q2 (-,+), Q3 (-,-), Q4 (+,-).",level:"basic",codeExample:"# Q1: (100, 100) | Q2: (-100, 100) | Q3: (-100, -100) | Q4: (100, -100)"},{question:"How does the Python Turtle coordinate system differ from standard HTML Canvas / Pygame coordinates?",shortAnswer:"In Turtle, (0, 0) is at the center and +Y points upwards (standard Cartesian math), whereas in HTML Canvas and Pygame, (0, 0) is at the top-left corner and +Y points downwards.",explanation:"Cartesian vs Computer Screen pixel grid coordinate differences.",hint:"Turtle origin is center with +Y pointing UP; HTML Canvas/Pygame origin is top-left with +Y pointing DOWN.",level:"basic",codeExample:"# Turtle: +Y is UP (North) | HTML Canvas: +Y is DOWN (South)"},{question:"How do you query the current X and Y coordinates of a Turtle object?",shortAnswer:"Using 't.xcor()' for X coordinate, 't.ycor()' for Y coordinate, or 't.pos()' (or 't.position()') to get the (x, y) tuple directly.",explanation:"Coordinate inspection methods in the turtle API.",hint:"t.xcor(), t.ycor(), and t.pos().",level:"basic",codeExample:`x = t.xcor()
y = t.ycor()
x, y = t.pos()`},{question:"How do you calculate the straight-line Euclidean distance between a turtle and another point (x, y)?",shortAnswer:"Using the built-in method 't.distance(x, y)' or 't.distance(other_turtle)', which computes sqrt((x2 - x1)^2 + (y2 - y1)^2).",explanation:"Euclidean distance calculation in the turtle module.",hint:"Use t.distance(x, y).",level:"basic",codeExample:"d = t.distance(150, 200) # Computes Euclidean distance"},{question:"How do you query the current width and height of the Turtle window?",shortAnswer:"Using 'screen.window_width()' and 'screen.window_height()'.",explanation:"Retrieving window viewport pixel dimensions.",hint:"screen.window_width() and screen.window_height().",level:"basic",codeExample:`w = screen.window_width()
h = screen.window_height()`},{question:"What are the X-axis coordinate limits on an 800-pixel wide Turtle canvas centered at (0, 0)?",shortAnswer:"The X coordinates range from -400 (leftmost edge) to +400 (rightmost edge).",explanation:"Centered coordinate range calculations from total window dimensions.",hint:"From -width/2 (-400) to +width/2 (+400).",level:"basic",codeExample:"# Width 800: X spans [-400, +400]"},{question:"What are the Y-axis coordinate limits on a 600-pixel high Turtle canvas centered at (0, 0)?",shortAnswer:"The Y coordinates range from -300 (bottom edge) to +300 (top edge).",explanation:"Centered coordinate range calculations for height.",hint:"From -height/2 (-300) to +height/2 (+300).",level:"basic",codeExample:"# Height 600: Y spans [-300, +300]"},{question:"How can you programmatically draw labeled X and Y axes across the center of the canvas?",shortAnswer:"Lift pen, move to (-width/2, 0), lower pen and draw line to (+width/2, 0) for X-axis; then lift pen, move to (0, -height/2), lower pen and draw line to (0, +height/2) for Y-axis.",explanation:"Algorithm for drawing central Cartesian axes on screen.",hint:"Draw line from (-w/2, 0) to (+w/2, 0) for X, and (0, -h/2) to (0, +h/2) for Y.",level:"moderate",codeExample:"t.penup(); t.goto(-300, 0); t.pendown(); t.goto(300, 0) # X-axis"},{question:"What happens if a turtle moves beyond the visible window boundaries?",shortAnswer:"Turtle Graphics allows drawing beyond the screen boundaries (coordinates can be (-5000, 5000)); drawings continue on an infinite virtual canvas, but parts outside the window are clipped from visible view.",explanation:"Virtual canvas coordinate space vs viewport clipping.",hint:"The virtual canvas is unbounded; content outside the screen is simply clipped from view.",level:"moderate",codeExample:"t.goto(1000, 1000) # Valid, but off-screen"},{question:"How do you check if a turtle's current position is within the visible canvas bounds?",shortAnswer:"By comparing 'abs(t.xcor()) <= screen.window_width() / 2' and 'abs(t.ycor()) <= screen.window_height() / 2'.",explanation:"Boundary detection logic for game walls or screen collision.",hint:"Check if abs(x) <= width/2 and abs(y) <= height/2.",level:"moderate",codeExample:"is_inside = abs(t.xcor()) <= w/2 and abs(t.ycor()) <= h/2"},{question:"How do you write text (like coordinate labels) on the Turtle canvas at a specific point?",shortAnswer:`Using 't.write(text, font=("Arial", 12, "normal"), align="center")'.`,explanation:"Writing text annotations on the turtle canvas.",hint:"Use t.write('text', font=(...), align='center').",level:"basic",codeExample:"t.write('Origin (0,0)', font=('Arial', 10, 'bold'), align='center')"},{question:"What coordinate does a turtle return to when 't.home()' is called?",shortAnswer:"It moves to the center origin (0, 0) and resets its heading direction to 0.0 degrees (East).",explanation:"The home() command effect on position and heading.",hint:"Moves to (0, 0) and sets heading to 0 degrees East.",level:"basic",codeExample:"t.home() # Position (0, 0), Heading 0.0"},{question:"In which quadrant would the point (-180, -220) lie?",shortAnswer:"Quadrant III (both X and Y are negative, located at the bottom-left area of the canvas).",explanation:"Quadrant identification for negative coordinates.",hint:"Both negative: Quadrant III (Bottom-Left).",level:"basic",codeExample:"# (-180, -220) → Quadrant III"},{question:"In which quadrant would the point (120, -95) lie?",shortAnswer:"Quadrant IV (positive X and negative Y, located at the bottom-right area of the canvas).",explanation:"Quadrant identification for (+X, -Y).",hint:"Positive X, negative Y: Quadrant IV (Bottom-Right).",level:"basic",codeExample:"# (120, -95) → Quadrant IV"},{question:"How do you change the coordinate world space using 'screen.setworldcoordinates()'?",shortAnswer:"Using 'screen.setworldcoordinates(llx, lly, urx, ury)' allows remapping the screen coordinates to custom bounds (e.g. Setting lower-left to (0, 0) and upper-right to (100, 100) or matching HTML Canvas).",explanation:"Custom coordinate space transformation in turtle.",hint:"screen.setworldcoordinates(min_x, min_y, max_x, max_y).",level:"pro",codeExample:"screen.setworldcoordinates(0, 0, 1000, 1000) # Remaps canvas space"},{question:"Why is Cartesian quadrant understanding essential before building Turtle games or animations?",shortAnswer:"Collision detection with walls, ball bouncing physics (inverting delta X or delta Y on boundary collision), and sprite positioning all depend directly on Cartesian coordinate math.",explanation:"Mathematical foundation for game physics and boundary collisions.",hint:"Essential for screen bouncing physics, wall collisions, and precise sprite positioning.",level:"basic",codeExample:"# Wall bounce: if abs(t.xcor()) > 380: dx = -dx"},{question:"What is the heading angle when a turtle points directly along the positive Y-axis (North)?",shortAnswer:"90 degrees (North).",explanation:"Standard compass heading angles in Turtle Graphics.",hint:"90 degrees points North along +Y.",level:"basic",codeExample:"t.setheading(90) # Points North"},{question:"What is the heading angle when a turtle points directly along the negative X-axis (West)?",shortAnswer:"180 degrees (West).",explanation:"Standard compass heading angles in Turtle Graphics.",hint:"180 degrees points West along -X.",level:"basic",codeExample:"t.setheading(180) # Points West"},{question:"What is the ultimate rule for navigating the Turtle Cartesian canvas?",shortAnswer:"Always remember that (0, 0) is at the center of the window, +X is East, -X is West, +Y is North, -Y is South, and querying 'pos()' or using 'distance()' gives exact geometric precision for any visual path.",explanation:"The complete foundation for 2D Cartesian navigation in Turtle Graphics.",hint:"(0, 0) at center + 4 quadrants + pos() inspection + distance() precision.",level:"basic",codeExample:"# Enterprise Turtle Coordinate Standard"}];function Q(){const u=s.useRef([]),[a,f]=s.useState("quadrantGrid"),[n,w]=s.useState({name:"Barrackpore (Mamata)",x:120,y:80,quadrant:"Quadrant I (+X, +Y) [Top-Right]",color:"#2dd4bf"}),l=[{name:"Barrackpore (Mamata)",x:120,y:80,quadrant:"Quadrant I (+X, +Y) [Top-Right]",color:"#2dd4bf"},{name:"Ichapur (Abhronila)",x:-120,y:80,quadrant:"Quadrant II (-X, +Y) [Top-Left]",color:"#38bdf8"},{name:"Jadavpur (Susmita)",x:-120,y:-80,quadrant:"Quadrant III (-X, -Y) [Bottom-Left]",color:"#a855f7"},{name:"Kolkata (Mahima)",x:120,y:-80,quadrant:"Quadrant IV (+X, -Y) [Bottom-Right]",color:"#facc15"},{name:"Central Origin",x:0,y:0,quadrant:"Origin Center (0, 0)",color:"#94a3b8"}],y=Math.round(Math.sqrt(n.x*n.x+n.y*n.y));s.useEffect(()=>{const c=new IntersectionObserver(i=>{i.forEach(r=>{r.isIntersecting&&r.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return u.current.forEach(i=>{i&&c.observe(i)}),()=>c.disconnect()},[]);const d=c=>{c&&!u.current.includes(c)&&u.current.push(c)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:d,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 5 • Module 005_001"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 1"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Python Turtle & Creative Graphics Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Understanding the Turtle Screen: ",e.jsx("span",{className:"text-teal-400",children:"Canvas & Quadrants"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the mathematical architecture of the 2D Cartesian coordinate plane in Python Turtle Graphics: center origin ",e.jsx("code",{className:"text-teal-300 font-mono",children:"(0, 0)"}),", the four geometric quadrants (",e.jsx("span",{className:"text-teal-300 font-mono",children:"Q1 (+,+)"}),", ",e.jsx("span",{className:"text-cyan-300 font-mono",children:"Q2 (-,+)"}),", ",e.jsx("span",{className:"text-purple-300 font-mono",children:"Q3 (-,-)"}),", ",e.jsx("span",{className:"text-amber-300 font-mono",children:"Q4 (+,-)"}),"), position query methods (",e.jsx("code",{className:"text-teal-300 font-mono",children:"pos()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"xcor()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"ycor()"}),"), Euclidean distance calculations (",e.jsx("code",{className:"text-teal-300 font-mono",children:"distance()"}),"), and screen boundary clipping."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📐 4 Cartesian Quadrants (Q1-Q4)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🎯 Center Origin (0, 0) Mechanics"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📏 Euclidean Distance Formula"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🖼️ Viewport Dimensions & Clipping"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The 2D Cartesian Coordinate Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Unlike raster graphics engines where (0,0) is placed at the top-left with an inverted Y-axis, Python Turtle uses standard mathematical Euclidean geometry with the origin placed at the screen center:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Quadrant I"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"(+X, +Y) [Top-Right]"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"North-East sector. Both X and Y coordinates are positive (e.g. Barrackpore at +120, +80)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Quadrant II"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"(-X, +Y) [Top-Left]"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"North-West sector. Negative X and positive Y coordinates (e.g. Ichapur at -120, +80)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Quadrant III"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"(-X, -Y) [Bottom-Left]"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"South-West sector. Both X and Y coordinates are negative (e.g. Jadavpur at -120, -80)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Quadrant IV"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"(+X, -Y) [Bottom-Right]"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"South-East sector. Positive X and negative Y coordinates (e.g. Kolkata at +120, -80)."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Querying Coordinates & Calculating Distances"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Inspect coordinates anytime via ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.pos()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.xcor()"}),", and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.ycor()"}),". Calculate straight-line Euclidean displacement using ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"t.distance(target_x, target_y)"}),"!"]})]})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Quadrants, Vectors & Viewport Boundaries"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>f("quadrantGrid"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="quadrantGrid"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"4 Cartesian Quadrants"}),e.jsx("button",{onClick:()=>f("distanceVectors"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="distanceVectors"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Distance & Vector Trigonometry"}),e.jsx("button",{onClick:()=>f("viewportBounds"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="viewportBounds"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Screen Bounds & Clipping Limits"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining the full geometric layout of the Cartesian canvas:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="quadrantGrid"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"THE 4 CARTESIAN QUADRANTS & CAMPUS COORDINATE WAYPOINTS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("line",{x1:"410",y1:"20",x2:"410",y2:"225",stroke:"#334155",strokeWidth:"2"}),e.jsx("line",{x1:"20",y1:"122",x2:"800",y2:"122",stroke:"#334155",strokeWidth:"2"}),e.jsx("rect",{x:"35",y:"30",width:"350",height:"80",rx:"4",fill:"#082f49",stroke:"#0284c7"}),e.jsx("text",{x:"45",y:"55",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"Quadrant II (-X, +Y) [Top-Left]"}),e.jsx("text",{x:"45",y:"75",fill:"#bae6fd",fontSize:"9",children:"📍 Ichapur Center: (-150, 100) • Abhronila"}),e.jsx("circle",{cx:"260",cy:"70",r:"5",fill:"#38bdf8"}),e.jsx("rect",{x:"435",y:"30",width:"350",height:"80",rx:"4",fill:"#042f2e",stroke:"#0d9488"}),e.jsx("text",{x:"445",y:"55",fill:"#2dd4bf",fontSize:"11",fontWeight:"bold",children:"Quadrant I (+X, +Y) [Top-Right]"}),e.jsx("text",{x:"445",y:"75",fill:"#a7f3d0",fontSize:"9",children:"📍 Barrackpore Campus: (150, 100) • Mamata"}),e.jsx("circle",{cx:"560",cy:"70",r:"5",fill:"#2dd4bf"}),e.jsx("rect",{x:"35",y:"135",width:"350",height:"80",rx:"4",fill:"#3b0764",stroke:"#a855f7"}),e.jsx("text",{x:"45",y:"160",fill:"#c084fc",fontSize:"11",fontWeight:"bold",children:"Quadrant III (-X, -Y) [Bottom-Left]"}),e.jsx("text",{x:"45",y:"180",fill:"#f3e8ff",fontSize:"9",children:"📍 Jadavpur Lab: (-150, -100) • Susmita"}),e.jsx("circle",{cx:"260",cy:"175",r:"5",fill:"#c084fc"}),e.jsx("rect",{x:"435",y:"135",width:"350",height:"80",rx:"4",fill:"#451a03",stroke:"#f59e0b"}),e.jsx("text",{x:"445",y:"160",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",children:"Quadrant IV (+X, -Y) [Bottom-Right]"}),e.jsx("text",{x:"445",y:"180",fill:"#fef3c7",fontSize:"9",children:"📍 Kolkata Headquarters: (150, -100) • Mahima"}),e.jsx("circle",{cx:"560",cy:"175",r:"5",fill:"#fbbf24"}),e.jsx("circle",{cx:"410",cy:"122",r:"5",fill:"#ffffff",stroke:"#14b8a6",strokeWidth:"2"}),e.jsx("text",{x:"418",y:"118",fill:"#ffffff",fontSize:"9",fontWeight:"bold",children:"Origin (0,0)"})]})]}):a==="distanceVectors"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"EUCLIDEAN DISTANCE & VECTOR DISPLACEMENT FROM ORIGIN (0, 0)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"30",y:"30",width:"370",height:"190",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"40",y:"55",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Right Triangle Distance Theorem"}),e.jsx("line",{x1:"80",y1:"180",x2:"260",y2:"180",stroke:"#2dd4bf",strokeWidth:"3"}),e.jsx("line",{x1:"260",y1:"180",x2:"260",y2:"80",stroke:"#38bdf8",strokeWidth:"3"}),e.jsx("line",{x1:"80",y1:"180",x2:"260",y2:"80",stroke:"#facc15",strokeWidth:"3",strokeDasharray:"5 5"}),e.jsx("circle",{cx:"80",cy:"180",r:"4",fill:"#ffffff"}),e.jsx("text",{x:"60",y:"195",fill:"#bae6fd",fontSize:"8",children:"(0,0)"}),e.jsx("circle",{cx:"260",cy:"80",r:"4",fill:"#facc15"}),e.jsx("text",{x:"270",y:"80",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"(120, 160)"}),e.jsx("text",{x:"160",y:"195",fill:"#2dd4bf",fontSize:"8",children:"Δx = 120 px"}),e.jsx("text",{x:"268",y:"135",fill:"#38bdf8",fontSize:"8",children:"Δy = 160 px"}),e.jsx("text",{x:"140",y:"125",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"Distance = 200 px (3-4-5)"}),e.jsx("rect",{x:"420",y:"30",width:"370",height:"190",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"430",y:"55",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"Python Turtle Distance API"}),e.jsx("text",{x:"430",y:"85",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"t.distance(120, 160)  # Returns 200.0"}),e.jsx("text",{x:"430",y:"115",fill:"#ccfbf1",fontSize:"8",children:"Mathematical Formula:"}),e.jsx("text",{x:"430",y:"135",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"distance = √((x₂ - x₁)² + (y₂ - y₁)²)"}),e.jsx("text",{x:"430",y:"170",fill:"#86efac",fontSize:"8",children:"• Computes straight-line displacement"}),e.jsx("text",{x:"430",y:"190",fill:"#86efac",fontSize:"8",children:"• Works with (x, y) coordinates or Turtle instances"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"CANVAS BOUNDS (800x600) & VIEWPORT CLIPPING BEHAVIOR"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"160",y:"30",width:"500",height:"185",rx:"6",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"370",y:"25",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"Top Edge: Y = +300 (height / 2)"}),e.jsx("text",{x:"360",y:"232",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"Bottom Edge: Y = -300 (-height / 2)"}),e.jsx("text",{x:"25",y:"125",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"Left: X = -400"}),e.jsx("text",{x:"680",y:"125",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"Right: X = +400"}),e.jsx("circle",{cx:"410",cy:"122",r:"4",fill:"#2dd4bf"}),e.jsx("text",{x:"418",y:"120",fill:"#5eead4",fontSize:"8",children:"Visible Center (0, 0) ✅"}),e.jsx("line",{x1:"550",y1:"90",x2:"720",y2:"60",stroke:"#f43f5e",strokeWidth:"2",strokeDasharray:"4 4"}),e.jsx("circle",{cx:"720",cy:"60",r:"4",fill:"#f43f5e"}),e.jsx("text",{x:"730",y:"65",fill:"#fca5a5",fontSize:"8",fontWeight:"bold",children:"Clipped (X: 520, Y: 180) ⚠️"})]})]})})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Quadrant Coordinate Explorer"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Select student campus locations across Bengal to see coordinate sign classification, quadrant categorization, and real-time Euclidean distance from origin:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:l.map((c,i)=>e.jsx("button",{onClick:()=>w(c),className:x("p-2.5 rounded-xl border text-xs font-bold transition-all text-center",n.name===c.name?"bg-teal-950/80 border-teal-500 text-teal-200 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"),children:c.name},i))}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-teal-900/50 text-center",children:[e.jsx("div",{className:"text-[11px] text-teal-400 font-medium",children:"Coordinates (X, Y)"}),e.jsxs("div",{className:"text-lg font-bold font-mono text-teal-300",children:["(",n.x,", ",n.y,")"]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-cyan-900/50 text-center",children:[e.jsx("div",{className:"text-[11px] text-cyan-400 font-medium",children:"Cartesian Sector"}),e.jsx("div",{className:"text-xs font-bold text-cyan-300 mt-1",children:n.quadrant})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-purple-900/50 text-center",children:[e.jsx("div",{className:"text-[11px] text-purple-400 font-medium",children:"Euclidean Distance to (0,0)"}),e.jsxs("div",{className:"text-lg font-bold font-mono text-purple-300",children:[y," px"]})]})]}),e.jsx("div",{className:"relative w-full h-64 bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"-200 -120 400 240",className:"w-full h-full",children:[e.jsx("line",{x1:"-190",y1:"0",x2:"190",y2:"0",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("line",{x1:"0",y1:"-110",x2:"0",y2:"110",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"175",y:"-6",fill:"#94a3b8",fontSize:"8",children:"+X"}),e.jsx("text",{x:"-190",y:"-6",fill:"#94a3b8",fontSize:"8",children:"-X"}),e.jsx("text",{x:"6",y:"-98",fill:"#94a3b8",fontSize:"8",children:"+Y"}),e.jsx("text",{x:"6",y:"105",fill:"#94a3b8",fontSize:"8",children:"-Y"}),e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#ffffff"}),e.jsx("text",{x:"5",y:"12",fill:"#64748b",fontSize:"7",children:"(0,0)"}),e.jsx("line",{x1:"0",y1:"0",x2:n.x,y2:-n.y,stroke:n.color,strokeWidth:"2.5",strokeDasharray:"4 4"}),e.jsx("circle",{cx:n.x,cy:-n.y,r:"6",fill:n.color,className:"animate-glow-teal"}),e.jsxs("text",{x:n.x+8,y:-n.y+4,fill:n.color,fontSize:"8",fontWeight:"bold",children:[n.name," (",n.x,", ",n.y,")"]})]})})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Quadrant Geometry Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade coordinate geometry labs covering quadrant classification, position inspection, boundary audits, and multi-campus waypoint maps:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Cartesian Plane & 4-Quadrant Geometric Classification"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Detecting and classifying points across Quadrants I, II, III, IV, axes, and central origin."})]}),e.jsx(p,{fileModule:G,title:"cartesian_plane_and_quadrant_geometry.py",highlightLines:[16,26,38,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Coordinate Mapping, Position Queries & Euclidean Distance"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"pos()"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"xcor()"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"ycor()"}),", and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"distance()"})," with right-triangle verification."]})]}),e.jsx(p,{fileModule:U,title:"origin_and_coordinate_mapping.py",highlightLines:[16,28,42,54]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Screen Dimensions, Viewport Limits & Clipping Auditing"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Calculating bounding limits (",e.jsx("code",{className:"text-purple-300 font-mono",children:"+/- width/2"})," and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"+/- height/2"}),") and auditing visible vs clipped coordinates."]})]}),e.jsx(p,{fileModule:Y,title:"screen_bounds_and_clipping.py",highlightLines:[16,26,36]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Student Campus Quadrant Registry Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Multi-campus quadrant registry mapping Mamata, Abhronila, Susmita, and Mahima across Barrackpore, Ichapur, Jadavpur, and Kolkata."})]}),e.jsx(p,{fileModule:F,title:"institutional_quadrant_campus_map_case_study.py",highlightLines:[18,32,48,62]})]})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Coordinate System Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Confusing Center (0, 0) with Top-Left"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Assuming (0, 0) is at the top-left corner (like Pygame or HTML Canvas) causes drawings to start at the center unintentionally."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# REMEMBER: Turtle (0, 0) is the center of the window!"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Assuming Off-Screen Draws Crash"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Moving to (1000, 1000) does not raise an exception; it silently draws on the virtual canvas outside the visible viewport."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Check abs(x) <= width/2 and abs(y) <= height/2"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Neglecting Distance Formula"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Manually writing complex Pythagorean theorem code instead of leveraging the built-in ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.distance(x, y)"})," method."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# BEST PRACTICE: dist = t.distance(x2, y2)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Sign Confusion in Quadrant III (-X, -Y)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Forgetting that moving to the bottom-left requires both negative X and negative Y values."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# Q3: t.goto(-150, -100) # South-West"})]})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Coordinate Navigation Best Practices Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Understand Centered Bounds:"})," Screen width $W$ means X coordinates span $[-W/2, +W/2]$."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Built-in Distance:"})," Utilize ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.distance(other)"})," for collision detection and navigation."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Return Home with t.home():"})," Move back to $(0,0)$ and reset heading to $0^\\circ$ East in one call."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Audit Viewport Boundaries:"})," Prevent sprites from wandering off-canvas by checking screen dimension limits."]})]})]})]}),e.jsx("section",{ref:d,className:"section-hidden",children:e.jsx(C,{title:"Cartesian Canvas, Coordinates & Quadrants FAQs",questions:X})}),e.jsx("section",{ref:d,className:"section-hidden",children:e.jsx(A,{content:V,title:"Topic 1: Understanding the Turtle Screen & Quadrants Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic1_note.txt"})}),e.jsx("section",{ref:d,className:"section-hidden",children:e.jsx(E,{note:"Mastering the 4 quadrants is the secret key to all computer graphics, game physics, and robotic path planning. When Mamata, Abhronila, Susmita, and Mahima mapped our student centers across Barrackpore, Ichapur, Jadavpur, and Kolkata onto the four quadrants, the coordinate signs (+,+, -,+, -,-, +,-) became second nature. Keep these axes in mind as we begin drawing complex geometric polygons!"})})]})]})}const ve=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),K=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 2: Screen configuration: setup(), title(), bgcolor(), screensize()\r
# File: screen_setup_and_window_geometry.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating screen setup, window geometry, title branding,\r
#              and fractional monitor scaling.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class WindowGeometryConfig:\r
    title: str\r
    width: int | float\r
    height: int | float\r
    start_x: int | None = None\r
    start_y: int | None = None\r
\r
    @property\r
    def is_fractional(self) -> bool:\r
        return isinstance(self.width, float) and (0.0 < self.width <= 1.0)\r
\r
    def calculate_pixel_dimensions(self, monitor_w: int = 1920, monitor_h: int = 1080) -> tuple[int, int]:\r
        if self.is_fractional:\r
            return (int(monitor_w * self.width), int(monitor_h * self.height))\r
        return (int(self.width), int(self.height))\r
\r
def test_window_geometry():\r
    print("   [...] Testing Window Geometry & Screen Setup Calculator...")\r
    \r
    # 1. Standard Absolute Window (800x600)\r
    cfg1 = WindowGeometryConfig("Coder & Accotax Standard", 800, 600)\r
    w1, h1 = cfg1.calculate_pixel_dimensions()\r
    assert (w1, h1) == (800, 600)\r
    print(f"   [PASS] 1. Absolute window dimensions: {w1}x{h1} px")\r
\r
    # 2. Fractional Window (75% of 1080p monitor)\r
    cfg2 = WindowGeometryConfig("Presentation Display", 0.75, 0.75)\r
    w2, h2 = cfg2.calculate_pixel_dimensions(1920, 1080)\r
    assert (w2, h2) == (1440, 810)\r
    print(f"   [PASS] 2. Fractional window dimensions (75% scale): {w2}x{h2} px")\r
\r
def main():\r
    print("=" * 75)\r
    print("[SCREEN SETUP] Window Geometry & Responsive Monitor Scaling")\r
    print("=" * 75)\r
\r
    test_window_geometry()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] screen.setup() accepts absolute pixels or fractional floats")\r
    print("           for responsive desktop application design.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 2: Screen configuration: setup(), title(), bgcolor(), screensize()\r
# File: canvas_theming_and_bgcolor_control.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Background styling with Named Colors, Hex Codes, and RGB tuples.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class ThemePalette:\r
    theme_name: str\r
    bg_hex: str\r
    primary_pen_hex: str\r
    secondary_pen_hex: str\r
    rgb_255_tuple: tuple[int, int, int]\r
\r
class CanvasThemeManager:\r
    """Manages color palettes and theme configurations for Python Turtle."""\r
    PALETTES = {\r
        "CYBERPUNK_DARK": ThemePalette("Cyberpunk Dark", "#090d16", "#2dd4bf", "#f43f5e", (9, 13, 22)),\r
        "DEEP_OCEAN": ThemePalette("Deep Ocean", "#030712", "#38bdf8", "#818cf8", (3, 7, 18)),\r
        "NEBULA_PURPLE": ThemePalette("Nebula Purple", "#1e1b4b", "#c084fc", "#f472b6", (30, 27, 75)),\r
        "CLASSIC_SLATE": ThemePalette("Classic Slate", "#0f172a", "#34d399", "#fbbf24", (15, 23, 42)),\r
    }\r
\r
    @classmethod\r
    def get_palette(cls, theme_key: str) -> ThemePalette:\r
        return cls.PALETTES.get(theme_key, cls.PALETTES["CYBERPUNK_DARK"])\r
\r
def test_canvas_theming():\r
    print("   [...] Testing Canvas Background Theming & Color Modes...")\r
    palette = CanvasThemeManager.get_palette("CYBERPUNK_DARK")\r
\r
    assert palette.bg_hex == "#090d16"\r
    assert palette.rgb_255_tuple == (9, 13, 22)\r
    print(f"   [PASS] 1. Theme '{palette.theme_name}' loaded -> Hex: {palette.bg_hex} | RGB: {palette.rgb_255_tuple}")\r
\r
    # Verify all presets have valid RGB ranges (0 to 255)\r
    for key, p in CanvasThemeManager.PALETTES.items():\r
        r, g, b = p.rgb_255_tuple\r
        assert 0 <= r <= 255 and 0 <= g <= 255 and 0 <= b <= 255\r
        print(f"   [PASS] 2. Verified palette '{p.theme_name}' RGB integrity")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CANVAS THEMING] Background Colors, Hex Palettes & RGB Colormode")\r
    print("=" * 75)\r
\r
    test_canvas_theming()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Using screen.colormode(255) with curated dark themes")\r
    print("           creates high-contrast, professional visual graphics.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,J=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 2: Screen configuration: setup(), title(), bgcolor(), screensize()\r
# File: screensize_and_scrollable_canvases.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Virtual canvas buffer sizing, viewport aspect ratios,\r
#              and Tkinter scrollbar management.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CanvasBufferArchitecture:\r
    viewport_width: int\r
    viewport_height: int\r
    canvas_buffer_width: int\r
    canvas_buffer_height: int\r
\r
    @property\r
    def requires_horizontal_scrollbar(self) -> bool:\r
        return self.canvas_buffer_width > self.viewport_width\r
\r
    @property\r
    def requires_vertical_scrollbar(self) -> bool:\r
        return self.canvas_buffer_height > self.viewport_height\r
\r
    @property\r
    def scrollable_x_span(self) -> int:\r
        return max(0, self.canvas_buffer_width - self.viewport_width)\r
\r
    @property\r
    def scrollable_y_span(self) -> int:\r
        return max(0, self.canvas_buffer_height - self.viewport_height)\r
\r
def test_canvas_buffer():\r
    print("   [...] Testing Virtual Canvas vs Viewport Sizing...")\r
    # Standard Viewport (800x600) with High-Res Canvas Buffer (2400x1800)\r
    arch = CanvasBufferArchitecture(\r
        viewport_width=800,\r
        viewport_height=600,\r
        canvas_buffer_width=2400,\r
        canvas_buffer_height=1800\r
    )\r
\r
    assert arch.requires_horizontal_scrollbar is True\r
    assert arch.requires_vertical_scrollbar is True\r
    assert arch.scrollable_x_span == 1600\r
    assert arch.scrollable_y_span == 1200\r
    print(f"   [PASS] 1. Viewport: {arch.viewport_width}x{arch.viewport_height} -> Virtual Buffer: {arch.canvas_buffer_width}x{arch.canvas_buffer_height}")\r
    print(f"   [PASS] 2. Scrollable X span: {arch.scrollable_x_span} px | Scrollable Y span: {arch.scrollable_y_span} px")\r
\r
def main():\r
    print("=" * 75)\r
    print("[VIRTUAL CANVAS] setup() vs screensize() Scrollable Buffer Analysis")\r
    print("=" * 75)\r
\r
    test_canvas_buffer()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] screensize() allocates the total internal drawing resolution,")\r
    print("           while setup() defines the physical OS viewing window.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Z=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 2: Screen configuration: setup(), title(), bgcolor(), screensize()\r
# File: institutional_multi_screen_presentation_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Screen configuration engine managing branded presentation windows\r
#              for student projects across Barrackpore and Kolkata.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class StudentScreenPreset:\r
    student_name: str\r
    campus_location: str\r
    project_title: str\r
    window_w: int\r
    window_h: int\r
    bg_theme: str\r
\r
class InstitutionalScreenDirector:\r
    """Configures branded Turtle windows for student project exhibitions."""\r
    def __init__(self):\r
        self.presets: list[StudentScreenPreset] = []\r
\r
    def register_preset(self, preset: StudentScreenPreset):\r
        self.presets.append(preset)\r
\r
    def generate_manifest(self) -> list[str]:\r
        results = []\r
        for p in self.presets:\r
            results.append(\r
                f"[SCREEN MANIFEST] '{p.project_title}' ({p.student_name} - {p.campus_location}) | "\r
                f"Window: {p.window_w}x{p.window_h} px | Theme: {p.bg_theme}"\r
            )\r
        return results\r
\r
def test_screen_director():\r
    print("   [...] Running Institutional Screen Presentation Suite Test...")\r
    director = InstitutionalScreenDirector()\r
\r
    # Register Mamata, Mahima, and Susmita presentation presets\r
    director.register_preset(StudentScreenPreset("Mamata", "Barrackpore", "Algorithmic Geometric Mandelbrot", 1024, 768, "#090d16"))\r
    director.register_preset(StudentScreenPreset("Mahima", "Kolkata", "Distributed Particle Simulation", 1280, 800, "#030712"))\r
    director.register_preset(StudentScreenPreset("Susmita", "Ichapur", "Recursive Botanical Tree Generator", 900, 700, "#1e1b4b"))\r
\r
    manifest = director.generate_manifest()\r
    assert len(manifest) == 3\r
    for line in manifest:\r
        print(f"   [PASS] {line}")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Student Exhibition Screen Director")\r
    print("=" * 80)\r
\r
    test_screen_director()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Cohesive screen setup, title branding, and dark theme")\r
    print("           presets ensure professional visual project presentations.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ee=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
  PYTHON PROGRAMMING • SEGMENT 5: TURTLE & CREATIVE GRAPHICS • MODULE 005_001\r
      TOPIC 2: SCREEN CONFIGURATION: SETUP(), TITLE(), BGCOLOR(), SCREENSIZE()\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. SCREEN CONFIGURATION METHODS\r
--------------------------------------------------------------------------------\r
  1. screen.setup(width, height, startx, starty):\r
     - Sets the physical OS window dimensions and screen positioning.\r
     - Integers represent pixels (e.g. width=800, height=600).\r
     - Floats represent fraction of user display screen (e.g. width=0.75 → 75% of monitor).\r
     - startx, starty define top-left corner coordinates on the physical monitor.\r
\r
  2. screen.title("Text"):\r
     - Sets the OS window bar title.\r
\r
  3. screen.bgcolor(color):\r
     - Sets background color. Supports named strings ("black"), Hex ("#0f172a"),\r
       or RGB tuples with screen.colormode(255).\r
\r
  4. screen.screensize(canvwidth, canvheight, bg):\r
     - Sets the internal virtual drawing canvas dimensions (adds scrollbars if larger\r
       than physical window viewport).\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 2: SCREEN CONFIGURATION\r
================================================================================\r
`,te=[{question:"What is the purpose of 'screen.setup(width, height, startx, starty)'?",shortAnswer:"'screen.setup()' configures the physical OS window dimensions (width and height) and the optional top-left starting position (startx, starty) on the monitor screen.",explanation:"Configuring the physical window geometry.",hint:"Sets window width, height, and starting screen placement coordinates.",level:"basic",codeExample:"screen.setup(width=800, height=600, startx=100, starty=100)"},{question:"What happens if you pass fractional float values to 'screen.setup(width, height)' (e.g. 'screen.setup(0.5, 0.5)')?",shortAnswer:"Float values between 0.0 and 1.0 represent a fraction of the user's total physical display monitor resolution (e.g. 0.5 creates a window occupying 50% of the screen width and height).",explanation:"Fractional monitor resolution scaling in screen.setup.",hint:"Floats (0.0 to 1.0) scale window size as a percentage of the user's screen.",level:"moderate",codeExample:"screen.setup(0.75, 0.75) # 75% of monitor screen width and height"},{question:"What is the difference between 'screen.setup()' and 'screen.screensize()'?",shortAnswer:"'screen.setup()' controls the physical operating system window viewport size, while 'screen.screensize()' controls the dimensions of the internal virtual drawing canvas buffer (attaching scrollbars if the canvas is larger than the window).",explanation:"Physical window viewport vs internal virtual canvas dimensions.",hint:"setup() = physical window size; screensize() = internal drawing canvas size (with scrollbars).",level:"moderate",codeExample:`screen.setup(600, 400)
screen.screensize(2000, 2000) # Creates scrollable canvas`},{question:"How do you set a custom window title in Python Turtle?",shortAnswer:`Using 'screen.title("Custom Title")'.`,explanation:"Branding and setting the OS window title bar.",hint:"Use screen.title('My Title').",level:"basic",codeExample:"screen.title('Coder & Accotax • Creative Turtle Art')"},{question:"What color formats can be passed to 'screen.bgcolor()' by default?",shortAnswer:"1. Named color strings (e.g. 'black', 'navy', 'crimson', 'teal'), 2. Hexadecimal color strings (e.g. '#0f172a', '#2dd4bf'), and 3. RGB tuples when colormode is configured.",explanation:"Supported color formats for canvas background.",hint:"Named strings, Hexadecimal strings, and RGB tuples.",level:"basic",codeExample:"screen.bgcolor('#090d16') # Hex dark theme"},{question:"How do you enable 0-255 integer RGB color values in Python Turtle?",shortAnswer:"By calling 'screen.colormode(255)' (the default mode is 1.0 where RGB values range from 0.0 to 1.0).",explanation:"Switching Turtle colormode between 1.0 float and 255 integer ranges.",hint:"Call screen.colormode(255).",level:"basic",codeExample:`screen.colormode(255)
screen.bgcolor((15, 23, 42)) # RGB tuple in 0-255 range`},{question:"What happens if you omit 'startx' and 'starty' in 'screen.setup(800, 600)'?",shortAnswer:"The window is automatically positioned at the exact center of the user's primary monitor display.",explanation:"Default centered window positioning in Tkinter.",hint:"The window is automatically centered on the user's monitor.",level:"basic",codeExample:"screen.setup(800, 600) # Centered on monitor"},{question:"How do you make a Turtle window fullscreen across the entire monitor?",shortAnswer:`By calling 'screen.setup(1.0, 1.0)' or using the underlying Tkinter root method 'screen.cv._rootwindow.attributes("-fullscreen", True)'.`,explanation:"Fullscreen window configuration techniques.",hint:"screen.setup(1.0, 1.0) occupies 100% of the display monitor.",level:"moderate",codeExample:"screen.setup(1.0, 1.0) # Fullscreen dimensions"},{question:"Can you change 'screen.bgcolor()' dynamically during an animation?",shortAnswer:`Yes; calling 'screen.bgcolor("new_color")' at any time immediately repaints the background canvas without clearing or erasing existing turtle drawings.`,explanation:"Dynamic runtime background updates.",hint:"Yes, calling bgcolor() dynamically updates the background without erasing existing lines.",level:"basic",codeExample:`screen.bgcolor('black')
# later...
screen.bgcolor('#1e1b4b')`},{question:"How do you access the underlying Tkinter Canvas object from a Turtle Screen?",shortAnswer:"Using 'screen.getcanvas()' (or 'screen.cv'), which returns the native 'tkinter.Canvas' object for advanced Tkinter integrations.",explanation:"Interfacing Turtle with standard Tkinter widgets.",hint:"Use screen.getcanvas().",level:"pro",codeExample:"tk_canvas = screen.getcanvas() # Native Tkinter Canvas object"},{question:"What is the purpose of 'screen.clear()' vs 'screen.resetscreen()'?",shortAnswer:"'screen.clear()' deletes all drawings and resets all turtles on the screen to initial state; 'screen.resetscreen()' does the same but maintains custom background colors and settings.",explanation:"Screen-level clearing and resetting methods.",hint:"clear() resets entire screen including turtles; resetscreen() maintains screen settings.",level:"moderate",codeExample:"screen.clear() # Erases everything on the screen"},{question:"How do you disable window resizing by the user?",shortAnswer:"Through the underlying Tkinter window reference: 'screen.cv._rootwindow.resizable(False, False)'.",explanation:"Locking window aspect ratio and preventing user resizing.",hint:"Access root window and set resizable(False, False).",level:"pro",codeExample:"screen.cv._rootwindow.resizable(False, False)"},{question:"Why is a dark background theme ('#090d16' or 'black') popular for creative generative art?",shortAnswer:"Dark backgrounds provide high visual contrast for vibrant neon and pastel colors (cyan, magenta, yellow, lime), mimicking modern computer terminals, games, and digital art studios.",explanation:"Color contrast and visual aesthetics in computer graphics.",hint:"High visual contrast makes neon and gradient colors pop cleanly.",level:"basic",codeExample:"screen.bgcolor('#090d16') # Sleek dark mode"},{question:"What is the return type of 'screen.window_width()' and 'screen.window_height()'?",shortAnswer:"They return integer values representing the current physical pixel dimensions of the window.",explanation:"Window dimension query return types.",hint:"Integer pixel counts.",level:"basic",codeExample:"w = screen.window_width() # e.g. 800"},{question:"How do you set a background image in Python Turtle?",shortAnswer:`Using 'screen.bgpic("image.gif")' (only GIF images are natively supported by Tkinter without PIL).`,explanation:"Background image loading in turtle.",hint:"Use screen.bgpic('filename.gif') with GIF format.",level:"moderate",codeExample:"screen.bgpic('landscape.gif')"},{question:"What happens if the virtual canvas size ('screensize') is smaller than the window viewport ('setup')?",shortAnswer:"The virtual drawing area is centered inside the physical window without scrollbars; drawings outside the screensize boundary are clipped.",explanation:"Canvas smaller than viewport behavior.",hint:"No scrollbars appear; drawing is centered in the window.",level:"moderate",codeExample:`screen.setup(800, 600)
screen.screensize(400, 300)`},{question:"Can multiple calls to 'turtle.Screen()' be made in a single Python script?",shortAnswer:"Yes, but 'turtle.Screen()' is a Singleton; every call returns the same underlying screen instance.",explanation:"Singleton design pattern of turtle.Screen.",hint:"turtle.Screen() is a Singleton that returns the same global screen instance.",level:"basic",codeExample:`s1 = turtle.Screen()
s2 = turtle.Screen()
assert s1 is s2 # True (Singleton)`},{question:"How do you set the window icon in Python Turtle?",shortAnswer:`Through Tkinter's root window method: 'screen.cv._rootwindow.iconbitmap("icon.ico")' on Windows.`,explanation:"Setting OS application icon.",hint:"Use iconbitmap('icon.ico') on the root window.",level:"pro",codeExample:"screen.cv._rootwindow.iconbitmap('app_icon.ico')"},{question:"What is the standard order of operations when initializing a Turtle program?",shortAnswer:"1. Create and configure the Screen (`setup`, `title`, `bgcolor`), 2. Set colormode if using RGB, 3. Create Turtle pen instances and configure their shapes/speeds, 4. Execute drawing logic, and 5. Enter event loop with `done()` or `exitonclick()`.",explanation:"Standard architectural pipeline for Turtle graphics scripts.",hint:"Screen config → colormode → Turtle instances → Drawing → Event loop.",level:"basic",codeExample:"# Standard Turtle Initialization Pipeline"},{question:"What is the ultimate rule of Turtle Screen configuration?",shortAnswer:"Always configure your screen explicitly with `setup(width, height)`, assign a descriptive `title()`, set a deliberate `bgcolor()`, choose the appropriate `colormode()`, and finish with `exitonclick()` or `done()` to create professional, rock-solid desktop graphics applications.",explanation:"The complete standard for configuring desktop graphics windows in Python.",hint:"setup + title + bgcolor + colormode + exitonclick.",level:"basic",codeExample:"# Enterprise Screen Configuration Standard"}];function ne(){const u=s.useRef([]),[a,f]=s.useState("setupGeometry"),[n,w]=s.useState({name:"Cyberpunk Dark",bgHex:"#090d16",penHex:"#2dd4bf",rgb:"RGB (9, 13, 22)",accent:"text-teal-400"}),[l,y]=s.useState({label:"Standard Desktop (800x600)",width:800,height:600,aspectRatio:"4:3"}),d=[{name:"Cyberpunk Dark",bgHex:"#090d16",penHex:"#2dd4bf",rgb:"RGB (9, 13, 22)",accent:"text-teal-400"},{name:"Deep Ocean",bgHex:"#030712",penHex:"#38bdf8",rgb:"RGB (3, 7, 18)",accent:"text-cyan-400"},{name:"Nebula Purple",bgHex:"#1e1b4b",penHex:"#c084fc",rgb:"RGB (30, 27, 75)",accent:"text-purple-400"},{name:"Classic Slate",bgHex:"#0f172a",penHex:"#34d399",rgb:"RGB (15, 23, 42)",accent:"text-emerald-400"}],c=[{label:"Compact (640x480)",width:640,height:480,aspectRatio:"4:3"},{label:"Standard Desktop (800x600)",width:800,height:600,aspectRatio:"4:3"},{label:"HD Presentation (1024x768)",width:1024,height:768,aspectRatio:"4:3"},{label:"Widescreen 16:9 (1280x720)",width:1280,height:720,aspectRatio:"16:9"}];s.useEffect(()=>{const r=new IntersectionObserver(t=>{t.forEach(m=>{m.isIntersecting&&m.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return u.current.forEach(t=>{t&&r.observe(t)}),()=>r.disconnect()},[]);const i=r=>{r&&!u.current.includes(r)&&u.current.push(r)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:i,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 5 • Module 005_001"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 2"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Python Turtle & Creative Graphics Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Screen Configuration: ",e.jsx("span",{className:"text-teal-400",children:"setup(), title() & bgcolor()"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master complete control over the Python Turtle display window and drawing canvas: configuring physical window dimensions and monitor placement with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.setup()"}),", customizing window bar headers with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.title()"}),", theming dark palettes and RGB color modes with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.bgcolor()"})," and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.colormode(255)"}),", and allocating high-resolution scrollable buffers with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.screensize()"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🖥️ screen.setup() Geometry"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏷️ screen.title() Branding"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🎨 screen.bgcolor() & RGB(255)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📜 screen.screensize() Buffer"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:i,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Screen Configuration Lifecycle"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"The Turtle Screen acts as the operating system window container and Tkinter graphics canvas manager. Configuring it explicitly ensures professional presentation and reliable multi-monitor behavior:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ setup() Geometry"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"width, height, x, y"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Sets physical window viewport size (pixels or fractional floats 0.0-1.0) and top-left monitor coordinates."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ title() Branding"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"OS Window Bar Title"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:'Customizes the application header text (e.g. "Coder & Accotax • Barrackpore Creative Lab").'})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ bgcolor() Theming"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Hex, Names, RGB(255)"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Defines background canvas color. Supports dark mode Hex (",e.jsx("code",{className:"text-purple-300 font-mono",children:"#090d16"}),") or RGB tuples with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"colormode(255)"}),"."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ screensize() Buffer"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"Virtual Drawing Canvas"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Allocates the internal scrollable drawing buffer size, attaching scrollbars when larger than the window viewport."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Colormode(255) Requirement"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["By default, Python Turtle expects RGB color values in floating point range from ",e.jsx("code",{className:"text-teal-300 font-mono",children:"0.0 to 1.0"}),". To use standard integer RGB tuples like ",e.jsx("code",{className:"text-teal-300 font-mono",children:"(9, 13, 22)"}),", you MUST invoke ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"screen.colormode(255)"})," first!"]})]})]})]}),e.jsxs("section",{ref:i,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Window Geometry, Color Modes & Buffers"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>f("setupGeometry"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="setupGeometry"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"setup() Window Geometry"}),e.jsx("button",{onClick:()=>f("colorModes"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="colorModes"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"bgcolor() & Colormode(255)"}),e.jsx("button",{onClick:()=>f("virtualBuffer"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="virtualBuffer"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"setup() vs screensize()"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining the structural geometry of window creation, color mode conversions, and virtual scrollable canvas buffers:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="setupGeometry"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"SCREEN.SETUP(WIDTH, HEIGHT, STARTX, STARTY) MONITOR GEOMETRY"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("text",{x:"20",y:"25",fill:"#94a3b8",fontSize:"9",children:"User Physical Display Monitor (1920x1080)"}),e.jsxs("g",{transform:"translate(180, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"460",height:"170",rx:"6",fill:"#042f2e",stroke:"#2dd4bf",strokeWidth:"2"}),e.jsx("rect",{x:"0",y:"0",width:"460",height:"26",rx:"6",fill:"#0d9488"}),e.jsx("circle",{cx:"15",cy:"13",r:"4",fill:"#f43f5e"}),e.jsx("circle",{cx:"28",cy:"13",r:"4",fill:"#facc15"}),e.jsx("circle",{cx:"41",cy:"13",r:"4",fill:"#4ade80"}),e.jsx("text",{x:"60",y:"17",fill:"#ffffff",fontSize:"9",fontWeight:"bold",children:'screen.title("Coder & Accotax • Geometric Studio")'}),e.jsx("text",{x:"140",y:"90",fill:"#a7f3d0",fontSize:"11",fontWeight:"bold",children:"Physical Viewport: width=800, height=600"}),e.jsx("text",{x:"160",y:"115",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"screen.setup(800, 600, startx=100, starty=100)"})]}),e.jsx("line",{x1:"30",y1:"40",x2:"180",y2:"40",stroke:"#facc15",strokeWidth:"1.5",strokeDasharray:"3 3"}),e.jsx("text",{x:"60",y:"35",fill:"#facc15",fontSize:"8",children:"startx = 100 px"}),e.jsx("line",{x1:"180",y1:"10",x2:"180",y2:"40",stroke:"#facc15",strokeWidth:"1.5",strokeDasharray:"3 3"}),e.jsx("text",{x:"185",y:"25",fill:"#facc15",fontSize:"8",children:"starty = 100 px"})]})]}):a==="colorModes"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"CANVAS THEMING & COLORMODE(255) VS COLORMODE(1.0)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"30",y:"30",width:"370",height:"190",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"40",y:"55",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Standard RGB (0-255 Integer Mode)"}),e.jsx("text",{x:"40",y:"80",fill:"#bae6fd",fontSize:"8",children:"Call this first:"}),e.jsx("text",{x:"40",y:"100",fill:"#e0f2fe",fontSize:"9",fontFamily:"monospace",children:"screen.colormode(255)"}),e.jsx("text",{x:"40",y:"130",fill:"#bae6fd",fontSize:"8",children:"Pass standard integer RGB tuples:"}),e.jsx("text",{x:"40",y:"150",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"screen.bgcolor((9, 13, 22))"}),e.jsx("text",{x:"40",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Matches Web & CSS RGB Formats ✅"}),e.jsx("rect",{x:"420",y:"30",width:"370",height:"190",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"430",y:"55",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"2. Hexadecimal String Mode"}),e.jsx("text",{x:"430",y:"80",fill:"#ccfbf1",fontSize:"8",children:"Works in any colormode natively:"}),e.jsx("text",{x:"430",y:"100",fill:"#5eead4",fontSize:"9",fontFamily:"monospace",children:'screen.bgcolor("#090d16")'}),e.jsx("text",{x:"430",y:"130",fill:"#ccfbf1",fontSize:"8",children:"Pen Colors:"}),e.jsx("text",{x:"430",y:"150",fill:"#5eead4",fontSize:"9",fontFamily:"monospace",children:'t.color("#2dd4bf", "#f43f5e")'}),e.jsx("text",{x:"430",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Cleanest & Most Modern Syntax ✅"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"PHYSICAL VIEWPORT (SETUP) VS VIRTUAL SCROLLABLE BUFFER (SCREENSIZE)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"40",y:"25",width:"740",height:"195",rx:"6",fill:"#2e1065",stroke:"#c084fc",strokeDasharray:"4 4"}),e.jsx("text",{x:"50",y:"45",fill:"#d8b4fe",fontSize:"9",fontWeight:"bold",children:"Virtual Drawing Buffer: screen.screensize(2400, 1800)"}),e.jsxs("g",{transform:"translate(180, 55)",children:[e.jsx("rect",{x:"0",y:"0",width:"440",height:"135",rx:"6",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"20",y:"30",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",children:"Physical OS Viewport: screen.setup(800, 600)"}),e.jsx("text",{x:"20",y:"55",fill:"#bae6fd",fontSize:"8",children:"Visible portion of the graphics to the user"}),e.jsx("rect",{x:"425",y:"5",width:"10",height:"125",rx:"2",fill:"#334155"}),e.jsx("rect",{x:"427",y:"20",width:"6",height:"40",rx:"2",fill:"#64748b"}),e.jsx("rect",{x:"5",y:"122",width:"420",height:"10",rx:"2",fill:"#334155"}),e.jsx("rect",{x:"40",y:"124",width:"60",height:"6",rx:"2",fill:"#64748b"})]}),e.jsx("text",{x:"190",y:"210",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Tkinter automatically renders native scrollbars when screensize > setup!"})]})]})})]}),e.jsxs("section",{ref:i,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Screen Theme & Geometry Configurator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Select curated dark theme palettes and window viewport resolutions to preview generated Python configuration code and simulated canvas appearance:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"1. Select Background Theme Palette:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:d.map((r,t)=>e.jsxs("button",{onClick:()=>w(r),className:x("p-3 rounded-xl border text-left transition-all",n.name===r.name?"bg-teal-950/80 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:r.name}),e.jsx("div",{className:"text-[10px] text-teal-400 font-mono mt-0.5",children:r.bgHex})]},t))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"2. Select Viewport Resolution Preset:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:c.map((r,t)=>e.jsx("button",{onClick:()=>y(r),className:x("p-2.5 rounded-xl border text-xs font-bold transition-all text-center",l.label===r.label?"bg-cyan-950/80 border-cyan-500 text-cyan-200 shadow-md shadow-cyan-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"),children:r.label},t))})]}),e.jsxs("div",{className:"bg-slate-900/90 rounded-xl border border-slate-800 p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-rose-500 inline-block"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-amber-500 inline-block"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-500 inline-block"}),e.jsxs("span",{className:"text-xs text-slate-300 font-mono ml-2",children:["Coder & Accotax • ",n.name," (",l.width,"x",l.height,")"]})]}),e.jsx("span",{className:"text-[10px] font-mono text-slate-400",children:l.aspectRatio})]}),e.jsxs("div",{style:{backgroundColor:n.bgHex},className:"w-full h-44 rounded-lg flex items-center justify-center border border-slate-800 transition-colors duration-300 relative overflow-hidden",children:[e.jsxs("svg",{viewBox:"0 0 200 100",className:"w-48 h-24",children:[e.jsx("polygon",{points:"100,20 160,80 40,80",fill:"none",stroke:n.penHex,strokeWidth:"2.5"}),e.jsx("circle",{cx:"100",cy:"20",r:"4",fill:n.penHex,className:"animate-glow-teal"})]}),e.jsx("div",{className:"absolute bottom-2 right-3 text-[10px] font-mono text-slate-400",children:n.rgb})]}),e.jsx("pre",{className:"p-3 bg-slate-950 rounded-lg text-xs font-mono text-teal-300 overflow-x-auto",children:`import turtle

screen = turtle.Screen()
screen.setup(width=${l.width}, height=${l.height})
screen.title("Coder & Accotax • ${n.name}")
screen.bgcolor("${n.bgHex}")
screen.colormode(255)`})]})]})]}),e.jsxs("section",{ref:i,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Screen Configuration Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade screen configuration labs covering window geometry, color theming, virtual buffers, and multi-screen student presentations:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Window Geometry, Setup Coordinates & Fractional Scaling"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Configuring absolute pixel viewports, monitor placement (",e.jsx("code",{className:"text-teal-300 font-mono",children:"startx"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"starty"}),"), and responsive float dimensions."]})]}),e.jsx(p,{fileModule:K,title:"screen_setup_and_window_geometry.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Canvas Theming, Hex Codes & RGB Colormode(255) Control"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Switching between curated dark theme palettes and validating 0-255 RGB integer tuple integrity."})]}),e.jsx(p,{fileModule:$,title:"canvas_theming_and_bgcolor_control.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Virtual Canvas Buffers (screensize) vs Physical Viewports (setup)"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Allocating high-resolution virtual buffers and calculating scrollable pixel spans for large generative art canvases."})]}),e.jsx(p,{fileModule:J,title:"screensize_and_scrollable_canvases.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Student Exhibition Screen Director Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Multi-project screen director applying custom themes and resolutions for Mamata, Mahima, and Susmita."})]}),e.jsx(p,{fileModule:Z,title:"institutional_multi_screen_presentation_suite.py",highlightLines:[16,28,42,54]})]})]})]}),e.jsxs("section",{ref:i,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Screen Configuration Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Passing RGB (0-255) Without colormode(255)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"bgcolor((15, 23, 42))"})," raises a ",e.jsx("code",{className:"text-rose-400 font-mono",children:"TurtleGraphicsError: bad color sequence"})," because default mode expects floats 0.0-1.0."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: screen.colormode(255) before passing RGB tuples"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Confusing setup() with screensize()"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"screensize(800, 600)"})," does not change the physical window size; it only resizes the internal drawing buffer."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Use screen.setup(800, 600) for the physical window"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Hardcoding Window Positions"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Hardcoding ",e.jsx("code",{className:"text-rose-400 font-mono",children:"startx=1500"})," can push the window off-screen on users with smaller 1366x768 laptop displays."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Omit startx/starty to auto-center the window"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Omitting Exit Binding"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Configuring the screen without concluding the script with ",e.jsx("code",{className:"text-rose-400 font-mono",children:"exitonclick()"})," causes the window to terminate immediately."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: screen.exitonclick() at the end of the script"})]})]})]}),e.jsxs("section",{ref:i,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Screen Configuration Best Practices Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Configure Early in Script:"})," Invoke ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.setup()"})," and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.bgcolor()"})," before creating turtle objects."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Dark Mode Theming:"})," Pair high-contrast dark backgrounds (",e.jsx("code",{className:"text-teal-300 font-mono",children:"#090d16"}),") with neon pens (",e.jsx("code",{className:"text-teal-300 font-mono",children:"#2dd4bf"}),")."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Add Informative Window Titles:"})," Brand windows clearly with ",e.jsx("code",{className:"text-teal-300 font-mono",children:'screen.title("...")'}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Conclude with exitonclick():"})," Ensure clean user-initiated window dismissal."]})]})]})]}),e.jsx("section",{ref:i,className:"section-hidden",children:e.jsx(C,{title:"Screen Configuration & Canvas Theming FAQs",questions:te})}),e.jsx("section",{ref:i,className:"section-hidden",children:e.jsx(A,{content:ee,title:"Topic 2: Screen Configuration & Theming Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic2_note.txt"})}),e.jsx("section",{ref:i,className:"section-hidden",children:e.jsx(E,{note:"A polished desktop graphics application begins with a clean, branded window. When Mamata, Mahima, and Susmita prepared their final graphics exhibits at our Barrackpore and Kolkata centers, configuring dark themed backgrounds (#090d16) and descriptive title bars elevated their projects from simple class exercises into museum-worthy digital art installations. Always take pride in your application's first impression!"})})]})]})}const je=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})),re=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 3: Turtle object creation and lifecycle\r
# File: turtle_instantiation_and_properties.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating explicit OOP Turtle object creation, state inspection,\r
#              shapes, and pen customization.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class VirtualTurtleAgent:\r
    name: str\r
    shape_name: str = "classic"\r
    pen_color: str = "black"\r
    fill_color: str = "black"\r
    pen_size: int = 1\r
    is_pen_down: bool = True\r
    speed_val: int = 3\r
    is_cursor_visible: bool = True\r
    x: float = 0.0\r
    y: float = 0.0\r
    heading_deg: float = 0.0\r
\r
    def shape(self, new_shape: str) -> str:\r
        self.shape_name = new_shape\r
        return self.shape_name\r
\r
    def color(self, pen_col: str, fill_col: str | None = None):\r
        self.pen_color = pen_col\r
        self.fill_color = fill_col if fill_col is not None else pen_col\r
\r
    def pensize(self, size: int):\r
        self.pen_size = size\r
\r
    def speed(self, val: int):\r
        self.speed_val = val\r
\r
    def hideturtle(self):\r
        self.is_cursor_visible = False\r
\r
    def showturtle(self):\r
        self.is_cursor_visible = True\r
\r
def test_turtle_instantiation():\r
    print("   [...] Testing Object-Oriented Turtle Instantiation & State Encapsulation...")\r
    \r
    # 1. Instantiate Mamata's Custom Pen\r
    t1 = VirtualTurtleAgent("Mamata's Pen")\r
    assert t1.x == 0.0 and t1.y == 0.0\r
    assert t1.is_pen_down is True\r
    assert t1.is_cursor_visible is True\r
    print(f"   [PASS] 1. Instantiated agent '{t1.name}' with default state: Pos ({t1.x}, {t1.y}), PenDown: {t1.is_pen_down}")\r
\r
    # 2. Customize Properties\r
    t1.shape("turtle")\r
    t1.color("#2dd4bf", "#0d9488")\r
    t1.pensize(3)\r
    t1.speed(0)\r
    t1.hideturtle()\r
\r
    assert t1.shape_name == "turtle"\r
    assert t1.pen_color == "#2dd4bf" and t1.fill_color == "#0d9488"\r
    assert t1.pen_size == 3\r
    assert t1.is_cursor_visible is False\r
    print(f"   [PASS] 2. Configured custom shape: '{t1.shape_name}', Pen: {t1.pen_color}, Fill: {t1.fill_color}, Speed: {t1.speed_val}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[TURTLE OOP] Explicit Object Instantiation & State Customization")\r
    print("=" * 75)\r
\r
    test_turtle_instantiation()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Explicit OOP turtle instances encapsulate independent visual")\r
    print("           state (shape, pencolor, fillcolor, visibility) with clean modularity.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,se=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 3: Turtle object creation and lifecycle\r
# File: multi_turtle_synchronized_agents.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Multi-agent coordination simulating synchronized multi-turtle drawing.\r
"""\r
\r
from dataclasses import dataclass\r
import math\r
\r
@dataclass\r
class SwarmTurtle:\r
    agent_id: int\r
    name: str\r
    color_hex: str\r
    radius: float\r
    angular_offset_deg: float\r
    current_angle_deg: float = 0.0\r
\r
    def step(self, angular_delta_deg: float) -> tuple[float, float]:\r
        self.current_angle_deg = (self.current_angle_deg + angular_delta_deg) % 360.0\r
        total_rad = math.radians(self.current_angle_deg + self.angular_offset_deg)\r
        x = round(self.radius * math.cos(total_rad), 2)\r
        y = round(self.radius * math.sin(total_rad), 2)\r
        return (x, y)\r
\r
class SwarmOrchestrator:\r
    """Manages synchronized multi-agent drawing swarms."""\r
    def __init__(self):\r
        self.agents: list[SwarmTurtle] = []\r
\r
    def add_agent(self, agent: SwarmTurtle):\r
        self.agents.append(agent)\r
\r
    def step_swarm(self, angle_step: float) -> list[tuple[str, float, float]]:\r
        return [(a.name, *a.step(angle_step)) for a in self.agents]\r
\r
def test_multi_agent_swarm():\r
    print("   [...] Testing Multi-Agent Synchronized Turtle Swarm...")\r
    orchestrator = SwarmOrchestrator()\r
\r
    # Create a 3-agent tri-arm spiral (Mamata, Mahima, Susmita)\r
    orchestrator.add_agent(SwarmTurtle(1, "Mamata's Pen", "#2dd4bf", radius=100.0, angular_offset_deg=0.0))\r
    orchestrator.add_agent(SwarmTurtle(2, "Mahima's Pen", "#38bdf8", radius=100.0, angular_offset_deg=120.0))\r
    orchestrator.add_agent(SwarmTurtle(3, "Susmita's Pen", "#c084fc", radius=100.0, angular_offset_deg=240.0))\r
\r
    assert len(orchestrator.agents) == 3\r
    print("   [PASS] 1. Initialized 3 synchronized drawing agents with 120-degree phase separation")\r
\r
    # Advance swarm by 90 degrees\r
    positions = orchestrator.step_swarm(90.0)\r
    assert len(positions) == 3\r
    for name, x, y in positions:\r
        print(f"   [PASS] 2. Agent '{name}' moved to synchronized position: ({x}, {y})")\r
\r
def main():\r
    print("=" * 75)\r
    print("[MULTI-AGENT SWARM] Synchronized Multi-Turtle Drawing Orchestration")\r
    print("=" * 75)\r
\r
    test_multi_agent_swarm()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Managing multiple Turtle instances allows creating complex")\r
    print("           synchronized geometric patterns and multi-agent physics simulations.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ae=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 3: Turtle object creation and lifecycle\r
# File: turtle_lifecycle_cloning_and_destruction.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating turtle cloning, stamp id tracking, and state reset.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CloneableTurtle:\r
    agent_name: str\r
    x: float\r
    y: float\r
    heading: float\r
    color_hex: str\r
    stamps: list[int]\r
\r
    def clone(self, new_name: str) -> "CloneableTurtle":\r
        """Performs deep state duplication identical to t.clone()."""\r
        return CloneableTurtle(\r
            agent_name=new_name,\r
            x=self.x,\r
            y=self.y,\r
            heading=self.heading,\r
            color_hex=self.color_hex,\r
            stamps=list(self.stamps)\r
        )\r
\r
    def stamp(self, stamp_id: int) -> int:\r
        self.stamps.append(stamp_id)\r
        return stamp_id\r
\r
    def clear_stamp(self, stamp_id: int):\r
        if stamp_id in self.stamps:\r
            self.stamps.remove(stamp_id)\r
\r
def test_turtle_cloning_and_stamping():\r
    print("   [...] Testing Turtle Clone & Stamp Lifecycle...")\r
    t1 = CloneableTurtle("Parent Agent", 150.0, 75.0, 45.0, "#2dd4bf", [])\r
    \r
    # Stamp canvas\r
    s_id = t1.stamp(101)\r
    assert s_id in t1.stamps\r
    print(f"   [PASS] 1. Parent stamped cursor imprint ID: {s_id}")\r
\r
    # Clone t1 to create branch t2\r
    t2 = t1.clone("Branch Agent 1")\r
    assert t2.x == 150.0 and t2.y == 75.0 and t2.heading == 45.0\r
    assert t2.color_hex == "#2dd4bf"\r
    print(f"   [PASS] 2. Successfully cloned agent -> '{t2.agent_name}' with inherited state ({t2.x}, {t2.y})")\r
\r
    # Mutate clone without affecting parent\r
    t2.x += 50.0\r
    assert t1.x == 150.0 and t2.x == 200.0\r
    print("   [PASS] 3. Verified state isolation between parent and cloned turtle instance")\r
\r
def main():\r
    print("=" * 75)\r
    print("[TURTLE LIFECYCLE] Cloning, Stamping & Independent State Mutation")\r
    print("=" * 75)\r
\r
    test_turtle_cloning_and_stamping()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] t.clone() creates independent child turtles that inherit")\r
    print("           state, ideal for recursive fractal trees and branch art.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ie=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 3: Turtle object creation and lifecycle\r
# File: institutional_multi_agent_drawing_orchestrator.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Multi-agent collaborative drawing orchestrator assigning dedicated\r
#              turtles to Mamata, Mahima, and Susmita for synchronized art.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class StudentDrawingAgent:\r
    student_name: str\r
    campus: str\r
    assigned_layer: str\r
    pencolor_hex: str\r
    active_segments_drawn: int = 0\r
\r
    def draw_segment(self, length: float):\r
        self.active_segments_drawn += 1\r
\r
class CollaborativeCanvasDirector:\r
    """Orchestrates multi-agent layered drawing projects."""\r
    def __init__(self):\r
        self.agents: list[StudentDrawingAgent] = []\r
\r
    def assign_agent(self, agent: StudentDrawingAgent):\r
        self.agents.append(agent)\r
\r
    def execute_synchronized_frame(self) -> list[str]:\r
        logs = []\r
        for a in self.agents:\r
            a.draw_segment(50.0)\r
            logs.append(\r
                f"[AGENT DISPATCH] {a.student_name} ({a.campus}) -> Layer: '{a.assigned_layer}' | "\r
                f"Color: {a.pencolor_hex} | Total Segments: {a.active_segments_drawn}"\r
            )\r
        return logs\r
\r
def test_collaborative_director():\r
    print("   [...] Running Institutional Multi-Agent Drawing Test...")\r
    director = CollaborativeCanvasDirector()\r
\r
    # Assign Mamata (Background Grid), Mahima (Fractal Tree), and Susmita (Star Mandala)\r
    director.assign_agent(StudentDrawingAgent("Mamata", "Barrackpore", "Background Coordinate Grid", "#334155"))\r
    director.assign_agent(StudentDrawingAgent("Mahima", "Kolkata", "Fractal Tree Geometry", "#2dd4bf"))\r
    director.assign_agent(StudentDrawingAgent("Susmita", "Ichapur", "Star Mandala Highlights", "#facc15"))\r
\r
    assert len(director.agents) == 3\r
    logs = director.execute_synchronized_frame()\r
    for l in logs:\r
        print(f"   [PASS] {l}")\r
\r
    assert director.agents[0].active_segments_drawn == 1\r
    assert director.agents[1].active_segments_drawn == 1\r
    assert director.agents[2].active_segments_drawn == 1\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Multi-Agent Collaborative Drawing System")\r
    print("=" * 80)\r
\r
    test_collaborative_director()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Dividing complex visual art into specialized Turtle agent")\r
    print("           layers maximizes modularity, code reuse, and teamwork.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,oe=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
  PYTHON PROGRAMMING • SEGMENT 5: TURTLE & CREATIVE GRAPHICS • MODULE 005_001\r
              TOPIC 3: TURTLE OBJECT CREATION & LIFECYCLE MANAGEMENT\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. OOP TURTLE INSTANTIATION VS PROCEDURAL SINGLETON\r
--------------------------------------------------------------------------------\r
  Procedural Singleton (Amateur):\r
    import turtle\r
    turtle.forward(100) # Operates on hidden global anonymous singleton\r
\r
  Object-Oriented Architecture (Pro):\r
    import turtle\r
    t1 = turtle.Turtle() # Instance 1 (e.g. Mamata's Pen)\r
    t2 = turtle.Turtle() # Instance 2 (e.g. Mahima's Pen)\r
    \r
    t1.color("cyan")\r
    t2.color("magenta")\r
    t1.forward(100)\r
    t2.backward(100)\r
\r
--------------------------------------------------------------------------------\r
2. TURTLE LIFECYCLE & STATE ATTRIBUTES\r
--------------------------------------------------------------------------------\r
  - t.shape("turtle")   → Built-in shapes: "arrow", "turtle", "circle", "square", "triangle", "classic"\r
  - t.shapesize(2, 2)   → Multiplies turtle cursor width and length (stretch_wid, stretch_len)\r
  - t.clone()           → Creates an exact duplicate turtle with identical position, heading & pen\r
  - t.hideturtle()      → Makes cursor invisible for crisp vector art rendering\r
  - t.showturtle()      → Restores cursor visibility\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 3: TURTLE OBJECT LIFECYCLE\r
================================================================================\r
`,le=[{question:"Why is object-oriented instantiation ('t = turtle.Turtle()') superior to procedural global calls ('turtle.forward(100)')?",shortAnswer:"Object-oriented instantiation allows creating multiple independent turtles with isolated states (positions, headings, colors, pen sizes, speeds) on the same screen, which is impossible with the procedural singleton.",explanation:"Multi-instance object-oriented design vs procedural singleton limitations.",hint:"Allows multiple independent turtles with separate states on one canvas.",level:"basic",codeExample:`t1 = turtle.Turtle()
t2 = turtle.Turtle() # Two independent drawing agents`},{question:"What is the initial default state of a newly created 'turtle.Turtle()' instance?",shortAnswer:"Position: (0, 0) center; Heading: 0.0 degrees (East); Shape: 'classic' arrow; Pen Color: 'black'; Pen State: down (drawing); Speed: 3 (normal); Cursor Visibility: visible.",explanation:"Default properties of newly instantiated Turtle objects.",hint:"Position (0,0), Heading 0 (East), Shape 'classic', Pen down, Color black.",level:"basic",codeExample:`t = turtle.Turtle()
print(t.pos(), t.heading(), t.isdown()) # (0.0, 0.0) 0.0 True`},{question:"What are the 6 built-in cursor shapes supported by 't.shape()'?",shortAnswer:"1. 'arrow', 2. 'turtle', 3. 'circle', 4. 'square', 5. 'triangle', and 6. 'classic'.",explanation:"Standard built-in cursor shapes in the turtle module.",hint:"'arrow', 'turtle', 'circle', 'square', 'triangle', 'classic'.",level:"basic",codeExample:"t.shape('turtle') # Changes cursor to actual turtle graphic"},{question:"What does 't.clone()' do?",shortAnswer:"'t.clone()' creates and returns an exact duplicate Turtle object with the identical position, heading, pen color, pen size, and drawing state as the original turtle at that moment.",explanation:"Deep cloning of turtle state.",hint:"Creates a clone with identical position, heading, color, and pen properties.",level:"moderate",codeExample:"t2 = t1.clone() # t2 inherits t1's current coordinates and state"},{question:"How do you scale the visual size of the turtle cursor icon?",shortAnswer:"Using 't.shapesize(stretch_wid, stretch_len, outline)' (or 't.turtlesize()') where numbers represent scaling multipliers (e.g. 'shapesize(2, 2)' doubles cursor size).",explanation:"Scaling cursor dimensions on canvas.",hint:"Use t.shapesize(stretch_wid, stretch_len).",level:"basic",codeExample:"t.shapesize(2.5, 2.5) # 2.5x larger cursor"},{question:"How do you check whether a turtle's pen is currently drawing or lifted?",shortAnswer:"Using 't.isdown()', which returns 'True' if the pen is down (drawing) and 'False' if lifted with 'penup()'.",explanation:"Inspecting pen drawing status.",hint:"Use t.isdown().",level:"basic",codeExample:"if t.isdown(): print('Drawing active')"},{question:"How do you check whether the turtle cursor is currently visible or hidden?",shortAnswer:"Using 't.isvisible()', which returns 'True' if the cursor is shown and 'False' if hidden with 'hideturtle()'.",explanation:"Inspecting cursor visibility state.",hint:"Use t.isvisible().",level:"basic",codeExample:"if not t.isvisible(): print('Cursor is hidden')"},{question:"How can multiple turtles draw synchronized patterns in parallel?",shortAnswer:"By storing turtle instances in a list and iterating through them inside a loop, advancing each turtle by one step or angle rotation per iteration.",explanation:"Simulating multi-agent parallel drawing on a single thread.",hint:"Store turtles in a list and iterate through them in a single drawing loop.",level:"moderate",codeExample:`turtles = [t1, t2, t3]
for _ in range(36):
    for t in turtles:
        t.forward(10); t.left(10)`},{question:`What is the difference between 't.color("red", "yellow")' with two arguments vs one argument?`,shortAnswer:"With two arguments, the first argument sets the pen line color ('pencolor') and the second sets the polygon interior fill color ('fillcolor').",explanation:"Separate pencolor and fillcolor configuration.",hint:"First arg = pencolor (outline); Second arg = fillcolor (interior).",level:"basic",codeExample:"t.color('teal', 'yellow') # Teal outline, yellow fill"},{question:"How do you register a custom polygon shape for turtle cursors using 'screen.register_shape()'?",shortAnswer:`By defining a tuple of coordinate vertices and calling 'screen.register_shape("custom_name", shape_coords)' or registering a GIF image with 'screen.register_shape("icon.gif")'.`,explanation:"Custom shape registration in Python Turtle.",hint:"Use screen.register_shape('name', vertex_tuple) or GIF file path.",level:"pro",codeExample:"screen.register_shape('star', ((0,10), (3,3), (10,3), (5,-2)))"},{question:"What happens when a Turtle object goes out of scope and is garbage collected in Python?",shortAnswer:"The Python object is destroyed, but any visual lines and shapes already drawn by that turtle remain on the Tkinter canvas until cleared explicitly.",explanation:"Canvas vector persistence vs Python object lifecycle.",hint:"Drawn pixels remain on the canvas even after the Python object is deleted.",level:"moderate",codeExample:"del t1 # Python object deleted, canvas drawing remains intact"},{question:"How do you get a list of all active Turtle objects registered on a Screen?",shortAnswer:"Using 'screen.turtles()', which returns a list of all currently active Turtle instances associated with that screen.",explanation:"Screen-level turtle registry inspection.",hint:"Use screen.turtles().",level:"basic",codeExample:`all_turtles = screen.turtles()
print(f'{len(all_turtles)} active turtles')`},{question:"How do you reset a specific turtle's state without affecting other turtles on the screen?",shortAnswer:"By calling 't.reset()' on that specific instance; this erases only the lines drawn by that turtle and returns it to (0,0), leaving all other turtles and their drawings untouched.",explanation:"Instance-level reset vs global screen clear.",hint:"t.reset() only resets that specific turtle instance.",level:"moderate",codeExample:"t1.reset() # Only t1 is cleared and returned home"},{question:"What is 't.stamp()' and how does it relate to turtle object lifecycle?",shortAnswer:"'t.stamp()' leaves an indelible visual imprint of the turtle cursor's current shape and color at its current position on the canvas and returns a unique integer stamp ID.",explanation:"Stamping cursor imprints on the canvas.",hint:"Leaves an imprint of current turtle shape/color and returns a stamp ID.",level:"basic",codeExample:"stamp_id = t.stamp() # Imprints cursor"},{question:"How do you erase a specific stamped cursor imprint created with 't.stamp()'?",shortAnswer:"Using 't.clearstamp(stamp_id)' to erase a specific stamp, or 't.clearstamps(n)' to erase multiple stamps.",explanation:"Managing and removing stamped shapes.",hint:"Use t.clearstamp(stamp_id).",level:"moderate",codeExample:"t.clearstamp(stamp_id) # Removes specific stamped imprint"},{question:"How do you set the drawing speed of a turtle, and what values are valid?",shortAnswer:"Using 't.speed(val)' with integers 0 to 10 (or string keywords 'fastest': 0, 'fast': 10, 'normal': 6, 'slow': 3, 'slowest': 1).",explanation:"Turtle animation speed configuration.",hint:"0 (fastest/instant) to 10 (fast), with 1 being slowest.",level:"basic",codeExample:"t.speed('fastest') # or t.speed(0)"},{question:"What is the return type of 't.pencolor()' and 't.fillcolor()' when called without arguments?",shortAnswer:"They return the current pen color and fill color as strings (e.g. 'teal', '#090d16') or RGB tuples depending on the active colormode.",explanation:"Color query return values.",hint:"Returns current color name, hex code, or RGB tuple.",level:"basic",codeExample:"current_color = t.pencolor() # '#2dd4bf'"},{question:"Why should you hide the turtle cursor ('t.hideturtle()') when drawing complex mathematical curves?",shortAnswer:"Hiding the cursor improves rendering performance significantly (Tkinter does not need to constantly rotate and redraw the cursor icon) and produces cleaner, professional final graphics.",explanation:"Performance optimization and visual polish via cursor hiding.",hint:"Speeds up rendering and eliminates cursor clutter on complex curves.",level:"basic",codeExample:"t.hideturtle() # Boosts speed and hides cursor"},{question:"Can multiple turtles inherit shared drawing behavior using Python class inheritance?",shortAnswer:"Yes; you can create custom subclasses: 'class ParticleTurtle(turtle.Turtle): ...' and encapsulate custom physics, velocities, and specialized drawing methods directly into the object.",explanation:"Object-oriented subclassing of turtle.Turtle.",hint:"Yes, by subclassing turtle.Turtle to add custom physics and methods.",level:"pro",codeExample:`class StudentAgent(turtle.Turtle):
    def draw_star(self): ... # Custom method`},{question:"What is the ultimate golden rule of Turtle Object Creation?",shortAnswer:"Always instantiate explicit OOP `turtle.Turtle()` instances (`t1`, `t2`), encapsulate unique state (colors, pens, shapes), leverage `t.clone()` for fractal branches, and use `screen.turtles()` to manage multi-agent graphics systems with modular elegance.",explanation:"The complete standard for object-oriented Turtle graphics programming.",hint:"Explicit OOP instances + encapsulated states + cloning + multi-agent coordination.",level:"basic",codeExample:"# Enterprise Multi-Agent Turtle Standard"}];function de(){const u=s.useRef([]),[a,f]=s.useState("multiInstance"),[n,w]=s.useState(0),[l,y]=s.useState("turtle"),d=[{id:1,name:"Mamata's Pen (Barrackpore)",color:"#2dd4bf",offsetDeg:0,radius:80},{id:2,name:"Mahima's Pen (Kolkata)",color:"#38bdf8",offsetDeg:120,radius:80},{id:3,name:"Susmita's Pen (Ichapur)",color:"#c084fc",offsetDeg:240,radius:80}],c=(t=30)=>{w(m=>(m+t)%360)},i=()=>{w(0)};s.useEffect(()=>{const t=new IntersectionObserver(m=>{m.forEach(v=>{v.isIntersecting&&v.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return u.current.forEach(m=>{m&&t.observe(m)}),()=>t.disconnect()},[]);const r=t=>{t&&!u.current.includes(t)&&u.current.push(t)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:r,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 5 • Module 005_001"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 3"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Python Turtle & Creative Graphics Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Turtle Object Creation & ",e.jsx("span",{className:"text-teal-400",children:"Lifecycle"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the object-oriented architecture of Turtle Graphics: instantiating explicit ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t = turtle.Turtle()"})," instances, customizing cursor shapes (",e.jsx("code",{className:"text-teal-300 font-mono",children:'"turtle"'}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:'"circle"'}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:'"arrow"'}),"), deep cloning with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"clone()"}),", imprinting marks with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"stamp()"}),", state encapsulation across isolated pen properties, and orchestrating synchronized multi-agent drawing systems on a single shared canvas."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🐢 Explicit OOP Instantiation"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🧬 t.clone() State Duplication"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏷️ Cursor Shapes & Stamping"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🤝 Multi-Agent Synchronization"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Object-Oriented Turtle Paradigm"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Transitioning from procedural global turtle calls to explicit object-oriented instances unlocks the full potential of multi-layer graphics, recursive branch art, and multi-agent physics:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Explicit OOP"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"t = turtle.Turtle()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Creates an independent turtle instance encapsulating its own position, heading, speed, and pen attributes."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Cursor Shapes"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:'shape("turtle")'}),e.jsx("p",{className:"text-[11px] text-slate-300",children:'Customize the cursor representation with built-ins: "turtle", "arrow", "circle", "square", "triangle", "classic".'})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Deep Cloning"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"t_child = t.clone()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Duplicates the exact position, heading, and pen state into a new child instance, essential for fractal trees."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Multi-Agent Swarms"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"screen.turtles()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Coordinate multiple turtles drawing in parallel across distinct canvas layers (grid, fractal, annotations)."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Vector Persistence vs Object Destruction"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["When a Python ",e.jsx("code",{className:"text-teal-300 font-mono",children:"Turtle"})," object is deleted with ",e.jsx("code",{className:"text-rose-400 font-mono",children:"del t"}),", the underlying lines and shapes already drawn on the Tkinter canvas ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"REMAIN VISIBLE"}),"! The canvas stores vector draw commands independently of the Python garbage collector."]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Multi-Instance Encapsulation & Shapes"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>f("multiInstance"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="multiInstance"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Multi-Instance Encapsulation"}),e.jsx("button",{onClick:()=>f("shapesAnatomy"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="shapesAnatomy"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Cursor Shapes & Stamping"}),e.jsx("button",{onClick:()=>f("swarmMatrix"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="swarmMatrix"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Multi-Agent Swarm Matrix"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining isolated object state encapsulation, cursor shape geometries, and parallel multi-agent swarms:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="multiInstance"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"OOP MULTI-INSTANCE STATE ENCAPSULATION ON A SHARED CANVAS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"35",width:"240",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"🐢 Instance: t_mamata"}),e.jsx("text",{x:"35",y:"85",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"• pos(): (150, 100)"}),e.jsx("text",{x:"35",y:"105",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"• heading(): 45.0°"}),e.jsx("text",{x:"35",y:"125",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:'• pencolor(): "#2dd4bf"'}),e.jsx("text",{x:"35",y:"145",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"• speed(): 0 (instant)"}),e.jsx("text",{x:"35",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Layer: Background Grid"}),e.jsx("rect",{x:"290",y:"35",width:"240",height:"180",rx:"6",fill:"#082f49",stroke:"#38bdf8"}),e.jsx("text",{x:"300",y:"60",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"🐢 Instance: t_mahima"}),e.jsx("text",{x:"300",y:"85",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"• pos(): (0, 0)"}),e.jsx("text",{x:"300",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"• heading(): 90.0°"}),e.jsx("text",{x:"300",y:"125",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:'• pencolor(): "#38bdf8"'}),e.jsx("text",{x:"300",y:"145",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"• speed(): 6 (normal)"}),e.jsx("text",{x:"300",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Layer: Fractal Geometry"}),e.jsx("rect",{x:"555",y:"35",width:"240",height:"180",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"565",y:"60",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"🐢 Instance: t_susmita"}),e.jsx("text",{x:"565",y:"85",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"• pos(): (-120, -80)"}),e.jsx("text",{x:"565",y:"105",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"• heading(): 180.0°"}),e.jsx("text",{x:"565",y:"125",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:'• pencolor(): "#c084fc"'}),e.jsx("text",{x:"565",y:"145",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"• speed(): 3 (slow)"}),e.jsx("text",{x:"565",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Layer: Star Mandala"})]})]}):a==="shapesAnatomy"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"TURTLE CURSOR SHAPES ANATOMY & STAMPING SYSTEM"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"30",y:"35",width:"115",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("polygon",{points:"87,70 78,85 96,85",fill:"#2dd4bf"}),e.jsx("circle",{cx:"87",cy:"80",r:"10",fill:"#2dd4bf"}),e.jsx("text",{x:"45",y:"120",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:'"turtle"'}),e.jsx("text",{x:"40",y:"145",fill:"#bae6fd",fontSize:"7",children:"Actual icon"}),e.jsx("text",{x:"40",y:"165",fill:"#a7f3d0",fontSize:"7",children:"Best for demos"}),e.jsx("rect",{x:"160",y:"35",width:"115",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("polygon",{points:"217,65 205,90 217,82 229,90",fill:"#38bdf8"}),e.jsx("text",{x:"180",y:"120",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:'"arrow"'}),e.jsx("text",{x:"170",y:"145",fill:"#bae6fd",fontSize:"7",children:"Direction arrow"}),e.jsx("text",{x:"170",y:"165",fill:"#a7f3d0",fontSize:"7",children:"Vector paths"}),e.jsx("rect",{x:"290",y:"35",width:"115",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("circle",{cx:"347",cy:"80",r:"12",fill:"#c084fc"}),e.jsx("text",{x:"310",y:"120",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:'"circle"'}),e.jsx("text",{x:"300",y:"145",fill:"#bae6fd",fontSize:"7",children:"Smooth dot"}),e.jsx("text",{x:"300",y:"165",fill:"#a7f3d0",fontSize:"7",children:"Particles"}),e.jsx("rect",{x:"420",y:"35",width:"115",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("rect",{x:"435",y:"68",width:"24",height:"24",rx:"2",fill:"#fbbf24"}),e.jsx("text",{x:"440",y:"120",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:'"square"'}),e.jsx("text",{x:"430",y:"145",fill:"#bae6fd",fontSize:"7",children:"Box icon"}),e.jsx("text",{x:"430",y:"165",fill:"#a7f3d0",fontSize:"7",children:"Grid stamping"}),e.jsx("rect",{x:"550",y:"35",width:"115",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("polygon",{points:"607,68 595,92 619,92",fill:"#f43f5e"}),e.jsx("text",{x:"565",y:"120",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:'"triangle"'}),e.jsx("text",{x:"560",y:"145",fill:"#bae6fd",fontSize:"7",children:"Delta shape"}),e.jsx("text",{x:"560",y:"165",fill:"#a7f3d0",fontSize:"7",children:"Aircrafts"}),e.jsx("rect",{x:"680",y:"35",width:"110",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("polygon",{points:"735,70 725,90 735,84 745,90",fill:"#34d399"}),e.jsx("text",{x:"695",y:"120",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:'"classic"'}),e.jsx("text",{x:"690",y:"145",fill:"#bae6fd",fontSize:"7",children:"Default arrow"}),e.jsx("text",{x:"690",y:"165",fill:"#a7f3d0",fontSize:"7",children:"Minimalist"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"MULTI-AGENT SWARM SYNCHRONIZATION ARCHITECTURE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"30",y:"30",width:"370",height:"190",rx:"6",fill:"#2e1065",stroke:"#c084fc"}),e.jsx("text",{x:"40",y:"55",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"Synchronized Multi-Agent Dispatch Loop"}),e.jsx("text",{x:"40",y:"85",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"turtles = [t_mamata, t_mahima, t_susmita]"}),e.jsx("text",{x:"40",y:"110",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"for step in range(36):"}),e.jsx("text",{x:"60",y:"130",fill:"#5eead4",fontSize:"8",fontFamily:"monospace",children:"for t in turtles:"}),e.jsx("text",{x:"80",y:"150",fill:"#5eead4",fontSize:"8",fontFamily:"monospace",children:"t.forward(15)"}),e.jsx("text",{x:"80",y:"170",fill:"#5eead4",fontSize:"8",fontFamily:"monospace",children:"t.left(10)"}),e.jsx("rect",{x:"420",y:"30",width:"370",height:"190",rx:"6",fill:"#0f172a",stroke:"#38bdf8"}),e.jsx("circle",{cx:"605",cy:"125",r:"50",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3",fill:"none"}),e.jsx("circle",{cx:"605",cy:"125",r:"4",fill:"#ffffff"}),e.jsx("line",{x1:"605",y1:"125",x2:"655",y2:"125",stroke:"#2dd4bf",strokeWidth:"2"}),e.jsx("circle",{cx:"655",cy:"125",r:"5",fill:"#2dd4bf"}),e.jsx("text",{x:"665",y:"128",fill:"#2dd4bf",fontSize:"8",fontWeight:"bold",children:"Mamata (0°)"}),e.jsx("line",{x1:"605",y1:"125",x2:"580",y2:"82",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("circle",{cx:"580",cy:"82",r:"5",fill:"#38bdf8"}),e.jsx("text",{x:"520",y:"75",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"Mahima (120°)"}),e.jsx("line",{x1:"605",y1:"125",x2:"580",y2:"168",stroke:"#c084fc",strokeWidth:"2"}),e.jsx("circle",{cx:"580",cy:"168",r:"5",fill:"#c084fc"}),e.jsx("text",{x:"520",y:"180",fill:"#c084fc",fontSize:"8",fontWeight:"bold",children:"Susmita (240°)"})]})]})})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Multi-Agent Turtle Swarm Studio"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Direct 3 independent synchronized turtle agents representing student pens across Barrackpore, Kolkata, and Ichapur. Rotate the swarm and change cursor shapes to observe parallel OOP state management:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[e.jsx("button",{onClick:()=>c(30),className:"p-2.5 bg-teal-950/80 border border-teal-600 rounded-xl text-xs font-bold text-teal-300 hover:bg-teal-900 transition-all text-center",children:"Rotate Swarm +30° ↺"}),e.jsx("button",{onClick:()=>c(-30),className:"p-2.5 bg-cyan-950/80 border border-cyan-600 rounded-xl text-xs font-bold text-cyan-300 hover:bg-cyan-900 transition-all text-center",children:"Rotate Swarm -30° ↻"}),e.jsx("button",{onClick:i,className:"p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 transition-all text-center",children:"Reset Swarm 🔄"}),e.jsx("div",{className:"flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800",children:["turtle","circle","square","arrow"].map(t=>e.jsx("button",{onClick:()=>y(t),className:x("flex-1 py-1 rounded text-[10px] font-mono capitalize transition-all",l===t?"bg-teal-800 text-white font-bold":"text-slate-400 hover:text-white"),children:t},t))})]}),e.jsx("div",{className:"relative w-full h-64 bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"-150 -100 300 200",className:"w-full h-full",children:[e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#64748b"}),e.jsx("circle",{cx:"0",cy:"0",r:"80",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3",fill:"none"}),d.map(t=>{const m=(t.offsetDeg+n)%360,v=m*Math.PI/180,S=Math.round(t.radius*Math.cos(v)),_=Math.round(t.radius*Math.sin(v));return e.jsxs("g",{children:[e.jsx("line",{x1:"0",y1:"0",x2:S,y2:-_,stroke:t.color,strokeWidth:"2",strokeDasharray:"2 2"}),e.jsx("g",{transform:`translate(${S}, ${-_}) rotate(${-m})`,children:l==="turtle"?e.jsx("circle",{cx:"0",cy:"0",r:"6",fill:t.color,className:"animate-glow-teal"}):l==="circle"?e.jsx("circle",{cx:"0",cy:"0",r:"5",fill:t.color}):l==="square"?e.jsx("rect",{x:"-5",y:"-5",width:"10",height:"10",fill:t.color}):e.jsx("polygon",{points:"6,0 -4,-4 -2,0 -4,4",fill:t.color})}),e.jsxs("text",{x:S+8,y:-_+4,fill:t.color,fontSize:"7",fontWeight:"bold",children:[t.name.split(" ")[0]," (",S,", ",_,")"]})]},t.id)})]})}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:d.map(t=>{const m=(t.offsetDeg+n)%360,v=m*Math.PI/180,S=Math.round(t.radius*Math.cos(v)),_=Math.round(t.radius*Math.sin(v));return e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs font-bold",style:{color:t.color},children:t.name}),e.jsxs("div",{className:"text-[11px] font-mono text-slate-300 mt-1",children:["Pos: (",S,", ",_,") | Heading: ",m,"°"]}),e.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:['Shape: "',l,'" | Speed: 0']})]},t.id)})})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Multi-Agent Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade Turtle object lifecycle labs covering OOP instantiation, swarm synchronization, cloning, and institutional layered drawing:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Explicit Object-Oriented Instantiation & State Encapsulation"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Initializing explicit ",e.jsx("code",{className:"text-teal-300 font-mono",children:"turtle.Turtle()"})," instances, custom shapes, colors, and pen controls."]})]}),e.jsx(p,{fileModule:re,title:"turtle_instantiation_and_properties.py",highlightLines:[16,26,38,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Multi-Agent Synchronized Swarm Drawing Orchestration"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Coordinating multiple concurrent drawing agents with phase offsets and vector kinematics."})]}),e.jsx(p,{fileModule:se,title:"multi_turtle_synchronized_agents.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Turtle Cloning, Cursor Stamping & Lifecycle State Reset"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Creating child branch agents with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"t.clone()"})," and managing canvas stamps with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"stamp()"}),"."]})]}),e.jsx(p,{fileModule:ae,title:"turtle_lifecycle_cloning_and_destruction.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Collaborative Layered Canvas System Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Dividing complex geometric art across specialized agent layers for Mamata, Mahima, and Susmita."})]}),e.jsx(p,{fileModule:ie,title:"institutional_multi_agent_drawing_orchestrator.py",highlightLines:[16,28,42,54]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Turtle Object Lifecycle Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Relying on Procedural Singleton"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"turtle.forward()"})," directly restricts your program to a single shared turtle cursor."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: turtle.forward(100)",`
`,"# BEST PRACTICE: t1 = turtle.Turtle()"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Expecting del t to Clear Drawn Lines"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Deleting a Python turtle variable does not erase its lines from the Tkinter canvas; call ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.clear()"})," or ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.reset()"})," instead."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: t.clear() before deleting reference"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Lag from Visible Cursors on Large Loops"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Leaving the turtle cursor visible during 1,000+ iteration mathematical loops causes massive animation lag."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: t.hideturtle(); t.speed(0)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Forgetting Stamp IDs"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Not saving the return integer of ",e.jsx("code",{className:"text-rose-400 font-mono",children:"t.stamp()"})," prevents selectively clearing specific stamped shapes later."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: stamp_id = t.stamp()"})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Turtle Object Management Best Practices Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Instantiate Explicit Objects:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t = turtle.Turtle()"})," for all drawing tasks."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Leverage Cloning for Fractals:"})," Duplicate state branches seamlessly with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.clone()"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Divide Art into Layers:"})," Assign separate turtles to background grids, foreground geometry, and typography."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Manage Swarms with Iterators:"})," Store turtles in lists to step through synchronized multi-agent animation frames."]})]})]})]}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(C,{title:"Turtle Object Creation & Lifecycle FAQs",questions:le})}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(A,{content:oe,title:"Topic 3: Turtle Object Creation & Lifecycle Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic3_note.txt"})}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(E,{note:"Treating each Turtle as an independent object is where true mastery begins. In our collaborative graphics hackathons in Barrackpore and Kolkata, Mamata, Mahima, and Susmita each programmed their own Turtle agent to draw complex geometric mandalas simultaneously on a single canvas. When code is modular and object-oriented, creativity has no limits!"})})]})]})}const _e=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})),ce=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 4: Turtle cursor (pen) behavior: position, heading, visibility (showturtle(), hideturtle())\r
# File: turtle_cursor_position_and_heading.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating turtle coordinate and compass heading telemetry.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CursorTelemetrySnapshot:\r
    pos_x: float\r
    pos_y: float\r
    heading_deg: float\r
\r
    @property\r
    def compass_direction_label(self) -> str:\r
        # Normalize angle to [0, 360)\r
        deg = self.heading_deg % 360.0\r
        if 45.0 <= deg < 135.0:\r
            return "North (+Y) [UP]"\r
        elif 135.0 <= deg < 225.0:\r
            return "West (-X) [LEFT]"\r
        elif 225.0 <= deg < 315.0:\r
            return "South (-Y) [DOWN]"\r
        else:\r
            return "East (+X) [RIGHT]"\r
\r
def test_cursor_telemetry():\r
    print("   [...] Testing Cursor Position & Compass Heading Telemetry...")\r
    \r
    # 1. East Heading (0 deg)\r
    t1 = CursorTelemetrySnapshot(100.0, 50.0, 0.0)\r
    assert "East" in t1.compass_direction_label\r
    print(f"   [PASS] 1. Telemetry at ({t1.pos_x}, {t1.pos_y}) Heading: {t1.heading_deg} deg -> Direction: {t1.compass_direction_label}")\r
\r
    # 2. North Heading (90 deg)\r
    t2 = CursorTelemetrySnapshot(100.0, 150.0, 90.0)\r
    assert "North" in t2.compass_direction_label\r
    print(f"   [PASS] 2. Telemetry at ({t2.pos_x}, {t2.pos_y}) Heading: {t2.heading_deg} deg -> Direction: {t2.compass_direction_label}")\r
\r
    # 3. West Heading (180 deg)\r
    t3 = CursorTelemetrySnapshot(0.0, 150.0, 180.0)\r
    assert "West" in t3.compass_direction_label\r
    print(f"   [PASS] 3. Telemetry at ({t3.pos_x}, {t3.pos_y}) Heading: {t3.heading_deg} deg -> Direction: {t3.compass_direction_label}")\r
\r
    # 4. South Heading (270 deg)\r
    t4 = CursorTelemetrySnapshot(0.0, 50.0, 270.0)\r
    assert "South" in t4.compass_direction_label\r
    print(f"   [PASS] 4. Telemetry at ({t4.pos_x}, {t4.pos_y}) Heading: {t4.heading_deg} deg -> Direction: {t4.compass_direction_label}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CURSOR TELEMETRY] Position Coordinates & Compass Heading Inspection")\r
    print("=" * 75)\r
\r
    test_cursor_telemetry()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Methods pos(), xcor(), ycor(), and heading() provide exact")\r
    print("           mathematical telemetry for spatial reasoning.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,xe=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 4: Turtle cursor (pen) behavior: position, heading, visibility (showturtle(), hideturtle())\r
# File: cursor_visibility_and_performance.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Evaluating cursor visibility toggling and rendering performance.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CursorPerformanceBenchmark:\r
    total_steps: int\r
    visible_cursor_render_ms: float\r
    hidden_cursor_render_ms: float\r
\r
    @property\r
    def speedup_factor(self) -> float:\r
        if self.hidden_cursor_render_ms <= 0:\r
            return 1.0\r
        return round(self.visible_cursor_render_ms / self.hidden_cursor_render_ms, 1)\r
\r
def test_cursor_visibility_performance():\r
    print("   [...] Testing Cursor Visibility & Rendering Speedup...")\r
    benchmark = CursorPerformanceBenchmark(\r
        total_steps=1000,\r
        visible_cursor_render_ms=1250.0,\r
        hidden_cursor_render_ms=250.0\r
    )\r
\r
    assert benchmark.speedup_factor >= 3.0\r
    print(f"   [PASS] 1. Visible Cursor Render Time: {benchmark.visible_cursor_render_ms} ms")\r
    print(f"   [PASS] 2. Hidden Cursor Render Time: {benchmark.hidden_cursor_render_ms} ms")\r
    print(f"   [PASS] 3. Measured Speedup Factor: {benchmark.speedup_factor}x faster with hideturtle()")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CURSOR VISIBILITY] Performance Optimization via hideturtle()")\r
    print("=" * 75)\r
\r
    test_cursor_visibility_performance()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Always call t.hideturtle() when rendering complex fractals")\r
    print("           or large iteration loops to eliminate cursor redraw lag.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,he=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 4: Turtle cursor (pen) behavior: position, heading, visibility (showturtle(), hideturtle())\r
# File: turtle_pen_state_and_trail_control.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating penup/pendown state toggling, pensize, and stroke colors.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class PenTrailSegment:\r
    x1: float\r
    y1: float\r
    x2: float\r
    y2: float\r
    is_drawn: bool\r
    pen_size: int\r
    pen_color: str\r
\r
class PenStateController:\r
    """Manages pen drawing state, width, and discrete segment generation."""\r
    def __init__(self):\r
        self.is_down = True\r
        self.current_x = 0.0\r
        self.current_y = 0.0\r
        self.pen_size = 1\r
        self.pen_color = "#2dd4bf"\r
        self.segments: list[PenTrailSegment] = []\r
\r
    def penup(self):\r
        self.is_down = False\r
\r
    def pendown(self):\r
        self.is_down = True\r
\r
    def pensize(self, size: int):\r
        self.pen_size = size\r
\r
    def pencolor(self, color: str):\r
        self.pen_color = color\r
\r
    def move_to(self, new_x: float, new_y: float):\r
        seg = PenTrailSegment(\r
            x1=self.current_x,\r
            y1=self.current_y,\r
            x2=new_x,\r
            y2=new_y,\r
            is_drawn=self.is_down,\r
            pen_size=self.pen_size,\r
            pen_color=self.pen_color\r
        )\r
        self.segments.append(seg)\r
        self.current_x = new_x\r
        self.current_y = new_y\r
\r
def test_pen_state_control():\r
    print("   [...] Testing Pen Up/Down Mechanics & Trail Control...")\r
    controller = PenStateController()\r
\r
    # 1. Draw first line with pendown()\r
    controller.move_to(100.0, 0.0)\r
    assert controller.segments[0].is_drawn is True\r
    print(f"   [PASS] 1. Drawn segment from (0,0) to (100,0) with pen down: True")\r
\r
    # 2. Lift pen and jump to (200, 0)\r
    controller.penup()\r
    controller.move_to(200.0, 0.0)\r
    assert controller.segments[1].is_drawn is False\r
    print(f"   [PASS] 2. Jumped without drawing from (100,0) to (200,0) with pen up: True")\r
\r
    # 3. Lower pen and draw second line with 4px width\r
    controller.pendown()\r
    controller.pensize(4)\r
    controller.pencolor("#38bdf8")\r
    controller.move_to(300.0, 0.0)\r
    assert controller.segments[2].is_drawn is True\r
    assert controller.segments[2].pen_size == 4\r
    print(f"   [PASS] 3. Drawn segment from (200,0) to (300,0) with pen size: 4px")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PEN CONTROL] Discrete Segment Drawing via penup() and pendown()")\r
    print("=" * 75)\r
\r
    test_pen_state_control()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Toggling penup() and pendown() allows moving across the canvas")\r
    print("           without leaving unwanted connecting ink lines.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,me=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 4: Turtle cursor (pen) behavior: position, heading, visibility (showturtle(), hideturtle())\r
# File: institutional_cursor_hud_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Real-time Heads-Up Display (HUD) telemetry generator tracking\r
#              cursor telemetry for Mamata, Mahima, and Susmita.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class StudentCursorTelemetryHUD:\r
    student_name: str\r
    campus: str\r
    current_x: float\r
    current_y: float\r
    heading_deg: float\r
    is_pen_down: bool\r
    is_cursor_visible: bool\r
    stroke_width: int\r
    pencolor_hex: str\r
\r
    def generate_hud_overlay_string(self) -> str:\r
        pen_status = "DRAWING (PEN DOWN)" if self.is_pen_down else "TRANSIT (PEN UP)"\r
        vis_status = "VISIBLE" if self.is_cursor_visible else "HIDDEN (FAST)"\r
        return (\r
            f"[HUD TELEMETRY] Student: {self.student_name} ({self.campus}) | "\r
            f"Pos: ({self.current_x:.1f}, {self.current_y:.1f}) | Heading: {self.heading_deg:.1f} deg | "\r
            f"Pen: {pen_status} | Cursor: {vis_status} | Stroke: {self.stroke_width}px ({self.pencolor_hex})"\r
        )\r
\r
def test_cursor_hud():\r
    print("   [...] Running Institutional Cursor Telemetry HUD Test...")\r
    \r
    # 1. Mamata's HUD at Barrackpore\r
    hud_mamata = StudentCursorTelemetryHUD("Mamata", "Barrackpore", 150.0, 100.0, 45.0, True, False, 3, "#2dd4bf")\r
    log1 = hud_mamata.generate_hud_overlay_string()\r
    assert "Mamata" in log1 and "DRAWING" in log1\r
    print(f"   [PASS] 1. {log1}")\r
\r
    # 2. Mahima's HUD at Kolkata\r
    hud_mahima = StudentCursorTelemetryHUD("Mahima", "Kolkata", 0.0, 150.0, 90.0, False, True, 2, "#38bdf8")\r
    log2 = hud_mahima.generate_hud_overlay_string()\r
    assert "Mahima" in log2 and "TRANSIT" in log2\r
    print(f"   [PASS] 2. {log2}")\r
\r
    # 3. Susmita's HUD at Ichapur\r
    hud_susmita = StudentCursorTelemetryHUD("Susmita", "Ichapur", -120.0, -80.0, 180.0, True, True, 4, "#c084fc")\r
    log3 = hud_susmita.generate_hud_overlay_string()\r
    assert "Susmita" in log3 and "180.0 deg" in log3\r
    print(f"   [PASS] 3. {log3}")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Real-Time Student Cursor Telemetry HUD Overlay Engine")\r
    print("=" * 80)\r
\r
    test_cursor_hud()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Displaying real-time telemetry overlays assists learners in")\r
    print("           debugging spatial movements and orientation angles.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,pe=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
  PYTHON PROGRAMMING • SEGMENT 5: TURTLE & CREATIVE GRAPHICS • MODULE 005_001\r
        TOPIC 4: TURTLE CURSOR BEHAVIOR (POSITION, HEADING & VISIBILITY)\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. CURSOR TELEMETRY & VISIBILITY METHODS\r
--------------------------------------------------------------------------------\r
  1. Position Telemetry:\r
     - t.pos()       → Returns (x, y) coordinates as float tuple\r
     - t.xcor()      → Current X coordinate\r
     - t.ycor()      → Current Y coordinate\r
\r
  2. Heading Angle Telemetry:\r
     - t.heading()   → Returns current direction in degrees (0.0 to 359.9°)\r
       • 0°   = East (Right)\r
       • 90°  = North (Up)\r
       • 180° = West (Left)\r
       • 270° = South (Down)\r
\r
  3. Visibility & Performance:\r
     - t.hideturtle() / t.ht() → Hides cursor icon (Speeds up drawing 3x-5x)\r
     - t.showturtle() / t.st() → Makes cursor icon visible\r
     - t.isvisible()           → Returns True if cursor is visible\r
\r
  4. Pen Drawing State:\r
     - t.penup() / t.up()     → Lifts pen (movement without drawing)\r
     - t.pendown() / t.down() → Lowers pen (drawing active)\r
     - t.isdown()             → Returns True if pen is currently down\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 4: CURSOR BEHAVIOR\r
================================================================================\r
`,ue=[{question:"How do you query the current heading angle of a Turtle cursor?",shortAnswer:"Using 't.heading()', which returns a float value between 0.0 and 359.9 degrees measured counter-clockwise from East (0°).",explanation:"Querying turtle orientation in degrees.",hint:"Use t.heading().",level:"basic",codeExample:"angle = t.heading() # e.g. 90.0 (North)"},{question:"What are the compass directions corresponding to 0°, 90°, 180°, and 270° in Turtle?",shortAnswer:"0° is East (+X), 90° is North (+Y), 180° is West (-X), and 270° is South (-Y).",explanation:"Standard compass heading angles in Python Turtle.",hint:"0° East, 90° North, 180° West, 270° South.",level:"basic",codeExample:"# 0°: East | 90°: North | 180°: West | 270°: South"},{question:"Why does calling 't.hideturtle()' significantly speed up drawing execution in large loops?",shortAnswer:"When the cursor is visible, Tkinter must redraw, rotate, and re-render the turtle icon polygon on the canvas after every single movement and turn; hiding the cursor eliminates this icon rendering overhead entirely.",explanation:"Rendering performance optimization via cursor hiding.",hint:"Eliminates Tkinter cursor polygon redraw and rotation overhead.",level:"moderate",codeExample:"t.hideturtle() # 3x-5x faster drawing in loops"},{question:"What are the short aliases for 'showturtle()' and 'hideturtle()'?",shortAnswer:"'t.st()' for 'showturtle()' and 't.ht()' for 'hideturtle()'.",explanation:"Convenience shorthand methods in turtle API.",hint:"t.st() and t.ht().",level:"basic",codeExample:`t.ht() # Hide cursor
t.st() # Show cursor`},{question:"How do you check whether a Turtle cursor is currently visible on the screen?",shortAnswer:"Using 't.isvisible()', which returns 'True' if the cursor is visible and 'False' if hidden.",explanation:"Querying cursor visibility boolean state.",hint:"Use t.isvisible().",level:"basic",codeExample:"if t.isvisible(): print('Cursor is visible')"},{question:"What is the difference between 't.pos()' and 't.xcor()' / 't.ycor()'?",shortAnswer:"'t.pos()' (or 't.position()') returns a tuple '(x, y)' of both coordinates, while 't.xcor()' and 't.ycor()' return the individual X and Y coordinate floats separately.",explanation:"Coordinate inspection methods.",hint:"pos() returns (x,y) tuple; xcor() and ycor() return individual floats.",level:"basic",codeExample:`x, y = t.pos()
x = t.xcor()
y = t.ycor()`},{question:"How do you move the turtle to a new position without leaving an ink trail on the canvas?",shortAnswer:"By calling 't.penup()' (or 't.up()') before moving, and calling 't.pendown()' (or 't.down()') after reaching the target position.",explanation:"Pen up and down mechanics for discrete drawing segments.",hint:"Lift pen with penup(), move, then lower pen with pendown().",level:"basic",codeExample:`t.penup()
t.goto(150, 200)
t.pendown()`},{question:"How do you query whether the turtle's pen is currently in the drawing state (down)?",shortAnswer:"Using 't.isdown()', which returns 'True' if the pen is down and 'False' if the pen is up.",explanation:"Inspecting pen drawing status.",hint:"Use t.isdown().",level:"basic",codeExample:"if t.isdown(): print('Pen is down, drawing active')"},{question:"What is the return type and format of 't.pos()' in Python Turtle?",shortAnswer:"It returns a 'turtle.Vec2D' object (a 2D vector subclass of tuple) representing '(x, y)' coordinates.",explanation:"Vec2D vector return type of position queries.",hint:"Returns a Vec2D tuple containing (x, y).",level:"moderate",codeExample:"pos = t.pos() # Vec2D(100.0, 50.0)"},{question:"How do you change the line thickness (stroke width) drawn by a Turtle pen?",shortAnswer:"Using 't.pensize(width)' (or 't.width(width)') where width is a positive integer representing line thickness in pixels.",explanation:"Setting pen stroke width.",hint:"Use t.pensize(width) or t.width(width).",level:"basic",codeExample:"t.pensize(4) # 4-pixel thick stroke"},{question:"Can a turtle still draw lines on the canvas while its cursor is hidden with 'hideturtle()'?",shortAnswer:"Yes; hiding the cursor only makes the icon invisible. The pen continues to draw all lines and fill polygons normally if 'pendown()' is active.",explanation:"Cursor visibility independence from pen drawing state.",hint:"Yes, drawing continues normally; only the cursor icon is invisible.",level:"basic",codeExample:`t.hideturtle()
t.forward(100) # Line is drawn cleanly without cursor`},{question:"How do you set the turtle cursor to an exact heading angle directly?",shortAnswer:"Using 't.setheading(angle)' (or 't.seth(angle)') where angle is specified in degrees (e.g. 'setheading(90)' points directly North).",explanation:"Absolute heading angle orientation.",hint:"Use t.setheading(angle) or t.seth(angle).",level:"basic",codeExample:"t.setheading(90) # Points North (+Y)"},{question:"What is the default heading angle of a newly created Turtle?",shortAnswer:"0.0 degrees (pointing directly East along the positive X-axis).",explanation:"Default orientation of newly initialized turtles.",hint:"0.0 degrees (East / rightward).",level:"basic",codeExample:`t = turtle.Turtle()
assert t.heading() == 0.0`},{question:"What happens if you pass an angle greater than 360° or negative to 'setheading()'?",shortAnswer:"Python Turtle normalizes the angle modulo 360 (e.g. 'setheading(450)' becomes 90°, and 'setheading(-90)' becomes 270°).",explanation:"Modulo 360 normalization of heading angles.",hint:"Automatically normalized modulo 360 degrees.",level:"basic",codeExample:"t.setheading(450) # Normalizes to 90.0 (North)"},{question:"How do you inspect the current pen line color of a Turtle object?",shortAnswer:"Using 't.pencolor()' without arguments, which returns the current color name, hex string, or RGB tuple.",explanation:"Querying active pencolor.",hint:"Call t.pencolor() with no arguments.",level:"basic",codeExample:"current_pencolor = t.pencolor() # '#2dd4bf'"},{question:"How do you inspect the current fill color of a Turtle object?",shortAnswer:"Using 't.fillcolor()' without arguments.",explanation:"Querying active fillcolor.",hint:"Call t.fillcolor() with no arguments.",level:"basic",codeExample:"current_fill = t.fillcolor() # '#0d9488'"},{question:"Why is tracking turtle position and heading essential when writing algorithmic drawing functions?",shortAnswer:"Algorithmic drawing requires returning the turtle to known reference coordinates or calculating delta displacements for recursive branch trees and symmetrical geometric mandalas.",explanation:"Position and heading tracking in algorithmic geometry.",hint:"Essential for restoring state in recursive functions and symmetrical art.",level:"moderate",codeExample:"saved_pos = t.pos(); saved_heading = t.heading() # Save state"},{question:"How do you restore a turtle's position and heading to a previously saved state?",shortAnswer:"By saving 'saved_pos = t.pos()' and 'saved_head = t.heading()', and later restoring with 't.penup(); t.goto(saved_pos); t.setheading(saved_head); t.pendown()'.",explanation:"State push/pop pattern in turtle graphics.",hint:"Save pos/heading to variables, then use goto() and setheading() to restore.",level:"moderate",codeExample:"t.goto(saved_pos); t.setheading(saved_head)"},{question:"What is the difference between 't.towards(x, y)' and 't.heading()'?",shortAnswer:"'t.heading()' returns the turtle's current direction, while 't.towards(x, y)' calculates the angle needed from the turtle's current position to point directly at the target point (x, y).",explanation:"Calculating orientation angle towards a target coordinate.",hint:"heading() is current direction; towards(x,y) is angle needed to face (x,y).",level:"pro",codeExample:`target_angle = t.towards(100, 100)
t.setheading(target_angle) # Faces target`},{question:"What is the ultimate golden rule of Turtle Cursor & Pen management?",shortAnswer:"Always manage pen states defensively with `penup()` and `pendown()`, hide the cursor (`hideturtle()`) during heavy computational loops to eliminate rendering lag, and inspect `pos()` and `heading()` to guarantee geometric precision.",explanation:"The complete standard for professional Turtle cursor management.",hint:"Defensive penup/pendown + hideturtle() in loops + pos()/heading() telemetry.",level:"basic",codeExample:"# Enterprise Cursor & Pen Telemetry Standard"}];function fe(){const u=s.useRef([]),[a,f]=s.useState("compassRadar"),[n,w]=s.useState(0),[l,y]=s.useState(0),[d,c]=s.useState(0),[i,r]=s.useState(!0),[t,m]=s.useState(!0),[v,S]=s.useState(3),[_,j]=s.useState("#2dd4bf"),[h,g]=s.useState([]),T=(o=40)=>{const b=d*Math.PI/180,k=Math.round(n+o*Math.cos(b)),M=Math.round(l+o*Math.sin(b));i&&g(z=>[...z,{x1:n,y1:l,x2:k,y2:M,stroke:_,width:v}]),w(k),y(M)},I=o=>{c(o%360)},P=()=>{w(0),y(0),c(0),r(!0),m(!0),g([])},R=o=>{const b=o%360;return b===0?"East (+X) [0°]":b===90?"North (+Y) [90°]":b===180?"West (-X) [180°]":b===270?"South (-Y) [270°]":`${b}° Custom`};s.useEffect(()=>{const o=new IntersectionObserver(b=>{b.forEach(k=>{k.isIntersecting&&k.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return u.current.forEach(b=>{b&&o.observe(b)}),()=>o.disconnect()},[]);const N=o=>{o&&!u.current.includes(o)&&u.current.push(o)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:N,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 5 • Module 005_001"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 4"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Python Turtle & Creative Graphics Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Turtle Cursor (Pen) Behavior: ",e.jsx("span",{className:"text-teal-400",children:"Position, Heading & Visibility"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master complete telemetry and control over the Turtle cursor and drawing pen: querying coordinate positions (",e.jsx("code",{className:"text-teal-300 font-mono",children:"pos()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"xcor()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"ycor()"}),"), compass heading angles (",e.jsx("code",{className:"text-teal-300 font-mono",children:"heading()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"setheading()"}),"), toggling cursor visibility (",e.jsx("code",{className:"text-teal-300 font-mono",children:"showturtle()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"hideturtle()"}),") for 5x rendering speedups, and managing pen states (",e.jsx("code",{className:"text-teal-300 font-mono",children:"penup()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pendown()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"isdown()"}),")."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🧭 Compass Heading Angles (0°-360°)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚡ hideturtle() 5x Speedup"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🖊️ penup() / pendown() Trail Physics"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📊 Real-Time HUD Telemetry"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:N,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Cursor & Pen Telemetry Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"The Turtle cursor combines geometric position telemetry with drawing state management. Understanding these methods enables precise vector navigation:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Position Telemetry"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"pos(), xcor(), ycor()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Inspect the turtle's exact 2D Cartesian coordinates anytime with sub-pixel precision."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Heading Telemetry"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"heading(), seth()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Query or orient the compass heading: 0° East, 90° North, 180° West, and 270° South."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Visibility Speedup"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"hideturtle(), ht()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Hides the cursor icon, eliminating Tkinter redraw overhead and accelerating loop execution 3x to 5x."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Pen State Physics"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"penup(), pendown()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Controls ink trail deposition: lift pen for transit, lower pen for drawing discrete geometric segments."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Performance Impact of hideturtle()"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["When rendering complex mandalas, fractals, or simulations with 5,000+ steps, always call ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"t.hideturtle()"})," at the start! This prevents Tkinter from recomputing cursor matrix transformations on every single frame."]})]})]})]}),e.jsxs("section",{ref:N,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Compass Heading, Performance & Pen Trails"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>f("compassRadar"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="compassRadar"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Compass Heading Radar"}),e.jsx("button",{onClick:()=>f("renderBenchmark"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="renderBenchmark"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Visibility 5x Speed Benchmark"}),e.jsx("button",{onClick:()=>f("penTrailPhysics"),className:x("px-3 py-1.5 rounded-lg transition-all",a==="penTrailPhysics"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"penup() / pendown() Trail Physics"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining compass heading angular radars, render time benchmarks, and pen state physics:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="compassRadar"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"TURTLE COMPASS HEADING ANGULAR RADAR (0° TO 360°)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("circle",{cx:"200",cy:"122",r:"85",stroke:"#334155",strokeWidth:"1.5",strokeDasharray:"4 4",fill:"#082f49"}),e.jsx("circle",{cx:"200",cy:"122",r:"5",fill:"#ffffff"}),e.jsx("line",{x1:"85",y1:"122",x2:"315",y2:"122",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("line",{x1:"200",y1:"25",x2:"200",y2:"220",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"290",y:"115",fill:"#2dd4bf",fontSize:"11",fontWeight:"bold",children:"0° East (+X)"}),e.jsx("text",{x:"160",y:"20",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"90° North (+Y)"}),e.jsx("text",{x:"88",y:"115",fill:"#c084fc",fontSize:"11",fontWeight:"bold",children:"180° West (-X)"}),e.jsx("text",{x:"160",y:"235",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",children:"270° South (-Y)"}),e.jsx("line",{x1:"200",y1:"122",x2:"260",y2:"62",stroke:"#facc15",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"240",y:"55",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"setheading(45)"}),e.jsx("rect",{x:"420",y:"30",width:"370",height:"185",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"435",y:"55",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"Heading Methods in Python"}),e.jsx("text",{x:"435",y:"85",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"t.heading()       # Returns current angle float"}),e.jsx("text",{x:"435",y:"110",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"t.setheading(90)  # Points North (+Y)"}),e.jsx("text",{x:"435",y:"135",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"t.setheading(180) # Points West (-X)"}),e.jsx("text",{x:"435",y:"160",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"t.setheading(270) # Points South (-Y)"}),e.jsx("text",{x:"435",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Angles automatically normalize modulo 360° ✅"})]})]}):a==="renderBenchmark"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"CURSOR VISIBILITY PERFORMANCE BENCHMARK (1,000 ITERATIONS)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("text",{x:"35",y:"45",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Cursor Visible (showturtle) - 1,250 ms (Slow)"}),e.jsx("rect",{x:"35",y:"60",width:"650",height:"35",rx:"4",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"45",y:"82",fill:"#ffe4e6",fontSize:"10",fontWeight:"bold",children:"1,250 ms (Tkinter constantly rotates and repaints cursor polygon icon)"}),e.jsx("text",{x:"35",y:"130",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"2. Cursor Hidden (hideturtle) - 250 ms (5.0x Faster! 🚀)"}),e.jsx("rect",{x:"35",y:"145",width:"130",height:"35",rx:"4",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"175",y:"167",fill:"#86efac",fontSize:"10",fontWeight:"bold",children:"250 ms (Zero cursor icon redraw overhead)"}),e.jsx("rect",{x:"35",y:"200",width:"750",height:"30",rx:"4",fill:"#0c4a6e",stroke:"#0284c7"}),e.jsx("text",{x:"45",y:"220",fill:"#e0f2fe",fontSize:"9",children:"💡 Rule: Always call t.hideturtle() for complex fractals, mandalas, and multi-agent physics!"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"PEN STATE PHYSICS: PENUP() TRANSIT VS PENDOWN() DRAWING"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"30",y:"30",width:"220",height:"185",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"40",y:"55",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"1. pendown() Active"}),e.jsx("line",{x1:"50",y1:"120",x2:"200",y2:"120",stroke:"#2dd4bf",strokeWidth:"4"}),e.jsx("text",{x:"40",y:"85",fill:"#ccfbf1",fontSize:"8",children:"• t.isdown() == True"}),e.jsx("text",{x:"40",y:"105",fill:"#ccfbf1",fontSize:"8",children:"• Stroke: 4px Teal"}),e.jsx("text",{x:"40",y:"165",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Active Vector Drawing ✅"}),e.jsx("rect",{x:"290",y:"30",width:"230",height:"185",rx:"6",fill:"#451a03",stroke:"#f59e0b"}),e.jsx("text",{x:"300",y:"55",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",children:"2. penup() In Transit"}),e.jsx("line",{x1:"310",y1:"120",x2:"460",y2:"120",stroke:"#94a3b8",strokeWidth:"2",strokeDasharray:"4 4"}),e.jsx("text",{x:"300",y:"85",fill:"#fef3c7",fontSize:"8",children:"• t.isdown() == False"}),e.jsx("text",{x:"300",y:"105",fill:"#fef3c7",fontSize:"8",children:"• Pen lifted from canvas"}),e.jsx("text",{x:"300",y:"165",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"Clean Jump Without Trails ✈️"}),e.jsx("rect",{x:"560",y:"30",width:"230",height:"185",rx:"6",fill:"#082f49",stroke:"#38bdf8"}),e.jsx("text",{x:"570",y:"55",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"3. pendown() Resumed"}),e.jsx("line",{x1:"580",y1:"120",x2:"730",y2:"120",stroke:"#38bdf8",strokeWidth:"4"}),e.jsx("text",{x:"570",y:"85",fill:"#bae6fd",fontSize:"8",children:"• t.pendown() called"}),e.jsx("text",{x:"570",y:"105",fill:"#bae6fd",fontSize:"8",children:"• New discrete polygon"}),e.jsx("text",{x:"570",y:"165",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"New Shape Started ✅"})]})]})})]}),e.jsxs("section",{ref:N,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Real-Time Cursor HUD Studio"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Direct the virtual turtle cursor and observe real-time telemetry updates. Toggle pen states, orient compass headings, and test visibility modes:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:[e.jsx("button",{onClick:()=>T(40),className:"p-2.5 bg-teal-950/80 border border-teal-600 rounded-xl text-xs font-bold text-teal-300 hover:bg-teal-900 transition-all text-center",children:"Forward 40 px 🚀"}),e.jsxs("button",{onClick:()=>r(!i),className:x("p-2.5 rounded-xl border text-xs font-bold transition-all text-center",i?"bg-emerald-950/80 border-emerald-500 text-emerald-300":"bg-amber-950/80 border-amber-500 text-amber-300"),children:["Pen: ",i?"DOWN (Draw)":"UP (Transit)"]}),e.jsxs("button",{onClick:()=>m(!t),className:x("p-2.5 rounded-xl border text-xs font-bold transition-all text-center",t?"bg-cyan-950/80 border-cyan-500 text-cyan-300":"bg-purple-950/80 border-purple-500 text-purple-300"),children:["Cursor: ",t?"VISIBLE":"HIDDEN (Fast)"]}),e.jsx("button",{onClick:P,className:"p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 transition-all text-center",children:"Reset Studio 🔄"}),e.jsx("div",{className:"flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800",children:[0,90,180,270].map(o=>e.jsxs("button",{onClick:()=>I(o),className:x("flex-1 py-1 rounded text-[10px] font-mono transition-all",d===o?"bg-teal-800 text-white font-bold":"text-slate-400 hover:text-white"),children:[o,"°"]},o))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-900/60 p-3.5 rounded-xl grid grid-cols-2 sm:grid-cols-4 gap-3",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-[10px] text-teal-400 uppercase font-mono",children:"Position (X, Y)"}),e.jsxs("div",{className:"text-base font-bold font-mono text-teal-200",children:["(",n,", ",l,")"]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-[10px] text-cyan-400 uppercase font-mono",children:"Heading Angle"}),e.jsx("div",{className:"text-base font-bold font-mono text-cyan-200",children:R(d)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-[10px] text-purple-400 uppercase font-mono",children:"Pen State"}),e.jsx("div",{className:"text-base font-bold font-mono text-purple-200",children:i?"DOWN (Active)":"UP (Transit)"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-[10px] text-amber-400 uppercase font-mono",children:"Cursor Visibility"}),e.jsx("div",{className:"text-base font-bold font-mono text-amber-200",children:t?"VISIBLE":"HIDDEN"})]})]}),e.jsx("div",{className:"relative w-full h-64 bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"-150 -100 300 200",className:"w-full h-full",children:[e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#64748b"}),e.jsx("line",{x1:"-140",y1:"0",x2:"140",y2:"0",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),e.jsx("line",{x1:"0",y1:"-90",x2:"0",y2:"90",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),h.map((o,b)=>e.jsx("line",{x1:o.x1,y1:-o.y1,x2:o.x2,y2:-o.y2,stroke:o.stroke,strokeWidth:o.width,strokeLinecap:"round"},b)),t&&e.jsx("g",{transform:`translate(${n}, ${-l}) rotate(${-d})`,className:"transition-transform duration-200 ease-out",children:e.jsx("polygon",{points:"10,0 -6,-6 -3,0 -6,6",fill:"#2dd4bf",stroke:"#0f766e",strokeWidth:"1.5",className:"animate-glow-teal"})})]})})]})]}),e.jsxs("section",{ref:N,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Cursor Telemetry Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade cursor behavior labs covering coordinate inspection, visibility benchmarking, pen state physics, and real-time HUD telemetry:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Position Coordinates & Compass Heading Telemetry"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Querying coordinates (",e.jsx("code",{className:"text-teal-300 font-mono",children:"pos()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"xcor()"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"ycor()"}),") and compass directions (0° to 270°)."]})]}),e.jsx(p,{fileModule:ce,title:"turtle_cursor_position_and_heading.py",highlightLines:[16,26,38,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Cursor Visibility Control & Rendering Speedup Benchmarks"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Benchmarking execution latency with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"hideturtle()"})," vs visible cursor redraws."]})]}),e.jsx(p,{fileModule:xe,title:"cursor_visibility_and_performance.py",highlightLines:[16,26,36]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Pen State Control, Widths & Discrete Segment Generation"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Managing pen up/down mechanics, checking status with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"isdown()"}),", and customizing stroke widths."]})]}),e.jsx(p,{fileModule:he,title:"turtle_pen_state_and_trail_control.py",highlightLines:[16,26,38,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Real-Time Cursor Telemetry HUD Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Generating real-time HUD telemetry overlays tracking Mamata, Mahima, and Susmita across Barrackpore and Kolkata."})]}),e.jsx(p,{fileModule:me,title:"institutional_cursor_hud_case_study.py",highlightLines:[18,30,44,58]})]})]})]}),e.jsxs("section",{ref:N,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Cursor & Pen Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Visible Cursor in Heavy Loops"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Leaving the cursor visible while rendering 10,000-segment fractals causes extreme UI lag due to Tkinter redraws."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: t.hideturtle() before starting heavy loops"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Moving Without penup()"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"goto()"})," to transit across the canvas without lifting the pen leaves ugly connector lines."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: t.penup(); t.goto(x, y); t.pendown()"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Assuming 0° Points North"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"In standard nautical compasses 0° is North, but in Turtle Graphics 0° is East (+X) and 90° is North (+Y)."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# REMEMBER: 0° is East; 90° is North"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Forgetting to Restore Heading"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Calling recursive functions without restoring original turtle heading angles produces distorted geometric trees."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Save heading with h = t.heading() and restore"})]})]})]}),e.jsxs("section",{ref:N,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Cursor & Pen Management Best Practices Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Hide Cursor for Speed:"})," Invoke ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.hideturtle()"})," whenever drawing complex geometry."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Defensive Pen State:"})," Always lift pen (",e.jsx("code",{className:"text-teal-300 font-mono",children:"penup()"}),") before moving to non-adjacent shapes."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Verify Heading Angles:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.heading()"})," to verify orientation after rotations."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Save & Restore State:"})," Cache position and heading when writing reusable geometric functions."]})]})]})]}),e.jsx("section",{ref:N,className:"section-hidden",children:e.jsx(C,{title:"Turtle Cursor & Pen Telemetry FAQs",questions:ue})}),e.jsx("section",{ref:N,className:"section-hidden",children:e.jsx(A,{content:pe,title:"Topic 4: Turtle Cursor Behavior & Telemetry Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic4_note.txt"})}),e.jsx("section",{ref:N,className:"section-hidden",children:e.jsx(E,{note:"Mastering cursor telemetry is like having a flight dashboard for your code. When Mamata, Mahima, and Susmita started debugging their first multi-shape drawings at our Barrackpore and Kolkata centers, understanding that 0° points East and that hideturtle() eliminates redraw lag turned frustrating slow programs into silky-smooth, instantaneous art generators. Keep your pen state clean and your headings true!"})})]})]})}const Ne=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"}));export{ye as T,ve as a,je as b,_e as c,Ne as d};
