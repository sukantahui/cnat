import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as y,P as b,T as v}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as d}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const T=[{question:"What is a Frame in computer animation?",shortAnswer:"A single static image rendered at a specific point in time within an animation sequence.",explanation:"Displaying consecutive frames at high speed creates the optical illusion of continuous motion.",hint:"What is each individual static snapshot in an animation called?",level:"basic",codeExample:"# Single frame render"},{question:"What does FPS stand for and why is 60 FPS standard in modern interactive graphics?",shortAnswer:"Frames Per Second; 60 FPS matches standard 60 Hz display refresh rates, delivering tear-free, butter-smooth motion.",explanation:"At 60 FPS, a new frame is rendered every 16.6 milliseconds, exceeding human flicker fusion rates.",hint:"What metric measures animation frame refresh frequency?",level:"basic",codeExample:"# 60 FPS = 16.6 ms per frame"},{question:"What are the 4 fundamental stages of a standard Game / Animation Loop?",shortAnswer:"1. Clear Previous Frame → 2. Update Kinematic State → 3. Render Geometry → 4. Flush Buffer & Sleep `dt`.",explanation:"This 4-stage pipeline is universal across Turtle graphics, PyGame, Unity, and Unreal Engine.",hint:"What 4 steps happen on every tick of an animation loop?",level:"basic",codeExample:"t.clear(); x += vx; draw_ball(x); screen.update(); time.sleep(1/60)"},{question:"What is the frame duration budget for a 60 FPS target?",shortAnswer:"16.6 milliseconds (0.0166 seconds).",explanation:"`1.0 / 60.0 = 0.01666...` seconds. All drawing and physics calculations must complete within this window.",hint:"How many milliseconds do you have per frame at 60 FPS?",level:"basic",codeExample:"dt = 1.0 / 60.0  # 16.6 ms"},{question:"Why is `t.clear()` used instead of `t.reset()` inside the animation loop?",shortAnswer:"`t.clear()` wipes only the drawn lines while preserving pen color, size, and position; `t.reset()` resets all configurations to defaults.",explanation:"Reconfiguring pen states on every frame using `reset()` degrades performance.",hint:"Which method clears canvas lines without resetting pen styles?",level:"moderate",codeExample:"t.clear()  # Preserves pen state"},{question:"What happens if you forget to call `t.clear()` inside the animation loop?",shortAnswer:"The moving object leaves a solid, continuous smear trail of previous frames across the screen.",explanation:"Without clearing, previous frame geometry remains permanently on the canvas buffer.",hint:"What happens if old frames are never erased?",level:"basic",codeExample:"# Forgetting t.clear() creates permanent smears"},{question:"What is Delta-Time (dt) pacing?",shortAnswer:"Subtracting the actual computation time from the target frame duration: `sleep_time = max(0, frame_duration - elapsed)`.",explanation:"Delta-time compensation ensures steady frame rates regardless of CPU load variations.",hint:"How do you compensate for CPU calculation delays in animation pacing?",level:"advanced",codeExample:`elapsed = time.perf_counter() - start_time
time.sleep(max(0, 1/60 - elapsed))`},{question:"Why should `screen.tracer(0)` be invoked before starting an animation loop?",shortAnswer:"To suppress intermediate step repaints and enable instant back-buffer rendering.",explanation:"Without `tracer(0)`, Turtle animates every individual coordinate shift with heavy lag.",hint:"Which method enables double-buffered frame animation?",level:"basic",codeExample:"screen.tracer(0)"},{question:"How do you calculate the velocity step `dx` for an object moving 300 pixels in 2 seconds at 60 FPS?",shortAnswer:"Total frames = `2 * 60 = 120`; `dx = 300 / 120 = 2.5` pixels per frame.",explanation:"Dividing distance by total frame count yields the per-frame kinematic displacement.",hint:"How is displacement divided across total animation frames?",level:"moderate",codeExample:"dx = total_distance / (duration_sec * FPS)"},{question:"What causes 'screen tearing' in graphical animations?",shortAnswer:"When the display refreshes midway through a buffer swap, showing top half of new frame and bottom half of old frame.",explanation:"Vertical sync (VSync) synchronizes buffer swaps with monitor refresh intervals to prevent tearing.",hint:"What artifact occurs when buffer swaps desynchronize from display refresh?",level:"advanced",codeExample:"# Screen tearing vs VSync buffer synchronization"},{question:"How does 15 FPS visually compare to 60 FPS?",shortAnswer:"15 FPS appears visibly choppy and stuttering (strobing); 60 FPS delivers silky-smooth continuous movement.",explanation:"Higher frame rates reduce perceptual retinal jitter during fast motion.",hint:"What is the visual difference between low and high frame rates?",level:"basic",codeExample:"# 15 FPS = 66ms stutter | 60 FPS = 16.6ms fluid"},{question:"How do you animate a rotating object around a central pivot?",shortAnswer:"Increment an angle variable on each frame: `angle = (angle + speed) % 360` and pass it to your drawing function.",explanation:"Modulo 360 arithmetic keeps angular coordinates within standard circular bounds.",hint:"How do you update rotational angle per frame?",level:"moderate",codeExample:"angle = (angle + 3) % 360"},{question:"What is Persistence of Vision in human perception?",shortAnswer:"The physiological phenomenon where an image persists on the retina for ~1/25th of a second, blending discrete frames into continuous motion.",explanation:"Persistence of vision is the biological basis of cinema, television, and computer animation.",hint:"What biological principle enables humans to see animation as motion?",level:"moderate",codeExample:"# Biological persistence of vision blending frames"},{question:"Why should `time.perf_counter()` be used instead of `time.time()` for frame benchmarking?",shortAnswer:"`perf_counter()` provides the highest available resolution monotonic clock, unaffected by system clock adjustments.",explanation:"`perf_counter()` delivers sub-microsecond precision for animation timing.",hint:"Which time module function offers high-precision monotonic timing?",level:"advanced",codeExample:"t0 = time.perf_counter()"},{question:"How do you display a live HUD frame counter and FPS readout on canvas?",shortAnswer:"Use `t.write(f'Frame: {count} | FPS: {fps}', font=('Arial', 10, 'bold'))` during the render pass.",explanation:"Rendering diagnostic telemetry on screen aids debugging and performance profiling.",hint:"How do you write frame diagnostics onto the Turtle canvas?",level:"basic",codeExample:"t.write(f'FPS: {fps}', font=('Arial', 10, 'bold'))"},{question:"What is a Frame Drop (stutter) in animation loops?",shortAnswer:"When frame computation exceeds the 16.6 ms budget, causing the display to miss the refresh cycle and repeat a frame.",explanation:"Optimizing draw calls prevents frame budget overruns.",hint:"What happens when frame rendering takes longer than 16.6 ms?",level:"moderate",codeExample:"# Frame drop occurs when computation > 16.6 ms"},{question:"How do you animate multiple independent objects concurrently in a single frame loop?",shortAnswer:"Store objects in a list of dictionaries/classes, update all states in stage 2, and draw all in stage 3.",explanation:"Separating mass state updates from mass rendering ensures synchronization.",hint:"How are multiple moving objects coordinated in one loop?",level:"moderate",codeExample:"for obj in objects: obj.update(); obj.draw(t)"},{question:"Why is a `while True:` loop used for continuous games and animations?",shortAnswer:"To keep the simulation running perpetually until the user closes the window or triggers a game-over condition.",explanation:"The perpetual loop handles continuous real-time physics and graphics updates.",hint:"What loop construct runs continuous real-time simulations?",level:"basic",codeExample:`while running:
    # loop cycle`},{question:"How can you gracefully exit a `while True:` animation loop when the window is closed?",shortAnswer:"Catch `turtle.Terminator` or check a boolean flag `running = False` on window close.",explanation:"Handling termination exceptions prevents ugly console tracebacks on exit.",hint:"What exception is raised when closing an active Turtle window?",level:"advanced",codeExample:`try:
    while running: ...
except turtle.Terminator: pass`},{question:"What is Interpolation (Lerp) between frames?",shortAnswer:"Calculating intermediate positions between keyframes: `val = start + t * (end - start)`.",explanation:"Linear interpolation generates smooth transitions between discrete keypoint states.",hint:"What mathematical technique calculates intermediate animation states?",level:"advanced",codeExample:"x = x0 + progress * (x1 - x0)"},{question:"How do you draw a pulsating beacon that expands and contracts periodically?",shortAnswer:"Calculate radius using a sine wave: `radius = base_r + amplitude * math.sin(frame * speed)`.",explanation:"Trigonometric sine oscillations create natural breathing and pulsing effects.",hint:"What mathematical function generates smooth periodic pulsing?",level:"moderate",codeExample:"r = 30 + 10 * math.sin(frame * 0.1)"},{question:"Why should you separate physics state updates from drawing operations?",shortAnswer:"So physics calculations remain deterministic and can run at a fixed tick rate independent of rendering frame rates.",explanation:"Decoupling physics from rendering is standard in professional game engine design.",hint:"Why decouple physics calculations from rendering?",level:"advanced",codeExample:"# Fixed timestep physics + Variable timestep rendering"},{question:"What is Motion Blur in digital graphics?",shortAnswer:"The visual streaking of rapidly moving objects caused by sensor exposure time or persistence of vision.",explanation:"Rendering subtle trailing ghost sprites simulates motion blur in vector graphics.",hint:"What effect streaks fast-moving objects across frames?",level:"advanced",codeExample:"# Ghost trails with fading opacity"},{question:"How do you achieve 120 FPS or 144 FPS animation in high-refresh displays?",shortAnswer:"Set `frame_duration = 1.0 / 144.0` (6.94 ms budget) and minimize draw calls with `tracer(0)`.",explanation:"Sub-7ms frame budgets require aggressive draw call batching and object pooling.",hint:"What frame duration budget corresponds to 144 FPS gaming?",level:"expert",codeExample:"dt = 1.0 / 144.0  # 6.94 ms"},{question:"How do you animate an object moving along a parametric circular orbit?",shortAnswer:"Calculate `x = cx + r * cos(theta)` and `y = cy + r * sin(theta)`, incrementing `theta` on every frame.",explanation:"Polar-to-Cartesian conversion per frame produces perfect circular orbital paths.",hint:"What formulas compute orbital motion per frame?",level:"moderate",codeExample:"x = cx + r * math.cos(theta); y = cy + r * math.sin(theta)"},{question:"Why is `time.sleep(0)` sometimes used inside high-speed animation loops?",shortAnswer:"To yield the CPU timeslice briefly to the operating system and Tkinter event queue without introducing noticeable delay.",explanation:"Yielding prevents 100% CPU thread starvation during tight loops.",hint:"Why yield CPU timeslices with time.sleep(0)?",level:"expert",codeExample:"time.sleep(0.001)"},{question:"What is Keyframing in animation design?",shortAnswer:"Defining critical landmark poses at specific timestamps, and calculating in-between frames mathematically.",explanation:"Keyframing allows artists to choreograph complex character motion timelines.",hint:"What technique defines landmark poses with in-between frame interpolation?",level:"moderate",codeExample:"# Keyframe 0s: (0,0) | Keyframe 2s: (300, 100)"},{question:"How do you measure actual measured FPS versus target FPS?",shortAnswer:"Count frames rendered over 1 second: `fps = frame_count / (now - last_report_time)`.",explanation:"Tracking 1-second rolling averages yields accurate real-world FPS performance metrics.",hint:"How is rolling average FPS calculated in real time?",level:"moderate",codeExample:"fps = frames_rendered / elapsed_seconds"},{question:"What is the 5-step checklist for building a 60 FPS animation loop in Python Turtle?",shortAnswer:"1. `screen.tracer(0)` | 2. `t.clear()` | 3. Update coordinates | 4. Draw frame | 5. `screen.update()` + `sleep(1/60)`.",explanation:"Following this 5-step framework guarantees rock-solid, fluid animation.",hint:"What 5 steps guarantee rock-solid 60 FPS animation in Turtle?",level:"basic",codeExample:"# 1. tracer(0) | 2. clear | 3. update state | 4. draw | 5. update & sleep"},{question:"Why is understanding frame loops crucial for future game engine and frontend frameworks?",shortAnswer:"Because `requestAnimationFrame` in web browsers, PyGame game loops, and Unreal Engine tick cycles all follow this exact architecture.",explanation:"Frame loop principles apply directly to all modern interactive real-time systems.",hint:"How does Turtle frame looping connect to web requestAnimationFrame and game engines?",level:"basic",codeExample:"# Universal frame loop architecture"}],S=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 0 - Frame-based animation concepts and frames per second (FPS)\r
File: frame_animation_fundamentals.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates the classic 4-stage Game/Animation Loop:\r
1. Erase / Clear previous frame (\`t.clear()\`)\r
2. Update mathematical state (x += vx, y += vy)\r
3. Render frame geometry\r
4. Flush GPU buffer (\`screen.update()\`) & Frame Delta Sleep (\`time.sleep(1/60)\`)\r
"""\r
\r
import turtle\r
import time\r
\r
def run_frame_loop():\r
    screen = turtle.Screen()\r
    screen.title("Frame-Based Animation Loop - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=500)\r
    screen.tracer(0)  # Suppress automatic redraws\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Ball kinematic state\r
    x, y = -300, 0\r
    vx = 4  # 4 pixels per frame\r
\r
    fps_target = 60\r
    frame_duration = 1.0 / fps_target\r
    frame_count = 0\r
\r
    while x < 300:\r
        start_time = time.perf_counter()\r
\r
        # 1. Clear previous frame\r
        t.clear()\r
\r
        # 2. Update physics state\r
        x += vx\r
        frame_count += 1\r
\r
        # 3. Render current frame\r
        t.penup(); t.goto(x, y); t.setheading(0); t.pendown()\r
        t.color("white", "#38bdf8")\r
        t.begin_fill()\r
        t.circle(25)\r
        t.end_fill()\r
\r
        # HUD Info\r
        t.penup(); t.goto(-320, 200); t.pendown()\r
        t.color("#94a3b8")\r
        t.write(f"Frame: {frame_count:04d}  |  Target: {fps_target} FPS  |  Pos: ({x:.1f}, {y:.1f})", font=("Arial", 11, "bold"))\r
\r
        # 4. Flush Buffer\r
        screen.update()\r
\r
        # Delta time pacing to guarantee constant 60 FPS\r
        elapsed = time.perf_counter() - start_time\r
        sleep_time = max(0.0, frame_duration - elapsed)\r
        time.sleep(sleep_time)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_frame_loop()\r
`,A=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 0 - Frame-based animation concepts and frames per second (FPS)\r
File: fps_benchmark_pacing.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates visual smoothness comparisons across 15 FPS, 30 FPS, and 60 FPS,\r
illustrating frame delta time calculation:\r
- 15 FPS: 66.6 ms per frame (Noticeable stutter)\r
- 30 FPS: 33.3 ms per frame (Standard video playback)\r
- 60 FPS: 16.6 ms per frame (Fluid gaming standard)\r
"""\r
\r
import turtle\r
import time\r
\r
def run_multi_fps_comparison():\r
    screen = turtle.Screen()\r
    screen.title("FPS Pacing Benchmark - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=800, height=500)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # 3 Balls running at different FPS refresh intervals\r
    balls = [\r
        {"name": "15 FPS (Choppy)",  "y": 100,  "fps": 15, "color": "#f43f5e", "x": -350, "last_t": 0},\r
        {"name": "30 FPS (Standard)","y": 0,    "fps": 30, "color": "#fbbf24", "x": -350, "last_t": 0},\r
        {"name": "60 FPS (Fluid)",   "y": -100, "fps": 60, "color": "#34d399", "x": -350, "last_t": 0}\r
    ]\r
\r
    start_time = time.perf_counter()\r
\r
    while True:\r
        now = time.perf_counter()\r
        t.clear()\r
\r
        # Tracklines\r
        for b in balls:\r
            t.penup(); t.goto(-350, b["y"]); t.pendown()\r
            t.color("#334155"); t.forward(700)\r
            t.penup(); t.goto(-350, b["y"] + 25); t.pendown()\r
            t.color("#94a3b8"); t.write(f"{b['name']} ({1000/b['fps']:.1f} ms frame)", font=("Arial", 10, "bold"))\r
\r
        # Update and render balls based on their target FPS timers\r
        all_finished = True\r
        for b in balls:\r
            frame_dt = 1.0 / b["fps"]\r
            if now - b["last_t"] >= frame_dt:\r
                b["x"] += (600 / (b["fps"] * 4.0))  # 4 seconds to cross\r
                b["last_t"] = now\r
\r
            if b["x"] < 350:\r
                all_finished = False\r
\r
            # Draw Ball\r
            t.penup(); t.goto(b["x"], b["y"]); t.pendown()\r
            t.color("white", b["color"])\r
            t.begin_fill(); t.circle(18); t.end_fill()\r
\r
        screen.update()\r
        if all_finished:\r
            break\r
        time.sleep(0.001)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_multi_fps_comparison()\r
`,E=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 0 - Frame-based animation concepts and frames per second (FPS)\r
File: spinning_radar_sweep_animator.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates a continuous frame-by-frame 60 FPS rotational radar screen animation\r
with persistent phosphor trail fading and rotating sweep line.\r
"""\r
\r
import turtle\r
import time\r
import math\r
\r
def run_radar_simulation():\r
    screen = turtle.Screen()\r
    screen.title("60 FPS Radar Sweep Animation - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    angle = 0\r
    radius = 180\r
\r
    for frame in range(360):\r
        t.clear()\r
\r
        # 1. Concentric Radar Grid Rings\r
        for r in [60, 120, 180]:\r
            t.penup(); t.goto(0, -r); t.setheading(0); t.pendown()\r
            t.color("#064e3b")\r
            t.circle(r)\r
\r
        # Crosshairs\r
        t.penup(); t.goto(-radius, 0); t.pendown(); t.color("#064e3b"); t.goto(radius, 0)\r
        t.penup(); t.goto(0, -radius); t.pendown(); t.color("#064e3b"); t.goto(0, radius)\r
\r
        # 2. Rotating Sweep Line\r
        angle = (angle + 3) % 360\r
        rad = math.radians(angle)\r
        sweep_x = radius * math.cos(rad)\r
        sweep_y = radius * math.sin(rad)\r
\r
        t.penup(); t.goto(0, 0); t.pendown()\r
        t.color("#34d399"); t.pensize(3)\r
        t.goto(sweep_x, sweep_y)\r
        t.pensize(2)\r
\r
        # 3. Blip Target\r
        t.penup(); t.goto(80, 70); t.pendown()\r
        t.dot(10, "#fbbf24")\r
\r
        # HUD\r
        t.penup(); t.goto(-200, -220); t.pendown()\r
        t.color("#34d399")\r
        t.write(f"RADAR ACTIVE · BEARING: {angle:03d}° · 60 FPS STABLE", font=("Courier", 10, "bold"))\r
\r
        screen.update()\r
        time.sleep(0.0166)  # 60 FPS\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_radar_simulation()\r
`,F=`================================================================================\r
  TOPIC 0: FRAME-BASED ANIMATION CONCEPTS AND FRAMES PER SECOND (FPS)\r
  MODULE: 005_005 - Animation & Motion Logic\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS FRAME-BASED ANIMATION?\r
--------------------------------------------------------------------------------\r
Animation is an optical illusion created by rendering a rapid sequence of static\r
images (frames). The human visual system blends individual frames into continuous\r
fluid motion via the persistence of vision phenomenon.\r
\r
2. THE 4-STAGE CORE GAME / ANIMATION LOOP\r
--------------------------------------------------------------------------------\r
Every animated game and simulation executes this identical 4-stage cycle per frame:\r
1. \`t.clear()\`: Erases the previous frame geometry from the back buffer.\r
2. Update State: Updates mathematical physics variables (\`x += vx\`, \`theta += omega\`).\r
3. Render Frame: Draws the new scene objects at their updated coordinates.\r
4. Flush & Pace: Calls \`screen.update()\` and sleeps \`time.sleep(1/FPS)\`.\r
\r
3. STANDARD FRAME RATES & FRAME DELTA BUDGETS\r
--------------------------------------------------------------------------------\r
- 15 FPS: 66.6 ms per frame (Stuttery, low-power mode)\r
- 30 FPS: 33.3 ms per frame (Standard video playback)\r
- 60 FPS: 16.6 ms per frame (Standard modern fluid gaming budget)\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,P=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseRadar {
  0% { opacity: 0.3; }
  50% { opacity: 0.8; filter: drop-shadow(0 0 10px rgba(52, 211, 153, 0.7)); }
  100% { opacity: 0.3; }
}
`,I=()=>{const[t,h]=o.useState(60),[c,m]=o.useState(20),[p,a]=o.useState(0);o.useEffect(()=>{const n=1e3/t,s=280/(t*2.5),r=setInterval(()=>{m(i=>i>=290?20:i+s),a(i=>i+1)},n);return()=>clearInterval(r)},[t]);const l={15:{label:"15 FPS (Choppy / Low Power)",dt:"66.6 ms",status:"Noticeable Strobe Stutter",color:"#f43f5e"},30:{label:"30 FPS (Standard Video)",dt:"33.3 ms",status:"Playable Standard Motion",color:"#fbbf24"},60:{label:"60 FPS (Fluid Game Standard)",dt:"16.6 ms",status:"Silky Smooth Pro Animation",color:"#34d399"}},u=l[t]||l[60],x=[{name:"screen.tracer(0)",returnType:"Display Double-Buffering",purpose:"Disables automatic canvas redraws; buffers all drawing in memory for single-tick frame rendering.",usage:"screen.tracer(0)"},{name:"t.clear()",returnType:"Frame Buffer Erase",purpose:"Wipes previous frame geometry without resetting pen colors, positions, or configurations.",usage:"t.clear()"},{name:"screen.update()",returnType:"GPU Buffer Swap",purpose:"Atomically flushes the completed back-buffer frame to the display monitor.",usage:"screen.update()"},{name:"time.sleep(1/60)",returnType:"Frame Delta Pacing",purpose:"Paces loop timing to guarantee stable 60 FPS frame rate budgets (16.6 ms per frame).",usage:"time.sleep(max(0, 1/60 - elapsed))"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:P}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_005 · Animation & Motion Logic · Topic 0"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent",children:"Frame-Based Animation & Frames Per Second (FPS)"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Unravel the core physics and graphics engine loop. Master the 4-stage ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"Clear → Update → Render → Flush"})," pipeline, ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"60 FPS pacing budgets (16.6 ms)"}),", and smooth delta-time calculations."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🔄 4-Stage Animation Loop"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⏱️ 60 FPS Frame Delta Budget (16.6 ms)"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⚡ Double-Buffered screen.update()"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎮"})," Real-Time FPS Smoothness Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Switch frame rates to experience visual motion smoothness differences between 15 FPS, 30 FPS, and 60 FPS in real time."})]}),e.jsx("div",{className:"flex items-center gap-2",children:[15,30,60].map(n=>e.jsxs("button",{onClick:()=>h(n),className:`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition cursor-pointer ${t===n?"bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:[n," FPS"]},n))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("span",{className:"text-xs font-mono text-emerald-400 mb-2",children:["Live Frame Simulation (",t," FPS Refresh)"]}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsx("line",{x1:"20",y1:"90",x2:"300",y2:"90",stroke:"#334155",strokeWidth:"2",strokeDasharray:"4 4"}),e.jsx("line",{x1:"20",y1:"80",x2:"20",y2:"100",stroke:"#64748b",strokeWidth:"2"}),e.jsx("line",{x1:"300",y1:"80",x2:"300",y2:"100",stroke:"#64748b",strokeWidth:"2"}),e.jsx("circle",{cx:c,cy:"90",r:"16",fill:u.color,stroke:"#ffffff",strokeWidth:"2",className:"transition-none"}),e.jsxs("text",{x:"25",y:"30",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:["Frame: ",String(p).padStart(5,"0")," | Pacing: ",u.dt]}),e.jsx("text",{x:"25",y:"155",fill:u.color,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",children:u.status})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-emerald-400 flex justify-between items-center",children:[e.jsx("span",{children:"Frame Timing Analysis"}),e.jsxs("span",{className:"font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300",children:[u.dt," Budget"]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Frame Duration Budget"}),e.jsx("div",{className:"text-base font-mono font-bold text-sky-400",children:u.dt}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:["1.0 / ",t," sec"]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Motion Smoothness"}),e.jsxs("div",{className:"text-base font-mono font-bold text-emerald-400",children:[t," FPS"]}),e.jsx("div",{className:"text-[10px] text-slate-500",children:u.status})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Core 4-Stage Animation Loop"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`while running:
    t.clear()         # 1. Erase previous frame
    x += vx           # 2. Update physics state
    draw_ball(t, x)   # 3. Render frame geometry
    screen.update()   # 4. Flush back-buffer
    time.sleep(${1/t>=.01?(1/t).toFixed(4):"0.0166"})  # Delta sleep`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Core Animation Loop APIs & Pacing"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Loop Method / API"}),e.jsx("th",{className:"py-3 px-4",children:"Loop Stage"}),e.jsx("th",{className:"py-3 px-4",children:"Mechanics & Performance Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Call"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:x.map((n,s)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-emerald-300 font-bold text-xs",children:n.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-400 text-xs",children:n.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:n.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:n.usage})]},s))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Animation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(d,{fileModule:S,title:"frame_animation_fundamentals.py",highlightLines:[19,30,33,40,48,51,52]}),e.jsx(d,{fileModule:A,title:"fps_benchmark_pacing.py",highlightLines:[18,38,40,41,52,54]}),e.jsx(d,{fileModule:E,title:"spinning_radar_sweep_animator.py",highlightLines:[15,23,34,38,47,48]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏓"})," Barrackpore Arcade: The 60 FPS Pong Fix"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mahima was coding a classic retro Pong game in Barrackpore. When the ball moved, it left an ugly smeared streak across the paddle. Teacher Sukanta Hui guided her to implement the 4-stage game loop: clearing the previous frame with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"t.clear()"}),", updating ball coordinates, and pacing with a 16.6 ms delta sleep. The game became buttery smooth at 60 FPS!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"📡"})," Jadavpur Simulation: 360° Radar Sweep"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Debangshu built an air traffic control radar in Jadavpur. By executing a 60 FPS animation loop with rotational angle increments and persistent green phosphor blips, he simulated a glowing military aviation radar display completely within standard Python Turtle."})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Frame Animation Pitfalls to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Forgetting t.clear() in Loop"}),e.jsx("p",{className:"text-slate-400",children:"Failing to erase the previous frame leaves a permanent solid smear trail across the canvas behind moving objects."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Confusing t.reset() with t.clear()"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-rose-300 font-mono",children:"t.reset()"})," wipes pen color, thickness, and speed settings back to default on every frame, causing massive slowdown and color reset bugs."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Hardcoding Sleep Without Delta Time"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-amber-300 font-mono",children:"time.sleep(0.0166)"})," without subtracting the render calculation time causes frame times to exceed 25ms, dropping the animation to 40 FPS."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Instantiating Turtles Inside Loops"}),e.jsxs("p",{className:"text-slate-400",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"t = turtle.Turtle()"})," inside a 60 FPS loop creates 3,600 objects per minute, causing immediate memory leaks and browser/Python freezes."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-emerald-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand the universal 4-stage Game/Animation Loop (Clear → Update → Draw → Flush)","I know why 60 FPS requires completing each frame within a 16.6 millisecond budget","I always use `t.clear()` instead of `t.reset()` to erase previous frame geometry","I know how to pace frame timing using delta-time subtraction and `time.sleep()`","I understand how `screen.tracer(0)` and `screen.update()` prevent screen tearing","I can calculate frame-by-frame velocity displacement `dx = distance / total_frames`"].map((n,s)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:n})]},s))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-emerald-900/20 rounded-2xl p-5 border border-emerald-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-emerald-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How video game consoles like PlayStation 5 and Nintendo Switch lock their rendering pipelines to 60 FPS or 120 FPS!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How switching the simulator to 15 FPS makes the ball stutter like a 1920s silent film, while 60 FPS glides effortlessly!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Animate a pulsing beating heart using a sine wave function ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"radius = 30 + 10 * sin(frame * 0.1)"}),"!"]})]}),e.jsxs("div",{className:"bg-purple-900/20 rounded-2xl p-5 border border-purple-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-purple-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Every video game and interactive application in existence—from simple 2D retro arcade games to massive AAA 3D open-world engines—is fundamentally built on the exact same loop you learned today: clear the frame, update the math, draw the world, and swap the buffer. Master this loop, and you hold the key to all real-time interactive computer software."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(y,{title:"Frame Animation & FPS Concepts FAQs",questions:T})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(b,{content:F,title:"Topic 0: Frame Animation & FPS Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic0_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"Welcome to Module 005_005 at Coder & AccoTax in Barrackpore and Kolkata! This is where static drawings spring to life. When students see their code transition from drawing motionless shapes to generating 60 FPS real-time animated physics, a whole new world of game development and simulation opens up before their eyes. Remember the golden loop: clear, update, draw, and flush!"})})]})]})},de=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),C=[{question:"What is the primary function of `screen.tracer(0)`?",shortAnswer:"Disables automatic canvas screen updates, buffering all subsequent drawing commands in memory.",explanation:"Allows complex procedural shapes with thousands of steps to be drawn offscreen in milliseconds.",hint:"How do you disable automatic screen redraws in Turtle?",level:"basic",codeExample:"screen.tracer(0)"},{question:"What happens if a program calls `screen.tracer(0)` but forgets to call `screen.update()`?",shortAnswer:"The canvas remains completely blank because buffered drawing commands are never flushed to the screen.",explanation:"`tracer(0)` buffers everything in invisible memory; `screen.update()` is mandatory to display the result.",hint:"Why is the screen blank after tracer(0)?",level:"basic",codeExample:"# Blank screen without screen.update()"},{question:"What is the Front Buffer in computer graphics architecture?",shortAnswer:"The memory buffer currently being read by the display hardware and shown on the physical screen.",explanation:"Display monitors refresh their scanlines directly from the front buffer.",hint:"What buffer is visible on the monitor screen?",level:"basic",codeExample:"# Front Buffer = Visible Onscreen"},{question:"What is the Back Buffer in double-buffered rendering?",shortAnswer:"The offscreen memory area where graphics commands draw the next frame without user visibility.",explanation:"Drawing in the back buffer avoids flickering and intermediate drawing artifacts.",hint:"Where is the next frame drawn invisibly in memory?",level:"basic",codeExample:"# Back Buffer = Offscreen Invisible RAM"},{question:"What does the optional second argument in `screen.tracer(n, delay)` control?",shortAnswer:"The delay in milliseconds between automatic screen updates when `n > 0`.",explanation:"`tracer(n, delay)` allows tuning both batch frequency and pacing delay.",hint:"What does the second parameter in tracer() specify?",level:"moderate",codeExample:"screen.tracer(10, 25)  # Update every 10 ops with 25ms delay"},{question:"How does `screen.tracer(50)` differ from `screen.tracer(0)`?",shortAnswer:"`tracer(50)` auto-updates canvas every 50 draw calls; `tracer(0)` never auto-updates until `screen.update()` is called.",explanation:"`tracer(50)` is great for live progressive drawing; `tracer(0)` is mandatory for frame-by-frame games.",hint:"Which mode updates automatically every 50 operations?",level:"moderate",codeExample:"screen.tracer(50)  # Batched auto-update"},{question:"Why does `speed(0)` still exhibit animation lag compared to `tracer(0)`?",shortAnswer:"`speed(0)` removes timer delays but still repaints the canvas on every step; `tracer(0)` disables canvas repainting entirely.",explanation:"Canvas repaints consume significantly more CPU time than the Python instruction execution.",hint:"Why is tracer(0) hundreds of times faster than speed(0)?",level:"moderate",codeExample:"# speed(0) = 0ms timer delay | tracer(0) = zero canvas redraws"},{question:"What is an Atomic Buffer Swap?",shortAnswer:"An instantaneous pointer swap between front and back buffers, rendering the new frame in one unified tick.",explanation:"Atomic swaps prevent half-drawn shapes from appearing on the screen.",hint:"What do you call an instantaneous buffer swap between front and back?",level:"advanced",codeExample:"# Atomic swap via screen.update()"},{question:"How many draw calls can `screen.tracer(0)` execute per second compared to default Turtle?",shortAnswer:"Over 100,000+ operations/second with `tracer(0)` versus ~50 operations/second by default (2,000x speedup).",explanation:"Eliminating GUI paint events unlocks pure Python and C bytecode speeds.",hint:"What is the order of magnitude speedup with tracer(0)?",level:"basic",codeExample:"# 2,000x execution speedup"},{question:"How do you achieve progressive generative art where spirals grow in animated bursts?",shortAnswer:"Use `screen.tracer(100)` so the canvas refreshes every 100 segments as the spiral expands.",explanation:"Batching draw calls balances execution speed with satisfying live visual progression.",hint:"How do you refresh canvas every 100 iterations during drawing?",level:"moderate",codeExample:"screen.tracer(100)"},{question:"Why should `t.hideturtle()` always be paired with `screen.tracer(0)` in animation loops?",shortAnswer:"To prevent the engine from spending CPU time calculating cursor polygon rotation and translation.",explanation:"Hiding the cursor eliminates unnecessary sprite transformations.",hint:"Why hide the turtle cursor sprite in high-speed loops?",level:"basic",codeExample:"t.hideturtle()"},{question:"What happens if `screen.update()` is placed INSIDE the inner loop of a complex shape instead of after the frame?",shortAnswer:"The screen repaints multiple times per frame, re-introducing lag and defeating the purpose of double buffering.",explanation:"`screen.update()` should be called exactly ONCE per animation frame.",hint:"How many times per frame should screen.update() be called?",level:"moderate",codeExample:"# Call screen.update() once per frame cycle"},{question:"How do you re-enable default automatic screen updates after finishing a fast drawing?",shortAnswer:"Call `screen.tracer(1)`.",explanation:"`tracer(1)` restores default single-step animation updates.",hint:"How do you reset tracer back to default single-step mode?",level:"basic",codeExample:"screen.tracer(1)"},{question:"What is Triple Buffering and how does it compare to Double Buffering?",shortAnswer:"Uses three buffers (Front, Back, and Mid) to allow continuous rendering even if the display is busy refreshing.",explanation:"Triple buffering further reduces latency and completely eliminates frame pacing stutter.",hint:"What graphics technique uses 3 memory buffers?",level:"expert",codeExample:"# Triple buffering: Front, Mid, Back"},{question:"How does `turtle.update()` compare to `screen.update()`?",shortAnswer:"They are aliases in the Python standard library; both invoke the underlying Tkinter canvas refresh.",explanation:"`turtle.update()` is a module-level convenience function for `screen.update()`.",hint:"Is turtle.update() identical to screen.update()?",level:"moderate",codeExample:"screen.update()  # Standard OOP convention"},{question:"Why does double buffering eliminate visual flickering?",shortAnswer:"Because the user never sees the blank canvas during erasing (`clear()`) or intermediate construction strokes.",explanation:"Only fully completed frames are presented to the viewer.",hint:"Why does double buffering stop screen flicker?",level:"basic",codeExample:"# No flicker: Erase and redraw happen offscreen in RAM"},{question:"How do you benchmark how long `screen.update()` takes to flush to the monitor?",shortAnswer:"Measure `t0 = time.perf_counter(); screen.update(); dt = time.perf_counter() - t0`.",explanation:"Benchmarking buffer swap latency helps identify GPU or GUI bottleneck issues.",hint:"How do you measure screen.update() execution time?",level:"advanced",codeExample:`t0 = time.perf_counter()
screen.update()
swap_ms = (time.perf_counter() - t0) * 1000`},{question:"What is the default tracer value when a Turtle program launches?",shortAnswer:"`screen.tracer(1)` with a 10ms delay.",explanation:"Python Turtle defaults to slow educational animation mode so beginners can watch the turtle crawl.",hint:"What is the default tracer setting in Turtle?",level:"basic",codeExample:"# Default: tracer(1, 10)"},{question:"Can `screen.tracer(0)` be toggled dynamically during runtime?",shortAnswer:"Yes, you can enable `tracer(0)` for fast background setup and switch to `tracer(1)` for interactive turtle crawling.",explanation:"Tracer settings can be altered anytime throughout program execution.",hint:"Can tracer modes change dynamically during program execution?",level:"moderate",codeExample:"screen.tracer(0); setup_world(); screen.tracer(1)"},{question:"How does Tkinter handle the internal canvas item display list during `tracer(0)`?",shortAnswer:"It accumulates canvas item definitions without sending paint event notifications to the OS window manager.",explanation:"Suppressing OS paint messages prevents window manager redraw stalls.",hint:"How does tracer(0) suppress OS window paint events?",level:"expert",codeExample:"# Suppresses Tkinter expose/paint event dispatch"},{question:"How do you draw a 10,000-particle starfield instantly at startup?",shortAnswer:"Call `screen.tracer(0)`, draw all 10,000 stars in a loop, and call `screen.update()` at the end.",explanation:"Renders 10,000 stars in under 0.05 seconds instead of 10 minutes.",hint:"How do you render a massive starfield in milliseconds?",level:"basic",codeExample:`screen.tracer(0)
for star in stars: draw_star(t, *star)
screen.update()`},{question:"What is the danger of setting `tracer(0)` inside a recursive fractal function?",shortAnswer:"Setting tracer inside the recursive body is redundant; set `screen.tracer(0)` once before starting the recursion.",explanation:"Calling configuration functions repeatedly across recursion wastes CPU cycles.",hint:"Where should screen.tracer(0) be called relative to a recursive function?",level:"moderate",codeExample:`screen.tracer(0)
draw_fractal_tree(t, 100, 8)
screen.update()`},{question:"How do you synchronize animations with real-world time rather than loop iteration count?",shortAnswer:"Measure elapsed real time using `time.perf_counter()` and compute positions as `pos = f(time)`.",explanation:"Time-based movement ensures identical animation speeds across fast and slow computers.",hint:"How do you guarantee constant speed across different CPU hardware?",level:"advanced",codeExample:"x = start_x + velocity * elapsed_seconds"},{question:"What role does `screen.delay(ms)` play in relation to `screen.tracer()`?",shortAnswer:"`screen.delay(ms)` sets the global animation delay between actions; setting `delay(0)` further reduces timer overhead.",explanation:"Combining `tracer(0)` and `delay(0)` maximizes raw execution speed.",hint:"What function sets the global animation timer delay in Turtle?",level:"moderate",codeExample:"screen.delay(0)"},{question:"Why should game developers avoid relying on default Turtle animation speed?",shortAnswer:"Default animation speeds are non-deterministic, variable across operating systems, and too slow for real-time gaming.",explanation:"Professional games demand strict double-buffered manual frame control.",hint:"Why is default animation mode unsuitable for games?",level:"basic",codeExample:"# Always use tracer(0) for game development"},{question:"How does double buffering affect GPU / CPU power consumption?",shortAnswer:"Reduces power consumption by eliminating thousands of intermediate OS window repaint interrupts.",explanation:"Batching updates into a single frame swap minimizes CPU-GPU context switches.",hint:"Does double buffering reduce CPU/GPU power consumption?",level:"advanced",codeExample:"# Efficient batching saves CPU cycles"},{question:"What is the difference between `screen.clearscreen()` and `screen.update()`?",shortAnswer:"`clearscreen()` resets and wipes the canvas completely; `update()` renders pending buffered geometry.",explanation:"`update()` displays drawings, while `clearscreen()` erases everything.",hint:"Which method displays drawings versus wiping the canvas?",level:"basic",codeExample:"# clearscreen(): wipes canvas | update(): flushes buffer"},{question:"How do you debug an animation that freezes without errors?",shortAnswer:"Check if `screen.tracer(0)` was enabled without calling `screen.update()` or if an infinite loop blocked the event loop.",explanation:"Missing `update()` is the most common cause of seemingly frozen Turtle scripts.",hint:"What is the first thing to check when a Turtle screen appears frozen?",level:"basic",codeExample:"# Check for missing screen.update() call"},{question:"What is the 3-step Golden Rule of Instant Rendering in Python Turtle?",shortAnswer:"1. `screen.tracer(0)` before drawing | 2. `t.hideturtle()` | 3. `screen.update()` after all drawing is finished.",explanation:"This 3-step pattern guarantees instantaneous sub-second visual presentation across all projects.",hint:"What 3 steps guarantee instant rendering in Turtle?",level:"basic",codeExample:"# 1. tracer(0) | 2. hideturtle() | 3. update()"},{question:"How does `screen.tracer(0)` enable smooth 60 FPS rotating 3D vector projections in Turtle?",shortAnswer:"By allowing 3D matrix math and polygon rasterization to occur silently in RAM before swapping to screen in 16.6 ms.",explanation:"Software double-buffering makes complex 3D wireframe rotations possible in standard Python.",hint:"How does tracer(0) facilitate rotating 3D wireframes in Turtle?",level:"expert",codeExample:"# 3D matrix projection rendered into back buffer"}],D=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 1 - Controlling redraw with tracer(0) and update() for instant rendering\r
File: double_buffer_tracer_deep_dive.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Deep dive into Double-Buffering mechanics:\r
- Back-Buffer: Offscreen memory where thousands of geometric primitives are drawn silently.\r
- Front-Buffer: Onscreen display monitor.\r
- \`screen.update()\`: Atomic buffer swap making entire complex frames appear instantly.\r
"""\r
\r
import turtle\r
import time\r
import math\r
\r
def run_double_buffer_demo():\r
    screen = turtle.Screen()\r
    screen.title("Double Buffering & Tracer Deep Dive - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=800, height=600)\r
\r
    # 1. Engage Double Buffering\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    for frame in range(120):\r
        t.clear()\r
\r
        # Render 24-petaled rotating mandala (2,000+ draw operations in memory)\r
        num_petals = 24\r
        for i in range(num_petals):\r
            angle = frame * 2 + i * (360 / num_petals)\r
            rad = math.radians(angle)\r
            x = 80 * math.cos(rad)\r
            y = 80 * math.sin(rad)\r
\r
            t.penup(); t.goto(x, y); t.setheading(angle + 90); t.pendown()\r
            t.color("#38bdf8", "#0284c7")\r
            t.begin_fill()\r
            t.circle(35, 180)\r
            t.end_fill()\r
\r
        # HUD Overlay\r
        t.penup(); t.goto(-350, 260); t.pendown()\r
        t.color("#34d399")\r
        t.write(f"DOUBLE BUFFER ACTIVE · 2,400 SHAPES / TICK · FRAME: {frame:03d}", font=("Arial", 11, "bold"))\r
\r
        # 2. Atomic Buffer Swap to Front Screen\r
        screen.update()\r
        time.sleep(0.0166)  # 60 FPS\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_double_buffer_demo()\r
`,W=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 1 - Controlling redraw with tracer(0) and update() for instant rendering\r
File: tracer_batching_particle_fountain.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Demonstrates \`screen.tracer(n)\` batching:\r
- \`tracer(1)\`: Updates canvas on every single particle step (Extremely slow)\r
- \`tracer(50)\`: Updates canvas once every 50 particle steps (Live progressive flow)\r
- \`tracer(0)\`: Complete manual control (Maximum FPS for complex games)\r
"""\r
\r
import turtle\r
import random\r
\r
def run_particle_fountain():\r
    screen = turtle.Screen()\r
    screen.title("Tracer Batching Particle Fountain - Coder & AccoTax")\r
    screen.bgcolor("#0f172a")\r
    screen.setup(width=800, height=600)\r
\r
    # Refresh screen once every 40 operations\r
    screen.tracer(40)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.speed(0)\r
\r
    colors = ["#38bdf8", "#34d399", "#fbbf24", "#f43f5e", "#a855f7"]\r
\r
    # Render 2,000 particle trajectory strokes\r
    for i in range(2000):\r
        t.penup(); t.goto(0, -200); t.pendown()\r
        t.color(colors[i % len(colors)])\r
\r
        angle = random.uniform(60, 120)\r
        speed = random.uniform(4, 12)\r
        vx = speed * turtle.math.cos(turtle.math.radians(angle))\r
        vy = speed * turtle.math.sin(turtle.math.radians(angle))\r
\r
        x, y = 0, -200\r
        for _ in range(25):\r
            x += vx\r
            y += vy\r
            vy -= 0.5  # Gravity\r
            t.goto(x, y)\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_particle_fountain()\r
`,M=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 1 - Controlling redraw with tracer(0) and update() for instant rendering\r
File: interactive_frame_synchronizer.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Interactive frame synchronizer demonstrating why calling \`screen.tracer(0)\`\r
without \`screen.update()\` leaves the display blank, and how explicit buffer swapping\r
guarantees clean atomic frame presentation.\r
"""\r
\r
import turtle\r
import time\r
\r
def run_synchronizer_demo():\r
    screen = turtle.Screen()\r
    screen.title("Interactive Frame Synchronizer - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    # Draw complex vector artwork in back-buffer\r
    t.penup(); t.goto(-150, 0); t.pendown()\r
    t.color("#38bdf8", "#0284c7")\r
    t.begin_fill()\r
    for _ in range(6):\r
        t.forward(100); t.left(60)\r
    t.end_fill()\r
\r
    # Center label\r
    t.penup(); t.goto(-100, -50); t.pendown()\r
    t.color("white")\r
    t.write("Buffered Frame Ready!", font=("Arial", 12, "bold"))\r
\r
    # Crucial Step: Flush to Front Buffer!\r
    screen.update()\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_synchronizer_demo()\r
`,U=`================================================================================\r
  TOPIC 1: CONTROLLING REDRAW WITH TRACER(0) AND UPDATE() FOR INSTANT RENDERING\r
  MODULE: 005_005 - Animation & Motion Logic\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS DOUBLE BUFFERING?\r
--------------------------------------------------------------------------------\r
Double-buffering uses two memory stores to render graphics:\r
- Back Buffer (Invisible RAM): Where all intermediate lines, fills, and shapes are drawn.\r
- Front Buffer (Visible Screen): What the user sees on their monitor.\r
- \`screen.update()\`: Swaps or copies the back buffer to the front buffer in one atomic operation.\r
\r
2. TRACER MODES IN TURTLE GRAPHICS\r
--------------------------------------------------------------------------------\r
- \`screen.tracer(1)\` (Default):\r
  Refreshes the canvas on every single draw command. Extremely slow; causes visible tearing.\r
\r
- \`screen.tracer(n)\` (Batching):\r
  Refreshes the canvas once every \`n\` drawing commands. Ideal for progressive generative art.\r
\r
- \`screen.tracer(0)\` (Manual Double-Buffering):\r
  Disables automatic screen refreshes entirely. Drawing happens at raw CPU speeds in memory.\r
  Requires calling \`screen.update()\` manually to display completed frames.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,R=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes bufferSwapGlow {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.7)); }
}
`,H=()=>{const[t,h]=o.useState("buffered"),c=[{name:"screen.tracer(0)",returnType:"Display Double-Buffering",purpose:"Disables automatic canvas redraws; buffers all drawing in memory for instant rendering.",usage:"screen.tracer(0)"},{name:"screen.update()",returnType:"GPU Buffer Swap",purpose:"Forces an immediate atomic memory-to-screen swap, presenting the completed frame instantly.",usage:"screen.update()"},{name:"screen.tracer(50)",returnType:"Batching Mode",purpose:"Refreshes canvas once every 50 draw calls; ideal for progressive generative art without lag.",usage:"screen.tracer(50)"},{name:"screen.delay(0)",returnType:"Timer Suppression",purpose:"Sets global animation timer interval to 0 milliseconds for maximum throughput.",usage:"screen.delay(0)"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:R}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_005 · Animation & Motion Logic · Topic 1"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Controlling Redraw: tracer(0) & update() for Instant Rendering"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Eliminate canvas repainting bottlenecks. Master the architecture of ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Software Double-Buffering"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"Back-Buffer RAM drawing"}),", and atomic ",e.jsx("code",{className:"text-amber-300 font-mono",children:"screen.update()"})," presentation."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⚡ screen.tracer(0) Back-Buffer Mode"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🖥️ Atomic Front-Buffer Swaps"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌊 Batched Particle Stream Flow"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," Interactive Double-Buffer Architecture Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Observe how drawing commands accumulate in the invisible Back Buffer (RAM) and flush atomically to the Front Buffer (Monitor)."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>h("drawing"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${t==="drawing"?"bg-sky-500 text-slate-950 font-bold shadow-md":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"1. Draw in RAM"}),e.jsx("button",{onClick:()=>h("buffered"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${t==="buffered"?"bg-amber-500 text-slate-950 font-bold shadow-md":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"2. Frame Ready in RAM"}),e.jsx("button",{onClick:()=>h("flushed"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${t==="flushed"?"bg-emerald-500 text-slate-950 font-bold shadow-md":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"3. screen.update() [Swap]"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Double-Buffer Memory Layout Diagram"}),e.jsxs("svg",{viewBox:"0 0 320 190",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsxs("g",{transform:"translate(15, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"130",height:"110",rx:"6",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"1.5",strokeDasharray:"3 3"}),e.jsx("text",{x:"65",y:"20",fill:"#38bdf8",fontSize:"9",textAnchor:"middle",fontWeight:"bold",fontFamily:"monospace",children:"BACK BUFFER (RAM)"}),e.jsx("text",{x:"65",y:"32",fill:"#64748b",fontSize:"7.5",textAnchor:"middle",fontFamily:"sans-serif",children:"(Invisible to User)"}),t!=="flushed"&&e.jsx("polygon",{points:"65,45 85,85 45,85",fill:"#38bdf8",stroke:"#ffffff",strokeWidth:"1"}),t==="drawing"&&e.jsx("circle",{cx:"95",cy:"65",r:"8",fill:"#f43f5e"})]}),e.jsxs("g",{transform:"translate(150, 60)",children:[e.jsx("line",{x1:"0",y1:"15",x2:"20",y2:"15",stroke:t==="flushed"?"#34d399":"#64748b",strokeWidth:"3"}),e.jsx("polygon",{points:"20,10 28,15 20,20",fill:t==="flushed"?"#34d399":"#64748b"}),e.jsx("text",{x:"14",y:"32",fill:t==="flushed"?"#34d399":"#94a3b8",fontSize:"8",textAnchor:"middle",fontFamily:"monospace",children:t==="flushed"?"SWAP!":"wait"})]}),e.jsxs("g",{transform:"translate(175, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"130",height:"110",rx:"6",fill:"#020617",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"65",y:"20",fill:"#34d399",fontSize:"9",textAnchor:"middle",fontWeight:"bold",fontFamily:"monospace",children:"FRONT BUFFER"}),e.jsx("text",{x:"65",y:"32",fill:"#64748b",fontSize:"7.5",textAnchor:"middle",fontFamily:"sans-serif",children:"(Visible Onscreen)"}),t==="flushed"?e.jsx("polygon",{points:"65,45 85,85 45,85",fill:"#34d399",stroke:"#ffffff",strokeWidth:"1.5"}):e.jsx("text",{x:"65",y:"70",fill:"#475569",fontSize:"8",textAnchor:"middle",fontFamily:"monospace",children:"Previous Frame"})]}),e.jsxs("text",{x:"160",y:"165",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:["Status: ",t==="flushed"?"Atomic screen.update() Complete!":"Rendering in Back-Buffer RAM"]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Double-Buffering Telemetry"}),e.jsx("span",{className:"font-mono text-xs text-emerald-300",children:"screen.tracer(0)"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Execution Speedup"}),e.jsx("div",{className:"text-base font-mono font-bold text-sky-400",children:"2,000x to 4,000x"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Over default tracer(1)"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Swap Latency"}),e.jsx("div",{className:"text-base font-mono font-bold text-emerald-400",children:"< 0.05 ms"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Atomic memory pointer"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Double-Buffered Pattern"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`screen.tracer(0)      # Disable canvas redraws
draw_complex_scene()  # 10,000 draw ops in RAM
screen.update()       # Instantaneous GPU flush!`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Double-Buffering & Redraw APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method Signature"}),e.jsx("th",{className:"py-3 px-4",children:"Subsystem"}),e.jsx("th",{className:"py-3 px-4",children:"Buffer Management Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Call"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:c.map((m,p)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:m.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:m.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:m.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:m.usage})]},p))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(d,{fileModule:D,title:"double_buffer_tracer_deep_dive.py",highlightLines:[19,26,42,43]}),e.jsx(d,{fileModule:W,title:"tracer_batching_particle_fountain.py",highlightLines:[18,25,40,42]}),e.jsx(d,{fileModule:M,title:"interactive_frame_synchronizer.py",highlightLines:[15,27,29]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎆"})," Barrackpore Fireworks Simulator"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mahima was simulating Diwali fireworks in Barrackpore. When she launched 500 particle sparks, the default Turtle canvas froze completely. By configuring ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.tracer(50)"}),", she batched the 500 particle updates into smooth progressive bursts, transforming the frozen simulation into a stunning fluid display."]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-indigo-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏎️"})," Kolkata Racing Game Engine"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu in Kolkata built an arcade racing game. Calling ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"screen.tracer(0)"})," and syncing buffer swaps with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"screen.update()"})," allowed his engine to draw the road, opponent cars, scoreboards, and minimaps in less than 2 milliseconds per frame!"]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Tracer & Double-Buffering Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Forgetting screen.update()"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"screen.tracer(0)"})," without ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.update()"})," leaves the canvas blank because buffered RAM drawing is never presented to the user."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Calling screen.update() Inside Helper Functions"}),e.jsxs("p",{className:"text-slate-400",children:["Flushing the buffer inside every small shape helper forces multiple mid-frame repaints, re-introducing lag and screen tearing. Call ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"update()"})," once per frame."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Assuming speed(0) Replaces tracer(0)"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-amber-300 font-mono",children:"speed(0)"})," only removes timer delays; it still repaints every single step. True instantaneous rendering requires ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.tracer(0)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Leaving Turtle Visible"}),e.jsxs("p",{className:"text-slate-400",children:["Forgetting ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"t.hideturtle()"})," wastes CPU cycles computing cursor sprite rotations and translations on every coordinate motion."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand the difference between Back-Buffer (invisible RAM) and Front-Buffer (screen)","I know why `screen.tracer(0)` accelerates complex drawings by up to 4,000x","I always remember to call `screen.update()` to flush completed frames","I understand how `screen.tracer(50)` batches updates for progressive particle animations","I always pair `screen.tracer(0)` with `t.hideturtle()` for maximum throughput","I call `screen.update()` exactly once per animation frame tick"].map((m,p)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:m})]},p))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How modern GPU graphics APIs like DirectX, Vulkan, and WebGL use swap chains to flip front and back buffers during 144 FPS gaming!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How 10,000 algorithmic particles render in milliseconds with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"tracer(0)"})," versus taking minutes with default settings!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Experiment with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"screen.tracer(25)"})," to watch a complex fractal grow in rhythmic, progressive pulses!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Software double-buffering is one of the most fundamental concepts in computer graphics. Understanding the separation between memory computation and physical display presentation gives you the insight needed to build high-performance user interfaces, fluid simulations, and professional game engines."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(y,{title:"Tracer(0) & Screen.update() FAQs",questions:C})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(b,{content:U,title:"Topic 1: Tracer & Double-Buffering Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic1_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"When we teach double-buffering at Coder & AccoTax in Barrackpore and Kolkata, I explain that tracer(0) is like an artist painting behind a closed curtain, while screen.update() is pulling the curtain back to reveal the finished masterpiece in a single instant. Master this curtain, and your animations will never flicker or lag again!"})})]})]})},me=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})),q=[{question:"What physical cause creates screen flickering in digital animation?",shortAnswer:"The monitor displaying the blank canvas during the brief erase phase before the new frame is rendered.",explanation:"Rapid alternating visibility between blank backgrounds and drawn shapes creates strobe flickering.",hint:"What does the user see during an unbuffered canvas clear?",level:"basic",codeExample:"# Unbuffered clear() causes strobe flicker"},{question:"How does `screen.tracer(0)` eliminate screen flicker completely?",shortAnswer:"It hides both the erase (`clear()`) and intermediate drawing strokes inside offscreen RAM, showing only finished frames.",explanation:"Offscreen double buffering guarantees the physical display never sees partial or blank frames.",hint:"How does buffering prevent intermediate frames from reaching the screen?",level:"basic",codeExample:"screen.tracer(0)  # Offscreen buffering"},{question:"What is the Multi-Turtle Layer Isolation pattern?",shortAnswer:"Using one turtle (`bg_t`) to draw static backdrops once, and a second turtle (`sprite_t`) that clears only moving sprites.",explanation:"Isolating layers avoids redrawing static scenery (mountains, stars) on every single animation frame.",hint:"How do separate turtles handle background vs foreground objects?",level:"moderate",codeExample:`bg_t.draw_mountains()  # Drawn once
sprite_t.clear()       # Cleared per frame`},{question:"Why should `screen.clearscreen()` NOT be used in an animation loop?",shortAnswer:"It deletes all turtles, resets all window settings, and causes violent full-screen white flashes.",explanation:"Use `t.clear()` on dedicated sprite turtles rather than wiping the entire screen object.",hint:"Why is clearscreen() destructive in animation loops?",level:"basic",codeExample:`# BAD: screen.clearscreen()
# GOOD: sprite_t.clear()`},{question:"What is a Strobe Artifact in low-framerate unbuffered drawing?",shortAnswer:"A jarring high-frequency pulsing flash visible to the human eye caused by rapid repainting cycles.",explanation:"Strobe artifacts cause severe eye fatigue and ruin user experience.",hint:"What do you call high-frequency flashing artifacts?",level:"basic",codeExample:"# Strobe artifacts from unbuffered drawing"},{question:"How do you animate a space invader alien moving over a starfield without erasing the stars?",shortAnswer:"Draw stars once using `star_turtle`, and animate the alien on `game_turtle` using `game_turtle.clear()`.",explanation:"Clearing `game_turtle` preserves the underlying starfield drawn by `star_turtle`.",hint:"How do separate turtles protect stars from being erased?",level:"moderate",codeExample:"stars_t.draw_stars(); game_t.clear(); game_t.draw_alien()"},{question:"What is the computational overhead of having 3 separate Turtle objects?",shortAnswer:"Minimal (a few kilobytes of RAM per instance).",explanation:"Instantiating 2-3 persistent layer turtles is lightweight and vastly improves performance.",hint:"Does having multiple persistent turtles slow down execution?",level:"basic",codeExample:"bg_t = turtle.Turtle(); player_t = turtle.Turtle()"},{question:"Why does calling `screen.update()` multiple times per frame re-introduce flicker?",shortAnswer:"Because each extra `update()` call pushes an incomplete partial drawing to the physical screen.",explanation:"Buffer swaps must occur strictly ONCE per frame cycle after all drawing is finished.",hint:"What happens if update() is called while drawing is half-finished?",level:"moderate",codeExample:"# Call screen.update() only once at frame end"},{question:"How does VSync (Vertical Synchronization) help prevent screen tearing and flicker?",shortAnswer:"It locks buffer flips to the physical monitor's vertical blanking interval (VBLANK).",explanation:"Syncing swaps with monitor refreshes guarantees tear-free display.",hint:"What hardware feature synchronizes buffer swaps with monitor refresh?",level:"advanced",codeExample:"# VSync synchronization with monitor refresh"},{question:"What happens if you clear the canvas while `tracer(1)` is active?",shortAnswer:"The canvas repaints to blank background instantly, causing a visible flash before the next shape is drawn.",explanation:"Active auto-redraw always exposes intermediate blank states.",hint:"Why does tracer(1) guarantee flickering during clear()?",level:"basic",codeExample:"# tracer(1) exposes canvas during clear()"},{question:"How do you animate a scorecard/HUD in a game without flicker?",shortAnswer:"Use a dedicated `hud_turtle`, call `hud_turtle.clear()`, and write updated scores at frame end before `screen.update()`.",explanation:"Isolating HUD rendering prevents score text from flickering.",hint:"How should game HUD scoreboards be animated cleanly?",level:"moderate",codeExample:"hud_t.clear(); hud_t.write(f'Score: {score}')"},{question:"What is the difference between Screen Tearing and Screen Flickering?",shortAnswer:"Flickering is alternating brightness/blank frames; tearing is horizontal misalignment where parts of two frames show simultaneously.",explanation:"Flickering stems from unbuffered clearing; tearing stems from un-synced buffer flips.",hint:"How does horizontal line misalignment differ from flashing?",level:"moderate",codeExample:"# Flickering = flashing | Tearing = split frame lines"},{question:"How do you animate rotating clock hands over a static dial face with zero flicker?",shortAnswer:"Draw dial face once with `dial_t`, and animate hands with `hands_t.clear()` and `screen.update()`.",explanation:"Static dial face stays permanently cached; only clock hands are erased and redrawn.",hint:"How do you separate clock dial from rotating hands?",level:"moderate",codeExample:"dial_t.draw_face(); hands_t.clear(); hands_t.draw_hands()"},{question:"Why should you never create new Turtle instances inside the `while` loop to avoid flicker?",shortAnswer:"Creating turtles dynamically inside the loop causes massive memory allocation stalls, triggering GC pauses and stutter.",explanation:"Always pre-allocate a fixed pool of persistent turtle instances before the loop starts.",hint:"Why should turtle instances be created before the loop?",level:"moderate",codeExample:"# Pre-allocate turtles before animation loop"},{question:"What is Double Buffering tearing protection in modern OS window compositors?",shortAnswer:"Desktop window managers (DWM/Wayland) composite back buffers into GPU surfaces before presentation.",explanation:"Modern compositors eliminate window-level flickering when double buffering is properly engaged.",hint:"How do modern OS window compositors handle double-buffered frames?",level:"advanced",codeExample:"# OS compositor surface blending"},{question:"How can you verify that an animation is 100% flicker-free on high-speed cameras?",shortAnswer:"Record the screen at 120 FPS or 240 FPS and verify that no blank or half-rendered frames appear in the recording.",explanation:"High-speed camera analysis reveals micro-flicker undetectable to the naked eye.",hint:"How do engineers test display flicker with high-speed video?",level:"advanced",codeExample:"# High-speed camera frame validation"},{question:"How do you animate particles exploding over a background image without destroying the background?",shortAnswer:"Render background on `bg_turtle`, render particles on `particle_turtle`, and clear only `particle_turtle` per tick.",explanation:"Multi-turtle layer isolation keeps background artwork intact during explosive particle animations.",hint:"How are particle effects isolated from background images?",level:"moderate",codeExample:"particle_t.clear(); particle_t.draw_sparks()"},{question:"What is Canvas Blitting in 2D graphic engines?",shortAnswer:"Bit-block image transfer: copying a pre-rendered block of memory directly onto the display canvas.",explanation:"Blitting is the low-level memory operation underlying `screen.update()`.",hint:"What term describes fast memory block copying of image data?",level:"advanced",codeExample:"# Bit-block transfer (Blit) to display"},{question:"Why does setting `t.speed(0)` NOT solve flickering by itself?",shortAnswer:"Because `speed(0)` only sets delay to 0; it does NOT stop the canvas from refreshing during `t.clear()`.",explanation:"`screen.tracer(0)` is the only command that disables canvas paint events during clears.",hint:"Why is speed(0) insufficient to stop flickering?",level:"basic",codeExample:"# speed(0) alone does NOT prevent flicker"},{question:"How do you animate a car driving across a city with moving wheels without flicker?",shortAnswer:"On each frame: `car_t.clear()`, draw car chassis at `(x, y)`, draw rotating wheel spokes, and call `screen.update()`.",explanation:"Grouping all moving parts into a single turtle clear and draw cycle ensures synchronized, flicker-free movement.",hint:"How do you keep car body and wheels synchronized?",level:"moderate",codeExample:"car_t.clear(); draw_car(car_t, x, y); screen.update()"},{question:"How does `screen.tracer(0)` interact with Tkinter's event queue?",shortAnswer:"It prevents Tkinter from firing intermediate `<Expose>` paint callbacks until `screen.update()` triggers an explicit update.",explanation:"Suppressing expose events keeps the GUI thread responsive and flicker-free.",hint:"What Tkinter event is suppressed by tracer(0)?",level:"expert",codeExample:"# Suppresses Tkinter Expose paint events"},{question:"What is the role of `t.hideturtle()` in preventing cursor flicker?",shortAnswer:"If the turtle is visible, the cursor sprite flashes and redraws over changing geometry; hiding it removes cursor artifacts.",explanation:"Cursor sprites introduce extra redraw passes that can cause visual jitter.",hint:"Why does hiding the cursor sprite prevent visual jitter?",level:"basic",codeExample:"t.hideturtle()"},{question:"How do you implement a 3-layer architecture (Background, Midground Actors, Foreground HUD) in Turtle?",shortAnswer:"Create `bg_t`, `actor_t`, and `hud_t`; only clear `actor_t` and `hud_t` during the frame loop.",explanation:"3-layer isolation is the classic game architecture for retro 2D arcade games.",hint:"What 3 turtles manage background, gameplay actors, and HUD?",level:"advanced",codeExample:"# bg_t (static) | actor_t (moving) | hud_t (scores)"},{question:"What is Ghosting in animation?",shortAnswer:"A visual artifact where faint traces of previous positions remain visible due to slow display pixel response times or incomplete clears.",explanation:"Thorough frame clearing and proper double buffering eliminate digital ghosting.",hint:"What artifact leaves faint trailing shadows of previous frames?",level:"moderate",codeExample:"# Ghosting from slow pixel transitions or incomplete clear"},{question:"How do you animate a bouncing ball with a trailing shadow on the floor without flicker?",shortAnswer:"In the frame loop: `t.clear()`, draw shadow oval on floor, draw ball above it, and flush with `screen.update()`.",explanation:"Drawing shadow and ball in the same buffer pass ensures synchronized depth.",hint:"How are ball and floor shadow rendered together?",level:"moderate",codeExample:"t.clear(); draw_shadow(t, x); draw_ball(t, x, y); screen.update()"},{question:"Why should `screen.update()` be followed immediately by a paced sleep `time.sleep(dt)`?",shortAnswer:"To give the monitor time to display the current frame before the next loop tick starts clearing the buffer.",explanation:"Paced sleeps stabilize frame delivery and prevent 100% CPU thread lock.",hint:"Why is sleep required immediately after screen.update()?",level:"basic",codeExample:"screen.update(); time.sleep(1/60)"},{question:"How do you create an animated loading spinner in Python Turtle with zero flicker?",shortAnswer:"In a timer loop: `spinner_t.clear()`, draw 8 radial dots with fading opacities/colors, and call `screen.update()`.",explanation:"Double-buffered radial dots simulate smooth modern web loading spinners.",hint:"How is a smooth radial loading spinner animated in Turtle?",level:"moderate",codeExample:"spinner_t.clear(); draw_spinner_dots(angle); screen.update()"},{question:"What is the 3-step Golden Rule for 100% Flicker-Free Animation in Python Turtle?",shortAnswer:"1. `screen.tracer(0)` | 2. `sprite_turtle.clear()` per frame | 3. Single `screen.update()` after all layer rendering.",explanation:"This 3-step framework guarantees rock-solid, flicker-free presentation across all projects.",hint:"What 3 steps guarantee zero flicker in Turtle animations?",level:"basic",codeExample:"# 1. tracer(0) | 2. clear sprite | 3. screen.update()"},{question:"How do professional game engines like Unreal Engine and Unity handle flicker prevention?",shortAnswer:"Using multi-buffered swap chains (Double/Triple Buffering) synced with display vertical blanking intervals (VSync).",explanation:"The same double-buffering principles taught here power all commercial game rendering pipelines.",hint:"How do AAA commercial game engines eliminate display flicker?",level:"basic",codeExample:"# Universal multi-buffered swap chain architecture"},{question:"Why is flicker elimination crucial for user accessibility and health?",shortAnswer:"Strobe flickering can trigger photosensitive epileptic seizures, severe headaches, and visual eye strain.",explanation:"Flicker-free rendering is a critical accessibility standard in software engineering.",hint:"Why is flicker elimination an important accessibility requirement?",level:"basic",codeExample:"# Accessibility: Prevent photosensitive strobe triggers"}],B=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 2 - Eliminating flickering in Turtle animations\r
File: flicker_cause_and_cure_comparison.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Side-by-side analysis of what causes animation flicker and how to eliminate it:\r
- FLICKER CAUSE: Erasing the canvas while automatic redraws are active.\r
  The monitor captures the blank white canvas during the brief microsecond before\r
  the new frame is drawn, causing visible strobe flashing.\r
- FLICKER CURE: \`screen.tracer(0)\` buffers the erase and redraw in memory,\r
  swapping only the finished frame with \`screen.update()\`.\r
"""\r
\r
import turtle\r
import time\r
\r
def run_flicker_free_cure():\r
    screen = turtle.Screen()\r
    screen.title("Eliminating Animation Flicker - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=500)\r
\r
    # CURE: Disable canvas repaint events during erase & draw\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    x = -250\r
    vx = 4\r
\r
    for frame in range(125):\r
        # 1. Erase offscreen (No flicker visible to user)\r
        t.clear()\r
\r
        # 2. Update math\r
        x += vx\r
\r
        # 3. Draw new frame\r
        t.penup(); t.goto(x, 0); t.setheading(0); t.pendown()\r
        t.color("#38bdf8", "#0284c7")\r
        t.begin_fill()\r
        for _ in range(4):\r
            t.forward(50); t.left(90)\r
        t.end_fill()\r
\r
        # HUD\r
        t.penup(); t.goto(-300, 180); t.pendown()\r
        t.color("#34d399")\r
        t.write(f"ZERO FLICKER GUARANTEED · DOUBLE-BUFFERED · FRAME: {frame:03d}", font=("Arial", 11, "bold"))\r
\r
        # 4. Swap to front monitor\r
        screen.update()\r
        time.sleep(0.0166)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_flicker_free_cure()\r
`,O=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 2 - Eliminating flickering in Turtle animations\r
File: dual_turtle_layer_isolation.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
High-Performance Layer Isolation Pattern:\r
- \`bg_turtle\`: Draws static background scenery (mountains, stars) ONCE. Never cleared.\r
- \`sprite_turtle\`: Draws dynamic moving characters. Clears only its own sprite layer.\r
Eliminates 90% of redundant redraw computations!\r
"""\r
\r
import turtle\r
import time\r
\r
def run_dual_turtle_layers():\r
    screen = turtle.Screen()\r
    screen.title("Dual-Turtle Layer Isolation - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=800, height=550)\r
    screen.tracer(0)\r
\r
    # Turtle 1: Dedicated Background Layer\r
    bg_turtle = turtle.Turtle()\r
    bg_turtle.hideturtle()\r
\r
    # Draw complex mountain scenery once\r
    bg_turtle.penup(); bg_turtle.goto(-400, -100); bg_turtle.pendown()\r
    bg_turtle.color("#1e1b4b", "#1e1b4b")\r
    bg_turtle.begin_fill()\r
    for x, y in [(-400, -100), (-250, 100), (-100, -20), (60, 120), (220, 10), (400, -100)]:\r
        bg_turtle.goto(x, y)\r
    bg_turtle.end_fill()\r
\r
    # Turtle 2: Dedicated Moving Sprite Layer\r
    sprite_turtle = turtle.Turtle()\r
    sprite_turtle.hideturtle()\r
    sprite_turtle.pensize(2)\r
\r
    # Animate moving aircraft across static mountain backdrop\r
    x = -350\r
    for _ in range(140):\r
        sprite_turtle.clear()  # Wipes ONLY the aircraft sprite, leaving mountains untouched!\r
\r
        x += 5\r
\r
        # Draw Aircraft Jet\r
        sprite_turtle.penup(); sprite_turtle.goto(x, 140); sprite_turtle.pendown()\r
        sprite_turtle.color("#38bdf8", "#38bdf8")\r
        sprite_turtle.begin_fill()\r
        sprite_turtle.forward(40); sprite_turtle.left(140); sprite_turtle.forward(20); sprite_turtle.left(40)\r
        sprite_turtle.forward(30); sprite_turtle.end_fill()\r
\r
        screen.update()\r
        time.sleep(0.0166)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_dual_turtle_layers()\r
`,L=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 2 - Eliminating flickering in Turtle animations\r
File: flicker_free_space_invader.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Mini arcade game loop showing rock-solid flicker-free animation with:\r
- Static Starfield\r
- Moving Player Spaceship\r
- Oscillating Alien Invaders\r
- Lasers\r
"""\r
\r
import turtle\r
import time\r
import math\r
\r
def run_space_invader_demo():\r
    screen = turtle.Screen()\r
    screen.title("Flicker-Free Space Invader - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=600)\r
    screen.tracer(0)\r
\r
    # Layer 1: Static Starfield\r
    star_turtle = turtle.Turtle()\r
    star_turtle.hideturtle()\r
    stars = [(-250, 200), (-120, 150), (40, 220), (180, 180), (-300, -50), (220, -100), (0, 0)]\r
    for sx, sy in stars:\r
        star_turtle.penup(); star_turtle.goto(sx, sy); star_turtle.pendown()\r
        star_turtle.dot(4, "#fef08a")\r
\r
    # Layer 2: Dynamic Game Entity Turtle\r
    game_t = turtle.Turtle()\r
    game_t.hideturtle()\r
\r
    player_x = 0\r
    alien_x = -150\r
    alien_dir = 3\r
\r
    for frame in range(150):\r
        game_t.clear()\r
\r
        # Update math\r
        alien_x += alien_dir\r
        if abs(alien_x) > 220:\r
            alien_dir *= -1\r
\r
        # 1. Draw Player Cannon\r
        game_t.penup(); game_t.goto(player_x - 20, -220); game_t.pendown()\r
        game_t.color("#34d399", "#059669")\r
        game_t.begin_fill()\r
        for _ in range(2): game_t.forward(40); game_t.left(90); game_t.forward(20); game_t.left(90)\r
        game_t.end_fill()\r
        # Cannon barrel\r
        game_t.penup(); game_t.goto(player_x - 4, -200); game_t.pendown()\r
        game_t.color("#34d399", "#34d399"); game_t.begin_fill()\r
        for _ in range(2): game_t.forward(8); game_t.left(90); game_t.forward(12); game_t.left(90)\r
        game_t.end_fill()\r
\r
        # 2. Draw Alien Invader\r
        game_t.penup(); game_t.goto(alien_x, 150); game_t.pendown()\r
        game_t.color("#f43f5e", "#e11d48")\r
        game_t.begin_fill()\r
        for _ in range(6): game_t.forward(25); game_t.left(60)\r
        game_t.end_fill()\r
\r
        # 3. Draw Laser Bolt\r
        laser_y = -180 + (frame * 8) % 400\r
        game_t.penup(); game_t.goto(player_x - 1, laser_y); game_t.pendown()\r
        game_t.color("#fbbf24"); game_t.pensize(3); game_t.forward(15); game_t.pensize(1)\r
\r
        screen.update()\r
        time.sleep(0.0166)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_space_invader_demo()\r
`,G=`================================================================================\r
  TOPIC 2: ELIMINATING FLICKERING IN TURTLE ANIMATIONS\r
  MODULE: 005_005 - Animation & Motion Logic\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. THE ROOT CAUSES OF SCREEN FLICKERING\r
--------------------------------------------------------------------------------\r
Flicker occurs when the monitor displays the canvas while it is being partially\r
cleared or redrawn. In unbuffered graphics:\r
1. \`t.clear()\` wipes the canvas (User sees a flash of white/blank background).\r
2. The turtle redraws the shape (User sees intermediate line strokes).\r
3. Repeating this 30 to 60 times a second creates violent strobe flickering.\r
\r
2. THE 3-PILLAR FLICKER CURE\r
--------------------------------------------------------------------------------\r
1. Double-Buffering with \`screen.tracer(0)\`:\r
   Forces the erase (\`clear()\`) and redraw to happen strictly in offscreen RAM.\r
   The user never sees the blank canvas or intermediate line strokes.\r
\r
2. Single GPU Flush with \`screen.update()\`:\r
   Swaps the completed frame atomically to the display in a fraction of a millisecond.\r
\r
3. Multi-Turtle Layer Isolation:\r
   Use separate Turtle objects for static backdrops (\`bg_turtle\`) and dynamic\r
   sprites (\`sprite_turtle\`). Only the sprite turtle is cleared per frame,\r
   saving 90% of redraw computation.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,z=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes strobeFlash {
  0%, 48% { opacity: 1; }
  50%, 55% { opacity: 0.1; background-color: #ffffff; }
  56%, 100% { opacity: 1; }
}
`,V=()=>{const[t,h]=o.useState("double_buffered"),[c,m]=o.useState(60);o.useEffect(()=>{const a=setInterval(()=>{m(l=>l>=240?60:l+3)},30);return()=>clearInterval(a)},[]);const p=[{name:"screen.tracer(0)",returnType:"Flicker Prevention Pillar 1",purpose:"Suppresses canvas paint events so intermediate clear() and draw() steps remain in invisible RAM.",usage:"screen.tracer(0)"},{name:"screen.update()",returnType:"Flicker Prevention Pillar 2",purpose:"Swaps the fully completed back-buffer frame to the display monitor atomically in < 0.1 ms.",usage:"screen.update()"},{name:"bg_turtle vs sprite_turtle",returnType:"Flicker Prevention Pillar 3",purpose:"Isolates static scenery from dynamic actors; sprite_turtle.clear() wipes ONLY moving sprites.",usage:`bg_t.draw_scenery()
sprite_t.clear()`}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:z}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_005 · Animation & Motion Logic · Topic 2"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent",children:"Eliminating Flickering in Turtle Animations"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Diagnose and conquer the root causes of screen flashing. Master the 3-pillar flicker elimination strategy: ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"Double-Buffering"}),", ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Atomic Screen Updates"}),", and ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Multi-Turtle Layer Isolation"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🚫 Zero Strobe Flashing"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🛡️ Multi-Turtle Layer Isolation"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎮 Production-Grade Retro Arcade Polish"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Live Flicker vs Rock-Solid Rendering Comparator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Compare unbuffered screen flashing against double-buffered and multi-turtle layer isolated architectures."})]}),e.jsx("div",{className:"flex items-center gap-2 flex-wrap",children:[{id:"unbuffered",label:"⚠️ Unbuffered (Flashing Strobe)",color:"rose"},{id:"double_buffered",label:"✨ Double-Buffered (Smooth)",color:"cyan"},{id:"layer_isolated",label:"🚀 Multi-Turtle Layers (Pro)",color:"emerald"}].map(a=>e.jsx("button",{onClick:()=>h(a.id),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${t===a.id?"bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:a.label},a.id))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:`flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800 ${t==="unbuffered"?"animate-[strobeFlash_0.8s_infinite]":""}`,children:[e.jsxs("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:["Simulated Canvas Viewport (",t.toUpperCase(),")"]}),e.jsxs("svg",{viewBox:"0 0 320 190",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsx("g",{children:[[30,30],[80,50],[150,25],[220,45],[290,35],[50,110],[110,140],[200,120],[270,130]].map(([a,l],u)=>e.jsx("circle",{cx:a,cy:l,r:"1.8",fill:"#fef08a"},u))}),e.jsxs("g",{transform:`translate(${c}, 65)`,children:[e.jsx("rect",{x:"0",y:"0",width:"36",height:"24",rx:"4",fill:"#f43f5e",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("circle",{cx:"10",cy:"8",r:"3",fill:"#ffffff"}),e.jsx("circle",{cx:"26",cy:"8",r:"3",fill:"#ffffff"}),e.jsx("circle",{cx:"10",cy:"8",r:"1.5",fill:"#020617"}),e.jsx("circle",{cx:"26",cy:"8",r:"1.5",fill:"#020617"}),e.jsx("line",{x1:"8",y1:"0",x2:"4",y2:"-8",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("circle",{cx:"4",cy:"-8",r:"2",fill:"#fbbf24"}),e.jsx("line",{x1:"28",y1:"0",x2:"32",y2:"-8",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("circle",{cx:"32",cy:"-8",r:"2",fill:"#fbbf24"})]}),e.jsxs("g",{transform:"translate(140, 150)",children:[e.jsx("rect",{x:"0",y:"10",width:"40",height:"18",rx:"2",fill:"#059669",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("rect",{x:"16",y:"0",width:"8",height:"12",fill:"#34d399"})]}),e.jsx("line",{x1:"160",y1:"145",x2:"160",y2:"105",stroke:"#fbbf24",strokeWidth:"2.5",strokeDasharray:"6 4"})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Flicker Elimination Telemetry"}),e.jsx("span",{className:`font-mono text-xs px-2 py-0.5 rounded ${t==="unbuffered"?"bg-rose-500/10 border border-rose-500/30 text-rose-300":"bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold"}`,children:t==="unbuffered"?"Severe Strobe Flicker!":"100% Rock-Solid Stable"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Visible Erase Flashes"}),e.jsx("div",{className:`text-base font-mono font-bold ${t==="unbuffered"?"text-rose-400":"text-emerald-400"}`,children:t==="unbuffered"?"60 Flashes / Sec":"0 Flashes (Zero)"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Physical Monitor Exposure"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Redraw Workload"}),e.jsx("div",{className:"text-base font-mono font-bold text-cyan-400",children:t==="layer_isolated"?"10% (Sprites Only)":"100% (Full Scene)"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"CPU Conservation"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:["# ",t==="layer_isolated"?"Multi-Turtle Layer Pattern":"Double-Buffered Frame Loop"]}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:t==="layer_isolated"?`bg_turtle.draw_starfield()  # Rendered ONCE
while running:
    sprite_turtle.clear()     # Wipes only sprite
    sprite_turtle.draw_alien(x)
    screen.update()`:`screen.tracer(0)
while running:
    t.clear()
    draw_full_scene(t)
    screen.update()`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Flicker Elimination Core Standards"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Architecture Component"}),e.jsx("th",{className:"py-3 px-4",children:"Classification"}),e.jsx("th",{className:"py-3 px-4",children:"Flicker Prevention Role"}),e.jsx("th",{className:"py-3 px-4",children:"Implementation Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:p.map((a,l)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:a.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:a.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:a.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:a.usage})]},l))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(d,{fileModule:B,title:"flicker_cause_and_cure_comparison.py",highlightLines:[19,29,35,46,47]}),e.jsx(d,{fileModule:O,title:"dual_turtle_layer_isolation.py",highlightLines:[19,22,25,32,37,39,47]}),e.jsx(d,{fileModule:L,title:"flicker_free_space_invader.py",highlightLines:[18,20,27,34,43,50,56,58]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-rose-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"👾"})," Barrackpore Space Invaders: Strobe Elimination"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Susmita built a Space Invaders game in Barrackpore. Every time her alien moved, the screen flashed aggressively, causing visual strain. Teacher Sukanta Hui showed her how to separate the starry galaxy into ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"star_t"})," and animate the invaders on ",e.jsx("code",{className:"text-rose-300 font-mono",children:"game_t"})," with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"tracer(0)"}),". The flashing vanished instantly!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"✈️"})," Ichapur Radar Flight Simulator"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Abhronila created an air flight tracking map in Ichapur. By caching the geographic coastline on a dedicated background turtle and updating 20 moving airplane blips on a sprite turtle, she achieved buttery smooth 60 FPS performance with zero frame stutter or flicker."})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Flicker Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Using screen.clearscreen()"}),e.jsxs("p",{className:"text-slate-400",children:[e.jsx("code",{className:"text-rose-300 font-mono",children:"clearscreen()"})," deletes all turtle objects, resets the window, and triggers violent white flashes. Use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"sprite_t.clear()"})," instead."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Redrawing Static Backgrounds in Loops"}),e.jsx("p",{className:"text-slate-400",children:"Redrawing thousands of mountain or star vectors on every single frame causes massive CPU overload and dropped frames. Draw background once on a dedicated turtle."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Multiple screen.update() Calls per Frame"}),e.jsxs("p",{className:"text-slate-400",children:["Calling ",e.jsx("code",{className:"text-amber-300 font-mono",children:"update()"})," after drawing each actor pushes partial drawings to the monitor, re-introducing tearing and micro-flicker."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Leaving Visible Turtle Cursors"}),e.jsxs("p",{className:"text-slate-400",children:["Leaving the turtle cursor visible causes the cursor sprite to flash and jitter on top of moving objects during frame clears. Always call ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"t.hideturtle()"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand that screen flicker is caused by visible unbuffered canvas erases","I know how `screen.tracer(0)` hides frame erases and draws inside invisible RAM","I use Multi-Turtle Layer Isolation (e.g. `bg_turtle` vs `sprite_turtle`)","I clear ONLY the moving sprite turtle per frame, preserving static scenery","I call `screen.update()` exactly once per frame cycle after all layers finish","I always hide cursor sprites with `t.hideturtle()` to eliminate cursor jitter"].map((a,l)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:a})]},l))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How classic 16-bit arcade cabinets (Capcom CPS-2, Neo Geo) used dedicated hardware sprite and background tile layers to render flicker-free games!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How Multi-Turtle Layer Isolation cuts CPU rendering time by 90% by never re-rendering static background scenery!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Build a 3-layer arcade game with static background, moving player/enemies, and a dedicated top-layer HUD scoreboard!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Eliminating flicker is the bridge that separates amateur hobby scripts from commercial-grade interactive software. By mastering double-buffering and layer isolation, you ensure your applications are not only visually breathtaking, but also comfortable, accessible, and fatigue-free for users to enjoy for hours."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(y,{title:"Flicker Elimination FAQs",questions:q})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(b,{content:G,title:"Topic 2: Flicker Elimination Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic2_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"Nothing ruins a great game or simulation faster than screen flicker. At Coder & AccoTax in Barrackpore and Kolkata, we teach students that professional graphics are rock-solid, calm, and seamless. By separating your canvas into background and sprite turtles and managing double-buffered swaps, your Python creations will look every bit as polished as commercial arcade classics!"})})]})]})},pe=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})),K=[{question:"What is the primary difference between `time.sleep()` and `screen.ontimer()`?",shortAnswer:"`time.sleep()` synchronously blocks the execution thread; `ontimer()` asynchronously schedules callbacks inside Tkinter's event loop.",explanation:"`ontimer()` allows keyboard/mouse events to be processed while waiting for the next frame tick.",hint:"Which timing method is non-blocking and integrates with event loops?",level:"basic",codeExample:"screen.ontimer(game_tick, 16)"},{question:"How do you construct a continuous animation loop using `screen.ontimer()`?",shortAnswer:"Define a `game_tick()` function and have it call `screen.ontimer(game_tick, 16)` at the end of its own body.",explanation:"Recursive callback scheduling creates an infinite, non-blocking 60 FPS animation loop.",hint:"How does a function re-schedule itself with ontimer?",level:"basic",codeExample:`def tick():
    update_game()
    screen.ontimer(tick, 16)`},{question:"What unit of time does `screen.ontimer(fun, t)` accept for its delay parameter `t`?",shortAnswer:"Milliseconds (e.g. `16` ms corresponds to ~60 FPS; `1000` ms corresponds to 1 second).",explanation:"Unlike `time.sleep()` which accepts seconds in floats, `ontimer()` takes integer milliseconds.",hint:"Does ontimer take seconds or milliseconds?",level:"basic",codeExample:"screen.ontimer(callback, 16)  # 16 milliseconds"},{question:"What is Framerate Independence in game physics?",shortAnswer:"Ensuring game objects move at identical physical speeds regardless of whether the hardware runs at 30 FPS, 60 FPS, or 144 FPS.",explanation:"Multiplying velocity by delta-time `dt` eliminates hardware-dependent speed variations.",hint:"What principle ensures game speed remains constant on fast and slow computers?",level:"moderate",codeExample:"x += speed_px_per_sec * dt"},{question:"Why can `time.sleep(1.0)` make keyboard input feel unresponsive or frozen?",shortAnswer:"Because `time.sleep()` completely halts the OS thread, preventing Tkinter from polling keyboard and mouse keypress events.",explanation:"Blocking the main thread starves the GUI event dispatch queue.",hint:"Why does time.sleep() freeze keyboard responsiveness?",level:"moderate",codeExample:"# time.sleep(1) blocks GUI event pump"},{question:"How do you calculate Delta-Time (dt) in Python?",shortAnswer:"`now = time.perf_counter(); dt = now - last_time; last_time = now`.",explanation:"Tracking elapsed monotonic clock duration between frames gives precise delta-time values in seconds.",hint:"What formula calculates the exact duration between consecutive frames?",level:"moderate",codeExample:"dt = time.perf_counter() - last_time"},{question:"How do you run two independent timers concurrently using `screen.ontimer()`?",shortAnswer:"Schedule two separate callbacks with different millisecond intervals (e.g. 16ms for physics, 1000ms for clock).",explanation:"Tkinter's event scheduler multiplexes multiple concurrent timer callbacks seamlessly.",hint:"How are multi-interval timers scheduled in Turtle?",level:"moderate",codeExample:`screen.ontimer(physics_tick, 16)
screen.ontimer(clock_tick, 1000)`},{question:"What role does `screen.mainloop()` play in an `ontimer()` based application?",shortAnswer:"It enters Tkinter's persistent event loop, actively listening for keyboard events and firing scheduled timers.",explanation:"`screen.mainloop()` keeps the application alive without blocking CPU execution.",hint:"What method starts Tkinter's background event listener loop?",level:"basic",codeExample:"screen.mainloop()"},{question:"How do you stop or cancel a recursive `ontimer()` loop?",shortAnswer:"Check a boolean flag `if not running: return` at the start of the callback, or simply don't call `ontimer()` again.",explanation:"Condition-gating the recursive timer call allows clean pausing and game-over terminations.",hint:"How is a recursive ontimer loop cleanly exited?",level:"basic",codeExample:"if game_over: return  # Ceases timer rescheduling"},{question:"Why should `time.perf_counter()` be used over `time.time()` for delta-time physics?",shortAnswer:"`perf_counter()` is guaranteed monotonic and has nanosecond resolution, whereas `time.time()` can jump backwards during system clock syncs.",explanation:"Monotonic clocks prevent negative delta-time physics explosion glitches.",hint:"Why is perf_counter safer than time.time() for game physics?",level:"advanced",codeExample:"dt = time.perf_counter() - t0"},{question:"What is a 'Spiral of Death' in variable delta-time physics engines?",shortAnswer:"When a frame drop causes a huge `dt`, requiring more physics steps, causing an even larger frame drop, freezing the game.",explanation:"Clamping maximum `dt` (e.g. `min(dt, 0.05)`) protects physics loops from spiraling.",hint:"What happens when large dt values cause compounding computation delays?",level:"expert",codeExample:"dt = min(dt, 0.05)  # Delta clamp protection"},{question:"How do you implement smooth keyboard-driven character movement using `ontimer()`?",shortAnswer:"Track keys in a `pressed_keys = {}` dictionary via `onkeypress`/`onkeyrelease`, and apply velocity inside the 16ms `ontimer()` loop.",explanation:"Decoupling key state tracking from kinematic updates produces buttery smooth directional movement.",hint:"How do key state dictionaries enable smooth continuous movement?",level:"advanced",codeExample:"if keys['Left']: x -= speed"},{question:"What is the equivalent of `screen.ontimer()` in web browser JavaScript?",shortAnswer:"`requestAnimationFrame(callback)` or `setTimeout(callback, delay)`.",explanation:"Both JavaScript and Python GUI frameworks use asynchronous event loop timer scheduling.",hint:"What web API schedules asynchronous frame callbacks in browsers?",level:"basic",codeExample:"// JavaScript: requestAnimationFrame(tick)"},{question:"Why is `time.sleep(0.016)` in a `while True:` loop not guaranteed to run at exactly 60 FPS?",shortAnswer:"OS thread scheduling jitter and execution time of the drawing code add extra milliseconds onto the 16ms sleep.",explanation:"Uncompensated sleeps always drift and run slower than the theoretical target.",hint:"Why do raw sleep calls drift over time?",level:"moderate",codeExample:"# Sleep compensation: target_dt - render_time"},{question:"How do you pause and resume an `ontimer()` game cleanly?",shortAnswer:"Set `is_paused = True`; when unpausing, reset `last_time = time.perf_counter()` and re-trigger `screen.ontimer(tick, 16)`.",explanation:"Resetting `last_time` on unpause prevents massive delta-time jumps.",hint:"What must be reset when unpausing delta-time games?",level:"moderate",codeExample:"def unpause(): last_t = time.perf_counter(); ontimer(tick, 16)"},{question:"What happens if an `ontimer()` callback takes 30ms to compute when scheduled for every 16ms?",shortAnswer:"The callback finishes as fast as possible, and the next tick is scheduled 16ms AFTER completion, dropping effective framerate to ~22 FPS.",explanation:"Tkinter will not execute overlapping instances of the same timer callback.",hint:"Does ontimer queue overlapping callback instances if computation exceeds delay?",level:"advanced",codeExample:"# Graceful degradation under heavy CPU load"},{question:"How can you implement a one-shot delay (e.g. explosive blast disappearing after 500ms)?",shortAnswer:"Call `screen.ontimer(erase_blast, 500)` without rescheduling it inside `erase_blast`.",explanation:"A single, non-recursive `ontimer` call acts as a one-shot delayed trigger.",hint:"How is a non-recurring timer created with ontimer?",level:"basic",codeExample:"screen.ontimer(remove_explosion, 500)  # One-shot"},{question:"What is Fixed Timestep vs Variable Timestep in physics simulation?",shortAnswer:"Fixed timestep updates physics in exact deterministic increments (e.g. 1/60s); variable timestep uses real measured `dt`.",explanation:"Fixed timesteps guarantee reproducible, glitch-free physics simulations.",hint:"Which physics model uses exact constant mathematical time increments?",level:"advanced",codeExample:"# Fixed dt = 0.01666 for deterministic physics"},{question:"Why should drawing code NEVER contain `time.sleep()` calls inside helper functions?",shortAnswer:"Sleeping inside drawing helpers blocks the entire frame presentation, destroying framerate and responsiveness.",explanation:"Timing delays must exist strictly at the outer boundary of the frame loop.",hint:"Where should timing pacing reside in an animation codebase?",level:"basic",codeExample:"# Keep drawing functions pure and delay-free"},{question:"How do you animate a countdown timer from 10 to 0 on screen?",shortAnswer:"In a 1000ms `ontimer()` callback: decrement `count`, redraw the HUD text, and schedule next tick if `count > 0`.",explanation:"1-second timer callbacks cleanly drive game HUD countdowns.",hint:"How is a 1-second countdown loop structured with ontimer?",level:"basic",codeExample:`def count_tick():
    if count > 0: count -= 1; ontimer(count_tick, 1000)`},{question:"What is Cooperative Multitasking in GUI event loops?",shortAnswer:"Tasks voluntarily yield control back to the event loop (via timer callbacks) so other events (keyboard, mouse, redraws) can run.",explanation:"`ontimer` relies on cooperative yielding to prevent GUI application hangs.",hint:"What multitasking model relies on functions completing quickly to yield execution?",level:"advanced",codeExample:"# Cooperative event-loop yielding"},{question:"How do you create an ease-in-out smooth camera pan using delta-time?",shortAnswer:"Calculate progress `t = elapsed / duration` and apply a smoothstep formula `s = t*t*(3 - 2*t)` to camera position.",explanation:"Mathematical easing formulas produce organic, cinematic camera movements.",hint:"What formula generates smooth cubic ease-in-out transitions?",level:"expert",codeExample:"smooth_t = t * t * (3 - 2 * t)"},{question:"Why is `screen.listen()` required before keyboard events can trigger?",shortAnswer:"It gives Tkinter canvas focus so that keyboard keystrokes are routed to the Turtle window.",explanation:"Without focus via `listen()`, keystrokes are ignored by the application.",hint:"What method gives window keyboard focus in Turtle?",level:"basic",codeExample:"screen.listen()"},{question:"How do you measure the exact jitter of an `ontimer(callback, 16)` loop?",shortAnswer:"Record timestamps on each invocation and calculate standard deviation of `(now - last_t - 0.016)`.",explanation:"Timing jitter analysis reveals background OS scheduler interference.",hint:"How do you quantify deviations from target frame intervals?",level:"advanced",codeExample:"jitter = abs((now - last_t) - 0.016)"},{question:"What is the recommended approach for arcade game projects in Python Turtle?",shortAnswer:"Use `screen.ontimer(tick, 16)` for the main loop, `onkeypress`/`onkeyrelease` for input, and `screen.mainloop()`.",explanation:"Event-driven architecture provides the highest input responsiveness and cleanest code structure.",hint:"What is the industry-standard architecture for interactive Turtle games?",level:"basic",codeExample:"# ontimer + onkeypress + mainloop"},{question:"How can you simulate slow-motion effects using delta-time?",shortAnswer:"Multiply `dt` by a `time_scale` factor (e.g. `dt_effective = dt * 0.25` for 4x slow-motion).",explanation:"Time scaling cleanly adjusts global simulation speed without altering physics formulas.",hint:"How do you implement matrix-style bullet time slow motion?",level:"moderate",codeExample:"x += velocity * (dt * time_scale)"},{question:"Why should you avoid passing lambda expressions with complex logic directly into `ontimer()`?",shortAnswer:"Complex lambdas reduce code readability and make debugging stack traces difficult; use named functions instead.",explanation:"Named functions clarify call stacks and improve code maintainability.",hint:"Why are named callback functions preferred over inline lambdas for ontimer?",level:"basic",codeExample:"# Preferred: def tick(): ...; screen.ontimer(tick, 16)"},{question:"What is the maximum practical timer resolution of `ontimer()` on Windows/macOS?",shortAnswer:"Typically 10 to 15 milliseconds due to OS system timer interrupt granularity.",explanation:"16ms (~60 FPS) aligns perfectly with OS hardware timer ticks.",hint:"What is the typical timer resolution on desktop operating systems?",level:"expert",codeExample:"# ~15ms OS timer granularity"},{question:"What is the 3-step checklist for building an Event-Driven Game Loop in Python Turtle?",shortAnswer:"1. Bind inputs with `onkeypress()` & `screen.listen()` | 2. Define recursive `ontimer(tick, 16)` loop | 3. Call `screen.mainloop()`.",explanation:"Following this 3-step blueprint guarantees responsive, professional game loop architecture.",hint:"What 3 steps build a complete event-driven game engine in Turtle?",level:"basic",codeExample:"# 1. listen/onkeypress | 2. ontimer(tick, 16) | 3. mainloop()"},{question:"How does mastering `ontimer()` prepare students for modern software engineering?",shortAnswer:"It teaches the asynchronous event-driven programming paradigm that powers Node.js, React, Android/iOS apps, and web sockets.",explanation:"Event-driven asynchronous design is one of the most vital paradigms in modern software development.",hint:"Why is asynchronous event loop mastery critical for full-stack software engineers?",level:"basic",codeExample:"# Asynchronous event-driven programming foundations"}],$=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 3 - Timing and loop delays using time.sleep() and ontimer()\r
File: blocking_sleep_vs_ontimer.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Direct comparison between two animation paradigms:\r
1. BLOCKING: \`while True:\` loop paired with \`time.sleep(1/60)\`\r
   - Simple, linear, but can block Tkinter UI events if delays are large.\r
2. NON-BLOCKING: \`screen.ontimer(game_tick, 16)\`\r
   - Event-driven, cooperative multitasking, fully responsive to keyboard/mouse events.\r
"""\r
\r
import turtle\r
import time\r
\r
def run_ontimer_nonblocking_demo():\r
    screen = turtle.Screen()\r
    screen.title("Non-Blocking ontimer() Animation Loop - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=500)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    # Ball State\r
    state = {"x": -250, "vx": 4, "angle": 0, "frame": 0}\r
\r
    def game_tick():\r
        """Non-blocking frame tick callback scheduled every 16 ms (~60 FPS)."""\r
        t.clear()\r
\r
        # Update math\r
        state["x"] += state["vx"]\r
        state["angle"] = (state["angle"] + 5) % 360\r
        state["frame"] += 1\r
\r
        if state["x"] > 250 or state["x"] < -250:\r
            state["vx"] *= -1\r
\r
        # Draw Rotating Spinner Ball\r
        t.penup(); t.goto(state["x"], 0); t.pendown()\r
        t.color("#38bdf8", "#0284c7")\r
        t.begin_fill(); t.circle(25); t.end_fill()\r
\r
        # Spoke Line\r
        t.penup(); t.goto(state["x"], 25); t.setheading(state["angle"]); t.pendown()\r
        t.color("#fbbf24"); t.forward(25)\r
\r
        # HUD Telemetry\r
        t.penup(); t.goto(-320, 190); t.pendown()\r
        t.color("#34d399")\r
        t.write(f"ontimer(16ms) NON-BLOCKING TICK · FRAME: {state['frame']:04d}", font=("Arial", 11, "bold"))\r
\r
        # Flush buffer\r
        screen.update()\r
\r
        # Recursively schedule NEXT frame tick in 16ms\r
        screen.ontimer(game_tick, 16)\r
\r
    # Launch initial tick\r
    game_tick()\r
\r
    # Enter Tkinter main event loop (Never blocks!)\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_ontimer_nonblocking_demo()\r
`,Y=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 3 - Timing and loop delays using time.sleep() and ontimer()\r
File: event_driven_multitasker_ontimer.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Event-driven multitasking architecture:\r
- Timer 1 (16 ms): Smooth 60 FPS character rendering & physics\r
- Timer 2 (1000 ms): 1-second countdown clock & game state timer\r
- Keyboard Events: Immediate arrow key responsiveness without lag\r
"""\r
\r
import turtle\r
\r
def run_event_driven_multitasker():\r
    screen = turtle.Screen()\r
    screen.title("Event-Driven Multitasker with ontimer - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    # Turtles\r
    actor_t = turtle.Turtle(); actor_t.hideturtle()\r
    hud_t = turtle.Turtle(); hud_t.hideturtle()\r
\r
    player = {"x": 0, "y": -150, "speed": 15}\r
    obstacle = {"x": -300, "y": 50, "vx": 4}\r
    game_state = {"seconds_elapsed": 0, "running": True}\r
\r
    # Keyboard Handlers (Instant responsiveness!)\r
    def move_left(): player["x"] = max(-300, player["x"] - player["speed"])\r
    def move_right(): player["x"] = min(300, player["x"] + player["speed"])\r
\r
    screen.listen()\r
    screen.onkeypress(move_left, "Left")\r
    screen.onkeypress(move_right, "Right")\r
\r
    # 1. 60 FPS Physics & Render Loop (every 16 ms)\r
    def render_loop():\r
        if not game_state["running"]: return\r
        actor_t.clear()\r
\r
        # Update Obstacle\r
        obstacle["x"] += obstacle["vx"]\r
        if abs(obstacle["x"]) > 300: obstacle["vx"] *= -1\r
\r
        # Draw Player\r
        actor_t.penup(); actor_t.goto(player["x"] - 20, player["y"]); actor_t.pendown()\r
        actor_t.color("#34d399", "#059669"); actor_t.begin_fill()\r
        for _ in range(4): actor_t.forward(40); actor_t.left(90)\r
        actor_t.end_fill()\r
\r
        # Draw Obstacle\r
        actor_t.penup(); actor_t.goto(obstacle["x"], obstacle["y"]); actor_t.pendown()\r
        actor_t.color("#f43f5e", "#e11d48"); actor_t.begin_fill(); actor_t.circle(20); actor_t.end_fill()\r
\r
        screen.update()\r
        screen.ontimer(render_loop, 16)\r
\r
    # 2. 1-Second Periodic Clock Timer (every 1000 ms)\r
    def clock_tick():\r
        if not game_state["running"]: return\r
        game_state["seconds_elapsed"] += 1\r
\r
        hud_t.clear()\r
        hud_t.penup(); hud_t.goto(-320, 220); hud_t.pendown()\r
        hud_t.color("#38bdf8")\r
        hud_t.write(f"TIME SURVIVED: {game_state['seconds_elapsed']}s  |  USE LEFT/RIGHT ARROWS", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
        screen.ontimer(clock_tick, 1000)\r
\r
    # Start both asynchronous timers\r
    render_loop()\r
    clock_tick()\r
\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_event_driven_multitasker()\r
`,J=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 3 - Timing and loop delays using time.sleep() and ontimer()\r
File: delta_time_framerate_independent_physics.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Framerate-Independent Movement using Delta-Time (dt):\r
Position = Position + Velocity_Per_Second * Delta_Time\r
Guarantees that an object moves exactly 100 pixels per second whether the simulation\r
runs at 20 FPS or 240 FPS!\r
"""\r
\r
import turtle\r
import time\r
\r
def run_delta_time_simulation():\r
    screen = turtle.Screen()\r
    screen.title("Delta-Time Framerate Independence - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=500)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
\r
    x = -300\r
    speed_per_second = 150.0  # Moves exactly 150 pixels every 1 second\r
    last_time = time.perf_counter()\r
\r
    for _ in range(180):\r
        # Calculate real delta time in seconds\r
        now = time.perf_counter()\r
        dt = now - last_time\r
        last_time = now\r
\r
        t.clear()\r
\r
        # Framerate-independent kinematic update\r
        x += speed_per_second * dt\r
\r
        # Draw Ball\r
        t.penup(); t.goto(x, 0); t.pendown()\r
        t.color("#34d399", "#059669")\r
        t.begin_fill(); t.circle(22); t.end_fill()\r
\r
        # Telemetry\r
        t.penup(); t.goto(-320, 190); t.pendown()\r
        t.color("#38bdf8")\r
        t.write(f"DELTA TIME: {dt*1000:.2f} ms  |  SPEED: {speed_per_second} px/s  |  X: {x:.1f}", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
        time.sleep(0.0166)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_delta_time_simulation()\r
`,X=`================================================================================\r
  TOPIC 3: TIMING AND LOOP DELAYS USING TIME.SLEEP() AND ONTIMER()\r
  MODULE: 005_005 - Animation & Motion Logic\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. SYNCHRONOUS (TIME.SLEEP) VS ASYNCHRONOUS (ONTIMER)\r
--------------------------------------------------------------------------------\r
- \`time.sleep(seconds)\`:\r
  Pauses the entire Python thread. Good for linear procedural demos, but can freeze\r
  GUI event processing if delays are long.\r
\r
- \`screen.ontimer(callback, delay_ms)\`:\r
  Schedules a Python function to run after \`delay_ms\` milliseconds inside Tkinter's\r
  asynchronous event loop. Keeps keyboard and mouse handlers completely non-blocking!\r
\r
2. RECURSIVE ONTIMER LOOP PATTERN\r
--------------------------------------------------------------------------------\r
def game_tick():\r
    # 1. Update & Render Frame\r
    screen.update()\r
    # 2. Schedule next tick in 16 ms (~60 FPS)\r
    screen.ontimer(game_tick, 16)\r
\r
3. FRAMERATE-INDEPENDENT DELTA TIME (DT)\r
--------------------------------------------------------------------------------\r
By multiplying speed by actual elapsed seconds (\`dt\`), movement speeds stay\r
identical across fast 240Hz monitors and slow low-power laptops:\r
\`x += speed_in_pixels_per_second * dt\`\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,Q=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseTimer {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.04); opacity: 1; filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.6)); }
}
`,Z=()=>{const[t,h]=o.useState("ontimer"),[c,m]=o.useState(160),[p,a]=o.useState(40),[l,u]=o.useState(0);o.useEffect(()=>{const s=setInterval(()=>{a(r=>r>=280?40:r+3)},16);return()=>clearInterval(s)},[]),o.useEffect(()=>{const s=setInterval(()=>{u(r=>r+1)},1e3);return()=>clearInterval(s)},[]);const x=s=>{t!=="sleep"&&m(r=>s==="left"?Math.max(30,r-25):Math.min(290,r+25))},n=[{name:"screen.ontimer(callback, delay_ms)",returnType:"Asynchronous Scheduling",purpose:"Schedules a non-blocking function execution after delay_ms inside Tkinter's event loop.",usage:"screen.ontimer(game_tick, 16)"},{name:"time.sleep(seconds)",returnType:"Synchronous Thread Block",purpose:"Pauses the entire Python OS execution thread for a fixed duration (simple but blocks UI events).",usage:"time.sleep(0.0166)"},{name:"dt = now - last_time",returnType:"Delta-Time Calculation",purpose:"Measures exact elapsed frame duration for framerate-independent physics: `x += speed * dt`.",usage:"x += speed_per_sec * dt"},{name:"screen.mainloop()",returnType:"Event Loop Dispatcher",purpose:"Enters Tkinter's persistent event listener, firing scheduled timers and user inputs.",usage:"screen.mainloop()"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:Q}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_005 · Animation & Motion Logic · Topic 3"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Timing & Loop Delays: time.sleep() vs ontimer()"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Master the transition from synchronous thread blocking to asynchronous event-driven game loops. Explore ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"screen.ontimer() multitasking"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"zero-input-lag keyboard controls"}),", and ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Delta-Time (dt) physics"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⚡ screen.ontimer() Event Architecture"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎮 Non-Blocking Keyboard Responsiveness"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⏱️ Framerate-Independent Delta-Time"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Interactive Timing Paradigm Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Switch between Synchronous `time.sleep()` (Thread Blocking) and Asynchronous `ontimer()` (Cooperative Multitasking)."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>h("sleep"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${t==="sleep"?"bg-rose-500 text-white font-bold shadow-md shadow-rose-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"⏸️ Synchronous time.sleep() (Blocks Input)"}),e.jsx("button",{onClick:()=>h("ontimer"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${t==="ontimer"?"bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:"🚀 Asynchronous ontimer() (Instant Input)"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:["Interactive Arcade Simulation (",t.toUpperCase(),")"]}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsx("rect",{x:"10",y:"10",width:"300",height:"24",rx:"4",fill:"#0f172a",stroke:"#334155",strokeWidth:"1"}),e.jsxs("text",{x:"20",y:"26",fill:"#38bdf8",fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",children:["SURVIVED: ",l,"s | MODE: ",t==="ontimer"?"ASYNC ONTIMER":"BLOCKED SLEEP"]}),e.jsx("circle",{cx:p,cy:"70",r:"14",fill:"#f43f5e",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("text",{x:p,y:"74",fill:"#ffffff",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"ENEMY"}),e.jsxs("g",{transform:`translate(${c}, 130)`,children:[e.jsx("polygon",{points:"0,-18 -15,10 15,10",fill:"#34d399",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("circle",{cx:"0",cy:"-2",r:"3",fill:"#020617"})]}),t==="sleep"&&e.jsx("text",{x:"160",y:"110",fill:"#f43f5e",fontSize:"10",textAnchor:"middle",fontWeight:"bold",fontFamily:"monospace",children:"⚠️ THREAD BLOCKED - INPUT FROZEN!"})]}),e.jsxs("div",{className:"flex items-center gap-3 mt-4",children:[e.jsx("button",{onClick:()=>x("left"),disabled:t==="sleep",className:`px-4 py-1.5 rounded-lg text-xs font-bold font-mono transition cursor-pointer ${t==="sleep"?"bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-800":"bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/25"}`,children:"◀ Steer Left"}),e.jsx("button",{onClick:()=>x("right"),disabled:t==="sleep",className:`px-4 py-1.5 rounded-lg text-xs font-bold font-mono transition cursor-pointer ${t==="sleep"?"bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-800":"bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/25"}`,children:"Steer Right ▶"})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Architecture Diagnostics"}),e.jsx("span",{className:`font-mono text-xs px-2 py-0.5 rounded ${t==="ontimer"?"bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold":"bg-rose-500/10 border border-rose-500/30 text-rose-300"}`,children:t==="ontimer"?"Event-Driven Asynchronous":"Synchronous Thread Halt"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Keyboard Input Latency"}),e.jsx("div",{className:`text-base font-mono font-bold ${t==="ontimer"?"text-emerald-400":"text-rose-400"}`,children:t==="ontimer"?"0 ms (Instant)":"1,000+ ms (Stalled)"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Event Queue Responsiveness"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Concurrent Timers"}),e.jsx("div",{className:"text-base font-mono font-bold text-sky-400",children:t==="ontimer"?"Multi-Timer (60FPS + 1s HUD)":"Single Thread Only"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Cooperative Task Slicing"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:["# ",t==="ontimer"?"Non-Blocking Event-Driven Pattern":"Blocking Linear Sleep Pattern"]}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:t==="ontimer"?`def game_tick():
    update_physics()
    screen.update()
    screen.ontimer(game_tick, 16)  # 60 FPS non-blocking!`:`while running:
    update_physics()
    screen.update()
    time.sleep(0.0166)  # Blocks OS thread!`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Timing & Loop Scheduling APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Method / Timing Pattern"}),e.jsx("th",{className:"py-3 px-4",children:"Paradigm"}),e.jsx("th",{className:"py-3 px-4",children:"Execution & Event Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Call"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:n.map((s,r)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:s.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:s.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:s.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:s.usage})]},r))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(d,{fileModule:$,title:"blocking_sleep_vs_ontimer.py",highlightLines:[25,30,48,51,54,57]}),e.jsx(d,{fileModule:Y,title:"event_driven_multitasker_ontimer.py",highlightLines:[22,23,26,27,47,59,62,63,65]}),e.jsx(d,{fileModule:J,title:"delta_time_framerate_independent_physics.py",highlightLines:[21,26,27,33,44]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏎️"})," Barrackpore Racing Game: Lag Elimination"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mamata created an arcade car racer in Barrackpore. When she added a 1-second countdown delay using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"time.sleep(1)"}),", player arrow key inputs were completely ignored. Teacher Sukanta Hui guided her to refactor to ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"screen.ontimer(game_tick, 16)"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"screen.ontimer(countdown_tick, 1000)"}),". Controls became instantaneous and lightning responsive!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-indigo-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"✈️"})," Kolkata Delta-Time Flight Physics"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu in Kolkata tested his flight simulator across a high-end 144Hz desktop and an older 30Hz laptop. Because he multiplied velocity by ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"dt = time.perf_counter() - last_time"}),", airplanes traveled across the screen in exactly 4.0 seconds on both computers without speed distortion!"]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Timing Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Calling ontimer with Seconds"}),e.jsxs("p",{className:"text-slate-400",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"ontimer(tick, 0.016)"})," rounds down to 0 milliseconds, overloading the CPU. ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"ontimer()"})," expects integer milliseconds (e.g. ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"16"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Invoking the Function in ontimer"}),e.jsxs("p",{className:"text-slate-400",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"ontimer(tick(), 16)"})," with parentheses executes ",e.jsx("code",{className:"text-rose-300 font-mono",children:"tick()"})," immediately once instead of passing the function reference. Pass ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"ontimer(tick, 16)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Mixing while True and mainloop()"}),e.jsxs("p",{className:"text-slate-400",children:["Putting a ",e.jsx("code",{className:"text-rose-300 font-mono",children:"while True:"})," loop before ",e.jsx("code",{className:"text-amber-300 font-mono",children:"screen.mainloop()"})," prevents ",e.jsx("code",{className:"text-amber-300 font-mono",children:"mainloop()"})," from ever executing, breaking all event listeners."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Unclamped Delta-Time Explosion"}),e.jsxs("p",{className:"text-slate-400",children:["When dragging the window, ",e.jsx("code",{className:"text-rose-300 font-mono",children:"dt"})," jumps to 2.0+ seconds, launching physics objects into outer space. Always clamp with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"dt = min(dt, 0.05)"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand why `screen.ontimer()` is non-blocking and preserves keyboard responsiveness","I know that `screen.ontimer()` accepts milliseconds (16 ms for ~60 FPS)","I pass function references (`ontimer(tick, 16)`) without executing parentheses `()`","I know how to run multiple concurrent timers (e.g. physics tick + countdown HUD)","I can calculate delta-time (`dt = now - last_time`) for framerate-independent physics","I always clamp maximum delta time (`min(dt, 0.05)`) to protect against physics explosions"].map((s,r)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:s})]},r))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How modern JavaScript engines (V8 in Chrome, Node.js) and React event loops use non-blocking asynchronous timers to keep web apps snappy!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How clicking the steering buttons responds instantly in `ontimer()` mode, while `time.sleep()` freezes input!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Add smooth slow-motion bullet time by scaling ",e.jsx("code",{className:"text-amber-300 font-mono",children:"dt *= 0.3"})," during evasive player dodges!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Transitioning from synchronous blocking code to asynchronous event-driven architecture is one of the biggest mental leaps in a software engineer's growth. Once you understand cooperative multitasking and delta-time pacing, you possess the core mental model used across web servers, mobile apps, and game engines worldwide."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(y,{title:"Timing & Loop Delays FAQs",questions:K})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(b,{content:X,title:"Topic 3: Timing & Loop Delays Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic3_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"At Coder & AccoTax in Barrackpore and Kolkata, I often see students struggle when their games freeze because of time.sleep(). When we introduce ontimer(), it's like a lightbulb turns on! Learning to let the event loop drive the animation while processing user input in parallel is the true foundation of interactive software development."})})]})]})},ue=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})),ee=[{question:"What is Forward Euler Integration in computer game physics?",shortAnswer:"A numerical integration method that updates velocity from acceleration, and position from velocity on each discrete time step.",explanation:"Euler integration is the fundamental building block of 2D physics simulations.",hint:"What numerical technique updates velocity and position iteratively each tick?",level:"basic",codeExample:"vy -= g * dt; y += vy * dt"},{question:"How is gravity simulated in 2D vector coordinates?",shortAnswer:"By subtracting a constant acceleration value from vertical velocity on every frame: `vy -= gravity`.",explanation:"Gravity pulls downward along the negative Y-axis.",hint:"How is downward vertical acceleration calculated per frame?",level:"basic",codeExample:"vy -= gravity"},{question:"Why do projectiles follow a parabolic trajectory under constant gravity?",shortAnswer:"Because horizontal velocity `vx` remains constant while vertical displacement `y` follows a quadratic function of time: `y(t) = vy*t - 0.5*g*t^2`.",explanation:"Constant horizontal velocity combined with linear vertical deceleration forms a parabola.",hint:"What geometric curve is formed by constant horizontal speed and vertical gravitational acceleration?",level:"moderate",codeExample:"# Parabolic arc: x = vx*t, y = vy0*t - 0.5*g*t^2"},{question:"What is the Coefficient of Restitution (Elasticity) during a floor collision?",shortAnswer:"The ratio of final to initial velocity after collision: `vy = -vy * elasticity` (where `0.0 <= elasticity <= 1.0`).",explanation:"Models kinetic energy loss dissipated as heat and sound during impacts.",hint:"What factor scales velocity reversal during a bounce?",level:"basic",codeExample:"vy = -vy * 0.75  # 75% energy retained"},{question:"Why is Position Correction (`y = floor_y`) mandatory upon floor collision?",shortAnswer:"Because discrete time steps cause the ball to sink partially below the floor line before collision is detected.",explanation:"Snapping the object back to the floor surface prevents the ball from tunneling through the boundary.",hint:"Why must coordinates be snapped back to floor height upon collision?",level:"moderate",codeExample:"if y <= floor_y: y = floor_y; vy = -vy * e"},{question:"What is Ground Friction and how is it simulated in 2D physics?",shortAnswer:"A deceleration damping factor applied to horizontal velocity: `vx *= friction` (e.g. `vx *= 0.98`).",explanation:"Progressively slows rolling objects to a natural halt.",hint:"How is horizontal rolling resistance calculated in code?",level:"basic",codeExample:"vx *= 0.98"},{question:"What causes 'micro-jitter' at the end of a bouncing ball animation and how do you fix it?",shortAnswer:"Tiny residual velocities oscillating infinitely around 0; fix by clamping `if abs(vy) < threshold: vy = 0`.",explanation:"Threshold clamping allows objects to come to a clean, static rest.",hint:"How do you stop tiny bouncing vibrations when the ball comes to rest?",level:"moderate",codeExample:"if abs(vy) < 0.5: vy = 0"},{question:"How does aerodynamic air drag differ from linear ground friction?",shortAnswer:"Air drag opposes velocity in both X and Y directions: `vx *= (1 - drag)`, `vy *= (1 - drag)`.",explanation:"Aerodynamic drag dampens overall kinetic momentum through air resistance.",hint:"How does air resistance affect velocity components?",level:"moderate",codeExample:"vx *= 0.99; vy *= 0.99"},{question:"How do you calculate initial velocity components `(vx, vy)` from a launch angle and speed?",shortAnswer:"`vx = speed * math.cos(radians(angle))` and `vy = speed * math.sin(radians(angle))`.",explanation:"Trigonometric vector decomposition converts polar launch vectors to Cartesian velocity components.",hint:"What trigonometric functions split launch speed into vx and vy?",level:"basic",codeExample:"vx = speed * math.cos(rad); vy = speed * math.sin(rad)"},{question:"What is Terminal Velocity in falling object simulations?",shortAnswer:"The maximum constant speed reached when downward gravitational force equals upward aerodynamic drag force.",explanation:"Air drag balances gravity, capping maximum falling acceleration.",hint:"What is the steady-state maximum falling speed called?",level:"advanced",codeExample:"# At terminal velocity: drag_force == gravity"},{question:"How does Moon gravity (1.6 m/s²) visually compare to Earth gravity (9.8 m/s²)?",shortAnswer:"Moon gravity produces much higher, wider, slower floaty parabolic jumps; Earth gravity produces snappy, tighter arcs.",explanation:"Lower gravity values prolong flight time and increase apex height.",hint:"How does low gravitational acceleration affect projectile arcs?",level:"basic",codeExample:"# Moon: g=1.6 (floaty) | Earth: g=9.8 (snappy)"},{question:"What is Verlet Integration and when is it preferred over Euler Integration?",shortAnswer:"A position-based integration method that calculates velocity implicitly: `x_new = 2*x - x_old + a*dt^2`.",explanation:"Verlet integration offers superior numerical stability for cloth, rope, and particle physics.",hint:"What position-based integration method provides higher numerical stability?",level:"advanced",codeExample:"pos_new = 2*pos - pos_old + acc*dt*dt"},{question:"How do you calculate the peak Apex height of a projectile?",shortAnswer:"When vertical velocity reaches exactly zero (`vy == 0`): `height = (vy0^2) / (2 * g)`.",explanation:"At the trajectory apex, kinetic energy is fully converted into potential energy.",hint:"What is the vertical velocity at the highest point of a parabolic arc?",level:"moderate",codeExample:"apex_y = start_y + (vy0**2) / (2 * g)"},{question:"How do you simulate a spring oscillator (Hooke's Law) in Python Turtle?",shortAnswer:"Calculate spring force `F = -k * displacement`, update acceleration `a = F / mass`, and step `vy += a * dt`.",explanation:"Hooke's Law models harmonic bouncing elastic springs and bungee cords.",hint:"What law models spring force as proportional to displacement?",level:"advanced",codeExample:"f = -k * (y - rest_y); vy += (f / mass) * dt"},{question:"What is Kinetic Energy in bouncing ball physics?",shortAnswer:"`KE = 0.5 * mass * velocity^2`; with each bounce, elasticity absorbs a percentage of total kinetic energy.",explanation:"Energy dissipation reduces bounce height progressively until rest.",hint:"What form of energy is proportional to velocity squared?",level:"moderate",codeExample:"ke = 0.5 * mass * (vx**2 + vy**2)"},{question:"How do you simulate wind blowing across a projectile trajectory?",shortAnswer:"Add a constant horizontal wind acceleration: `vx += wind_acceleration * dt` on every frame.",explanation:"Wind force distorts parabolic symmetry, pushing projectiles downwind.",hint:"How is horizontal atmospheric wind force added to physics loops?",level:"basic",codeExample:"vx += wind_force * dt"},{question:"Why should collision checks take the ball's radius into account?",shortAnswer:"Because coordinate `(x, y)` is at the circle's center; checking `y <= floor` without radius causes the bottom half of the ball to sink through the floor.",explanation:"Surface boundary is `floor_y + radius`.",hint:"Why must radius be added to the floor boundary condition?",level:"basic",codeExample:"if y <= (floor_y + radius): bounce()"},{question:"What is an Inelastic Collision?",shortAnswer:"A collision where elasticity is 0.0 (`vy = 0`), causing the object to stick to the surface without bouncing.",explanation:"Models clay, mud, or lead balls dropping onto solid ground.",hint:"What happens when elasticity is set to 0.0?",level:"basic",codeExample:"elasticity = 0.0  # Perfect inelastic impact"},{question:"How do you calculate the range (total horizontal distance) of a projectile launched on flat ground?",shortAnswer:"`Range = (speed^2 * sin(2 * angle)) / g`.",explanation:"Maximum theoretical range occurs at a 45-degree launch angle.",hint:"What angle achieves maximum projectile range in vacuum?",level:"moderate",codeExample:"range = (v0**2 * math.sin(2 * rad)) / g"},{question:"How do you create an interactive Angry Birds-style slingshot launcher in Turtle?",shortAnswer:"Calculate pull vector `(dx, dy) = origin - mouse_pos`, set `vx = dx * power`, `vy = dy * power`, and release into gravity loop.",explanation:"Spring pull displacement directly maps to initial launch impulse velocity.",hint:"How is slingshot pull vector converted into velocity?",level:"advanced",codeExample:"vx = (origin_x - mx) * scale; vy = (origin_y - my) * scale"},{question:"What is Gravitational Slingshot (Orbital Assist) in planetary physics?",shortAnswer:"Using the gravitational pull and orbital motion of a planet to alter the speed and trajectory of a spacecraft.",explanation:"N-body Newtonian gravity models orbital slingshot mechanics.",hint:"What technique accelerates spacecraft using planetary gravity wells?",level:"expert",codeExample:"# N-body Newton: F = G * (m1*m2) / r^2"},{question:"Why do small delta time values (`dt = 0.016`) produce more accurate physics than large values (`dt = 0.5`)?",shortAnswer:"Smaller `dt` steps minimize numerical integration truncation error in Euler approximations.",explanation:"Euler integration error scales linearly with time step size.",hint:"Why does smaller dt improve simulation accuracy?",level:"moderate",codeExample:"# Smaller dt = higher mathematical precision"},{question:"How do you simulate a basketball spinning and bouncing with Magnus effect in air?",shortAnswer:"Apply a perpendicular aerodynamic lift force `F_magnus = S * (omega x v)` to acceleration.",explanation:"The Magnus effect models curving baseball pitches and spinning basketball arcs.",hint:"What aerodynamic effect curves spinning balls in flight?",level:"expert",codeExample:"# Magnus lift: acc_y += spin * vx * lift_coeff"},{question:"How do you draw the trajectory projection guide dots ahead of the projectile launch?",shortAnswer:"Run a temporary mathematical loop calculating future positions `(x(t), y(t))` and draw small tracer dots along the predicted arc.",explanation:"Predictive aiming lines show players where the shot will land before firing.",hint:"How are trajectory aiming guide lines calculated in advance?",level:"advanced",codeExample:"for t_step in range(10): draw_dot(calc_pos(t_step))"},{question:"What is the difference between Speed and Velocity?",shortAnswer:"Speed is a scalar quantity (magnitude); Velocity is a vector quantity with both magnitude and directional components `(vx, vy)`.",explanation:"Velocity dictates directional motion in 2D space.",hint:"Which physics quantity includes direction in addition to magnitude?",level:"basic",codeExample:"speed = math.hypot(vx, vy)  # Magnitude from velocity vector"},{question:"How do you simulate buoyancy for an object floating on water?",shortAnswer:"If `y < water_level`, apply an upward buoyant force opposing gravity: `vy += (buoyancy - gravity) * dt`.",explanation:"Archimedes' principle balances upward buoyancy against downward gravity.",hint:"How is floating buoyancy calculated beneath the water line?",level:"moderate",codeExample:"if y < water_y: vy += buoyancy_force"},{question:"What is Superelastic Collision (Elasticity > 1.0)?",shortAnswer:"A physical impossibility in passive physics where energy is added on impact, causing the ball to bounce higher and higher exponentially.",explanation:"Setting elasticity > 1.0 creates explosive trampoline powerups in arcade games.",hint:"What happens in code if elasticity is set to 1.2?",level:"moderate",codeExample:"elasticity = 1.2  # Adds kinetic energy on bounce"},{question:"How do you animate dust clouds puffing outward when a heavy rock impacts the ground?",shortAnswer:"Spawn 6 small circle particles at impact point with randomized upward and outward velocities `(vx, vy)` that fade over 300ms.",explanation:"Impact particle bursts provide visceral tactile feedback for heavy collisions.",hint:"How are ground impact dust effects generated?",level:"advanced",codeExample:"spawn_dust_particles(impact_x, floor_y)"},{question:"What is the 3-step Golden Rule for 2D Physics in Python Turtle?",shortAnswer:"1. Apply forces to acceleration | 2. Update velocity `vy -= g * dt` | 3. Update position `y += vy * dt` and handle collisions.",explanation:"This 3-step kinematic pipeline powers all Newtonian physics engines.",hint:"What 3 steps execute Newtonian physics integration?",level:"basic",codeExample:"# 1. Forces → 2. Velocity → 3. Position & Collisions"},{question:"How does 2D physics simulation connect to engineering and science careers?",shortAnswer:"The exact same Euler/Verlet equations simulate aerospace flight dynamics, vehicle crash testing, orbital satellite tracking, and robotic arm kinematics.",explanation:"Game physics is applied computational mathematics and Newtonian mechanics.",hint:"How do game physics equations apply to aerospace and robotics engineering?",level:"basic",codeExample:"# Real-world computational physics and robotics foundations"}],te=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 4 - Simulating basic 2D physics: velocity, acceleration, and gravity\r
File: euler_kinematics_gravity_cannon.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Classic 2D Projectile Physics via Forward Euler Integration:\r
1. Update Position: \`x += vx * dt\`, \`y += vy * dt\`\r
2. Update Velocity: \`vy -= gravity * dt\`\r
3. Aerodynamic Drag: \`vx *= (1 - drag * dt)\`\r
Renders a parabolic arc projectile from a cannon turret.\r
"""\r
\r
import turtle\r
import math\r
import time\r
\r
def run_cannon_simulation():\r
    screen = turtle.Screen()\r
    screen.title("Euler Projectile Physics - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=800, height=600)\r
    screen.tracer(0)\r
\r
    # 1. Background Ground Turtle\r
    bg_t = turtle.Turtle(); bg_t.hideturtle()\r
    bg_t.penup(); bg_t.goto(-400, -200); bg_t.pendown()\r
    bg_t.color("#334155", "#0f172a"); bg_t.begin_fill()\r
    for _ in range(2): bg_t.forward(800); bg_t.right(90); bg_t.forward(100); bg_t.right(90)\r
    bg_t.end_fill()\r
\r
    # 2. Physics Ball Turtle\r
    ball_t = turtle.Turtle(); ball_t.hideturtle()\r
    trail_t = turtle.Turtle(); trail_t.hideturtle(); trail_t.pensize(2)\r
\r
    # Initial kinematic parameters\r
    launch_angle = 55.0  # degrees\r
    launch_speed = 90.0  # px/s\r
    rad = math.radians(launch_angle)\r
\r
    x, y = -350.0, -200.0\r
    vx = launch_speed * math.cos(rad)\r
    vy = launch_speed * math.sin(rad)\r
    gravity = 18.0  # px/s^2\r
    drag = 0.05     # air resistance\r
\r
    trail_t.penup(); trail_t.goto(x, y); trail_t.pendown(); trail_t.color("#38bdf8")\r
\r
    dt = 0.08  # Euler step interval\r
\r
    while y >= -200:\r
        # Euler Integration\r
        x += vx * dt\r
        y += vy * dt\r
        vy -= gravity * dt\r
        vx *= (1.0 - drag * dt)\r
\r
        # Draw Trajectory Trail\r
        trail_t.goto(x, y)\r
\r
        # Draw Ball\r
        ball_t.clear()\r
        ball_t.penup(); ball_t.goto(x, y); ball_t.pendown()\r
        ball_t.color("white", "#f43f5e")\r
        ball_t.begin_fill(); ball_t.circle(12); ball_t.end_fill()\r
\r
        # Telemetry\r
        ball_t.penup(); ball_t.goto(-360, 240); ball_t.pendown()\r
        ball_t.color("#34d399")\r
        ball_t.write(f"POS: ({x:.1f}, {y:.1f}) | VEL: ({vx:.1f}, {vy:.1f}) | GRAVITY: {gravity}", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
        time.sleep(0.0166)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_cannon_simulation()\r
`,re=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 4 - Simulating basic 2D physics: velocity, acceleration, and gravity\r
File: damped_bouncing_ball_physics.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Realistic bouncing ball with coefficient of restitution (elasticity/damping):\r
- When ball hits ground (\`y <= floor_y\`):\r
  \`y = floor_y\` (Position correction)\r
  \`vy = -vy * elasticity\` (Velocity reversal with kinetic energy loss)\r
  \`vx *= ground_friction\` (Rolling friction)\r
"""\r
\r
import turtle\r
import time\r
\r
def run_bouncing_ball_demo():\r
    screen = turtle.Screen()\r
    screen.title("Damped Bouncing Ball Physics - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    # Ground Line\r
    bg_t = turtle.Turtle(); bg_t.hideturtle()\r
    bg_t.penup(); bg_t.goto(-350, -180); bg_t.pendown()\r
    bg_t.color("#64748b"); bg_t.pensize(3); bg_t.forward(700)\r
\r
    ball_t = turtle.Turtle(); ball_t.hideturtle()\r
\r
    x = -280.0\r
    y = 150.0\r
    vx = 4.0\r
    vy = 0.0\r
\r
    gravity = 0.6\r
    elasticity = 0.75      # 75% energy retained per bounce\r
    floor_y = -180.0 + 15  # Floor + radius\r
    ground_friction = 0.98\r
\r
    for _ in range(250):\r
        # 1. Physics Step\r
        vy -= gravity\r
        x += vx\r
        y += vy\r
\r
        # 2. Collision & Restitution\r
        if y <= floor_y:\r
            y = floor_y\r
            vy = -vy * elasticity\r
            vx *= ground_friction\r
\r
            # Stop micro-jitter when kinetic energy falls below threshold\r
            if abs(vy) < 1.0:\r
                vy = 0.0\r
\r
        # 3. Render\r
        ball_t.clear()\r
        ball_t.penup(); ball_t.goto(x, y); ball_t.pendown()\r
        ball_t.color("white", "#fbbf24")\r
        ball_t.begin_fill(); ball_t.circle(15); ball_t.end_fill()\r
\r
        # Telemetry\r
        ball_t.penup(); ball_t.goto(-320, 210); ball_t.pendown()\r
        ball_t.color("#38bdf8")\r
        ball_t.write(f"BOUNCE SIMULATION · VY: {vy:+.2f} px/f · ELASTICITY: {elasticity*100:.0f}%", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
        time.sleep(0.0166)\r
\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_bouncing_ball_demo()\r
`,ne=`"""\r
Module: 005_005_turtle-animation\r
Topic: Topic 4 - Simulating basic 2D physics: velocity, acceleration, and gravity\r
File: interactive_physics_sandbox.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Multi-planet gravity sandbox:\r
- Earth Gravity: g = 9.8\r
- Moon Gravity:  g = 1.6\r
- Jupiter Gravity: g = 24.8\r
Demonstrating how gravitational acceleration alters parabolic trajectory curves.\r
"""\r
\r
import turtle\r
import math\r
\r
def simulate_planet_trajectory(screen, planet_name, gravity, color, start_y):\r
    t = turtle.Turtle()\r
    t.hideturtle()\r
    t.pensize(2)\r
\r
    vx = 45.0 * math.cos(math.radians(45))\r
    vy = 45.0 * math.sin(math.radians(45))\r
    x, y = -350.0, -150.0\r
\r
    t.penup(); t.goto(x, y); t.pendown(); t.color(color)\r
    t.write(f"{planet_name} (g={gravity})", font=("Arial", 10, "bold"))\r
\r
    dt = 0.05\r
    while y >= -150:\r
        x += vx * dt\r
        y += vy * dt\r
        vy -= gravity * dt\r
        t.goto(x, y)\r
\r
def run_multi_gravity_sandbox():\r
    screen = turtle.Screen()\r
    screen.title("Multi-Gravity Sandbox - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=800, height=600)\r
    screen.tracer(0)\r
\r
    # Simulate 3 planets\r
    simulate_planet_trajectory(screen, "Moon", 3.0, "#fef08a", -150)\r
    simulate_planet_trajectory(screen, "Earth", 9.8, "#38bdf8", -150)\r
    simulate_planet_trajectory(screen, "Jupiter", 24.8, "#f43f5e", -150)\r
\r
    screen.update()\r
    turtle.done()\r
\r
if __name__ == "__main__":\r
    run_multi_gravity_sandbox()\r
`,ae=`================================================================================\r
  TOPIC 4: SIMULATING BASIC 2D PHYSICS: VELOCITY, ACCELERATION, AND GRAVITY\r
  MODULE: 005_005 - Animation & Motion Logic\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS FORWARD EULER INTEGRATION?\r
--------------------------------------------------------------------------------\r
Euler integration is the numerical method of approximating continuous physics\r
by stepping discrete delta time intervals (\`dt\`):\r
1. Acceleration updates Velocity: \`vy -= gravity * dt\`\r
2. Velocity updates Position:     \`x += vx * dt\`, \`y += vy * dt\`\r
\r
2. SIMULATING GRAVITATIONAL PULL\r
--------------------------------------------------------------------------------\r
Gravity is a constant downward acceleration acting on the vertical velocity:\r
- On every frame tick: \`vy = vy - g\`\r
- As a result, the projectile rises decelerating to its peak apex (\`vy = 0\`),\r
  then accelerates downward, tracing a perfect mathematical parabola!\r
\r
3. BOUNCING RESTITUTION & FRICTION\r
--------------------------------------------------------------------------------\r
- Coefficient of Restitution (\`elasticity\`):\r
  Fraction of velocity retained after bounce: \`vy = -vy * elasticity\` (0.0 < e <= 1.0).\r
- Ground Friction:\r
  Horizontally decelerates rolling objects: \`vx = vx * friction\` (e.g. 0.98).\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,se=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes bouncePulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); filter: drop-shadow(0 0 10px rgba(251, 191, 36, 0.7)); }
}
`,ie=()=>{const[t,h]=o.useState("earth"),[c,m]=o.useState(.75),[p,a]=o.useState({x:30,y:30}),[l,u]=o.useState([]),x={moon:{name:"Moon (g = 1.6 m/s²)",gravity:.25,color:"#fef08a",speed:5.5},earth:{name:"Earth (g = 9.8 m/s²)",gravity:.8,color:"#38bdf8",speed:7},jupiter:{name:"Jupiter (g = 24.8 m/s²)",gravity:2.2,color:"#f43f5e",speed:8.5}},n=x[t]||x.earth;o.useEffect(()=>{let r=30,i=40,w=n.speed*.7,g=n.speed*.9;const j=n.gravity,k=c,_=145,f=[],N=setInterval(()=>{g+=j,r+=w,i+=g,i>=_&&(i=_,g=-g*k,w*=.98,Math.abs(g)<.8&&(g=0)),(r>=295||w<.1&&i>=_-1)&&(r=30,i=40,w=n.speed*.7,g=n.speed*.9,f.length=0),f.push({x:r,y:i}),f.length>40&&f.shift(),a({x:r,y:i}),u([...f])},30);return()=>clearInterval(N)},[t,c,n.gravity,n.speed]);const s=[{name:"vy -= gravity * dt",returnType:"Gravitational Integration",purpose:"Applies downward vertical gravitational acceleration to velocity on each tick.",usage:"vy -= 9.8 * dt"},{name:"x += vx * dt; y += vy * dt",returnType:"Forward Euler Step",purpose:"Translates object position across discrete delta time intervals based on current velocity.",usage:`x += vx * dt
y += vy * dt`},{name:"vy = -vy * elasticity",returnType:"Collision Restitution",purpose:"Reverses vertical velocity with coefficient of restitution, simulating kinetic energy loss.",usage:"vy = -vy * 0.75"},{name:"vx *= ground_friction",returnType:"Rolling Resistance",purpose:"Progressively dampens horizontal velocity when in contact with the ground surface.",usage:"vx *= 0.98"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:se}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_005 · Animation & Motion Logic · Topic 4"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Simulating 2D Physics: Velocity, Acceleration & Gravity"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Bridge pure mathematics and interactive visual motion. Master ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Forward Euler Integration"}),", ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Parabolic Projectile Trajectories"}),", and ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"Damped Collision Restitution"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🌍 Planetary Gravity Engine (Moon / Earth / Jupiter)"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⚽ Damped Bouncing & Energy Dissipation"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"📐 Parabolic Trajectory Projectiles"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🪐"})," Interactive 2D Gravitational Kinematics Sandbox"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Adjust planetary gravity wells and surface elasticity to observe real-time parabolic projectile motion and bounce damping."})]}),e.jsx("div",{className:"flex items-center gap-2",children:["moon","earth","jupiter"].map(r=>e.jsx("button",{onClick:()=>h(r),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition capitalize cursor-pointer ${t===r?"bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25":"bg-gray-800 text-slate-400 hover:bg-gray-700 border border-slate-700"}`,children:r},r))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("span",{className:"text-xs font-mono text-amber-400 mb-2",children:["Live Physics Viewport (",n.name,")"]}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg",children:[e.jsx("line",{x1:"15",y1:"155",x2:"305",y2:"155",stroke:"#475569",strokeWidth:"2"}),e.jsx("rect",{x:"15",y:"156",width:"290",height:"15",fill:"#0f172a"}),l.map((r,i)=>e.jsx("circle",{cx:r.x,cy:r.y,r:Math.max(1,i/l.length*3),fill:n.color,opacity:i/l.length},i)),e.jsxs("g",{transform:"translate(25, 45)",children:[e.jsx("line",{x1:"0",y1:"0",x2:"16",y2:"12",stroke:"#64748b",strokeWidth:"6",strokeLinecap:"round"}),e.jsx("circle",{cx:"0",cy:"0",r:"8",fill:"#334155"})]}),e.jsx("circle",{cx:p.x,cy:p.y,r:"10",fill:n.color,stroke:"#ffffff",strokeWidth:"1.5"}),e.jsxs("text",{x:"25",y:"22",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:["G: ",n.gravity," | Elasticity: ",(c*100).toFixed(0),"%"]})]}),e.jsxs("div",{className:"w-full max-w-xs mt-3 flex items-center justify-between gap-3 text-xs text-slate-300",children:[e.jsx("span",{children:"Elasticity:"}),e.jsx("input",{type:"range",min:"0.2",max:"0.95",step:"0.05",value:c,onChange:r=>m(parseFloat(r.target.value)),className:"w-36 accent-amber-400 cursor-pointer"}),e.jsxs("span",{className:"font-mono text-amber-300 font-bold",children:[(c*100).toFixed(0),"%"]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-amber-400 flex justify-between items-center",children:[e.jsx("span",{children:"Forward Euler Integration Equations"}),e.jsx("span",{className:"font-mono text-xs text-cyan-300",children:"Newtonian Kinematics"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Gravitational Apex"}),e.jsx("div",{className:"text-base font-mono font-bold text-sky-400",children:t==="moon"?"High / Floaty Arc":t==="earth"?"Natural Parabola":"Heavy / Flat Arc"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"vy = 0 peak point"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Kinetic Restitution"}),e.jsxs("div",{className:"text-base font-mono font-bold text-emerald-400",children:[(c*100).toFixed(0),"% Energy Retained"]}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Damped floor rebound"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# 2D Kinematic Update Step"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`# 1. Accelerate
vy -= gravity * dt
# 2. Integrate Position
x += vx * dt; y += vy * dt
# 3. Collision & Restitution
if y <= floor_y:
    y = floor_y
    vy = -vy * ${c}`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," 2D Physics Engine Core Formulations"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Kinematic Formula"}),e.jsx("th",{className:"py-3 px-4",children:"Physics Law"}),e.jsx("th",{className:"py-3 px-4",children:"Simulation Mechanics"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Call"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:s.map((r,i)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 font-bold text-xs",children:r.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:r.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:r.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 text-xs",children:r.usage})]},i))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(d,{fileModule:te,title:"euler_kinematics_gravity_cannon.py",highlightLines:[32,33,44,45,46,47,56]}),e.jsx(d,{fileModule:re,title:"damped_bouncing_ball_physics.py",highlightLines:[29,30,31,35,36,37,40,41]}),e.jsx(d,{fileModule:ne,title:"interactive_physics_sandbox.py",highlightLines:[22,23,24,34,35,36]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-amber-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Barrackpore Artillery Duel: Angle & Range"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Debangshu built a 2-player artillery cannon duel in Barrackpore. By calculating vector components ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"vx = speed * cos(rad)"})," and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"vy = speed * sin(rad)"})," with gravity integration, he simulated realistic parabolic ballistic arcs that hit targets over mountains!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🏀"})," Kolkata Basketball Free-Throw Simulator"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Susmita in Kolkata programmed a basketball physics engine. By tuning restitution elasticity to 0.78 and adding floor friction, she created a realistic ball that bounces progressively lower after hitting the hoop backboard and swishes into the net!"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 2D Physics Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Omitting Position Correction on Floor"}),e.jsxs("p",{className:"text-slate-400",children:["Failing to snap ",e.jsx("code",{className:"text-rose-300 font-mono",children:"y = floor_y"})," upon collision causes the ball to sink into the floor, trapping it in an infinite bounce loop below the surface."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Infinite Micro-Jitter at Rest"}),e.jsxs("p",{className:"text-slate-400",children:["Without an energy threshold cutoff (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"if abs(vy) < 0.8: vy = 0"}),"), floating-point rounding causes the ball to vibrate endlessly on the floor."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Inverting Gravity Direction"}),e.jsxs("p",{className:"text-slate-400",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"vy += gravity"})," causes the projectile to accelerate upward into the sky instead of falling downward. In Cartesian 2D, gravity must be subtracted."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Elasticity > 1.0 Energy Leak"}),e.jsxs("p",{className:"text-slate-400",children:["Setting elasticity to 1.1 creates an impossible super-elastic bounce that gains kinetic energy with every impact, launching the ball into infinity. Keep ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"0.0 <= elasticity <= 1.0"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-amber-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-amber-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I understand Forward Euler Integration (Acceleration → Velocity → Position)","I know how to decompose launch speed and angle into `(vx, vy)` vectors","I subtract downward gravitational acceleration (`vy -= g * dt`) on each frame tick","I know how to reverse velocity with restitution elasticity (`vy = -vy * e`) on collision","I always snap coordinates to floor height (`y = floor_y`) to prevent tunneling","I clamp micro-jitter velocities when kinetic energy drops below threshold"].map((r,i)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-amber-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:r})]},i))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-amber-900/20 rounded-2xl p-5 border border-amber-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How video games like Angry Birds, Worms, and Super Mario use the exact same gravitational Euler equations to simulate jumps and projectile arcs!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How switching between Moon, Earth, and Jupiter presets changes the parabolic flight apex from floaty and lofty to tight and heavy!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Add aerodynamic wind resistance by applying ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"vx += wind_acc * dt"})," to blow the projectile back!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"When Isaac Newton formulated the laws of motion in 1687, he laid the foundation for modern science. By writing these three simple lines of code—updating velocity with acceleration and position with velocity—you bring Newtonian mechanics to life inside your computer, unlocking the physics engine that powers everything from retro platformers to NASA spacecraft trajectories."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(y,{title:"2D Physics & Gravity Simulation FAQs",questions:ee})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(b,{content:ae,title:"Topic 4: 2D Physics & Gravity Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic4_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(v,{note:"Physics in coding is pure magic! At Coder & AccoTax in Barrackpore and Kolkata, when students first witness their ball launch along a mathematical parabola and bounce realistically across the floor, they realize that physics isn't just dry textbook formulas—it is the living, beating heart of game development and creative software engineering!"})})]})]})},he=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"}));export{de as T,me as a,pe as b,ue as c,he as d};
