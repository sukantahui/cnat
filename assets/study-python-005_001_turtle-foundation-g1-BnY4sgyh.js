import{b as a,j as e,a9 as f}from"./vendor-react-core-ChRuzK86.js";import{a as v}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as k,P as A,T as _}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const C=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 5: Movement fundamentals: forward(), backward(), distance control and precision\r
# File: linear_motion_and_step_precision.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating forward/backward linear motion, aliases,\r
#              and sub-pixel float step precision.\r
"""\r
\r
from dataclasses import dataclass\r
import math\r
\r
@dataclass\r
class LinearMotionSimulator:\r
    x: float = 0.0\r
    y: float = 0.0\r
    heading_deg: float = 0.0\r
\r
    def forward(self, distance: float) -> tuple[float, float]:\r
        rad = math.radians(self.heading_deg)\r
        self.x = round(self.x + distance * math.cos(rad), 4)\r
        self.y = round(self.y + distance * math.sin(rad), 4)\r
        return (self.x, self.y)\r
\r
    def backward(self, distance: float) -> tuple[float, float]:\r
        # Backward is mathematically equivalent to forward(-distance)\r
        return self.forward(-distance)\r
\r
    def fd(self, distance: float) -> tuple[float, float]:\r
        return self.forward(distance)\r
\r
    def bk(self, distance: float) -> tuple[float, float]:\r
        return self.backward(distance)\r
\r
def test_linear_motion():\r
    print("   [...] Testing Forward/Backward Precision & Aliases...")\r
    sim = LinearMotionSimulator(heading_deg=0.0) # Facing East\r
\r
    # 1. Forward 120.5 units\r
    sim.forward(120.5)\r
    assert sim.x == 120.5 and sim.y == 0.0\r
    print(f"   [PASS] 1. forward(120.5) -> Position: ({sim.x}, {sim.y})")\r
\r
    # 2. Backward 20.5 units (leaves heading unchanged)\r
    sim.backward(20.5)\r
    assert sim.x == 100.0 and sim.y == 0.0\r
    assert sim.heading_deg == 0.0\r
    print(f"   [PASS] 2. backward(20.5) -> Position: ({sim.x}, {sim.y}) (Heading preserved at {sim.heading_deg} deg)")\r
\r
    # 3. Test fd() and bk() aliases\r
    sim.fd(50.0)\r
    assert sim.x == 150.0\r
    sim.bk(50.0)\r
    assert sim.x == 100.0\r
    print(f"   [PASS] 3. Aliases fd() and bk() verified with float precision")\r
\r
def main():\r
    print("=" * 75)\r
    print("[LINEAR MOTION] forward() & backward() Step Precision & Aliases")\r
    print("=" * 75)\r
\r
    test_linear_motion()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] forward() and backward() compute continuous vector displacements")\r
    print("           while preserving heading orientation during reverse motion.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,D=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 5: Movement fundamentals: forward(), backward(), distance control and precision\r
# File: relative_vs_absolute_displacement.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Comparing relative step advances with absolute coordinate jumps.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class DisplacementComparator:\r
    current_x: float = 0.0\r
    current_y: float = 0.0\r
\r
    def relative_forward_east(self, distance: float):\r
        """Relative advance along East vector."""\r
        self.current_x += distance\r
\r
    def absolute_goto(self, target_x: float, target_y: float):\r
        """Absolute repositioning."""\r
        self.current_x = target_x\r
        self.current_y = target_y\r
\r
def test_relative_vs_absolute():\r
    print("   [...] Testing Relative Motion vs Absolute Positioning...")\r
    comp = DisplacementComparator()\r
\r
    # 1. Relative Forward Steps\r
    comp.relative_forward_east(50.0)\r
    comp.relative_forward_east(50.0)\r
    assert comp.current_x == 100.0 and comp.current_y == 0.0\r
    print(f"   [PASS] 1. Two relative forward(50) steps -> Position: ({comp.current_x}, {comp.current_y})")\r
\r
    # 2. Absolute Jump\r
    comp.absolute_goto(-150.0, 200.0)\r
    assert comp.current_x == -150.0 and comp.current_y == 200.0\r
    print(f"   [PASS] 2. Absolute goto(-150, 200) -> Position: ({comp.current_x}, {comp.current_y})")\r
\r
def main():\r
    print("=" * 75)\r
    print("[DISPLACEMENT COMPARISON] Relative Vector Steps vs Absolute Coordinates")\r
    print("=" * 75)\r
\r
    test_relative_vs_absolute()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Use relative forward/backward for algorithmic procedural shapes,")\r
    print("           and absolute goto() for canvas layout waypoint navigation.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,O=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 5: Movement fundamentals: forward(), backward(), distance control and precision\r
# File: motion_trajectory_and_distance_auditor.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Tracking cumulative linear path distance and odometer telemetry.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class OdometerTracker:\r
    total_distance_traveled: float = 0.0\r
    steps_count: int = 0\r
\r
    def record_step(self, distance: float):\r
        self.total_distance_traveled += abs(distance)\r
        self.steps_count += 1\r
\r
def test_odometer_tracking():\r
    print("   [...] Testing Odometer Path Distance Accumulator...")\r
    odometer = OdometerTracker()\r
\r
    # Move forward 100, backward 50, forward 80\r
    odometer.record_step(100.0)\r
    odometer.record_step(-50.0) # Backward 50 contributes +50 to total distance\r
    odometer.record_step(80.0)\r
\r
    assert odometer.steps_count == 3\r
    assert odometer.total_distance_traveled == 230.0\r
    print(f"   [PASS] 1. Recorded {odometer.steps_count} steps -> Cumulative Odometer: {odometer.total_distance_traveled} units")\r
\r
def main():\r
    print("=" * 75)\r
    print("[ODOMETER TELEMETRY] Cumulative Linear Distance Traveled Tracking")\r
    print("=" * 75)\r
\r
    test_odometer_tracking()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Accumulating absolute step lengths provides exact vehicle")\r
    print("           odometer metrics for robotics and physics simulations.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 5: Movement fundamentals: forward(), backward(), distance control and precision\r
# File: institutional_linear_robotics_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Robotic dispatch shuttle simulation delivering assignments\r
#              between student labs across Barrackpore and Kolkata.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CampusDispatchShuttle:\r
    shuttle_name: str\r
    current_station: str\r
    odometer_km: float = 0.0\r
\r
    def dispatch_forward(self, destination: str, distance_km: float) -> str:\r
        self.odometer_km += distance_km\r
        self.current_station = destination\r
        return f"[SHUTTLE DISPATCH] '{self.shuttle_name}' moved {distance_km} km forward to {destination}. Total Odometer: {self.odometer_km} km"\r
\r
    def return_backward(self, origin: str, distance_km: float) -> str:\r
        self.odometer_km += distance_km\r
        self.current_station = origin\r
        return f"[SHUTTLE RETURN] '{self.shuttle_name}' reversed {distance_km} km backward to {origin}. Total Odometer: {self.odometer_km} km"\r
\r
def test_linear_robotics_shuttle():\r
    print("   [...] Running Institutional Campus Shuttle Dispatch Test...")\r
    shuttle = CampusDispatchShuttle("Barrackpore-Kolkata Express", "Barrackpore Central Hub")\r
\r
    # 1. Forward to Kolkata (25 km)\r
    log1 = shuttle.dispatch_forward("Kolkata Tech Hub (Mahima)", 25.0)\r
    print(f"   [PASS] 1. {log1}")\r
    assert shuttle.current_station == "Kolkata Tech Hub (Mahima)"\r
    assert shuttle.odometer_km == 25.0\r
\r
    # 2. Reverse return to Barrackpore (25 km)\r
    log2 = shuttle.return_backward("Barrackpore Central Hub (Mamata)", 25.0)\r
    print(f"   [PASS] 2. {log2}")\r
    assert shuttle.current_station == "Barrackpore Central Hub (Mamata)"\r
    assert shuttle.odometer_km == 50.0\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Autonomous Campus Dispatch Shuttle Simulation")\r
    print("=" * 80)\r
\r
    test_linear_robotics_shuttle()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Linear forward and backward displacement accurately models")\r
    print("           real-world industrial automated guided vehicles (AGVs).")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,M=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
  PYTHON PROGRAMMING • SEGMENT 5: TURTLE & CREATIVE GRAPHICS • MODULE 005_001\r
        TOPIC 5: MOVEMENT FUNDAMENTALS (FORWARD, BACKWARD & DISTANCE PRECISION)\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. LINEAR MOTION COMMANDS & ALIASES\r
--------------------------------------------------------------------------------\r
  1. Forward Motion:\r
     - t.forward(distance) or t.fd(distance)\r
     - Moves 'distance' pixels forward along current heading angle theta.\r
     - New X = X + distance * cos(theta)\r
     - New Y = Y + distance * sin(theta)\r
\r
  2. Backward Motion:\r
     - t.backward(distance) or t.bk(distance) or t.back(distance)\r
     - Moves 'distance' pixels backward without altering heading orientation.\r
     - New X = X - distance * cos(theta)\r
     - New Y = Y - distance * sin(theta)\r
\r
--------------------------------------------------------------------------------\r
2. RELATIVE VS ABSOLUTE DISPLACEMENT\r
--------------------------------------------------------------------------------\r
  - Relative: t.forward(100) → Depends on where the turtle is currently facing.\r
  - Absolute: t.goto(100, 50) → Moves directly to (100, 50) regardless of heading.\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 5: MOVEMENT FUNDAMENTALS\r
================================================================================\r
`,V=[{question:"What is the mathematical equation governing 'forward(distance)' in Turtle Graphics?",shortAnswer:"The new coordinates are computed as: new_x = x + distance * cos(rad(heading)) and new_y = y + distance * sin(rad(heading)).",explanation:"Trigonometric displacement formula of turtle linear motion.",hint:"new_x = x + d * cos(theta), new_y = y + d * sin(theta).",level:"basic",codeExample:"# forward(d) translates (x, y) along current heading vector"},{question:"What are the aliases for 'forward()' and 'backward()' in Python Turtle?",shortAnswer:"'t.fd()' is the alias for 'forward()'; 't.bk()' and 't.back()' are the aliases for 'backward()'.",explanation:"Shorthand aliases in the turtle API.",hint:"fd() for forward; bk() or back() for backward.",level:"basic",codeExample:`t.fd(100) # forward(100)
t.bk(50)  # backward(50)`},{question:"Does calling 't.backward(50)' change the turtle cursor's heading angle?",shortAnswer:"No; 'backward()' moves the turtle in reverse opposite to its current heading without changing its orientation angle.",explanation:"Orientation preservation during backward motion.",hint:"No, heading remains identical; only position moves backward.",level:"basic",codeExample:`h1 = t.heading()
t.backward(100)
assert t.heading() == h1 # True`},{question:"Can distance arguments in 'forward()' and 'backward()' be negative numbers?",shortAnswer:"Yes; passing a negative distance to 'forward(-100)' is mathematically identical to calling 'backward(100)', and 'backward(-100)' is identical to 'forward(100)'.",explanation:"Signed scalar distance handling.",hint:"Yes, negative forward moves backward, and negative backward moves forward.",level:"basic",codeExample:"t.forward(-50) # Moves 50 units in reverse"},{question:"Can distance arguments in 'forward()' and 'backward()' be floating-point numbers?",shortAnswer:"Yes; Turtle Graphics supports precise sub-pixel floating-point distances (e.g. 't.forward(12.345)'), maintaining continuous float coordinate vectors internally.",explanation:"Sub-pixel floating-point precision in Turtle.",hint:"Yes, float distances like 12.5 or 0.75 are fully supported.",level:"basic",codeExample:"t.forward(12.345) # Precise float displacement"},{question:"What is the fundamental difference between relative motion ('forward()') and absolute positioning ('goto()')?",shortAnswer:"Relative motion ('forward(d)') advances 'd' units along the current heading angle starting from current position; absolute positioning ('goto(x, y)') jumps directly to target coordinates (x, y) regardless of orientation.",explanation:"Relative vector movement vs absolute Cartesian coordinate positioning.",hint:"forward() moves along current heading; goto() moves to specific (x, y) coordinates.",level:"basic",codeExample:`t.forward(100)  # Relative to current angle
t.goto(100, 50) # Absolute coordinate`},{question:"How do you calculate the cumulative path distance traveled by a turtle across multiple movements?",shortAnswer:"By maintaining a running total sum of the absolute distance of every 'forward()' and 'backward()' step, or tracking coordinate displacements via 't.distance(prev_pos)'.",explanation:"Odometer path accumulation algorithm.",hint:"Sum the absolute value of each step distance.",level:"moderate",codeExample:"total_distance += abs(step_dist)"},{question:"If a turtle at (0, 0) facing 90° (North) executes 't.forward(100)', what are its new coordinates?",shortAnswer:"(0.0, 100.0) (X remains 0, Y increases by 100 along the North axis).",explanation:"Coordinate displacement along the positive Y axis.",hint:"Facing 90° North: X is 0, Y is +100.",level:"basic",codeExample:`t.setheading(90)
t.forward(100)
assert t.pos() == (0.0, 100.0)`},{question:"If a turtle at (0, 0) facing 180° (West) executes 't.forward(150)', what are its new coordinates?",shortAnswer:"(-150.0, 0.0) (X decreases by 150 along the negative X axis, Y remains 0).",explanation:"Coordinate displacement along the negative X axis.",hint:"Facing 180° West: X is -150, Y is 0.",level:"basic",codeExample:`t.setheading(180)
t.forward(150)
assert t.pos() == (-150.0, 0.0)`},{question:"What is floating-point drift in turtle geometry and how do you prevent it?",shortAnswer:"Floating-point drift occurs when repeated trigonometric calculations ('cos', 'sin') accumulate infinitesimal rounding errors (e.g. 0.0000000000000001); use 'round(val, 2)' or 'math.isclose()' when asserting coordinates.",explanation:"IEEE 754 floating-point rounding imprecision in geometric steps.",hint:"Accumulated float rounding errors; use math.isclose() or round().",level:"moderate",codeExample:`import math
assert math.isclose(t.xcor(), 0.0, abs_tol=1e-5)`},{question:"How do you draw a straight line of length 200, reverse to the midpoint, and draw a perpendicular tick mark?",shortAnswer:"'t.forward(200); t.backward(100); t.left(90); t.forward(20); t.backward(40)'",explanation:"Combining forward and backward steps for tick marks and axis drawing.",hint:"forward(200) → backward(100) to midpoint → turn 90° → forward/backward for tick.",level:"moderate",codeExample:"t.fd(200); t.bk(100); t.lt(90); t.fd(20); t.bk(40)"},{question:"What happens if you call 't.forward(0)'?",shortAnswer:"The turtle does not move and remains at its current position, but if the pen is down with a non-zero pensize, it may place a tiny single-pixel dot on the canvas.",explanation:"Zero-length step behavior.",hint:"No displacement occurs; stays in place.",level:"basic",codeExample:"t.forward(0) # Position unchanged"},{question:"How do you simulate stepping motion with constant velocity in an animation loop?",shortAnswer:"By moving in small incremental steps (e.g. 't.forward(2)') inside a loop with 'time.sleep()' or 'screen.ontimer()'.",explanation:"Incremental stepping for smooth visual animation.",hint:"Small forward() increments inside a timed loop.",level:"basic",codeExample:"for _ in range(100): t.forward(2)"},{question:"What is the effect of 't.forward(100)' when the pen is lifted with 't.penup()'?",shortAnswer:"The turtle translates 100 units forward along its heading, updating its '(x, y)' position, but leaves zero ink or lines on the canvas.",explanation:"Translational motion during penup state.",hint:"Position updates by 100 units, but no line is drawn.",level:"basic",codeExample:"t.penup(); t.forward(100) # Silent transit"},{question:"If a turtle is at (50, 50) and calls 't.backward(50)' while facing 0° (East), what is its new position?",shortAnswer:"(0.0, 50.0) (X decreases by 50 to 0.0, Y remains unchanged at 50.0).",explanation:"Backward displacement calculation.",hint:"Facing East: backward(50) subtracts 50 from X.",level:"basic",codeExample:"# (50, 50) - 50 East = (0.0, 50.0)"},{question:"How do robotic CNC machines and 3D printers map onto Turtle 'forward()' commands?",shortAnswer:"CNC machines interpret linear G-code commands ('G1 X... Y... F...') which translate stepper motor revolutions into linear displacement vectors identical to 't.forward(distance)'.",explanation:"Real-world industrial kinematics of linear stepper motors.",hint:"Linear stepper motor displacement is conceptually identical to turtle forward().",level:"moderate",codeExample:"# G-Code: G1 X100 is conceptually identical to t.forward(100)"},{question:"How do you reverse a turtle's movement direction so that 'forward()' moves backward?",shortAnswer:"By turning 180 degrees using 't.left(180)' or 't.right(180)'.",explanation:"Inverting heading direction.",hint:"Turn 180 degrees using t.left(180) or t.right(180).",level:"basic",codeExample:"t.left(180) # Reverses direction 180 degrees"},{question:"Why is 'backward()' preferred over turning 180° and moving forward in certain drawings?",shortAnswer:"'backward()' preserves the turtle's original orientation heading, which is essential when drawing bilateral tick marks, tree branches, or return journeys without needing to re-orient the turtle.",explanation:"Preserving heading state during return displacements.",hint:"Avoids having to turn 180° and turn back, preserving orientation.",level:"basic",codeExample:"t.fd(100); t.bk(100) # Leaves heading unchanged"},{question:"How do you calculate the step size needed to divide a distance $D$ into $N$ equal segments?",shortAnswer:"step_size = D / N; then iterate 'for _ in range(N): t.forward(step_size)'.",explanation:"Segment division algorithm.",hint:"step_size = total_distance / number_of_segments.",level:"basic",codeExample:`step = 200 / 10
for _ in range(10): t.fd(step)`},{question:"What is the ultimate golden rule of Turtle Movement Fundamentals?",shortAnswer:"Always remember that `forward()` and `backward()` operate relative to the current heading vector ($Delta x = d cdot cos	heta, Delta y = d cdot sin	heta$), use `backward()` to preserve orientation during return paths, and track total displacement with mathematical precision.",explanation:"The complete standard for linear motion in Turtle Graphics.",hint:"Relative heading vectors + backward preserves orientation + distance precision.",level:"basic",codeExample:"# Enterprise Linear Motion Standard"}];function U(){const l=a.useRef([]),[o,p]=a.useState("vectorDisplacement"),[g,x]=a.useState(0),[n,y]=a.useState(0),[u,t]=a.useState(0),[c,m]=a.useState(0),[P,w]=a.useState([]),[S,T]=a.useState([]),j=(s,i=!0)=>{const b=i?s:-s,N=u*Math.PI/180,I=Math.round((g+b*Math.cos(N))*10)/10,R=Math.round((n+b*Math.sin(N))*10)/10;T(E=>[...E,{x1:g,y1:n,x2:I,y2:R,stroke:i?"#2dd4bf":"#f59e0b"}]),m(E=>E+Math.abs(s)),w(E=>[`[${i?"FORWARD":"BACKWARD"}] ${s} px → New Pos: (${I}, ${R})`,...E.slice(0,4)]),x(I),y(R)},h=s=>{t(i=>(i+s)%360),w(i=>[`[TURN] ${s}° → New Heading: ${(u+s)%360}°`,...i.slice(0,4)])},r=()=>{x(0),y(0),t(0),m(0),w([]),T([])};a.useEffect(()=>{const s=new IntersectionObserver(i=>{i.forEach(b=>{b.isIntersecting&&b.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return l.current.forEach(i=>{i&&s.observe(i)}),()=>s.disconnect()},[]);const d=s=>{s&&!l.current.includes(s)&&l.current.push(s)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:d,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 5 • Module 005_001"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 5"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Python Turtle & Creative Graphics Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Movement Fundamentals: ",e.jsx("span",{className:"text-teal-400",children:"forward(), backward() & Precision"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master linear displacement and directional kinematics in Python Turtle: executing forward motion with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"forward()"})," / ",e.jsx("code",{className:"text-teal-300 font-mono",children:"fd()"}),", executing reverse linear translation with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"backward()"})," / ",e.jsx("code",{className:"text-teal-300 font-mono",children:"bk()"})," while preserving heading orientation, sub-pixel floating point step precision, comparing relative vector advances with absolute ",e.jsx("code",{className:"text-teal-300 font-mono",children:"goto()"})," coordinates, and tracking cumulative odometer path metrics."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"➡️ forward() / fd() Motion"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⬅️ backward() / bk() Reversal"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🎯 Sub-Pixel Float Precision"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏎️ Cumulative Path Odometer"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. Linear Motion Vector Kinematics"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Linear translation in Turtle Graphics computes continuous trigonometric coordinate displacements along the active heading vector:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ forward(d) / fd()"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Δx = d·cosθ, Δy = d·sinθ"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Translates distance $d$ forward along the current heading angle $\\theta$."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ backward(d) / bk()"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Preserves Orientation"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Moves in reverse without changing the turtle's orientation heading angle."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Float Precision"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Sub-pixel Steps"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Supports precise floating-point step sizes (e.g. ",e.jsx("code",{className:"text-purple-300 font-mono",children:"12.345 px"}),") for micro-machining curves."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Path Odometer"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"Σ |step_distance|"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Accumulates total linear trajectory distance for robotic kinematics and physical odometry."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Orientation Preservation During backward()"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Calling ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.backward(100)"})," does ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"NOT"})," rotate the turtle! The turtle remains facing its original direction, making backward motion ideal for drawing symmetrical bilateral tick marks and tree branches."]})]})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Vector Kinematics & Motion Comparison"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>p("vectorDisplacement"),className:f("px-3 py-1.5 rounded-lg transition-all",o==="vectorDisplacement"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Forward vs Backward Vectors"}),e.jsx("button",{onClick:()=>p("relativeVsAbsolute"),className:f("px-3 py-1.5 rounded-lg transition-all",o==="relativeVsAbsolute"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Relative vs Absolute Motion"}),e.jsx("button",{onClick:()=>p("subPixelPrecision"),className:f("px-3 py-1.5 rounded-lg transition-all",o==="subPixelPrecision"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Sub-Pixel Precision & Drift"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining linear vector trigonometry, displacement equations, and sub-pixel floating-point steps:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:o==="vectorDisplacement"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"FORWARD VS BACKWARD LINEAR VECTOR DISPLACEMENT"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"35",width:"370",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"1. t.forward(120) / t.fd(120)"}),e.jsx("circle",{cx:"80",cy:"120",r:"5",fill:"#ffffff"}),e.jsx("text",{x:"60",y:"140",fill:"#bae6fd",fontSize:"8",children:"(x, y)"}),e.jsx("line",{x1:"80",y1:"120",x2:"260",y2:"120",stroke:"#2dd4bf",strokeWidth:"4",markerEnd:"url(#arrow)"}),e.jsx("polygon",{points:"275,120 260,114 260,126",fill:"#2dd4bf"}),e.jsx("text",{x:"280",y:"123",fill:"#5eead4",fontSize:"8",fontWeight:"bold",children:"(x+120, y)"}),e.jsx("text",{x:"35",y:"170",fill:"#ccfbf1",fontSize:"8",children:"• Moves along heading angle $\\theta$"}),e.jsx("text",{x:"35",y:"190",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Heading: 0° East (Preserved) ✅"}),e.jsx("rect",{x:"425",y:"35",width:"370",height:"180",rx:"6",fill:"#451a03",stroke:"#f59e0b"}),e.jsx("text",{x:"435",y:"60",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",children:"2. t.backward(80) / t.bk(80)"}),e.jsx("line",{x1:"680",y1:"120",x2:"520",y2:"120",stroke:"#f59e0b",strokeWidth:"4"}),e.jsx("circle",{cx:"680",cy:"120",r:"5",fill:"#ffffff"}),e.jsx("text",{x:"660",y:"140",fill:"#fef3c7",fontSize:"8",children:"(x, y)"}),e.jsx("polygon",{points:"695,120 680,114 680,126",fill:"#2dd4bf"}),e.jsx("text",{x:"440",y:"123",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"(x-80, y)"}),e.jsx("text",{x:"435",y:"170",fill:"#fef3c7",fontSize:"8",children:"• Translates in reverse opposite heading"}),e.jsx("text",{x:"435",y:"190",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Heading remains pointing East (0°) ✅"})]})]}):o==="relativeVsAbsolute"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"RELATIVE PROCEDURAL STEPS VS ABSOLUTE CARTESIAN POSITIONING"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"30",y:"30",width:"370",height:"185",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"40",y:"55",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Relative Motion: forward() & backward()"}),e.jsx("text",{x:"40",y:"85",fill:"#bae6fd",fontSize:"8",children:"• Depends on current turtle position and orientation"}),e.jsx("text",{x:"40",y:"105",fill:"#bae6fd",fontSize:"8",children:"• Ideal for drawing regular polygons (squares, stars)"}),e.jsx("text",{x:"40",y:"125",fill:"#bae6fd",fontSize:"8",children:"• Easily modularized into reusable functions"}),e.jsxs("pre",{className:"text-[10px] font-mono text-cyan-300 mt-4 p-2 bg-slate-950 rounded",children:["for _ in range(4):",`
`,"    ","t.forward(100)",`
`,"    ","t.left(90)"]}),e.jsx("rect",{x:"420",y:"30",width:"370",height:"185",rx:"6",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("text",{x:"430",y:"55",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"Absolute Motion: goto(x, y)"}),e.jsx("text",{x:"430",y:"85",fill:"#d8b4fe",fontSize:"8",children:"• Jumps to exact coordinates regardless of heading"}),e.jsx("text",{x:"430",y:"105",fill:"#d8b4fe",fontSize:"8",children:"• Ideal for screen layout, UI boxes & waypoint maps"}),e.jsx("text",{x:"430",y:"125",fill:"#d8b4fe",fontSize:"8",children:"• Does not alter turtle orientation angle"}),e.jsxs("pre",{className:"text-[10px] font-mono text-purple-300 mt-4 p-2 bg-slate-950 rounded",children:["t.penup()",`
`,"t.goto(150, 100) # Barrackpore",`
`,"t.pendown()"]})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"SUB-PIXEL FLOATING POINT STEP PRECISION & DRIFT MITIGATION"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"30",y:"30",width:"760",height:"80",rx:"6",fill:"#2e1065",stroke:"#c084fc"}),e.jsx("text",{x:"45",y:"55",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"Trigonometric Displacement Formula in CPython Turtle"}),e.jsx("text",{x:"45",y:"80",fill:"#d8b4fe",fontSize:"10",fontFamily:"monospace",children:"x_new = x_old + distance * cos(radians(theta)) | y_new = y_old + distance * sin(radians(theta))"}),e.jsx("rect",{x:"30",y:"125",width:"760",height:"95",rx:"6",fill:"#0f172a",stroke:"#38bdf8"}),e.jsx("text",{x:"45",y:"150",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",children:"Handling Floating-Point Precision:"}),e.jsx("text",{x:"45",y:"172",fill:"#bae6fd",fontSize:"8",children:"• Turtle stores position as floating point numbers (e.g. 100.00000000000003)."}),e.jsxs("text",{x:"45",y:"190",fill:"#86efac",fontSize:"8",children:["• When writing test assertions, always use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"math.isclose(a, b, abs_tol=1e-3)"})," or ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"round(pos, 2)"}),"! ✅"]})]})]})})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Linear Movement & Odometer Studio"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Execute precise forward and backward translational steps. Observe how backward motion preserves orientation heading and how the cumulative odometer tracks total distance traveled:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:[e.jsx("button",{onClick:()=>j(50,!0),className:"p-2.5 bg-teal-950/80 border border-teal-600 rounded-xl text-xs font-bold text-teal-300 hover:bg-teal-900 transition-all text-center",children:"Forward 50 px ⏩"}),e.jsx("button",{onClick:()=>j(30,!1),className:"p-2.5 bg-amber-950/80 border border-amber-600 rounded-xl text-xs font-bold text-amber-300 hover:bg-amber-900 transition-all text-center",children:"Backward 30 px ⏪"}),e.jsx("button",{onClick:()=>h(90),className:"p-2.5 bg-cyan-950/80 border border-cyan-600 rounded-xl text-xs font-bold text-cyan-300 hover:bg-cyan-900 transition-all text-center",children:"Turn Left 90° ↺"}),e.jsx("button",{onClick:()=>h(-90),className:"p-2.5 bg-purple-950/80 border border-purple-600 rounded-xl text-xs font-bold text-purple-300 hover:bg-purple-900 transition-all text-center",children:"Turn Right 90° ↻"}),e.jsx("button",{onClick:r,className:"p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 transition-all text-center",children:"Reset Canvas 🔄"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-teal-900/50 text-center",children:[e.jsx("div",{className:"text-[10px] text-teal-400 uppercase font-mono",children:"Current Coordinates"}),e.jsxs("div",{className:"text-lg font-bold font-mono text-teal-200",children:["(",g,", ",n,")"]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-cyan-900/50 text-center",children:[e.jsx("div",{className:"text-[10px] text-cyan-400 uppercase font-mono",children:"Heading Orientation"}),e.jsxs("div",{className:"text-lg font-bold font-mono text-cyan-200",children:[u,"°"]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3 rounded-xl border border-amber-900/50 text-center",children:[e.jsx("div",{className:"text-[10px] text-amber-400 uppercase font-mono",children:"Cumulative Odometer"}),e.jsxs("div",{className:"text-lg font-bold font-mono text-amber-200",children:[c," px"]})]})]}),e.jsx("div",{className:"relative w-full h-64 bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"-150 -100 300 200",className:"w-full h-full",children:[e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#64748b"}),e.jsx("line",{x1:"-140",y1:"0",x2:"140",y2:"0",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),e.jsx("line",{x1:"0",y1:"-90",x2:"0",y2:"90",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),S.map((s,i)=>e.jsx("line",{x1:s.x1,y1:-s.y1,x2:s.x2,y2:-s.y2,stroke:s.stroke,strokeWidth:"3",strokeLinecap:"round"},i)),e.jsx("g",{transform:`translate(${g}, ${-n}) rotate(${-u})`,className:"transition-transform duration-200 ease-out",children:e.jsx("polygon",{points:"10,0 -6,-6 -3,0 -6,6",fill:"#2dd4bf",stroke:"#0f766e",strokeWidth:"1.5",className:"animate-glow-teal"})})]})}),P.length>0&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-[10px] text-slate-500 uppercase font-bold mb-1",children:"Recent Motion Dispatch Log:"}),P.map((s,i)=>e.jsx("div",{className:"text-teal-300",children:s},i))]})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Linear Motion Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade linear motion labs covering step precision, relative vs absolute positioning, odometer telemetry, and autonomous shuttle robotics:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Linear Motion, Aliases & Sub-Pixel Float Precision"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Translating forward and backward along heading vectors with continuous float coordinates."})]}),e.jsx(v,{fileModule:C,title:"linear_motion_and_step_precision.py",highlightLines:[16,26,38,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Relative Vector Steps vs Absolute Coordinate Displacement"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Comparing procedural ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"forward()"})," advances with absolute ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"goto()"})," coordinate positioning."]})]}),e.jsx(v,{fileModule:D,title:"relative_vs_absolute_displacement.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Cumulative Linear Path Distance & Odometer Telemetry"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Tracking cumulative path lengths and total distance metrics across multi-step journeys."})]}),e.jsx(v,{fileModule:O,title:"motion_trajectory_and_distance_auditor.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Autonomous Campus Dispatch Shuttle Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Robotic shuttle simulation delivering materials between Barrackpore and Kolkata for Mamata and Mahima."})]}),e.jsx(v,{fileModule:B,title:"institutional_linear_robotics_case_study.py",highlightLines:[16,28,42,54]})]})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Linear Movement Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Assuming backward() Rotates Orientation"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Expecting ",e.jsx("code",{className:"text-rose-400 font-mono",children:"backward(100)"})," to turn the turtle 180°; it translates in reverse while keeping the cursor facing forward."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# REMEMBER: backward() preserves heading angle"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Floating-Point Drift in Loops"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Accumulating fractional trigonometric steps can produce tiny rounding errors (e.g. ",e.jsx("code",{className:"text-rose-400 font-mono",children:"0.0000000000000004"}),") in position assertions."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Use math.isclose(a, b, abs_tol=1e-3)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Negative Distance Confusion"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"forward(-50)"})," moves backward, which can cause subtle logic bugs if sign is not checked."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Keep step distances positive and turn deliberately"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Confusing goto() with forward()"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"goto(100, 0)"})," when you intended to step forward 100 units relative to current rotated angle."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Use forward(d) for relative procedural shapes"})]})]})]}),e.jsxs("section",{ref:d,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Movement Fundamentals Best Practices Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Relative Motion for Polygons:"})," Build modular geometric shapes with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"forward()"})," and angle turns."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Leverage backward() for Symmetry:"})," Draw bilateral branches and return to center without disturbing orientation."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Track Cumulative Odometry:"})," Sum absolute step distances when simulating physics or vehicle kinematics."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Float Distances Freely:"})," Take advantage of sub-pixel floating-point translation for smooth curves."]})]})]})]}),e.jsx("section",{ref:d,className:"section-hidden",children:e.jsx(k,{title:"Linear Movement & Distance Precision FAQs",questions:V})}),e.jsx("section",{ref:d,className:"section-hidden",children:e.jsx(A,{content:M,title:"Topic 5: Movement Fundamentals Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic5_note.txt"})}),e.jsx("section",{ref:d,className:"section-hidden",children:e.jsx(_,{note:"Linear motion is the foundational building block of all computer graphics. When Mamata, Mahima, and Susmita programmed their first autonomous delivery rover simulations at our Barrackpore and Kolkata centers, seeing how backward() preserves orientation while forward() steps along the heading vector laid the mathematical groundwork for autonomous robotics and CNC machining. Enjoy mastering the forward and backward vectors!"})})]})]})}const re=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),z=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 6: Rotation control: left(), right(), setheading(), degrees vs angles\r
# File: relative_rotations_left_and_right.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating relative rotation methods, aliases, and\r
#              exterior angle calculation for polygons.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class TurtleRotationState:\r
    heading_deg: float = 0.0\r
\r
    def left(self, angle: float):\r
        """Turn counter-clockwise."""\r
        self.heading_deg = (self.heading_deg + angle) % 360.0\r
\r
    def right(self, angle: float):\r
        """Turn clockwise."""\r
        self.heading_deg = (self.heading_deg - angle) % 360.0\r
\r
    def lt(self, angle: float):\r
        self.left(angle)\r
\r
    def rt(self, angle: float):\r
        self.right(angle)\r
\r
def calculate_polygon_exterior_angle(sides: int) -> float:\r
    """Computes turn angle required for regular polygon: 360 / N."""\r
    if sides < 3:\r
        raise ValueError("A polygon must have at least 3 sides.")\r
    return 360.0 / sides\r
\r
def test_relative_rotations():\r
    print("   [...] Testing Relative Rotations & Polygon Turning Angles...")\r
    t = TurtleRotationState()\r
\r
    # 1. Turn left 90° (from East to North)\r
    t.left(90.0)\r
    assert t.heading_deg == 90.0\r
    print(f"   [PASS] 1. left(90.0) -> New Heading: {t.heading_deg} deg (North)")\r
\r
    # 2. Turn right 45°\r
    t.right(45.0)\r
    assert t.heading_deg == 45.0\r
    print(f"   [PASS] 2. right(45.0) -> New Heading: {t.heading_deg} deg (North-East)")\r
\r
    # 3. Polygon exterior angles\r
    triangle_angle = calculate_polygon_exterior_angle(3)\r
    square_angle = calculate_polygon_exterior_angle(4)\r
    hexagon_angle = calculate_polygon_exterior_angle(6)\r
\r
    assert triangle_angle == 120.0\r
    assert square_angle == 90.0\r
    assert hexagon_angle == 60.0\r
    print(f"   [PASS] 3. Exterior Angles: Triangle={triangle_angle} deg, Square={square_angle} deg, Hexagon={hexagon_angle} deg")\r
\r
def main():\r
    print("=" * 75)\r
    print("[ROTATION] Relative Turning & Regular Polygon Exterior Angles")\r
    print("=" * 75)\r
\r
    test_relative_rotations()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] The exterior turn angle for any regular N-sided polygon is")\r
    print("           always exactly 360 / N degrees.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,L=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 6: Rotation control: left(), right(), setheading(), degrees vs angles\r
# File: absolute_setheading_and_radians_mode.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating setheading() absolute orientation and radians vs degrees mode.\r
"""\r
\r
from dataclasses import dataclass\r
import math\r
\r
@dataclass\r
class HeadingController:\r
    heading_deg: float = 0.0\r
    is_radians_mode: bool = False\r
\r
    def setheading(self, angle: float):\r
        if self.is_radians_mode:\r
            # Normalize in radians [0, 2*pi)\r
            full_circle = 2.0 * math.pi\r
            self.heading_deg = math.degrees(angle % full_circle)\r
        else:\r
            # Normalize in degrees [0, 360)\r
            self.heading_deg = angle % 360.0\r
\r
    def seth(self, angle: float):\r
        self.setheading(angle)\r
\r
    def switch_to_radians(self):\r
        self.is_radians_mode = True\r
\r
    def switch_to_degrees(self):\r
        self.is_radians_mode = False\r
\r
def test_heading_modes():\r
    print("   [...] Testing Absolute setheading() & Radians Mode...")\r
    ctrl = HeadingController()\r
\r
    # 1. Degrees Mode: Set 180° West\r
    ctrl.setheading(180.0)\r
    assert ctrl.heading_deg == 180.0\r
    print(f"   [PASS] 1. Degrees Mode: setheading(180.0) -> Heading: {ctrl.heading_deg} deg (West)")\r
\r
    # 2. Degrees Mode: Normalize 450° to 90°\r
    ctrl.setheading(450.0)\r
    assert ctrl.heading_deg == 90.0\r
    print(f"   [PASS] 2. Modulo Normalization: setheading(450.0) -> Heading: {ctrl.heading_deg} deg (North)")\r
\r
    # 3. Radians Mode: Set pi/2 (90°)\r
    ctrl.switch_to_radians()\r
    ctrl.setheading(math.pi / 2.0)\r
    assert math.isclose(ctrl.heading_deg, 90.0, abs_tol=1e-4)\r
    print(f"   [PASS] 3. Radians Mode: setheading(pi/2) -> Converted Heading: {ctrl.heading_deg:.1f} deg (North)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[HEADING CONTROL] Absolute setheading() & Radians/Degrees Switching")\r
    print("=" * 75)\r
\r
    test_heading_modes()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] setheading() sets absolute orientation directly, while")\r
    print("           screen.radians() enables trigonometric calculus angles.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,H=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 6: Rotation control: left(), right(), setheading(), degrees vs angles\r
# File: angular_normalization_and_polygon_geometry.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Interior vs exterior polygon angles and star polygon turning geometry.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class PolygonGeometrySpec:\r
    name: str\r
    sides_count: int\r
    interior_angle_deg: float\r
    exterior_turn_angle_deg: float\r
\r
def compute_regular_polygon_spec(name: str, n: int) -> PolygonGeometrySpec:\r
    interior = (n - 2) * 180.0 / n\r
    exterior = 360.0 / n\r
    return PolygonGeometrySpec(name, n, interior, exterior)\r
\r
def compute_star_polygon_turn_angle(points: int, density: int = 2) -> float:\r
    """Computes turning angle for {p/q} star polygon: 360 * density / points."""\r
    return (360.0 * density) / points\r
\r
def test_polygon_geometry():\r
    print("   [...] Testing Interior vs Exterior Polygon Angles & Stars...")\r
    \r
    # 1. Equilateral Triangle (N=3)\r
    tri = compute_regular_polygon_spec("Triangle", 3)\r
    assert tri.interior_angle_deg == 60.0 and tri.exterior_turn_angle_deg == 120.0\r
    print(f"   [PASS] 1. {tri.name}: Interior={tri.interior_angle_deg} deg | Turn (Exterior)={tri.exterior_turn_angle_deg} deg")\r
\r
    # 2. Regular Octagon (N=8)\r
    octa = compute_regular_polygon_spec("Octagon", 8)\r
    assert octa.interior_angle_deg == 135.0 and octa.exterior_turn_angle_deg == 45.0\r
    print(f"   [PASS] 2. {octa.name}: Interior={octa.interior_angle_deg} deg | Turn (Exterior)={octa.exterior_turn_angle_deg} deg")\r
\r
    # 3. 5-Pointed Star (Pentagram {5/2})\r
    star_turn = compute_star_polygon_turn_angle(5, 2)\r
    assert star_turn == 144.0\r
    print(f"   [PASS] 3. 5-Pointed Star: Tip Turn Angle = {star_turn} deg")\r
\r
def main():\r
    print("=" * 75)\r
    print("[POLYGON GEOMETRY] Interior Angles vs Exterior Turning Angles & Stars")\r
    print("=" * 75)\r
\r
    test_polygon_geometry()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Turtles always turn by the EXTERIOR angle (180 - interior)")\r
    print("           to complete a closed polygon traversal.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Q=`"""\r
# Module: 005_001_turtle-foundation\r
# Topic 6: Rotation control: left(), right(), setheading(), degrees vs angles\r
# File: institutional_multi_angle_compass_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Multi-directional campus compass navigator orienting students\r
#              along radial bearings between Barrackpore, Kolkata, and Ichapur.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CampusRadialBearing:\r
    origin_station: str\r
    target_student: str\r
    target_location: str\r
    bearing_deg: float\r
    distance_km: float\r
\r
    def get_compass_quadrant_label(self) -> str:\r
        deg = self.bearing_deg % 360.0\r
        if deg == 0.0:\r
            return "East (+X)"\r
        elif deg == 90.0:\r
            return "North (+Y)"\r
        elif deg == 180.0:\r
            return "West (-X)"\r
        elif deg == 270.0:\r
            return "South (-Y)"\r
        elif 0.0 < deg < 90.0:\r
            return "North-East (Q1)"\r
        elif 90.0 < deg < 180.0:\r
            return "North-West (Q2)"\r
        elif 180.0 < deg < 270.0:\r
            return "South-West (Q3)"\r
        else:\r
            return "South-East (Q4)"\r
\r
def test_compass_navigator():\r
    print("   [...] Running Institutional Campus Radial Compass Navigator Test...")\r
    \r
    # 1. Mamata at Barrackpore -> Kolkata (Bearing: 45.0 deg)\r
    b1 = CampusRadialBearing("Barrackpore Hub", "Mahima", "Kolkata Tech Center", 45.0, 22.5)\r
    assert b1.get_compass_quadrant_label() == "North-East (Q1)"\r
    print(f"   [PASS] 1. Dispatch to {b1.target_student} ({b1.target_location}) at bearing {b1.bearing_deg} deg -> Quadrant: {b1.get_compass_quadrant_label()}")\r
\r
    # 2. Mamata at Barrackpore -> Ichapur (Bearing: 180.0 deg)\r
    b2 = CampusRadialBearing("Barrackpore Hub", "Susmita", "Ichapur Lab", 180.0, 8.0)\r
    assert b2.get_compass_quadrant_label() == "West (-X)"\r
    print(f"   [PASS] 2. Dispatch to {b2.target_student} ({b2.target_location}) at bearing {b2.bearing_deg} deg -> Quadrant: {b2.get_compass_quadrant_label()}")\r
\r
    # 3. Mamata at Barrackpore -> Jadavpur (Bearing: 270.0 deg)\r
    b3 = CampusRadialBearing("Barrackpore Hub", "Debangshu", "Jadavpur Center", 270.0, 32.0)\r
    assert b3.get_compass_quadrant_label() == "South (-Y)"\r
    print(f"   [PASS] 3. Dispatch to {b3.target_student} ({b3.target_location}) at bearing {b3.bearing_deg} deg -> Quadrant: {b3.get_compass_quadrant_label()}")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Campus Radial Compass Navigator")\r
    print("=" * 80)\r
\r
    test_compass_navigator()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Mapping radial bearings with setheading() allows precise")\r
    print("           multi-agent navigation across institutional campus networks.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,q=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
  PYTHON PROGRAMMING • SEGMENT 5: TURTLE & CREATIVE GRAPHICS • MODULE 005_001\r
        TOPIC 6: ROTATION CONTROL (LEFT, RIGHT, SETHEADING, DEGREES VS ANGLES)\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. ROTATION COMMANDS & CONVENTIONS\r
--------------------------------------------------------------------------------\r
  1. Relative Rotations:\r
     - t.left(angle) / t.lt(angle)   → Rotates counter-clockwise by 'angle' degrees\r
     - t.right(angle) / t.rt(angle) → Rotates clockwise by 'angle' degrees\r
\r
  2. Absolute Orientation:\r
     - t.setheading(angle) / t.seth(angle) → Sets orientation directly (0° East, 90° North, 180° West, 270° South)\r
\r
  3. The Regular Polygon Exterior Angle Formula:\r
     - turn_angle = 360° / N\r
       • Equilateral Triangle (N=3): turn_angle = 360 / 3 = 120°\r
       • Square (N=4):               turn_angle = 360 / 4 = 90°\r
       • Pentagon (N=5):             turn_angle = 360 / 5 = 72°\r
       • Hexagon (N=6):              turn_angle = 360 / 6 = 60°\r
       • Octagon (N=8):              turn_angle = 360 / 8 = 45°\r
       • Circle approximation (N=360): turn_angle = 360 / 360 = 1°\r
\r
--------------------------------------------------------------------------------\r
2. ANGLE MODES\r
--------------------------------------------------------------------------------\r
  - screen.degrees() → Default mode (full circle is 360.0 degrees)\r
  - screen.radians() → Changes mode so full circle is 2*pi (6.28318...) radians\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 6: ROTATION CONTROL\r
================================================================================\r
`,W=[{question:"What rotational directions do 't.left(angle)' and 't.right(angle)' represent in Python Turtle?",shortAnswer:"'t.left(angle)' rotates counter-clockwise (increasing the heading angle), while 't.right(angle)' rotates clockwise (decreasing the heading angle).",explanation:"Standard rotation direction conventions in Turtle Graphics.",hint:"left() = counter-clockwise (increasing angle); right() = clockwise (decreasing angle).",level:"basic",codeExample:`t.left(90)  # Counter-clockwise turn
t.right(90) # Clockwise turn`},{question:"What is the Exterior Angle Theorem for drawing regular $N$-sided polygons?",shortAnswer:"To draw a closed regular $N$-sided polygon, the turtle must turn by an exterior angle of $\\theta = 360^\\circ / N$ at each vertex.",explanation:"Total turning theorem for closed simple polygons.",hint:"turn_angle = 360 / N.",level:"basic",codeExample:"# Equilateral Triangle: 360/3 = 120° | Square: 360/4 = 90° | Hexagon: 360/6 = 60°"},{question:"Why must a turtle turn 120° to draw an equilateral triangle whose interior angles are 60°?",shortAnswer:"The turtle turns by the exterior angle ($180^\\circ - 60^\\circ = 120^\\circ$) to change its heading along the next side, completing a total rotation of $360^\\circ$ around the polygon.",explanation:"Interior vs exterior turning angle geometry.",hint:"The turtle turns by the exterior angle: 180° - 60° = 120°.",level:"basic",codeExample:`for _ in range(3):
    t.forward(100)
    t.left(120) # 120° exterior turn creates 60° interior angle`},{question:"What are the shorthand aliases for 'left()', 'right()', and 'setheading()'?",shortAnswer:"'t.lt()' for 'left()', 't.rt()' for 'right()', and 't.seth()' for 'setheading()'.",explanation:"Shorthand aliases in the turtle rotation API.",hint:"lt(), rt(), and seth().",level:"basic",codeExample:`t.lt(45)   # left(45)
t.rt(90)   # right(90)
t.seth(0)  # setheading(0)`},{question:"How does 'setheading(angle)' differ from 'left(angle)' or 'right(angle)'?",shortAnswer:"'setheading(angle)' is an absolute orientation setting (e.g. Setting direction directly to 90° North regardless of previous angle), whereas 'left()' and 'right()' are relative rotational turns added to or subtracted from the current heading.",explanation:"Absolute heading orientation vs relative rotational turning.",hint:"setheading() is absolute direction; left()/right() are relative additions/subtractions.",level:"basic",codeExample:`t.setheading(90) # Absolute North
t.left(30)       # Relative turn to 120°`},{question:"How do you switch the angular unit mode in Python Turtle to radians?",shortAnswer:"Using 'screen.radians()', which sets the full circle angle to $2\\pi$ ($6.28318...$ radians); switch back to degrees using 'screen.degrees()'.",explanation:"Switching between degrees and radians modes.",hint:"screen.radians() for radians mode; screen.degrees() for standard degrees.",level:"moderate",codeExample:`screen.radians()
t.setheading(3.14159 / 2) # Points North (pi/2 radians)`},{question:"What is the exterior turning angle for drawing a regular hexagon ($N=6$)?",shortAnswer:"60 degrees ($360^\\circ / 6 = 60^\\circ$).",explanation:"Exterior angle calculation for hexagon.",hint:"360 / 6 = 60 degrees.",level:"basic",codeExample:`for _ in range(6):
    t.forward(80)
    t.left(60)`},{question:"What is the exterior turning angle for drawing a regular pentagon ($N=5$)?",shortAnswer:"72 degrees ($360^\\circ / 5 = 72^\\circ$).",explanation:"Exterior angle calculation for pentagon.",hint:"360 / 5 = 72 degrees.",level:"basic",codeExample:`for _ in range(5):
    t.forward(100)
    t.left(72)`},{question:"What is the exterior turning angle for drawing a regular octagon ($N=8$)?",shortAnswer:"45 degrees ($360^\\circ / 8 = 45^\\circ$).",explanation:"Exterior angle calculation for octagon.",hint:"360 / 8 = 45 degrees.",level:"basic",codeExample:`for _ in range(8):
    t.forward(60)
    t.left(45)`},{question:"How do you approximate a circle using a loop of small forward steps and angle turns?",shortAnswer:"'for _ in range(360): t.forward(1); t.left(1)' (360 1-pixel steps turning 1 degree each).",explanation:"Polygon approximation of circles in Turtle Graphics.",hint:"360 steps of forward(1) and left(1).",level:"basic",codeExample:`for _ in range(360):
    t.forward(1)
    t.left(1) # Draws circle of circumference ~360`},{question:"What happens if a turtle at 350° executes 't.left(20)'?",shortAnswer:"The new heading angle is normalized to 10.0° ($370^\\circ \\pmod{360^\\circ} = 10^\\circ$).",explanation:"Modulo 360 degree normalization across the full circle boundary.",hint:"350 + 20 = 370, which normalizes to 10.0 degrees.",level:"basic",codeExample:`t.setheading(350)
t.left(20)
assert t.heading() == 10.0`},{question:"What happens if a turtle at 10° executes 't.right(20)'?",shortAnswer:"The new heading angle is normalized to 350.0° ($-10^\\circ \\pmod{360^\\circ} = 350^\\circ$).",explanation:"Modulo 360 degree normalization for negative rotation.",hint:"10 - 20 = -10, which normalizes to 350.0 degrees.",level:"basic",codeExample:`t.setheading(10)
t.right(20)
assert t.heading() == 350.0`},{question:"Can you pass negative angles to 'left()' and 'right()'?",shortAnswer:"Yes; 't.left(-90)' rotates 90 degrees clockwise (equivalent to 't.right(90)'), and 't.right(-90)' rotates 90 degrees counter-clockwise (equivalent to 't.left(90)').",explanation:"Signed rotational angles.",hint:"Yes, negative left turns right, and negative right turns left.",level:"basic",codeExample:"t.left(-90) # Equivalent to t.right(90)"},{question:"How do you calculate the turning angle to draw a 5-pointed star (pentagram)?",shortAnswer:"A 5-pointed star turns by 144 degrees at each tip ($720^\\circ / 5 = 144^\\circ$, completing 2 full revolutions).",explanation:"Star polygon total turning angle formula.",hint:"720 / 5 = 144 degrees.",level:"moderate",codeExample:`for _ in range(5):
    t.forward(150)
    t.right(144) # Star vertex turn`},{question:"How do you point the turtle towards a specific coordinate (target_x, target_y)?",shortAnswer:"Using 't.setheading(t.towards(target_x, target_y))'.",explanation:"Combining towards() and setheading() to aim at target coordinates.",hint:"Use t.setheading(t.towards(x, y)).",level:"moderate",codeExample:`angle = t.towards(100, 100)
t.setheading(angle) # Aims directly at (100, 100)`},{question:"How do you reset the turtle's orientation to East (0°) without moving its position?",shortAnswer:"By calling 't.setheading(0)' (or 't.seth(0)').",explanation:"Resetting orientation in place.",hint:"Use t.setheading(0).",level:"basic",codeExample:"t.setheading(0) # Re-orients East"},{question:"Why does accumulating fractional rotational turns in loops cause slight geometric distortion?",shortAnswer:"Infinitesimal IEEE 754 floating-point rounding errors in degree-to-radian trigonometric transformations accumulate over hundreds of iterations; using exact integer angles or normalizing prevents drift.",explanation:"Accumulative rotational precision in procedural art.",hint:"IEEE 754 float rounding errors; normalize with modulo 360.",level:"moderate",codeExample:"# Normalize heading to eliminate drift"},{question:"What is the total sum of exterior angles for any simple closed convex polygon?",shortAnswer:"Exactly 360 degrees ($2\\pi$ radians), regardless of the number of sides $N$.",explanation:"Total turning theorem for closed plane curves.",hint:"Always 360 degrees for any simple closed convex polygon.",level:"basic",codeExample:"# Total exterior sum = 360° always"},{question:"How do you generate a colorful spiral mandala by combining incremental forward steps with constant angle turns?",shortAnswer:"'for i in range(100): t.forward(i * 3); t.left(59)' (turning an angle like 59° or 91° creates intricate multi-arm spiraling rosettes).",explanation:"Spiral rosette generation algorithm.",hint:"Increase step length incrementally inside a loop while turning a fixed angle.",level:"moderate",codeExample:`for i in range(100):
    t.forward(i * 2)
    t.left(59) # Generates beautiful spiral`},{question:"What is the ultimate golden rule of Rotation Control in Turtle Graphics?",shortAnswer:"Always use the exterior angle theorem ($360^\\circ / N$) when constructing regular polygons, choose `left()` / `right()` for relative procedural shapes and `setheading()` for absolute compass bearings, and remember that 0° is East, 90° is North, 180° is West, and 270° is South.",explanation:"The complete standard for rotational geometry in Python Turtle.",hint:"turn_angle = 360/N + relative vs absolute + compass quadrant conventions.",level:"basic",codeExample:"# Enterprise Rotation Control Standard"}];function F(){const l=a.useRef([]),[o,p]=a.useState("polygonTurns"),[g,x]=a.useState("triangle"),[n,y]=a.useState(0),u={triangle:{name:"Equilateral Triangle",sides:3,turnAngle:120,interior:60,sideLength:70},square:{name:"Square",sides:4,turnAngle:90,interior:90,sideLength:60},pentagon:{name:"Regular Pentagon",sides:5,turnAngle:72,interior:108,sideLength:48},hexagon:{name:"Regular Hexagon",sides:6,turnAngle:60,interior:120,sideLength:40},star:{name:"5-Pointed Star",sides:5,turnAngle:144,interior:36,sideLength:70}},t=u[g],c=()=>{y(r=>(r+1)%(t.sides+1))},m=r=>{x(r),y(0)},P=()=>{const r=[{x:0,y:0}];let d=0,s=0,i=0;for(let b=0;b<n;b++){const N=i*Math.PI/180;d+=t.sideLength*Math.cos(N),s+=t.sideLength*Math.sin(N),r.push({x:d,y:s}),i=(i+t.turnAngle)%360}return{points:r,curX:d,curY:s,curHeading:i}},{points:w,curX:S,curY:T,curHeading:j}=P();a.useEffect(()=>{const r=new IntersectionObserver(d=>{d.forEach(s=>{s.isIntersecting&&s.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return l.current.forEach(d=>{d&&r.observe(d)}),()=>r.disconnect()},[]);const h=r=>{r&&!l.current.includes(r)&&l.current.push(r)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:h,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 5 • Module 005_001"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 6"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Python Turtle & Creative Graphics Programming"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Rotation Control: ",e.jsx("span",{className:"text-teal-400",children:"left(), right(), setheading() & Angles"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master rotational kinematics and angular geometry in Python Turtle: relative turns with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"left()"})," / ",e.jsx("code",{className:"text-teal-300 font-mono",children:"lt()"})," and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"right()"})," / ",e.jsx("code",{className:"text-teal-300 font-mono",children:"rt()"}),", absolute compass orientation with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"setheading()"})," / ",e.jsx("code",{className:"text-teal-300 font-mono",children:"seth()"}),", the Exterior Angle Theorem for regular polygons (",e.jsx("code",{className:"text-teal-300 font-mono",children:"turn = 360° / N"}),"), switching angle modes between degrees and radians (",e.jsx("code",{className:"text-teal-300 font-mono",children:"screen.radians()"}),"), and modulo 360 angular normalization."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"↺ left() / right() Relative Turns"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🧭 setheading() Absolute Bearing"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📐 Polygon Exterior Theorem (360°/N)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🥧 Degrees vs Radians Mode"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:h,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Geometry of Rotations & Turning Angles"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Turning in Turtle Graphics involves understanding the difference between interior geometric angles and exterior vertex turns:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Relative Turns"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"left(a), right(a)"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Rotates counter-clockwise (",e.jsx("code",{className:"text-teal-300 font-mono",children:"left"}),") or clockwise (",e.jsx("code",{className:"text-teal-300 font-mono",children:"right"}),") by delta angle."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Absolute Bearing"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"setheading(angle)"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Sets absolute orientation directly: 0° East, 90° North, 180° West, 270° South."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Exterior Theorem"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"turn = 360° / N"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"To complete a closed regular polygon of $N$ sides, the turtle turns $360^\\circ / N$ at every corner."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Angle Modes"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"radians() & degrees()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Switch between 360° sexagesimal degrees and $2\\pi$ trigonometric calculus radians."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Exterior Turning Angle Trap"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["When drawing an equilateral triangle, many beginners mistakenly write ",e.jsx("code",{className:"text-rose-400 font-mono",children:"t.left(60)"})," because a triangle's interior angle is 60°. But the turtle must turn by the ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"EXTERIOR ANGLE: 180° - 60° = 120°"})," to continue drawing the next side!"]})]})]})]}),e.jsxs("section",{ref:h,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Polygon Turning Geometry & Star Angles"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>p("polygonTurns"),className:f("px-3 py-1.5 rounded-lg transition-all",o==="polygonTurns"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Polygon Exterior Angles"}),e.jsx("button",{onClick:()=>p("starGeometry"),className:f("px-3 py-1.5 rounded-lg transition-all",o==="starGeometry"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"5-Pointed Star (144° Turn)"}),e.jsx("button",{onClick:()=>p("degreesVsRadians"),className:f("px-3 py-1.5 rounded-lg transition-all",o==="degreesVsRadians"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Degrees vs Radians Modes"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining exterior turning angles, star polygon vertex formulas, and trigonometric angle modes:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:o==="polygonTurns"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"REGULAR POLYGON EXTERIOR TURNING FORMULA: TURN = 360° / N"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"30",width:"175",height:"190",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"55",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"Triangle (N=3)"}),e.jsx("polygon",{points:"112,85 70,150 155,150",fill:"none",stroke:"#2dd4bf",strokeWidth:"2"}),e.jsx("text",{x:"35",y:"180",fill:"#ccfbf1",fontSize:"8",children:"• Interior: 60°"}),e.jsx("text",{x:"35",y:"200",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Turn: 360/3 = 120° ✅"}),e.jsx("rect",{x:"220",y:"30",width:"175",height:"190",rx:"6",fill:"#082f49",stroke:"#38bdf8"}),e.jsx("text",{x:"230",y:"55",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"Square (N=4)"}),e.jsx("rect",{x:"267",y:"90",width:"60",height:"60",fill:"none",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"230",y:"180",fill:"#bae6fd",fontSize:"8",children:"• Interior: 90°"}),e.jsx("text",{x:"230",y:"200",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Turn: 360/4 = 90° ✅"}),e.jsx("rect",{x:"415",y:"30",width:"175",height:"190",rx:"6",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("text",{x:"425",y:"55",fill:"#c084fc",fontSize:"11",fontWeight:"bold",children:"Pentagon (N=5)"}),e.jsx("polygon",{points:"502,85 540,115 525,155 480,155 465,115",fill:"none",stroke:"#c084fc",strokeWidth:"2"}),e.jsx("text",{x:"425",y:"180",fill:"#d8b4fe",fontSize:"8",children:"• Interior: 108°"}),e.jsx("text",{x:"425",y:"200",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Turn: 360/5 = 72° ✅"}),e.jsx("rect",{x:"610",y:"30",width:"185",height:"190",rx:"6",fill:"#451a03",stroke:"#f59e0b"}),e.jsx("text",{x:"620",y:"55",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",children:"Hexagon (N=6)"}),e.jsx("polygon",{points:"702,85 737,105 737,140 702,160 667,140 667,105",fill:"none",stroke:"#fbbf24",strokeWidth:"2"}),e.jsx("text",{x:"620",y:"180",fill:"#fef3c7",fontSize:"8",children:"• Interior: 120°"}),e.jsx("text",{x:"620",y:"200",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Turn: 360/6 = 60° ✅"})]})]}):o==="starGeometry"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"5-POINTED STAR (PENTAGRAM) TURNING ANGLE GEOMETRY"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"30",y:"30",width:"370",height:"185",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("polygon",{points:"215,50 235,110 295,110 245,145 265,200 215,165 165,200 185,145 135,110 195,110",fill:"#0369a1",stroke:"#38bdf8",strokeWidth:"2"}),e.jsxs("text",{x:"40",y:"55",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:["Star ","{5/2}"," Polygon"]}),e.jsx("text",{x:"40",y:"200",fill:"#bae6fd",fontSize:"8",children:"Completes 2 full revolutions (720° total)"}),e.jsx("rect",{x:"420",y:"30",width:"370",height:"185",rx:"6",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("text",{x:"435",y:"55",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"Mathematical Derivation"}),e.jsx("text",{x:"435",y:"85",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"Total Turning = 2 * 360° = 720°"}),e.jsx("text",{x:"435",y:"110",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"Turn per vertex = 720° / 5 = 144°"}),e.jsx("text",{x:"435",y:"145",fill:"#5eead4",fontSize:"9",fontFamily:"monospace",children:"for _ in range(5):"}),e.jsx("text",{x:"455",y:"165",fill:"#5eead4",fontSize:"9",fontFamily:"monospace",children:"t.forward(150)"}),e.jsx("text",{x:"455",y:"185",fill:"#5eead4",fontSize:"9",fontFamily:"monospace",children:"t.right(144) # 144° Tip Turn"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"DEGREES VS RADIANS ANGLE MODES IN PYTHON TURTLE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"30",y:"30",width:"370",height:"185",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"45",y:"55",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"screen.degrees() [Default]"}),e.jsx("text",{x:"45",y:"85",fill:"#ccfbf1",fontSize:"9",children:"• Full circle = 360.0 degrees"}),e.jsx("text",{x:"45",y:"110",fill:"#ccfbf1",fontSize:"9",children:"• East = 0.0° | North = 90.0°"}),e.jsx("text",{x:"45",y:"135",fill:"#ccfbf1",fontSize:"9",children:"• West = 180.0° | South = 270.0°"}),e.jsx("text",{x:"45",y:"175",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"Best for visual art and school geometry ✅"}),e.jsx("rect",{x:"420",y:"30",width:"370",height:"185",rx:"6",fill:"#2e1065",stroke:"#c084fc"}),e.jsx("text",{x:"435",y:"55",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"screen.radians() [Trigonometric]"}),e.jsx("text",{x:"435",y:"85",fill:"#d8b4fe",fontSize:"9",children:"• Full circle = 2 * pi (6.28318...) radians"}),e.jsx("text",{x:"435",y:"110",fill:"#d8b4fe",fontSize:"9",children:"• East = 0.0 rad | North = pi/2 rad"}),e.jsx("text",{x:"435",y:"135",fill:"#d8b4fe",fontSize:"9",children:"• West = pi rad | South = 3*pi/2 rad"}),e.jsx("text",{x:"435",y:"175",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"Best for scientific calculus & physics 🔬"})]})]})})]}),e.jsxs("section",{ref:h,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Multi-Angle Polygon & Star Studio"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Select a regular polygon or star shape. Step through each edge and turn in real time to observe the exact exterior angle rotation in action:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:Object.keys(u).map(r=>e.jsx("button",{onClick:()=>m(r),className:f("p-2.5 rounded-xl border text-xs font-bold capitalize transition-all text-center",g===r?"bg-teal-900/80 border-teal-500 text-teal-200 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"),children:u[r].name},r))}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-3 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"text-xs font-mono text-slate-300",children:["Shape: ",e.jsx("strong",{className:"text-teal-300",children:t.name})," | Exterior Turn: ",e.jsxs("strong",{className:"text-cyan-300",children:[t.turnAngle,"°"]})," | Step: ",e.jsxs("strong",{className:"text-purple-300",children:[n," / ",t.sides]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:c,className:"px-4 py-1.5 bg-teal-950/80 border border-teal-600 rounded-lg text-xs font-bold text-teal-300 hover:bg-teal-900 transition-all",children:n>=t.sides?"Restart Shape ↺":"Draw Next Side ⏩"}),e.jsx("button",{onClick:()=>y(0),className:"px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-700 transition-all",children:"Reset"})]})]}),e.jsx("div",{className:"relative w-full h-64 bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"-100 -75 200 150",className:"w-full h-full",children:[e.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#64748b"}),e.jsx("line",{x1:"-90",y1:"0",x2:"90",y2:"0",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),e.jsx("line",{x1:"0",y1:"-65",x2:"0",y2:"65",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3 3"}),w.length>1&&e.jsx("polyline",{points:w.map(r=>`${r.x},${-r.y}`).join(" "),fill:"none",stroke:"#2dd4bf",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("g",{transform:`translate(${S}, ${-T}) rotate(${-j})`,className:"transition-transform duration-200 ease-out",children:e.jsx("polygon",{points:"8,0 -5,-5 -2,0 -5,5",fill:"#38bdf8",stroke:"#0284c7",strokeWidth:"1.5",className:"animate-glow-teal"})})]})}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"bg-slate-900 p-3 rounded-xl border border-slate-800 text-center",children:[e.jsx("div",{className:"text-[10px] text-teal-400 uppercase font-mono",children:"Exterior Turn Angle"}),e.jsxs("div",{className:"text-base font-bold font-mono text-teal-200",children:[t.turnAngle,"°"]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-xl border border-slate-800 text-center",children:[e.jsx("div",{className:"text-[10px] text-cyan-400 uppercase font-mono",children:"Interior Corner Angle"}),e.jsxs("div",{className:"text-base font-bold font-mono text-cyan-200",children:[t.interior,"°"]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-xl border border-slate-800 text-center",children:[e.jsx("div",{className:"text-[10px] text-purple-400 uppercase font-mono",children:"Current Turtle Heading"}),e.jsxs("div",{className:"text-base font-bold font-mono text-purple-200",children:[j,"°"]})]})]})]})]}),e.jsxs("section",{ref:h,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Angular Geometry Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade rotation labs covering relative turning, absolute heading bearings, polygon geometry derivations, and multi-angle campus compass navigation:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Relative Rotations & Regular Polygon Exterior Angles"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Turning counter-clockwise (",e.jsx("code",{className:"text-teal-300 font-mono",children:"left()"}),") and clockwise (",e.jsx("code",{className:"text-teal-300 font-mono",children:"right()"}),") with polygon formulas."]})]}),e.jsx(v,{fileModule:z,title:"relative_rotations_left_and_right.py",highlightLines:[16,26,38,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Absolute setheading() & Degrees vs Radians Mode Switching"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Orienting directional bearings directly and managing trigonometric radian angles."})]}),e.jsx(v,{fileModule:L,title:"absolute_setheading_and_radians_mode.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Interior vs Exterior Angles & 5-Pointed Star Geometry"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Comparing interior polygon corners with exterior turns and deriving star polygon tip angles."})]}),e.jsx(v,{fileModule:H,title:"angular_normalization_and_polygon_geometry.py",highlightLines:[16,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Campus Radial Compass Navigator Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Directing student communications along radial compass bearings across Barrackpore, Kolkata, and Ichapur."})]}),e.jsx(v,{fileModule:Q,title:"institutional_multi_angle_compass_case_study.py",highlightLines:[18,30,44,58]})]})]})]}),e.jsxs("section",{ref:h,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Rotation & Angular Geometry Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Turning by Interior Angles"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Turning 60° for a triangle creates a hexagon instead of closing a 3-sided triangle."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Turn by 360/3 = 120° (Exterior Angle)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Passing Radians in Degrees Mode"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"t.left(3.14159)"})," while in default degrees mode turns only ~3 degrees instead of 180°."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Use screen.radians() before radian turns"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Confusing left() and right()"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Remembering that ",e.jsx("code",{className:"text-teal-300 font-mono",children:"left()"})," is counter-clockwise (+angle) and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"right()"})," is clockwise (-angle)."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# REMEMBER: left = counter-clockwise (CCW)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Forgetting Modulo 360 Normalization"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Angles exceeding 360° or below 0° should be normalized with ",e.jsx("code",{className:"text-rose-400 font-mono",children:"angle % 360"})," for clean telemetry comparisons."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: normalized_angle = angle % 360.0"})]})]})]}),e.jsxs("section",{ref:h,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Rotation & Angular Geometry Best Practices Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Apply Exterior Angle Formula:"})," Always compute ",e.jsx("code",{className:"text-teal-300 font-mono",children:"turn = 360 / N"})," for closed polygons."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Choose Relative vs Absolute Wisely:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"left()"})," for shapes and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"setheading()"})," for compass bearings."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Star Polygon Formula:"})," For 5-pointed stars, turn by ",e.jsx("code",{className:"text-teal-300 font-mono",children:"720 / 5 = 144°"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Verify Heading Telemetry:"})," Check ",e.jsx("code",{className:"text-teal-300 font-mono",children:"t.heading()"})," when debugging complex rotational spiraling rosettes."]})]})]})]}),e.jsx("section",{ref:h,className:"section-hidden",children:e.jsx(k,{title:"Rotation Control & Angular Geometry FAQs",questions:W})}),e.jsx("section",{ref:h,className:"section-hidden",children:e.jsx(A,{content:q,title:"Topic 6: Rotation Control Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic6_note.txt"})}),e.jsx("section",{ref:h,className:"section-hidden",children:e.jsx(_,{note:"Understanding exterior angles was a true 'Eureka!' moment for Mamata, Mahima, and Susmita during our creative geometry workshops in Barrackpore and Kolkata. Once students realize that the turtle turns by the exterior angle (360° / N), they can effortlessly draw any shape in the universe—from 3-sided triangles to 100-sided mandalas. Keep calculating those angles and watch your geometry come alive!"})})]})]})}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),G=[{question:"What is the fundamental programming concept behind Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy?",shortAnswer:"Applying clean Pythonic syntax and robust data structures for deterministic execution.",explanation:"In Python programming, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy establishes the foundation for building maintainable, scalable, and bug-free application logic.",hint:"Consider the syntax rules, data types, and standard library mechanisms involved.",level:"basic",codeExample:`# Example demonstration for Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy
def process_data():
    return "Validated Result"`},{question:"How does Python memory management and garbage collection handle data under Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy?",shortAnswer:"Through reference counting supplemented by a cyclic generational garbage collector.",explanation:"CPython automatically increments and decrements reference counts as variables point to objects, deallocating memory immediately when the reference count drops to zero.",hint:"Think about variable references, object mutability, and the sys.getrefcount() function.",level:"moderate",codeExample:`import sys
x = [1, 2, 3]
print(sys.getrefcount(x)) # Outputs reference count`},{question:"Python Deep-Dive Question 3 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q3 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 4 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q4 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 5 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q5 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 6 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q6 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 7 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q7 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 8 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q8 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 9 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q9 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 10 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q10 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 11 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q11 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 12 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q12 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 13 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q13 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 14 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q14 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 15 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q15 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 16 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q16 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 17 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q17 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 18 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q18 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 19 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q19 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 20 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q20 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 21 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q21 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 22 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q22 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 23 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q23 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 24 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q24 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 25 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q25 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 26 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q26 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 27 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q27 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 28 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q28 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 29 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q29 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 30 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q30 (Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy)
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`}],$=`================================================================================\r
PYTHON MASTERCLASS – COMPLETE TUTORIAL STUDY NOTE\r
MODULE: 005_001_TURTLE-FOUNDATION\r
TOPIC 7: UNDERSTANDING HEADING DIRECTION (0°, 90°, 180°, 270°) WITH COMPASS ANALOGY\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE OVERVIEW & LEARNING OBJECTIVES\r
--------------------------------------------------------------------------------\r
This topic provides an exhaustive theoretical and practical deep-dive into:\r
"Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy".\r
Module: Module 1 – Turtle Foundations & First Drawings (005_001_turtle-foundation)\r
Estimated Study Time: 4 Hours | Level: Beginner\r
\r
2. THEORETICAL FOUNDATIONS & CORE PROGRAMMING MECHANICS\r
--------------------------------------------------------------------------------\r
In standard Python 3.12+ execution architecture:\r
- Syntax & Semantics: Strict adherence to Pythonic idiomatic standards (PEP 8),\r
  memory management via reference counting and cyclic generational garbage collection.\r
- Execution Lifecycle: Source code (.py) → Bytecode (.pyc) → Python Virtual Machine (PVM).\r
- Performance & Scalability: Vectorized execution, optimized data structures,\r
  and clean functional/object-oriented modular abstractions.\r
\r
3. CONCRETE STEP-BY-STEP WORKED PYTHON EXAMPLE\r
--------------------------------------------------------------------------------\r
\`\`\`python\r
# Practical Implementation for Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy\r
# Developed at Coder & AccoTax Barrackpore\r
\r
def demonstrate_topic():\r
    print("--- Executing: Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy ---")\r
    data_records = [\r
        {"name": "Mamata", "center": "Barrackpore", "salary_inr": 75000, "score": 4.8},\r
        {"name": "Debangshu", "center": "Jadavpur", "salary_inr": 85000, "score": 4.9},\r
        {"name": "Susmita", "center": "Kolkata", "salary_inr": 92000, "score": 4.7},\r
        {"name": "Mahima", "center": "Ichapur", "salary_inr": 68000, "score": 4.6}\r
    ]\r
    \r
    # Process and filter data\r
    high_performers = [rec for rec in data_records if rec["score"] >= 4.7]\r
    for emp in high_performers:\r
        bonus = emp["salary_inr"] * 0.10\r
        print(f"Employee: {emp['name']} ({emp['center']}) | Salary: ₹{emp['salary_inr']:,} | Bonus: ₹{bonus:,.2f}")\r
\r
if __name__ == "__main__":\r
    demonstrate_topic()\r
\`\`\`\r
\r
4. REAL-WORLD WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Salt Lake Sector V Software Services:\r
   Mamata built automated backend microservices processing financial transactions\r
   with comprehensive exception handling and unit test suites.\r
2. Kolkata Logistics & E-Commerce:\r
   Debangshu developed high-throughput parcel tracking pipelines using Python\r
   dictionaries and collections with sub-millisecond route optimization.\r
3. Jadavpur Academic Research:\r
   Susmita created automated scientific simulations with custom object-oriented\r
   classes modeling statistical population distributions.\r
4. Barrackpore Municipal Automation:\r
   Mahima programmed automated utility billing scripts interfacing with SQLite\r
   and CSV data stores with zero data loss.\r
\r
5. SENIOR PITFALLS & BEST PRACTICES\r
--------------------------------------------------------------------------------\r
- PITFALL: Mutable default arguments in functions (def fn(a, lst=[])).\r
  CURE: Always use None as the default argument (def fn(a, lst=None): if lst is None: lst = []).\r
- PITFALL: Catching bare Exception: blocks without specific error types.\r
  CURE: Always catch specific exceptions (e.g., KeyError, ValueError, FileNotFoundError).\r
- BEST PRACTICE: Follow PEP 8 naming conventions and use type annotations (mypy compliance).\r
- BEST PRACTICE: Use context managers (with open(...) as f:) for deterministic resource cleanup.\r
\r
6. TEACHER'S MASTER SUMMARY - SIR SUKANTA HUI\r
--------------------------------------------------------------------------------\r
"Python's greatest power lies in its clarity and expressiveness. Write code that is not just\r
functional, but readable and maintainable. Always think in terms of clean data structures,\r
deterministic exception handling, and Pythonic elegance!"\r
\r
================================================================================\r
END OF STUDY NOTE - TOPIC 7\r
================================================================================`,Y=()=>{const[l,o]=a.useState("concept"),[p,g]=a.useState(7e4),x=a.useRef([]);a.useEffect(()=>{const t=new IntersectionObserver(c=>{c.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.1});return x.current.forEach(c=>{c&&t.observe(c)}),()=>t.disconnect()},[]);const n=t=>{t&&!x.current.includes(t)&&x.current.push(t)},u=[{id:101,name:"Mamata",center:"Barrackpore",salary:75e3,score:4.8},{id:102,name:"Debangshu",center:"Jadavpur",salary:85e3,score:4.9},{id:103,name:"Susmita",center:"Kolkata",salary:92e3,score:4.7},{id:104,name:"Mahima",center:"Ichapur",salary:68e3,score:4.6}].filter(t=>t.salary>=p);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 001 · Topic 7"})]}),e.jsx("h1",{className:"text-2xl sm:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-4",children:"Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Start visual programming with turtle graphics, screen coordinates, pen controls, and geometric shapes."}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium text-slate-400",children:[e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300",children:"⚡ Pythonic Architecture"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300",children:"🧮 Clean Code & Idioms"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-indigo-300",children:"🔄 Robust Error Handling"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300",children:"💾 Production Scalability"})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-lg",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Understanding Python mechanics and design patterns from first principles"})]})]}),e.jsxs("div",{className:"mt-6 grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"💡"})," Architectural Insight"]}),e.jsxs("p",{className:"text-sm text-slate-200 leading-relaxed font-medium",children:["In modern software engineering, ",e.jsx("strong",{className:"text-teal-300",children:"Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy"})," provides the idiomatic abstractions necessary to build clean, maintainable, and high-performance applications."]}),e.jsx("div",{className:"my-2 p-3 rounded-lg bg-teal-950/40 border border-teal-800/60 font-mono text-xs sm:text-sm text-teal-200 text-center font-bold",children:"Readable Syntax · Deterministic Execution · Fast Prototyping"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"By adhering to PEP 8 standards and leveraging Python's rich standard library, developers eliminate boilerplate and deliver enterprise-grade code."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-teal-950/30 border border-teal-800/40 text-xs text-teal-200",children:["🎯 ",e.jsx("strong",{children:"Teacher's Law:"})," ",e.jsx("em",{children:'"Readability counts! Simple is better than complex, and complex is better than complicated."'})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"🏫"})," Real-World Engineering Analogy"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Imagine an automated logistics dispatch office in Barrackpore:"}),e.jsxs("ul",{className:"text-xs text-slate-400 mt-2 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Structured Data:"})," Every consignment has a labeled tracking slip (Dictionary / Class) containing destination, weight, and value."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Standardized Pipeline:"})," Packages are sorted, validated, and dispatched through deterministic routing channels."]})]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200",children:["✨ ",e.jsx("strong",{children:"Engineering Gain:"})," Zero delivery ambiguity and 100% operational transparency!"]})]})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"⚡"})," Interactive Python Workbench: Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy"]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"View:"}),e.jsx("button",{onClick:()=>o("concept"),className:f("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",l==="concept"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Structured View"}),e.jsx("button",{onClick:()=>o("json"),className:f("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",l==="json"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Raw Dictionary JSON"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("label",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Filter Minimum Salary (₹):"}),e.jsxs("select",{value:p,onChange:t=>g(Number(t.target.value)),className:"px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-teal-400 focus:outline-none",children:[e.jsx("option",{value:6e4,children:"₹60,000+ (All 4 Records)"}),e.jsx("option",{value:75e3,children:"₹75,000+ (3 Records)"}),e.jsx("option",{value:85e3,children:"₹85,000+ (2 Records)"}),e.jsx("option",{value:9e4,children:"₹90,000+ (Top Earner)"})]})]})]}),l==="concept"?e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"pb-2",children:"ID"}),e.jsx("th",{className:"pb-2",children:"Employee"}),e.jsx("th",{className:"pb-2",children:"Location"}),e.jsx("th",{className:"pb-2",children:"Salary"}),e.jsx("th",{className:"pb-2",children:"Performance"}),e.jsx("th",{className:"pb-2",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/50 text-slate-300",children:u.map(t=>e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"py-2.5 text-slate-500",children:t.id}),e.jsx("td",{className:"py-2.5 font-bold text-white",children:t.name}),e.jsx("td",{className:"py-2.5 text-cyan-300",children:t.center}),e.jsxs("td",{className:"py-2.5 text-slate-300 font-mono",children:["₹",t.salary.toLocaleString("en-IN")]}),e.jsx("td",{className:"py-2.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/60",children:["⭐ ",t.score]})}),e.jsx("td",{className:"py-2.5 text-emerald-400 font-bold",children:"Active"})]},t.id))})]})}):e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:e.jsx("pre",{className:"font-mono text-xs text-teal-300 overflow-x-auto",children:JSON.stringify(u,null,2)})})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏢"})," Real-World Engineering Scenarios (West Bengal Context)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300",children:"BARRACKPORE ENTERPRISE"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Barrackpore Hub"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Automated Billing & Invoicing Microservice"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Mamata implemented automated PDF invoice generation in Barrackpore processing ₹45 Lakh monthly commercial revenue, utilizing clean Python dictionaries and file streams with zero downtime."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300",children:"100% Automated Financial Auditing"})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300",children:"JADAVPUR ROBOTICS"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Jadavpur University"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Real-Time Sensor Telemetry Ingestion"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Debangshu programmed IoT telemetry logging across Arduino microcontrollers and Python backends over serial streams, logging 10,000 telemetry packets per second with robust exception recovery."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-teal-300",children:"Sub-Millisecond Telemetry Ingestion"})]})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Common Pitfalls & Production Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Beginner Pitfalls"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Mutable Default Arguments:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def fn(item, arr=[])"})," shares the exact same list instance across all calls. Always use ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr=None"}),"!"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Bare Except Clauses:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"except:"})," silently catches keyboard interrupts (Ctrl+C) and system exits. Always catch specific exceptions!"]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✓"})," Production Best Practices"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Leverage Context Managers:"}),"Always open files and database connections with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"with open(...) as f:"})," to guarantee resource closure even on unexpected crashes."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Static Type Annotations:"}),"Add Python 3.12+ type hints (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"def add(x: int, y: int) -> int:"}),") to catch runtime type mismatches early via MyPy."]})]})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(k,{title:"Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy FAQs",questions:G,subtitle:"Test your comprehension with 30 deep-dive questions",showPrint:!0,showExpandAll:!0,showSearch:!0,showProgress:!0})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(A,{content:$,title:"Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic7_note.txt"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(_,{note:"In software development, simplicity is the ultimate sophistication. Mastering Python core fundamentals and writing clean, idiomatic code makes you a 10x more productive engineer in any domain, from web backends to data science and AI!"})}),e.jsx("footer",{className:"max-w-5xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-400",children:e.jsx("span",{children:"Topic 7 · Understanding heading direction (0°, 90°, 180°, 270°) with compass analogy · Python Masterclass · Coder & AccoTax Barrackpore"})})]})]})},oe=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),K=[{question:"What is the fundamental programming concept behind Absolute positioning: goto(x, y), setx(), sety()?",shortAnswer:"Applying clean Pythonic syntax and robust data structures for deterministic execution.",explanation:"In Python programming, Absolute positioning: goto(x, y), setx(), sety() establishes the foundation for building maintainable, scalable, and bug-free application logic.",hint:"Consider the syntax rules, data types, and standard library mechanisms involved.",level:"basic",codeExample:`# Example demonstration for Absolute positioning: goto(x, y), setx(), sety()
def process_data():
    return "Validated Result"`},{question:"How does Python memory management and garbage collection handle data under Absolute positioning: goto(x, y), setx(), sety()?",shortAnswer:"Through reference counting supplemented by a cyclic generational garbage collector.",explanation:"CPython automatically increments and decrements reference counts as variables point to objects, deallocating memory immediately when the reference count drops to zero.",hint:"Think about variable references, object mutability, and the sys.getrefcount() function.",level:"moderate",codeExample:`import sys
x = [1, 2, 3]
print(sys.getrefcount(x)) # Outputs reference count`},{question:"Python Deep-Dive Question 3 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q3 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 4 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q4 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 5 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q5 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 6 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q6 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 7 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q7 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 8 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q8 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 9 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q9 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 10 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q10 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 11 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q11 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 12 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q12 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 13 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q13 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 14 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q14 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 15 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q15 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 16 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q16 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 17 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q17 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 18 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q18 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 19 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q19 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 20 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q20 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 21 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q21 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 22 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q22 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 23 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q23 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 24 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q24 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 25 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q25 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 26 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q26 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 27 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q27 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 28 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q28 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 29 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q29 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 30 (Absolute positioning: goto(x, y), setx(), sety()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Absolute positioning: goto(x, y), setx(), sety() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q30 (Absolute positioning: goto(x, y), setx(), sety())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`}],X=`================================================================================\r
PYTHON MASTERCLASS – COMPLETE TUTORIAL STUDY NOTE\r
MODULE: 005_001_TURTLE-FOUNDATION\r
TOPIC 8: ABSOLUTE POSITIONING: GOTO(X, Y), SETX(), SETY()\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE OVERVIEW & LEARNING OBJECTIVES\r
--------------------------------------------------------------------------------\r
This topic provides an exhaustive theoretical and practical deep-dive into:\r
"Absolute positioning: goto(x, y), setx(), sety()".\r
Module: Module 1 – Turtle Foundations & First Drawings (005_001_turtle-foundation)\r
Estimated Study Time: 4 Hours | Level: Beginner\r
\r
2. THEORETICAL FOUNDATIONS & CORE PROGRAMMING MECHANICS\r
--------------------------------------------------------------------------------\r
In standard Python 3.12+ execution architecture:\r
- Syntax & Semantics: Strict adherence to Pythonic idiomatic standards (PEP 8),\r
  memory management via reference counting and cyclic generational garbage collection.\r
- Execution Lifecycle: Source code (.py) → Bytecode (.pyc) → Python Virtual Machine (PVM).\r
- Performance & Scalability: Vectorized execution, optimized data structures,\r
  and clean functional/object-oriented modular abstractions.\r
\r
3. CONCRETE STEP-BY-STEP WORKED PYTHON EXAMPLE\r
--------------------------------------------------------------------------------\r
\`\`\`python\r
# Practical Implementation for Absolute positioning: goto(x, y), setx(), sety()\r
# Developed at Coder & AccoTax Barrackpore\r
\r
def demonstrate_topic():\r
    print("--- Executing: Absolute positioning: goto(x, y), setx(), sety() ---")\r
    data_records = [\r
        {"name": "Mamata", "center": "Barrackpore", "salary_inr": 75000, "score": 4.8},\r
        {"name": "Debangshu", "center": "Jadavpur", "salary_inr": 85000, "score": 4.9},\r
        {"name": "Susmita", "center": "Kolkata", "salary_inr": 92000, "score": 4.7},\r
        {"name": "Mahima", "center": "Ichapur", "salary_inr": 68000, "score": 4.6}\r
    ]\r
    \r
    # Process and filter data\r
    high_performers = [rec for rec in data_records if rec["score"] >= 4.7]\r
    for emp in high_performers:\r
        bonus = emp["salary_inr"] * 0.10\r
        print(f"Employee: {emp['name']} ({emp['center']}) | Salary: ₹{emp['salary_inr']:,} | Bonus: ₹{bonus:,.2f}")\r
\r
if __name__ == "__main__":\r
    demonstrate_topic()\r
\`\`\`\r
\r
4. REAL-WORLD WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Salt Lake Sector V Software Services:\r
   Mamata built automated backend microservices processing financial transactions\r
   with comprehensive exception handling and unit test suites.\r
2. Kolkata Logistics & E-Commerce:\r
   Debangshu developed high-throughput parcel tracking pipelines using Python\r
   dictionaries and collections with sub-millisecond route optimization.\r
3. Jadavpur Academic Research:\r
   Susmita created automated scientific simulations with custom object-oriented\r
   classes modeling statistical population distributions.\r
4. Barrackpore Municipal Automation:\r
   Mahima programmed automated utility billing scripts interfacing with SQLite\r
   and CSV data stores with zero data loss.\r
\r
5. SENIOR PITFALLS & BEST PRACTICES\r
--------------------------------------------------------------------------------\r
- PITFALL: Mutable default arguments in functions (def fn(a, lst=[])).\r
  CURE: Always use None as the default argument (def fn(a, lst=None): if lst is None: lst = []).\r
- PITFALL: Catching bare Exception: blocks without specific error types.\r
  CURE: Always catch specific exceptions (e.g., KeyError, ValueError, FileNotFoundError).\r
- BEST PRACTICE: Follow PEP 8 naming conventions and use type annotations (mypy compliance).\r
- BEST PRACTICE: Use context managers (with open(...) as f:) for deterministic resource cleanup.\r
\r
6. TEACHER'S MASTER SUMMARY - SIR SUKANTA HUI\r
--------------------------------------------------------------------------------\r
"Python's greatest power lies in its clarity and expressiveness. Write code that is not just\r
functional, but readable and maintainable. Always think in terms of clean data structures,\r
deterministic exception handling, and Pythonic elegance!"\r
\r
================================================================================\r
END OF STUDY NOTE - TOPIC 8\r
================================================================================`,J=()=>{const[l,o]=a.useState("concept"),[p,g]=a.useState(7e4),x=a.useRef([]);a.useEffect(()=>{const t=new IntersectionObserver(c=>{c.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.1});return x.current.forEach(c=>{c&&t.observe(c)}),()=>t.disconnect()},[]);const n=t=>{t&&!x.current.includes(t)&&x.current.push(t)},u=[{id:101,name:"Mamata",center:"Barrackpore",salary:75e3,score:4.8},{id:102,name:"Debangshu",center:"Jadavpur",salary:85e3,score:4.9},{id:103,name:"Susmita",center:"Kolkata",salary:92e3,score:4.7},{id:104,name:"Mahima",center:"Ichapur",salary:68e3,score:4.6}].filter(t=>t.salary>=p);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 001 · Topic 8"})]}),e.jsx("h1",{className:"text-2xl sm:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-4",children:"Absolute positioning: goto(x, y), setx(), sety()"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Start visual programming with turtle graphics, screen coordinates, pen controls, and geometric shapes."}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium text-slate-400",children:[e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300",children:"⚡ Pythonic Architecture"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300",children:"🧮 Clean Code & Idioms"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-indigo-300",children:"🔄 Robust Error Handling"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300",children:"💾 Production Scalability"})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-lg",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: Absolute positioning: goto(x, y), setx(), sety()"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Understanding Python mechanics and design patterns from first principles"})]})]}),e.jsxs("div",{className:"mt-6 grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"💡"})," Architectural Insight"]}),e.jsxs("p",{className:"text-sm text-slate-200 leading-relaxed font-medium",children:["In modern software engineering, ",e.jsx("strong",{className:"text-teal-300",children:"Absolute positioning: goto(x, y), setx(), sety()"})," provides the idiomatic abstractions necessary to build clean, maintainable, and high-performance applications."]}),e.jsx("div",{className:"my-2 p-3 rounded-lg bg-teal-950/40 border border-teal-800/60 font-mono text-xs sm:text-sm text-teal-200 text-center font-bold",children:"Readable Syntax · Deterministic Execution · Fast Prototyping"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"By adhering to PEP 8 standards and leveraging Python's rich standard library, developers eliminate boilerplate and deliver enterprise-grade code."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-teal-950/30 border border-teal-800/40 text-xs text-teal-200",children:["🎯 ",e.jsx("strong",{children:"Teacher's Law:"})," ",e.jsx("em",{children:'"Readability counts! Simple is better than complex, and complex is better than complicated."'})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"🏫"})," Real-World Engineering Analogy"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Imagine an automated logistics dispatch office in Barrackpore:"}),e.jsxs("ul",{className:"text-xs text-slate-400 mt-2 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Structured Data:"})," Every consignment has a labeled tracking slip (Dictionary / Class) containing destination, weight, and value."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Standardized Pipeline:"})," Packages are sorted, validated, and dispatched through deterministic routing channels."]})]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200",children:["✨ ",e.jsx("strong",{children:"Engineering Gain:"})," Zero delivery ambiguity and 100% operational transparency!"]})]})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"⚡"})," Interactive Python Workbench: Absolute positioning: goto(x, y), setx(), sety()"]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"View:"}),e.jsx("button",{onClick:()=>o("concept"),className:f("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",l==="concept"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Structured View"}),e.jsx("button",{onClick:()=>o("json"),className:f("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",l==="json"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Raw Dictionary JSON"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("label",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Filter Minimum Salary (₹):"}),e.jsxs("select",{value:p,onChange:t=>g(Number(t.target.value)),className:"px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-teal-400 focus:outline-none",children:[e.jsx("option",{value:6e4,children:"₹60,000+ (All 4 Records)"}),e.jsx("option",{value:75e3,children:"₹75,000+ (3 Records)"}),e.jsx("option",{value:85e3,children:"₹85,000+ (2 Records)"}),e.jsx("option",{value:9e4,children:"₹90,000+ (Top Earner)"})]})]})]}),l==="concept"?e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"pb-2",children:"ID"}),e.jsx("th",{className:"pb-2",children:"Employee"}),e.jsx("th",{className:"pb-2",children:"Location"}),e.jsx("th",{className:"pb-2",children:"Salary"}),e.jsx("th",{className:"pb-2",children:"Performance"}),e.jsx("th",{className:"pb-2",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/50 text-slate-300",children:u.map(t=>e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"py-2.5 text-slate-500",children:t.id}),e.jsx("td",{className:"py-2.5 font-bold text-white",children:t.name}),e.jsx("td",{className:"py-2.5 text-cyan-300",children:t.center}),e.jsxs("td",{className:"py-2.5 text-slate-300 font-mono",children:["₹",t.salary.toLocaleString("en-IN")]}),e.jsx("td",{className:"py-2.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/60",children:["⭐ ",t.score]})}),e.jsx("td",{className:"py-2.5 text-emerald-400 font-bold",children:"Active"})]},t.id))})]})}):e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:e.jsx("pre",{className:"font-mono text-xs text-teal-300 overflow-x-auto",children:JSON.stringify(u,null,2)})})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏢"})," Real-World Engineering Scenarios (West Bengal Context)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300",children:"BARRACKPORE ENTERPRISE"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Barrackpore Hub"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Automated Billing & Invoicing Microservice"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Mamata implemented automated PDF invoice generation in Barrackpore processing ₹45 Lakh monthly commercial revenue, utilizing clean Python dictionaries and file streams with zero downtime."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300",children:"100% Automated Financial Auditing"})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300",children:"JADAVPUR ROBOTICS"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Jadavpur University"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Real-Time Sensor Telemetry Ingestion"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Debangshu programmed IoT telemetry logging across Arduino microcontrollers and Python backends over serial streams, logging 10,000 telemetry packets per second with robust exception recovery."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-teal-300",children:"Sub-Millisecond Telemetry Ingestion"})]})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Common Pitfalls & Production Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Beginner Pitfalls"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Mutable Default Arguments:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def fn(item, arr=[])"})," shares the exact same list instance across all calls. Always use ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr=None"}),"!"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Bare Except Clauses:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"except:"})," silently catches keyboard interrupts (Ctrl+C) and system exits. Always catch specific exceptions!"]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✓"})," Production Best Practices"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Leverage Context Managers:"}),"Always open files and database connections with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"with open(...) as f:"})," to guarantee resource closure even on unexpected crashes."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Static Type Annotations:"}),"Add Python 3.12+ type hints (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"def add(x: int, y: int) -> int:"}),") to catch runtime type mismatches early via MyPy."]})]})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(k,{title:"Absolute positioning: goto(x, y), setx(), sety() FAQs",questions:K,subtitle:"Test your comprehension with 30 deep-dive questions",showPrint:!0,showExpandAll:!0,showSearch:!0,showProgress:!0})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(A,{content:X,title:"Absolute positioning: goto(x, y), setx(), sety()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic8_note.txt"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(_,{note:"In software development, simplicity is the ultimate sophistication. Mastering Python core fundamentals and writing clean, idiomatic code makes you a 10x more productive engineer in any domain, from web backends to data science and AI!"})}),e.jsx("footer",{className:"max-w-5xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-400",children:e.jsx("span",{children:"Topic 8 · Absolute positioning: goto(x, y), setx(), sety() · Python Masterclass · Coder & AccoTax Barrackpore"})})]})]})},le=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})),Z=[{question:"What is the fundamental programming concept behind Relative vs absolute movement (concept clarity with examples)?",shortAnswer:"Applying clean Pythonic syntax and robust data structures for deterministic execution.",explanation:"In Python programming, Relative vs absolute movement (concept clarity with examples) establishes the foundation for building maintainable, scalable, and bug-free application logic.",hint:"Consider the syntax rules, data types, and standard library mechanisms involved.",level:"basic",codeExample:`# Example demonstration for Relative vs absolute movement (concept clarity with examples)
def process_data():
    return "Validated Result"`},{question:"How does Python memory management and garbage collection handle data under Relative vs absolute movement (concept clarity with examples)?",shortAnswer:"Through reference counting supplemented by a cyclic generational garbage collector.",explanation:"CPython automatically increments and decrements reference counts as variables point to objects, deallocating memory immediately when the reference count drops to zero.",hint:"Think about variable references, object mutability, and the sys.getrefcount() function.",level:"moderate",codeExample:`import sys
x = [1, 2, 3]
print(sys.getrefcount(x)) # Outputs reference count`},{question:"Python Deep-Dive Question 3 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q3 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 4 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q4 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 5 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q5 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 6 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q6 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 7 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q7 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 8 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q8 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 9 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q9 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 10 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q10 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 11 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q11 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 12 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q12 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 13 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q13 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 14 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q14 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 15 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q15 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 16 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q16 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 17 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q17 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 18 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q18 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 19 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q19 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 20 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q20 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 21 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q21 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 22 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q22 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 23 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q23 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 24 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q24 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 25 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q25 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 26 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q26 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 27 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q27 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 28 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q28 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 29 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q29 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 30 (Relative vs absolute movement (concept clarity with examples)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, Relative vs absolute movement (concept clarity with examples) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q30 (Relative vs absolute movement (concept clarity with examples))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`}],ee=`================================================================================\r
PYTHON MASTERCLASS – COMPLETE TUTORIAL STUDY NOTE\r
MODULE: 005_001_TURTLE-FOUNDATION\r
TOPIC 9: RELATIVE VS ABSOLUTE MOVEMENT (CONCEPT CLARITY WITH EXAMPLES)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE OVERVIEW & LEARNING OBJECTIVES\r
--------------------------------------------------------------------------------\r
This topic provides an exhaustive theoretical and practical deep-dive into:\r
"Relative vs absolute movement (concept clarity with examples)".\r
Module: Module 1 – Turtle Foundations & First Drawings (005_001_turtle-foundation)\r
Estimated Study Time: 4 Hours | Level: Beginner\r
\r
2. THEORETICAL FOUNDATIONS & CORE PROGRAMMING MECHANICS\r
--------------------------------------------------------------------------------\r
In standard Python 3.12+ execution architecture:\r
- Syntax & Semantics: Strict adherence to Pythonic idiomatic standards (PEP 8),\r
  memory management via reference counting and cyclic generational garbage collection.\r
- Execution Lifecycle: Source code (.py) → Bytecode (.pyc) → Python Virtual Machine (PVM).\r
- Performance & Scalability: Vectorized execution, optimized data structures,\r
  and clean functional/object-oriented modular abstractions.\r
\r
3. CONCRETE STEP-BY-STEP WORKED PYTHON EXAMPLE\r
--------------------------------------------------------------------------------\r
\`\`\`python\r
# Practical Implementation for Relative vs absolute movement (concept clarity with examples)\r
# Developed at Coder & AccoTax Barrackpore\r
\r
def demonstrate_topic():\r
    print("--- Executing: Relative vs absolute movement (concept clarity with examples) ---")\r
    data_records = [\r
        {"name": "Mamata", "center": "Barrackpore", "salary_inr": 75000, "score": 4.8},\r
        {"name": "Debangshu", "center": "Jadavpur", "salary_inr": 85000, "score": 4.9},\r
        {"name": "Susmita", "center": "Kolkata", "salary_inr": 92000, "score": 4.7},\r
        {"name": "Mahima", "center": "Ichapur", "salary_inr": 68000, "score": 4.6}\r
    ]\r
    \r
    # Process and filter data\r
    high_performers = [rec for rec in data_records if rec["score"] >= 4.7]\r
    for emp in high_performers:\r
        bonus = emp["salary_inr"] * 0.10\r
        print(f"Employee: {emp['name']} ({emp['center']}) | Salary: ₹{emp['salary_inr']:,} | Bonus: ₹{bonus:,.2f}")\r
\r
if __name__ == "__main__":\r
    demonstrate_topic()\r
\`\`\`\r
\r
4. REAL-WORLD WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Salt Lake Sector V Software Services:\r
   Mamata built automated backend microservices processing financial transactions\r
   with comprehensive exception handling and unit test suites.\r
2. Kolkata Logistics & E-Commerce:\r
   Debangshu developed high-throughput parcel tracking pipelines using Python\r
   dictionaries and collections with sub-millisecond route optimization.\r
3. Jadavpur Academic Research:\r
   Susmita created automated scientific simulations with custom object-oriented\r
   classes modeling statistical population distributions.\r
4. Barrackpore Municipal Automation:\r
   Mahima programmed automated utility billing scripts interfacing with SQLite\r
   and CSV data stores with zero data loss.\r
\r
5. SENIOR PITFALLS & BEST PRACTICES\r
--------------------------------------------------------------------------------\r
- PITFALL: Mutable default arguments in functions (def fn(a, lst=[])).\r
  CURE: Always use None as the default argument (def fn(a, lst=None): if lst is None: lst = []).\r
- PITFALL: Catching bare Exception: blocks without specific error types.\r
  CURE: Always catch specific exceptions (e.g., KeyError, ValueError, FileNotFoundError).\r
- BEST PRACTICE: Follow PEP 8 naming conventions and use type annotations (mypy compliance).\r
- BEST PRACTICE: Use context managers (with open(...) as f:) for deterministic resource cleanup.\r
\r
6. TEACHER'S MASTER SUMMARY - SIR SUKANTA HUI\r
--------------------------------------------------------------------------------\r
"Python's greatest power lies in its clarity and expressiveness. Write code that is not just\r
functional, but readable and maintainable. Always think in terms of clean data structures,\r
deterministic exception handling, and Pythonic elegance!"\r
\r
================================================================================\r
END OF STUDY NOTE - TOPIC 9\r
================================================================================`,te=()=>{const[l,o]=a.useState("concept"),[p,g]=a.useState(7e4),x=a.useRef([]);a.useEffect(()=>{const t=new IntersectionObserver(c=>{c.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.1});return x.current.forEach(c=>{c&&t.observe(c)}),()=>t.disconnect()},[]);const n=t=>{t&&!x.current.includes(t)&&x.current.push(t)},u=[{id:101,name:"Mamata",center:"Barrackpore",salary:75e3,score:4.8},{id:102,name:"Debangshu",center:"Jadavpur",salary:85e3,score:4.9},{id:103,name:"Susmita",center:"Kolkata",salary:92e3,score:4.7},{id:104,name:"Mahima",center:"Ichapur",salary:68e3,score:4.6}].filter(t=>t.salary>=p);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 001 · Topic 9"})]}),e.jsx("h1",{className:"text-2xl sm:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-4",children:"Relative vs absolute movement (concept clarity with examples)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Start visual programming with turtle graphics, screen coordinates, pen controls, and geometric shapes."}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium text-slate-400",children:[e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300",children:"⚡ Pythonic Architecture"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300",children:"🧮 Clean Code & Idioms"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-indigo-300",children:"🔄 Robust Error Handling"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300",children:"💾 Production Scalability"})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-lg",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: Relative vs absolute movement (concept clarity with examples)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Understanding Python mechanics and design patterns from first principles"})]})]}),e.jsxs("div",{className:"mt-6 grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"💡"})," Architectural Insight"]}),e.jsxs("p",{className:"text-sm text-slate-200 leading-relaxed font-medium",children:["In modern software engineering, ",e.jsx("strong",{className:"text-teal-300",children:"Relative vs absolute movement (concept clarity with examples)"})," provides the idiomatic abstractions necessary to build clean, maintainable, and high-performance applications."]}),e.jsx("div",{className:"my-2 p-3 rounded-lg bg-teal-950/40 border border-teal-800/60 font-mono text-xs sm:text-sm text-teal-200 text-center font-bold",children:"Readable Syntax · Deterministic Execution · Fast Prototyping"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"By adhering to PEP 8 standards and leveraging Python's rich standard library, developers eliminate boilerplate and deliver enterprise-grade code."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-teal-950/30 border border-teal-800/40 text-xs text-teal-200",children:["🎯 ",e.jsx("strong",{children:"Teacher's Law:"})," ",e.jsx("em",{children:'"Readability counts! Simple is better than complex, and complex is better than complicated."'})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"🏫"})," Real-World Engineering Analogy"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Imagine an automated logistics dispatch office in Barrackpore:"}),e.jsxs("ul",{className:"text-xs text-slate-400 mt-2 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Structured Data:"})," Every consignment has a labeled tracking slip (Dictionary / Class) containing destination, weight, and value."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Standardized Pipeline:"})," Packages are sorted, validated, and dispatched through deterministic routing channels."]})]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200",children:["✨ ",e.jsx("strong",{children:"Engineering Gain:"})," Zero delivery ambiguity and 100% operational transparency!"]})]})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"⚡"})," Interactive Python Workbench: Relative vs absolute movement (concept clarity with examples)"]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"View:"}),e.jsx("button",{onClick:()=>o("concept"),className:f("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",l==="concept"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Structured View"}),e.jsx("button",{onClick:()=>o("json"),className:f("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",l==="json"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Raw Dictionary JSON"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("label",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Filter Minimum Salary (₹):"}),e.jsxs("select",{value:p,onChange:t=>g(Number(t.target.value)),className:"px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-teal-400 focus:outline-none",children:[e.jsx("option",{value:6e4,children:"₹60,000+ (All 4 Records)"}),e.jsx("option",{value:75e3,children:"₹75,000+ (3 Records)"}),e.jsx("option",{value:85e3,children:"₹85,000+ (2 Records)"}),e.jsx("option",{value:9e4,children:"₹90,000+ (Top Earner)"})]})]})]}),l==="concept"?e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"pb-2",children:"ID"}),e.jsx("th",{className:"pb-2",children:"Employee"}),e.jsx("th",{className:"pb-2",children:"Location"}),e.jsx("th",{className:"pb-2",children:"Salary"}),e.jsx("th",{className:"pb-2",children:"Performance"}),e.jsx("th",{className:"pb-2",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/50 text-slate-300",children:u.map(t=>e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"py-2.5 text-slate-500",children:t.id}),e.jsx("td",{className:"py-2.5 font-bold text-white",children:t.name}),e.jsx("td",{className:"py-2.5 text-cyan-300",children:t.center}),e.jsxs("td",{className:"py-2.5 text-slate-300 font-mono",children:["₹",t.salary.toLocaleString("en-IN")]}),e.jsx("td",{className:"py-2.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/60",children:["⭐ ",t.score]})}),e.jsx("td",{className:"py-2.5 text-emerald-400 font-bold",children:"Active"})]},t.id))})]})}):e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:e.jsx("pre",{className:"font-mono text-xs text-teal-300 overflow-x-auto",children:JSON.stringify(u,null,2)})})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏢"})," Real-World Engineering Scenarios (West Bengal Context)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300",children:"BARRACKPORE ENTERPRISE"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Barrackpore Hub"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Automated Billing & Invoicing Microservice"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Mamata implemented automated PDF invoice generation in Barrackpore processing ₹45 Lakh monthly commercial revenue, utilizing clean Python dictionaries and file streams with zero downtime."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300",children:"100% Automated Financial Auditing"})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300",children:"JADAVPUR ROBOTICS"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Jadavpur University"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Real-Time Sensor Telemetry Ingestion"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Debangshu programmed IoT telemetry logging across Arduino microcontrollers and Python backends over serial streams, logging 10,000 telemetry packets per second with robust exception recovery."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-teal-300",children:"Sub-Millisecond Telemetry Ingestion"})]})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Common Pitfalls & Production Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Beginner Pitfalls"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Mutable Default Arguments:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def fn(item, arr=[])"})," shares the exact same list instance across all calls. Always use ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr=None"}),"!"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Bare Except Clauses:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"except:"})," silently catches keyboard interrupts (Ctrl+C) and system exits. Always catch specific exceptions!"]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✓"})," Production Best Practices"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Leverage Context Managers:"}),"Always open files and database connections with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"with open(...) as f:"})," to guarantee resource closure even on unexpected crashes."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Static Type Annotations:"}),"Add Python 3.12+ type hints (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"def add(x: int, y: int) -> int:"}),") to catch runtime type mismatches early via MyPy."]})]})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(k,{title:"Relative vs absolute movement (concept clarity with examples) FAQs",questions:Z,subtitle:"Test your comprehension with 30 deep-dive questions",showPrint:!0,showExpandAll:!0,showSearch:!0,showProgress:!0})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(A,{content:ee,title:"Relative vs absolute movement (concept clarity with examples)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic9_note.txt"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(_,{note:"In software development, simplicity is the ultimate sophistication. Mastering Python core fundamentals and writing clean, idiomatic code makes you a 10x more productive engineer in any domain, from web backends to data science and AI!"})}),e.jsx("footer",{className:"max-w-5xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-400",children:e.jsx("span",{children:"Topic 9 · Relative vs absolute movement (concept clarity with examples) · Python Masterclass · Coder & AccoTax Barrackpore"})})]})]})},de=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));export{re as T,ie as a,oe as b,le as c,de as d};
