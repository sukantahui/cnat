import{b as i,j as e,a9 as A}from"./vendor-react-core-ChRuzK86.js";import{F as w,P as _,T as N}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as b}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const E=[{question:"How do you calculate the aim angle from a turret `(tx, ty)` toward mouse coordinates `(mx, my)`?",shortAnswer:"`aim_angle = math.degrees(math.atan2(my - ty, mx - tx))`.",explanation:"The two-argument arctangent function `atan2(dy, dx)` returns the exact angle in radians across all 4 quadrants.",hint:"What trigonometric function computes angles between two 2D points?",level:"basic",codeExample:`dx = mx - tx; dy = my - ty
angle = math.degrees(math.atan2(dy, dx))`},{question:"Why is `math.atan2(dy, dx)` preferred over `math.atan(dy / dx)`?",shortAnswer:"Because `atan2` handles division-by-zero when `dx == 0` and correctly distinguishes all 4 quadrants without sign ambiguity.",explanation:"`atan2` is the robust industry standard for all geometric angle calculations.",hint:"Why avoid division by zero in tangent calculations?",level:"moderate",codeExample:"# atan2 handles dx=0 and all 4 quadrants safely"},{question:"What is Inertial Drift in vehicle physics?",shortAnswer:"The tendency of a spacecraft or vehicle to continue moving along its velocity vector even after rotating heading in another direction.",explanation:"Demonstrates Newton's First Law of Motion (conservation of momentum).",hint:"What physics principle causes spacecraft to drift sideways while turning?",level:"basic",codeExample:"x += vx; y += vy  # Continuous inertial drift"},{question:"How do you simulate forward thrust acceleration along a vehicle's heading angle `theta`?",shortAnswer:"`rad = math.radians(theta); vx += math.cos(rad) * thrust; vy += math.sin(rad) * thrust`.",explanation:"Trigonometric vector projection resolves thrust into Cartesian X and Y acceleration components.",hint:"How is forward thrust broken into X and Y velocity components?",level:"basic",codeExample:"vx += math.cos(rad) * a; vy += math.sin(rad) * a"},{question:"Why is friction damping (`vx *= 0.985`, `vy *= 0.985`) essential in 2D space games?",shortAnswer:"Without damping, acceleration accumulates indefinitely, causing vehicles to reach uncontrollable warp speeds.",explanation:"Friction creates a natural terminal velocity ceiling for comfortable steering.",hint:"What prevents spaceships from accelerating to infinite speed?",level:"basic",codeExample:"vx *= 0.985; vy *= 0.985  # Damping factor"},{question:"What is Differential Drive (Tank Steering)?",shortAnswer:"A steering system using independent left and right tread speeds: linear velocity is average speed, angular velocity is speed difference.",explanation:"Differential drive allows tanks and mobile robots to rotate in place with zero turning radius.",hint:"What steering system drives robots with independent left and right wheel speeds?",level:"moderate",codeExample:"linear_v = (vl + vr)/2; angular_v = (vr - vl) * k"},{question:"How do you implement bullet projectile firing from a rotating turret barrel?",shortAnswer:"Spawn bullet at `(tx + cos(rad)*barrel_len, ty + sin(rad)*barrel_len)` with velocity `(cos(rad)*bullet_speed, sin(rad)*bullet_speed)`.",explanation:"Vector math positions the bullet at the barrel muzzle and imparts forward velocity.",hint:"How is bullet velocity aligned with turret aim angle?",level:"moderate",codeExample:"b_vx = math.cos(rad) * speed; b_vy = math.sin(rad) * speed"},{question:"What is Toroidal Screen Wrapping in arcade space shooters?",shortAnswer:"When an object exits one edge of the screen, it instantly reappears on the opposite edge (`if x > max_x: x = -max_x`).",explanation:"Toroidal topology creates an endless wrap-around arena.",hint:"What boundary behavior wraps objects from right to left edge?",level:"basic",codeExample:`if x > 350: x = -350
elif x < -350: x = 350`},{question:"How do you calculate vehicle speed magnitude from `vx` and `vy`?",shortAnswer:"`speed = math.hypot(vx, vy)` (or `math.sqrt(vx**2 + vy**2)`).",explanation:"Pythagorean theorem computes scalar velocity magnitude.",hint:"What math function calculates 2D vector length?",level:"basic",codeExample:"speed = math.hypot(vx, vy)"},{question:"What is Steering Turn Rate (Angular Velocity) in degrees per frame?",shortAnswer:"The maximum rotational speed an entity can turn when steering keys are pressed (e.g. 5° per frame = 300°/sec).",explanation:"Controls handling responsiveness and turning agility.",hint:"What variable dictates how fast vehicles turn?",level:"basic",codeExample:"angle = (angle + turn_rate) % 360"},{question:"How do you clamp maximum forward vehicle speed?",shortAnswer:"If `math.hypot(vx, vy) > max_speed`: scale vector `vx = (vx / speed) * max_speed`, `vy = (vy / speed) * max_speed`.",explanation:"Vector clamping preserves direction while capping maximum scalar velocity.",hint:"How do you limit velocity while keeping direction intact?",level:"advanced",codeExample:"if speed > max_v: vx = (vx/speed)*max_v; vy = (vy/speed)*max_v"},{question:"What is Ackermann Steering Geometry in car racing games?",shortAnswer:"Automobile steering where the front wheels pivot at angles while rear wheels provide forward drive, creating a turning circle arc.",explanation:"Ackermann geometry accurately simulates cars and race vehicles.",hint:"What steering model simulates car front-wheel turning arcs?",level:"advanced",codeExample:"# Ackermann car steering kinematics"},{question:"How do you smooth out turret rotation so it doesn't snap instantly to the mouse pointer?",shortAnswer:"Interpolate current angle toward target angle by a fractional step: `angle += (target_angle - angle) * 0.1`.",explanation:"Linear interpolation (Lerp) adds realistic mechanical turret rotation weight.",hint:"What mathematical technique smoothly eases turret rotation toward targets?",level:"advanced",codeExample:"turret_angle += (aim_angle - turret_angle) * 0.1"},{question:"How do you draw an animated thruster flame that flickers behind a spaceship during thrust?",shortAnswer:"When `keys['Up']` is True, draw a yellow/orange triangle behind the ship with randomized length `10 + random.randint(0, 6)`.",explanation:"Randomized flame length creates dynamic jet exhaust effects.",hint:"How is thruster flame flickering animated in code?",level:"basic",codeExample:"flame_len = 12 + random.randint(-2, 4)"},{question:"Why does `math.radians()` need to be called before `math.cos()` in Python?",shortAnswer:"Because Python's standard math trigonometry functions expect angles in radians (`0` to `2*pi`), while Turtle angles are in degrees (`0` to `360`).",explanation:"Angle unit conversion is required when bridging Turtle degrees to Python math.",hint:"Why convert degrees to radians before using sin/cos?",level:"basic",codeExample:"rad = math.radians(degrees_angle)"},{question:"What is Reverse Gear / Braking in vehicle controls?",shortAnswer:"Down Arrow applies negative acceleration `vx -= cos(rad)*a`, slowing forward motion or reversing if stopped.",explanation:"Braking opposes current velocity vector.",hint:"How does Down Arrow apply reverse acceleration?",level:"basic",codeExample:"if keys['Down']: vx -= math.cos(rad)*0.2; vy -= math.sin(rad)*0.2"},{question:"How do you calculate the angle between two moving game entities?",shortAnswer:"`angle = math.degrees(math.atan2(e2['y'] - e1['y'], e2['x'] - e1['x']))`.",explanation:"Used by enemy AI to aim weapons toward the player.",hint:"How does enemy AI compute aim angles toward players?",level:"moderate",codeExample:"ai_aim = math.degrees(math.atan2(p.y - ai.y, p.x - ai.x))"},{question:"What is Skid Steer in construction machinery and robotic rovers?",shortAnswer:"Steering achieved by running left and right wheels at different speeds, skidding tires across ground to pivot.",explanation:"Identical to dual-track tank drive mechanics.",hint:"What is the robotics term for tank-style steering?",level:"moderate",codeExample:"# Skid steering robot rover kinematics"},{question:"How do you render a trajectory aim line showing where a cannon will shoot?",shortAnswer:"Draw a dashed line extending from turret position along `aim_angle` for 200 pixels.",explanation:"Laser sight aim lines provide visual aiming aids for players.",hint:"How is a laser aiming sight line drawn in Turtle?",level:"moderate",codeExample:"t.penup(); t.goto(tx, ty); t.setheading(angle); t.pendown(); t.forward(200)"},{question:"What is Screen Shake on heavy weapon discharge?",shortAnswer:"Adding small randomized offsets `(random(-5, 5), random(-5, 5))` to the camera viewport for 3-5 frames after firing.",explanation:"Screen shake adds intense visual impact and weapon recoil feedback.",hint:"What juice effect adds camera vibration upon firing weapons?",level:"advanced",codeExample:"camera_x += random.uniform(-4, 4); camera_y += random.uniform(-4, 4)"},{question:"How do you implement Weapon Recoil physics on the player vehicle?",shortAnswer:"Push the vehicle in the exact opposite direction of fire: `vx -= cos(rad)*recoil_force`, `vy -= sin(rad)*recoil_force`.",explanation:"Newton's Third Law (action and reaction) adds satisfying tactile physics.",hint:"How does Newton's third law impart weapon recoil to the player ship?",level:"moderate",codeExample:"vx -= math.cos(rad) * 2.0; vy -= math.sin(rad) * 2.0"},{question:"What is Crosshair Tracking in mouse-aimed arcade games?",shortAnswer:"Drawing a reticle sprite at current mouse coordinates `(mx, my)` to represent the target cursor.",explanation:"Custom crosshair reticles replace standard OS mouse arrows.",hint:"What sprite represents the target point under the mouse pointer?",level:"basic",codeExample:"draw_crosshair(t, mouse_x, mouse_y)"},{question:"How do you normalize angles to keep them within the `[0, 360)` range?",shortAnswer:"`angle = angle % 360`.",explanation:"Modulo arithmetic keeps angle variables within standard degree ranges.",hint:"What operator wraps angles into a 0-360 range?",level:"basic",codeExample:"angle = (angle + delta) % 360"},{question:"What is Strafing vs Turning in 2D top-down shooter controls?",shortAnswer:"Turning rotates heading angle; strafing moves laterally perpendicular to heading (`angle + 90°`) without rotating.",explanation:"Strafing allows players to dodge incoming fire while keeping weapons trained on enemies.",hint:"What movement moves sideways perpendicular to aim heading?",level:"advanced",codeExample:"strafe_rad = math.radians(angle + 90); x += math.cos(strafe_rad)*speed"},{question:"How do you simulate surface traction (ice vs asphalt) in vehicle physics?",shortAnswer:"Adjust damping factor: `friction = 0.995` for slick ice (long slide), `friction = 0.92` for high-traction asphalt (instant grip).",explanation:"Damping constants model diverse terrain traction physics.",hint:"How do damping values simulate ice versus asphalt surfaces?",level:"moderate",codeExample:"# Ice: 0.995 | Asphalt: 0.920"},{question:"How do you create an interactive radar minimap showing player heading and position?",shortAnswer:"Draw a small circle in the corner; plot a mini-arrow scaled down by `(x / world_w, y / world_h)` with heading `angle`.",explanation:"Minimaps provide situational awareness in large game worlds.",hint:"How is world coordinate scaling applied to radar minimaps?",level:"advanced",codeExample:"radar_x = radar_cx + (ship.x / world_scale)"},{question:"What is Dead Reckoning in multiplayer vehicle movement?",shortAnswer:"Predicting a remote vehicle's position between network updates using its last known velocity and heading: `pos += vel * dt`.",explanation:"Dead reckoning masks network latency in multiplayer flight games.",hint:"What prediction technique hides network lag in online games?",level:"expert",codeExample:"# Dead reckoning position extrapolation"},{question:"What is the 3-step Golden Rule for Real-Time Vehicle Controls in Python Turtle?",shortAnswer:"1. Track heading angle & key state dict | 2. Apply trigonometric thrust & damping in 60 FPS loop | 3. Aim turrets with `math.atan2`.",explanation:"This 3-step blueprint forms the kinematic engine for top-down flight and combat games.",hint:"What 3 steps build arcade vehicle physics in Turtle?",level:"basic",codeExample:"# 1. Keys & Heading → 2. Vector Thrust & Friction → 3. atan2 Aiming"},{question:"How does vector trigonometry for vehicle steering connect to aerospace and robotics engineering?",shortAnswer:"Because autonomous drones, quadcopters, self-driving cars, and spacecraft all use these exact vector acceleration and Euler kinematic equations.",explanation:"Game physics kinematics are identical to real-world robotics control mathematics.",hint:"How do 2D vehicle steering vectors relate to drone and spacecraft navigation?",level:"basic",codeExample:"# Universal robotics and aerospace guidance kinematics"},{question:"Why do players love inertia-based spaceship physics (Asteroids feel)?",shortAnswer:"Because mastering momentum, drift management, and retro-thrusting delivers a deeply rewarding, skillful tactile gameplay feel.",explanation:"Inertia and drift create emergent gameplay mastery.",hint:"Why is inertial drifting engaging for video game players?",level:"basic",codeExample:"# Satisfying momentum and drift game mechanics"}],j=`================================================================================\r
  TOPIC 5: REAL-TIME USER CONTROLS: MOVING, STEERING, AND AIMING\r
  MODULE: 005_006 - Event Handling & User Interaction\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. ROTATIONAL STEERING & INERTIA (ASTEROIDS MODEL)\r
--------------------------------------------------------------------------------\r
- Heading Angle: \`angle += turn_speed\` (Left/Right keys)\r
- Thrust Acceleration: \`vx += math.cos(rad) * thrust\`, \`vy += math.sin(rad) * thrust\`\r
- Friction / Damping: \`vx *= 0.985\`, \`vy *= 0.985\` (Prevents runaway infinite velocity)\r
\r
2. TRIGONOMETRIC MOUSE AIMING (ARTILLERY TURRETS)\r
--------------------------------------------------------------------------------\r
To point a cannon or weapon directly toward mouse coordinates \`(mx, my)\`:\r
\`\`\`python\r
dx = mx - turret_x\r
dy = my - turret_y\r
aim_angle = math.degrees(math.atan2(dy, dx))\r
\`\`\`\r
\r
3. DIFFERENTIAL TANK DRIVE\r
--------------------------------------------------------------------------------\r
- Linear Velocity: \`(v_left + v_right) / 2.0\`\r
- Angular Velocity: \`(v_right - v_left) * scale\`\r
Allows turning in place (skid steering) and zero-radius pivot turns.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,k=()=>{const[t,o]=i.useState("concept"),[c,g]=i.useState(7e4),p=i.useRef([]);i.useEffect(()=>{const n=new IntersectionObserver(d=>{d.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.1});return p.current.forEach(d=>{d&&n.observe(d)}),()=>n.disconnect()},[]);const r=n=>{n&&!p.current.includes(n)&&p.current.push(n)},u=[{id:101,name:"Mamata",center:"Barrackpore",salary:75e3,score:4.8},{id:102,name:"Debangshu",center:"Jadavpur",salary:85e3,score:4.9},{id:103,name:"Susmita",center:"Kolkata",salary:92e3,score:4.7},{id:104,name:"Mahima",center:"Ichapur",salary:68e3,score:4.6}].filter(n=>n.salary>=c);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 006 · Topic 5"})]}),e.jsx("h1",{className:"text-2xl sm:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-4",children:"Real-time user controls: moving, steering, and aiming"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Build real-time interactive graphical software with keyboard bindings, mouse clicks, and drag events."}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium text-slate-400",children:[e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300",children:"⚡ Pythonic Architecture"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300",children:"🧮 Clean Code & Idioms"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-indigo-300",children:"🔄 Robust Error Handling"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300",children:"💾 Production Scalability"})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-lg",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: Real-time user controls: moving, steering, and aiming"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Understanding Python mechanics and design patterns from first principles"})]})]}),e.jsxs("div",{className:"mt-6 grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"💡"})," Architectural Insight"]}),e.jsxs("p",{className:"text-sm text-slate-200 leading-relaxed font-medium",children:["In modern software engineering, ",e.jsx("strong",{className:"text-teal-300",children:"Real-time user controls: moving, steering, and aiming"})," provides the idiomatic abstractions necessary to build clean, maintainable, and high-performance applications."]}),e.jsx("div",{className:"my-2 p-3 rounded-lg bg-teal-950/40 border border-teal-800/60 font-mono text-xs sm:text-sm text-teal-200 text-center font-bold",children:"Readable Syntax · Deterministic Execution · Fast Prototyping"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"By adhering to PEP 8 standards and leveraging Python's rich standard library, developers eliminate boilerplate and deliver enterprise-grade code."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-teal-950/30 border border-teal-800/40 text-xs text-teal-200",children:["🎯 ",e.jsx("strong",{children:"Teacher's Law:"})," ",e.jsx("em",{children:'"Readability counts! Simple is better than complex, and complex is better than complicated."'})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"🏫"})," Real-World Engineering Analogy"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Imagine an automated logistics dispatch office in Barrackpore:"}),e.jsxs("ul",{className:"text-xs text-slate-400 mt-2 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Structured Data:"})," Every consignment has a labeled tracking slip (Dictionary / Class) containing destination, weight, and value."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Standardized Pipeline:"})," Packages are sorted, validated, and dispatched through deterministic routing channels."]})]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200",children:["✨ ",e.jsx("strong",{children:"Engineering Gain:"})," Zero delivery ambiguity and 100% operational transparency!"]})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"⚡"})," Interactive Python Workbench: Real-time user controls: moving, steering, and aiming"]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"View:"}),e.jsx("button",{onClick:()=>o("concept"),className:A("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",t==="concept"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Structured View"}),e.jsx("button",{onClick:()=>o("json"),className:A("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",t==="json"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Raw Dictionary JSON"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("label",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Filter Minimum Salary (₹):"}),e.jsxs("select",{value:c,onChange:n=>g(Number(n.target.value)),className:"px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-teal-400 focus:outline-none",children:[e.jsx("option",{value:6e4,children:"₹60,000+ (All 4 Records)"}),e.jsx("option",{value:75e3,children:"₹75,000+ (3 Records)"}),e.jsx("option",{value:85e3,children:"₹85,000+ (2 Records)"}),e.jsx("option",{value:9e4,children:"₹90,000+ (Top Earner)"})]})]})]}),t==="concept"?e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"pb-2",children:"ID"}),e.jsx("th",{className:"pb-2",children:"Employee"}),e.jsx("th",{className:"pb-2",children:"Location"}),e.jsx("th",{className:"pb-2",children:"Salary"}),e.jsx("th",{className:"pb-2",children:"Performance"}),e.jsx("th",{className:"pb-2",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/50 text-slate-300",children:u.map(n=>e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"py-2.5 text-slate-500",children:n.id}),e.jsx("td",{className:"py-2.5 font-bold text-white",children:n.name}),e.jsx("td",{className:"py-2.5 text-cyan-300",children:n.center}),e.jsxs("td",{className:"py-2.5 text-slate-300 font-mono",children:["₹",n.salary.toLocaleString("en-IN")]}),e.jsx("td",{className:"py-2.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/60",children:["⭐ ",n.score]})}),e.jsx("td",{className:"py-2.5 text-emerald-400 font-bold",children:"Active"})]},n.id))})]})}):e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:e.jsx("pre",{className:"font-mono text-xs text-teal-300 overflow-x-auto",children:JSON.stringify(u,null,2)})})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏢"})," Real-World Engineering Scenarios (West Bengal Context)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300",children:"BARRACKPORE ENTERPRISE"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Barrackpore Hub"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Automated Billing & Invoicing Microservice"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Mamata implemented automated PDF invoice generation in Barrackpore processing ₹45 Lakh monthly commercial revenue, utilizing clean Python dictionaries and file streams with zero downtime."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300",children:"100% Automated Financial Auditing"})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300",children:"JADAVPUR ROBOTICS"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Jadavpur University"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Real-Time Sensor Telemetry Ingestion"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Debangshu programmed IoT telemetry logging across Arduino microcontrollers and Python backends over serial streams, logging 10,000 telemetry packets per second with robust exception recovery."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-teal-300",children:"Sub-Millisecond Telemetry Ingestion"})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Common Pitfalls & Production Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Beginner Pitfalls"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Mutable Default Arguments:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def fn(item, arr=[])"})," shares the exact same list instance across all calls. Always use ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr=None"}),"!"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Bare Except Clauses:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"except:"})," silently catches keyboard interrupts (Ctrl+C) and system exits. Always catch specific exceptions!"]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✓"})," Production Best Practices"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Leverage Context Managers:"}),"Always open files and database connections with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"with open(...) as f:"})," to guarantee resource closure even on unexpected crashes."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Static Type Annotations:"}),"Add Python 3.12+ type hints (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"def add(x: int, y: int) -> int:"}),") to catch runtime type mismatches early via MyPy."]})]})]})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(w,{title:"Real-time user controls: moving, steering, and aiming FAQs",questions:E,subtitle:"Test your comprehension with 30 deep-dive questions",showPrint:!0,showExpandAll:!0,showSearch:!0,showProgress:!0})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(_,{content:j,title:"Real-time user controls: moving, steering, and aiming",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic5_note.txt"})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(N,{note:"In software development, simplicity is the ultimate sophistication. Mastering Python core fundamentals and writing clean, idiomatic code makes you a 10x more productive engineer in any domain, from web backends to data science and AI!"})}),e.jsx("footer",{className:"max-w-5xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-400",children:e.jsx("span",{children:"Topic 5 · Real-time user controls: moving, steering, and aiming · Python Masterclass · Coder & AccoTax Barrackpore"})})]})]})},z=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),S=[{question:"What is a Finite State Machine (FSM) in software architecture?",shortAnswer:"A behavioral design pattern where an application exists in exactly one state at a time from a finite set of states (e.g. MENU, PLAYING, PAUSED, GAME_OVER).",explanation:"FSMs eliminate chaotic spaghetti flags by establishing clear transitions between discrete application modes.",hint:"What pattern models application lifecycle as discrete mutually exclusive states?",level:"basic",codeExample:"state = 'MENU'  # 'MENU' → 'PLAYING' → 'GAME_OVER'"},{question:"How does an FSM prevent keyboard inputs from moving a player while the game is paused?",shortAnswer:"By checking `if state == 'PLAYING': move_player()` inside the key handler or physics loop.",explanation:"State checks filter out inappropriate actions in non-playable states.",hint:"How does checking state prevent inputs during pause?",level:"basic",codeExample:"if state != 'PLAYING': return"},{question:"What is State-Driven Input Routing?",shortAnswer:"Mapping a single physical key (e.g. Spacebar) to different logical actions based on current state (Start in Menu, Jump in Playing, Restart in Game Over).",explanation:"Centralizes event dispatching and prevents key conflict bugs.",hint:"What technique dispatches the same key to different actions depending on state?",level:"moderate",codeExample:`def on_space():
    if state == 'MENU': start()
    elif state == 'GAME_OVER': restart()`},{question:"What happens to the physics loop when a game enters the `PAUSED` state?",shortAnswer:"Kinematic position updates (`x += vx`) are skipped, but the screen continues redrawing the frozen scene and pause menu.",explanation:"Freezing physics preserves entity positions while keeping the GUI responsive.",hint:"How does pausing affect physics versus rendering?",level:"basic",codeExample:"if state == 'PLAYING': update_physics()"},{question:"How do you implement a Restart / Play Again feature cleanly in an FSM?",shortAnswer:"Call a `reset_game()` function that resets score to 0, restores player health/lives, clears active bullets/enemies, and transitions state to `PLAYING`.",explanation:"Centralized reset functions guarantee clean restarts without lingering residual state.",hint:"What function re-initializes all game state variables upon restart?",level:"basic",codeExample:`def reset_game():
    score = 0; lives = 3; entities.clear(); state = 'PLAYING'`},{question:"What is the Transition Function in state machine theory?",shortAnswer:"The logic that dictates when and how the system changes from its current state to a target state based on an event trigger.",explanation:"Transitions enforce valid state paths (e.g. Cannot transition from PAUSED directly to GAME_OVER without resuming).",hint:"What logic validates moving from one state to another?",level:"moderate",codeExample:"# State Transition: MENU → PLAYING → PAUSED → PLAYING"},{question:"Why is an enum or string state variable better than 5 separate booleans (`is_menu`, `is_paused`, `is_gameover`)?",shortAnswer:"Because booleans can enter invalid contradictory states (e.g. `is_menu=True` AND `is_gameover=True`), whereas a single state variable guarantees mutual exclusivity.",explanation:"Eliminates illegal multi-state race conditions.",hint:"Why avoid multiple independent booleans for game states?",level:"moderate",codeExample:`# GOOD: state = 'PAUSED'
# BAD: is_paused = True; is_playing = True`},{question:"How do you render a semi-transparent modal pause dialog box in Turtle?",shortAnswer:"Draw the frozen game world, then draw a dark centered rectangle with bright text overlay (`PAUSED - Press P to Resume`).",explanation:"Modal overlays provide immediate visual confirmation of the paused state.",hint:"How is a modal pause menu rendered over the game canvas?",level:"moderate",codeExample:"draw_game_world(); if is_paused: draw_pause_modal()"},{question:"What is High Score Persistence across game sessions?",shortAnswer:"Saving the highest achieved score to a local text/JSON file (`highscore.json`) and loading it at startup in the `MENU` state.",explanation:"Persistent file I/O keeps player records intact across program restarts.",hint:"How are high scores saved between game sessions?",level:"moderate",codeExample:"with open('highscore.txt', 'w') as f: f.write(str(high_score))"},{question:"What is the State Pattern in Object-Oriented Programming (GoF)?",shortAnswer:"An OOP design pattern where each state is a separate class with `update()`, `draw()`, and `handle_input()` methods.",explanation:"The State pattern allows large game engines to swap entire state objects polymorphically.",hint:"What OOP pattern encapsulates states as Polymorphic classes?",level:"advanced",codeExample:`class PlayingState:
    def update(self): ...
    def draw(self): ...`},{question:"How do you handle Level Progression transitions (e.g. Level 1 → Level 2)?",shortAnswer:"When all enemies are cleared, transition to `LEVEL_TRANSITION` state, display 'LEVEL COMPLETED', and load Level 2 after 2 seconds.",explanation:"Staged transitions give players a rewarding pause between difficulty tiers.",hint:"What state handles rewards between game stages?",level:"moderate",codeExample:"if len(enemies) == 0: state = 'LEVEL_CLEAR'"},{question:"Why should sound effects (BGM) be paused or muted when entering the `PAUSED` state?",shortAnswer:"To match the visual freeze and provide an auditory cue that action has halted.",explanation:"Audio-visual synchronization reinforces game state clarity.",hint:"Why should music mute or pause in pause menus?",level:"basic",codeExample:"if state == 'PAUSED': bgm.pause()"},{question:"How do you prevent 'Input Bleed' when switching between states?",shortAnswer:"Wipe active key press states (`keys.clear()`) whenever transitioning between states.",explanation:"Prevents a jump or fire action queued in the menu from firing automatically in the first frame of gameplay.",hint:"How do you clear held keys upon transitioning into gameplay?",level:"advanced",codeExample:"keys.clear()  # Prevent input bleed"},{question:"What is a Splash / Loading Screen in game lifecycles?",shortAnswer:"An initial `SPLASH` state that displays company branding and loads assets into memory before displaying the main menu.",explanation:"Splash states mask asset preloading and initialization.",hint:"What initial state displays company logos before the main menu?",level:"basic",codeExample:"# SPLASH → MAIN_MENU"},{question:"How do you animate a blinking 'PRESS SPACE TO START' banner in the `MENU` state?",shortAnswer:"Use modulo arithmetic on the frame counter: `if (frame // 30) % 2 == 0: draw_text()`.",explanation:"Periodic frame modulo toggles visibility every 0.5 seconds.",hint:"How does frame modulo create retro blinking text?",level:"basic",codeExample:"if (frame // 30) % 2 == 0: draw_press_space()"},{question:"What is State Stack (Pushdown Automaton) in nested UI menus?",shortAnswer:"Pushing sub-menus (e.g. Audio Settings) onto a stack, so pressing Escape pops back to the previous Pause menu.",explanation:"Stack architectures manage multi-level hierarchical menus cleanly.",hint:"What data structure manages nested pause and settings submenus?",level:"expert",codeExample:"state_stack.push('SETTINGS'); state_stack.pop()"},{question:"How do you implement an Invulnerability / Spawn Shield state after player respawn?",shortAnswer:"Set `invulnerable_timer = 120` (2 seconds); during this window, skip collision checks and blink the player sprite.",explanation:"Spawn shields prevent unfair instant deaths upon respawning.",hint:"What timer protects newly respawned players from instant death?",level:"moderate",codeExample:"if player.invulnerable: blink_sprite(); return"},{question:"What is Game Loop Decoupling in state machines?",shortAnswer:"Keeping the main 60 FPS loop running continuously, delegating update/draw execution to whichever state is active.",explanation:"Avoids tearing down and rebuilding the event loop on state transitions.",hint:"Why should one outer loop manage all application states?",level:"moderate",codeExample:"while True: state_handlers[current_state]()"},{question:"How do you display game statistics (Accuracy, Enemies Killed, Time Elapsed) on the `GAME_OVER` screen?",shortAnswer:"Track telemetry metrics in the `game_state` dictionary and render them inside the `GAME_OVER` branch.",explanation:"End-game summary screens enhance replayability.",hint:"Where are end-game player statistics displayed?",level:"basic",codeExample:"t.write(f'ACCURACY: {hits/shots*100:.1f}%')"},{question:"What is an Escape Key Menu Hierarchy?",shortAnswer:"Esc in game opens Pause menu; Esc in Pause menu resumes; Esc in Main Menu prompts to Quit.",explanation:"Consistent Escape routing provides intuitive navigation across desktop applications.",hint:"How does Escape key navigation work across game screens?",level:"moderate",codeExample:"# Esc: In-Game → Pause | Pause → Resume | Menu → Exit"},{question:"How do you implement a Victory / Game Won state?",shortAnswer:"When final boss health reaches 0 or all 10 levels are beaten, transition to `VICTORY`, display fireworks and credits.",explanation:"Victory states reward player campaign completion.",hint:"What state celebrates completing all game levels?",level:"basic",codeExample:"if boss_health <= 0: state = 'VICTORY'"},{question:"What is Delta-Time freezing during Pause?",shortAnswer:"Setting `dt = 0` while paused, so all kinematic equations (`pos += vel * dt`) automatically calculate zero displacement.",explanation:"Zero-scaling delta-time freezes entire physics worlds instantly with zero special-case code.",hint:"How does setting dt = 0 freeze physics cleanly?",level:"advanced",codeExample:"dt = 0 if is_paused else measured_dt"},{question:"How do you prevent players from pausing during fatal death animations?",shortAnswer:"Transition directly to a `DYING` state that disables pause key bindings until the death animation finishes.",explanation:"Prevents players from breaking death sequences with pause glitches.",hint:"How do state machines lock out inputs during cutscenes and death animations?",level:"advanced",codeExample:"if state == 'DYING': ignore_pause_keys()"},{question:"What is State Serialization for Save Games?",shortAnswer:"Writing the entire `game_state` dictionary to a file using `json.dump()`, allowing players to resume their exact progress later.",explanation:"State serialization enables robust game saving and loading.",hint:"What process converts in-memory game state dictionaries to disk files?",level:"advanced",codeExample:"with open('save.json', 'w') as f: json.dump(game_state, f)"},{question:"How do you build an interactive Character Selection screen in the `MENU` state?",shortAnswer:"Display 3 character avatars; Left/Right arrow keys change `selected_char_idx`, updating stats preview before launching `PLAYING`.",explanation:"Character select screens configure starting player attributes.",hint:"How are character select menus constructed in Turtle?",level:"moderate",codeExample:"player['speed'] = characters[selected_idx]['speed']"},{question:"Why should `screen.tracer(0)` and `screen.update()` remain active across all states?",shortAnswer:"To ensure silky smooth rendering whether drawing static menu text, paused overlays, or 60 FPS gameplay.",explanation:"Unified rendering prevents screen flicker across state switches.",hint:"Why maintain double-buffering across all game states?",level:"basic",codeExample:"# Double-buffering active in Menu, Play, and Pause"},{question:"What is Confirmation Prompt in game exits?",shortAnswer:"Transitioning to `QUIT_CONFIRM` state ('Are you sure you want to quit? [Y/N]') before closing the application.",explanation:"Prevents accidental loss of game progress.",hint:"What dialog prevents accidental quitting?",level:"basic",codeExample:"state = 'CONFIRM_QUIT'"},{question:"What is the 3-step Golden Rule for Game State Management in Python Turtle?",shortAnswer:"1. Encapsulate state in an FSM variable | 2. Route inputs and physics by active state | 3. Render state-specific visuals with unified `screen.update()`.",explanation:"This 3-step blueprint forms the structural architecture of commercial games.",hint:"What 3 steps build robust game state management in Turtle?",level:"basic",codeExample:"# 1. state enum → 2. Branch inputs & physics → 3. Branch draw"},{question:"How does learning FSMs prepare students for professional software engineering?",shortAnswer:"Because Finite State Machines power network protocols (TCP handshakes), authentication lifecycles (OAuth), shopping checkouts, and UI state managers (Redux/XState).",explanation:"State machines are one of the most widely used architectural models in enterprise software engineering.",hint:"How do game state machines connect to enterprise software engineering?",level:"basic",codeExample:"# Universal FSM software architecture"},{question:"Why is code cleanliness and FSM design essential before adding 20 features to a game?",shortAnswer:"Without an FSM, adding new features creates exponential tangled boolean flags that cause endless game-breaking bugs.",explanation:"FSMs provide clear boundaries, making games effortlessly extensible.",hint:"Why do clean state machines prevent bug explosions as games grow?",level:"basic",codeExample:"# Extensible, modular, bug-free game architecture"}],T=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 6 - Managing game and interactive states (active, paused, game-over)\r
File: finite_state_machine_game_engine.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Finite State Machine (FSM) Game Architecture:\r
- State enum/string: "MENU", "PLAYING", "PAUSED", "GAME_OVER"\r
- State-specific rendering and physics logic.\r
- Clean transition events on Spacebar and Escape.\r
"""\r
\r
import turtle\r
\r
def run_fsm_game():\r
    screen = turtle.Screen()\r
    screen.title("FSM Game State Engine - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
\r
    game_state = {\r
        "current": "MENU",  # "MENU" | "PLAYING" | "PAUSED" | "GAME_OVER"\r
        "score": 0,\r
        "lives": 3,\r
        "player_x": 0,\r
        "ball_x": 0, "ball_y": 0, "ball_vx": 4, "ball_vy": 4\r
    }\r
\r
    def start_game():\r
        game_state["current"] = "PLAYING"\r
        game_state["score"] = 0\r
        game_state["lives"] = 3\r
        game_state["ball_x"] = 0\r
        game_state["ball_y"] = 0\r
\r
    def toggle_pause():\r
        if game_state["current"] == "PLAYING":\r
            game_state["current"] = "PAUSED"\r
        elif game_state["current"] == "PAUSED":\r
            game_state["current"] = "PLAYING"\r
\r
    def handle_space():\r
        if game_state["current"] in ["MENU", "GAME_OVER"]:\r
            start_game()\r
        elif game_state["current"] == "PLAYING":\r
            toggle_pause()\r
        elif game_state["current"] == "PAUSED":\r
            toggle_pause()\r
\r
    screen.onkeypress(handle_space, "space")\r
    screen.onkeypress(toggle_pause, "p")\r
    screen.onkeypress(toggle_pause, "P")\r
    screen.listen()\r
\r
    def tick():\r
        t.clear()\r
\r
        curr = game_state["current"]\r
\r
        # 1. MENU STATE RENDER\r
        if curr == "MENU":\r
            t.penup(); t.goto(0, 50); t.pendown()\r
            t.color("#38bdf8")\r
            t.write("CYBER BRICK ARENA", align="center", font=("Arial", 22, "bold"))\r
\r
            t.penup(); t.goto(0, -30); t.pendown()\r
            t.color("#34d399")\r
            t.write("PRESS SPACEBAR TO START GAME", align="center", font=("Arial", 13, "bold"))\r
\r
        # 2. PLAYING STATE (Physics + Render)\r
        elif curr == "PLAYING":\r
            # Ball Physics\r
            game_state["ball_x"] += game_state["ball_vx"]\r
            game_state["ball_y"] += game_state["ball_vy"]\r
\r
            if game_state["ball_x"] > 330 or game_state["ball_x"] < -330:\r
                game_state["ball_vx"] = -game_state["ball_vx"]\r
            if game_state["ball_y"] > 230:\r
                game_state["ball_vy"] = -game_state["ball_vy"]\r
            elif game_state["ball_y"] < -230:\r
                game_state["lives"] -= 1\r
                game_state["ball_x"] = 0; game_state["ball_y"] = 0\r
                if game_state["lives"] <= 0:\r
                    game_state["current"] = "GAME_OVER"\r
\r
            game_state["score"] += 1\r
\r
            # Render Ball\r
            t.penup(); t.goto(game_state["ball_x"], game_state["ball_y"]); t.pendown()\r
            t.color("white", "#fbbf24"); t.begin_fill(); t.circle(12); t.end_fill()\r
\r
            # HUD\r
            t.penup(); t.goto(-330, 230); t.pendown(); t.color("#38bdf8")\r
            t.write(f"SCORE: {game_state['score']}  |  LIVES: {game_state['lives']}  |  [P]: PAUSE", font=("Arial", 11, "bold"))\r
\r
        # 3. PAUSED STATE (Freeze physics + Draw overlay)\r
        elif curr == "PAUSED":\r
            # Draw Ball frozen\r
            t.penup(); t.goto(game_state["ball_x"], game_state["ball_y"]); t.pendown()\r
            t.color("white", "#64748b"); t.begin_fill(); t.circle(12); t.end_fill()\r
\r
            # Pause Banner\r
            t.penup(); t.goto(0, 20); t.pendown()\r
            t.color("#fbbf24")\r
            t.write("⏸ GAME PAUSED", align="center", font=("Arial", 20, "bold"))\r
            t.penup(); t.goto(0, -30); t.pendown()\r
            t.color("#94a3b8")\r
            t.write("Press 'P' or Spacebar to Resume", align="center", font=("Arial", 12))\r
\r
        # 4. GAME OVER STATE\r
        elif curr == "GAME_OVER":\r
            t.penup(); t.goto(0, 40); t.pendown()\r
            t.color("#f43f5e")\r
            t.write("💀 GAME OVER", align="center", font=("Arial", 22, "bold"))\r
\r
            t.penup(); t.goto(0, -20); t.pendown()\r
            t.color("#38bdf8")\r
            t.write(f"FINAL SCORE: {game_state['score']} PTS", align="center", font=("Arial", 14, "bold"))\r
\r
            t.penup(); t.goto(0, -60); t.pendown()\r
            t.color("#34d399")\r
            t.write("PRESS SPACEBAR TO RESTART", align="center", font=("Arial", 12, "bold"))\r
\r
        screen.update()\r
        screen.ontimer(tick, 16)\r
\r
    tick()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_fsm_game()\r
`,I=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 6 - Managing game and interactive states (active, paused, game-over)\r
File: state_driven_input_router.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
State-Driven Input Router Pattern:\r
Demonstrates dispatching the same physical keypress (e.g. Spacebar, Esc, Enter)\r
to completely different action handlers depending on current application state.\r
"""\r
\r
import turtle\r
\r
def run_input_router_demo():\r
    screen = turtle.Screen()\r
    screen.title("State-Driven Input Router - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
    state = {"mode": "SPLASH"}  # "SPLASH", "LEVEL_SELECT", "IN_GAME"\r
\r
    # Input Router Function\r
    def on_enter_key():\r
        curr = state["mode"]\r
        if curr == "SPLASH":\r
            state["mode"] = "LEVEL_SELECT"\r
        elif curr == "LEVEL_SELECT":\r
            state["mode"] = "IN_GAME"\r
        elif curr == "IN_GAME":\r
            state["mode"] = "SPLASH"\r
        render_state()\r
\r
    def render_state():\r
        t.clear()\r
        curr = state["mode"]\r
\r
        t.penup(); t.goto(0, 80); t.pendown()\r
        t.color("#38bdf8")\r
        t.write(f"CURRENT STATE: [{curr}]", align="center", font=("Arial", 16, "bold"))\r
\r
        t.penup(); t.goto(0, 0); t.pendown()\r
        t.color("#34d399")\r
        if curr == "SPLASH":\r
            t.write("PRESS [ENTER] TO CHOOSE LEVEL", align="center", font=("Arial", 12, "bold"))\r
        elif curr == "LEVEL_SELECT":\r
            t.write("PRESS [ENTER] TO LAUNCH LEVEL 1", align="center", font=("Arial", 12, "bold"))\r
        elif curr == "IN_GAME":\r
            t.write("PRESS [ENTER] TO RETURN TO TITLE SCREEN", align="center", font=("Arial", 12, "bold"))\r
\r
        screen.update()\r
\r
    screen.onkeypress(on_enter_key, "Return")\r
    screen.listen()\r
\r
    render_state()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_input_router_demo()\r
`,P=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 6 - Managing game and interactive states (active, paused, game-over)\r
File: modal_pause_overlay_system.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Modal Pause Dialog & Level Transition System:\r
Renders a stylized semi-transparent dark backdrop overlay and interactive modal dialog\r
when the game enters the PAUSED state.\r
"""\r
\r
import turtle\r
\r
def run_modal_pause_demo():\r
    screen = turtle.Screen()\r
    screen.title("Modal Pause Overlay System - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
    is_paused = [False]\r
    particles = [{"x": -200 + i*40, "y": 0, "vy": (i % 3 + 2)} for i in range(10)]\r
\r
    def toggle_pause():\r
        is_paused[0] = not is_paused[0]\r
\r
    screen.onkeypress(toggle_pause, "Escape")\r
    screen.onkeypress(toggle_pause, "space")\r
    screen.listen()\r
\r
    def tick():\r
        t.clear()\r
\r
        # Update Background Simulation\r
        if not is_paused[0]:\r
            for p in particles:\r
                p["y"] = (p["y"] + p["vy"])\r
                if p["y"] > 250: p["y"] = -250\r
\r
        # Draw Particles\r
        for p in particles:\r
            t.penup(); t.goto(p["x"], p["y"]); t.pendown()\r
            t.color("#38bdf8"); t.dot(12)\r
\r
        # Draw Modal Overlay if Paused\r
        if is_paused[0]:\r
            # Dim Backdrop Box\r
            t.penup(); t.goto(-200, -120); t.pendown()\r
            t.color("#38bdf8", "#0f172a"); t.pensize(3); t.begin_fill()\r
            for _ in range(2): t.forward(400); t.left(90); t.forward(240); t.left(90)\r
            t.end_fill()\r
\r
            # Modal Text\r
            t.penup(); t.goto(0, 50); t.pendown(); t.color("#fbbf24")\r
            t.write("PAUSE MENU", align="center", font=("Arial", 18, "bold"))\r
\r
            t.penup(); t.goto(0, 0); t.pendown(); t.color("#34d399")\r
            t.write("► [SPACE] RESUME GAME", align="center", font=("Arial", 12, "bold"))\r
\r
            t.penup(); t.goto(0, -40); t.pendown(); t.color("#f43f5e")\r
            t.write("► [ESC] TOGGLE PAUSE", align="center", font=("Arial", 12, "bold"))\r
        else:\r
            t.penup(); t.goto(-330, 230); t.pendown(); t.color("#34d399")\r
            t.write("SIMULATION RUNNING · PRESS ESCAPE TO PAUSE", font=("Arial", 11, "bold"))\r
\r
        screen.update()\r
        screen.ontimer(tick, 16)\r
\r
    tick()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_modal_pause_demo()\r
`,R=`================================================================================\r
  TOPIC 6: MANAGING GAME AND INTERACTIVE STATES (ACTIVE, PAUSED, GAME-OVER)\r
  MODULE: 005_006 - Event Handling & User Interaction\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS A FINITE STATE MACHINE (FSM)?\r
--------------------------------------------------------------------------------\r
A Finite State Machine organizes application lifecycle into discrete states:\r
1. \`MENU\`: Title screen, character selection, instructions.\r
2. \`PLAYING\`: Active 60 FPS physics, player controls, collision detection.\r
3. \`PAUSED\`: Physics frozen, modal pause overlay displayed.\r
4. \`GAME_OVER\`: High score display, stats summary, restart prompt.\r
\r
2. STATE-DRIVEN INPUT ROUTING\r
--------------------------------------------------------------------------------\r
Rather than creating separate key bindings for every screen, a single key handler\r
checks the active state and routes accordingly:\r
\`\`\`python\r
def handle_space():\r
    if state == "MENU": start_game()\r
    elif state == "PLAYING": pause_game()\r
    elif state == "PAUSED": resume_game()\r
    elif state == "GAME_OVER": restart_game()\r
\`\`\`\r
\r
3. STATE-SPECIFIC RENDERING PASSES\r
--------------------------------------------------------------------------------\r
Inside the 60 FPS loop, branch rendering based on \`current_state\`.\r
When in \`PAUSED\`, render frozen world graphics followed by a dim modal dialog box.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,M=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulseActiveState {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.6)); }
  50% { transform: scale(1.05); filter: drop-shadow(0 0 16px rgba(56, 189, 248, 0.9)); }
}
@keyframes blinkPrompt {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
`,D=()=>{const[t,o]=i.useState("MENU"),[c,g]=i.useState(0),[p,r]=i.useState(3),[h,u]=i.useState({x:160,y:90,vx:4,vy:-3});i.useEffect(()=>{if(t!=="PLAYING")return;const s=setInterval(()=>{u(a=>{let l=a.x+a.vx,x=a.y+a.vy,v=a.vx,f=a.vy;return(l>=295||l<=25)&&(v=-v),x<=25?f=-f:x>=155&&(r(y=>y<=1?(o("GAME_OVER"),0):y-1),l=160,x=90,f=-Math.abs(f)),g(y=>y+1),{x:l,y:x,vx:v,vy:f}})},25);return()=>clearInterval(s)},[t]);const n=()=>{t==="MENU"||t==="GAME_OVER"?(g(0),r(3),u({x:160,y:90,vx:4,vy:-3}),o("PLAYING")):t==="PLAYING"?o("PAUSED"):t==="PAUSED"&&o("PLAYING")},d=[{name:"Finite State Machine (FSM)",returnType:"Architectural Pattern",purpose:"Ensures application exists in exactly one mutually exclusive state ('MENU', 'PLAYING', 'PAUSED', 'GAME_OVER').",usage:"game_state['current'] = 'PLAYING'"},{name:"State-Driven Input Router",returnType:"Event Dispatching",purpose:"Routes single physical key (Space) to different callbacks based on active state (Start/Pause/Resume/Restart).",usage:`if state == 'MENU': start()
elif state == 'PLAYING': pause()`},{name:"Physics Freezing during Pause",returnType:"Kinematic Isolation",purpose:"Bypasses kinematic coordinate updates while keeping the Tkinter redraw loop and UI active.",usage:"if state == 'PLAYING': update_physics()"},{name:"Modal Overlay Rendering",returnType:"UI Compositing",purpose:"Draws semi-transparent dark backdrop box and pause menu text on top of frozen world graphics.",usage:"if is_paused: draw_modal_overlay()"}],m=[{id:"MENU",name:"1. MENU",desc:"Title Screen & Controls Guide"},{id:"PLAYING",name:"2. PLAYING",desc:"60 FPS Physics & Player Controls"},{id:"PAUSED",name:"3. PAUSED",desc:"Frozen Physics & Modal Overlay"},{id:"GAME_OVER",name:"4. GAME_OVER",desc:"Stats Summary & Restart Prompt"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:M}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_006 · Event Handling & Interaction · Topic 6"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent",children:"Managing Game & Interactive States: FSM Architecture"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Eliminate spaghetti boolean flags. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Finite State Machines (FSM)"}),", ",e.jsx("span",{className:"text-emerald-300 font-semibold",children:"State-Driven Input Routing"}),", ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Modal Pause Overlays"}),", and ",e.jsx("span",{className:"text-purple-400 font-semibold",children:"Clean Game Lifecycles"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🕹️ 4-State Game Lifecycle (Menu, Play, Pause, Over)"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⚡ State-Driven Input Routing"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"⏸️ Modal Backdrop Pause System"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Interactive Finite State Machine Engine"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Observe how the same Spacebar trigger dispatches completely different actions across each application state."})]}),e.jsxs("button",{onClick:n,className:"px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 transition cursor-pointer flex items-center gap-2",children:[e.jsx("span",{children:"⌨️"})," Press Spacebar (Action: ",t==="MENU"?"Start Game":t==="PLAYING"?"Pause Game":t==="PAUSED"?"Resume Game":"Restart Game",")"]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:m.map(s=>{const a=t===s.id;return e.jsxs("button",{onClick:()=>o(s.id),className:`p-3 rounded-xl border text-left transition cursor-pointer ${a?"bg-cyan-500/20 border-cyan-400/80 shadow-md shadow-cyan-500/20 animate-[pulseActiveState_3s_infinite]":"bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:`font-mono font-bold text-xs ${a?"text-cyan-300":"text-slate-300"}`,children:s.name}),a&&e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"})]}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:s.desc})]},s.id)})}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:["Live State Viewport (CURRENT: ",t,")"]}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg border border-slate-800 select-none",children:[e.jsx("rect",{x:"15",y:"15",width:"290",height:"150",rx:"6",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),t==="MENU"&&e.jsxs("g",{children:[e.jsx("text",{x:"160",y:"70",fill:"#38bdf8",fontSize:"16",fontWeight:"bold",textAnchor:"middle",fontFamily:"sans-serif",children:"CYBER BRICK ARENA"}),e.jsx("text",{x:"160",y:"115",fill:"#34d399",fontSize:"10",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",className:"animate-[blinkPrompt_1.2s_infinite]",children:"► PRESS SPACEBAR TO START"})]}),t==="PLAYING"&&e.jsxs("g",{children:[e.jsx("circle",{cx:h.x,cy:h.y,r:"8",fill:"#fbbf24",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsxs("text",{x:"25",y:"32",fill:"#38bdf8",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",children:["SCORE: ",c," | LIVES: ","❤️".repeat(p)]})]}),t==="PAUSED"&&e.jsxs("g",{children:[e.jsx("circle",{cx:h.x,cy:h.y,r:"8",fill:"#64748b",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("rect",{x:"60",y:"45",width:"200",height:"90",rx:"8",fill:"#020617",stroke:"#38bdf8",strokeWidth:"2",opacity:"0.95"}),e.jsx("text",{x:"160",y:"80",fill:"#fbbf24",fontSize:"13",fontWeight:"bold",textAnchor:"middle",fontFamily:"sans-serif",children:"⏸ GAME PAUSED"}),e.jsx("text",{x:"160",y:"105",fill:"#94a3b8",fontSize:"8.5",textAnchor:"middle",fontFamily:"monospace",children:"Press Spacebar to Resume"})]}),t==="GAME_OVER"&&e.jsxs("g",{children:[e.jsx("text",{x:"160",y:"65",fill:"#f43f5e",fontSize:"16",fontWeight:"bold",textAnchor:"middle",fontFamily:"sans-serif",children:"💀 GAME OVER"}),e.jsxs("text",{x:"160",y:"95",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:["FINAL SCORE: ",c," PTS"]}),e.jsx("text",{x:"160",y:"125",fill:"#34d399",fontSize:"9.5",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",className:"animate-[blinkPrompt_1.2s_infinite]",children:"► PRESS SPACEBAR TO RESTART"})]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"FSM State Machine Architecture"}),e.jsx("span",{className:"font-mono text-xs text-emerald-300 font-bold",children:"Mutual Exclusivity"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Active State"}),e.jsxs("div",{className:"text-base font-mono font-bold text-cyan-400",children:['"',t,'"']}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Mutually exclusive enum"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Physics Dispatch"}),e.jsx("div",{className:"text-base font-mono font-bold text-emerald-400",children:t==="PLAYING"?"60 FPS ACTIVE":"KINEMATICS FROZEN"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Zero delta during pause"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# State-Driven Input Routing Blueprint"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`def handle_space():
    if state == "MENU": start_game()
    elif state == "PLAYING": state = "PAUSED"
    elif state == "PAUSED": state = "PLAYING"
    elif state == "GAME_OVER": reset_game()`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," FSM State Machine Core APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Pattern / Function"}),e.jsx("th",{className:"py-3 px-4",children:"Subsystem"}),e.jsx("th",{className:"py-3 px-4",children:"State Lifecycle Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:d.map((s,a)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:s.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:s.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:s.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:s.usage})]},a))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(b,{fileModule:T,title:"finite_state_machine_game_engine.py",highlightLines:[19,27,34,41,57,68,93,107]}),e.jsx(b,{fileModule:I,title:"state_driven_input_router.py",highlightLines:[20,21,22,23,24,25,41]}),e.jsx(b,{fileModule:P,title:"modal_pause_overlay_system.py",highlightLines:[21,33,44,45,46,50]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🕹️"})," Barrackpore Retro Brick Breaker"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Mamata created a brick breaker game in Barrackpore. When she initially managed game modes with 4 independent booleans, players could pause the game while dying, causing balls to clone in memory. Teacher Sukanta Hui helped her refactor to an FSM with a single ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"current_state"})," variable. Her game became bulletproof!"]})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"⏸️"})," Kolkata Space Defense Modal Pause"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Debangshu in Kolkata constructed an arcade space defender. By freezing particle physics and drawing a semi-transparent modal pause dialog on Escape keypress, players could answer phone calls or adjust volume sliders mid-battle without losing progress!"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 FSM Game State Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Using Multiple Independent Booleans"}),e.jsxs("p",{className:"text-slate-400",children:["Having ",e.jsx("code",{className:"text-rose-300 font-mono",children:"is_paused = True"})," and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"is_game_over = True"})," simultaneously creates contradictory race conditions. Always use a single mutually exclusive state string or enum."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Physics Leaking During Pause"}),e.jsxs("p",{className:"text-slate-400",children:["Failing to wrap kinematic updates in ",e.jsx("code",{className:"text-cyan-300 font-mono",children:'if state == "PLAYING":'})," allows enemies and bullets to keep moving while the pause menu is displayed."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Partial Game Restarts"}),e.jsx("p",{className:"text-slate-400",children:"Resetting player position without clearing active enemy bullets leaves lingering hazards that kill the player immediately upon restarting. Always reset all entity arrays."})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Input Bleed Across State Transitions"}),e.jsxs("p",{className:"text-slate-400",children:["A jump key pressed in the menu triggers immediately in the first frame of gameplay. Always clear the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"keys_pressed"})," dictionary upon state transitions."]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I organize game lifecycles into a single mutually exclusive `current_state` variable","I route inputs dynamically based on active state using state-driven input routing","I freeze physics updates during `PAUSED` while keeping the render loop alive","I implement modal pause backdrop overlays with resume and quit options","I implement clean game resets that re-initialize score, health, and entity arrays","I know how to transition between Menu, Playing, Paused, and Game Over states"].map((s,a)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:s})]},a))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How commercial games like Mario, Tetris, and Halo organize menus, active gameplay, pause screens, and leaderboards using Finite State Machines!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How clicking the state pills or pressing Spacebar transitions the engine cleanly from Menu to Playing, Paused, and Game Over!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Add a high-score persistence check that saves the player's personal best to disk when transitioning to GAME_OVER!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Finite State Machines are the bedrock of reliable, professional software architecture. By creating clear boundaries between application modes, you turn complex multi-screen software into a manageable, bug-free system that can scale effortlessly with dozens of new levels, bonus modes, and cutscenes."})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(w,{title:"Game State Management & FSM FAQs",questions:S})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:R,title:"Topic 6: Game State Management Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic6_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(N,{note:"At Coder & AccoTax in Barrackpore and Kolkata, I always tell students: beginner programmers write code that works when everything goes right; professional software engineers design state machines that work when things pause, reset, or go wrong. Master the FSM, and your games will feel polished, rock-solid, and commercial grade!"})})]})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})),U=[{question:"What is Bounding Box Hit-Testing for canvas UI buttons?",shortAnswer:"Checking if a click point `(x, y)` satisfies `btn.x <= x <= btn.x + btn.w` and `btn.y <= y <= btn.y + btn.h`.",explanation:"Allows building lightweight, scalable UI buttons using data dictionaries without spawning multiple turtle instances.",hint:"What mathematical condition checks if a point lies inside a rectangle?",level:"basic",codeExample:"if (bx <= x <= bx + bw) and (by <= y <= by + bh): fire_action()"},{question:"What is the main advantage of Turtle Sprite Buttons (`turtle.onclick`) over manual bounding boxes?",shortAnswer:"`turtle.onclick` leverages Tkinter's native C hit-testing automatically and makes tactile click scaling animations effortless.",explanation:"Sprite buttons handle coordinate transformation and hit-testing out of the box.",hint:"Why use turtle.onclick for interactive buttons?",level:"basic",codeExample:"btn_turtle.onclick(handle_click)"},{question:"How do you create a tactile button depression animation upon clicking?",shortAnswer:"Temporarily scale the button smaller (`shapesize(0.9 * scale)`) on click, and restore original size after 100ms using `ontimer`.",explanation:"Provides immediate visual and physical feedback to the user.",hint:"How is physical button compression animated in Turtle?",level:"moderate",codeExample:"btn.shapesize(2.2, 5.5); screen.ontimer(lambda: btn.shapesize(2.5, 6), 100)"},{question:"What are the 4 standard states of a modern UI button?",shortAnswer:"1. Normal (idle) | 2. Hover (mouse over) | 3. Active / Pressed (clicking) | 4. Disabled (unclickable greyed out).",explanation:"Standard design system button lifecycle states.",hint:"What are the 4 fundamental UI button states?",level:"basic",codeExample:"# States: NORMAL, HOVER, PRESSED, DISABLED"},{question:"How do you center text labels inside a rectangular button in Turtle?",shortAnswer:"Write at `(btn.x + btn.w / 2, btn.y + vertical_offset)` with `align='center'`.",explanation:"Align='center' positions text typography symmetrically within the button bounding box.",hint:"What coordinate centers text inside a rectangle?",level:"basic",codeExample:"t.goto(bx + bw/2, by + bh/2 - 6); t.write('START', align='center')"},{question:"What is a Toggle Button (Switch)?",shortAnswer:"A button that alternates between two boolean states upon each click (e.g. SOUND ON ↔ SOUND OFF).",explanation:"Toggles store boolean state and update label/color dynamically.",hint:"What button alternates between two states on each click?",level:"basic",codeExample:"is_muted = not is_muted; update_label()"},{question:"How do you style a Disabled button in Turtle?",shortAnswer:"Render with muted grey background (`#334155`), dark grey text (`#64748b`), and ignore click events inside its bounding box.",explanation:"Visual styling and disabled event guards prevent invalid user actions.",hint:"How are disabled buttons rendered and guarded?",level:"moderate",codeExample:"if btn.disabled: return"},{question:"What is a Docked Toolbar Ribbon in application design?",shortAnswer:"A dedicated persistent bar anchored along the screen edge containing action buttons (Play, Pause, Reset, Settings).",explanation:"Docked ribbons organize application controls cleanly without cluttering the main game arena.",hint:"What UI layout anchors action buttons along the screen edge?",level:"moderate",codeExample:"# Bottom-docked dashboard ribbon"},{question:"How do you render rounded corner buttons (Capsules/Pills) in Python Turtle?",shortAnswer:"Draw horizontal rectangles capped by semicircles on both ends using `t.circle(radius, 180)`.",explanation:"Capsule buttons provide modern, sleek UI aesthetics.",hint:"How are rounded pill buttons constructed geometrically?",level:"moderate",codeExample:"t.forward(w); t.circle(r, 180); t.forward(w); t.circle(r, 180)"},{question:"How do you create a Radio Button Group where only one option can be active at a time?",shortAnswer:"Store a single `active_id` variable; clicking any option sets `active_id = chosen_id` and re-renders all radio buttons.",explanation:"Mutual exclusivity ensures single-choice selection (e.g. Difficulty: Easy / Normal / Hard).",hint:"How do radio button groups enforce single selection?",level:"advanced",codeExample:"selected_difficulty = 'HARD'; render_radios()"},{question:"What is Event Debouncing on fast button clicks?",shortAnswer:"Ignoring subsequent clicks for 200ms after a click to prevent double-triggering actions like starting multiple game loops.",explanation:"Debounce guards protect against accidental multi-clicks.",hint:"What prevents accidental double clicks on buttons?",level:"advanced",codeExample:"if now - last_click < 0.2: return; last_click = now"},{question:"Why should buttons be defined in a structured data list (`buttons = [...]`)?",shortAnswer:"Data-driven UI allows adding, styling, and repositioning 10+ buttons by simply editing a list without changing rendering loops.",explanation:"Separates UI configuration data from rendering mechanics (DRY principle).",hint:"Why use data-driven button lists rather than hardcoded code blocks?",level:"moderate",codeExample:"buttons = [{'id': 'save', 'x': 0, 'y': 0, 'w': 100, 'h': 40}]"},{question:"How do you create an interactive audio volume toggle with volume bars in Turtle?",shortAnswer:"Draw 5 vertical volume bars; clicking bar `i` sets `volume = (i + 1) * 20%` and colors active bars cyan.",explanation:"Segmented volume meters provide intuitive visual feedback.",hint:"How is an interactive 5-bar volume widget constructed?",level:"moderate",codeExample:"for i in range(5): draw_bar(i < active_vol)"},{question:"What is Mouse-Over Hover Detection on Tkinter canvas?",shortAnswer:"Binding `<Motion>` to check if the mouse pointer is inside a button rectangle, changing button background color to a lighter tint.",explanation:"Hover lighting highlights interactive targets before clicking.",hint:"What event detects mouse movement over canvas elements?",level:"advanced",codeExample:"canvas.bind('<Motion>', check_hover)"},{question:"How do you build a Dropdown Select Menu in Turtle?",shortAnswer:"Clicking the header button expands a vertical list of option buttons; selecting an option updates the header and collapses the menu.",explanation:"Dynamic dropdowns conserve screen space until activated.",hint:"How do expandable dropdown select menus function?",level:"advanced",codeExample:"is_open = not is_open; if is_open: draw_options()"},{question:"Why should `screen.tracer(0)` and `screen.update()` be used when rendering UI toolbars?",shortAnswer:"To draw all buttons, borders, and text labels instantly in RAM, avoiding visual button flickering.",explanation:"Double-buffering delivers crisp, professional UI redraws.",hint:"Why is double-buffering required for clean UI dashboards?",level:"basic",codeExample:"screen.tracer(0); render_toolbar(); screen.update()"},{question:"How do you implement an interactive Modal Confirmation Dialog ('Are you sure?')?",shortAnswer:"Dim the background; draw a centered card with message text and two clickable buttons: '[YES, QUIT]' and '[CANCEL]'.",explanation:"Confirmation modals prevent accidental loss of game progress.",hint:"How are confirmation dialogs constructed in canvas UIs?",level:"moderate",codeExample:"draw_modal('Quit Game?'); draw_btn('Yes'); draw_btn('Cancel')"},{question:"What is Button Padding and Margin in UI layout design?",shortAnswer:"Padding is the space between button text and border; margin is the spacing between adjacent buttons.",explanation:"Consistent padding and margins create harmonious, readable interfaces.",hint:"What terms describe internal and external button spacing?",level:"basic",codeExample:"# Padding & Margin spacing standards"},{question:"How do you create an animated Loading Spinner button?",shortAnswer:"While an async operation loads, replace button text with a rotating arc `t.circle(12, 90)` updated on an `ontimer` loop.",explanation:"Loading animations inform users that work is in progress.",hint:"How do button loading spinners indicate async tasks?",level:"advanced",codeExample:"spinner_angle = (spinner_angle + 30) % 360"},{question:"How do you bind hotkey accelerators to UI buttons (e.g. Space to trigger Play button)?",shortAnswer:"Bind both `screen.onclick` to the button bounding box AND `screen.onkeypress` to the same action handler function.",explanation:"Allows users to trigger actions via mouse clicks or keyboard shortcuts interchangeably.",hint:"How do you connect both mouse clicks and keyboard hotkeys to one action?",level:"basic",codeExample:"screen.onkeypress(toggle_play, 'space')"},{question:"What is an Icon Button (Glyph Button)?",shortAnswer:"A compact button containing a vector symbol (e.g. ⚙, 🔊, ▶, ✕) rather than full text.",explanation:"Icon buttons maximize canvas real estate in tight toolbars.",hint:"What type of button displays symbols instead of text words?",level:"basic",codeExample:"btn['label'] = '⚙'"},{question:"How do you calculate grid coordinates for a 3x3 Button Keypad (Calculator/Pinpad)?",shortAnswer:"`row = i // 3; col = i % 3; x = start_x + col*(w + gap); y = start_y - row*(h + gap)`.",explanation:"Modulo and integer division formulas lay out button matrices automatically.",hint:"What formula positions buttons into 2D grid matrix rows and columns?",level:"moderate",codeExample:"x = start_x + (i % 3)*60; y = start_y - (i // 3)*60"},{question:"Why should button hit boxes be slightly larger than the visual text itself?",shortAnswer:"To provide a generous clickable area (Fitts's Law), making buttons effortless to click without requiring pixel-perfect mouse precision.",explanation:"Fitts's Law is a foundational principle of human-computer interaction.",hint:"What HCI principle states larger clickable areas improve speed and accuracy?",level:"moderate",codeExample:"# Fitts's Law generous click target padding"},{question:"How do you implement a Tooltip on canvas buttons?",shortAnswer:"When hover is detected over a button for > 0.5s, draw a small floating black bubble with helpful explanatory text.",explanation:"Tooltips explain icon button functions without cluttering the main UI.",hint:"What UI element pops up explanatory text when hovering over buttons?",level:"advanced",codeExample:"draw_tooltip(x, y + 30, 'Mute Audio')"},{question:"How do you play custom sound effects on button clicks in Python?",shortAnswer:"Invoke `playsound('click.wav')` or `pygame.mixer.Sound('click.wav').play()` inside the click handler.",explanation:"Audio feedback provides crisp multimodal confirmation of user input.",hint:"How is audio feedback added to button clicks?",level:"moderate",codeExample:"def on_click(x, y): play_sound('click.wav'); action()"},{question:"What is Dynamic Color Theming (Dark Mode ↔ Light Mode) for canvas UIs?",shortAnswer:"Storing color palette tokens in a dictionary (`theme = {'bg': '#020617', 'card': '#0f172a'}`) and swapping dictionaries upon toggle.",explanation:"Centralized design tokens allow instantaneous whole-app theme swapping.",hint:"How are design tokens used to toggle Dark and Light themes?",level:"moderate",codeExample:"theme = dark_palette if is_dark else light_palette"},{question:"Why is a custom GUI canvas engine better than mixing Tkinter native buttons into Turtle?",shortAnswer:"Because native OS Tkinter buttons sit in separate window layers that don't scale with canvas coordinates, don't export to EPS, and look like 1995 Windows 95 widgets.",explanation:"Pure canvas vector buttons look modern, match game art themes, and scale with graphics.",hint:"Why draw custom canvas buttons rather than using default Tkinter widget buttons?",level:"basic",codeExample:"# Custom canvas vector UI integration"},{question:"What is the 3-step Golden Rule for Interactive UI Buttons in Python Turtle?",shortAnswer:"1. Define buttons as a data list with bounding box geometry | 2. Render buttons & centered labels in double buffer | 3. Hit-test and dispatch in `screen.onclick()`.",explanation:"This 3-step blueprint guarantees scalable, professional graphical user interfaces.",hint:"What 3 steps build custom interactive UI toolbars in Turtle?",level:"basic",codeExample:"# 1. Button data list → 2. Batch render → 3. Hit-test in onclick"},{question:"How does building custom UI components in Python prepare students for React, Flutter, and TailwindCSS?",shortAnswer:"Because component props, state-driven rendering, bounding box layouts, and event dispatching are the exact foundations of modern frontend engineering.",explanation:"Custom UI development bridges computer graphics to enterprise frontend frameworks.",hint:"How do custom canvas buttons connect to React components and TailwindCSS?",level:"basic",codeExample:"# Direct mapping to React UI components and state design"},{question:"How does completing Module 005_006 elevate a student's programming capability?",shortAnswer:"It transforms them from writing passive script calculators into full-fledged interactive software engineers capable of designing complete user-driven applications.",explanation:"User interaction is the gateway to real-world software creation.",hint:"What milestone does completing Module 005_006 represent?",level:"basic",codeExample:"# Full-stack interactive software engineering mastery"}],C=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 7 - Creating interactive buttons and clickable UI on canvas\r
File: clickable_canvas_button_engine.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Bounding Box Button Manager:\r
- Defines buttons as data dicts \`{'name': 'START', 'x': -100, 'y': 50, 'w': 200, 'h': 45, 'color': '#38bdf8'}\`\r
- Renders button rectangles and centered typography.\r
- Hit testing: \`is_inside = (btn['x'] <= x <= btn['x'] + btn['w']) and (btn['y'] <= y <= btn['y'] + btn['h'])\`.\r
"""\r
\r
import turtle\r
\r
def run_button_engine():\r
    screen = turtle.Screen()\r
    screen.title("Bounding Box Button Engine - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
    status_msg = ["CLICK ANY BUTTON"]\r
\r
    buttons = [\r
        {"id": "play", "text": "▶ PLAY GAME", "x": -110, "y": 40, "w": 220, "h": 50, "bg": "#0284c7", "fg": "white"},\r
        {"id": "settings", "text": "⚙ SETTINGS", "x": -110, "y": -30, "w": 220, "h": 50, "bg": "#334155", "fg": "#38bdf8"},\r
        {"id": "quit", "text": "✕ QUIT", "x": -110, "y": -100, "w": 220, "h": 50, "bg": "#881337", "fg": "#f43f5e"}\r
    ]\r
\r
    def render_ui():\r
        t.clear()\r
\r
        # Render Header\r
        t.penup(); t.goto(0, 150); t.pendown()\r
        t.color("#38bdf8")\r
        t.write("CANVAS UI BUTTON MANAGER", align="center", font=("Arial", 16, "bold"))\r
\r
        # Render Buttons\r
        for b in buttons:\r
            # Button Rectangle\r
            t.penup(); t.goto(b["x"], b["y"]); t.pendown()\r
            t.color(b["bg"], b["bg"]); t.begin_fill()\r
            for _ in range(2): t.forward(b["w"]); t.left(90); t.forward(b["h"]); t.left(90)\r
            t.end_fill()\r
\r
            # Button Border\r
            t.color("#64748b"); t.pensize(2)\r
            for _ in range(2): t.forward(b["w"]); t.left(90); t.forward(b["h"]); t.left(90)\r
\r
            # Centered Text Label\r
            t.penup(); t.goto(b["x"] + b["w"]/2, b["y"] + 15); t.pendown()\r
            t.color(b["fg"])\r
            t.write(b["text"], align="center", font=("Arial", 12, "bold"))\r
\r
        # Status HUD\r
        t.penup(); t.goto(0, -180); t.pendown(); t.color("#34d399")\r
        t.write(f"STATUS: {status_msg[0]}", align="center", font=("Arial", 12, "bold"))\r
\r
        screen.update()\r
\r
    def on_click(x, y):\r
        # Hit-test all buttons\r
        clicked = False\r
        for b in buttons:\r
            if (b["x"] <= x <= b["x"] + b["w"]) and (b["y"] <= y <= b["y"] + b["h"]):\r
                status_msg[0] = f"DISPATCHED ACTION: '{b['id'].upper()}'"\r
                clicked = True\r
                break\r
        if not clicked:\r
            status_msg[0] = f"CLICKED BACKGROUND AT ({x:.0f}, {y:.0f})"\r
        render_ui()\r
\r
    screen.onclick(on_click)\r
    render_ui()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_button_engine()\r
`,O=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 7 - Creating interactive buttons and clickable UI on canvas\r
File: tactile_animated_turtle_buttons.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Tactile Sprite Buttons with Click Depth Depression:\r
- Turtles styled as square buttons using \`t.shapesize(2.5, 6)\`.\r
- When clicked, shrinks temporarily to simulate physical tactile button compression!\r
"""\r
\r
import turtle\r
\r
def run_tactile_buttons():\r
    screen = turtle.Screen()\r
    screen.title("Tactile Animated Turtle Buttons - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
\r
    # Status Turtle\r
    hud = turtle.Turtle(); hud.hideturtle()\r
    def update_hud(text):\r
        hud.clear()\r
        hud.penup(); hud.goto(0, 160); hud.pendown()\r
        hud.color("#38bdf8")\r
        hud.write(text, align="center", font=("Arial", 14, "bold"))\r
\r
    def create_tactile_button(x, y, color, label_text, action_name):\r
        btn = turtle.Turtle()\r
        btn.shape("square")\r
        btn.shapesize(2.5, 6)  # 50px height x 120px width\r
        btn.color("white", color)\r
        btn.penup()\r
        btn.goto(x, y)\r
\r
        # Label\r
        lbl = turtle.Turtle(); lbl.hideturtle()\r
        lbl.penup(); lbl.goto(x, y - 8); lbl.pendown()\r
        lbl.color("white")\r
        lbl.write(label_text, align="center", font=("Arial", 11, "bold"))\r
\r
        def on_btn_click(cx, cy):\r
            # Tactile Depression Animation\r
            btn.shapesize(2.2, 5.5)  # Shrink on press\r
            update_hud(f"TACTILE CLICK TRIGGERED: {action_name}")\r
            # Restore size after 120ms\r
            screen.ontimer(lambda: btn.shapesize(2.5, 6), 120)\r
\r
        btn.onclick(on_btn_click)\r
        return btn\r
\r
    create_tactile_button(-150, 0, "#059669", "BOOST", "SPEED_BOOST (+50%)")\r
    create_tactile_button(0, 0, "#0284c7", "SHIELD", "DEFENSE_SHIELD (ON)")\r
    create_tactile_button(150, 0, "#dc2626", "NUKE", "TACTICAL_NUKE (FIRED)")\r
\r
    update_hud("CLICK ANY BUTTON FOR TACTILE FEEDBACK")\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_tactile_buttons()\r
`,L=`"""\r
Module: 005_006_turtle-interaction\r
Topic: Topic 7 - Creating interactive buttons and clickable UI on canvas\r
File: complete_interactive_game_toolbar.py\r
Teacher & Mentor: Sukanta Hui\r
\r
Description:\r
Full In-Game Dashboard Toolbar:\r
- Bottom docked toolbar with 4 interactive UI widgets:\r
  1. [PLAY / PAUSE] toggle button\r
  2. [RESET] game button\r
  3. [SOUND: ON/OFF] audio switcher\r
  4. [THEME: DARK/LIGHT] theme toggle\r
"""\r
\r
import turtle\r
\r
def run_toolbar_dashboard():\r
    screen = turtle.Screen()\r
    screen.title("In-Game Dashboard Toolbar - Coder & AccoTax")\r
    screen.bgcolor("#020617")\r
    screen.setup(width=750, height=550)\r
    screen.tracer(0)\r
\r
    t = turtle.Turtle(); t.hideturtle()\r
\r
    app_state = {\r
        "is_playing": False,\r
        "sound_on": True,\r
        "theme": "DARK",\r
        "clicks": 0\r
    }\r
\r
    toolbar_buttons = [\r
        {"id": "play_pause", "label": "▶ PLAY", "x": -260, "y": -230, "w": 110, "h": 40, "col": "#059669"},\r
        {"id": "reset",      "label": "↺ RESET", "x": -130, "y": -230, "w": 110, "h": 40, "col": "#dc2626"},\r
        {"id": "sound",      "label": "🔊 AUDIO: ON", "x": 0, "y": -230, "w": 130, "h": 40, "col": "#0284c7"},\r
        {"id": "theme",      "label": "🌓 THEME", "x": 150, "y": -230, "w": 110, "h": 40, "col": "#7c3aed"}\r
    ]\r
\r
    def render_dashboard():\r
        t.clear()\r
\r
        # Update dynamic button labels\r
        toolbar_buttons[0]["label"] = "⏸ PAUSE" if app_state["is_playing"] else "▶ PLAY"\r
        toolbar_buttons[2]["label"] = "🔊 AUDIO: ON" if app_state["sound_on"] else "🔇 AUDIO: OFF"\r
\r
        # Docked Toolbar Background Bar\r
        t.penup(); t.goto(-375, -250); t.pendown()\r
        t.color("#0f172a", "#020617"); t.begin_fill()\r
        for _ in range(2): t.forward(750); t.left(90); t.forward(80); t.left(90)\r
        t.end_fill()\r
\r
        # Render Buttons\r
        for b in toolbar_buttons:\r
            t.penup(); t.goto(b["x"], b["y"]); t.pendown()\r
            t.color(b["col"], b["col"]); t.begin_fill()\r
            for _ in range(2): t.forward(b["w"]); t.left(90); t.forward(b["h"]); t.left(90)\r
            t.end_fill()\r
\r
            t.penup(); t.goto(b["x"] + b["w"]/2, b["y"] + 12); t.pendown()\r
            t.color("white")\r
            t.write(b["label"], align="center", font=("Arial", 10, "bold"))\r
\r
        # Main Arena Status Readout\r
        t.penup(); t.goto(0, 50); t.pendown()\r
        t.color("#38bdf8")\r
        t.write(f"GAME STATUS: {'RUNNING' if app_state['is_playing'] else 'STOPPED'}", align="center", font=("Arial", 18, "bold"))\r
\r
        t.penup(); t.goto(0, 0); t.pendown()\r
        t.color("#34d399")\r
        t.write(f"AUDIO: {'ENABLED' if app_state['sound_on'] else 'MUTED'}  |  TOTAL CLICKS: {app_state['clicks']}", align="center", font=("Arial", 12))\r
\r
        screen.update()\r
\r
    def handle_click(x, y):\r
        app_state["clicks"] += 1\r
        for b in toolbar_buttons:\r
            if (b["x"] <= x <= b["x"] + b["w"]) and (b["y"] <= y <= b["y"] + b["h"]):\r
                if b["id"] == "play_pause": app_state["is_playing"] = not app_state["is_playing"]\r
                elif b["id"] == "reset": app_state["is_playing"] = False; app_state["clicks"] = 0\r
                elif b["id"] == "sound": app_state["sound_on"] = not app_state["sound_on"]\r
                break\r
        render_dashboard()\r
\r
    screen.onclick(handle_click)\r
    render_dashboard()\r
    screen.mainloop()\r
\r
if __name__ == "__main__":\r
    run_toolbar_dashboard()\r
`,B=`================================================================================\r
  TOPIC 7: CREATING INTERACTIVE BUTTONS AND CLICKABLE UI ON CANVAS\r
  MODULE: 005_006 - Event Handling & User Interaction\r
  COURSE: Python Creative Graphics & Foundations\r
  TEACHER & MENTOR: Sukanta Hui\r
================================================================================\r
\r
1. TWO BUTTON ARCHITECTURES IN TURTLE\r
--------------------------------------------------------------------------------\r
1. Bounding Box Manager (\`screen.onclick\` + Geometry Math):\r
   - Define buttons as dictionary structs \`{'id': 'play', 'x': -100, 'y': 0, 'w': 200, 'h': 50}\`\r
   - In \`screen.onclick(x, y)\`: test \`btn['x'] <= x <= btn['x'] + btn['w']\`\r
   - Advantage: Infinite buttons drawn with 1 turtle; perfect for toolbars and menus.\r
\r
2. Turtle Sprite Buttons (\`turtle.onclick\`):\r
   - Instantiate a \`turtle.Turtle()\`, set \`shapesize(2.5, 6)\`\r
   - Attach \`t.onclick(handler)\`\r
   - Advantage: Automatic polygon hit testing and tactile depression animations!\r
\r
2. TACTILE COMPRESSION ANIMATION\r
--------------------------------------------------------------------------------\r
When a button is clicked, shrink its dimensions temporarily:\r
\`btn.shapesize(2.2, 5.5)\` → \`screen.ontimer(lambda: btn.shapesize(2.5, 6), 100)\`\r
This gives the user immediate visual and tactile feedback.\r
\r
3. BUILDING A COMPLETE UI TOOLBAR\r
--------------------------------------------------------------------------------\r
Combine Play/Pause toggles, Reset triggers, Audio switches, and Color pickers into\r
a persistent bottom-docked dashboard ribbon.\r
\r
================================================================================\r
  END OF NOTE - Coder & AccoTax Classroom Reference Series\r
================================================================================`,G=`
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes clickDepress {
  0% { transform: scale(1); }
  50% { transform: scale(0.92); }
  100% { transform: scale(1); }
}
`,H=()=>{const[t,o]=i.useState(!1),[c,g]=i.useState(!0),[p,r]=i.useState(120),[h,u]=i.useState("Click any dashboard button"),[n,d]=i.useState(null),m=(a,l,x)=>{d(a),setTimeout(()=>d(null),150),u(`⚡ Action Dispatched: [${l.toUpperCase()}]`),x&&x()},s=[{name:"Bounding Box Hit-Testing",returnType:"Spatial Geometry Math",purpose:"Tests if mouse (x, y) coordinates fall within button rectangle: `bx <= x <= bx + bw` and `by <= y <= by + bh`.",usage:`if (bx <= x <= bx + bw) and (by <= y <= by + bh):
    dispatch_action()`},{name:"turtle.onclick() Sprite Buttons",returnType:"Tactile Sprite UI",purpose:"Instantiates turtle button shapes with `shapesize(2.5, 6)` and tactile depression click animations.",usage:`btn.shapesize(2.2, 5.5)
screen.ontimer(lambda: btn.shapesize(2.5, 6), 100)`},{name:"Docked Dashboard Ribbon",returnType:"UI Layout Pattern",purpose:"Anchors action controls (Play, Reset, Audio, Theme) along bottom canvas border.",usage:"draw_docked_toolbar(buttons)"},{name:"Dynamic State Toggle Buttons",returnType:"Reactive Control",purpose:"Alternates boolean states (Play ↔ Pause, Audio ON ↔ Audio OFF) updating label and color dynamically.",usage:"is_playing = not is_playing"}];return e.jsxs("div",{className:"dark bg-gray-900 text-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:G}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.5s_ease-out]",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider",children:"Module 005_006 · Event Handling & Interaction · Topic 7"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent",children:"Interactive Buttons & Clickable UI on Canvas"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",children:["Construct professional graphical user interfaces in pure Python. Master ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Bounding Box Hit-Testing"}),", ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"Tactile Button Click Depressions"}),", ",e.jsx("span",{className:"text-amber-300 font-semibold",children:"Docked Toolbars"}),", and ",e.jsx("span",{className:"text-purple-400 font-semibold",children:"Dynamic Toggle Switches"}),"."]}),e.jsxs("div",{className:"flex justify-center gap-4 flex-wrap pt-2",children:[e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎛️ Bounding Box Button Engine"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"💥 Tactile Click Compression Animation"}),e.jsx("span",{className:"px-4 py-2 bg-gray-800 border border-slate-700/60 rounded-full text-xs font-medium text-slate-200",children:"🎮 In-Game Docked Dashboard Ribbon"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 space-y-6 animate-[fadeInUp_0.6s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Interactive In-Game Dashboard & UI Ribbon"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Click the docked toolbar buttons to trigger tactile animations, toggle audio, boost speed, and observe real-time bounding box hit-testing."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-cyan-300 font-bold",children:["SCORE: ",p," PTS"]}),e.jsxs("span",{className:`px-3 py-1 rounded-lg text-xs font-mono font-bold border ${t?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":"bg-rose-500/20 text-rose-300 border-rose-500/40"}`,children:["STATUS: ",t?"RUNNING":"STOPPED"]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400 mb-2",children:"Game Canvas & Docked Toolbar Surface"}),e.jsxs("svg",{viewBox:"0 0 320 180",xmlns:"http://www.w3.org/2000/svg",className:"w-full max-w-sm h-auto bg-slate-950 rounded-lg border border-slate-800 select-none",children:[e.jsx("rect",{x:"15",y:"15",width:"290",height:"110",rx:"4",fill:"#0f172a",stroke:"#1e293b",strokeWidth:"1"}),e.jsxs("g",{transform:"translate(160, 70)",children:[e.jsx("circle",{cx:"0",cy:"0",r:t?"18":"14",fill:t?"#38bdf8":"#64748b",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("circle",{cx:"0",cy:"0",r:"6",fill:"#020617"})]}),e.jsx("rect",{x:"15",y:"132",width:"290",height:"36",rx:"4",fill:"#020617",stroke:"#334155",strokeWidth:"1.5"}),e.jsxs("g",{transform:"translate(25, 137)",onClick:()=>m("play",t?"Pause":"Play",()=>o(!t)),className:`cursor-pointer transition-transform duration-100 ${n==="play"?"scale-95":""}`,children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"26",rx:"4",fill:t?"#f59e0b":"#059669"}),e.jsx("text",{x:"30",y:"17",fill:"#ffffff",fontSize:"8.5",fontWeight:"bold",textAnchor:"middle",fontFamily:"sans-serif",children:t?"⏸ PAUSE":"▶ PLAY"})]}),e.jsxs("g",{transform:"translate(93, 137)",onClick:()=>m("boost","Boost +50",()=>r(a=>a+50)),className:`cursor-pointer transition-transform duration-100 ${n==="boost"?"scale-95":""}`,children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"26",rx:"4",fill:"#0284c7"}),e.jsx("text",{x:"30",y:"17",fill:"#ffffff",fontSize:"8.5",fontWeight:"bold",textAnchor:"middle",fontFamily:"sans-serif",children:"⚡ BOOST"})]}),e.jsxs("g",{transform:"translate(161, 137)",onClick:()=>m("audio",c?"Audio Muted":"Audio On",()=>g(!c)),className:`cursor-pointer transition-transform duration-100 ${n==="audio"?"scale-95":""}`,children:[e.jsx("rect",{x:"0",y:"0",width:"65",height:"26",rx:"4",fill:"#6366f1"}),e.jsx("text",{x:"32.5",y:"17",fill:"#ffffff",fontSize:"8.5",fontWeight:"bold",textAnchor:"middle",fontFamily:"sans-serif",children:c?"🔊 AUDIO":"🔇 MUTED"})]}),e.jsxs("g",{transform:"translate(234, 137)",onClick:()=>m("reset","Reset Game",()=>{o(!1),r(0)}),className:`cursor-pointer transition-transform duration-100 ${n==="reset"?"scale-95":""}`,children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"26",rx:"4",fill:"#dc2626"}),e.jsx("text",{x:"30",y:"17",fill:"#ffffff",fontSize:"8.5",fontWeight:"bold",textAnchor:"middle",fontFamily:"sans-serif",children:"↺ RESET"})]})]})]}),e.jsxs("div",{className:"space-y-4 bg-gray-900 p-5 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"text-sm font-bold text-cyan-400 flex justify-between items-center",children:[e.jsx("span",{children:"Bounding Box Hit-Testing Telemetry"}),e.jsx("span",{className:"font-mono text-xs text-emerald-300 font-bold",children:"O(B) Linear Check"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Last UI Dispatch Event"}),e.jsx("div",{className:"text-xs font-mono font-bold mt-1 text-cyan-300",children:h})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono uppercase tracking-wider block",children:"# Bounding Box Hit-Testing Blueprint"}),e.jsx("pre",{className:"font-mono text-emerald-300 text-xs overflow-x-auto",children:`def on_canvas_click(x, y):
    for b in buttons:
        if (b["x"] <= x <= b["x"] + b["w"]) and \\
           (b["y"] <= y <= b["y"] + b["h"]):
            b["action"]()
            return`})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/60 rounded-2xl p-6 border border-slate-800 animate-[fadeInUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h2",{className:"text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Interactive Canvas UI Core APIs"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider",children:[e.jsx("th",{className:"py-3 px-4",children:"Pattern / Component"}),e.jsx("th",{className:"py-3 px-4",children:"UI Layer"}),e.jsx("th",{className:"py-3 px-4",children:"Interactive Role"}),e.jsx("th",{className:"py-3 px-4",children:"Standard Syntax"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800 text-gray-200",children:s.map((a,l)=>e.jsxs("tr",{className:"hover:bg-gray-800/40 transition",children:[e.jsx("td",{className:"py-3.5 px-4 font-mono text-cyan-300 font-bold text-xs",children:a.name}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-indigo-400 text-xs",children:a.returnType}),e.jsx("td",{className:"py-3.5 px-4 text-xs text-gray-300",children:a.purpose}),e.jsx("td",{className:"py-3.5 px-4 font-mono text-amber-300 text-xs",children:a.usage})]},l))})]})})]}),e.jsxs("div",{className:"space-y-6 animate-[fadeInUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h2",{className:"text-2xl font-bold text-slate-100 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Professional Python Implementation Scripts"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(b,{fileModule:C,title:"clickable_canvas_button_engine.py",highlightLines:[19,20,21,35,46,56,57,58]}),e.jsx(b,{fileModule:O,title:"tactile_animated_turtle_buttons.py",highlightLines:[25,26,38,40,42,47,48]}),e.jsx(b,{fileModule:L,title:"complete_interactive_game_toolbar.py",highlightLines:[26,27,28,29,36,37,63,64,65]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.4s]",children:[e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Barrackpore Digital Soundboard Dashboard"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Mahima built an electronic music synthesizer dashboard in Barrackpore. By anchoring an 8-button soundboard ribbon along the bottom edge, clicking buttons triggered drum samples, basslines, and synth pads with instant tactile depression animations!"})]}),e.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-emerald-400 text-lg flex items-center gap-2",children:[e.jsx("span",{children:"🎨"})," Kolkata Graphic Design Suite Toolbar"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Abhronila in Kolkata constructed a graphic design workstation with Brush, Eraser, Fill, and Undo toolbar buttons. By implementing the Bounding Box Manager, clicking buttons switched tools effortlessly without creating dozens of separate turtle objects!"})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-slate-800 space-y-4 animate-[fadeInUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Top 4 Canvas UI Traps to Avoid"]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 text-xs text-gray-300",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"1. Confusing Top-Left vs Bottom-Left Coordinates"}),e.jsxs("p",{className:"text-slate-400",children:["Turtle draws rectangles starting from the bottom-left corner ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(x, y)"})," up to ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(x + w, y + h)"}),". Testing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"y - h"})," causes clicks to be missed."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"2. Creating 50 Turtle Objects for Buttons"}),e.jsxs("p",{className:"text-slate-400",children:["Spawning a new ",e.jsx("code",{className:"text-rose-300 font-mono",children:"turtle.Turtle()"})," for every button and text label consumes hundreds of Tkinter handles. Use 1 turtle to render all bounding box buttons."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"3. Zero Visual Feedback on Clicks"}),e.jsxs("p",{className:"text-slate-400",children:["Buttons that don't animate or change color feel broken to users. Always provide tactile scaling (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"shapesize(0.9)"}),") or status banner updates upon click."]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-xl border border-slate-700/60 space-y-1",children:[e.jsx("strong",{className:"text-rose-400 block text-sm",children:"4. Hardcoding Button Coordinates Everywhere"}),e.jsx("p",{className:"text-slate-400",children:"Duplicating button coordinates in the draw function and click handler causes bugs when moving buttons. Always define buttons once in a data dictionary list."})]})]})]}),e.jsxs("div",{className:"bg-gray-800/50 rounded-2xl p-6 border border-cyan-500/30 animate-[fadeInUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-400 mb-3",children:"📝 Student Mastery Checklist"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5 text-xs text-gray-200",children:["I know how to test if a click coordinate falls inside a button bounding box","I center button text labels using `(btn.x + btn.w/2)` and `align='center'`","I implement tactile depression animations on button clicks using `shapesize()` and `ontimer()`","I build docked toolbar ribbons containing Play, Pause, Reset, and Audio toggles","I define buttons as structured data dictionaries to follow clean DRY principles","I know how to build complete interactive graphical applications in Python Turtle"].map((a,l)=>e.jsxs("div",{className:"flex items-start gap-2 p-2 rounded-lg bg-gray-900/60 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold shrink-0",children:"✓"}),e.jsx("span",{children:a})]},l))})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 animate-[fadeInUp_0.6s_ease-out_0.7s]",children:[e.jsxs("div",{className:"bg-cyan-900/20 rounded-2xl p-5 border border-cyan-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-cyan-300",children:"💡 Hints to Explore"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Think about:"})," How modern design systems (TailwindCSS, Material Design, Apple HIG) structure button states, padding, elevation, and tactile feedback!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Observe:"})," How clicking the buttons in our simulator triggers instant visual compression and dispatches state updates!"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["👉 ",e.jsx("strong",{children:"Try changing:"})," Add a 5th button to the toolbar that switches between Dark Mode and Light Mode color schemes!"]})]}),e.jsxs("div",{className:"bg-indigo-900/20 rounded-2xl p-5 border border-indigo-500/30 space-y-2",children:[e.jsx("h3",{className:"text-lg font-semibold text-indigo-300",children:"🚀 Expert Mindset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Congratulations on completing Module 005_006! You have conquered the entire spectrum of event handling and user interaction: event loops, window focus, continuous multi-key bindings, mouse click hit-testing, freehand dragging, vehicle kinematics, finite state machines, and custom graphical UI toolbars. You now possess the full power to engineer rich, responsive, interactive desktop software!"})]})]}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.8s]",children:e.jsx(w,{title:"Interactive Canvas UI & Buttons FAQs",questions:U})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_0.9s]",children:e.jsx(_,{content:B,title:"Topic 7: Canvas UI & Interactive Buttons Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic7_note.txt"})}),e.jsx("div",{className:"animate-[fadeInUp_0.6s_ease-out_1s]",children:e.jsx(N,{note:"As we conclude Module 005_006 at Coder & AccoTax in Barrackpore and Kolkata, I want to celebrate how much you have grown. You began with simple passive drawings; now you are designing complete interactive user interfaces with clickable dashboards, real-time vehicle physics, and state machines. You have officially stepped into the world of real interactive software development!"})})]})]})},V=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));export{z as T,Y as a,V as b};
