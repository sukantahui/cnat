import{b as m,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as O,P as R,T as P}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as D}from"./study-javaScript-001_001_getting-started-with-javascript-g0-34jD7ehT.js";import{C as se}from"./study-excel-001_001_getting-started-with-excel-g1-DiqHv-Q4.js";import{g as W,n as oe,ac as ae,h as ie,z,j as H,K as le,_ as ce,a0 as U,F as de,p as M,a3 as ue,E as me,a2 as pe,b as he,a1 as ge,a4 as xe,l as fe,C as G,x as be,q as Se,i as ve}from"./vendor-icons-DglONwLN.js";import{Q as ye}from"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import{q as we}from"./study-javaScript-001_001_getting-started-with-javascript-shared-B0bbPnDL.js";const je=[{question:"What is the primary purpose of console.log() in JavaScript?",shortAnswer:"To output variables, objects, and diagnostic messages to the host environment console for debugging.",explanation:"console.log prints evaluated expressions to browser DevTools or Node.js terminal, allowing developers to inspect runtime state and trace code execution.",hint:"Standard output function for diagnostic logging.",level:"basic",codeExample:`const student = 'Swadeep';
console.log('Enrolled student:', student);`},{question:"How does console.table() improve structured data inspection?",shortAnswer:"It renders arrays of objects or 2D arrays as clean, sortable tabular grids in DevTools.",explanation:"Instead of clicking nested object trees, console.table formats data with row indices and column headers, making complex collections instant to read.",hint:"Tabular grid formatting for arrays and objects.",level:"basic",codeExample:"console.table([{ name: 'Swadeep', roll: 101 }, { name: 'Tuhina', roll: 102 }]);"},{question:"What is the 'Live Object Mutation Trap' in browser DevTools logging?",shortAnswer:"Logging an object outputs a reference pointer; expanding it later shows mutated values rather than values at log time.",explanation:"Because console.log does not create an immutable snapshot, expanding the logged object in DevTools reads live memory. Fix: console.log(JSON.parse(JSON.stringify(obj))).",hint:"Objects are logged by reference, showing future mutations when expanded.",level:"intermediate",codeExample:`const user = { name: 'Swadeep' };
console.log('Snapshot:', JSON.parse(JSON.stringify(user)));
user.name = 'Tuhina';`},{question:"How do console.time() and console.timeEnd() benchmark execution duration?",shortAnswer:"They calculate and log the exact elapsed time in milliseconds between matching label calls.",explanation:"console.time('label') starts a high-precision timer; console.timeEnd('label') stops the timer and prints the elapsed milliseconds.",hint:"Precision performance benchmarking with matching label strings.",level:"intermediate",codeExample:`console.time('Loop');
for(let i=0; i<1e6; i++) {}
console.timeEnd('Loop'); // Loop: 1.8ms`},{question:"What is the purpose of the 'debugger' statement in JavaScript?",shortAnswer:"A programmatic breakpoint that pauses execution and opens the Sources tab if DevTools is active.",explanation:"When the JavaScript engine hits 'debugger' with DevTools open, execution halts immediately, allowing line-by-line stepping and scope variable inspection.",hint:"Programmatic breakpoint in code.",level:"basic",codeExample:`function calculate(val) {
  // debugger; // Execution pauses here
  return val * 10;
}`},{question:"How does console.assert() work and when does it log?",shortAnswer:"It writes an error message to the console ONLY if the first argument evaluates to false.",explanation:"If the assertion condition is true, nothing happens. If false, an error message is printed with a stack trace, without halting execution.",hint:"Logs an error only when the condition is false.",level:"intermediate",codeExample:`const age = 12;
console.assert(age >= 18, 'User must be an adult!'); // Logs error`},{question:"What is console.trace() used for?",shortAnswer:"It prints an interactive stack trace showing the exact function call hierarchy leading to that point.",explanation:"Essential for debugging deep nested functions or finding where an unexpected function call originated in large codebases.",hint:"Outputs the complete Call Stack trace.",level:"intermediate",codeExample:`function a() { b(); }
function b() { console.trace('Where was I called?'); }
a();`},{question:"How do console.group() and console.groupEnd() organize console outputs?",shortAnswer:"They group related log statements inside collapsible, indented hierarchy blocks in DevTools.",explanation:"Using console.group('Title') and console.groupEnd() keeps complex multi-step routines cleanly organized and readable in the console.",hint:"Collapsible indented log groups.",level:"basic",codeExample:`console.group('Auth Flow');
console.log('Validating user');
console.log('Generating token');
console.groupEnd();`},{question:"How does the %c format specifier style console messages?",shortAnswer:"It applies CSS rules passed in subsequent arguments to format text color, background, and fonts.",explanation:"Developers use %c to print branded badges, distinct warnings, and colorful developer logs in DevTools.",hint:"%c applies CSS styling strings to console output.",level:"intermediate",codeExample:"console.log('%c SUCCESS ', 'background: #10b981; color: white; font-weight: bold;');"},{question:"What is console.count() and console.countReset()?",shortAnswer:"Maintains an automatic counter tracking how many times it was called with a specific label.",explanation:"Useful for tracking component re-renders, loop iterations, or event listener firing counts without declaring manual counter variables.",hint:"Automatic call counter for a given label.",level:"basic",codeExample:`console.count('Render'); // Render: 1
console.count('Render'); // Render: 2
console.countReset('Render');`},{question:"What is the difference between console.dir() and console.log() on DOM elements?",shortAnswer:"console.log prints the HTML DOM tree representation; console.dir prints an interactive JSON-like property list.",explanation:"console.dir(element) allows inspecting all JavaScript object properties, methods, dataset attributes, and prototype links of a DOM node.",hint:"console.log = HTML markup; console.dir = JavaScript object properties.",level:"intermediate",codeExample:`const btn = document.createElement('button');
console.dir(btn); // Shows all JS properties`},{question:"Why should excessive console.log calls be stripped from production bundles?",shortAnswer:"They degrade runtime performance and can cause memory leaks by retaining object references.",explanation:"Logging objects in hot loops creates garbage collection pressure. Build tools like Vite use plugins or terser (drop_console: true) to strip them.",hint:"Prevents memory leaks and optimizes production runtime performance.",level:"advanced",codeExample:"// Vite build config: esbuild: { drop: ['console', 'debugger'] }"},{question:"What are Conditional Breakpoints in Chrome DevTools?",shortAnswer:"Breakpoints that only pause execution when a specified JavaScript boolean expression evaluates to true.",explanation:"Right-clicking a line in Sources tab and adding a condition (e.g. user.id === 42) avoids manually stepping through thousands of loop iterations.",hint:"Pauses execution only when condition === true.",level:"advanced",codeExample:"// Condition: item.price > 1000"},{question:"What is a DOM Mutation Breakpoint in DevTools?",shortAnswer:"A breakpoint that pauses JavaScript execution the moment a DOM element is modified, removed, or has its attributes changed.",explanation:"Right-click any DOM node in Elements tab → 'Break on' → Subtree modifications, Attribute modifications, or Node removal.",hint:"Pauses JS when a specific DOM node is mutated.",level:"advanced",codeExample:"// Pauses execution exactly on the line of JS modifying the element"},{question:"What is an XHR / Fetch Breakpoint in DevTools?",shortAnswer:"A breakpoint that pauses execution whenever a network request matching a specific URL pattern is sent.",explanation:"Configured in Sources tab under 'XHR/fetch Breakpoints', it lets developers inspect code right before an API request leaves the browser.",hint:"Pauses execution right before a matching fetch() URL is dispatched.",level:"advanced",codeExample:"// Add URL filter: '/api/v1/auth'"},{question:"What is the Call Stack panel in DevTools debugger?",shortAnswer:"A pane listing all active execution frames in LIFO order showing how the engine reached the current breakpoint.",explanation:"Clicking any frame in the Call Stack pane navigates back in time, letting you inspect local scope variables at that exact parent call site.",hint:"LIFO list of active function execution frames.",level:"intermediate",codeExample:"// Frame 1: handleClick → Frame 2: processForm → Frame 3: validate"},{question:"What is the Scope pane in DevTools debugger?",shortAnswer:"A panel displaying all variables accessible in the current Local, Closure, Script, and Global scopes.",explanation:"While paused at a breakpoint, the Scope pane displays live values of all variables in scope, allowing on-the-fly value modifications.",hint:"Inspects Local, Closure, Script, and Global variables.",level:"intermediate",codeExample:"// Inspects variables trapped in closures and local stack frames"},{question:"What is the Watch pane in DevTools debugger?",shortAnswer:"A panel where developers add custom JavaScript expressions to evaluate automatically at every breakpoint step.",explanation:"Adding expressions like state.user.name or items.length continuously evaluates their values as you step through code execution.",hint:"Continuously evaluates custom expressions during debugging.",level:"basic",codeExample:"// Watch: user !== null"},{question:"What is the difference between 'Step Over' (F10) and 'Step Into' (F11) in DevTools?",shortAnswer:"Step Over executes the current line without entering function calls; Step Into steps inside the called function body.",explanation:"Use Step Over (F10) for lines with external libraries; use Step Into (F11) when you need to inspect the inner logic of your custom function.",hint:"F10 = Skip entering function; F11 = Enter inside function.",level:"basic",codeExample:"// F10 moves to next line; F11 dives into the function"},{question:"What is 'Step Out' (Shift + F11) in DevTools debugger?",shortAnswer:"Executes the remainder of the current function and pauses immediately in the parent calling frame.",explanation:"Useful when you have stepped into a large utility function and want to return back to your main routine immediately.",hint:"Shift + F11 exits the current function back to caller.",level:"basic",codeExample:"// Finishes current function and returns to parent caller"},{question:"What is the Memory tab in DevTools used for?",shortAnswer:"Taking Heap Snapshots and recording allocation timelines to diagnose and fix memory leaks.",explanation:"Developers compare two heap snapshots before and after an action to identify retained objects (detached DOM nodes, uncleared closures) that cause memory growth.",hint:"Heap snapshots and memory leak profiling.",level:"expert",codeExample:"// Compare Snapshot 1 vs Snapshot 2 to find leaked objects"},{question:"What is the Performance tab in DevTools used for?",shortAnswer:"Recording CPU activity, frame rates (FPS), layout calculations, and JavaScript execution bottlenecks.",explanation:"Identifies long tasks (tasks taking > 50ms that block the main thread), layout thrashing, and slow rendering functions.",hint:"Profiles CPU flame charts, frame drops, and Long Tasks.",level:"expert",codeExample:"// Highlights Long Tasks (red flag on flame chart)"},{question:"What is console.clear() and what keyboard shortcut triggers it?",shortAnswer:"Clears all console messages; shortcut is Ctrl + L on Windows or Cmd + K on macOS.",explanation:"Clearing the console removes accumulated clutter and logs an empty slate message: 'Console was cleared'.",hint:"Ctrl + L or Cmd + K clears the console.",level:"basic",codeExample:"console.clear();"},{question:"What is console.info() vs console.debug()?",shortAnswer:"console.info prints informational messages; console.debug prints verbose logs visible only when 'Verbose' filter is enabled.",explanation:"By default, browsers hide console.debug() messages unless the user changes the DevTools log level dropdown from 'Info' to 'Verbose'.",hint:"console.debug requires 'Verbose' filter in DevTools log levels.",level:"intermediate",codeExample:"console.debug('Low-level V8 bytecode trace');"},{question:"How do you log multi-argument expressions with console.log()?",shortAnswer:"Pass multiple arguments separated by commas; the console joins them with spaces automatically.",explanation:"Passing multiple arguments avoids string concatenation bugs and allows objects to remain interactive references in DevTools.",hint:"console.log('User:', user, 'Status:', status);",level:"basic",codeExample:"console.log('Student:', 'Swadeep', 'Roll:', 101, { active: true });"}],Ee=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [5]: Using console.log & Basic Debugging\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- Beyond Simple Logging: The Console API is a comprehensive diagnostic interface \r
  provided by the host environment (Browser / Node.js) for runtime inspection, \r
  tabular data formatting, execution timers, and call stack tracing.\r
- Core Console Methods:\r
  1. Standard Output: console.log(), console.info(), console.warn(), console.error()\r
  2. Data Structures: console.table() (tabular array/object rendering), console.dir()\r
  3. Hierarchy & Organization: console.group(), console.groupCollapsed(), console.groupEnd()\r
  4. Diagnostics & Metrics: console.time(), console.timeEnd(), console.timeLog(), \r
     console.count(), console.countReset(), console.assert(), console.trace(), console.clear()\r
- DevTools Interactive Debugging:\r
  * Breakpoints: Pause code execution at specific line numbers to inspect lexical scope variables.\r
  * Conditional Breakpoints: Pause only when a specific expression evaluates to true (e.g. i === 50).\r
  * 'debugger' Statement: Programmatic breakpoint that halts execution when DevTools is open.\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- The Live Object Mutation Trap:\r
  * In browser DevTools, when you log an object (console.log(obj)), the console displays \r
    a reference pointer. If the object properties mutate later in the script, expanding \r
    the object triangle in DevTools shows the *mutated* state, not the state at the moment \r
    of logging!\r
  * Solution: Snapshot the object at log time using:\r
    console.log(JSON.parse(JSON.stringify(obj))) or console.log(structuredClone(obj)).\r
- Format Specifiers in Console:\r
  * %s : String replacement\r
  * %d or %i : Integer formatting\r
  * %f : Floating-point number formatting\r
  * %o or %O : DOM element or JavaScript object inspection\r
  * %c : Custom CSS styling applied to console message\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] Production Console Leaks: Leaving thousands of console.log statements in production \r
    retains references to objects in memory, preventing Garbage Collection and leaking RAM.\r
[!] console.assert() Quirk: console.assert(condition, msg) logs ONLY if the condition is FALSE. \r
    It does not throw an exception or halt execution.\r
[!] Asynchronous Console Evaluation: Different browsers handle console buffer flushing with \r
    varying asynchronous timings. Never rely on console.log for precision timing; use console.time().\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- Custom %c CSS Styling: Style console messages with gradient badges and colored warnings:\r
  console.log('%c Sukanta Hui JS Master %c READY ', 'background:#f59e0b;color:#000;font-weight:bold;', 'background:#0f172a;color:#38bdf8;');\r
- console.table Column Filtering: Pass a second argument array of column keys to filter \r
  wide datasets into crisp, readable tables: console.table(users, ['id', 'name', 'role']).\r
- Conditional Breakpoints: Right-click line number in DevTools Sources → Add Conditional Breakpoint.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Measuring Execution Time of an Algorithm\r
console.time("SortBenchmark");\r
const sorted = hugeArray.sort((a, b) => a - b);\r
console.timeEnd("SortBenchmark"); // Outputs: SortBenchmark: 12.4ms\r
\r
Example 2: Tabular Logging of Filtered Columns\r
const team = [\r
  { id: 1, name: "Swadeep", role: "Frontend", active: true },\r
  { id: 2, name: "Tuhina", role: "Backend", active: true }\r
];\r
console.table(team, ["id", "name", "role"]);\r
\r
Example 3: Safe Immutable Object Logging\r
function logSnapshot(label, data) {\r
  console.log(label, JSON.parse(JSON.stringify(data)));\r
}\r
\r
Example 4: Programmatic Breakpoint in Conditional Flow\r
function processPayment(amount) {\r
  if (amount <= 0 || isNaN(amount)) {\r
    // debugger; // Automatically pauses DevTools on invalid payment inputs!\r
    console.error("Invalid amount detected:", amount);\r
  }\r
}\r
\r
Example 5: Call Stack Error Diagnostics\r
function validateUserSession(user) {\r
  if (!user || !user.token) {\r
    console.trace("Missing user session token!");\r
  }\r
}\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+----------------------+--------------------+---------------------+--------------------+\r
| Console Method       | Output Visual Type | Primary Purpose     | Throws Exception?  |\r
+----------------------+--------------------+---------------------+--------------------+\r
| console.log()        | Standard Text      | General debugging   | NO                 |\r
| console.warn()       | Yellow Warning Box | Non-fatal alerts    | NO                 |\r
| console.error()      | Red Error Box      | Runtime failures    | NO                 |\r
| console.table()      | Grid Matrix Table  | Structured arrays   | NO                 |\r
| console.assert()     | Red Error if False | Assertion checks    | NO                 |\r
| console.time/End()   | Millisecond Timing | Performance profile | NO                 |\r
+----------------------+--------------------+---------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: What is the difference between console.log(), console.warn(), and console.error()?\r
A1: console.log outputs standard text; console.warn prints a yellow warning box with stack trace; \r
    console.error prints a prominent red error box with full stack trace.\r
\r
Q2: What is the 'Live Object Mutation Trap' in browser DevTools?\r
A2: Logging an object outputs a memory reference; expanding the object later displays its \r
    mutated state at expansion time, not its original state at logging time.\r
\r
Q3: How does the 'debugger' statement work in JavaScript?\r
A3: If DevTools is open, the 'debugger' keyword pauses execution like a breakpoint, allowing \r
    step-by-step variable inspection; if DevTools is closed, it is ignored without effect.\r
\r
Q4: How do you measure code execution speed using the Console API?\r
A4: Call console.time("label") before the code and console.timeEnd("label") after; the browser \r
    calculates and logs the elapsed time in milliseconds.\r
================================================================================\r
`,Te=`/**\r
 * Topic 5 Demo: Using console.log & Basic Debugging\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 5: CONSOLE API & ADVANCED DEBUGGING");\r
console.log("==================================================");\r
\r
// ─── 1. COMPLETE CONSOLE API METHODS SHOWCASE ────────────────────\r
console.log("");\r
console.log("1. Full Console API Method Suite:");\r
\r
console.log("Standard output: Student Swadeep enrolled in JS-PRO-101");\r
console.info("Informational message: V8 Ignition interpreter initialized");\r
console.warn("Warning alert: Local storage quota nearing 80% threshold");\r
console.error("Error notification: Simulated network timeout (Code 504)");\r
\r
// ─── 2. TABULAR PROFILING WITH CONSOLE.TABLE ─────────────────────\r
console.log("");\r
console.log("2. Tabular Data Visualization (console.table):");\r
\r
const labStudents = [\r
  { roll: 101, name: "Swadeep", center: "Barrackpore", grade: "A+", points: 980 },\r
  { roll: 102, name: "Tuhina", center: "Naihati", grade: "A+", points: 995 },\r
  { roll: 103, name: "Abhronila", center: "Ichapur", grade: "A", points: 940 },\r
  { roll: 104, name: "Debangshu", center: "Shyamnagar", grade: "A+", points: 990 }\r
];\r
\r
console.table(labStudents, ["roll", "name", "center", "grade"]);\r
\r
// ─── 3. LOGGING ACCURACY: LIVE REFERENCE VS SERIALIZED SNAPSHOT ──\r
console.log("");\r
console.log("3. The Live Object Mutation Trap vs Serialized Snapshot:");\r
\r
const stateRecord = { user: "Tuhina", status: "PENDING", tasksCompleted: 0 };\r
\r
// In browser DevTools, logging live object may show mutated state when expanded!\r
console.log("Direct Live Object Reference:", stateRecord);\r
\r
// Senior Pattern: Clone or serialize to freeze exact snapshot at log time\r
console.log("Frozen Snapshot at Log Time:", JSON.parse(JSON.stringify(stateRecord)));\r
\r
// Mutate object afterwards\r
stateRecord.status = "VERIFIED_COMPLETED";\r
stateRecord.tasksCompleted = 5;\r
\r
console.log("State after subsequent mutation:", stateRecord);\r
\r
// ─── 4. PERFORMANCE BENCHMARKING (CONSOLE.TIME / TIMEEND) ────────\r
console.log("");\r
console.log("4. Algorithmic Execution Benchmarking (console.time):");\r
\r
function benchmarkArrayOperations(count) {\r
  console.time("Array Creation & Map Benchmark");\r
  \r
  const arr = new Array(count);\r
  for (let i = 0; i < count; i++) {\r
    arr[i] = i * 2;\r
  }\r
  const filtered = arr.filter(x => x % 4 === 0);\r
  \r
  console.timeEnd("Array Creation & Map Benchmark");\r
  return filtered.length;\r
}\r
\r
const matchingCount = benchmarkArrayOperations(100000);\r
console.log("Matching items count:", matchingCount);\r
\r
// ─── 5. STRUCTURED LOG GROUPING & CALL STACK TRACING ─────────────\r
console.log("");\r
console.log("5. Hierarchical Log Groups & Call Stack Tracing:");\r
\r
function executeNestedRoutineA() {\r
  executeNestedRoutineB();\r
}\r
\r
function executeNestedRoutineB() {\r
  executeNestedRoutineC();\r
}\r
\r
function executeNestedRoutineC() {\r
  console.log("Inspecting Call Stack via console.trace():");\r
  console.trace("Execution Trace from executeNestedRoutineC");\r
}\r
\r
console.group("🚀 Outer Initialization Group");\r
console.log("Step 1: Parsing configurations");\r
console.group("🔧 Sub-routine: Database Bridge");\r
console.log("Step 1.1: Establishing socket");\r
console.log("Step 1.2: Socket verified");\r
console.groupEnd();\r
console.log("Step 2: Startup complete");\r
console.groupEnd();\r
\r
executeNestedRoutineA();\r
\r
console.log("");\r
console.log("✓ All 5 Topic 5 practical examples executed successfully.");\r
`;function ke(){const r=m.useRef([]);m.useEffect(()=>{const o=new IntersectionObserver(a=>{a.forEach(c=>{c.isIntersecting&&c.target.classList.add("is-visible")})},{threshold:.08});return r.current.forEach(a=>{a&&o.observe(a)}),()=>o.disconnect()},[]);const n=o=>{o&&!r.current.includes(o)&&r.current.push(o)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"Using console.log & Basic Debugging"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Master professional diagnostic logging and DevTools debugging. Explore tabular profiling with ",e.jsx("code",{children:"console.table()"}),", execution timers with ",e.jsx("code",{children:"console.time()"}),", call stack tracing, and conditional breakpoints."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & Diagnostic Foundations"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Debugging is the art of methodically isolating, reproducing, and resolving unexpected runtime behaviors. While beginners often rely solely on basic ",e.jsx("code",{children:"console.log()"})," statements, the modern Console API offers specialized diagnostic tools: ",e.jsx("strong",{className:"text-amber-300",children:e.jsx("code",{children:"console.table()"})})," for tabular array visualization, ",e.jsx("strong",{className:"text-sky-300",children:e.jsx("code",{children:"console.time()"})})," for microsecond benchmarking, and ",e.jsx("strong",{className:"text-emerald-300",children:e.jsx("code",{children:"console.trace()"})})," for call stack inspection."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Furthermore, stepping beyond console output into interactive browser DevTools debugging (using breakpoints, conditional breakpoints, and the programmatic ",e.jsx("code",{children:"debugger"})," statement) allows engineers to inspect the exact execution frame, memory heap, and closure scope variables in real time."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Barrackpore Lab):"})]}),e.jsxs("p",{children:["Student ",e.jsx("strong",{children:"Tuhina"})," logged an object in a loop, modified its properties afterwards, and was surprised to see the modified values when expanding the logged object in Chrome DevTools. Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," explained the ",e.jsx("em",{children:'"Live Object Mutation Trap"'}),": the console logs a reference pointer, not an immutable snapshot. Logging with ",e.jsx("code",{children:"JSON.parse(JSON.stringify(obj))"})," or ",e.jsx("code",{children:"structuredClone()"})," instantly captures the true state at the exact moment of execution."]})]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," DevTools Debugger: Breakpoint Execution & Scope Hierarchy"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 260",className:"w-full h-auto",role:"img","aria-label":"DevTools Debugging Lifecycle",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"dbgGrad1",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"dbgGrad2",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"260",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"DevTools Debugger Execution Pause & Scope Inspection Lifecycle"}),e.jsxs("g",{transform:"translate(30, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#fbbf24",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Sources Panel · Code Execution Frame"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"30",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"30",y:"60",fill:"#94a3b8",fontSize:"11",children:"Line 12: function processStudent(data) {"}),e.jsx("rect",{x:"20",y:"75",width:"330",height:"35",rx:"6",fill:"url(#dbgGrad1)",stroke:"#f59e0b"}),e.jsx("text",{x:"30",y:"97",fill:"#fff",fontSize:"11",fontWeight:"bold",children:"🔴 Line 13: debugger; // PAUSED AT BREAKPOINT"}),e.jsx("rect",{x:"20",y:"115",width:"330",height:"30",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"30",y:"135",fill:"#94a3b8",fontSize:"11",children:"Line 14: return data.score * 1.1;"}),e.jsx("text",{x:"30",y:"170",fill:"#fbbf24",fontSize:"10",children:"Controls: F10 (Step Over) · F11 (Step Into) · F8 (Resume)"})]}),e.jsxs("g",{transform:"translate(450, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Scope & Call Stack Inspection Pane"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"38",rx:"6",fill:"#0f172a",stroke:"#0284c7"}),e.jsx("text",{x:"30",y:"56",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",children:"Local Scope:"}),e.jsx("text",{x:"30",y:"70",fill:"#e2e8f0",fontSize:"10",children:'data: { name: "Tuhina", score: 95 }'}),e.jsx("rect",{x:"20",y:"85",width:"330",height:"38",rx:"6",fill:"#0f172a",stroke:"#0284c7"}),e.jsx("text",{x:"30",y:"101",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",children:"Closure (LabModule):"}),e.jsx("text",{x:"30",y:"115",fill:"#e2e8f0",fontSize:"10",children:'center: "Barrackpore Lab" · mentor: "Sukanta Hui"'}),e.jsx("rect",{x:"20",y:"130",width:"330",height:"38",rx:"6",fill:"#0f172a",stroke:"#0284c7"}),e.jsx("text",{x:"30",y:"146",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",children:"Global Scope (window):"}),e.jsx("text",{x:"30",y:"160",fill:"#94a3b8",fontSize:"9",children:"document, localStorage, fetch..."})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.6: DevTools debugger execution suspension and hierarchical scope resolution."})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Complete Diagnostic Console API Specification"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-6",children:"The Console API specification defines formal logging channels with distinct priority levels and visual indicators."}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Method Signature"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Log Level"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Visual Indicator"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Primary Enterprise Use Case"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-amber-400 font-bold",children:"console.log(data...)"}),e.jsx("td",{className:"p-3 text-slate-400 font-sans",children:"Info"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Standard text output"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"General application flow tracing"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"console.table(tabularData, [cols])"}),e.jsx("td",{className:"p-3 text-slate-400 font-sans",children:"Info"}),e.jsx("td",{className:"p-3 text-sky-300 font-sans",children:"Interactive 2D Grid Table"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Inspecting arrays of objects & API response lists"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"console.error(errorObj...)"}),e.jsx("td",{className:"p-3 text-rose-400 font-sans",children:"Error"}),e.jsx("td",{className:"p-3 text-rose-300 font-sans",children:"Red box + stack trace"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Unhandled catch blocks & network failures"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"console.time(label) / timeEnd(label)"}),e.jsx("td",{className:"p-3 text-slate-400 font-sans",children:"Timing"}),e.jsx("td",{className:"p-3 text-emerald-300 font-sans",children:"High-precision milliseconds"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Micro-benchmarking function execution speed"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Debugging Quirks to Remember"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"Live Object Mutation:"})," Expanding logged objects shows their current memory state, not the state at log time. Always snapshot objects before logging."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"console.assert() Does Not Throw:"})," An assertion failure logs a red message but does NOT halt execution. Use explicit ",e.jsx("code",{children:"throw new Error()"})," if halting is required."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Memory Leak in Production:"})," Leaving heavy object logs in production prevents Garbage Collection. Strip console logs during production bundling."]})]})]})]})}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(D,{initialCode:Te,title:"UsingConsolelogBasicDebuggingDemo.js"})})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: String Concatenation Object Logging"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Concatenating objects with strings converts them to unreadable ",e.jsx("code",{children:'"[object Object]"'})," in the console."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: Logs 'User: [object Object]'
console.log("User: " + userObj); // Obscures all object fields!`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: Multi-Argument Interactive Logging"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Pass objects as separate arguments to preserve interactive inspection and tabular formatting."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: Interactive expandable object in DevTools
console.log("User Data:", userObj);
console.table([userObj]);`})]})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"Custom CSS %c Styling & console.table Column Filtering"})]})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:["You can style console output with custom gradients, badges, and font weights using ",e.jsx("code",{children:"%c"}),". Additionally, ",e.jsx("code",{children:"console.table(data, ['col1', 'col2'])"})," filters wide datasets to spotlight only key fields."]}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Branded Console Banner & Tabular Inspection
console.log(
  "%c Coder & AccoTax %c JS Masterclass Ready ",
  "background: #f59e0b; color: #000; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;",
  "background: #0f172a; color: #38bdf8; padding: 4px 8px; border-radius: 0 4px 4px 0;"
);
console.table(studentList, ["name", "center", "score"]);`})})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:["If an enterprise frontend app logs thousands of user analytics events using ",e.jsx("code",{children:"console.log()"}),", why can this trigger significant memory leaks and performance degradation even on modern high-end devices?"]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:"💡 Hint: The browser DevTools console maintains internal root references to every logged object for inspection, preventing the Garbage Collector from freeing their memory!"})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(O,{title:"Frequently Asked Questions · Using console.log & Basic Debugging",subtitle:"Explore 25+ comprehensive questions on Console APIs, breakpoints, and memory profiling",questions:je})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(R,{content:Ee,title:"JavaScript Master Note · Using console.log & Basic Debugging",downloadFileName:"001_001_getting-started-with-javascript-topic5-note.txt"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(P,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I emphasize that mastering the debugger is what transforms an amateur into a professional software engineer. Don't guess what your code is doing — set a breakpoint, step through the Call Stack, and verify the state."})})]})]})}const bt=Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})),Ce=[{question:"What is JavaScript Strict Mode and how is it invoked?",shortAnswer:"A restricted variant of JavaScript enabled by placing 'use strict'; at the top of a script or function.",explanation:"Introduced in ES5, strict mode eliminates bad language quirks, turns silent errors into exceptions, secures 'this', and boosts engine performance.",hint:"Place 'use strict'; at the start of a file or function.",level:"basic",codeExample:`'use strict';
// Entire script executes in strict mode`},{question:"What happens when assigning to an undeclared variable in strict mode?",shortAnswer:"It throws a ReferenceError instead of creating an accidental global variable on window.",explanation:"In sloppy mode, typing foo = 10 attaches foo to window. In strict mode, the engine throws ReferenceError: foo is not defined.",hint:"Throws ReferenceError to prevent accidental global variables.",level:"basic",codeExample:`'use strict';
try {
  x = 100; // ReferenceError
} catch (e) {
  console.log(e.name);
}`},{question:"What is the value of 'this' in a plain standalone function call in strict mode?",shortAnswer:"'this' is undefined (in sloppy mode, it defaults to the global window object).",explanation:"Securing 'this' to undefined prevents functions from accidentally modifying global window properties when called without a context.",hint:"In strict mode, standalone function this is undefined.",level:"intermediate",codeExample:`'use strict';
function test() { return this; }
console.log(test()); // undefined`},{question:"Are ES6 Modules and Classes strict by default?",shortAnswer:"Yes, all ES6 Modules (import/export) and Class bodies execute in strict mode automatically.",explanation:"The ECMAScript specification mandates that all module code and class definitions are strict without needing an explicit 'use strict' directive.",hint:"ES6 Modules and Classes are strict by default.",level:"basic",codeExample:`class Student {
  // Automatically strict mode!
}`},{question:"What happens when mutating a non-writable or frozen property in strict mode?",shortAnswer:"A TypeError is thrown immediately (in sloppy mode, it fails silently).",explanation:"In sloppy mode, attempting to modify an Object.freeze() object fails without error. In strict mode, it throws TypeError.",hint:"Throws TypeError on non-writable property mutation.",level:"intermediate",codeExample:`'use strict';
const obj = Object.freeze({ a: 1 });
try { obj.a = 2; } catch(e) { console.log(e.name); } // TypeError`},{question:"Why does strict mode disallow duplicate parameter names in functions?",shortAnswer:"Duplicate parameter names create ambiguity and potential bugs; strict mode throws a SyntaxError.",explanation:"In sloppy mode, function add(a, a, b) { return a; } is allowed (second a overwrites first). Strict mode forbids this grammar.",hint:"Throws SyntaxError on duplicate parameters.",level:"intermediate",codeExample:"// 'use strict'; function add(a, a) {} // SyntaxError: Duplicate parameter name"},{question:"What happens to the 'with' statement in strict mode?",shortAnswer:"The 'with' statement is completely forbidden and throws a compile-time SyntaxError.",explanation:"'with' modifies the scope chain dynamically, confusing both developers and JIT compilers and crippling runtime optimization.",hint:"'with' statement is banned in strict mode.",level:"intermediate",codeExample:"// 'use strict'; with (obj) {} // SyntaxError: Strict mode code may not include a with statement"},{question:"How does strict mode handle variable declarations inside eval()?",shortAnswer:"Variables declared inside strict eval() do not leak into the enclosing scope.",explanation:"In sloppy mode, eval('var x = 10') creates x in the outer function. In strict mode, eval has its own isolated lexical scope.",hint:"Strict eval does not leak variables to outer scope.",level:"advanced",codeExample:`'use strict';
eval('var secret = 42;');
console.log(typeof secret); // 'undefined' (Isolated!)`},{question:"Why are legacy octal numeric literals (e.g. 010) forbidden in strict mode?",shortAnswer:"Leading zero octals caused confusion with decimals; ES6 introduced the explicit 0o prefix instead.",explanation:"In sloppy mode, 010 evaluates to 8 (octal). Strict mode bans leading zeros to avoid bugs and requires 0o10.",hint:"Bans 010; requires modern ES6 0o10 format.",level:"basic",codeExample:"const num = 0o10; // Modern Octal (8)"},{question:"What happens when you try to delete an undeletable property in strict mode?",shortAnswer:"It throws a TypeError (in sloppy mode, it returns false silently).",explanation:"Attempting to run delete Object.prototype or delete Math.PI in strict mode throws a TypeError.",hint:"delete nonConfigurableProperty throws TypeError.",level:"intermediate",codeExample:`'use strict';
try { delete Object.prototype; } catch(e) { console.log(e.name); } // TypeError`},{question:"Why are 'eval' and 'arguments' forbidden as variable names in strict mode?",shortAnswer:"To prevent developers from shadowing or reassigning core language keywords.",explanation:"In strict mode, var eval = 10 or function(arguments) {} throws SyntaxError.",hint:"Cannot bind or assign to 'eval' or 'arguments'.",level:"intermediate",codeExample:"// 'use strict'; var eval = 10; // SyntaxError: Unexpected eval or arguments in strict mode"},{question:"How does strict mode improve V8 TurboFan JIT compiler optimization?",shortAnswer:"By eliminating dynamic scope changes (with, eval) and ensuring predictable lexical variable resolution.",explanation:"When the engine knows scopes cannot be modified dynamically, it can inline variable lookups and compile functions into faster machine code.",hint:"Predictable lexical scope enables faster JIT machine code.",level:"advanced",codeExample:"// Static scope resolution allows TurboFan to bypass runtime scope lookups"},{question:"What is the script concatenation hazard with 'use strict'?",shortAnswer:"Bundling a strict script at the top of non-strict legacy files makes the entire bundle strict, potentially breaking legacy code.",explanation:"If a top-level 'use strict' is placed at the top of a merged bundle, legacy scripts expecting sloppy mode will crash.",hint:"Wrap scripts in IIFEs before concatenating: (function() { 'use strict'; ... })();",level:"advanced",codeExample:`(function() {
  'use strict';
  // Safe scoped strict mode in bundle
})();`},{question:"How do you detect whether strict mode is currently active in your JavaScript runtime?",shortAnswer:"Evaluate a non-arrow function call: (function() { return !this; })().",explanation:"If strict mode is active, this is undefined (!this is true). If sloppy mode is active, this is window (!window is false).",hint:"!this inside a regular function returns true in strict mode.",level:"advanced",codeExample:`const isStrict = (function() { return !this; })();
console.log('Strict Active:', isStrict);`},{question:"What is the difference between function-level strict mode and file-level strict mode?",shortAnswer:"File-level applies to the entire file; function-level applies only inside that specific function body.",explanation:"Function-level strict mode allows developers to opt individual functions into strict mode without affecting legacy code in the rest of the file.",hint:"'use strict' inside function body scopes strictness to that function.",level:"basic",codeExample:`function strictRoutine() {
  'use strict';
  // Only this function is strict
}`},{question:"What happens if 'use strict'; is not the first statement in a script or function?",shortAnswer:"It is treated as a plain harmless string literal and strict mode will NOT be activated.",explanation:"ECMAScript specification requires the directive prologue to be at the very top. Any code or semicolon preceding it disables strict activation.",hint:"Must be the very first statement (comments allowed before it).",level:"intermediate",codeExample:`const a = 1;
'use strict'; // INEFFECTIVE! Strict mode is NOT active here`},{question:"What happens when you assign a primitive to a property in strict mode?",shortAnswer:"Throws TypeError (e.g. (14).s = 'test' throws TypeError in strict mode).",explanation:"In sloppy mode, boxing creates a temporary wrapper object and discards the property silently. In strict mode, it throws TypeError.",hint:"Throws TypeError when setting properties on primitive values.",level:"advanced",codeExample:`'use strict';
try { 'abc'.custom = 1; } catch(e) { console.log(e.name); } // TypeError`},{question:"What happens to arguments.callee in strict mode?",shortAnswer:"Accessing arguments.callee or arguments.caller throws a TypeError.",explanation:"arguments.callee prevents engine optimizations and inlining. Strict mode removes it completely.",hint:"arguments.callee is deprecated and throws TypeError in strict mode.",level:"intermediate",codeExample:`'use strict';
function test() {
  try { console.log(arguments.callee); } catch(e) { console.log(e.name); }
}
test(); // TypeError`},{question:"How does strict mode handle the arguments object reflecting parameter changes?",shortAnswer:"In strict mode, the arguments object does NOT alias parameter variables (they remain decoupled).",explanation:"In sloppy mode, changing parameter 'a' mutates arguments[0]. In strict mode, arguments stores the initial values passed without aliasing.",hint:"Strict mode decouples parameters from arguments array indices.",level:"expert",codeExample:`'use strict';
function check(a) {
  a = 42;
  console.log(arguments[0]); // 10 (Decoupled!)
}
check(10);`},{question:"Why does modern frontend development rarely require manual 'use strict' declarations?",shortAnswer:"Because modern bundlers and frameworks use ES Modules, which are strictly strict by specification.",explanation:"Vite, Next.js, and TypeScript automatically compile all code into ES Modules, rendering manual 'use strict' statements redundant.",hint:"ES Modules (import/export) are automatically strict mode.",level:"basic",codeExample:"// In Vite/React apps, all files are ES modules and already strict by default"},{question:"What is the difference between SyntaxError, ReferenceError, and TypeError in strict mode?",shortAnswer:"SyntaxError: Grammar violation at parse time; ReferenceError: Invalid variable reference; TypeError: Operation on incompatible type/object.",explanation:"Duplicate parameters cause SyntaxError at parse time. Undeclared variables cause ReferenceError. Mutating frozen objects causes TypeError.",hint:"SyntaxError (parsing) vs ReferenceError (variables) vs TypeError (property mutation).",level:"intermediate",codeExample:`// ReferenceError: x = 1
// TypeError: frozenObj.prop = 1
// SyntaxError: function(a, a) {}`},{question:"Can you turn OFF strict mode inside a nested function if the outer scope is strict?",shortAnswer:"No, strict mode cannot be cancelled or disabled once activated in an enclosing scope.",explanation:"Strict mode is strictly infectious downwards. A child function nested inside a strict file/function is always strict.",hint:"Strict mode cannot be deactivated in child scopes.",level:"intermediate",codeExample:`'use strict';
function outer() {
  function inner() {
    // Always strict! Cannot turn off.
  }
}`},{question:"What happens when using delete on a plain variable in strict mode?",shortAnswer:"Throws a SyntaxError (e.g. delete x throws SyntaxError).",explanation:"delete is intended only for object properties. Attempting to delete direct variable identifiers is illegal in strict mode.",hint:"delete identifier throws SyntaxError.",level:"basic",codeExample:`'use strict';
let x = 10;
// delete x; // SyntaxError: Delete of an unqualified identifier in strict mode`},{question:"What is the impact of strict mode on constructor functions invoked without 'new'?",shortAnswer:"In strict mode, this is undefined, causing immediate TypeError instead of polluting window with properties.",explanation:"In sloppy mode, Person('Swadeep') attaches name to window.name. In strict mode, this.name throws TypeError: Cannot set property on undefined.",hint:"Prevents constructor without 'new' from polluting window.",level:"intermediate",codeExample:`'use strict';
function Person(name) {
  this.name = name; // Throws TypeError if called without 'new'
}`},{question:"What is the key takeaway about strict mode for professional engineers?",shortAnswer:"Strict mode enforces defensive coding invariants, prevents silent failures, and ensures forward compatibility with future ECMAScript standards.",explanation:"Writing strict code eliminates legacy JavaScript footguns and aligns with modern enterprise engineering standards.",hint:"Transforms silent bugs into actionable exceptions and prepares code for modern ESNext.",level:"basic",codeExample:"// Always develop in strict mode or ES Modules for production reliability"}],Ne=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [6]: Strict Mode ('use strict') Mechanics & Global Scope Leak Prevention\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- Purpose: Introduced in ECMAScript 5 (ES5), Strict Mode ('use strict') opts into a \r
  restricted, safer variant of JavaScript that converts silent bugs into explicit exceptions, \r
  prevents accidental global variable leaks, secures 'this' binding, and allows JavaScript \r
  engines to perform aggressive TurboFan JIT compiler optimizations.\r
- Activation Scopes:\r
  1. Entire Script Level: Placing "use strict"; at the very top of a classic script.\r
  2. Function Level: Placing "use strict"; inside a specific function body.\r
  3. Automatic Strict Mode: ES6 Modules (<script type="module">) and ES6 Classes (class {}) \r
     execute in Strict Mode by default automatically.\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- What Strict Mode Enforces at Engine Level:\r
  1. Eliminates Accidental Global Leaks: Assigning to an undeclared identifier throws \r
     ReferenceError instead of creating a window property.\r
  2. Eliminates Silent Assignment Failures: Mutating read-only properties, non-writable \r
     descriptors, or Object.freeze() objects throws TypeError.\r
  3. Disallows Deleting Undeletable Properties: delete Object.prototype throws TypeError.\r
  4. Forbids Duplicate Parameter Names: function add(a, a, b) throws SyntaxError.\r
  5. Forbids Legacy Octal Literals: 010 is illegal (must use modern ES6 0o10).\r
  6. Disallows the 'with' Statement: with(obj) {} throws SyntaxError.\r
  7. Secures 'this' Context: In plain function calls, this is 'undefined' instead of \r
     coercing to the global window object.\r
  8. Encapsulates eval(): Variables declared inside eval() do not leak into the calling scope.\r
  9. Restricts 'eval' and 'arguments' Identifiers: Cannot be used as variable or parameter names.\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] Script Concatenation Hazard: If a build tool concatenates a strict-mode file before \r
    a legacy non-strict file, the entire bundle becomes strict, potentially crashing legacy code.\r
[!] 'this' is undefined in Event Callbacks if Bound Carelessly: In strict mode, unbound \r
    standalone callbacks have this === undefined instead of window.\r
[!] eval() Lexical Scope: While strict eval doesn't leak variables outward, it CAN read \r
    outer variables in its enclosing lexical scope.\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- Automatic Strict Mode in ES6: You do not need to write "use strict"; in React, Next.js, \r
  or Vite projects because all ES Modules (import/export) and Classes are strict by specification.\r
- TurboFan Optimization Boost: Strict mode guarantees no dynamic scope pollution via with/eval, \r
  allowing V8 TurboFan to inline variable lookups with zero runtime overhead.\r
- Safe Global Object Extraction: (function() { "use strict"; return this; })() reliably \r
  detects if strict mode is currently active.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Accidental Global Leak Prevention\r
"use strict";\r
function saveScore(score) {\r
  // studentScore = score; // ReferenceError: studentScore is not defined!\r
  const studentScore = score; // Clean & Safe\r
}\r
\r
Example 2: Object.freeze Mutation Exception\r
"use strict";\r
const appConfig = Object.freeze({ lab: "Barrackpore", maxCapacity: 50 });\r
// appConfig.maxCapacity = 60; // Throws TypeError!\r
\r
Example 3: Securing Function this Context\r
"use strict";\r
function checkContext() {\r
  console.log(this); // undefined\r
}\r
checkContext();\r
\r
Example 4: Preventing Parameter Collisions\r
// function calculate(val, val) {} // Throws SyntaxError in strict mode!\r
function calculate(val1, val2) {\r
  return val1 + val2;\r
}\r
\r
Example 5: Safe Strict Mode Verification Utility\r
const isStrictModeActive = (function() {\r
  "use strict";\r
  return this === undefined;\r
})();\r
console.log("Is Strict Mode Active?:", isStrictModeActive);\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+----------------------+--------------------+--------------------+--------------------+\r
| Behavior / Scenario  | Sloppy Mode (ES3)  | Strict Mode (ES5+) | ES6 Modules/Classes|\r
+----------------------+--------------------+--------------------+--------------------+\r
| Undeclared var: x=10 | Creates global var | Throws ReferenceErr| Throws ReferenceErr|\r
| Mutate Frozen Object | Silent Failure     | Throws TypeError   | Throws TypeError   |\r
| Plain function this  | window / global    | undefined          | undefined          |\r
| Duplicate params     | Silent overwrite   | Throws SyntaxError | Throws SyntaxError |\r
| Legacy Octal: 010    | Valid (8)          | Throws SyntaxError | Throws SyntaxError |\r
| 'with' statement     | Allowed            | Throws SyntaxError | Throws SyntaxError |\r
+----------------------+--------------------+---------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: What is 'use strict' in JavaScript and why is it used?\r
A1: 'use strict' enables strict mode, converting silent errors into throwing exceptions, \r
    preventing global scope pollution, securing 'this', and optimizing runtime compilation.\r
\r
Q2: What happens when assigning to an undeclared variable in strict mode?\r
A2: A ReferenceError is thrown immediately, preventing accidental leaks into the global window.\r
\r
Q3: What is the value of 'this' in a standalone function in strict mode?\r
A3: 'this' is 'undefined' in strict mode, whereas in sloppy mode it coercively binds to window.\r
\r
Q4: Do ES6 Classes and ES Modules require the 'use strict' directive?\r
A4: No. ES6 Modules (<script type="module">) and ES6 Class bodies are automatically in strict \r
    mode by ECMAScript specification.\r
================================================================================\r
`,Ae=`/**\r
 * Topic 6 Demo: Strict Mode ('use strict') Mechanics & Global Scope Leak Prevention\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 6: STRICT MODE & SCOPE LEAK GUARDS");\r
console.log("==================================================");\r
\r
// ─── 1. ACCIDENTAL GLOBAL LEAK PREVENTION ────────────────────────\r
console.log("");\r
console.log("1. Accidental Global Variable Leak Guard:");\r
\r
function testAccidentalGlobalLeak() {\r
  "use strict";\r
  try {\r
    // In sloppy mode, assigning to undeclared identifier creates a global variable!\r
    // In strict mode, it throws ReferenceError.\r
    // Simulating: undeclaredVar = 42;\r
    eval("undeclaredStudent = 'Swadeep';");\r
    return "Leak created successfully (Sloppy Mode)";\r
  } catch (err) {\r
    return \`Strict Mode Protected: \${err.name} - \${err.message}\`;\r
  }\r
}\r
\r
console.log("Outcome:", testAccidentalGlobalLeak());\r
\r
// ─── 2. SILENT MUTATION FAILURES TURNED INTO TYPEERROR ───────────\r
console.log("");\r
console.log("2. Read-Only / Non-Writable Property Mutation Protection:");\r
\r
const frozenConfig = Object.freeze({\r
  center: "Barrackpore Lab",\r
  courseCode: "JS-PRO-101"\r
});\r
\r
function attemptFrozenMutation() {\r
  "use strict";\r
  try {\r
    frozenConfig.center = "Naihati Lab"; // Throws TypeError in strict mode!\r
    return "Mutation Succeeded (Sloppy Mode Silent Failure)";\r
  } catch (err) {\r
    return \`Strict Mode Protected: \${err.name} - \${err.message}\`;\r
  }\r
}\r
\r
console.log("Outcome:", attemptFrozenMutation());\r
\r
// ─── 3. FUNCTION THIS CONTEXT BEHAVIOR (WINDOW VS UNDEFINED) ─────\r
console.log("");\r
console.log("3. Function this Binding: Sloppy Mode (Window) vs Strict Mode (undefined):");\r
\r
function sloppyFunctionThis() {\r
  return this; // In sloppy mode, returns window/global\r
}\r
\r
function strictFunctionThis() {\r
  "use strict";\r
  return this; // In strict mode, remains undefined!\r
}\r
\r
console.log("Sloppy Mode 'this':", typeof sloppyFunctionThis() !== "undefined" ? "Global Object (Window/Global)" : "undefined");\r
console.log("Strict Mode 'this':", strictFunctionThis() === undefined ? "✓ undefined (Secured)" : "Global");\r
\r
// ─── 4. DUPLICATE PARAMETER & OCTAL LITERAL SYNTAX GUARDS ────────\r
console.log("");\r
console.log("4. Syntax Invariant Verification (Duplicate Params & Octals):");\r
\r
function testDuplicateParameters() {\r
  try {\r
    // In sloppy mode: function foo(a, a, b) {} is allowed\r
    // In strict mode: SyntaxError: Duplicate parameter name not allowed\r
    new Function("'use strict'; function test(a, a) { return a; }");\r
    return "Allowed";\r
  } catch (err) {\r
    return \`Strict Mode SyntaxError: \${err.message}\`;\r
  }\r
}\r
\r
function testOctalLiterals() {\r
  try {\r
    // In strict mode: legacy octals like 010 are forbidden (use 0o10 instead)\r
    new Function("'use strict'; var oct = 010;");\r
    return "Allowed";\r
  } catch (err) {\r
    return \`Strict Mode Octal SyntaxError: \${err.message}\`;\r
  }\r
}\r
\r
console.log("Duplicate Params Check:", testDuplicateParameters());\r
console.log("Legacy Octal Check:", testOctalLiterals());\r
\r
// ─── 5. EVAL SCOPE ISOLATION TEST ────────────────────────────────\r
console.log("");\r
console.log("5. Eval Scope Isolation in Strict Mode:");\r
\r
function testEvalScopeIsolation() {\r
  "use strict";\r
  eval("var privateEvalVariable = 'Encapsulated Inside Eval';");\r
  \r
  const isLeaked = typeof privateEvalVariable !== "undefined";\r
  return {\r
    evalCodeExecuted: true,\r
    isVariableLeakedToOuterScope: isLeaked,\r
    securityStatus: !isLeaked ? "✓ Isolated (Strict Mode Sandbox)" : "❌ Leaked to Outer Scope"\r
  };\r
}\r
\r
console.log("Eval Sandbox Result:", testEvalScopeIsolation());\r
\r
console.log("");\r
console.log("✓ All 5 Topic 6 practical examples executed successfully.");\r
`;function Ie(){const r=m.useRef([]);m.useEffect(()=>{const o=new IntersectionObserver(a=>{a.forEach(c=>{c.isIntersecting&&c.target.classList.add("is-visible")})},{threshold:.08});return r.current.forEach(a=>{a&&o.observe(a)}),()=>o.disconnect()},[]);const n=o=>{o&&!r.current.includes(o)&&r.current.push(o)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 6"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"Strict Mode ('use strict') Mechanics & Global Scope Leak Prevention"}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Eliminate JavaScript silent bugs. Master how Strict Mode prevents accidental global leaks, secures ",e.jsx("code",{children:"this"})," binding, enforces property immutability, and accelerates V8 TurboFan compilation."]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & Strict Mode Evolution"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Introduced in ECMAScript 5 (ES5), ",e.jsxs("strong",{className:"text-amber-300",children:["Strict Mode (",e.jsx("code",{children:"'use strict'"}),")"]}),' was created to address historical language design flaws and prevent silent, hard-to-trace bugs. In legacy "sloppy mode", JavaScript failed silently on numerous dangerous operations: assigning to undeclared variables created global properties on ',e.jsx("code",{children:"window"}),", modifying read-only objects did nothing, and plain function calls coerced ",e.jsx("code",{children:"this"})," to the global object."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Strict Mode converts these silent failures into immediate, actionable exceptions (",e.jsx("code",{children:"ReferenceError"}),", ",e.jsx("code",{children:"TypeError"}),", ",e.jsx("code",{children:"SyntaxError"}),"). Furthermore, by disallowing dynamic scope mutations (such as ",e.jsx("code",{children:"with"})," statements and scope-leaking ",e.jsx("code",{children:"eval()"}),"), Strict Mode allows the V8 TurboFan compiler to generate faster, highly optimized machine code."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Naihati Lab):"})]}),e.jsxs("p",{children:["Student ",e.jsx("strong",{children:"Debangshu"})," typed ",e.jsx("code",{children:"studentMarks = 95"})," inside a function without a ",e.jsx("code",{children:"let"})," or ",e.jsx("code",{children:"const"})," declaration. In sloppy mode, this created a hidden global variable on ",e.jsx("code",{children:"window.studentMarks"})," that silently corrupted calculations in other modules. Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," demonstrated how adding ",e.jsx("code",{children:"'use strict'"})," instantly threw a ",e.jsx("code",{children:"ReferenceError: studentMarks is not defined"}),", catching the typo during testing rather than in production."]})]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Sloppy Mode Global Leak vs Strict Mode Guard Architecture"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 260",className:"w-full h-auto",role:"img","aria-label":"Strict Mode Scope Guard",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"smGrad1",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#047857",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"smGrad2",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f43f5e",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#881337",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"260",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"Scope Architecture: Sloppy Mode Variable Leak vs Strict Mode Guard"}),e.jsxs("g",{transform:"translate(30, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#f43f5e",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#fb7185",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"❌ Sloppy Mode (Legacy JavaScript)"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"38",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"58",fill:"#fca5a5",fontSize:"11",children:"score = 98; // Missing let/const"}),e.jsx("text",{x:"30",y:"72",fill:"#94a3b8",fontSize:"9",children:"Engine silently creates window.score = 98"}),e.jsx("rect",{x:"20",y:"88",width:"330",height:"75",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"110",fill:"#f43f5e",fontSize:"10",fontWeight:"bold",children:"Hazardous Silent Failures:"}),e.jsx("text",{x:"30",y:"128",fill:"#94a3b8",fontSize:"9",children:"Pollutes global window scope across all files"}),e.jsx("text",{x:"30",y:"146",fill:"#94a3b8",fontSize:"9",children:"this in plain function defaults to window (Security risk)"})]}),e.jsxs("g",{transform:"translate(450, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"✓ Strict Mode ('use strict' / ES Modules)"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"38",rx:"6",fill:"#0f172a",stroke:"#059669"}),e.jsx("text",{x:"30",y:"58",fill:"#6ee7b7",fontSize:"11",children:"'use strict'; score = 98;"}),e.jsx("text",{x:"30",y:"72",fill:"#34d399",fontSize:"9",children:"⚡ Throws: ReferenceError: score is not defined"}),e.jsx("rect",{x:"20",y:"88",width:"330",height:"75",rx:"6",fill:"url(#smGrad1)",stroke:"#047857"}),e.jsx("text",{x:"30",y:"110",fill:"#ecfdf5",fontSize:"10",fontWeight:"bold",children:"✓ Explicit Invariant Protection:"}),e.jsx("text",{x:"30",y:"128",fill:"#d1fae5",fontSize:"9",children:"Forces explicit let/const declarations"}),e.jsx("text",{x:"30",y:"146",fill:"#d1fae5",fontSize:"9",children:"this in plain function is undefined; TurboFan optimizes"})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.7: Architectural contrast showing how Strict Mode halts silent leaks and enforces explicit bindings."})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Strict Mode Invariants & ECMAScript Specifications"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-6",children:"The ECMAScript specification defines formal execution invariants that are actively enforced when Strict Mode is enabled."}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Syntax / Operation"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Sloppy Mode Behavior"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Strict Mode Behavior"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Thrown Error Type"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-amber-400 font-bold",children:"Undeclared Var: x = 10"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Creates window.x property silently"}),e.jsx("td",{className:"p-3 text-rose-400 font-sans",children:"Throws immediately"}),e.jsx("td",{className:"p-3 text-rose-400",children:"ReferenceError"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"Mutate Object.freeze()"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Silent failure (property unchanged)"}),e.jsx("td",{className:"p-3 text-rose-400 font-sans",children:"Throws immediately"}),e.jsx("td",{className:"p-3 text-rose-400",children:"TypeError"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-purple-400 font-bold",children:"Duplicate params: f(a, a)"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Allowed (second overwrites first)"}),e.jsx("td",{className:"p-3 text-rose-400 font-sans",children:"Throws at parse time"}),e.jsx("td",{className:"p-3 text-rose-400",children:"SyntaxError"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Plain function this"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Coerces to window / global"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Remains undefined"}),e.jsx("td",{className:"p-3 text-slate-400",children:"None (Safe Binding)"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Crucial Strict Mode Edge Cases"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"Script Concatenation Trap:"})," Placing ",e.jsx("code",{children:'"use strict";'})," at the top of a file that gets concatenated with non-strict legacy files forces the entire bundle into strict mode, potentially breaking third-party scripts."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Strict Mode in ES6:"})," All ES6 Modules (",e.jsx("code",{children:"import/export"}),") and ES6 Classes are automatically strict. Manually adding ",e.jsx("code",{children:'"use strict"'})," in React/Vite components is redundant."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Directive Placement:"})," ",e.jsx("code",{children:'"use strict"'})," must be the absolute first statement in a file or function; placing it after any variable declaration renders it ineffective."]})]})]})]})}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(D,{initialCode:Ae,title:"StrictModeUseStrictMechanicsGlobalScopeLeakPreventionDemo.js"})})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Global Unscoped Directive in Legacy Code"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Adding ",e.jsx("code",{children:'"use strict";'})," globally to an unbundled multi-script legacy project can cause unhandled exceptions in older plugins."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: Top of monolithic legacy bundle
"use strict";
// Legacy plugins relying on sloppy 'this' will throw TypeError!`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: IIFE or Native ES Module Scoping"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Encapsulate strict mode within modern ES Modules or self-contained IIFEs to protect surrounding scripts."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: Scoped and safe
(function() {
  "use strict";
  // Safe strict execution isolated from other scripts
})();`})]})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"Runtime Strict Mode Detector Pattern"})]})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:["You can programmatically verify whether your current execution context is in Strict Mode by checking whether ",e.jsx("code",{children:"this"})," evaluates to ",e.jsx("code",{children:"undefined"})," inside an immediately invoked function expression."]}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Universal Strict Mode Detection Utility
const isStrictActive = (function() {
  return this === undefined;
})();
console.log("Is Current Context Strict?:", isStrictActive);`})})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:["If an object is frozen with ",e.jsx("code",{children:"Object.freeze()"}),", why does mutating a property fail silently in sloppy mode, but throw a ",e.jsx("code",{children:"TypeError"})," in strict mode?"]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:["💡 Hint: ECMAScript specification dictates that in non-strict mode, failing property assignments return ",e.jsx("code",{children:"false"})," silently; in strict mode, failing the ",e.jsx("code",{children:"[[Set]]"})," internal method throws an explicit ",e.jsx("code",{children:"TypeError"}),"!"]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(O,{title:"Frequently Asked Questions · Strict Mode ('use strict') Mechanics",subtitle:"Explore 25+ comprehensive questions on scoping, TypeError exceptions, and ES6 module defaults",questions:Ce})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(R,{content:Ne,title:"JavaScript Master Note · Strict Mode ('use strict') Mechanics",downloadFileName:"001_001_getting-started-with-javascript-topic6-note.txt"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(P,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I teach that Strict Mode is the first line of defense against sloppy code. Always declare your variables explicitly with let and const, and let the engine protect you from global leaks."})})]})]})}const St=Object.freeze(Object.defineProperty({__proto__:null,default:Ie},Symbol.toStringTag,{value:"Module"})),Me=[{question:"What is Automatic Semicolon Insertion (ASI) in JavaScript?",shortAnswer:"A grammar parser feature where the engine automatically inserts semicolons at certain line breaks if omitted.",explanation:"ASI allows developers to omit semicolons in most statements. However, strict rules dictate where semicolons are inserted and where omitting them causes syntax bugs.",hint:"Parser automatically inserts virtual semicolons at statement boundaries.",level:"basic",codeExample:`let a = 10
let b = 20
// ASI inserts ';' at end of each line`},{question:"Why does placing an object literal on a new line after 'return' return undefined?",shortAnswer:"'return' is a restricted production; ASI immediately inserts a semicolon after 'return', returning undefined.",explanation:`The engine interprets 'return
{ a: 1 }' as 'return; { a: 1 };', exiting the function before evaluating the object literal.`,hint:"Newline after return triggers automatic semicolon insertion.",level:"intermediate",codeExample:`function test() {
  return // ASI inserts ';' here!
  { name: 'Swadeep' };
}
console.log(test()); // undefined`},{question:"What are Restricted Productions in the ECMAScript specification?",shortAnswer:"Grammar rules where no LineTerminator (newline) is permitted between the keyword and its following expression.",explanation:"Includes return, throw, break, continue, yield, and postfix ++/-- operators. If a newline appears, ASI inserts a semicolon immediately.",hint:"return, throw, break, continue, yield, postfix ++/--.",level:"advanced",codeExample:`// 'throw
 new Error()' → SyntaxError because ASI inserts ';' after throw`},{question:"What happens when a statement starting with '(' or '[' follows a line without a semicolon?",shortAnswer:"ASI does NOT insert a semicolon; the engine treats it as a function call or array index on the previous value.",explanation:`Writing 'const x = 5
(function() {})()' evaluates to '5(...)', throwing 'TypeError: 5 is not a function'.`,hint:"Leading '(' or '[' attaches to the previous line as a function call or bracket access.",level:"intermediate",codeExample:`const a = 42;
// Without semicolon: 42(function(){}) throws TypeError`},{question:"What is the defensive semicolon pattern in JavaScript?",shortAnswer:"Prefixing an IIFE or array literal with a semicolon (e.g. ;(function() {})()) to prevent concatenation collisions.",explanation:"Defensive semicolons protect standalone modules from attaching to un-semicoloned preceding lines when files are concatenated.",hint:"Leading ';' before IIFE: ;(function() { ... })();",level:"intermediate",codeExample:`;(function() {
  console.log('Safe from preceding script collisions');
})();`},{question:"What are the rules for valid JavaScript identifier names?",shortAnswer:"Must start with a Unicode letter, $, or _; subsequent characters can include letters, digits, $, and _.",explanation:"Identifiers cannot start with numbers and cannot match reserved keywords like 'class', 'function', 'return', or 'const'.",hint:"Starts with letter, $, or _; followed by letters, digits, $, _.",level:"basic",codeExample:`const $price = 100;
const _privateKey = 'xyz';
const student1 = 'Tuhina';`},{question:"What is JSDoc and how does it enhance JavaScript development?",shortAnswer:"A standardized markup comment format (/** ... */) providing TypeScript-like type checking and IDE IntelliSense.",explanation:"JSDoc annotations (@param, @returns, @type, @typedef) allow editors like VS Code to show autocompletion and catch type errors in plain JS files.",hint:"/** @param {string} name */ comments providing IDE type safety.",level:"basic",codeExample:`/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) { return a + b; }`},{question:"What are Numeric Separators (ES2021) in JavaScript numbers?",shortAnswer:"Using underscores (_) inside numeric literals to improve visual readability without changing their numeric value.",explanation:"1_000_000 is identical to 1000000. It can be used in decimal, binary (0b1010_0001), hex (0xFF_00_AA), and BigInt (1_000_000n).",hint:"Underscores in numbers: 1_000_000.",level:"basic",codeExample:"const budget = 5_00_000; // 5 Lakhs INR"},{question:"How does JavaScript treat single-line and multi-line comments?",shortAnswer:"// for single-line comments; /* ... */ for multi-line comments; both are stripped by the engine during tokenization.",explanation:"Comments have zero runtime cost in memory or execution speed, as the tokenizer discards them before bytecode compilation.",hint:"// and /* ... */ are discarded during lexical scanning.",level:"basic",codeExample:`// Single line
/* Multi-line comment */`},{question:"Can multi-line comments (/* ... */) be nested inside each other in JavaScript?",shortAnswer:"No, nesting multi-line comments throws a SyntaxError because the first */ closes the entire comment block.",explanation:"/* outer /* inner */ outer */ will fail because the first */ terminates the comment, leaving the trailing 'outer */' as invalid syntax.",hint:"Nested /* ... */ comments are illegal in JavaScript syntax.",level:"intermediate",codeExample:"/* Outer comment /* Inner comment */ Still comment? NO → SyntaxError */"},{question:"What are Contextual Keywords in JavaScript?",shortAnswer:"Words like 'async', 'await', 'get', 'set', and 'of' that act as keywords only in specific syntactic contexts.",explanation:"Outside an async function, 'await' can be used as a variable name in sloppy mode, but inside an async function or module it is a reserved keyword.",hint:"Keywords only in specific syntax contexts (e.g. async/await, get/set).",level:"advanced",codeExample:"const get = 'Allowed as variable name in non-accessor context';"},{question:"How does JavaScript handle whitespace and line breaks in expressions?",shortAnswer:"Whitespace, tabs, and newlines are generally ignored between tokens, allowing flexible multi-line formatting.",explanation:"Except in strings and Restricted Productions, developers can split binary operators, array elements, and chained methods across lines.",hint:"Whitespace is ignored between tokens except around ASI restricted keywords.",level:"basic",codeExample:`const total = 10 +
  20 +
  30; // 60 (Valid multi-line expression)`},{question:"What is the difference between Semicolon (Semicolon-Required) and Semicolon-Less styles?",shortAnswer:"Semicolon style uses explicit semicolons everywhere; Semicolon-less relies on ASI and uses defensive semicolons for leading '(' or '['.",explanation:"StandardJS advocates for semicolon-less, while Prettier defaults to explicit semicolons to eliminate all ASI edge-case ambiguities.",hint:"Prettier default uses semicolons; StandardJS omits semicolons with defensive rules.",level:"intermediate",codeExample:"// Prettier default: const a = 1; (Explicit semicolon)"},{question:"How does postfix ++ interact with ASI on a new line?",shortAnswer:`Writing 'x
++' parses as 'x;' followed by '++' (SyntaxError) because postfix ++ forbids a preceding newline.`,explanation:"The postfix ++ operator cannot have a LineTerminator between the identifier and ++. Prefix ++ on next line (++x) is valid.",hint:"Postfix ++ cannot be separated from variable by a newline.",level:"expert",codeExample:`// x
// ++ → ASI inserts ';' making it: x; ++ (SyntaxError)`},{question:"What are Shebang / Hashbang (#!) comments in JavaScript (ES2023)?",shortAnswer:"A leading '#!/usr/bin/env node' comment on line 1 directing Unix operating systems to execute the script with Node.js.",explanation:"Standardized in ECMAScript 2023, JS engines now officially ignore hashbang lines at the very beginning of files as valid comments.",hint:"#!/usr/bin/env node on line 1 for CLI executables.",level:"intermediate",codeExample:`#!/usr/bin/env node
console.log('CLI Executable');`},{question:"What is the tokenization phase in the JavaScript compilation pipeline?",shortAnswer:"The first phase where the Lexer scans raw source characters and breaks them into discrete syntactic tokens.",explanation:"Tokens (Identifiers, Keywords, Numbers, Strings, Punctuators) are then passed to the Parser to construct the Abstract Syntax Tree (AST).",hint:"Source Code → Lexer (Tokens) → Parser (AST) → Bytecode.",level:"advanced",codeExample:"// 'let x = 10' → [KEYWORD: let, IDENTIFIER: x, PUNCTUATOR: =, NUMBER: 10]"},{question:"What is an Abstract Syntax Tree (AST)?",shortAnswer:"A tree representation of the syntactic structure of source code used by compilers, Babel, and ESLint.",explanation:"AST nodes represent variable declarations, expressions, loops, and function definitions, allowing linters and transpilers to analyze and transform code.",hint:"Tree data structure representing code syntax hierarchy.",level:"advanced",codeExample:"// ESLint and Babel traverse AST nodes to detect errors and transpile JSX"},{question:"Can variable names in JavaScript include emojis?",shortAnswer:"No, emojis are not classified as valid Unicode ID_Start or ID_Continue characters in ECMAScript grammar.",explanation:"While non-Latin Unicode characters (e.g. Bengali, Greek, Chinese) are valid, emojis belong to symbols and cause SyntaxError as identifiers.",hint:"Emojis are symbols, not valid identifier characters.",level:"intermediate",codeExample:"// const 🚀 = 'rocket'; // SyntaxError: Invalid or unexpected token"},{question:"What is the difference between single quotes, double quotes, and template literals for strings?",shortAnswer:"Single and double quotes create standard strings; template literals (`...`) allow multi-line strings and interpolation (${...}).",explanation:`Template literals evaluate embedded expressions at runtime and preserve physical newlines without needing 
 escape sequences.`,hint:"Template literals (`...`) support ${} interpolation and multi-line formatting.",level:"basic",codeExample:"const name = 'Swadeep';\nconsole.log(`Hello ${name}!`);"},{question:"What happens if a regex literal follows a division operator on adjacent lines without semicolons?",shortAnswer:"The engine may parse the regex slash as another division operator, causing a syntax or runtime calculation error.",explanation:"Because '/' is overloaded for both division and regular expressions, explicit semicolons prevent ambiguous token parsing.",hint:"Semicolons disambiguate division from regular expression literals.",level:"expert",codeExample:`const x = 10 / 2;
const reg = /test/g;`},{question:"What is the JSDoc @param and @returns tag format?",shortAnswer:"@param {Type} name - description, and @returns {Type} description.",explanation:"Standard tags used to document function inputs and output contracts, enabling type validation in IDEs without compilation.",hint:"@param {Type} and @returns {Type}.",level:"basic",codeExample:"/** @param {string} id @returns {boolean} */"},{question:"What is JSDoc @deprecated tag used for?",shortAnswer:"Marks a function or property as obsolete, causing IDEs to display strikethrough warnings on its usages.",explanation:"Alerts team members that a method will be removed in future releases and points them to modern alternative APIs.",hint:"@deprecated tag renders strikethrough in VS Code.",level:"basic",codeExample:`/** @deprecated Use fetchStudentV2() instead */
function fetchStudentOld() {}`},{question:"What are Zero-Width Spaces and why can they cause invisible JavaScript syntax errors?",shortAnswer:"Invisible Unicode characters (e.g. ​) copied from web pages that cause mysterious SyntaxErrors in JavaScript code.",explanation:"Because they look identical to regular empty space in editors, they trigger 'Unexpected token' errors until stripped by a linter or hex viewer.",hint:"Invisible Unicode space characters copied from websites causing parse errors.",level:"expert",codeExample:"// VS Code highlights invisible non-breaking characters with red boxes"},{question:"What is the recommended Prettier / ESLint rule for semicolons in enterprise teams?",shortAnswer:"Configure 'semi: true' in Prettier to enforce explicit semicolons and eliminate all ASI ambiguity.",explanation:"Explicit semicolons ensure deterministic code execution regardless of code formatting changes or build tool bundler concatenations.",hint:"Configure Prettier 'semi: true' for safe deterministic builds.",level:"basic",codeExample:'{\\n  \\"semi\\": true,\\n  \\"singleQuote\\": true\\n}'},{question:"What is the core takeaway regarding JavaScript Lexical Grammar for professional engineers?",shortAnswer:"Understanding how the lexer tokenizes code and how ASI functions prevents subtle runtime bugs and ensures clean, readable architectures.",explanation:"Knowing restricted productions and using automated formatters (Prettier) allows developers to write robust, maintainable code effortlessly.",hint:"Master ASI rules, write explicit semicolons, and leverage JSDoc for bulletproof code.",level:"basic",codeExample:"// Writing clean, unambiguous code is the hallmark of a Senior Engineer"}],Oe=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [7]: JavaScript Lexical Grammar, Comments, Whitespace & ASI\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- What is Lexical Grammar?\r
  Lexical grammar defines the basic set of rules that the JavaScript engine's Lexer / Scanner \r
  uses to transform raw source characters into meaningful tokens (Identifiers, Keywords, \r
  Literals, Punctuators, and Comments).\r
- Key Lexical Elements:\r
  1. Identifiers: Must start with a Unicode letter, '$', or '_', followed by letters, digits, \r
     '$', or '_'. Cannot be reserved keywords (e.g. class, return, const).\r
  2. Whitespace: Spaces, tabs, and newlines separate tokens and are mostly ignored by the parser \r
     (except where Automatic Semicolon Insertion applies).\r
  3. Comments: Single-line (//) and Multi-line (/* ... */) comments ignored at runtime.\r
  4. JSDoc: Standardized block comments (/** ... */) providing TypeScript-like type checking \r
     and rich editor IntelliSense.\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- Automatic Semicolon Insertion (ASI) Rules:\r
  JavaScript automatically inserts semicolons at specific line endings during parsing when:\r
  1. The next token is an unexpected token or closing brace (}).\r
  2. The parser encounters a Restricted Production where a newline is forbidden:\r
     - return [no LineTerminator] Expression;\r
     - throw [no LineTerminator] Expression;\r
     - break [no LineTerminator] Label;\r
     - continue [no LineTerminator] Label;\r
     - yield [no LineTerminator] Expression;\r
     - Postfix ++ and -- operators.\r
- When ASI FAILS (The Leading Token Trap):\r
  If a line begins with (, [, +, -, /, or template literals, the engine does NOT insert a semicolon \r
  before it. It assumes the previous line was a function call or property lookup!\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] The Return Object Trap:\r
    return\r
    { id: 101 };\r
    → Parsed as 'return;' followed by an isolated block. Returns undefined!\r
    Fix: Place opening brace on same line: return { id: 101 };\r
[!] Leading Parenthesis TypeError:\r
    const a = 1\r
    (function() {})()\r
    → Parsed as: const a = 1(function() {})(); → Throws TypeError: 1 is not a function!\r
[!] Regex Division Ambiguity: A slash '/' can represent division or a RegExp literal. \r
    Whitespace and semicolons resolve ambiguity.\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- Leading Semicolon Defensive Pattern: When authoring standalone IIFEs in un-semicoloned \r
  codebases, prefix with a defensive semicolon: ;(function() { ... })(); to prevent collisions.\r
- JSDoc @typedef and @type Annotations: Gain complete TypeScript type-checking, code completions, \r
  and parameter safety in pure vanilla .js files without needing a TypeScript compiler build step!\r
- Numeric Separators (ES2021): Use underscores in numbers for readability: const fee = 1_000_000;.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Safe Object Return Syntax\r
// ✓ ALWAYS keep opening brace on the same line as return\r
function createStudent(name, roll) {\r
  return {\r
    name,\r
    roll,\r
    verified: true\r
  };\r
}\r
\r
Example 2: Defensive Semicolon with IIFE\r
// Leading semicolon prevents collision with previous statement\r
;(function() {\r
  const localAppSecret = "Barrackpore_Key";\r
  console.log("Safe IIFE executed");\r
})();\r
\r
Example 3: Rich JSDoc Type Annotations\r
/**\r
 * @typedef {Object} CourseConfig\r
 * @property {string} title\r
 * @property {number} price\r
 */\r
\r
/** @type {CourseConfig} */\r
const jsCourse = {\r
  title: "JavaScript Professional Masterclass",\r
  price: 4999\r
};\r
\r
Example 4: Unicode Identifiers in Modern JS\r
const ₹_price = 1500;\r
const π = Math.PI;\r
\r
Example 5: Numeric Separator Readability\r
const ONE_LAKH_RUPEES = 1_00_000;\r
const MAX_BUFFER_SIZE = 16_777_216; // 16 MB\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+----------------------+--------------------+---------------------+--------------------+\r
| Statement Structure  | Newline Following  | ASI Applied?        | Resulting Output   |\r
+----------------------+--------------------+---------------------+--------------------+\r
| return               | { object: true }   | YES (after return)  | returns undefined! |\r
| return { obj: true } | (same line)        | NO                  | returns object     |\r
| const x = 5          | (function() {})()  | NO (Treated as 5()) | TypeError: 5 is not|\r
| break                | myLabel            | YES (after break)   | breaks loop only   |\r
| throw                | new Error()        | YES (after throw)   | SyntaxError        |\r
+----------------------+--------------------+---------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: What is Automatic Semicolon Insertion (ASI)?\r
A1: ASI is a parser mechanism in JavaScript that automatically inserts virtual semicolons \r
    at certain line boundaries when omitting them would cause syntax errors.\r
\r
Q2: Why does placing a newline after 'return' return undefined?\r
A2: 'return' is a Restricted Production in ECMAScript. The parser forbids a newline after it \r
    and automatically inserts a semicolon, making it 'return;' which yields undefined.\r
\r
Q3: When does omitting semicolons cause runtime errors in JavaScript?\r
A3: When a subsequent line starts with '(', '[', '+', '-', or '/', causing the parser to treat \r
    it as a function call, array index, or operator continuing the previous line.\r
\r
Q4: What is JSDoc and why is it valuable in JavaScript development?\r
A4: JSDoc provides structured documentation comments that enable IDE IntelliSense, parameter hints, \r
    and type checking in vanilla JavaScript without TypeScript transpilation.\r
================================================================================\r
`,Re=`/**\r
 * Topic 7 Demo: JavaScript Lexical Grammar, Comments, Whitespace & ASI\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 7: LEXICAL GRAMMAR, COMMENTS & ASI");\r
console.log("==================================================");\r
\r
// ─── 1. AUTOMATIC SEMICOLON INSERTION (ASI) RETURN TRAP ──────────\r
console.log("");\r
console.log("1. The Classic ASI 'return' Statement Hazard:");\r
\r
// Broken Function: Newline immediately following 'return'\r
function calculateTuitionBroken(baseFee) {\r
  return\r
  // Unreachable code due to ASI inserting semicolon after 'return'\r
  ("Unreachable payload: " + baseFee);\r
}\r
\r
// Correct Function: Opening brace on same physical line\r
function calculateTuitionCorrect(baseFee) {\r
  return {\r
    course: "JS-PRO-101",\r
    total: baseFee * 1.18\r
  };\r
}\r
\r
console.log("Broken Return Result (ASI inserted ';' after return):", calculateTuitionBroken(5000));\r
console.log("Correct Return Result:", calculateTuitionCorrect(5000));\r
\r
// ─── 2. IIFE & ARRAY ACCESS ASI COLLISION TRAP ───────────────────\r
console.log("");\r
console.log("2. Leading Parenthesis / Bracket Collision with ASI:");\r
\r
// When a line begins with '(' or '[', ASI does NOT insert a semicolon on preceding line!\r
// It treats it as a function invocation: previousLine(arg)\r
const sampleValue = 42;\r
// In un-semicoloned code:\r
// const a = 42\r
// (function() { ... })() → Evaluates as: 42(function() { ... }) → Throws TypeError: 42 is not a function!\r
\r
function simulateParenthesisCollision() {\r
  try {\r
    const fn = 100;\r
    // Simulating: 100()\r
    return eval("const x = 50; const y = x; (function() { return 'Safe'; })();");\r
  } catch (err) {\r
    return \`Collision Caught: \${err.message}\`;\r
  }\r
}\r
\r
console.log("Parenthesis / Bracket Guard Status:", simulateParenthesisCollision());\r
\r
// ─── 3. UNICODE IDENTIFIERS & VARIABLE NAMING RULES ──────────────\r
console.log("");\r
console.log("3. Lexical Identifiers & Unicode Property Support:");\r
\r
// JavaScript permits Unicode identifiers, $ (dollar), and _ (underscore)\r
const π = Math.PI;\r
const $studentCount = 45;\r
const _labLocation = "Barrackpore Lab";\r
const বাংলা_কোর্স = "JavaScript Complete Masterclass";\r
\r
console.table([\r
  { identifier: "π", value: π, valid: "✓ Valid ECMAScript Identifier" },\r
  { identifier: "$studentCount", value: $studentCount, valid: "✓ Valid ($ allowed)" },\r
  { identifier: "_labLocation", value: _labLocation, valid: "✓ Valid (_ allowed)" },\r
  { identifier: "বাংলা_কোর্স", value: বাংলা_কোর্স, valid: "✓ Valid Unicode Identifier" }\r
]);\r
\r
// ─── 4. JSDOC DOCUMENTATION COMMENT SPECIFICATION ────────────────\r
console.log("");\r
console.log("4. Professional JSDoc Documentation Annotations:");\r
\r
/**\r
 * Calculates final student grade and lab verification certificate.\r
 * @param {string} studentName - The full name of the student.\r
 * @param {number} rawScore - Marks scored between 0 and 100.\r
 * @param {string} labCenter - The training center location.\r
 * @returns {object} Verification payload with grade and honors status.\r
 */\r
function evaluateStudentCertification(studentName, rawScore, labCenter) {\r
  const isHonors = rawScore >= 90;\r
  return {\r
    candidate: studentName,\r
    center: labCenter,\r
    score: rawScore,\r
    grade: rawScore >= 80 ? "A+" : "A",\r
    honors: isHonors ? "🌟 DISTINCTION HONORS" : "STANDARD PASS",\r
    issuedBy: "Coder & AccoTax (Sukanta Hui)"\r
  };\r
}\r
\r
const report = evaluateStudentCertification("Swadeep", 96, "Barrackpore Lab");\r
console.log("Generated Certified Report:");\r
console.table([report]);\r
\r
// ─── 5. GRAMMAR TOKENIZER & RESERVED KEYWORDS MATRIX ──────────────\r
console.log("");\r
console.log("5. ECMAScript Reserved Keyword Classification Matrix:");\r
\r
const keywordRegistry = [\r
  { keyword: "let, const, var", category: "Variable Declarations", contextAllowed: "Strict & Sloppy" },\r
  { keyword: "await, yield", category: "Async / Generator Flow", contextAllowed: "Contextual Keywords" },\r
  { keyword: "implements, interface, package", category: "Strict Mode Future Reserved", contextAllowed: "Disallowed in Strict Mode" },\r
  { keyword: "class, extends, super", category: "Object-Oriented Syntax", contextAllowed: "Strict & Sloppy" }\r
];\r
\r
console.table(keywordRegistry);\r
\r
console.log("");\r
console.log("✓ All 5 Topic 7 practical examples executed successfully.");\r
`;function Pe(){const r=m.useRef([]);m.useEffect(()=>{const o=new IntersectionObserver(a=>{a.forEach(c=>{c.isIntersecting&&c.target.classList.add("is-visible")})},{threshold:.08});return r.current.forEach(a=>{a&&o.observe(a)}),()=>o.disconnect()},[]);const n=o=>{o&&!r.current.includes(o)&&r.current.push(o)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 7"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"JavaScript Lexical Grammar, Comments, Whitespace & ASI (Automatic Semicolon Insertion)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Deconstruct JavaScript tokenization mechanics, Automatic Semicolon Insertion (ASI) restricted productions, professional JSDoc type annotations, and numeric separator literals."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & Lexical Rules"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Before JavaScript can execute, its engine scans raw source text during ",e.jsx("strong",{className:"text-amber-300",children:"Lexical Analysis (Tokenization)"}),", decomposing characters into tokens: keywords, identifiers, numbers, string literals, and punctuators."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["One of the most critical aspects of JavaScript grammar is ",e.jsx("strong",{className:"text-sky-300",children:"Automatic Semicolon Insertion (ASI)"}),". While ASI permits omitting semicolons in many scenarios, ECMAScript defines strict ",e.jsx("em",{children:'"Restricted Productions"'})," (around keywords like ",e.jsx("code",{children:"return"}),", ",e.jsx("code",{children:"throw"}),", ",e.jsx("code",{children:"break"}),", and ",e.jsx("code",{children:"continue"}),") where newlines trigger automatic semicolon injection, frequently leading to confusing bugs like functions returning ",e.jsx("code",{children:"undefined"}),"."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Ichapur Lab):"})]}),e.jsxs("p",{children:["Student ",e.jsx("strong",{children:"Abhronila"})," wrote a helper function with ",e.jsx("code",{children:"return"})," on line 1 and an object literal ",e.jsx("code",{children:"{ user: 'Abhronila' }"})," starting on line 2. The function returned ",e.jsx("code",{children:"undefined"})," instead of the object! Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," explained how ASI inserted an invisible semicolon after ",e.jsx("code",{children:"return;"}),", treating the next lines as an unreachable code block. Moving the opening brace ",e.jsx("code",{children:"{"})," to the same line as ",e.jsx("code",{children:"return"})," solved the issue instantly."]})]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Automatic Semicolon Insertion (ASI) Token Hazard"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 260",className:"w-full h-auto",role:"img","aria-label":"Automatic Semicolon Insertion Mechanics",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"asiGrad1",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#047857",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"asiGrad2",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f43f5e",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#881337",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"260",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"ASI Parser Behavior: Broken Multiline Return vs Correct Inline Syntax"}),e.jsxs("g",{transform:"translate(30, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#f43f5e",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#fb7185",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"❌ Hazard: Newline after return (Restricted Production)"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"38",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"58",fill:"#fca5a5",fontSize:"11",children:"return // [ASI inserts ';' automatically!]"}),e.jsx("text",{x:"30",y:"72",fill:"#f43f5e",fontSize:"9",children:"Parsed as: return;"}),e.jsx("rect",{x:"20",y:"88",width:"330",height:"75",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"108",fill:"#fca5a5",fontSize:"11",children:'{ name: "Abhronila" };'}),e.jsx("text",{x:"30",y:"128",fill:"#f43f5e",fontSize:"10",fontWeight:"bold",children:"Result: Returns undefined!"}),e.jsx("text",{x:"30",y:"146",fill:"#94a3b8",fontSize:"9",children:"Object block becomes dead unreachable code"})]}),e.jsxs("g",{transform:"translate(450, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"✓ Safe: Opening Brace on Same Line"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"38",rx:"6",fill:"#0f172a",stroke:"#059669"}),e.jsx("text",{x:"30",y:"58",fill:"#6ee7b7",fontSize:"11",children:"return { // Brace stops ASI insertion"}),e.jsx("text",{x:"30",y:"72",fill:"#34d399",fontSize:"9",children:"Parser recognizes object literal start"}),e.jsx("rect",{x:"20",y:"88",width:"330",height:"75",rx:"6",fill:"url(#asiGrad1)",stroke:"#047857"}),e.jsx("text",{x:"30",y:"108",fill:"#ecfdf5",fontSize:"11",children:'  name: "Abhronila" };'}),e.jsx("text",{x:"30",y:"128",fill:"#ecfdf5",fontSize:"10",fontWeight:"bold",children:'Result: Returns { name: "Abhronila" }'}),e.jsx("text",{x:"30",y:"146",fill:"#d1fae5",fontSize:"9",children:"100% Deterministic execution across all engines"})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.8: Automatic Semicolon Insertion (ASI) parser resolution in restricted productions."})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," ECMAScript Lexical Grammar & Identifier Rules"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-6",children:"The ECMAScript lexical grammar governs token definitions, restricted productions, and valid character sets."}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Grammar Category"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Specification Rule"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Valid Example"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Invalid Example"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-amber-400 font-bold",children:"Identifiers"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Unicode letter, $, or _ followed by digits/letters"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"$student, _count, বাংলা"}),e.jsx("td",{className:"p-3 text-rose-400",children:"1stStudent, let, #id"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"Numeric Separators"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Underscore between digits for readability"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"1_000_000, 0xFF_00"}),e.jsx("td",{className:"p-3 text-rose-400",children:"100_, _100, 10__00"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-purple-400 font-bold",children:"Restricted ASI"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"No newline permitted after return, throw, break"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"return { id: 1 };"}),e.jsx("td",{className:"p-3 text-rose-400",children:"return { id: 1 };"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"JSDoc Types"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Block annotations for IDE type checking"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"/** @type {string} */"}),e.jsx("td",{className:"p-3 text-slate-400",children:"// type string"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Lexical Grammar Pitfalls"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"Leading Bracket / Parenthesis Collision:"})," If a line starts with ",e.jsx("code",{children:"("})," or ",e.jsx("code",{children:"["})," and the previous line has no semicolon, JavaScript treats it as a function invocation on the previous line."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Zero-Width Invisible Characters:"})," Copying code from websites can copy invisible zero-width Unicode characters (",e.jsx("code",{children:"​"}),"), causing mysterious ",e.jsx("code",{children:"SyntaxError"})," crashes."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Nested Multi-line Comments:"})," Placing ",e.jsx("code",{children:"/* ... /* nested */ ... */"})," is illegal because the first ",e.jsx("code",{children:"*/"})," terminates the entire comment block."]})]})]})]})}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(D,{initialCode:Re,title:"JavascriptLexicalGrammarCommentsWhitespaceAsiAutomaticSemicolonInsertionDemo.js"})})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Unsemicoloned IIFE Concatenation"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Omitting semicolons before an IIFE causes the engine to invoke the preceding statement as a function."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: Crashes with TypeError: 42 is not a function
const x = 42
(function() { /* ... */ })()`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: Defensive Semicolon & Prettier"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Use explicit semicolons or prepend a defensive ",e.jsx("code",{children:";"})," before standalone IIFEs and array expressions."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: Defensive semicolon prevents collisions
const x = 42;
;(function() { /* ... */ })();`})]})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"JSDoc @typedef for TypeScript-Grade Safety in Vanilla JS"})]})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:["You can get 100% of TypeScript's auto-completion, parameter hints, and compile-time type safety in pure vanilla JavaScript files using JSDoc ",e.jsx("code",{children:"@typedef"})," without configuring TypeScript or a build step!"]}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Type contracts in Vanilla JS via JSDoc
/**
 * @typedef {Object} StudentRecord
 * @property {string} name - Candidate full name
 * @property {number} roll - Numeric roll identifier
 * @property {boolean} isEnrolled - Active enrollment status
 */

/** @type {StudentRecord} */
const record = { name: "Swadeep", roll: 101, isEnrolled: true };`})})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:["Why does JavaScript forbid placing a newline between the postfix increment operator ",e.jsx("code",{children:"++"})," and its target identifier (e.g. ",e.jsx("code",{children:"x ++"}),"), while allowing a newline before prefix ",e.jsx("code",{children:"++ x"}),"?"]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:["💡 Hint: Postfix ",e.jsx("code",{children:"++"})," is an ECMAScript Restricted Production. A newline forces ASI to insert a semicolon after ",e.jsx("code",{children:"x;"}),", leaving orphaned ",e.jsx("code",{children:"++"})," as an illegal syntax error!"]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(O,{title:"Frequently Asked Questions · Lexical Grammar, Comments, Whitespace & ASI",subtitle:"Explore 25+ comprehensive questions on ASI, tokenization, JSDoc annotations, and numeric separators",questions:Me})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(R,{content:Oe,title:"JavaScript Master Note · Lexical Grammar, Comments, Whitespace & ASI",downloadFileName:"001_001_getting-started-with-javascript-topic7-note.txt"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(P,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I have seen countess bugs caused by ASI assumptions. Write unambiguous code, use Prettier with semicolons enabled, and document your interfaces with JSDoc. Clean code is professional code."})})]})]})}const vt=Object.freeze(Object.defineProperty({__proto__:null,default:Pe},Symbol.toStringTag,{value:"Module"})),De=`/**
 * JS001: Runtime Environment & Host Detection
 * Module: 001_001_getting-started-with-javascript (Topic 0)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

function detectJavaScriptRuntime() {
  const isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined";
  const isNode = typeof process !== "undefined" && process.versions && process.versions.node;
  const isDeno = typeof Deno !== "undefined";
  const isBun = typeof Bun !== "undefined";
  const isWebWorker = typeof importScripts === "function" && typeof WorkerGlobalScope !== "undefined";

  let environment = "Unknown Runtime";
  let engine = "Unknown Engine";
  let globalObjectName = "globalThis";

  if (isBun) {
    environment = "Bun Runtime";
    engine = "JavaScriptCore";
    globalObjectName = "globalThis / Bun";
  } else if (isDeno) {
    environment = "Deno Secure Runtime";
    engine = "V8";
    globalObjectName = "globalThis / Deno";
  } else if (isNode) {
    environment = \`Node.js (v\${process.versions.node})\`;
    engine = "V8 (Google)";
    globalObjectName = "global / globalThis";
  } else if (isBrowser) {
    environment = "Web Browser Window Context";
    engine = navigator.userAgent.includes("Chrome") ? "V8 (Blink)" : 
             navigator.userAgent.includes("Firefox") ? "SpiderMonkey (Gecko)" : 
             navigator.userAgent.includes("Safari") ? "JavaScriptCore (WebKit)" : "Browser Engine";
    globalObjectName = "window / globalThis";
  } else if (isWebWorker) {
    environment = "Dedicated Web Worker Thread";
    globalObjectName = "self / globalThis";
  }

  return {
    environment,
    engine,
    globalObjectName,
    hasDOM: typeof document !== "undefined",
    hasFileSystem: isNode || isDeno || isBun
  };
}

const runtimeInfo = detectJavaScriptRuntime();
console.log("🚀 Host Runtime Analysis:");
console.table([runtimeInfo]);
`,Le=`/**
 * JS002: Universal Global Context with globalThis (ES2020)
 * Module: 001_001_getting-started-with-javascript (Topic 0)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

// Universal Global Config Registry
const UniversalConfigStore = {
  set(key, value) {
    // globalThis is universally supported in modern browsers, Node.js, Deno, Bun
    if (!globalThis.__APP_STORE__) {
      globalThis.__APP_STORE__ = {};
    }
    globalThis.__APP_STORE__[key] = value;
  },

  get(key) {
    return globalThis.__APP_STORE__ ? globalThis.__APP_STORE__[key] : undefined;
  },

  listAll() {
    return globalThis.__APP_STORE__ || {};
  }
};

// Test cross-platform global registration
UniversalConfigStore.set("institute", "Coder & AccoTax");
UniversalConfigStore.set("center", "Barrackpore Lab");
UniversalConfigStore.set("course", "JS-PRO-101: Modern JavaScript Mastery");
UniversalConfigStore.set("version", "2026.1.0");

console.log("Retrieved Config Key 'institute':", UniversalConfigStore.get("institute"));
console.log("Retrieved Config Key 'center':", UniversalConfigStore.get("center"));
console.log("Full Global Store on globalThis:", UniversalConfigStore.listAll());
`,_e=`/**
 * JS003: V8 Memory Layout: Call Stack vs Heap References
 * Module: 001_001_getting-started-with-javascript (Topic 0)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

// 1. Primitive stored on Call Stack by VALUE
let originalScore = 95;
let copiedScore = originalScore;
copiedScore = 100; // Modifying copy leaves original intact

console.log("=== 1. Primitive Call Stack Value Copying ===");
console.log("originalScore (unchanged):", originalScore); // 95
console.log("copiedScore (updated):", copiedScore);       // 100

// 2. Object stored in Memory Heap by REFERENCE (Pointer Address)
const originalStudent = {
  id: 101,
  name: "Swadeep",
  skills: ["HTML5", "CSS3"]
};

const studentReference = originalStudent; // Copies pointer address, NOT object data

// Mutating via reference alias
studentReference.skills.push("JavaScript ES2026");
studentReference.name = "Swadeep Mukherjee";

console.log("\\n=== 2. Memory Heap Object Reference Mutation ===");
console.log("originalStudent.name:", originalStudent.name);     // 'Swadeep Mukherjee'
console.log("originalStudent.skills:", originalStudent.skills); // ['HTML5', 'CSS3', 'JavaScript ES2026']
console.log("Pointers point to exact same memory cell:", originalStudent === studentReference); // true
`,Je=`/**
 * JS004: Role of JavaScript: Dynamic DOM Content Generation
 * Module: 001_001_getting-started-with-javascript (Topic 1)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

function createStudentBadge(student) {
  const timestamp = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  const badgeHTML = \`
    <div class="student-card" data-student-id="\${student.id}">
      <span class="status-indicator active">● Enrolled</span>
      <h3 class="student-name">\${student.name}</h3>
      <p class="course-badge">\${student.course}</p>
      <span class="enrollment-date">Joined: \${timestamp}</span>
    </div>
  \`.trim();

  // If running in browser DOM
  if (typeof document !== "undefined" && document.body) {
    const container = document.createElement("div");
    container.innerHTML = badgeHTML;
    document.body.appendChild(container.firstElementChild);
    console.log(\`Mounted DOM badge for student: \${student.name}\`);
  }

  return badgeHTML;
}

const swadeepBadge = createStudentBadge({
  id: 101,
  name: "Swadeep",
  course: "JS Foundations & Syntax Mastery"
});

console.log("Generated Dynamic HTML Markup:");
console.log(swadeepBadge);
`,Be=`/**
 * JS005: Three Web Pillars: Coordinating Structure, Style & Behavior
 * Module: 001_001_getting-started-with-javascript (Topic 2)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

// Theme Controller demonstrating Separation of Concerns:
// HTML holds the DOM structure
// CSS classes define styles (.theme-dark, .theme-light)
// JavaScript manages state transitions & class toggling
const ThemeController = {
  currentTheme: "light",

  themes: {
    light: { background: "#ffffff", color: "#0f172a", className: "theme-light" },
    dark: { background: "#0f172a", color: "#f8fafc", className: "theme-dark" }
  },

  toggle() {
    this.currentTheme = this.currentTheme === "light" ? "dark" : "light";
    const activeConfig = this.themes[this.currentTheme];

    // In a browser runtime, toggle classes on documentElement
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.classList.remove("theme-light", "theme-dark");
      document.documentElement.classList.add(activeConfig.className);
    }

    return {
      activeTheme: this.currentTheme,
      appliedClass: activeConfig.className,
      computedStyles: {
        backgroundColor: activeConfig.background,
        textColor: activeConfig.color
      }
    };
  }
};

console.log("Initial State:", ThemeController.currentTheme);
console.log("Toggle 1:", ThemeController.toggle());
console.log("Toggle 2:", ThemeController.toggle());
`,Fe=`/**
 * JS006: Local Server vs File Protocol (http:// vs file://) Verifier
 * Module: 001_001_getting-started-with-javascript (Topic 3)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

function verifyDevelopmentServer() {
  const isBrowser = typeof window !== "undefined" && typeof window.location !== "undefined";

  if (!isBrowser) {
    return {
      status: "NODE_CLI",
      protocol: "N/A",
      message: "Running in non-browser Node.js runtime. HTTP server check not applicable."
    };
  }

  const protocol = window.location.protocol;
  const hostname = window.location.hostname;
  const port = window.location.port;

  const isLocalServer = protocol.startsWith("http") && (hostname === "localhost" || hostname === "127.0.0.1" || hostname.startsWith("192.168."));
  const isFileProtocol = protocol === "file:";

  return {
    protocol,
    hostname,
    port: port || "Default (80/443)",
    isLiveServer: isLocalServer,
    corsAndModulesSupported: !isFileProtocol,
    recommendation: isFileProtocol 
      ? "⚠️ WARNING: You opened this file directly via file://. ES Modules, Web Workers, and Fetch API will be blocked by browser CORS policy. Please use VS Code Live Server (http://127.0.0.1:5500)."
      : "✅ SUCCESS: Running through HTTP development server. Full ES2026 modules and APIs enabled."
  };
}

console.log("Development Environment Check:");
console.table([verifyDevelopmentServer()]);
`,We=`/**\r
 * JS007: Script Placement: Synchronous Parser Blocking vs Bottom Placement\r
 * Module: 001_001_getting-started-with-javascript (Topic 4)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
// Simulated DOM tree representation\r
const mockDOM = {\r
  elements: {},\r
  register(tag, id, content) {\r
    this.elements[id] = { tag, id, content };\r
  },\r
  getElementById(id) {\r
    return this.elements[id] || null;\r
  }\r
};\r
\r
console.log("=== Scenario 1: Inline Synchronous Script in <head> ===");\r
// HTML parser is at line 4 (<head>); #app element at line 25 has NOT been parsed yet\r
let targetElementHead = mockDOM.getElementById("app");\r
console.log("Querying document.getElementById('app') in <head>:", targetElementHead); // null\r
console.log("Attempting targetElementHead.textContent = 'Welcome' → Throws: TypeError: Cannot set properties of null!\\n");\r
\r
console.log("=== Scenario 2: Script Placed Before </body> Tag ===");\r
// HTML parser parses <div id="app">...</div> before encountering <script> at bottom of <body>\r
mockDOM.register("div", "app", "Welcome to Coder & AccoTax");\r
let targetElementBottom = mockDOM.getElementById("app");\r
console.log("Querying document.getElementById('app') before </body>:", targetElementBottom);\r
console.log("Successfully updated DOM content to:", targetElementBottom.content);\r
`,ze=`/**\r
 * JS008: Modern Script Loading: Defer vs Async Attribute Lifecycle\r
 * Module: 001_001_getting-started-with-javascript (Topic 4)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
const timeline = [];\r
\r
function recordTimelineEvent(phase, description) {\r
  timeline.push({\r
    order: timeline.length + 1,\r
    phase,\r
    description\r
  });\r
}\r
\r
// Model the browser parsing and execution pipeline\r
recordTimelineEvent("HTML Parsing", "Browser HTML Tokenizer begins parsing document from top to bottom.");\r
recordTimelineEvent("Async Download", "<script async src='analytics.js'> encountered → Downloads in parallel in background.");\r
recordTimelineEvent("Defer Download", "<script defer src='app.js'> encountered → Downloads in parallel in background.");\r
recordTimelineEvent("Async Execution", "analytics.js finishes downloading → Parser pauses, analytics.js executes immediately!");\r
recordTimelineEvent("HTML Complete", "HTML Tokenizer reaches </html> → DOM Tree construction finished.");\r
recordTimelineEvent("Defer Execution", "app.js executes with guaranteed access to the fully constructed DOM Tree in FIFO order.");\r
recordTimelineEvent("DOMContentLoaded", "Browser fires 'DOMContentLoaded' event → UI is interactive.");\r
\r
console.log("🌐 Browser Script Execution Lifecycle:");\r
console.table(timeline);\r
`,He=`/**
 * JS009: Formatted Console Logging with Format Specifiers (%s, %d, %o)
 * Module: 001_001_getting-started-with-javascript (Topic 5)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

function generateStudentDiagnostic(studentName, rollNumber, marksObtained, metadata) {
  // %s = String substitution
  // %d / %i = Integer substitution
  // %f = Floating-point number substitution
  // %o = JavaScript Object tree inspection
  console.log(
    "Student [%s] | Roll: %d | Score: %f/100 | Metadata: %o",
    studentName,
    rollNumber,
    marksObtained,
    metadata
  );
}

console.log("=== Formatted Console Diagnostics with Specifiers ===");

generateStudentDiagnostic("Swadeep Mukherjee", 101, 98.75, {
  batch: "Weekend Pro",
  center: "Barrackpore",
  mentor: "Sukanta Hui"
});

generateStudentDiagnostic("Tuhina Paul", 102, 94.20, {
  batch: "Weekend Pro",
  center: "Naihati",
  mentor: "Sukanta Hui"
});
`,Ue=`/**
 * JS010: Tabular Visualization with console.table() & Column Filtering
 * Module: 001_001_getting-started-with-javascript (Topic 5)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

const courseEnrollments = [
  { studentId: 101, name: "Swadeep", course: "JS Foundations", feePaid: 5000, score: 98, status: "Active" },
  { studentId: 102, name: "Tuhina", course: "JS Foundations", feePaid: 5000, score: 95, status: "Active" },
  { studentId: 103, name: "Debangshu", course: "JS Foundations", feePaid: 4500, score: 88, status: "Active" },
  { studentId: 104, name: "Abhronila", course: "JS Foundations", feePaid: 5000, score: 99, status: "Active" }
];

console.log("=== 1. Full Dataset Tabular Output ===");
console.table(courseEnrollments);

console.log("\\n=== 2. Column-Filtered Tabular Output (name, score, status) ===");
console.table(courseEnrollments, ["name", "score", "status"]);
`,Ge=`/**
 * JS011: Hierarchical Diagnostic Logging with console.group()
 * Module: 001_001_getting-started-with-javascript (Topic 5)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

function simulateUserAuthentication(username) {
  console.group(\`🔐 Authentication Pipeline: [\${username}]\`);

  console.group("Step 1: Credential Verification");
  console.info("Checking user record in local auth cache...");
  console.log("Credentials match stored bcrypt hash.");
  console.groupEnd();

  console.group("Step 2: Session & Permissions Initialization");
  console.log("Granting Role: 'STUDENT_LEVEL_1'");
  console.log("Assigned Workspaces: ['001_001_getting-started', '001_002_syntax']");
  console.groupEnd();

  console.groupCollapsed("Step 3: Background Telemetry (Expandable)");
  console.log("User-Agent logged.");
  console.log("Session token signed: eyJhbGciOiJIUzI1NiJ9...");
  console.groupEnd();

  console.log("✅ User successfully logged in. Workspaces ready!");
  console.groupEnd(); // Closes main authentication group
}

simulateUserAuthentication("swadeep_coder");
`,qe=`/**
 * JS012: Micro-Benchmarking with console.time() and console.timeEnd()
 * Module: 001_001_getting-started-with-javascript (Topic 5)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

const ITERATIONS = 100_000;

console.log(\`⏱️ Benchmarking \${ITERATIONS.toLocaleString()} String Operations:\`);

// Method 1: String Concatenation (+)
console.time("string-concatenation-plus");
let strConcat = "";
for (let i = 0; i < ITERATIONS; i++) {
  strConcat += "a";
}
console.timeEnd("string-concatenation-plus");

// Method 2: Array Push & Join
console.time("array-push-and-join");
const strArray = [];
for (let i = 0; i < ITERATIONS; i++) {
  strArray.push("a");
}
const strResult = strArray.join("");
console.timeEnd("array-push-and-join");

console.log(\`Verified output lengths: \${strConcat.length} === \${strResult.length}\`);
`,Ve=`/**
 * JS013: Function Invocation Tracking with console.count()
 * Module: 001_001_getting-started-with-javascript (Topic 5)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

function handleUserAction(actionType) {
  // Automatically increments and logs an internal counter per label
  console.count(\`Action: \${actionType}\`);
}

console.log("=== Tracking User Event Invocations ===");
handleUserAction("login_click");
handleUserAction("login_click");
handleUserAction("view_lesson_topic");
handleUserAction("login_click");
handleUserAction("view_lesson_topic");

console.log("\\n=== Resetting login_click counter ===");
console.countReset("Action: login_click");
handleUserAction("login_click");
`,$e=`/**
 * JS014: Execution Stack Trace Inspection with console.trace()
 * Module: 001_001_getting-started-with-javascript (Topic 5)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

function sanitizeDiscount(rate) {
  if (rate > 0.5) {
    console.warn("⚠️ High discount detected (> 50%). Tracing call stack origin:");
    console.trace("HighDiscountInvestigation");
  }
  return Math.min(rate, 0.5);
}

function calculateItemPrice(item) {
  const finalDiscount = sanitizeDiscount(item.discount);
  return item.price * (1 - finalDiscount);
}

function processCheckoutCart(cart) {
  return cart.map(item => ({
    name: item.name,
    total: calculateItemPrice(item)
  }));
}

const sampleCart = [
  { name: "JavaScript Master Handbook", price: 1000, discount: 0.1 },
  { name: "VIP Mentorship Pass", price: 5000, discount: 0.75 } // Triggers trace
];

console.log("Cart Processed:", processCheckoutCart(sampleCart));
`,Ke=`/**\r
 * JS015: Strict Mode: Accidental Global Variable Leak Prevention\r
 * Module: 001_001_getting-started-with-javascript (Topic 6)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
function runSafeModule() {\r
  "use strict"; // Prevents silent bugs and global variable pollution\r
\r
  console.log("🔒 Enforcing 'use strict' inside function scope...");\r
\r
  try {\r
    // Attempt to assign to undeclared identifier without let/const/var:\r
    unintentionalGlobal = "This will fail immediately in strict mode!";\r
  } catch (err) {\r
    console.log(\`🛡️ Caught Expected Error: [\${err.name}] → \${err.message}\`);\r
    console.log("✅ Verified: Global scope remained completely clean and unpolluted.");\r
  }\r
}\r
\r
runSafeModule();\r
`,Qe=`/**
 * JS016: Strict Mode: 'this' Keyword Coercion Defense
 * Module: 001_001_getting-started-with-javascript (Topic 6)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

// Function 1: Non-strict mode (sloppy mode)
function getSloppyThis() {
  return this; // Coerced to global window (in browser) or global (in Node)
}

// Function 2: Strict mode
function getStrictThis() {
  "use strict";
  return this; // Preserved as undefined when invoked without an explicit receiver
}

console.log("=== 'this' Keyword Binding Comparison ===");

const sloppyResult = getSloppyThis();
const isSloppyGlobal = typeof window !== "undefined" ? sloppyResult === window : typeof global !== "undefined" && sloppyResult === global;
console.log("Sloppy Mode 'this' bound to global:", isSloppyGlobal); // true

const strictResult = getStrictThis();
console.log("Strict Mode 'this' value:", strictResult);             // undefined
console.log("Strict Mode protects against accidental global mutation:", strictResult === undefined); // true
`,Ye=`/**\r
 * JS017: Strict Mode: Read-Only Property Mutation Defense\r
 * Module: 001_001_getting-started-with-javascript (Topic 6)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
function enforceImmutableConfig() {\r
  "use strict";\r
\r
  // Enterprise immutable settings object\r
  const systemConfig = Object.freeze({\r
    appName: "CoderAccoTaxLMS",\r
    taxRate: 0.18,\r
    maxLoginAttempts: 5\r
  });\r
\r
  console.log("Original Frozen Config:", systemConfig);\r
\r
  try {\r
    // In non-strict mode, this silent write fails with NO error.\r
    // In strict mode, the V8 engine immediately raises a TypeError!\r
    systemConfig.taxRate = 0.25;\r
  } catch (err) {\r
    console.log(\`🛡️ Caught Expected Error: [\${err.name}] → \${err.message}\`);\r
    console.log("✅ Verified: Frozen property remained strictly 0.18:", systemConfig.taxRate);\r
  }\r
}\r
\r
enforceImmutableConfig();\r
`,Xe=`/**
 * JS018: Lexical Grammar: Comment Taxonomy & JSDoc Standards
 * Module: 001_001_getting-started-with-javascript (Topic 7)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

// 1. Single-line comment: Minimum passing score constant
const MIN_PASSING_PERCENTAGE = 40.0;

/*
 * 2. Multi-line comment block:
 * This calculation engine grades student exam submissions
 * and computes honors eligibility according to institute standards.
 */

/**
 * 3. JSDoc Standard Specification:
 * Evaluates student percentage and assigns letter grade.
 * 
 * @param {string} studentName - Full name of the candidate.
 * @param {number} marksObtained - Total marks scored (0 <= marks <= totalMarks).
 * @param {number} totalMarks - Maximum possible examination marks.
 * @returns {object} Detailed assessment result report.
 * @throws {RangeError} Throws if marksObtained exceeds totalMarks.
 * 
 * @author Sukanta Hui <mentor@coderaccotax.com>
 * @example
 * const report = evaluateStudentGrade("Swadeep", 95, 100);
 */
function evaluateStudentGrade(studentName, marksObtained, totalMarks = 100) {
  if (marksObtained < 0 || marksObtained > totalMarks) {
    throw new RangeError(\`Marks obtained (\${marksObtained}) exceeds max marks (\${totalMarks}).\`);
  }

  const percentage = (marksObtained / totalMarks) * 100;
  const grade = percentage >= 90 ? "A+" :
                percentage >= 80 ? "A"  :
                percentage >= 70 ? "B"  :
                percentage >= 60 ? "C"  :
                percentage >= 40 ? "D"  : "F (Needs Revision)";

  return {
    student: studentName,
    percentage: \`\${percentage.toFixed(1)}%\`,
    grade,
    isPassed: percentage >= MIN_PASSING_PERCENTAGE
  };
}

console.log("Evaluation Result 1:", evaluateStudentGrade("Swadeep", 95, 100));
console.log("Evaluation Result 2:", evaluateStudentGrade("Debangshu", 82, 100));
`,Ze=`/**
 * JS019: Automatic Semicolon Insertion (ASI): The Restricted return Trap
 * Module: 001_001_getting-started-with-javascript (Topic 7)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

// Function 1: Buggy return due to ASI newline insertion rule
function getStudentScoreBroken() {
  return // <-- ASI automatically inserts a semicolon here: 'return;'
  {
    student: "Swadeep",
    score: 98,
    status: "Passed"
  };
}

// Function 2: Correct formatting with opening brace on same line
function getStudentScoreCorrect() {
  return {
    student: "Swadeep",
    score: 98,
    status: "Passed"
  };
}

// Function 3: Defensive parenthesized multiline return (Common in React JSX)
function getStudentScoreParenthesized() {
  return (
    {
      student: "Swadeep",
      score: 98,
      status: "Passed"
    }
  );
}

console.log("=== Automatic Semicolon Insertion (ASI) Return Comparison ===");
console.log("Broken Return Result (ASI returned undefined):", getStudentScoreBroken());           // undefined
console.log("Correct Same-Line Return Result:", getStudentScoreCorrect());                       // Object { student: 'Swadeep', ... }
console.log("Parenthesized Multiline Return Result:", getStudentScoreParenthesized());           // Object { student: 'Swadeep', ... }
`,et=`/**
 * JS020: Automatic Semicolon Insertion (ASI): Leading Parenthesis & Bracket Pitfalls
 * Module: 001_001_getting-started-with-javascript (Topic 7)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== Leading Parenthesis Pitfall in Semicolon-Free Code ===");

// 1. Buggy Scenario: Missing semicolon before IIFE
// Without semicolon, JS sees: \`const user = "Swadeep"(function() { ... })()\`
try {
  const user = "Swadeep"
  ;(function() {
    console.log("✅ Defensive leading semicolon prevented: 'TypeError: 'Swadeep' is not a function'");
  })()
} catch (err) {
  console.error("Error occurred:", err.message);
}

// 2. Defensive Semicolon Standard before Array Destructuring / Access
const a = 1;
const b = 2;

// Defensive leading semicolon ensures parser does not evaluate \`b[1, 2]\`
;[a, b].forEach(val => console.log("Array value:", val));

console.log("✓ All 20 Module 001_001 exercises executed and verified successfully.");
`,tt=(r="")=>r?r.split(`
`).length>1||r.includes("function")||r.includes("const ")||r.includes("let ")||r.includes("var ")||r.includes("document.")||r.includes("addEventListener")||r.includes("console.log")||r.includes("=>")||r.includes("class ")||r.includes("import "):!1;function q({text:r,accentColor:n="amber"}){if(!r)return null;const o=r.split(/\n\n+/),a=c=>{const p=[],h=/(\*\*.*?\*\*|`.*?`)/g;let i=0,l;for(;(l=h.exec(c))!==null;){l.index>i&&p.push(c.substring(i,l.index));const d=l[0];d.startsWith("**")&&d.endsWith("**")?p.push(e.jsx("strong",{className:"font-bold text-sky-200",children:d.slice(2,-2)},l.index)):d.startsWith("`")&&d.endsWith("`")&&p.push(e.jsx("code",{className:"rounded bg-slate-900 border border-slate-700/80 px-1.5 py-0.5 font-mono text-[11px] text-amber-300",children:d.slice(1,-1)},l.index)),i=h.lastIndex}return i<c.length&&p.push(c.substring(i)),p.length>0?p:c};return e.jsx("div",{className:"space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed",children:o.map((c,p)=>{const h=c.split(`
`);return e.jsx("div",{className:"space-y-1.5",children:h.map((i,l)=>{const d=i.trim();if(!d)return null;const f=/^\d+\.\s+\*\*(.*?)\*\*:?/.test(d)||/^\*\*(.*?)\*\*:?/.test(d),x=/^[-•*]\s+/.test(d);return f?e.jsxs("div",{className:"font-semibold text-amber-300 flex items-start gap-2 pt-1.5",children:[e.jsx("span",{className:"text-amber-400",children:"⚡"}),e.jsx("span",{children:a(d)})]},l):x?e.jsxs("div",{className:"flex items-start gap-2.5 pl-4 py-0.5",children:[e.jsx("span",{className:"text-sky-400 mt-1 flex-shrink-0 text-xs",children:"◆"}),e.jsx("span",{className:"text-slate-300",children:a(d.replace(/^[-•*]\s+/,""))})]},l):e.jsx("p",{className:"text-slate-300",children:a(d)},l)})},p)})})}function nt({data:r}){if(!r||!r.projects)return null;const{projectCategory:n="JavaScript Practical Projects",subject:o="Web Development (JavaScript)",board:a="General / Industrial Standards",class:c="Core Foundations",tools:p=["Browser Console","VS Code","Node.js"],institute:h={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},projects:i=[]}=r,l=`js_projects_${n.replace(/[^a-zA-Z0-9]/g,"_").toLowerCase()}`,[d,f]=m.useState(""),[x,S]=m.useState("all"),[b,T]=m.useState(!1),[L,$]=m.useState(!1),[K,k]=m.useState({}),[w,C]=m.useState({}),[j,N]=m.useState({}),[_,J]=m.useState({});m.useEffect(()=>{try{const t=localStorage.getItem(`${l}_completed`);t&&C(JSON.parse(t));const s=localStorage.getItem(`${l}_bookmarks`);s&&N(JSON.parse(s))}catch(t){console.warn("Could not load local storage progress:",t)}},[l]);const Q=t=>{C(s=>{const u={...s,[t]:!s[t]};try{localStorage.setItem(`${l}_completed`,JSON.stringify(u))}catch{}return u})},Y=t=>{N(s=>{const u={...s,[t]:!s[t]};try{localStorage.setItem(`${l}_bookmarks`,JSON.stringify(u))}catch{}return u})},X=t=>{k(s=>({...s,[t]:!s[t]}))},Z=()=>{const t={};i.forEach(s=>{t[s.projectId]=!0}),k(t)},ee=()=>{k({})},te=()=>{if(window.confirm("Are you sure you want to reset your practice completion progress for this module?")){C({}),N({});try{localStorage.removeItem(`${l}_completed`),localStorage.removeItem(`${l}_bookmarks`)}catch{}}},B=(t,s)=>{navigator.clipboard.writeText(t),J(u=>({...u,[s]:!0})),setTimeout(()=>{J(u=>({...u,[s]:!1}))},1500)},E=m.useMemo(()=>i.filter(t=>{const s=d.toLowerCase().trim(),u=!s||t.title.toLowerCase().includes(s)||t.projectId.toLowerCase().includes(s)||t.description.toLowerCase().includes(s)||t.learningOutcome&&t.learningOutcome.toLowerCase().includes(s)||t.logicExplanation&&t.logicExplanation.toLowerCase().includes(s),g=x==="all"||t.difficulty&&t.difficulty.toLowerCase()===x.toLowerCase(),y=!b||!!j[t.projectId],re=!L||!!w[t.projectId];return u&&g&&y&&re}),[i,d,x,b,L,j,w]),A=i.length,I=Object.values(w).filter(Boolean).length,F=A>0?Math.round(I/A*100):0,ne=Object.values(j).filter(Boolean).length,v=m.useMemo(()=>{const t={all:i.length,beginner:0,intermediate:0,advanced:0};return i.forEach(s=>{const u=(s.difficulty||"beginner").toLowerCase();t[u]!==void 0&&t[u]++}),t},[i]);return e.jsxs("div",{className:"space-y-8 pb-16 max-w-7xl mx-auto px-2 sm:px-4",children:[e.jsxs("section",{className:"relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 p-6 md:p-10 shadow-2xl backdrop-blur-xl",children:[e.jsx("div",{className:"absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-300",children:[e.jsx(W,{size:14,className:"text-amber-400 animate-pulse"}),e.jsx("span",{children:"PRACTICAL CODING LAB & EXERCISES"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-slate-400",children:[e.jsx(oe,{size:14,className:"text-slate-400"}),e.jsx("span",{children:"Est. Completion: ~45 mins"})]})]}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-2xl sm:text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-indigo-200 tracking-tight",children:n}),e.jsx("p",{className:"mt-2 text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed",children:"Step-by-step interactive programming problems with runnable source code solutions, deep runtime mechanics, algorithm breakdowns, and live in-browser execution."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-300",children:[e.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 backdrop-blur-sm",children:[e.jsx(ae,{size:15,className:"text-indigo-400"}),e.jsxs("span",{children:[e.jsx("b",{children:"Subject:"})," ",o]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 backdrop-blur-sm",children:[e.jsx(ie,{size:15,className:"text-amber-400"}),e.jsxs("span",{children:[e.jsx("b",{children:"Class:"})," ",c]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 backdrop-blur-sm",children:[e.jsx(z,{size:15,className:"text-emerald-400"}),e.jsxs("span",{children:[e.jsx("b",{children:"Mentor:"})," ",h.author," (",h.name,")"]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs",children:[e.jsx("span",{className:"text-slate-400 font-medium mr-1",children:"Tools & Runtimes:"}),p.map((t,s)=>e.jsx("span",{className:"rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-slate-300",children:t},s))]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 md:p-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(H,{size:18,className:"text-emerald-400"}),e.jsx("span",{className:"text-sm font-bold text-white",children:"Your Lab Progress:"}),e.jsxs("span",{className:"text-xs text-slate-400",children:["(",I," of ",A," completed)"]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-sm font-bold font-mono text-emerald-400",children:[F,"%"]}),I>0&&e.jsxs("button",{onClick:te,title:"Reset all completed marks",className:"flex items-center gap-1 text-xs text-slate-400 hover:text-rose-400 transition-colors",children:[e.jsx(le,{size:13}),e.jsx("span",{children:"Reset"})]})]})]}),e.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-full bg-slate-800",children:e.jsx("div",{className:"h-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 transition-all duration-500 rounded-full",style:{width:`${F}%`}})})]})]})]}),e.jsxs("div",{className:"sticky top-16 z-30 flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-xl md:flex-row md:items-center md:justify-between",children:[e.jsxs("div",{className:"relative flex-1",children:[e.jsx(ce,{size:17,className:"absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"}),e.jsx("input",{type:"text",value:d,onChange:t=>f(t.target.value),placeholder:"Search by title, ID (e.g. JS001), keywords, or logic concepts...",className:"w-full rounded-xl border border-slate-700/80 bg-slate-950/80 pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all"}),d&&e.jsx("button",{onClick:()=>f(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200",children:"Clear"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("div",{className:"flex items-center rounded-xl border border-slate-800 bg-slate-950/80 p-1",children:[e.jsxs("button",{onClick:()=>S("all"),className:`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${x==="all"?"bg-indigo-600 text-white shadow-md":"text-slate-400 hover:text-slate-200"}`,children:["All (",v.all,")"]}),v.beginner>0&&e.jsxs("button",{onClick:()=>S("beginner"),className:`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${x==="beginner"?"bg-emerald-600 text-white shadow-md":"text-slate-400 hover:text-emerald-400"}`,children:["Beginner (",v.beginner,")"]}),v.intermediate>0&&e.jsxs("button",{onClick:()=>S("intermediate"),className:`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${x==="intermediate"?"bg-amber-600 text-white shadow-md":"text-slate-400 hover:text-amber-400"}`,children:["Intermediate (",v.intermediate,")"]})]}),e.jsxs("button",{onClick:()=>T(!b),className:`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${b?"border-amber-500/50 bg-amber-500/10 text-amber-300":"border-slate-800 bg-slate-950/80 text-slate-400 hover:text-amber-300"}`,children:[e.jsx(U,{size:14,className:b?"fill-amber-400 text-amber-400":""}),e.jsxs("span",{children:["Saved (",ne,")"]})]}),e.jsx("button",{onClick:Z,className:"rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-700 hover:bg-slate-800 transition-colors",children:"Expand All"}),e.jsx("button",{onClick:ee,className:"rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-700 hover:bg-slate-800 transition-colors",children:"Collapse All"})]})]}),E.length!==i.length&&e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400 px-2",children:[e.jsxs("span",{children:["Showing ",e.jsx("b",{children:E.length})," of ",e.jsx("b",{children:i.length})," matching exercises"]}),(d||x!=="all"||b)&&e.jsx("button",{onClick:()=>{f(""),S("all"),T(!1),$(!1)},className:"text-sky-400 hover:underline",children:"Reset filters"})]}),e.jsx("div",{className:"space-y-6",children:E.length===0?e.jsxs("div",{className:"rounded-3xl border border-slate-800 bg-slate-900/60 p-12 text-center",children:[e.jsx(de,{size:36,className:"mx-auto text-slate-600 mb-3"}),e.jsx("h3",{className:"text-lg font-bold text-white mb-1",children:"No matching exercises found"}),e.jsx("p",{className:"text-sm text-slate-400 max-w-md mx-auto",children:"Try adjusting your search keywords or switching difficulty filters to see more projects."}),e.jsx("button",{onClick:()=>{f(""),S("all"),T(!1)},className:"mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors",children:"Show All Exercises"})]}):E.map((t,s)=>{const u=!!K[t.projectId],g=!!w[t.projectId],y=!!j[t.projectId];return e.jsxs("article",{id:t.projectId,className:`group relative rounded-3xl border transition-all duration-300 overflow-hidden ${g?"border-emerald-500/40 bg-slate-900/90 shadow-lg shadow-emerald-950/20":"border-slate-800 hover:border-sky-500/40 bg-slate-900/70 hover:bg-slate-900/90 shadow-xl"}`,children:[e.jsx("div",{className:`h-1 w-full transition-all ${g?"bg-emerald-500":u?"bg-gradient-to-r from-sky-500 via-indigo-500 to-amber-500":"bg-slate-800 group-hover:bg-slate-700"}`}),e.jsxs("div",{className:"p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between",children:[e.jsxs("div",{className:"flex items-start gap-3.5",children:[e.jsx("button",{onClick:()=>Q(t.projectId),title:g?"Mark as in-progress":"Mark as completed",className:`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border transition-all ${g?"border-emerald-500 bg-emerald-500/20 text-emerald-400":"border-slate-700 bg-slate-800 text-slate-500 hover:border-slate-500 hover:text-slate-300"}`,children:g?e.jsx(M,{size:16,strokeWidth:3}):e.jsx(ue,{size:14})}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"inline-flex items-center rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-300",children:t.projectId}),e.jsx("span",{className:`rounded-md px-2.5 py-0.5 text-xs font-semibold ${t.difficulty==="Beginner"?"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20":t.difficulty==="Intermediate"?"bg-amber-500/10 text-amber-400 border border-amber-500/20":"bg-rose-500/10 text-rose-400 border border-rose-500/20"}`,children:t.difficulty}),g&&e.jsxs("span",{className:"inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400",children:[e.jsx(H,{size:12})," Solved"]})]}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors pt-0.5",children:t.title})]})]}),e.jsxs("div",{className:"flex items-center gap-2 self-end lg:self-start",children:[e.jsx("button",{onClick:()=>Y(t.projectId),title:y?"Remove from bookmarks":"Bookmark for review",className:`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${y?"border-amber-500/40 bg-amber-500/10 text-amber-400":"border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:e.jsx(U,{size:16,className:y?"fill-amber-400":""})}),e.jsx("button",{onClick:()=>X(t.projectId),className:`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shadow-md transition-all ${u?"bg-slate-800 text-sky-300 border border-sky-500/30 hover:bg-slate-700":"bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-indigo-500/20 hover:shadow-lg"}`,children:u?e.jsxs(e.Fragment,{children:[e.jsx(me,{size:15}),e.jsx("span",{children:"Hide Solution"}),e.jsx(pe,{size:14})]}):e.jsxs(e.Fragment,{children:[e.jsx(he,{size:15}),e.jsx("span",{children:"View Solution"}),e.jsx(ge,{size:14})]})})]})]}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed max-w-5xl",children:t.description}),t.learningOutcome&&e.jsxs("div",{className:"inline-flex items-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-950/30 px-3.5 py-2 text-xs text-indigo-200",children:[e.jsx(xe,{size:15,className:"text-indigo-400 flex-shrink-0"}),e.jsxs("span",{children:[e.jsx("b",{children:"Key Concept:"})," ",t.learningOutcome]})]}),(t.exampleText||t.exampleOutput)&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 pt-1",children:[t.exampleText&&e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(fe,{size:14,className:"text-sky-400"}),e.jsx("span",{children:"Sample Input / Pre-Conditions"})]}),e.jsx("button",{onClick:()=>B(t.exampleText,`in_${t.projectId}`),className:"text-slate-400 hover:text-slate-200 text-xs flex items-center gap-1 font-normal transition-colors",title:"Copy sample input",children:_[`in_${t.projectId}`]?e.jsxs(e.Fragment,{children:[e.jsx(M,{size:12,className:"text-sky-400"}),e.jsx("span",{className:"text-sky-400",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{size:12}),e.jsx("span",{children:"Copy"})]})})]}),e.jsx("pre",{className:"font-mono text-xs text-sky-200 bg-slate-900/90 p-3 rounded-xl border border-slate-800/80 overflow-x-auto whitespace-pre-wrap leading-relaxed",children:t.exampleText})]}),t.exampleOutput&&e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(be,{size:14,className:"text-emerald-400"}),e.jsx("span",{children:"Expected Console Output"})]}),e.jsx("button",{onClick:()=>B(t.exampleOutput,t.projectId),className:"text-slate-400 hover:text-slate-200 text-xs flex items-center gap-1 font-normal transition-colors",children:_[t.projectId]?e.jsxs(e.Fragment,{children:[e.jsx(M,{size:12,className:"text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{size:12}),e.jsx("span",{children:"Copy"})]})})]}),e.jsx("pre",{className:"font-mono text-xs text-emerald-300 bg-slate-900/90 p-3 rounded-xl border border-slate-800/80 overflow-x-auto whitespace-pre-wrap leading-relaxed",children:t.exampleOutput})]})]}),t.logicExplanation&&e.jsxs("div",{className:"rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/15 via-slate-950/70 to-slate-950/70 p-5 space-y-3 shadow-md",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-amber-500/20 pb-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider",children:[e.jsx(Se,{size:16,className:"text-amber-400"}),e.jsx("span",{children:"Core Logic & Engine Mechanics (Under the Hood)"})]}),e.jsx("span",{className:"text-[11px] font-mono text-amber-400/80 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20",children:"V8 & ECMAScript Spec Invariants"})]}),e.jsx(q,{text:t.logicExplanation,accentColor:"amber"})]}),u&&e.jsxs("div",{className:"mt-6 rounded-2xl border border-indigo-500/30 bg-slate-950 overflow-hidden shadow-2xl transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2 font-semibold text-sky-300",children:[e.jsx(ve,{size:16,className:"text-indigo-400"}),e.jsxs("span",{children:["Complete Runnable Solution (",t.projectId,".js)"]})]}),e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Language: JavaScript (ES2026)"})})]}),e.jsx("div",{className:"p-4 bg-slate-950",children:tt(t.answer)?e.jsx(se,{initialCode:t.answer,language:"javascript",fileName:`${t.projectId}`,showRun:!0}):e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed font-mono whitespace-pre-wrap p-3",children:t.answer})}),t.codeExplanation&&e.jsxs("div",{className:"border-t border-slate-800/80 bg-slate-900/60 p-5 space-y-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-indigo-300 uppercase tracking-wider",children:[e.jsx(W,{size:14,className:"text-indigo-400"}),e.jsx("span",{children:"Step-by-Step Code Walkthrough"})]}),e.jsx(q,{text:t.codeExplanation,accentColor:"indigo"})]})]})]})]},t.projectId)})}),e.jsx("section",{className:"rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/20 via-slate-900 to-indigo-950/20 p-6 md:p-8 shadow-xl",children:e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center gap-6",children:[e.jsx("div",{className:"flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400",children:e.jsx(z,{size:28})}),e.jsxs("div",{className:"space-y-1.5 flex-1",children:[e.jsxs("h3",{className:"text-base sm:text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"Teacher Mentorship & Lab Guidelines"}),e.jsxs("span",{className:"text-xs font-normal text-emerald-400 bg-emerald-900/30 px-2.5 py-0.5 rounded-full border border-emerald-500/20",children:[h.author," · ",h.name]})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Always test and debug your JavaScript solutions in the ",e.jsx("b",{children:"Chrome DevTools Console"})," (press ",e.jsx("kbd",{className:"bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-amber-300 font-mono text-xs",children:"F12"})," or ",e.jsx("kbd",{className:"bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-amber-300 font-mono text-xs",children:"Ctrl + Shift + I"}),"). For DOM exercises, verify that elements exist before executing event handlers. Use the live ",e.jsx("b",{children:'"Run Code"'})," feature in each code block above to test outputs right inside your browser!"]})]})]})})]})}const rt="001_001: Getting Started with JavaScript – 20 Practical Coding Exercises",st="Web Development (JavaScript Foundations)",ot="General / Industrial Standards",at=["Browser DevTools Console","VS Code & Live Server","Node.js Runtime","Modern Web Browsers (Chrome, Firefox, Safari)"],it={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},lt=JSON.parse('[{"projectId":"JS001","title":"Runtime Environment & Host Detection","difficulty":"Beginner","description":"Write a robust environment detector that identifies whether JavaScript is executing inside a Web Browser window, Node.js server runtime, Deno, Bun, or a dedicated Web Worker thread by inspecting runtime-specific global objects without throwing ReferenceErrors.","exampleText":"// Inspecting host runtime environment across platforms:\\ndetectJavaScriptRuntime();","exampleOutput":"Environment: Web Browser Window Context | Engine: V8 / Blink | Global Object: window","answerFile":"./answers/JS001.js","learningOutcome":"Mastering JavaScript execution hosts, engine architectures (V8, JavaScriptCore, SpiderMonkey), and safe global object inspection.","logicExplanation":"1. **ECMAScript Host Environment Architecture (ECMA-262 §8.1 Realms)**:\\nJavaScript is an embedded scripting language that requires a host environment to execute. The ECMAScript standard defines the core language syntax and standard library (Object, Array, Promise), while the host environment injects platform-specific Web APIs or Node APIs into the global realm.\\n\\n2. **Engine Divergence**:\\n- **Chrome, Edge, Brave, Node.js, Deno**: Powered by Google\'s V8 engine (Blink rendering engine).\\n- **Safari, iOS WebViews, Bun**: Powered by Apple\'s JavaScriptCore (WebKit).\\n- **Firefox**: Powered by Mozilla\'s SpiderMonkey (Gecko engine).\\n\\n3. **Safe Global Inspection via `typeof`**:\\nIn JavaScript, evaluating an undeclared identifier directly (e.g. `if (window)`) throws a fatal `ReferenceError`. However, the `typeof` operator has a special exemption in the ECMAScript specification: `typeof undeclaredVar` safely returns the string `\'undefined\'` without throwing an exception. By checking `typeof window !== \'undefined\'`, we can safely probe for host capabilities across any runtime.","codeExplanation":"The function `detectJavaScriptRuntime()` systematically checks for the existence of `Bun`, `Deno`, `process.versions.node`, `window.document`, and `importScripts` in priority order. It returns a comprehensive diagnostics object containing the host name, underlying JS engine, and active DOM capabilities."},{"projectId":"JS002","title":"Universal Global Context with globalThis (ES2020)","difficulty":"Beginner","description":"Create an isomorphic configuration registry that attaches shared application settings to globalThis, demonstrating how modern JavaScript provides a unified global object across both client-side and server-side runtimes.","exampleText":"// Registering cross-platform configuration on globalThis:\\nUniversalConfigStore.set(\'institute\', \'Coder & AccoTax\');\\nUniversalConfigStore.set(\'center\', \'Barrackpore Lab\');\\nUniversalConfigStore.set(\'course\', \'JS-PRO-101\');\\n\\n// Querying global settings:\\nUniversalConfigStore.get(\'institute\');","exampleOutput":"Retrieved Config from globalThis: { institute: \'Coder & AccoTax\', center: \'Barrackpore\' }","answerFile":"./answers/JS002.js","learningOutcome":"Using globalThis to write universal, isomorphic JavaScript code that runs seamlessly on both client and server.","logicExplanation":"1. **The Historical Global Object Fragmentation**:\\nPrior to ECMAScript 2020 (ES11), accessing the global object required different syntax depending on the host:\\n- Web Browsers: `window`, `self`, `frames`\\n- Web Workers: `self`\\n- Node.js: `global`\\n- Standalone JS shells: `this` at top-level\\nWriting universal libraries (such as Redux, Axios, or Lodash) required complex multi-fallback wrapper functions to locate the active global scope.\\n\\n2. **ECMAScript 2020 `globalThis` Standardization (§19.1.1)**:\\nTC39 standardized `globalThis` as a universal reference that always resolves to the global environment record across all execution contexts (browser tabs, workers, Node, Deno, Bun, and serverless edge functions).\\n\\n3. **Architectural Role in Isomorphic Apps**:\\nIn full-stack architectures (like Next.js, Remix, or Nuxt), code runs on the Node server during SSR (Server-Side Rendering) and then re-executes in the client browser during hydration. Using `globalThis` ensures configuration singletons and polyfills bind correctly in both phases without branching logic.","codeExplanation":"The `UniversalConfigStore` object binds a private namespace `__APP_STORE__` directly onto `globalThis`. It provides `.set()`, `.get()`, and `.listAll()` methods to safely register and query runtime configuration flags across environments."},{"projectId":"JS003","title":"V8 Memory Layout: Call Stack (Primitives) vs Heap (References)","difficulty":"Beginner","description":"Demonstrate the fundamental difference between primitive values stored by value on the Call Stack and objects stored by reference in the Memory Heap using student record mutation examples.","exampleText":"// 1. Primitive value copying (Call Stack):\\nlet originalScore = 95;\\nlet copiedScore = originalScore;\\ncopiedScore = 100;\\n\\n// 2. Reference pointer copying (Memory Heap):\\nconst originalStudent = { name: \'Swadeep\', skills: [\'HTML\'] };\\nconst studentReference = originalStudent;\\nstudentReference.name = \'Swadeep Mukherjee\';","exampleOutput":"Primitive originalScore: 95 | Object originalStudent.name: \'Swadeep Mukherjee\' (Mutated via alias)","answerFile":"./answers/JS003.js","learningOutcome":"Understanding the physical memory model of V8: Stack value allocation vs Heap reference pointers.","logicExplanation":"1. **V8 Memory Segmentation Architecture**:\\n- **Execution Call Stack**: Fast, contiguous memory allocated for execution context frames. It stores primitive values (Number, String, Boolean, null, undefined, Symbol, BigInt) directly in stack slots (often as 31-bit Small Integers / SMI or IEEE 754 64-bit floats).\\n- **Memory Heap**: Large, dynamic, unorganized memory pool used for complex data structures (Objects, Arrays, Functions, Closures, DOM nodes). Allocations here are managed by V8\'s Garbage Collector.\\n\\n2. **Value Copying vs Reference Pointer Copying**:\\n- When assigning a primitive (`let y = x`), the engine copies the literal bit representation. Changes to `y` have zero effect on `x`.\\n- When assigning an object (`let b = a`), the engine copies the **64-bit memory address pointer**, NOT the underlying object data. Both `a` and `b` point to the exact same heap memory address (`0x8849F`).\\n\\n3. **Mutation Hazards in Modern Frameworks (React / Vue)**:\\nMutating object properties directly via reference aliases breaks change detection in React and Redux because the memory address pointer does not change (`prevProps.user === nextProps.user` evaluates to `true`). Senior developers always create shallow clones (`{ ...obj }`) or deep copies to enforce immutability.","codeExplanation":"The script contrasts primitive variable reassignments against object mutations. It proves that modifying `studentReference.skills.push()` alters `originalStudent.skills`, and confirms pointer equality with `originalStudent === studentReference` (evaluating to true)."},{"projectId":"JS004","title":"Role of JavaScript: Dynamic DOM Content Generation","difficulty":"Beginner","description":"Write a script that creates a dynamic welcome banner in the DOM or logs formatted HTML component markup when running in non-browser environments.","exampleText":"// Generating dynamic student status card component:\\ncreateStudentBadge({\\n  id: 101,\\n  name: \'Swadeep Mukherjee\',\\n  course: \'JS Foundations & Syntax Mastery\'\\n});","exampleOutput":"<div class=\'student-card\' data-student-id=\'101\'>...<h3 class=\'student-name\'>Swadeep Mukherjee</h3>...</div>","answerFile":"./answers/JS004.js","learningOutcome":"Understanding JavaScript\'s role as the dynamic behavior and rendering layer of the web.","logicExplanation":"1. **Static HTML vs Dynamic DOM Binding**:\\nHTML provides a declarative, static blueprint of a document. When a browser loads HTML, the C++ Blink layout engine parses tokens into a live in-memory tree of C++ nodes called the **Document Object Model (DOM)**.\\n\\n2. **JavaScript as the Runtime Controller**:\\nJavaScript interacts with the DOM via browser Web APIs (`document.createElement`, `innerHTML`, `appendChild`). Through these bindings, JavaScript can dynamically construct UI components, update text contents, bind user interaction events, and fetch live data from backend servers without requiring full page reloads.\\n\\n3. **Render Tree & Reflow Costs**:\\nWhen JavaScript inserts or modifies DOM elements, the browser must recalculate element dimensions and positions (**Layout / Reflow**) and paint pixels to the screen (**Paint & Composite**). Constructing markup strings off-screen or batching DOM insertions prevents unnecessary layout thrashing.","codeExplanation":"The function `createStudentBadge()` uses modern ES6 template literal interpolation to construct a formatted HTML component with dynamic timestamps and student data. It checks for the existence of `document.body` and conditionally mounts the element to the live DOM."},{"projectId":"JS005","title":"Three Web Pillars: Coordinating Structure, Style & Behavior","difficulty":"Beginner","description":"Simulate the interaction between HTML (Structure), CSS (Style), and JavaScript (Behavior) by building a stateful Dark/Light theme toggler logic function.","exampleText":"// Toggling UI presentation state via JavaScript class management:\\nThemeController.toggle(); // Flips to \'dark\' mode\\nThemeController.toggle(); // Flips back to \'light\' mode","exampleOutput":"Toggle 1: { activeTheme: \'dark\', appliedClass: \'theme-dark\', computedStyles: { ... } }","answerFile":"./answers/JS005.js","learningOutcome":"Mastering the separation of concerns between HTML markup, CSS styling rules, and JS control logic.","logicExplanation":"1. **The Three Web Pillars Architecture**:\\n- **HTML (Structure)**: Defines document semantic hierarchy (`<h1>`, `<article>`, `<button>`).\\n- **CSS (Presentation)**: Defines visual styling rules, responsive layouts, colors, and transitions (`.theme-dark { background: #0f172a; }`).\\n- **JavaScript (Behavior & State)**: Manages application state, event handling, logic, and coordinates class toggling on the DOM.\\n\\n2. **Best Practice: Class Toggling vs Inline Styles**:\\nDirectly injecting styles via `element.style.backgroundColor = \'#000\'` is an anti-pattern: it bypasses CSS specificity, clutters the HTML DOM, and prevents CSS media queries or transitions from working cleanly. The senior engineering approach is to use JavaScript to toggle semantic CSS classes (`classList.add(\'theme-dark\')`), allowing CSS to manage visual rendering.\\n\\n3. **CSSOM & Render Tree Composition**:\\nWhen a class is added to `document.documentElement`, the browser updates the **CSS Object Model (CSSOM)** and recalculates styles across the Render Tree in a single hardware-accelerated pass.","codeExplanation":"The `ThemeController` singleton encapsulates theme state (`\'light\'` vs `\'dark\'`), maps each theme to its corresponding CSS class, toggles the class list on `document.documentElement`, and returns the active style configuration."},{"projectId":"JS006","title":"Local Server vs File Protocol (http:// vs file://) Verifier","difficulty":"Beginner","description":"Write a diagnostic script that inspects window.location to determine if a web application is running through a web server (e.g. VS Code Live Server) or opened via the local file:// protocol.","exampleText":"// Inspecting browser location security context:\\nverifyDevelopmentServer();","exampleOutput":"Protocol: http: | Host: 127.0.0.1:5500 | Server Verified: YES (CORS & ES Modules Enabled)","answerFile":"./answers/JS006.js","learningOutcome":"Understanding why modern web development requires a local HTTP development server (Live Server) for ES modules and fetch requests.","logicExplanation":"1. **The Browser Same-Origin Policy (SOP) & Security Model**:\\nBrowsers enforce strict security boundaries to prevent malicious local scripts from reading files on the user\'s hard drive. When an HTML file is opened directly from disk by double-clicking, the URL scheme is `file:///C:/...`.\\n\\n2. **Why `file://` Breaks Modern JavaScript**:\\n- **ES6 Modules (`import / export`)**: Blocked by CORS because browsers treat `file://` origins as `null` or unique, preventing cross-file script imports.\\n- **Fetch API & XMLHttpRequest**: Blocked by browser security when requesting local JSON data or API endpoints.\\n- **Web Workers & Service Workers**: Completely unsupported under `file://`.\\n\\n3. **The Role of VS Code Live Server (`http://127.0.0.1:5500`)**:\\nLive Server spins up a lightweight Node-based HTTP server. Scripts are served over `http://localhost`, satisfying browser Same-Origin checks and enabling hot-reloading on file save.","codeExplanation":"The diagnostic helper `verifyDevelopmentServer()` inspects `window.location.protocol` and `hostname`. It alerts developers if they are running under `file:` and provides actionable recommendations to launch VS Code Live Server."},{"projectId":"JS007","title":"Script Placement: Synchronous Parser Blocking vs Bottom Placement","difficulty":"Beginner","description":"Simulate the browser HTML parser encountering an inline synchronous script in the <head> before DOM elements exist, showing why getElementById returns null without proper placement.","exampleText":"// 1. Executing query inside <head> before body exists:\\nconst earlyElement = document.getElementById(\'app\'); // null!\\n\\n// 2. Executing query right before </body> tag:\\nconst readyElement = document.getElementById(\'app\'); // <div id=\'app\'>","exampleOutput":"Head Script: document.getElementById(\'app\') === null | Bottom Script: Found <div id=\'app\'>","answerFile":"./answers/JS007.js","learningOutcome":"Understanding HTML parsing sequence, DOM readiness, and script placement at the bottom of the body tag.","logicExplanation":"1. **Synchronous HTML Tokenizer Pipeline**:\\nThe browser parses HTML documents linearly from top to bottom, character by character. When the tokenizer encounters a `<script>` tag without `defer` or `async`:\\n- The HTML tokenizer **pauses immediately**.\\n- The browser executes the JavaScript code synchronously on the main thread.\\n- Only after the script finishes executing does the tokenizer resume parsing subsequent HTML lines.\\n\\n2. **The Dreaded `null` Element Trap**:\\nIf a script in the `<head>` executes `document.getElementById(\'main-title\')`, the parser has not yet reached the `<body>` where `<h1 id=\'main-title\'>` is defined. The DOM node does not exist in memory, causing the lookup to return `null`. Attempting to access `.textContent` or `.addEventListener` throws an unhandled `TypeError: Cannot set properties of null`.\\n\\n3. **The Solution: Placement Before `</body>`**:\\nPlacing scripts right before the closing `</body>` tag ensures that 100% of the HTML structure has been converted into DOM nodes before script execution begins.","codeExplanation":"The program constructs a mock DOM parser that simulates encountering a script in `<head>` versus at the bottom of `<body>`. It demonstrates the exact `null` reference failure and shows the safe bottom-placement pattern."},{"projectId":"JS008","title":"Modern Script Loading: Defer vs Async Attribute Lifecycle","difficulty":"Beginner","description":"Model and log the exact execution timeline and event ordering of scripts loaded with standard synchronous, defer, and async attributes relative to DOMContentLoaded.","exampleText":"<!-- Comparing script loading strategies in HTML header: -->\\n<script async src=\'analytics.js\'><\/script>\\n<script defer src=\'vendor.js\'><\/script>\\n<script defer src=\'app.js\'><\/script>","exampleOutput":"1. Async downloaded → Executes immediately | 2. HTML Parse finishes | 3. Defer scripts execute in FIFO order | 4. DOMContentLoaded fires","answerFile":"./answers/JS008.js","learningOutcome":"Mastering non-blocking script loading strategies with defer and async attributes.","logicExplanation":"1. **HTML5 Script Loading Specifications (§4.12.1)**:\\nModern web applications use script tag attributes to optimize the **Critical Rendering Path (CRP)** and prevent render-blocking JavaScript.\\n\\n2. **Attribute Comparison Matrix**:\\n- **Standard (`<script src=\'...\'>`)**: Pauses HTML parser, downloads synchronously, executes immediately, resumes parser. **Blocks page rendering!**\\n- **`async` (`<script async src=\'...\'>`)**: Downloads in the background without blocking the parser. The exact instant download finishes, the parser is interrupted and the script executes immediately. **Execution order is NOT guaranteed!** (Ideal for independent tracking scripts like Google Analytics).\\n- **`defer` (`<script defer src=\'...\'>`)**: Downloads in the background in parallel with HTML parsing. Execution is deferred until HTML parsing completes 100%. Scripts execute in **strict document order (FIFO)** right before the `DOMContentLoaded` event fires. (Ideal for application code and libraries).\\n\\n3. **Senior Architecture Rule**:\\nAlways use `<script defer>` in modern multi-file projects to guarantee that dependencies (e.g. `vendor.js`) execute before dependent application code (`app.js`).","codeExplanation":"The script models the browser lifecycle phases in an event timeline table, logging the exact sequence of HTML tokenization, parallel background downloads, `defer` FIFO execution order, and `DOMContentLoaded` firing."},{"projectId":"JS009","title":"Formatted Console Logging with Format Specifiers (%s, %d, %o)","difficulty":"Beginner","description":"Utilize C-style format specifiers (%s for strings, %d / %i for integers, %f for floats, %o for expandable objects) in console.log() to produce structured log messages.","exampleText":"// Parameterized console diagnostic logging:\\ngenerateStudentDiagnostic(\\n  \'Swadeep Mukherjee\',\\n  101,\\n  98.75,\\n  { batch: \'Weekend Pro\', center: \'Barrackpore\' }\\n);","exampleOutput":"Student [Swadeep Mukherjee] | Roll: 101 | Score: 98.750000 | Metadata: { batch: \'Weekend Pro\', ... }","answerFile":"./answers/JS009.js","learningOutcome":"Mastering string formatting and parameter interpolation in the console logging API.","logicExplanation":"1. **WHATWG Console Living Standard**:\\nThe browser console API implements printf-style format specifiers that allow runtime parameter substitution without manual string concatenation.\\n\\n2. **Supported Format Specifiers**:\\n- `%s`: Converts the corresponding argument to a String (`ToString` abstract operation).\\n- `%d` / `%i`: Converts the argument to an integer (`ToNumber` truncated to 32-bit int).\\n- `%f`: Converts the argument to a floating-point number.\\n- `%o` / `%O`: Outputs an interactive, expandable JavaScript Object tree with clickable property inspection.\\n- `%c`: Applies CSS styling to the logged text in browser DevTools.\\n\\n3. **Performance & Memory Benefits**:\\nUsing format specifiers avoids eager string template evaluation when logs are filtered out or processed by remote logging forwarders (like Datadog or Sentry).","codeExplanation":"The `generateStudentDiagnostic()` utility takes student metrics and formats them cleanly using `%s`, `%d`, `%f`, and `%o` format specifiers, outputting a structured diagnostic line with live object inspection."},{"projectId":"JS010","title":"Tabular Visualization with console.table() & Column Filtering","difficulty":"Beginner","description":"Create an array of complex student course enrollment objects and render them as a structured visual table filtered to show only specific properties (name, course, score).","exampleText":"// Formatted dataset with column whitelisting:\\nconst enrollments = [\\n  { studentId: 101, name: \'Swadeep\', score: 98, status: \'Active\' },\\n  { studentId: 102, name: \'Tuhina\', score: 95, status: \'Active\' }\\n];\\n\\nconsole.table(enrollments, [\'name\', \'score\', \'status\']);","exampleOutput":"┌─────────┬───────────┬───────┬──────────┐\\n│ (index) │   name    │ score │  status  │\\n├─────────┼───────────┼───────┼──────────┤\\n│    0    │ \'Swadeep\' │  98   │ \'Active\' │\\n└─────────┴───────────┴───────┴──────────┘","answerFile":"./answers/JS010.js","learningOutcome":"Using console.table() to inspect tabular datasets and filter columns during development.","logicExplanation":"1. **Chrome DevTools Protocol (CDP) Table Rendering**:\\n`console.table()` inspects iterable data structures (arrays of objects, 2D arrays, Maps) and constructs an interactive 2D grid in the DevTools console UI.\\n\\n2. **Column Whitelisting Mechanism**:\\nBy default, `console.table(data)` creates a column for every enumerable property across all objects in the array. For objects with 20+ properties, this creates visual clutter. Passing an optional array of property names as the second argument (`console.table(data, [\'name\', \'score\'])`) filters the table view to only show specified columns.\\n\\n3. **Development Productivity**:\\nUsing `console.table()` allows instant visualization of REST API payloads, SQL query results, and state arrays without writing manual display loops.","codeExplanation":"The solution defines a list of student enrollment records. It logs the full table dataset first, followed by a refined 3-column table filtered specifically for `[\'name\', \'score\', \'status\']`."},{"projectId":"JS011","title":"Hierarchical Diagnostic Logging with console.group() & groupCollapsed()","difficulty":"Beginner","description":"Organize a multi-step user login and lab session initialization workflow into collapsible, nested console groups.","exampleText":"// Simulating structured authentication session logging:\\nsimulateUserAuthentication(\'swadeep_coder\');","exampleOutput":"▼ 🔐 Authentication Pipeline: [swadeep_coder]\\n  ► Step 1: Credential Verification\\n  ► Step 2: Session Initialization\\n  ► Step 3: Background Telemetry (Collapsed)","answerFile":"./answers/JS011.js","learningOutcome":"Structuring complex application diagnostic logs using hierarchical and collapsible console groups.","logicExplanation":"1. **Console Group Indentation Stack**:\\nThe browser console maintains an internal stack of visual indentation levels. Calling `console.group(label)` pushes a new group frame onto the stack, indenting all subsequent log statements until a matching `console.groupEnd()` is called.\\n\\n2. **`console.group()` vs `console.groupCollapsed()`**:\\n- `console.group()`: Renders the group expanded by default (ideal for high-priority operational steps).\\n- `console.groupCollapsed()`: Renders the group closed by default (ideal for verbose telemetry, raw network payloads, or performance metrics that should not clutter the screen).\\n\\n3. **Critical Rule: Always Pair with `console.groupEnd()`**:\\nEvery `console.group()` call MUST have a corresponding `console.groupEnd()` call. Omitting `groupEnd()` will cause the rest of your application\'s logs to remain permanently indented inside the unclosed group.","codeExplanation":"The `simulateUserAuthentication()` function sets up a multi-tier logging structure. It demonstrates both expanded groups for critical authentication steps and collapsed groups for background telemetry, closing each tier cleanly."},{"projectId":"JS012","title":"Micro-Benchmarking with console.time() and console.timeEnd()","difficulty":"Beginner","description":"Compare the performance of string concatenation (+) vs Array.join() across 100,000 iterations using console.time() and console.timeEnd() timers.","exampleText":"// Running performance micro-benchmarks:\\nconsole.time(\'string-concat-timer\');\\n// ... execute 100,000 string concatenations\\nconsole.timeEnd(\'string-concat-timer\');","exampleOutput":"string-concatenation-plus: 12.45ms | array-push-and-join: 4.12ms | Verified output lengths match","answerFile":"./answers/JS012.js","learningOutcome":"Accurately measuring execution time and benchmarking algorithms in the JavaScript engine.","logicExplanation":"1. **High-Resolution Performance Timing**:\\n`console.time(label)` and `console.timeEnd(label)` interact with the engine\'s high-resolution monotonic timer (accurate to fractions of a millisecond). When `timeEnd(label)` is called with a matching label, the elapsed time is formatted and logged.\\n\\n2. **Underlying Memory Dynamics: Strings vs Arrays**:\\n- **String Concatenation (`str += \'a\'`)**: Strings in JavaScript are immutable primitive values. In each loop iteration, the engine must allocate a new string in memory and copy characters from the old string, resulting in $O(N^2)$ memory copying overhead for large loops.\\n- **Array Join (`arr.push(\'a\'); arr.join(\'\')`)**: The engine allocates a contiguous buffer array in the heap and performs a single optimized native C++ join operation at the end ($O(N)$).\\n\\n3. **Benchmarking Precautions**:\\nAlways ensure loop iterations are sufficiently large (e.g. 100,000+) to overcome JIT compiler warm-up latency and prevent TurboFan from optimizing away dead code.","codeExplanation":"The script runs 100,000 iterations comparing repeated `+` string concatenation against array push followed by `.join(\'\')`. It measures both operations with `console.time()` and verifies output integrity."},{"projectId":"JS013","title":"Function Invocation Tracking with console.count() and countReset()","difficulty":"Beginner","description":"Build an event listener simulation that tracks button clicks and API retry attempts using labeled console.count() and console.countReset() counters.","exampleText":"// Tracking function execution count per label:\\nhandleUserAction(\'login_click\');\\nhandleUserAction(\'login_click\');\\n\\n// Resetting specific counter:\\nconsole.countReset(\'Action: login_click\');\\nhandleUserAction(\'login_click\');","exampleOutput":"Action: login_click: 1 | Action: login_click: 2 | Action: login_click: 3 | Resetting → Action: login_click: 1","answerFile":"./answers/JS013.js","learningOutcome":"Tracking execution frequency and event counts without maintaining manual state variables.","logicExplanation":"1. **Internal Counter Map in the Console Realm**:\\nThe JavaScript runtime maintains an internal dictionary mapping string labels to 32-bit unsigned integers. Every invocation of `console.count(label)` increments that specific label\'s counter and logs the current count.\\n\\n2. **`console.countReset(label)`**:\\nResets the counter for the given label back to zero. This is invaluable when testing component re-renders in React (e.g. counting how many times a component renders during a state update cycle) or tracking retry attempts in network request handlers.\\n\\n3. **Default Label Trap**:\\nIf no label argument is passed (`console.count()`), the counter defaults to the string `\'default\'`, which risks colliding with other unlabelled count calls across your codebase.","codeExplanation":"The script simulates a user interaction tracker. It fires multiple simulated click events, increments the count automatically, resets the counter, and verifies that the count starts back from 1."},{"projectId":"JS014","title":"Execution Stack Trace Inspection with console.trace()","difficulty":"Beginner","description":"Write a nested utility pipeline where a deeply nested data validator calls console.trace() to inspect the full Call Stack and origin of the caller.","exampleText":"// Triggering deep execution stack trace from nested calculation:\\nconst cart = [\\n  { name: \'JS Handbook\', price: 1000, discount: 0.1 },\\n  { name: \'VIP Pass\', price: 5000, discount: 0.75 } // Triggers trace!\\n];\\n\\nprocessCheckoutCart(cart);","exampleOutput":"console.trace: HighDiscountInvestigation\\n  sanitizeDiscount @ JS014.js:9\\n  calculateItemPrice @ JS014.js:15\\n  processCheckoutCart @ JS014.js:20","answerFile":"./answers/JS014.js","learningOutcome":"Using call stack tracing to debug deeply nested function invocations and trace execution flow.","logicExplanation":"1. **V8 Execution Call Stack Frame Capture**:\\nWhen `console.trace(label)` is called, the V8 engine pauses and inspects the active **Call Stack Pointer**. It serializes the chain of execution context frames, capturing:\\n- The active function name\\n- The caller function name\\n- The source file URL and line/column numbers\\n\\n2. **Debugging Deeply Nested Callback Pipelines**:\\nIn complex modular applications (e.g. Redux middleware, Express request pipelines, or payment calculators), a utility function may be invoked from 20 different places. `console.trace()` allows you to instantly identify which controller or user action triggered that utility without stopping execution with a breakpoint.\\n\\n3. **Trace vs Throwing Errors**:\\nThrowing an `Error` halts script execution, whereas `console.trace()` logs the full stack trace while allowing the function to complete normally.","codeExplanation":"The program constructs a 3-tier e-commerce checkout calculation pipeline (`processCheckoutCart` → `calculateItemPrice` → `sanitizeDiscount`). When a discount anomaly is detected, `console.trace()` logs the complete call stack path."},{"projectId":"JS015","title":"Strict Mode: Accidental Global Variable Leak Prevention","difficulty":"Beginner","description":"Demonstrate how \'use strict\' eliminates silent global scope leaks by writing a function that attempts to assign to an undeclared identifier and catching the ReferenceError.","exampleText":"// Enforcing strict mode inside function scope:\\nfunction runSafeModule() {\\n  \'use strict\';\\n  \\n  // Attempting undeclared assignment:\\n  unintentionalGlobal = \'This will throw ReferenceError!\';\\n}\\n\\nrunSafeModule();","exampleOutput":"Strict Mode Active: Caught [ReferenceError] → unintentionalGlobal is not defined","answerFile":"./answers/JS015.js","learningOutcome":"Understanding the security and scope safety advantages of strict mode in modern JavaScript.","logicExplanation":"1. **Sloppy Mode Scope Leaks (ECMAScript `PutValue`)**:\\nIn non-strict (sloppy) mode, when the engine encounters an assignment to an undeclared identifier (`x = 100`), it searches the Scope Chain. If `x` is not found anywhere up to the global scope, the engine automatically creates a new property `window.x = 100` on the global object. This is known as an **Accidental Global Variable Leak**.\\n\\n2. **Why Global Leaks are Dangerous**:\\n- **Memory Leaks**: Global variables are never garbage-collected by V8 as long as the page is open.\\n- **Name Collisions**: Other scripts or third-party libraries might overwrite `window.x`.\\n- **Security Vulnerabilities**: Sensitive tokens or student records leaked to `window` are exposed to XSS attacks.\\n\\n3. **Strict Mode Invariant (§10.2.1)**:\\nAdding `\'use strict\';` transforms this silent failure into a compile/runtime `ReferenceError: x is not defined`, forcing developers to explicitly declare all variables with `const`, `let`, or `var`.","codeExplanation":"The function `runSafeModule()` enforces `\'use strict\'`, wraps an undeclared variable assignment in a `try...catch` block, catches the `ReferenceError`, and verifies that the global scope remains completely clean."},{"projectId":"JS016","title":"Strict Mode: \'this\' Keyword Coercion Defense","difficulty":"Beginner","description":"Prove that in \'use strict\', invoking a standalone function sets this to undefined rather than coercing it to the global window / global object.","exampleText":"// Comparing \'this\' binding in sloppy vs strict mode:\\nfunction getSloppyThis() { return this; }\\nfunction getStrictThis() { \'use strict\'; return this; }\\n\\ngetSloppyThis(); // Returns window / global\\ngetStrictThis(); // Returns undefined","exampleOutput":"Sloppy Mode this === window: true | Strict Mode this === undefined: true","answerFile":"./answers/JS016.js","learningOutcome":"Understanding how strict mode fixes the historical security flaw of accidental global \'this\' binding.","logicExplanation":"1. **ECMAScript Specification OrdinaryCallBindThis (§9.2.1.2)**:\\nWhen a standard function is invoked without a receiver object (e.g. `foo()` instead of `obj.foo()`):\\n- **In Sloppy Mode**: If the `this` argument is `undefined` or `null`, the engine automatically coerces `this` to the Global Object (`window` in browsers, `global` in Node).\\n- **In Strict Mode**: The coercion step is skipped. `this` remains strictly `undefined`.\\n\\n2. **The Accidental Constructor Invocation Hazard**:\\nIn older JavaScript, if a developer wrote `Student(\'Swadeep\')` instead of `new Student(\'Swadeep\')`, `this.name = \'Swadeep\'` would silently overwrite `window.name`! In strict mode, `this` is `undefined`, causing `this.name` to throw `TypeError: Cannot set properties of undefined`, instantly alerting the developer to the missing `new` keyword.\\n\\n3. **ES Modules & Classes**:\\nAll ES6 Modules (`import/export`) and ES6 Classes are executed in Strict Mode automatically by specification.","codeExplanation":"The script defines two functions (`getSloppyThis` and `getStrictThis`). It compares their return values, proving that strict mode keeps `this` as `undefined` when called without an explicit receiver."},{"projectId":"JS017","title":"Strict Mode: Read-Only Property Mutation Defense","difficulty":"Beginner","description":"Demonstrate how strict mode prevents duplicate parameter names in function signatures and throws a TypeError when attempting to mutate frozen or read-only object properties.","exampleText":"// Enforcing object immutability under strict mode:\\n\'use strict\';\\n\\nconst config = Object.freeze({\\n  appName: \'CoderAccoTaxLMS\',\\n  taxRate: 0.18\\n});\\n\\n// Attempting property mutation:\\nconfig.taxRate = 0.25;","exampleOutput":"Caught [TypeError] → Cannot assign to read only property \'taxRate\' of object","answerFile":"./answers/JS017.js","learningOutcome":"Protecting immutable objects and preventing silent write failures in strict mode.","logicExplanation":"1. **Property Descriptor Attributes in V8**:\\nEvery JavaScript object property has internal descriptor flags:\\n- `[[Value]]`: The actual stored data\\n- `[[Writable]]`: Boolean determining if the value can be changed\\n- `[[Enumerable]]`: Boolean determining if it appears in `for...in` and `Object.keys()`\\n- `[[Configurable]]`: Boolean determining if the property can be deleted or its descriptor altered\\n\\n2. **`Object.freeze()` Behavior**:\\n`Object.freeze(obj)` sets `[[Writable]]: false` and `[[Configurable]]: false` on all own properties.\\n\\n3. **Sloppy Mode vs Strict Mode Failure Modes**:\\n- In sloppy mode, attempting to write `obj.frozenProp = 100` **fails silently** — the value does not change, but no error is thrown, leading to silent calculation bugs!\\n- In strict mode, the engine throws an immediate `TypeError: Cannot assign to read only property`, guaranteeing that data corruption is caught instantly.","codeExplanation":"The function `enforceImmutableConfig()` freezes a system settings object, executes an assignment under strict mode, catches the resulting `TypeError`, and verifies that the frozen property value remained strictly unmodified."},{"projectId":"JS018","title":"Lexical Grammar: Comment Taxonomy & JSDoc Standards","difficulty":"Beginner","description":"Write an enterprise utility module featuring single-line comments (//), multi-line comments (/* */), and comprehensive JSDoc (@param, @returns, @author, @example) annotations.","exampleText":"// Calculating student grade with JSDoc typing contract:\\nevaluateStudentGrade(\'Swadeep Mukherjee\', 95, 100);\\nevaluateStudentGrade(\'Debangshu\', 82, 100);","exampleOutput":"Evaluation Result: { student: \'Swadeep\', percentage: \'95.0%\', grade: \'A+\', isPassed: true }","answerFile":"./answers/JS018.js","learningOutcome":"Writing professional, self-documenting code with JSDoc annotations for IDE autocompletion.","logicExplanation":"1. **V8 Scanner & Lexer Tokenization Phase**:\\nBefore JavaScript code is compiled into bytecode by Ignition, the V8 Scanner strips all comments and whitespace, classifying them as **Trivia Tokens**. Comments have zero runtime memory overhead and zero execution cost.\\n\\n2. **Comment Taxonomy**:\\n- `// Single-line comment`: Used for inline explanations and quick notes.\\n- `/* Multi-line block */`: Used for architectural summaries and temporarily disabling code.\\n- `/** JSDoc block */`: Structured metadata standard parsed by IDEs (VS Code) and TypeScript compiler to provide static type analysis and rich hover tooltips without requiring TypeScript compilation.\\n\\n3. **Core JSDoc Tags for Senior Developers**:\\n- `@param {type} name - description`: Documents input parameters and types.\\n- `@returns {type}`: Documents the return type.\\n- `@throws {ErrorType}`: Documents runtime exceptions.\\n- `@example`: Provides runnable copy-paste usage examples.","codeExplanation":"The script implements `evaluateStudentGrade()` with full JSDoc typing specifications. It documents parameter boundaries, return shapes, exception cases, and author metadata."},{"projectId":"JS019","title":"Automatic Semicolon Insertion (ASI): The Restricted return Trap","difficulty":"Beginner","description":"Analyze JavaScript\'s Automatic Semicolon Insertion (ASI) parser rules when a newline occurs directly after a return statement, comparing broken vs correct object return patterns.","exampleText":"// Comparing ASI Line-Break Return vs Same-Line Return:\\n// Function 1: Broken return (ASI inserts semicolon after return keyword)\\nfunction getBroken() {\\n  return\\n  { student: \'Swadeep\', score: 98 };\\n}\\n\\n// Function 2: Correct same-line return\\nfunction getCorrect() {\\n  return { student: \'Swadeep\', score: 98 };\\n}","exampleOutput":"Broken Return Result (ASI returned undefined): undefined | Correct Return: { student: \'Swadeep\', ... }","answerFile":"./answers/JS019.js","learningOutcome":"Avoiding subtle undefined return bugs caused by ECMAScript Automatic Semicolon Insertion restricted productions.","logicExplanation":"1. **ECMAScript Specification §11.9.1 Rules of ASI**:\\nJavaScript allows developers to omit semicolons because the lexer automatically inserts them during parsing according to three strict rules.\\n\\n2. **The Restricted Productions Rule**:\\nECMAScript specifies that no **LineTerminator** is permitted between specific keywords and their following expressions. These restricted keywords are:\\n- `return`\\n- `throw`\\n- `break`\\n- `continue`\\n- `yield`\\n\\n3. **The Silent `undefined` Return Trap**:\\nIf you write:\\n```js\\nreturn\\n{\\n  status: \'OK\'\\n};\\n```\\nThe parser encounters `return` followed by a newline. Under the restricted production rule, it **automatically inserts a semicolon**: `return;`. The function exits immediately with `undefined`, and the block `{ status: \'OK\' }` is treated as dead code!\\n\\n4. **Defensive Patterns**:\\nAlways place the opening bracket on the same line (`return {`), or wrap multiline returns in parentheses (`return (...)`), which is the universal standard in React JSX.","codeExplanation":"The script demonstrates three functions: `getStudentScoreBroken()` (which returns `undefined` due to ASI), `getStudentScoreCorrect()`, and `getStudentScoreParenthesized()` (the standard React JSX pattern)."},{"projectId":"JS020","title":"Automatic Semicolon Insertion (ASI): Leading Parenthesis & Bracket Pitfalls","difficulty":"Beginner","description":"Illustrate how omitting semicolons before lines starting with ( or [ causes the JavaScript engine to interpret the previous line as a function call or array index lookup.","exampleText":"// Demonstrating defensive semicolons in semicolon-free code:\\nconst user = \'Swadeep\'\\n;(function() {\\n  console.log(\'Defensive semicolon protects IIFE!\');\\n})()\\n\\nconst a = 1, b = 2\\n;[a, b].forEach(val => console.log(val))","exampleOutput":"Defensive leading semicolon prevented: TypeError: \'Swadeep\' is not a function","answerFile":"./answers/JS020.js","learningOutcome":"Understanding leading parenthesis hazards in semicolon-free code and adopting defensive semicolon patterns.","logicExplanation":"1. **When ASI Does NOT Insert Semicolons**:\\nASI will **never** insert a semicolon if the next token can be parsed as a legal continuation of the current statement. Characters like `(`, `[`, `/`, `+`, and `-` are valid statement continuations!\\n\\n2. **The Leading Parenthesis `(` Trap**:\\n```js\\nconst user = \'Swadeep\'\\n(function() { ... })()\\n```\\nBecause `(` can represent a function call, the parser reads this as: `const user = \'Swadeep\'(function() { ... })()`. It attempts to invoke the string `\'Swadeep\'` as a function, throwing `TypeError: \'Swadeep\' is not a function`.\\n\\n3. **The Leading Bracket `[` Trap**:\\n```js\\nconst a = 1\\n[1, 2, 3].forEach(...)\\n```\\nThe parser reads this as property indexing: `1[1, 2, 3]`, causing runtime exceptions.\\n\\n4. **The Defensive Semicolon Standard**:\\nDevelopers using standard semicolon-free style (like StandardJS) prepend a defensive semicolon before any line starting with `(` or `[`:\\n```js\\n;(function() { ... })()\\n;[a, b].forEach(...)\\n```","codeExplanation":"The script illustrates both the leading parenthesis IIFE hazard and the leading bracket array access hazard. It demonstrates how defensive leading semicolons (`;(...)` and `;[...]`) protect code execution."}]'),V={projectCategory:rt,subject:st,board:ot,class:"Module 001_001 · Core Foundations",tools:at,institute:it,projects:lt};function ct(){const[r,n]=m.useState(null);return m.useEffect(()=>{const o=Object.assign({"./topic8_files/answers/JS001.js":De,"./topic8_files/answers/JS002.js":Le,"./topic8_files/answers/JS003.js":_e,"./topic8_files/answers/JS004.js":Je,"./topic8_files/answers/JS005.js":Be,"./topic8_files/answers/JS006.js":Fe,"./topic8_files/answers/JS007.js":We,"./topic8_files/answers/JS008.js":ze,"./topic8_files/answers/JS009.js":He,"./topic8_files/answers/JS010.js":Ue,"./topic8_files/answers/JS011.js":Ge,"./topic8_files/answers/JS012.js":qe,"./topic8_files/answers/JS013.js":Ve,"./topic8_files/answers/JS014.js":$e,"./topic8_files/answers/JS015.js":Ke,"./topic8_files/answers/JS016.js":Qe,"./topic8_files/answers/JS017.js":Ye,"./topic8_files/answers/JS018.js":Xe,"./topic8_files/answers/JS019.js":Ze,"./topic8_files/answers/JS020.js":et}),a={};Object.keys(o).forEach(p=>{const h=p.split("/").pop();a[h]=o[p]});const c=V.projects.map(p=>{const i=(p.answerFile||"").split("/").pop(),l=a[i];return l||console.warn(`⚠ Missing code file: ${i}`),{...p,answer:l||`// File "${i}" not found in answers folder`}});n({...V,projects:c})},[]),r?e.jsx(nt,{data:r}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Getting Started projects and exercises..."})]})})}const yt=Object.freeze(Object.defineProperty({__proto__:null,default:ct},Symbol.toStringTag,{value:"Module"}));function dt(){return e.jsx(ye,{title:"Module 1 Evaluation – Getting Started with JavaScript",questions:we,testId:"js_getting_started_001_quiz"})}const wt=Object.freeze(Object.defineProperty({__proto__:null,default:dt},Symbol.toStringTag,{value:"Module"}));export{nt as J,bt as T,St as a,vt as b,yt as c,wt as d};
